import React, { useState } from 'react';
import { Menu, X, Search } from 'lucide-react';
import { CategoryFilter, ProductCategory } from '../types';
import { Language, TranslationBundle } from '../i18n/translations';
import { BonEtatNavMark } from './BrandCrest';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationBundle;
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  wishlistCount: number;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenTrackOrder: () => void;
  onOpenHelp: () => void;
  onOpenAdmin: () => void;
  onScrollToLookbook: () => void;
}

const NAV_CATEGORY_KEYS: ProductCategory[] = [
  'Clothes',
  'Watches',
  'Shoes',
  'Packs',
];

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  t,
  activeCategory,
  onSelectCategory,
  wishlistCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenTrackOrder,
  onOpenHelp,
  onOpenAdmin,
  onScrollToLookbook,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (category: CategoryFilter) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const el = document.getElementById('featured-collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* 1. Top Utility Announcement Bar (#111111) */}
      <div className="bg-[#111111] text-[#ECEAE4] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-between text-[10px] sm:text-[11px] micro-label">
          <span className="truncate tracking-[0.14em]">{t.announcement}</span>
          <div className="hidden sm:flex items-center gap-2.5 text-[#ECEAE4]/85 shrink-0">
            <button
              type="button"
              onClick={onScrollToLookbook}
              className="hover:text-white transition-colors"
            >
              {t.lookbook}
            </button>
            <span aria-hidden="true" className="text-[#ECEAE4]/40">
              •
            </span>
            <button
              type="button"
              onClick={onOpenTrackOrder}
              className="hover:text-white transition-colors"
            >
              {t.trackOrder}
            </button>
            <span aria-hidden="true" className="text-[#ECEAE4]/40">
              •
            </span>
            <button
              type="button"
              onClick={onOpenHelp}
              className="hover:text-white transition-colors"
            >
              {t.help}
            </button>
          </div>
        </div>
      </div>

      {/* 2. Sticky Editorial Header (#ECEAE4) */}
      <div className="bg-[#ECEAE4]/95 backdrop-blur-md border-b border-[#0F1923]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
          {/* Left Navigation (Desktop) & Menu + Search Icon (Mobile/Tablet) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 -mx-2 text-[#0F1923] hover:opacity-70 transition-opacity"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? (
                <X size={20} strokeWidth={1.5} />
              ) : (
                <Menu size={20} strokeWidth={1.5} />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t.nav.search}
              className="lg:hidden p-1.5 text-[#0F1923]/85 hover:text-[#0F1923] transition-colors"
            >
              <Search size={17} strokeWidth={1.6} />
            </button>

            <nav
              aria-label="Primary Collections"
              className="hidden lg:flex items-center gap-5 xl:gap-7"
            >
              {NAV_CATEGORY_KEYS.map((catKey) => {
                const isActive = activeCategory === catKey;
                return (
                  <button
                    key={catKey}
                    type="button"
                    onClick={() => handleCategoryClick(catKey)}
                    className={`micro-label text-[11px] pb-0.5 transition-all relative whitespace-nowrap ${
                      isActive
                        ? 'text-[#0F1923] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#0F1923]'
                        : 'text-[#0F1923]/75 hover:text-[#0F1923]'
                    }`}
                  >
                    {t.categories[catKey]}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Centered Brand Mark */}
          <div className="flex justify-center shrink-0">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="focus:outline-none group"
              aria-label="BON ÉTAT Home"
            >
              <BonEtatNavMark className="transition-transform duration-300 group-hover:scale-[1.015]" />
            </button>
          </div>

          {/* Right Interactive Triggers + Language Switcher */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden lg:inline-block micro-label text-[11px] text-[#0F1923]/80 hover:text-[#0F1923] transition-colors whitespace-nowrap"
            >
              {t.nav.search}
            </button>

            {/* Language Switcher Pill (EN | FR | AR) */}
            <div
              role="group"
              aria-label="Language switcher"
              dir="ltr"
              className="inline-flex items-center border border-[#0F1923]/25 bg-[#F7F6F3]/80 p-0.5 rounded-full"
            >
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onChangeLang(item.code)}
                    aria-pressed={active}
                    className={`px-2 py-0.5 rounded-full text-[9.5px] font-semibold tracking-[0.08em] transition-colors ${
                      active
                        ? 'bg-[#111111] text-[#ECEAE4]'
                        : 'text-[#0F1923]/70 hover:text-[#0F1923]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenWishlist}
              className="micro-label text-[10px] sm:text-[11px] text-[#0F1923]/80 hover:text-[#0F1923] transition-colors whitespace-nowrap"
            >
              <span className="hidden sm:inline">{t.nav.wishlist} </span>
              <span className="sm:hidden">{t.nav.wishShort} </span>(
              {wishlistCount})
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden sm:inline-block micro-label text-[10px] sm:text-[11px] bg-[#111111] text-[#ECEAE4] px-3 py-1.5 hover:bg-[#0F1923] transition-colors whitespace-nowrap"
            >
              {t.nav.admin}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#ECEAE4] border-t border-[#0F1923]/10 px-6 py-5 animate-slide-down">
            <div className="flex flex-col gap-3">
              {NAV_CATEGORY_KEYS.map((catKey) => (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => handleCategoryClick(catKey)}
                  className="text-start micro-label text-xs py-1.5 text-[#0F1923] border-b border-[#0F1923]/10 flex items-center justify-between"
                >
                  <span>{t.categories[catKey]}</span>
                  <span className="text-[10px] opacity-60">→</span>
                </button>
              ))}
              <div className="pt-2 flex flex-wrap gap-4 text-[10px] micro-label text-[#0F1923]/75">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onScrollToLookbook();
                  }}
                >
                  {t.lookbook}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTrackOrder();
                  }}
                >
                  {t.trackOrder}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenHelp();
                  }}
                >
                  {t.help}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmin();
                  }}
                >
                  {t.nav.adminDashboard}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
