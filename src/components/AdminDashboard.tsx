import React, { useState } from 'react';
import {
  ArrowLeft,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  Check,
  Database,
  Sparkles,
  RotateCcw,
  Video,
  Pencil,
  X,
} from 'lucide-react';
import {
  OrderRecord,
  OrderStatus,
  Product,
  ProductCategory,
  ProductStatus,
} from '../types';
import {
  CreateProductInput,
  uploadProductPhoto,
  uploadProductVideo,
} from '../services/storefrontApi';

interface AdminDashboardProps {
  products: Product[];
  orders: OrderRecord[];
  isLiveSupabase: boolean;
  schemaNote?: string;
  onBackToStorefront: () => void;
  onRefresh: () => Promise<void>;
  onUpdateOrderStatus: (
    orderId: string,
    status: OrderStatus,
    adminNote: string | null
  ) => Promise<void>;
  onCreateProduct: (input: CreateProductInput) => Promise<void>;
  onUpdateProduct: (id: string, patch: Partial<Product>) => Promise<void>;
  onDeleteProduct: (id: string) => Promise<void>;
}

const ORDER_STATUSES: OrderStatus[] = [
  '9ayda lintidar',
  'tama ljam3',
  'tama taslim',
  'malghi',
  'mortaja3',
];

const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  '9ayda lintidar': 'قيد الانتظار',
  'tama ljam3': 'تم الجمع',
  'tama taslim': 'تم التسليم',
  malghi: 'ملغي',
  mortaja3: 'مرتجع',
};

const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Clothes',
  'Watches',
  'Shoes',
  'Packs',
];

const PRODUCT_STATUSES: ProductStatus[] = ['available', 'reserved', 'sold'];

