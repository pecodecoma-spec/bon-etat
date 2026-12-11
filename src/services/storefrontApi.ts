import {
  CodOrderInput,
  OrderRecord,
  OrderStatus,
  Product,
  ProductCategory,
  ProductStatus,
} from '../types';
import { DEFAULT_DELIVERY_FEE, SEED_PRODUCTS } from '../data/catalog';
import { PRODUCT_STORAGE_BUCKET, supabase } from '../lib/supabase';

const LOCAL_PRODUCTS_KEY = 'bon_etat_products_v2';
const LOCAL_ORDERS_KEY = 'bon_etat_orders_v2';

export interface BackendState {
  products: Product[];
  orders: OrderRecord[];
  isLiveSupabase: boolean;
  schemaNote?: string;
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function isBonEtatProductRow(row: Record<string, unknown>): boolean {
  return (
    typeof row.title === 'string' &&
    typeof row.category === 'string' &&
    ['Clothes', 'Watches', 'Shoes', 'Packs'].includes(row.category) &&
    typeof row.status === 'string'
  );
}

function isBonEtatOrderRow(row: Record<string, unknown>): boolean {
  return (
    typeof row.order_code === 'string' && typeof row.product_title === 'string'
  );
}

export async function fetchStorefrontData(): Promise<BackendState> {
  try {
    const [prodRes, ordRes] = await Promise.all([
      supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false }),
      supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false }),
    ]);

    const prodError = prodRes.error?.message ?? '';
    const ordError = ordRes.error?.message ?? '';

    const hasSchemaMismatch =
      prodError.includes('does not exist') ||
      ordError.includes('does not exist') ||
      (prodRes.data &&
        prodRes.data.length > 0 &&
        !isBonEtatProductRow(prodRes.data[0] as Record<string, unknown>)) ||
      (ordRes.data &&
        ordRes.data.length > 0 &&
        !isBonEtatOrderRow(ordRes.data[0] as Record<string, unknown>));

    if (!prodRes.error && !ordRes.error && !hasSchemaMismatch) {
      const products = (prodRes.data as Product[]) ?? [];
      const orders = (ordRes.data as OrderRecord[]) ?? [];
      return {
        products: products.length > 0 ? products : SEED_PRODUCTS,
        orders,
        isLiveSupabase: true,
      };
    }

    return {
      products: readLocal<Product[]>(LOCAL_PRODUCTS_KEY, SEED_PRODUCTS),
      orders: readLocal<OrderRecord[]>(LOCAL_ORDERS_KEY, []),
      isLiveSupabase: false,
      schemaNote:
        'Supabase project currently holds legacy tables. Run supabase/schema.sql to activate live BON ÉTAT tables & atomic RPC.',
    };
  } catch {
    return {
      products: readLocal<Product[]>(LOCAL_PRODUCTS_KEY, SEED_PRODUCTS),
      orders: readLocal<OrderRecord[]>(LOCAL_ORDERS_KEY, []),
      isLiveSupabase: false,
      schemaNote: 'Offline / local archive mode active.',
    };
  }
}

export async function placeCodOrder(
  input: CodOrderInput,
  isLiveSupabase: boolean
): Promise<OrderRecord> {
  const deliveryFee = input.delivery_fee ?? DEFAULT_DELIVERY_FEE;

  if (isLiveSupabase) {
    const { data, error } = await supabase.rpc('place_cod_order', {
      p_product_id: input.product.id,
      p_customer_name: input.customer_name,
      p_customer_phone: input.customer_phone,
      p_customer_city: input.customer_city,
      p_customer_address: input.customer_address,
      p_delivery_fee: deliveryFee,
    });

    if (error) {
      throw new Error(error.message);
    }

    return data as OrderRecord;
  }

  // Atomic localStorage fallback when Supabase schema hasn't been applied yet
  const products = readLocal<Product[]>(LOCAL_PRODUCTS_KEY, SEED_PRODUCTS);
  const target = products.find((p) => p.id === input.product.id);
  if (!target || target.status !== 'available') {
    throw new Error(
      'Sorry, this 1-of-1 piece was just reserved by another client.'
    );
  }

  const updatedProducts = products.map((p) =>
    p.id === input.product.id ? { ...p, status: 'reserved' as ProductStatus } : p
  );
  writeLocal(LOCAL_PRODUCTS_KEY, updatedProducts);

  const existingOrders = readLocal<OrderRecord[]>(LOCAL_ORDERS_KEY, []);
  const nextNumber = 1042 + existingOrders.length;
  const newOrder: OrderRecord = {
    id: crypto.randomUUID(),
    order_code: `BE-${nextNumber}`,
    product_id: target.id,
    product_title: target.title,
    product_category: target.category,
    product_image: target.image_url,
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    customer_city: input.customer_city,
    customer_address: input.customer_address,
    selling_price: target.selling_price,
    delivery_fee: deliveryFee,
    total_price: target.selling_price + deliveryFee,
    sourcing_cost: target.sourcing_cost,
    status: '9ayda lintidar',
    admin_note: null,
    created_at: new Date().toISOString(),
  };

  writeLocal(LOCAL_ORDERS_KEY, [newOrder, ...existingOrders]);
  return newOrder;
}

