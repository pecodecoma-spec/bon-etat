import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { Product } from '../types';
import { TranslationBundle } from '../i18n/translations';

interface SearchOverlayProps {
  t: TranslationBundle;
  open: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const SUGGESTED_TERMS = ['Suit', 'Watch', 'Brogue', 'Loafer', 'Pack', 'Gurkha'];

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  t,
  open,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = !trimmed
    ? products.slice(0, 6)
    : products.filter((p) => {
        const haystack = [
          p.title,
          p.category,
          p.size_condition,
          p.description,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(trimmed);
      });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Live Catalog Search"
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full bg-[#ECEAE4] text-[#0F1923] border-b border-[#0F1923]/15 shadow-2xl animate-slide-down max-h-[88vh] flex flex-col"
      >
        <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-6">
          <div className="flex items-center gap-4 border-b border-[#0F1923]/25 pb-3.5">
            <Search
              size={18}
              strokeWidth={1.5}
              className="text-[#0F1923]/65 shrink-0"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search.placeholder}
              className="flex-1 bg-transparent text-sm sm:text-base text-[#0F1923] placeholder:text-[#0F1923]/45 placeholder:text-xs focus:outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="p-1.5 text-[#0F1923] hover:bg-[#0F1923] hover:text-white transition-colors"
            >
              <X size={18} strokeWidth={1.6} />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <span className="micro-label text-[9.5px] text-[#0F1923]/55 me-1">
              {t.search.trending}
            </span>
            {SUGGESTED_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="micro-label text-[9.5px] px-3 py-1 border border-[#0F1923]/20 hover:border-[#0F1923] hover:bg-[#111111] hover:text-[#ECEAE4] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto bg-[#F7F6F3] border-t border-[#0F1923]/10">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-6">
            <p className="micro-label text-[10px] text-[#0F1923]/60 mb-4">
              {trimmed
                ? t.search.matchingPieces(matches.length)
                : t.search.featuredCurations}
            </p>

            {matches.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#0F1923]/70">
                {t.search.noResults(query)}
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {matches.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                    className="group text-start flex flex-col"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#ECEAE4] border border-[#0F1923]/10 mb-2">
                      <img
                        src={product.image_url}
                        alt={product.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <h3 className="font-serifDisplay font-semibold text-xs sm:text-[13px] text-[#0F1923] leading-snug group-hover:underline">
                      {product.title}
                    </h3>
                    <span className="text-[11px] font-medium text-[#0F1923]/75 mt-0.5">
                      {product.selling_price.toLocaleString()} DH
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
