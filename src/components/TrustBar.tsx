import React from 'react';
import { Truck, RotateCcw, Award, ShieldCheck } from 'lucide-react';
import { TranslationBundle } from '../i18n/translations';

interface TrustBarProps {
  t: TranslationBundle;
}

export const TrustBar: React.FC<TrustBarProps> = ({ t }) => {
  const trustItems = [
    {
      icon: Truck,
      title: t.trust.fastDeliveryTitle,
      description: t.trust.fastDeliveryDesc,
    },
    {
      icon: RotateCcw,
      title: t.trust.easyReturnsTitle,
      description: t.trust.easyReturnsDesc,
    },
    {
      icon: Award,
      title: t.trust.qualityTitle,
      description: t.trust.qualityDesc,
    },
    {
      icon: ShieldCheck,
      title: t.trust.secureTitle,
      description: t.trust.secureDesc,
    },
  ];

  return (
    <section
      aria-label="Service Guarantees"
      className="bg-[#F2F0EC] text-[#0F1923] border-b border-[#0F1923]/10 py-11 sm:py-14"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {trustItems.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center px-3"
            >
              <div className="w-11 h-11 rounded-full border border-[#0F1923]/20 flex items-center justify-center mb-3.5 text-[#0F1923]">
                <Icon size={18} strokeWidth={1.35} />
              </div>
              <h3 className="micro-label text-[11px] text-[#0F1923] font-semibold mb-1.5">
                {title}
              </h3>
              <p className="text-xs text-[#0F1923]/70 max-w-[230px] leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