export async function updateOrderStatusAndSync(
  orderId: string,
  status: OrderStatus,
  adminNote: string | null,
  isLiveSupabase: boolean
): Promise<void> {
  if (isLiveSupabase) {
    const { error } = await supabase.rpc('update_order_status_sync', {
      p_order_id: orderId,
      p_status: status,
      p_admin_note: adminNote,
    });
    if (error) throw new Error(error.message);
    return;
  }

  const orders = readLocal<OrderRecord[]>(LOCAL_ORDERS_KEY, []);
  const targetOrder = orders.find((o) => o.id === orderId);
  if (!targetOrder) return;

  const updatedOrders = orders.map((o) =>
    o.id === orderId ? { ...o, status, admin_note: adminNote } : o
  );
  writeLocal(LOCAL_ORDERS_KEY, updatedOrders);

  if (targetOrder.product_id) {
    const nextProductStatus: ProductStatus =
      status === 'tama taslim'
        ? 'sold'
        : status === 'malghi' || status === 'mortaja3'
          ? 'available'
          : 'reserved';
    const products = readLocal<Product[]>(LOCAL_PRODUCTS_KEY, SEED_PRODUCTS);
    writeLocal(
      LOCAL_PRODUCTS_KEY,
      products.map((p) =>
        p.id === targetOrder.product_id ? { ...p, status: nextProductStatus } : p
      )
    );
  }
}

export async function uploadProductPhoto(file: File): Promise<string> {
  const ext = file.name.split('.').pop() || 'jpg';
  const path = `pieces/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(PRODUCT_STORAGE_BUCKET)
    .upload(path, file, { upsert: true });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage
    .from(PRODUCT_STORAGE_BUCKET)
    .getPublicUrl(path);

  return data.publicUrl;
}

export async function uploadProductVideo(file: File): Promise<string> {
  const ext = file.name.split('.').pop() || 'mp4';
  const path = `videos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(PRODUCT_STORAGE_BUCKET)
    .upload(path, file, { upsert: true, contentType: file.type || 'video/mp4' });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage
    .from(PRODUCT_STORAGE_BUCKET)
    .getPublicUrl(path);

  return data.publicUrl;
}

export interface CreateProductInput {
  title: string;
  category: ProductCategory;
  size_condition: string;
  clothes_size?: string | null;
  shoe_size?: string | null;
  description: string;
  image_url: string;
  gallery_urls: string[];
  video_url?: string | null;
  selling_price: number;
  sourcing_cost: number;
  is_featured_3d: boolean;
  status: ProductStatus;
}

export async function createProductRecord(
  input: CreateProductInput,
  isLiveSupabase: boolean
): Promise<Product> {
  if (isLiveSupabase) {
    const { data, error } = await supabase
      .from('products')
      .insert([input])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data as Product;
  }

  const products = readLocal<Product[]>(LOCAL_PRODUCTS_KEY, SEED_PRODUCTS);
  const created: Product = {
    id: crypto.randomUUID(),
    ...input,
    created_at: new Date().toISOString(),
  };
  writeLocal(LOCAL_PRODUCTS_KEY, [created, ...products]);
  return created;
}

export async function updateProductRecord(
  id: string,
  patch: Partial<Product>,
  isLiveSupabase: boolean
): Promise<void> {
  if (isLiveSupabase) {
    const { error } = await supabase.from('products').update(patch).eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  const products = readLocal<Product[]>(LOCAL_PRODUCTS_KEY, SEED_PRODUCTS);
  writeLocal(
    LOCAL_PRODUCTS_KEY,
    products.map((p) => (p.id === id ? { ...p, ...patch } : p))
  );
}

export async function deleteProductRecord(
  id: string,
  isLiveSupabase: boolean
): Promise<void> {
  if (isLiveSupabase) {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  const products = readLocal<Product[]>(LOCAL_PRODUCTS_KEY, SEED_PRODUCTS);
  writeLocal(
    LOCAL_PRODUCTS_KEY,
    products.filter((p) => p.id !== id)
  );
}

export async function lookupOrderByCodeOrPhone(
  query: string,
  isLiveSupabase: boolean
): Promise<OrderRecord | null> {
  const clean = query.trim();
  if (!clean) return null;

  if (isLiveSupabase) {
    const { data } = await supabase
      .from('orders')
      .select('*')
      .or(`order_code.ilike.${clean},customer_phone.ilike.${clean}`)
      .limit(1)
      .maybeSingle();
    if (data) return data as OrderRecord;
  }

  const localOrders = readLocal<OrderRecord[]>(LOCAL_ORDERS_KEY, []);
  return (
    localOrders.find(
      (o) =>
        o.order_code.toLowerCase() === clean.toLowerCase() ||
        o.customer_phone.toLowerCase() === clean.toLowerCase()
    ) ?? null
  );
}
