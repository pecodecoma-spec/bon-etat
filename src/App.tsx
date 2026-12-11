import React, { useState, useEffect, useCallback } from 'react';
import {
  CategoryFilter,
  CodOrderInput,
  OrderRecord,
  OrderStatus,
  Product,
} from './types';
import { SEED_PRODUCTS } from './data/catalog';
import { Language, TRANSLATIONS } from './i18n/translations';
import {
  CreateProductInput,
  createProductRecord,
  deleteProductRecord,
  fetchStorefrontData,
  lookupOrderByCodeOrPhone,
  placeCodOrder,
  updateOrderStatusAndSync,
  updateProductRecord,
} from './services/storefrontApi';
import { supabase } from './lib/supabase';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryStrip } from './components/CategoryStrip';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { TrustBar } from './components/TrustBar';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { UtilityModals, UtilityModalType } from './components/UtilityModals';
import { AdminDashboard } from './components/AdminDashboard';

const WISHLIST_STORAGE_KEY = 'bon_etat_wishlist_v2';
const LANG_STORAGE_KEY = 'bon_etat_lang';

function loadWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function loadLanguage(): Language {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'en' || raw === 'fr' || raw === 'ar') return raw;
    return 'en';
  } catch {
    return 'en';
  }
}

function isAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname === '/admin' ||
    window.location.hash === '#admin'
  );
}

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(loadLanguage);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isLiveSupabase, setIsLiveSupabase] = useState(false);
  const [schemaNote, setSchemaNote] = useState<string | undefined>(undefined);
  const [viewMode, setViewMode] = useState<'storefront' | 'admin'>(() =>
    isAdminRoute() ? 'admin' : 'storefront'
  );

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('ALL');
  const [wishlistIds, setWishlistIds] = useState<string[]>(loadWishlist);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [utilityModal, setUtilityModal] = useState<UtilityModalType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  // Sync HTML dir="rtl" / "ltr" & lang attribute + persist in localStorage
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  const loadBackend = useCallback(async () => {
    const state = await fetchStorefrontData();
    setProducts(state.products);
    setOrders(state.orders);
    setIsLiveSupabase(state.isLiveSupabase);
    setSchemaNote(state.schemaNote);
  }, []);

  useEffect(() => {
    loadBackend();
  }, [loadBackend]);

  // Live Supabase Realtime subscription on `products` so reserved pieces vanish immediately for all visitors
  useEffect(() => {
    if (!isLiveSupabase) return;

    const channel = supabase
      .channel('bon-etat-products-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'products' },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const inserted = payload.new as Product;
            setProducts((prev) =>
              prev.some((p) => p.id === inserted.id) ? prev : [inserted, ...prev]
            );
          } else if (payload.eventType === 'UPDATE') {
            const updated = payload.new as Product;
            setProducts((prev) =>
              prev.map((p) => (p.id === updated.id ? updated : p))
            );
          } else if (payload.eventType === 'DELETE') {
            const deletedId = (payload.old as { id?: string }).id;
            if (deletedId) {
              setProducts((prev) => prev.filter((p) => p.id !== deletedId));
            }
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [isLiveSupabase]);

  // Cross-tab localStorage sync when running in fallback mode
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'bon_etat_products_v2' || e.key === 'bon_etat_orders_v2') {
        loadBackend();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [loadBackend]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    const onPopOrHash = () => {
      setViewMode(isAdminRoute() ? 'admin' : 'storefront');
    };
    window.addEventListener('popstate', onPopOrHash);
    window.addEventListener('hashchange', onPopOrHash);
    return () => {
      window.removeEventListener('popstate', onPopOrHash);
      window.removeEventListener('hashchange', onPopOrHash);
    };
  }, []);

  useEffect(() => {
    const anyOpen = Boolean(
      quickViewProduct || wishlistOpen || searchOpen || utilityModal
    );
    document.body.dataset.modalOpen = anyOpen ? 'true' : 'false';
  }, [quickViewProduct, wishlistOpen, searchOpen, utilityModal]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setQuickViewProduct(null);
        setWishlistOpen(false);
        setSearchOpen(false);
        setUtilityModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2500);
  }, []);

  const navigateAdmin = (open: boolean) => {
    setViewMode(open ? 'admin' : 'storefront');
    if (open) {
      window.history.pushState(null, '', '#admin');
      window.scrollTo({ top: 0 });
    } else {
      window.history.pushState(null, '', '#');
      window.scrollTo({ top: 0 });
    }
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategoryAndScroll = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    scrollToElement('featured-collection');
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      showToast(exists ? t.toasts.removedWishlist : t.toasts.savedWishlist);
      return next;
    });
  };

  const handlePlaceCodOrder = async (
    input: CodOrderInput
  ): Promise<OrderRecord> => {
    const order = await placeCodOrder(input, isLiveSupabase);
    setOrders((prev) => [order, ...prev]);
    // Immediately mark product as reserved & remove from wishlist so it vanishes from storefront
    setProducts((prev) =>
      prev.map((p) =>
        p.id === input.product.id ? { ...p, status: 'reserved' } : p
      )
    );
    setWishlistIds((prev) => prev.filter((id) => id !== input.product.id));
    showToast(t.toasts.reservedOrder(order.order_code));
    return order;
  };

  const handleUpdateOrderStatus = async (
    orderId: string,
    status: OrderStatus,
    adminNote: string | null
  ) => {
    await updateOrderStatusAndSync(orderId, status, adminNote, isLiveSupabase);
    await loadBackend();
  };

  const handleCreateProduct = async (input: CreateProductInput) => {
    const created = await createProductRecord(input, isLiveSupabase);
    setProducts((prev) => [created, ...prev]);
  };

  const handleUpdateProduct = async (id: string, patch: Partial<Product>) => {
    await updateProductRecord(id, patch, isLiveSupabase);
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...patch } : p))
    );
  };

  const handleDeleteProduct = async (id: string) => {
    await deleteProductRecord(id, isLiveSupabase);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  if (viewMode === 'admin') {
    return (
      <AdminDashboard
        products={products}
        orders={orders}
        isLiveSupabase={isLiveSupabase}
        schemaNote={schemaNote}
        onBackToStorefront={() => navigateAdmin(false)}
        onRefresh={loadBackend}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onCreateProduct={handleCreateProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
      />
    );
  }

  // Public storefront strictly displays ONLY `status === 'available'` 1-of-1 pieces
  const availableProducts = products.filter((p) => p.status === 'available');
  const wishlistProducts = availableProducts.filter((p) =>
    wishlistIds.includes(p.id)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#ECEAE4] text-[#0F1923]">
      <Header
        lang={lang}
        onChangeLang={setLang}
        t={t}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        wishlistCount={wishlistProducts.length}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenTrackOrder={() => setUtilityModal('track')}
        onOpenHelp={() => setUtilityModal('help')}
        onOpenAdmin={() => navigateAdmin(true)}
        onScrollToLookbook={() => scrollToElement('featured-collection')}
      />

      <main className="flex-1">
        <Hero />

        <FeaturedCarousel
          t={t}
          items={availableProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onQuickView={(product) => setQuickViewProduct(product)}
        />

        <CategoryStrip t={t} onSelectCategory={handleCategoryAndScroll} />

        <TrustBar t={t} />
      </main>

      <Footer
        t={t}
        onSelectCategory={setActiveCategory}
        onOpenTrackOrder={() => setUtilityModal('track')}
        onOpenHelp={() => setUtilityModal('help')}
        onOpenAdmin={() => navigateAdmin(true)}
      />

      <QuickViewModal
        t={t}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
        onPlaceCodOrder={handlePlaceCodOrder}
      />

      <WishlistDrawer
        t={t}
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        items={wishlistProducts}
        onRemove={handleToggleWishlist}
        onQuickView={(product) => setQuickViewProduct(product)}
      />

      <SearchOverlay
        t={t}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        products={availableProducts}
        onSelectProduct={(product) => setQuickViewProduct(product)}
      />

      <UtilityModals
        t={t}
        type={utilityModal}
        onClose={() => setUtilityModal(null)}
        onLookupOrder={(q) => lookupOrderByCodeOrPhone(q, isLiveSupabase)}
      />

      {toastMessage && !wishlistOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#111111] text-[#ECEAE4] border border-white/15 px-5 py-3 shadow-xl micro-label text-[10px] flex items-center gap-4 animate-slide-down max-w-[92vw]"
        >
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default App;
