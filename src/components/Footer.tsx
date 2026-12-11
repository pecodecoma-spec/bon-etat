import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { CategoryFilter } from '../types';
import { TranslationBundle } from '../i18n/translations';
import { BonEtatHeritageCrest } from './BrandCrest';

interface FooterProps {
  t: TranslationBundle;
  onSelectCategory: (cat: CategoryFilter) => void;
  onOpenTrackOrder: () => void;
  onOpenHelp: () => void;
  onOpenAdmin: () => void;
}

const FOOTER_CATEGORY_KEYS: CategoryFilter[] = [
  'Clothes',
  'Watches',
  'Shoes',
  'Packs',
  'ALL',
];

export const Footer: React.FC<FooterProps> = ({
  t,
  onSelectCategory,
  onOpenTrackOrder,
  onOpenHelp,
  onOpenAdmin,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToCatalogCategory = (cat: CategoryFilter) => {
    onSelectCategory(cat);
    const el = document.getElementById('featured-collection');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#111111] text-[#ECEAE4] pt-16 pb-10 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/15 items-start">
          {/* Framed Heritage Crest Plaque (#F4F2ED) */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start">
            <BonEtatHeritageCrest className="w-full max-w-[310px]" />
            <p className="mt-4 text-xs text-[#ECEAE4]/65 leading-relaxed max-w-[310px]">
              {t.footer.brandDesc}
            </p>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-3 lg:col-span-2">
            <h3 className="micro-label text-[10px] text-[#ECEAE4]/50 mb-4">
              {t.footer.shopAtelier}
            </h3>
            <ul className="space-y-2.5 text-xs">
              {FOOTER_CATEGORY_KEYS.map((catKey) => (
                <li key={catKey}>
                  <button
                    type="button"
                    onClick={() => scrollToCatalogCategory(catKey)}
                    className="text-[#ECEAE4]/80 hover:text-white transition-colors micro-label text-[11px]"
                  >
                    {catKey === 'ALL' ? t.footer.allPieces : t.categories[catKey]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Service Links */}
          <div className="md:col-span-4 lg:col-span-2">
            <h3 className="micro-label text-[10px] text-[#ECEAE4]/50 mb-4">
              {t.footer.clientService}
            </h3>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={onOpenTrackOrder}
                  className="text-[#ECEAE4]/80 hover:text-white transition-colors micro-label text-[11px]"
                >
                  {t.trackOrder}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenHelp}
                  className="text-[#ECEAE4]/80 hover:text-white transition-colors micro-label text-[11px]"
                >
                  {t.footer.codDelivery}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenHelp}
                  className="text-[#ECEAE4]/80 hover:text-white transition-colors micro-label text-[11px]"
                >
                  {t.footer.sizingCondition}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-[#ECEAE4]/80 hover:text-white transition-colors micro-label text-[11px]"
                >
                  {t.footer.atelierAdmin}
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="md:col-span-12 lg:col-span-4">
            <h3 className="micro-label text-[10px] text-[#ECEAE4]/50 mb-3">
              {t.footer.dispatchTitle}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#ECEAE4]/75 leading-relaxed mb-5">
              {t.footer.dispatchDesc}
            </p>

            {subscribed ? (
              <div className="border border-[#ECEAE4]/30 bg-[#1B1B1B] px-4 py-3.5 flex items-center gap-3 text-xs text-[#ECEAE4]">
                <Check size={16} className="shrink-0 text-[#ECEAE4]" />
                <span>{t.footer.subscribedMsg}</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.footer.emailPlaceholder}
                  className="flex-1 bg-transparent border border-[#ECEAE4]/30 focus:border-[#ECEAE4] px-4 py-3 text-xs text-[#ECEAE4] placeholder:text-[#ECEAE4]/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#ECEAE4] text-[#111111] hover:bg-white transition-colors micro-label text-[11px] px-6 py-3 font-semibold whitespace-nowrap"
                >
                  {t.footer.subscribeBtn}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] micro-label text-[#ECEAE4]/50">
          <span>{t.footer.rights}</span>
          <span>{t.footer.cities}</span>
        </div>
      </div>
    </footer>
  );
};