const ORDER_STATUS_BADGE: Record<OrderStatus, string> = {
  '9ayda lintidar': 'bg-amber-100 text-amber-900 border-amber-300',
  'tama ljam3': 'bg-blue-100 text-blue-900 border-blue-300',
  'tama taslim': 'bg-emerald-100 text-emerald-900 border-emerald-300',
  malghi: 'bg-neutral-200 text-neutral-700 border-neutral-300',
  mortaja3: 'bg-red-100 text-red-900 border-red-300',
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  isLiveSupabase,
  schemaNote,
  onBackToStorefront,
  onRefresh,
  onUpdateOrderStatus,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'inventory'>('orders');
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL');
  const [inventoryStatusFilter, setInventoryStatusFilter] = useState<
    'ALL' | ProductStatus
  >('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingOrderId, setSavingOrderId] = useState<string | null>(null);

  // Add / Edit Piece Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Clothes');
  const [sizeCondition, setSizeCondition] = useState('');
  const [clothesSize, setClothesSize] = useState<string>('M');
  const [shoeSize, setShoeSize] = useState<string>('42');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [videoUrl, setVideoUrl] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');
  const [sourcingCost, setSourcingCost] = useState('');
  const [isFeatured3d, setIsFeatured3d] = useState(true);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [adminFeedback, setAdminFeedback] = useState<string | null>(null);

  const deliveredOrders = orders.filter((o) => o.status === 'tama taslim');
  const totalRevenue = deliveredOrders.reduce(
    (sum, o) => sum + Number(o.selling_price || 0),
    0
  );
  const netProfit = deliveredOrders.reduce(
    (sum, o) =>
      sum + (Number(o.selling_price || 0) - Number(o.sourcing_cost || 0)),
    0
  );
  const pendingCount = orders.filter(
    (o) => o.status === '9ayda lintidar' || o.status === 'tama ljam3'
  ).length;
  const availableCount = products.filter(
    (p) => p.status === 'available'
  ).length;

  const filteredOrders = orders.filter((o) => {
    const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      [
        o.order_code,
        o.customer_name,
        o.customer_phone,
        o.customer_city,
        o.product_title,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  const handlePrimaryPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    setAdminFeedback(null);
    try {
      const publicUrl = await uploadProductPhoto(file);
      setImageUrl(publicUrl);
      setGalleryUrls((prev) =>
        prev.includes(publicUrl) ? prev : [publicUrl, ...prev]
      );
      setAdminFeedback('Photo uploaded to Supabase bucket bon-etat-products.');
    } catch (err) {
      // Graceful fallback preview if bucket policy isn't created yet
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
          setAdminFeedback(
            `Storage upload note (${err instanceof Error ? err.message : 'bucket pending'}): using local image preview.`
          );
        }
      };
      reader.readAsDataURL(file);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const resetForm = () => {
    setEditingProductId(null);
    setTitle('');
    setCategory('Clothes');
    setSizeCondition('');
    setClothesSize('M');
    setShoeSize('42');
    setDescription('');
    setImageUrl('');
    setGalleryUrls([]);
    setVideoUrl('');
    setSellingPrice('');
    setSourcingCost('');
    setIsFeatured3d(true);
  };

  const openEditProduct = (product: Product) => {
    setEditingProductId(product.id);
    setTitle(product.title);
    setCategory(product.category);
    setSizeCondition(product.size_condition);
    setClothesSize(product.clothes_size ?? '');
    setShoeSize(product.shoe_size ?? '');
    setDescription(product.description);
    setImageUrl(product.image_url);
    setGalleryUrls(product.gallery_urls ?? []);
    setVideoUrl(product.video_url ?? '');
    setSellingPrice(String(product.selling_price));
    setSourcingCost(String(product.sourcing_cost));
    setIsFeatured3d(product.is_featured_3d);
    setShowAddForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    setAdminFeedback(null);
    try {
      const publicUrl = await uploadProductVideo(file);
      setVideoUrl(publicUrl);
      setAdminFeedback('Video uploaded to Supabase bucket bon-etat-products.');
    } catch (err) {
      // Fallback: use Data URL (persists in localStorage up to 2MB) or Object URL for instant playback
      if (file.size <= 2 * 1024 * 1024) {
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () =>
            resolve(typeof reader.result === 'string' ? reader.result : '');
          reader.readAsDataURL(file);
        });
        if (dataUrl) {
          setVideoUrl(dataUrl);
        } else {
          setVideoUrl(URL.createObjectURL(file));
        }
      } else {
        setVideoUrl(URL.createObjectURL(file));
      }
      setAdminFeedback(
        `Storage upload note (${err instanceof Error ? err.message : 'bucket pending'}): loaded local video preview for this piece.`
      );
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingGallery(true);
    setAdminFeedback(null);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        try {
          const url = await uploadProductPhoto(file);
          uploaded.push(url);
        } catch {
          const dataUrl = await new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.readAsDataURL(file);
          });
          if (dataUrl) uploaded.push(dataUrl);
        }
      }
      setGalleryUrls((prev) => Array.from(new Set([...prev, ...uploaded])));
      setAdminFeedback(`Added ${uploaded.length} gallery photo(s).`);
    } finally {
      setUploadingGallery(false);
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim() || !sellingPrice) return;
    setCreatingProduct(true);
    const payload: CreateProductInput = {
      title: title.trim(),
      category,
      size_condition: sizeCondition.trim() || '1-of-1 Archival Piece',
      clothes_size:
        category === 'Clothes' || category === 'Packs'
          ? clothesSize || null
          : null,
      shoe_size:
        category === 'Shoes' || category === 'Packs'
          ? shoeSize || null
          : null,
      description: description.trim(),
      image_url: imageUrl.trim(),
      gallery_urls:
        galleryUrls.length > 0
          ? Array.from(new Set([imageUrl.trim(), ...galleryUrls]))
          : [imageUrl.trim()],
      video_url: videoUrl.trim() || null,
      selling_price: Number(sellingPrice),
      sourcing_cost: Number(sourcingCost || 0),
      is_featured_3d: isFeatured3d,
      status: 'available',
    };

    try {
      if (editingProductId) {
        const { status: _ignoredStatus, ...patch } = payload;
        await onUpdateProduct(editingProductId, patch);
        setAdminFeedback(`Updated "${payload.title}".`);
      } else {
        await onCreateProduct(payload);
        setAdminFeedback('New 1-of-1 piece published to archive.');
      }
      resetForm();
      setShowAddForm(false);
    } finally {
      setCreatingProduct(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#ECEAE4] text-[#0F1923]">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-40 bg-[#111111] text-[#ECEAE4] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToStorefront}
              className="micro-label text-[10px] tracking-[0.18em] border border-white/25 hover:border-white px-3.5 py-2 flex items-center gap-2 transition-colors"
            >
              <ArrowLeft size={14} />
              <span className="hidden sm:inline">STOREFRONT</span>
            </button>
            <div>
              <h1 className="font-serifDisplay font-bold text-lg sm:text-xl tracking-[0.04em]">
                BON ÉTAT — ADMIN FULFILLMENT
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 micro-label text-[9.5px] tracking-[0.16em] px-3 py-1.5 border ${
                isLiveSupabase
                  ? 'border-emerald-400/40 text-emerald-300 bg-emerald-950/40'
                  : 'border-amber-400/40 text-amber-200 bg-amber-950/30'
              }`}
            >
              <Database size={12} />
              <span>
                {isLiveSupabase ? 'SUPABASE LIVE' : 'LOCAL FALLBACK MODE'}
              </span>
            </span>

            <button
              type="button"
              onClick={handleRefresh}
              className="micro-label text-[10px] tracking-[0.18em] bg-[#ECEAE4] text-[#111111] hover:bg-white px-3.5 py-2 flex items-center gap-1.5 transition-colors"
            >
              <RefreshCw
                size={13}
                className={refreshing ? 'animate-spin' : ''}
              />
              <span>SYNC</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Schema Notice Banner if Supabase still has legacy tables */}
        {!isLiveSupabase && schemaNote && (
          <div className="bg-[#F4F2ED] border border-[#0F1923]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <p className="micro-label text-[10px] tracking-[0.18em] font-semibold mb-1">
                SUPABASE SCHEMA SETUP REQUIRED FOR LIVE DB
              </p>
              <p className="text-[#0F1923]/75">{schemaNote}</p>
            </div>
            <span className="micro-label text-[10px] tracking-[0.16em] bg-[#111111] text-[#ECEAE4] px-3 py-1.5 shrink-0">
              FILE: supabase/schema.sql
            </span>
          </div>
        )}

        {adminFeedback && (
          <div className="bg-[#111111] text-[#ECEAE4] px-4 py-3 text-xs flex items-center justify-between">
            <span>{adminFeedback}</span>
            <button
              type="button"
              onClick={() => setAdminFeedback(null)}
              className="underline text-[11px]"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#F7F6F3] border border-[#0F1923]/15 p-5">
            <p className="micro-label text-[10px] tracking-[0.18em] text-[#0F1923]/60">
              DELIVERED REVENUE
            </p>
            <p className="font-serifDisplay font-bold text-2xl sm:text-3xl mt-2">
              {totalRevenue.toLocaleString()} DH
            </p>
            <p className="text-[11px] text-[#0F1923]/60 mt-1">
              {deliveredOrders.length} طلبات (تم التسليم)
            </p>
          </div>

          <div className="bg-[#F7F6F3] border border-[#0F1923]/15 p-5">
            <p className="micro-label text-[10px] tracking-[0.18em] text-[#0F1923]/60">
              NET PROFIT
            </p>
            <p className="font-serifDisplay font-bold text-2xl sm:text-3xl mt-2">
              {netProfit.toLocaleString()} DH
            </p>
            <p className="text-[11px] text-[#0F1923]/60 mt-1">
              Selling price minus sourcing cost
            </p>
          </div>

          <div className="bg-[#F7F6F3] border border-[#0F1923]/15 p-5">
            <p className="micro-label text-[10px] tracking-[0.18em] text-[#0F1923]/60">
              PENDING DISPATCH
            </p>
            <p className="font-serifDisplay font-bold text-2xl sm:text-3xl mt-2">
              {pendingCount}
            </p>
            <p className="text-[11px] text-[#0F1923]/60 mt-1">
              قيد الانتظار &amp; تم الجمع
            </p>
          </div>

          <div className="bg-[#F7F6F3] border border-[#0F1923]/15 p-5">
            <p className="micro-label text-[10px] tracking-[0.18em] text-[#0F1923]/60">
              AVAILABLE 1-OF-1 STOCK
            </p>
            <p className="font-serifDisplay font-bold text-2xl sm:text-3xl mt-2">
              {availableCount} / {products.length}
            </p>
            <p className="text-[11px] text-[#0F1923]/60 mt-1">
              Active pieces in archive
            </p>
          </div>
        </section>

        {/* Tab Switcher */}
        <div className="flex items-center justify-between border-b border-[#0F1923]/15 pb-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`micro-label text-[11px] tracking-[0.18em] px-5 py-2.5 border transition-colors ${
                activeTab === 'orders'
                  ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                  : 'bg-[#F7F6F3] text-[#0F1923] border-[#0F1923]/20'
              }`}
            >
              ORDERS FULFILLMENT ({orders.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('inventory')}
              className={`micro-label text-[11px] tracking-[0.18em] px-5 py-2.5 border transition-colors ${
                activeTab === 'inventory'
                  ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                  : 'bg-[#F7F6F3] text-[#0F1923] border-[#0F1923]/20'
              }`}
            >
              1-OF-1 INVENTORY ({products.length})
            </button>
          </div>

          {activeTab === 'inventory' && (
            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="micro-label text-[10px] tracking-[0.18em] bg-[#111111] text-[#ECEAE4] px-4 py-2.5 flex items-center gap-2 hover:bg-[#0F1923]"
            >
              <Plus size={14} />
              <span>ADD 1-OF-1 PIECE</span>
            </button>
          )}
        </div>

        {/* === ORDERS FULFILLMENT TAB === */}
        {activeTab === 'orders' && (
          <section className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', ...ORDER_STATUSES] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`micro-label text-[10.5px] px-3 py-1.5 border ${
                      statusFilter === st
                        ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                        : 'bg-[#F7F6F3] text-[#0F1923]/75 border-[#0F1923]/20'
                    }`}
                  >
                    {st === 'ALL' ? 'الكل' : ORDER_STATUS_LABELS[st]}
                  </button>
                ))}
              </div>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search order code, client, phone, city..."
                className="bg-[#F7F6F3] border border-[#0F1923]/20 px-3.5 py-2 text-xs w-full md:w-72 focus:outline-none focus:border-[#0F1923]"
              />
            </div>

            {filteredOrders.length === 0 ? (
              <div className="bg-[#F7F6F3] border border-[#0F1923]/12 p-12 text-center">
                <p className="font-serifDisplay text-lg mb-1">
                  No orders matching this filter
                </p>
                <p className="text-xs text-[#0F1923]/65">
                  Reserve any 1-of-1 piece on the storefront to see live COD
                  orders appear here immediately.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order) => {
                  const profit =
                    Number(order.selling_price) - Number(order.sourcing_cost);
                  const noteValue =
                    noteDrafts[order.id] ?? order.admin_note ?? '';

                  return (
                    <div
                      key={order.id}
                      className="bg-[#F7F6F3] border border-[#0F1923]/15 p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center"
                    >
                      {/* Piece & Order Code */}
                      <div className="lg:col-span-4 flex items-center gap-3.5">
                        <div className="w-16 h-20 shrink-0 bg-[#ECEAE4] border border-[#0F1923]/10 overflow-hidden">
                          {order.product_image && (
                            <img
                              src={order.product_image}
                              alt={order.product_title}
                              className="w-full h-full object-cover object-top"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="micro-label text-[10px] tracking-[0.18em] font-bold">
                              {order.order_code}
                            </span>
                            <span
                              className={`text-[10px] px-2 py-0.5 border font-medium ${
                                ORDER_STATUS_BADGE[order.status]
                              }`}
                            >
                              {ORDER_STATUS_LABELS[order.status]}
                            </span>
                          </div>
                          <h3 className="font-serifDisplay font-semibold text-sm truncate">
                            {order.product_title}
                          </h3>
                          <p className="text-[11px] text-[#0F1923]/65">
                            {order.product_category} •{' '}
                            {new Date(order.created_at).toLocaleDateString(
                              'en-GB'
                            )}
                          </p>
                        </div>
                      </div>

                      {/* Client Details */}
                      <div className="lg:col-span-3 text-xs space-y-0.5">
                        <p className="font-semibold">{order.customer_name}</p>
                        <p className="text-[#0F1923]/80">
                          {order.customer_phone} • {order.customer_city}
                        </p>
                        <p className="text-[#0F1923]/60 truncate">
                          {order.customer_address}
                        </p>
                      </div>

                      {/* Financials */}
                      <div className="lg:col-span-2 text-xs space-y-0.5">
                        <p className="font-semibold">
                          Total: {order.total_price.toLocaleString()} DH
                        </p>
                        <p className="text-[#0F1923]/70">
                          Piece {order.selling_price} + {order.delivery_fee} DH
                        </p>
                        <p className="text-emerald-800 font-medium">
                          Margin: +{profit.toLocaleString()} DH
                        </p>
                      </div>

                      {/* Fulfillment Status & Note */}
                      <div className="lg:col-span-3 flex flex-col gap-2">
                        <select
                          aria-label={`Status for ${order.order_code}`}
                          value={order.status}
                          disabled={savingOrderId === order.id}
                          onChange={async (e) => {
                            const nextStatus = e.target.value as OrderStatus;
                            setSavingOrderId(order.id);
                            try {
                              await onUpdateOrderStatus(
                                order.id,
                                nextStatus,
                                noteValue || null
                              );
                              if (
                                nextStatus === 'malghi' ||
                                nextStatus === 'mortaja3'
                              ) {
                                setAdminFeedback(
                                  `Order ${order.order_code} marked ${ORDER_STATUS_LABELS[nextStatus]} — piece automatically relisted on storefront.`
                                );
                              } else if (nextStatus === 'tama taslim') {
                                setAdminFeedback(
                                  `Order ${order.order_code} (${ORDER_STATUS_LABELS[nextStatus]}) — piece marked SOLD.`
                                );
                              }
                            } finally {
                              setSavingOrderId(null);
                            }
                          }}
                          className="bg-white border border-[#0F1923]/25 px-3 py-2 text-xs font-medium focus:outline-none focus:border-[#0F1923]"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {ORDER_STATUS_LABELS[st]}
                            </option>
                          ))}
                        </select>

                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={noteValue}
                            onChange={(e) =>
                              setNoteDrafts((prev) => ({
                                ...prev,
                                [order.id]: e.target.value,
                              }))
                            }
                            placeholder="Courier / admin note..."
                            className="flex-1 bg-white border border-[#0F1923]/20 px-2.5 py-1.5 text-[11px] focus:outline-none focus:border-[#0F1923]"
                          />
                          <button
                            type="button"
                            aria-label="Save note"
                            onClick={async () => {
                              setSavingOrderId(order.id);
                              try {
                                await onUpdateOrderStatus(
                                  order.id,
                                  order.status,
                                  noteValue || null
                                );
                              } finally {
                                setSavingOrderId(null);
                              }
                            }}
                            className="bg-[#111111] text-[#ECEAE4] px-2.5 py-1.5 text-[11px] hover:bg-[#0F1923]"
                          >
                            <Check size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* === 1-OF-1 INVENTORY TAB === */}
        {activeTab === 'inventory' && (
          <section className="space-y-6">
            {showAddForm && (
              <form
                onSubmit={handleCreateSubmit}
                className="bg-[#F7F6F3] border border-[#0F1923]/20 p-6 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-[#0F1923]/12 pb-3">
                  <h2 className="font-serifDisplay font-bold text-xl">
                    {editingProductId
                      ? 'Edit 1-of-1 Piece'
                      : 'Register New 1-of-1 Piece'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setShowAddForm(false);
                    }}
                    className="micro-label text-[10px] underline"
                  >
                    CANCEL
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                      TITLE *
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Vintage Camel Trench Coat"
                      className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                      CATEGORY *
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as ProductCategory)
                      }
                      className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                    >
                      {PRODUCT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                      SIZE &amp; CONDITION *
                    </label>
                    <input
                      type="text"
                      required
                      value={sizeCondition}
                      onChange={(e) => setSizeCondition(e.target.value)}
                      placeholder="e.g. Size L • 9.5/10"
                      className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                {/* Context-Aware Standardized Size Selectors for Storefront Filter Sync */}
                {(category === 'Clothes' ||
                  category === 'Shoes' ||
                  category === 'Packs') && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#ECEAE4]/60 p-3 border border-[#0F1923]/12">
                    {(category === 'Clothes' || category === 'Packs') && (
                      <div>
                        <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                          CLOTHES SIZE (FILTER TAG)
                        </label>
                        <select
                          value={clothesSize}
                          onChange={(e) => setClothesSize(e.target.value)}
                          className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                        >
                          <option value="">None / Unspecified</option>
                          {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((sz) => (
                            <option key={sz} value={sz}>
                              {sz}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {(category === 'Shoes' || category === 'Packs') && (
                      <div>
                        <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                          SHOE SIZE EU (FILTER TAG)
                        </label>
                        <select
                          value={shoeSize}
                          onChange={(e) => setShoeSize(e.target.value)}
                          className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                        >
                          <option value="">None / Unspecified</option>
                          {['39', '40', '41', '42', '43', '44', '45'].map(
                            (sz) => (
                              <option key={sz} value={sz}>
                                EU {sz}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                      SELLING PRICE (DH) *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={sellingPrice}
                      onChange={(e) => setSellingPrice(e.target.value)}
                      placeholder="1490"
                      className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                      SOURCING COST (DH)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={sourcingCost}
                      onChange={(e) => setSourcingCost(e.target.value)}
                      placeholder="650"
                      className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isFeatured3d}
                        onChange={(e) => setIsFeatured3d(e.target.checked)}
                        className="accent-[#111111]"
                      />
                      <span className="micro-label text-[10px] tracking-[0.15em]">
                        FEATURE IN 3D CAROUSEL
                      </span>
                    </label>
                  </div>
                </div>

                {/* 3 Media Inputs: Video + Primary Cover Photo + Multi-Image Gallery */}
                <div className="space-y-4 bg-[#ECEAE4]/50 p-4 border border-[#0F1923]/12">
                  {/* 1. Product Video (.mp4 / .webm / .mov) */}
                  <div className="space-y-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                          1. PRODUCT VIDEO (.MP4 / .WEBM / .MOV)
                        </label>
                        <label className="flex items-center justify-center gap-2 border border-dashed border-[#0F1923]/35 bg-white px-4 py-3 text-xs cursor-pointer hover:border-[#0F1923]">
                          <Video size={14} />
                          <span>
                            {uploadingVideo
                              ? 'Uploading video...'
                              : 'Upload Product Video'}
                          </span>
                          <input
                            type="file"
                            accept="video/mp4,video/webm,video/quicktime,video/*"
                            onChange={handleVideoUpload}
                            className="hidden"
                          />
                        </label>
                      </div>
                      <div>
                        <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                          OR VIDEO URL (OPTIONAL)
                        </label>
                        <input
                          type="text"
                          value={videoUrl}
                          onChange={(e) => setVideoUrl(e.target.value)}
                          placeholder="/videos/video_1.mp4 or https://..."
                          className="w-full bg-white border border-[#0F1923]/25 px-3 py-2.5 text-xs"
                        />
                      </div>
                    </div>

                    {videoUrl && (
                      <div className="flex items-center gap-3 bg-white border border-[#0F1923]/15 p-2">
                        <video
                          src={videoUrl}
                          muted
                          playsInline
                          controls
                          className="w-24 h-16 object-cover bg-black"
                        />
                        <div className="flex-1 min-w-0 text-[11px] text-[#0F1923]/75 truncate">
                          Video attached and ready
                        </div>
                        <button
                          type="button"
                          onClick={() => setVideoUrl('')}
                          className="text-[11px] text-red-700 hover:underline px-2"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 2. Primary Cover Photo */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                        2. PRIMARY COVER PHOTO (BUCKET: bon-etat-products)
                      </label>
                      <label className="flex items-center justify-center gap-2 border border-dashed border-[#0F1923]/35 bg-white px-4 py-3 text-xs cursor-pointer hover:border-[#0F1923]">
                        <Upload size={14} />
                        <span>
                          {uploadingPhoto
                            ? 'Uploading...'
                            : 'Choose Primary Cover Photo'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePrimaryPhotoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>

                    <div>
                      <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                        OR PRIMARY IMAGE URL *
                      </label>
                      <input
                        type="text"
                        required
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="/images/catalog/... or https://..."
                        className="w-full bg-white border border-[#0F1923]/25 px-3 py-2.5 text-xs"
                      />
                    </div>
                  </div>

                  {/* 3. Additional Gallery Photos (Multi-Select) */}
                  <div>
                    <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                      3. ADDITIONAL GALLERY PHOTOS (MULTI-SELECT)
                    </label>
                    <label className="flex items-center justify-center gap-2 border border-dashed border-[#0F1923]/35 bg-white px-4 py-3 text-xs cursor-pointer hover:border-[#0F1923]">
                      <Upload size={14} />
                      <span>
                        {uploadingGallery
                          ? 'Uploading gallery photos...'
                          : 'Add Multiple Angle Photos'}
                      </span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleGalleryUpload}
                        className="hidden"
                      />
                    </label>

                    {galleryUrls.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {galleryUrls.map((url, idx) => (
                          <div
                            key={`${url}-${idx}`}
                            className="relative w-14 h-18 border border-[#0F1923]/20 bg-white overflow-hidden"
                          >
                            <img
                              src={url}
                              alt={`Gallery ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              aria-label="Remove gallery photo"
                              onClick={() =>
                                setGalleryUrls((prev) =>
                                  prev.filter((_, i) => i !== idx)
                                )
                              }
                              className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#111111] text-white flex items-center justify-center"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block micro-label text-[10px] tracking-[0.16em] mb-1">
                    DESCRIPTION &amp; FABRIC NOTES
                  </label>
                  <textarea
                    rows={2}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Fabric provenance, era, condition details..."
                    className="w-full bg-white border border-[#0F1923]/25 px-3 py-2 text-xs"
                  />
                </div>

                <button
                  type="submit"
                  disabled={
                    creatingProduct ||
                    uploadingVideo ||
                    uploadingPhoto ||
                    uploadingGallery
                  }
                  className="bg-[#111111] hover:bg-[#0F1923] disabled:opacity-60 text-[#ECEAE4] micro-label text-[11px] tracking-[0.2em] px-8 py-3.5 transition-colors"
                >
                  {creatingProduct
                    ? 'SAVING...'
                    : editingProductId
                      ? 'SAVE CHANGES'
                      : 'PUBLISH 1-OF-1 PIECE'}
                </button>
              </form>
            )}

            {/* Inventory Status Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { key: 'ALL', label: `ALL (${products.length})` },
                  {
                    key: 'available',
                    label: `AVAILABLE (${products.filter((p) => p.status === 'available').length})`,
                  },
                  {
                    key: 'reserved',
                    label: `RESERVED (${products.filter((p) => p.status === 'reserved').length})`,
                  },
                  {
                    key: 'sold',
                    label: `SOLD (${products.filter((p) => p.status === 'sold').length})`,
                  },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setInventoryStatusFilter(pill.key)}
                  className={`micro-label text-[10px] tracking-[0.16em] px-3.5 py-1.5 border transition-colors ${
                    inventoryStatusFilter === pill.key
                      ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                      : 'bg-[#F7F6F3] text-[#0F1923]/80 border-[#0F1923]/20 hover:border-[#0F1923]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {products
                .filter(
                  (p) =>
                    inventoryStatusFilter === 'ALL' ||
                    p.status === inventoryStatusFilter
                )
                .map((product) => {
                  const linkedOrder =
                    product.status === 'reserved' || product.status === 'sold'
                      ? orders.find((o) => o.product_id === product.id)
                      : undefined;

                  return (
                    <div
                      key={product.id}
                      className={`bg-[#F7F6F3] border p-4 flex gap-4 ${
                        product.status === 'reserved'
                          ? 'border-amber-400 bg-amber-50/40'
                          : 'border-[#0F1923]/15'
                      }`}
                    >
                      <div className="w-20 aspect-[3/4] shrink-0 bg-[#ECEAE4] border border-[#0F1923]/10 overflow-hidden">
                        <img
                          src={product.image_url}
                          alt={product.title}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serifDisplay font-semibold text-sm leading-snug">
                              {product.title}
                            </h3>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => openEditProduct(product)}
                                aria-label={`Edit ${product.title}`}
                                className="text-[#0F1923]/55 hover:text-[#0F1923] p-0.5"
                              >
                                <Pencil size={13} />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteProduct(product.id)}
                                aria-label={`Delete ${product.title}`}
                                className="text-[#0F1923]/40 hover:text-red-700 p-0.5"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5 mt-1">
                            <span
                              className={`text-[9.5px] font-semibold uppercase px-2 py-0.5 border ${
                                product.status === 'reserved'
                                  ? 'bg-amber-100 text-amber-900 border-amber-300'
                                  : product.status === 'sold'
                                    ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                                    : 'bg-emerald-50 text-emerald-900 border-emerald-300'
                              }`}
                            >
                              {product.status}
                            </span>
                            <span className="micro-label text-[9.5px] tracking-[0.12em] text-[#0F1923]/60">
                              {product.category.toUpperCase()} •{' '}
                              {product.selling_price.toLocaleString()} DH
                            </span>
                          </div>

                          {linkedOrder && (
                            <p className="mt-1.5 text-[11px] font-medium text-amber-950 bg-amber-100/80 border border-amber-300/70 px-2 py-1">
                              {linkedOrder.order_code} •{' '}
                              {linkedOrder.customer_name} (
                              {linkedOrder.customer_phone})
                            </p>
                          )}
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <select
                            aria-label={`Status for ${product.title}`}
                            value={product.status}
                            onChange={(e) =>
                              onUpdateProduct(product.id, {
                                status: e.target.value as ProductStatus,
                              })
                            }
                            className="bg-white border border-[#0F1923]/25 px-2 py-1 text-[11px] font-medium"
                          >
                            {PRODUCT_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() =>
                              onUpdateProduct(product.id, {
                                is_featured_3d: !product.is_featured_3d,
                              })
                            }
                            className={`micro-label text-[9px] tracking-[0.15em] px-2.5 py-1 border flex items-center gap-1 ${
                              product.is_featured_3d
                                ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                                : 'bg-white text-[#0F1923]/70 border-[#0F1923]/20'
                            }`}
                          >
                            <Sparkles size={10} />
                            <span>3D</span>
                          </button>

                          {product.status !== 'available' && (
                            <button
                              type="button"
                              onClick={async () => {
                                await onUpdateProduct(product.id, {
                                  status: 'available',
                                });
                                setAdminFeedback(
                                  `"${product.title}" relisted — now live on the customer storefront.`
                                );
                              }}
                              className="micro-label text-[9.5px] tracking-[0.12em] bg-[#111111] hover:bg-[#0F1923] text-[#ECEAE4] px-2.5 py-1 flex items-center gap-1 transition-colors"
                            >
                              <RotateCcw size={10} />
                              <span>Reappear on Website</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
