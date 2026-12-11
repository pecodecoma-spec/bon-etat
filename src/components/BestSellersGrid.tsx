import React, { useState, useEffect, useMemo } from 'react';
import { Heart, ShoppingBag, Eye, SlidersHorizontal, X } from 'lucide-react';
import { CategoryFilter, Product } from '../types';
import { TranslationBundle } from '../i18n/translations';

interface BestSellersGridProps {
  t: TranslationBundle;
  products: Product[];
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

type SortOption = 'newest' | 'price_asc' | 'price_desc';
type BudgetOption = 'all' | 'under_300' | '300_700' | '700_plus';

const FILTER_KEYS: CategoryFilter[] = [
  'ALL',
  'Clothes',
  'Watches',
  'Shoes',
  'Packs',
];

const CLOTHES_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SHOE_SIZES = ['39', '40', '41', '42', '43', '44', '45'];

function resolveClothesSize(product: Product): string | null {
  if (product.clothes_size) return product.clothes_size.toUpperCase();
  const match = product.size_condition.match(/\bSize\s+(XS|S|M|L|XL|XXL)\b/i);
  return match ? match[1].toUpperCase() : null;
}

function resolveShoeSize(product: Product): string | null {
  if (product.shoe_size) return product.shoe_size;
  const match = product.size_condition.match(/\bEU\s+(39|40|41|42|43|44|45)\b/i);
  return match ? match[1] : null;
}

export const BestSellersGrid: React.FC<BestSellersGridProps> = ({
  t,
  products,
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
}) => {
  const [clothesSizeFilter, setClothesSizeFilter] = useState<string>('ALL');
  const [shoeSizeFilter, setShoeSizeFilter] = useState<string>('ALL');
  const [budgetFilter, setBudgetFilter] = useState<BudgetOption>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Reset incompatible size filters when switching categories
  useEffect(() => {
    if (activeCategory === 'Clothes') {
      setShoeSizeFilter('ALL');
    } else if (activeCategory === 'Shoes') {
      setClothesSizeFilter('ALL');
    } else if (activeCategory === 'Watches') {
      setClothesSizeFilter('ALL');
      setShoeSizeFilter('ALL');
    }
  }, [activeCategory]);

  const hasActiveFilters =
    activeCategory !== 'ALL' ||
    clothesSizeFilter !== 'ALL' ||
    shoeSizeFilter !== 'ALL' ||
    budgetFilter !== 'all' ||
    sortBy !== 'newest';

  const clearAllFilters = () => {
    onSelectCategory('ALL');
    setClothesSizeFilter('ALL');
    setShoeSizeFilter('ALL');
    setBudgetFilter('all');
    setSortBy('newest');
  };

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => {
      if (activeCategory !== 'ALL' && p.category !== activeCategory) {
        return false;
      }

      if (clothesSizeFilter !== 'ALL') {
        const cSize = resolveClothesSize(p);
        if (cSize !== clothesSizeFilter) return false;
      }

      if (shoeSizeFilter !== 'ALL') {
        const sSize = resolveShoeSize(p);
        if (sSize !== shoeSizeFilter) return false;
      }

      if (budgetFilter === 'under_300' && p.selling_price >= 300) {
        return false;
      }
      if (
        budgetFilter === '300_700' &&
        (p.selling_price < 300 || p.selling_price > 700)
      ) {
        return false;
      }
      if (budgetFilter === '700_plus' && p.selling_price <= 700) {
        return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.selling_price - b.selling_price;
      if (sortBy === 'price_desc') return b.selling_price - a.selling_price;
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    });
  }, [
    products,
    activeCategory,
    clothesSizeFilter,
    shoeSizeFilter,
    budgetFilter,
    sortBy,
  ]);

  const budgetPills: { key: BudgetOption; label: string }[] = [
    { key: 'all', label: t.filters.budgetAll },
    { key: 'under_300', label: t.filters.budgetUnder300 },
    { key: '300_700', label: t.filters.budget300to700 },
    { key: '700_plus', label: t.filters.budget700plus },
  ];

  return (
    <section
      id="catalog"
      aria-label={t.catalog.heading}
      className="bg-[#F7F6F3] text-[#0F1923] py-16 sm:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Heading + Category Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6">
          <div>
            <p className="micro-label text-[10px] text-[#0F1923]/60 mb-2">
              {t.catalog.eyebrow}
            </p>
            <h2 className="font-serifDisplay font-bold text-3xl sm:text-4xl tracking-[0.015em] text-[#0F1923]">
              {t.catalog.heading}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter catalog by collection"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {FILTER_KEYS.map((tabKey) => {
              const active = activeCategory === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(tabKey)}
                  className={`micro-label text-[10px] sm:text-[11px] px-4 py-2 transition-colors border ${
                    active
                      ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                      : 'bg-transparent text-[#0F1923]/75 border-[#0F1923]/20 hover:border-[#0F1923] hover:text-[#0F1923]'
                  }`}
                >
                  {t.categories[tabKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Filter & Sort Toolbar */}
        <div className="border-y border-black/10 bg-[#ECEAE4]/65 px-4 sm:px-6 py-4 mb-10 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Context-Aware Size Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 micro-label text-[10px] text-[#0F1923]/65">
                <SlidersHorizontal size={13} strokeWidth={1.6} />
              </span>

              {activeCategory === 'Clothes' && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="micro-label text-[10px] text-[#0F1923]/70 me-1">
                    {t.filters.clothesSizeLabel}:
                  </span>
                  {['ALL', ...CLOTHES_SIZES].map((sz) => {
                    const active = clothesSizeFilter === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setClothesSizeFilter(sz)}
                        className={`px-2.5 py-1 text-[10.5px] font-medium border transition-colors ${
                          active
                            ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                            : 'bg-[#F7F6F3] text-[#0F1923]/80 border-[#0F1923]/20 hover:border-[#0F1923]'
                        }`}
                      >
                        {sz === 'ALL' ? t.filters.allSizes : sz}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeCategory === 'Shoes' && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="micro-label text-[10px] text-[#0F1923]/70 me-1">
                    {t.filters.shoeSizeLabel}:
                  </span>
                  {['ALL', ...SHOE_SIZES].map((sz) => {
                    const active = shoeSizeFilter === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setShoeSizeFilter(sz)}
                        className={`px-2.5 py-1 text-[10.5px] font-medium border transition-colors ${
                          active
                            ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                            : 'bg-[#F7F6F3] text-[#0F1923]/80 border-[#0F1923]/20 hover:border-[#0F1923]'
                        }`}
                      >
                        {sz === 'ALL' ? t.filters.allSizes : `EU ${sz}`}
                      </button>
                    );
                  })}
                </div>
              )}

              {(activeCategory === 'ALL' || activeCategory === 'Packs') && (
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 text-xs">
                    <span className="micro-label text-[10px] text-[#0F1923]/70">
                      {t.filters.clothesSizeLabel}
                    </span>
                    <select
                      aria-label={t.filters.clothesSizeLabel}
                      value={clothesSizeFilter}
                      onChange={(e) => setClothesSizeFilter(e.target.value)}
                      className="bg-[#F7F6F3] border border-[#0F1923]/20 px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0F1923]"
                    >
                      <option value="ALL">{t.filters.allSizes}</option>
                      {CLOTHES_SIZES.map((sz) => (
                        <option key={sz} value={sz}>
                          {sz}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs">
                    <span className="micro-label text-[10px] text-[#0F1923]/70">
                      {t.filters.shoeSizeLabel}
                    </span>
                    <select
                      aria-label={t.filters.shoeSizeLabel}
                      value={shoeSizeFilter}
                      onChange={(e) => setShoeSizeFilter(e.target.value)}
                      className="bg-[#F7F6F3] border border-[#0F1923]/20 px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0F1923]"
                    >
                      <option value="ALL">{t.filters.allSizes}</option>
                      {SHOE_SIZES.map((sz) => (
                        <option key={sz} value={sz}>
                          EU {sz}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
            </div>

            {/* Budget Filter Pills + Sort Selector */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {budgetPills.map((b) => {
                  const active = budgetFilter === b.key;
                  return (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => setBudgetFilter(b.key)}
                      className={`px-2.5 py-1 text-[10.5px] font-medium border transition-colors ${
                        active
                          ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                          : 'bg-[#F7F6F3] text-[#0F1923]/80 border-[#0F1923]/20 hover:border-[#0F1923]'
                      }`}
                    >
                      {b.label}
                    </button>
                  );
                })}
              </div>

              <label className="inline-flex items-center gap-2 text-xs">
                <span className="micro-label text-[10px] text-[#0F1923]/65">
                  {t.filters.sortLabel}
                </span>
                <select
                  aria-label={t.filters.sortLabel}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-[#F7F6F3] border border-[#0F1923]/20 px-2.5 py-1.5 text-xs focus:outline-none focus:border-[#0F1923]"
                >
                  <option value="newest">{t.filters.sortNewest}</option>
                  <option value="price_asc">{t.filters.sortPriceAsc}</option>
                  <option value="price_desc">{t.filters.sortPriceDesc}</option>
                </select>
              </label>
            </div>
          </div>

          {/* Active Count & Clear Filters Row */}
          <div className="flex items-center justify-between pt-2 border-t border-black/10 text-xs">
            <span className="text-[#0F1923]/75 font-medium">
              {t.filters.showingCount(filteredProducts.length)}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0F1923] hover:opacity-70 transition-opacity underline underline-offset-4"
              >
                <X size={12} />
                <span>{t.filters.clearFilters}</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-[#0F1923]/10 bg-[#ECEAE4]/40 space-y-4">
            <div>
              <p className="font-serifDisplay text-xl text-[#0F1923] mb-2">
                {t.catalog.emptyTitle}
              </p>
              <p className="text-xs text-[#0F1923]/65">{t.catalog.emptyDesc}</p>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="bg-[#111111] text-[#ECEAE4] micro-label text-[10px] px-5 py-2.5 hover:bg-[#0F1923]"
              >
                {t.filters.clearFilters}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isAvailable = product.status === 'available';

              return (
                <article key={product.id} className="group flex flex-col">
                  <div
                    onClick={() => onQuickView(product)}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECEAE4] border border-[#0F1923]/10 cursor-pointer"
                  >
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className={`w-full h-full object-cover object-top transition-transform duration-500 ease-editorial group-hover:scale-[1.04] ${
                        !isAvailable ? 'opacity-70 grayscale-[35%]' : ''
                      }`}
                    />

                    <span
                      className={`absolute top-3 start-3 micro-label text-[9px] px-2.5 py-1 border ${
                        isAvailable
                          ? 'bg-[#F7F6F3]/95 text-[#0F1923] border-[#0F1923]/10'
                          : 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                      }`}
                    >
                      {isAvailable
                        ? t.catalog.oneOfOne
                        : product.status.toUpperCase()}
                    </span>

                    <button
                      type="button"
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.title} from wishlist`
                          : `Save ${product.title} to wishlist`
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      className={`absolute top-3 end-3 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all border ${
                        isWishlisted
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-[#F7F6F3]/90 text-[#0F1923] border-[#0F1923]/15 hover:bg-[#111111] hover:text-white'
                      }`}
                    >
                      <Heart
                        size={15}
                        strokeWidth={1.6}
                        fill={isWishlisted ? 'currentColor' : 'none'}
                      />
                    </button>

                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="absolute inset-x-3 bottom-3 z-20 flex items-center gap-1.5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-editorial"
                    >
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="flex-1 bg-[#111111]/95 hover:bg-[#0F1923] text-[#ECEAE4] micro-label text-[10px] py-2.5 px-3 flex items-center justify-center gap-2 transition-colors"
                      >
                        <ShoppingBag size={13} strokeWidth={1.6} />
                        <span>
                          {isAvailable
                            ? t.catalog.reserveCod
                            : t.catalog.viewPiece}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`Quick view ${product.title}`}
                        className="bg-[#F7F6F3]/95 hover:bg-white text-[#0F1923] p-2.5 border border-[#0F1923]/15 transition-colors"
                      >
                        <Eye size={14} strokeWidth={1.6} />
                      </button>
                    </div>
                  </div>

                  <div className="pt-3.5 flex items-start justify-between gap-3">
                    <div>
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-start font-serifDisplay font-semibold text-[15px] sm:text-base text-[#0F1923] hover:underline underline-offset-4 leading-snug"
                      >
                        {product.title}
                      </button>
                      <p className="micro-label text-[9.5px] text-[#0F1923]/55 mt-1">
                        {t.categories[product.category]} •{' '}
                        {product.size_condition}
                      </p>
                    </div>
                    <span className="font-sansEditorial font-semibold text-xs sm:text-[13px] tracking-[0.06em] text-[#0F1923] whitespace-nowrap pt-0.5">
                      {product.selling_price.toLocaleString()} DH
                    </span>
                  </div>

                  <div className="mt-2.5 flex sm:hidden items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="flex-1 bg-[#111111] text-[#ECEAE4] micro-label text-[10px] py-2"
                    >
                      {isAvailable
                        ? t.catalog.reserveOneOfOne
                        : t.catalog.viewDetails}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
