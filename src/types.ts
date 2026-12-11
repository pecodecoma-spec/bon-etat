export type ProductCategory = 'Clothes' | 'Watches' | 'Shoes' | 'Packs';
export type CategoryFilter = 'ALL' | ProductCategory;

export type ProductStatus = 'available' | 'reserved' | 'sold';

export type OrderStatus =
  | '9ayda lintidar'
  | 'tama ljam3'
  | 'tama taslim'
  | 'malghi'
  | 'mortaja3';

export interface Product {
  id: string;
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
  created_at: string;
}

export interface OrderRecord {
  id: string;
  order_code: string;
  product_id: string | null;
  product_title: string;
  product_category: string;
  product_image: string | null;
  customer_name: string;
  customer_phone: string;
  customer_city: string;
  customer_address: string;
  selling_price: number;
  delivery_fee: number;
  total_price: number;
  sourcing_cost: number;
  status: OrderStatus;
  admin_note: string | null;
  created_at: string;
}

export interface CodOrderInput {
  product: Product;
  customer_name: string;
  customer_phone: string;
  customer_city: string;
  customer_address: string;
  delivery_fee?: number;
}
