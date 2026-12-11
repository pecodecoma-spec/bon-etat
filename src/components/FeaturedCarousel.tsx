import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, X } from 'lucide-react';
import { CategoryFilter, Product } from '../types';
import { TranslationBundle } from '../i18n/translations';

interface FeaturedCarouselProps {
  t: TranslationBundle;
  items: Product[];
  activeCategory: CategoryFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  onQuickView: (product: Product) => void;
}

type CarouselSort = 'featured' | 'price_asc' | 'price_desc';

const CATEGORY_TABS: CategoryFilter[] = [
  'ALL',
  'Clothes',
  'Watches',
  'Shoes',
  'Packs',
];

const CLOTHES_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const SHOE_SIZES = ['39', '40', '41', '42', '43', '44', '45'];

const SCALE_BY_DISTANCE: Record<number, number> = {
  0: 1.0,
  1: 0.88,
  2: 0.77,
  3: 0.66,
};

const BRIGHTNESS_BY_DISTANCE: Record<number, number> = {
  0: 1.0,
  1: 0.94,
  2: 0.88,
  3: 0.82,
};

const Z_INDEX_BY_DISTANCE: Record<number, number> = {
  0: 40,
  1: 30,
  2: 20,
  3: 10,
};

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

export const FeaturedCarousel: React.FC<FeaturedCarouselProps> = ({
  t,
  items,
  activeCategory,
  onSelectCategory,
  onQuickView,
}) => {
  const [clothesSizeFilter, setClothesSizeFilter] = useState<string>('ALL');
  const [shoeSizeFilter, setShoeSizeFilter] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<CarouselSort>('featured');
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const dragStartX = useRef<number | null>(null);
  const didDrag = useRef(false);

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

  const filteredItems = useMemo(() => {
    const matched = items.filter((p) => {
      if (activeCategory !== 'ALL' && p.category !== activeCategory) {
        return false;
      }
      if (clothesSizeFilter !== 'ALL') {
        if (resolveClothesSize(p) !== clothesSizeFilter) return false;
      }
      if (shoeSizeFilter !== 'ALL') {
        if (resolveShoeSize(p) !== shoeSizeFilter) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'price_asc') return a.selling_price - b.selling_price;
      if (sortBy === 'price_desc') return b.selling_price - a.selling_price;
      // 'featured': prioritize is_featured_3d items first, then newest
      if (a.is_featured_3d !== b.is_featured_3d) {
        return a.is_featured_3d ? -1 : 1;
      }
      return (
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    });
  }, [items, activeCategory, clothesSizeFilter, shoeSizeFilter, sortBy]);

  // Reset center card to index 0 whenever filter or sort changes
  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory, clothesSizeFilter, shoeSizeFilter, sortBy]);

  const total = filteredItems.length;

  useEffect(() => {
    if (activeIndex >= total && total > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const stepPrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const stepNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (document.body.dataset.modalOpen === 'true') return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [stepPrev, stepNext]);

  const hasActiveFilters =
    activeCategory !== 'ALL' ||
    clothesSizeFilter !== 'ALL' ||
    shoeSizeFilter !== 'ALL' ||
    sortBy !== 'featured';

  const clearAllFilters = () => {
    onSelectCategory('ALL');
    setClothesSizeFilter('ALL');
    setShoeSizeFilter('ALL');
    setSortBy('featured');
  };

  const getHorizontalOffsetPx = (signedOffset: number): number => {
    const abs = Math.abs(signedOffset);
    const sign = Math.sign(signedOffset);
    if (abs === 0) return 0;

    if (viewportWidth >= 1180) {
      const steps = [0, 158, 286, 392];
      return sign * (steps[abs] ?? 420);
    }
    if (viewportWidth >= 768) {
      const steps = [0, 122, 220, 298];
      return sign * (steps[abs] ?? 320);
    }
    const steps = [0, 74, 134, 182];
    return sign * (steps[abs] ?? 195);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
    didDrag.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    if (Math.abs(e.clientX - dragStartX.current) > 10) {
      didDrag.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (delta > 42) {
      stepPrev();
    } else if (delta < -42) {
      stepNext();
    }
    dragStartX.current = null;
    setTimeout(() => {
      didDrag.current = false;
    }, 60);
  };

  const activeItem = filteredItems[activeIndex] ?? filteredItems[0];
  const showClothesPills =
    activeCategory === 'ALL' ||
    activeCategory === 'Clothes' ||
    activeCategory === 'Packs';
  const showShoePills =
    activeCategory === 'ALL' ||
    activeCategory === 'Shoes' ||
    activeCategory === 'Packs';

  return (
    <section
      id="featured-collection"
      aria-label="Featured Collection Lookbook Carousel"
      className="bg-[#ECEAE4] py-16 sm:py-24 overflow-hidden select-none"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        {/* Centered Serif Heading */}
        <div className="text-center mb-8">
          <p className="micro-label text-[10px] text-[#0F1923]/65 mb-2">
            {t.carousel.eyebrow}
          </p>
          <h2 className="font-serifDisplay font-bold text-3xl sm:text-4xl md:text-[42px] tracking-[0.02em] text-[#0F1923]">
            {t.carousel.heading}
          </h2>
        </div>

        {/* Interactive Category, Size & Price Filter Toolbar */}
        <div className="max-w-5xl mx-auto mb-10 sm:mb-12 border-y border-[#0F1923]/12 py-4 space-y-3.5">
          {/* Row 1: Category Tabs + Price Sort */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Filter featured collection by category"
              className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
            >
              {CATEGORY_TABS.map((catKey) => {
                const active = activeCategory === catKey;
                return (
                  <button
                    key={catKey}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectCategory(catKey)}
                    className={`micro-label text-[10px] px-3.5 py-1.5 border transition-colors ${
                      active
                        ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                        : 'bg-[#F7F6F3]/80 text-[#0F1923]/80 border-[#0F1923]/20 hover:border-[#0F1923] hover:text-[#0F1923]'
                    }`}
                  >
                    {t.categories[catKey]}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <label className="inline-flex items-center gap-2 text-xs">
                <span className="micro-label text-[9.5px] text-[#0F1923]/65">
                  {t.filters.sortLabel}
                </span>
                <select
                  aria-label={t.filters.sortLabel}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as CarouselSort)}
                  className="bg-[#F7F6F3] border border-[#0F1923]/20 px-3 py-1.5 text-xs focus:outline-none focus:border-[#0F1923]"
                >
                  <option value="featured">{t.filters.sortFeatured}</option>
                  <option value="price_asc">{t.filters.sortPriceAsc}</option>
                  <option value="price_desc">{t.filters.sortPriceDesc}</option>
                </select>
              </label>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F1923] hover:opacity-70 underline underline-offset-4 whitespace-nowrap"
                >
                  <X size={12} />
                  <span>{t.filters.clearFilters}</span>
                </button>
              )}
            </div>
          </div>

          {/* Row 2: Smart Context-Aware Size Pills (Hidden on WATCHES) */}
          {(showClothesPills || showShoePills) && (
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 border-t border-[#0F1923]/8">
              {showClothesPills && (
                <div className="flex flex-wrap items-center justify-center gap-1">
                  <span className="micro-label text-[9.5px] text-[#0F1923]/65 me-1.5">
                    {t.filters.clothesSizeLabel}:
                  </span>
                  {['ALL', ...CLOTHES_SIZES].map((sz) => {
                    const active = clothesSizeFilter === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setClothesSizeFilter(sz)}
                        className={`px-2 py-0.5 text-[10px] font-medium border transition-colors ${
                          active
                            ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                            : 'bg-[#F7F6F3]/80 text-[#0F1923]/75 border-[#0F1923]/15 hover:border-[#0F1923]'
                        }`}
                      >
                        {sz === 'ALL' ? t.filters.allSizes : sz}
                      </button>
                    );
                  })}
                </div>
              )}

              {showShoePills && (
                <div className="flex flex-wrap items-center justify-center gap-1">
                  <span className="micro-label text-[9.5px] text-[#0F1923]/65 me-1.5">
                    {t.filters.shoeSizeLabel}:
                  </span>
                  {['ALL', ...SHOE_SIZES].map((sz) => {
                    const active = shoeSizeFilter === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setShoeSizeFilter(sz)}
                        className={`px-2 py-0.5 text-[10px] font-medium border transition-colors ${
                          active
                            ? 'bg-[#111111] text-[#ECEAE4] border-[#111111]'
                            : 'bg-[#F7F6F3]/80 text-[#0F1923]/75 border-[#0F1923]/15 hover:border-[#0F1923]'
                        }`}
                      >
                        {sz === 'ALL' ? t.filters.allSizes : `EU ${sz}`}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Carousel Stage or Clean Empty Filter Prompt */}
        {total === 0 ? (
          <div className="max-w-lg mx-auto py-16 px-6 text-center bg-[#F7F6F3] border border-[#0F1923]/15 space-y-4">
            <p className="font-serifDisplay text-xl text-[#0F1923]">
              {t.filters.noCarouselMatches}
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="bg-[#111111] hover:bg-[#0F1923] text-[#ECEAE4] micro-label text-[10.5px] px-6 py-3 transition-colors"
            >
              {t.filters.clearFilters}
            </button>
          </div>
        ) : (
          <>
            <div
              className="relative h-[430px] sm:h-[490px] md:h-[530px] pb-10 flex items-center justify-center touch-pan-y cursor-grab active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                dragStartX.current = null;
              }}
            >
              {total > 1 && (
                <>
                  <button
                    type="button"
                    onClick={stepPrev}
                    aria-label="Previous featured look"
                    className="hidden sm:flex absolute left-2 lg:left-8 z-50 w-11 h-11 rounded-full bg-[#ECEAE4]/90 hover:bg-[#111111] text-[#0F1923] hover:text-[#ECEAE4] border border-[#0F1923]/20 items-center justify-center transition-colors shadow-sm"
                  >
                    <ChevronLeft size={18} strokeWidth={1.6} />
                  </button>

                  <button
                    type="button"
                    onClick={stepNext}
                    aria-label="Next featured look"
                    className="hidden sm:flex absolute right-2 lg:right-8 z-50 w-11 h-11 rounded-full bg-[#ECEAE4]/90 hover:bg-[#111111] text-[#0F1923] hover:text-[#ECEAE4] border border-[#0F1923]/20 items-center justify-center transition-colors shadow-sm"
                  >
                    <ChevronRight size={18} strokeWidth={1.6} />
                  </button>
                </>
              )}

              {filteredItems.map((product, index) => {
                let offset = index - activeIndex;
                if (total > 1) {
                  const half = Math.floor(total / 2);
                  if (offset > half) offset -= total;
                  if (offset < -half) offset += total;
                  if (total % 2 === 0 && offset === -half) {
                    offset = half;
                  }
                }

                const absDist = Math.abs(offset);
                const isVisible = absDist <= 3;
                const scale = SCALE_BY_DISTANCE[absDist] ?? 0.6;
                const brightness = BRIGHTNESS_BY_DISTANCE[absDist] ?? 0.78;
                const zIndex = Z_INDEX_BY_DISTANCE[absDist] ?? 1;
                const translateX = getHorizontalOffsetPx(offset);
                const translateY = absDist * 8;
                const isCenter = offset === 0;

                return (
                  <div
                    key={product.id}
                    role="button"
                    tabIndex={isCenter ? 0 : -1}
                    aria-hidden={!isVisible}
                    aria-label={
                      isCenter
                        ? `${product.title} — Open 1-of-1 details`
                        : `Center ${product.title}`
                    }
                    onClick={() => {
                      if (!isVisible || didDrag.current) return;
                      if (isCenter) {
                        onQuickView(product);
                      } else {
                        setActiveIndex(index);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (isCenter) onQuickView(product);
                        else setActiveIndex(index);
                      }
                    }}
                    style={{
                      zIndex,
                      opacity: isVisible ? 1 : 0,
                      pointerEvents: isVisible ? 'auto' : 'none',
                      transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
                      filter: `brightness(${brightness})`,
                    }}
                    className={`carousel-card-spring absolute w-[228px] sm:w-[268px] md:w-[298px] aspect-[3/4] border-2 border-white bg-[#F4F2ED] ${
                      isCenter
                        ? 'shadow-[0_24px_48px_rgba(15,25,35,0.22)] cursor-pointer'
                        : 'shadow-[0_14px_28px_rgba(15,25,35,0.14)] cursor-pointer'
                    }`}
                  >
                    <div className="relative w-full h-full overflow-hidden">
                      <img
                        src={product.image_url}
                        alt={product.title}
                        draggable={false}
                        style={{ objectPosition: 'top center' }}
                        className="w-full h-full object-cover object-top"
                      />

                      {isCenter && (
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
                      )}

                      {isCenter && (
                        <>
                          <span
                            className={`absolute top-3.5 left-3.5 micro-label text-[9px] px-3 py-1 rounded-full shadow-sm ${
                              product.status === 'available'
                                ? 'bg-[#ECEAE4] text-[#0F1923]'
                                : 'bg-[#111111] text-[#ECEAE4]'
                            }`}
                          >
                            {product.status === 'available'
                              ? t.carousel.oneOfOneBadge
                              : product.status.toUpperCase()}
                          </span>

                          <span className="vertical-editorial-title absolute right-2.5 top-3.5 max-h-[54%] overflow-hidden micro-label text-[8.5px] sm:text-[9px] tracking-[0.22em] text-white/95 drop-shadow">
                            {product.category.toUpperCase()}
                          </span>

                          <span className="absolute bottom-3.5 right-3.5 bg-[#111111]/85 backdrop-blur-xs text-[#ECEAE4] micro-label text-[10px] tracking-[0.16em] px-2.5 py-1">
                            {product.selling_price.toLocaleString()} DH
                          </span>
                        </>
                      )}
                    </div>

                    {isCenter && (
                      <button
                        type="button"
                        aria-label={`Reserve ${product.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onQuickView(product);
                        }}
                        style={{ bottom: '-20px' }}
                        className="absolute left-1/2 -translate-x-1/2 z-50 w-10 h-10 rounded-full bg-[#111111] hover:bg-[#0F1923] text-white border-2 border-white shadow-lg flex items-center justify-center transition-transform duration-300 hover:scale-110"
                      >
                        <ShoppingBag size={15} strokeWidth={1.6} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Look Title Caption & Pagination */}
            <div className="mt-4 flex flex-col items-center gap-4">
              <div className="text-center">
                <h3 className="font-serifDisplay font-semibold text-lg sm:text-xl text-[#0F1923]">
                  {activeItem.title}
                </h3>
                <p className="micro-label text-[10px] text-[#0F1923]/65 mt-0.5">
                  {activeItem.size_condition} •{' '}
                  {t.filters.showingCount(total)}
                </p>
              </div>

              {total > 1 && (
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={stepPrev}
                    aria-label="Previous slide"
                    className="sm:hidden p-1.5 text-[#0F1923]/75 hover:text-[#0F1923]"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <div
                    className="flex items-center gap-2"
                    role="tablist"
                    aria-label="Carousel pagination"
                  >
                    {filteredItems.map((item, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`Go to ${item.title}`}
                          onClick={() => setActiveIndex(idx)}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            active
                              ? 'w-7 bg-[#0F1923]'
                              : 'w-1.5 bg-[#0F1923]/25 hover:bg-[#0F1923]/55'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={stepNext}
                    aria-label="Next slide"
                    className="sm:hidden p-1.5 text-[#0F1923]/75 hover:text-[#0F1923]"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
