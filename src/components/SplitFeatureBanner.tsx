import React from 'react';
import { TranslationBundle } from '../i18n/translations';

interface SplitFeatureBannerProps {
  t: TranslationBundle;
  onExploreCollection: () => void;
}

export const SplitFeatureBanner: React.FC<SplitFeatureBannerProps> = ({
  t,
  onExploreCollection,
}) => {
  return (
    <section
      aria-label="New Season Editorial Feature"
      className="bg-[#D8D8D6] text-[#0F1923] border-y border-[#0F1923]/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-16 sm:py-24 flex flex-col justify-center">
          <span className="micro-label text-[10px] sm:text-[11px] text-[#0F1923]/75 mb-5">
            {t.splitBanner.eyebrow}
          </span>

          <h2 className="font-serifDisplay font-extrabold text-5xl sm:text-6xl lg:text-[72px] leading-[0.94] tracking-[-0.025em] text-[#0F1923] uppercase mb-6">
            {t.splitBanner.headlineTop}
            <br />
            {t.splitBanner.headlineBottom}
          </h2>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#0F1923]/80 font-normal mb-9">
            {t.splitBanner.body}
          </p>

          <div>
            <button
              type="button"
              onClick={onExploreCollection}
              className="bg-[#111111] text-[#ECEAE4] hover:bg-[#0F1923] transition-colors micro-label text-[11px] px-8 py-4 inline-flex items-center gap-3"
            >
              <span>{t.splitBanner.cta}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* Right Editorial Studio Portrait */}
        <div className="lg:col-span-6 relative min-h-[400px] sm:min-h-[500px] lg:min-h-[580px] overflow-hidden bg-[#4A251B]">
          <img
            src="/images/hero/slide-4-clean.jpg"
            alt="BON ÉTAT Terracotta Studio Charcoal Overcoat, Watch and Leather Duffle Bag"
            className="w-full h-full object-cover object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#D8D8D6]/25 via-transparent to-transparent lg:block hidden" />
          <div className="absolute bottom-5 end-5 bg-[#111111]/85 text-[#ECEAE4] micro-label text-[9px] px-3 py-1.5">
            {t.splitBanner.seriesTag}
          </div>
        </div>
      </div>
    </section>
  );
};
