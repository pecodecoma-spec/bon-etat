import React from 'react';
import { ProductCategory } from '../types';
import { TranslationBundle } from '../i18n/translations';

interface CategoryStripProps {
  t: TranslationBundle;
  onSelectCategory: (category: ProductCategory) => void;
}

const CATEGORY_CARDS: { key: ProductCategory; image: string; alt: string }[] = [
  {
    key: 'Clothes',
    image: '/images/catalog/suit-windowpane.jpg',
    alt: 'Tailored vintage charcoal windowpane wool suit',
  },
  {
    key: 'Watches',
    image: '/images/catalog/watch-chronograph.svg',
    alt: 'Vintage mechanical dress chronograph watch',
  },
  {
    key: 'Shoes',
    image: '/images/catalog/shoes-cognac-brogue-1.jpg',
    alt: 'Hand-patinated cognac brogue Oxford dress shoes',
  },
  {
    key: 'Packs',
    image: '/images/catalog/knit-camel-set.jpg',
    alt: 'Complete 1-of-1 vintage outfit pack',
  },
];

export const CategoryStrip: React.FC<CategoryStripProps> = ({
  t,
  onSelectCategory,
}) => {
  return (
    <section
      aria-label="Shop by Category"
      className="bg-[#111111] text-[#ECEAE4] py-12 sm:py-16"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {CATEGORY_CARDS.map((item, idx) => {
            const label = t.categories[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectCategory(item.key)}
                className="group text-start border border-[#ECEAE4]/20 hover:border-[#ECEAE4]/60 transition-colors duration-300 bg-[#161616] p-4 flex flex-col focus:outline-none focus:ring-1 focus:ring-[#ECEAE4]"
              >
                <div className="relative aspect-square w-full overflow-hidden border border-[#ECEAE4]/15 bg-[#1E1E1E] mb-4">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <span className="absolute top-3 start-3 micro-label text-[10px] bg-[#111111]/85 text-[#ECEAE4] px-2.5 py-1 border border-white/15">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-2 w-full">
                  <h2 className="font-serifDisplay font-bold text-lg sm:text-xl tracking-[0.04em] text-[#ECEAE4]">
                    {label}
                  </h2>
                  <span className="micro-label text-[10px] text-[#ECEAE4]/80 group-hover:text-white transition-all whitespace-nowrap">
                    {t.shopCategoryCta(label)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-[#ECEAE4]/65 leading-relaxed font-light">
                  {t.categoryTaglines[item.key]}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
