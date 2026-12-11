import React from 'react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { TranslationBundle } from '../i18n/translations';

interface WishlistDrawerProps {
  t: TranslationBundle;
  open: boolean;
  onClose: () => void;
  items: Product[];
  onRemove: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  t,
  open,
  onClose,
  items,
  onRemove,
  onQuickView,
}) => {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.wishlist.heading}
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#F7F6F3] text-[#0F1923] h-full shadow-2xl border-s border-[#0F1923]/15 flex flex-col animate-slide-right"
      >
        <div className="px-6 py-5 bg-[#ECEAE4] border-b border-[#0F1923]/12 flex items-center justify-between">
          <h2 className="font-serifDisplay font-bold text-xl tracking-[0.02em]">
            {t.wishlist.heading} ({items.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-1.5 text-[#0F1923] hover:bg-[#0F1923] hover:text-white transition-colors"
          >
            <X size={18} strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full border border-[#0F1923]/20 flex items-center justify-center mb-4 text-[#0F1923]/60">
                <Heart size={20} strokeWidth={1.35} />
              </div>
              <h3 className="font-serifDisplay font-semibold text-xl text-[#0F1923] mb-2">
                {t.wishlist.emptyTitle}
              </h3>
              <p className="text-xs text-[#0F1923]/65 max-w-[240px] leading-relaxed">
                {t.wishlist.emptyDesc}
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#0F1923]/12">
              {items.map((product) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="w-20 aspect-[3/4] shrink-0 overflow-hidden bg-[#ECEAE4] border border-[#0F1923]/10"
                  >
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onQuickView(product);
                          }}
                          className="text-start font-serifDisplay font-semibold text-sm text-[#0F1923] hover:underline"
                        >
                          {product.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remove ${product.title} from wishlist`}
                          className="text-[#0F1923]/45 hover:text-[#0F1923] p-0.5"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-[#0F1923]/80 mt-1">
                        {product.selling_price.toLocaleString()} DH •{' '}
                        <span className="uppercase">{product.status}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onQuickView(product);
                      }}
                      className="mt-3 w-full bg-[#111111] hover:bg-[#0F1923] text-[#ECEAE4] micro-label text-[10px] py-2.5 flex items-center justify-center gap-2 transition-colors"
                    >
                      <ShoppingBag size={12} strokeWidth={1.6} />
                      <span>
                        {product.status === 'available'
                          ? t.catalog.reserveCod
                          : t.catalog.viewPiece}
                      </span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
