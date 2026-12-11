import React, { useState } from 'react';
import { X, Package, Ruler } from 'lucide-react';
import { OrderRecord, OrderStatus } from '../types';
import { TranslationBundle } from '../i18n/translations';

export type UtilityModalType = 'track' | 'help' | null;

interface UtilityModalsProps {
  t: TranslationBundle;
  type: UtilityModalType;
  onClose: () => void;
  onLookupOrder: (query: string) => Promise<OrderRecord | null>;
}

const STATUS_LABELS: Record<OrderStatus, string> = {
  '9ayda lintidar': 'قيد الانتظار',
  'tama ljam3': 'تم الجمع',
  'tama taslim': 'تم التسليم',
  malghi: 'ملغي',
  mortaja3: 'مرتجع',
};

export const UtilityModals: React.FC<UtilityModalsProps> = ({
  t,
  type,
  onClose,
  onLookupOrder,
}) => {
  const [trackingQuery, setTrackingQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState<OrderRecord | null | 'not_found'>(null);

  if (!type) return null;

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingQuery.trim()) return;
    setSearching(true);
    try {
      const found = await onLookupOrder(trackingQuery);
      setResult(found ?? 'not_found');
    } finally {
      setSearching(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={type === 'track' ? t.utility.trackHeader : t.utility.helpHeader}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-[#F7F6F3] text-[#0F1923] border border-[#0F1923]/15 shadow-2xl animate-modal-in overflow-hidden"
      >
        <div className="px-6 py-4 bg-[#ECEAE4] border-b border-[#0F1923]/12 flex items-center justify-between">
          <span className="micro-label text-[11px]">
            {type === 'track' ? t.utility.trackHeader : t.utility.helpHeader}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 hover:bg-[#0F1923] hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6">
          {type === 'track' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Package size={20} strokeWidth={1.4} />
                <h2 className="font-serifDisplay font-bold text-xl">
                  {t.utility.trackTitle}
                </h2>
              </div>
              <p className="text-xs text-[#0F1923]/75 leading-relaxed">
                {t.utility.trackDesc}
              </p>
              <form onSubmit={handleTrackSubmit} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={trackingQuery}
                  onChange={(e) => setTrackingQuery(e.target.value)}
                  className="flex-1 bg-white border border-[#0F1923]/25 px-3.5 py-2.5 text-xs uppercase focus:outline-none focus:border-[#0F1923]"
                  placeholder={t.utility.trackPlaceholder}
                />
                <button
                  type="submit"
                  disabled={searching}
                  className="bg-[#111111] text-[#ECEAE4] micro-label text-[10px] px-5 py-2.5"
                >
                  {searching ? '...' : t.utility.locateBtn}
                </button>
              </form>

              {result === 'not_found' && (
                <p className="text-xs text-[#0F1923]/75 border border-[#0F1923]/15 bg-[#ECEAE4]/60 p-3">
                  {t.utility.notFound}
                </p>
              )}

              {result && result !== 'not_found' && (
                <div className="border border-[#0F1923]/15 bg-[#ECEAE4]/70 p-4 text-xs space-y-2">
                  <div className="flex justify-between font-semibold">
                    <span>{result.order_code}</span>
                    <span className="uppercase">{STATUS_LABELS[result.status]}</span>
                  </div>
                  <p className="text-[#0F1923]/80">
                    {t.utility.pieceLabel}:{' '}
                    <span className="font-medium">{result.product_title}</span>
                  </p>
                  <p className="text-[#0F1923]/70">
                    {t.utility.clientLabel}: {result.customer_name} •{' '}
                    {result.customer_city} • {result.total_price.toLocaleString()}{' '}
                    DH COD
                  </p>
                </div>
              )}
            </div>
          )}

          {type === 'help' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Ruler size={20} strokeWidth={1.4} />
                <h2 className="font-serifDisplay font-bold text-xl">
                  {t.utility.helpTitle}
                </h2>
              </div>
              <div className="space-y-3 text-xs text-[#0F1923]/80 leading-relaxed">
                <div className="border-b border-[#0F1923]/12 pb-3">
                  <h3 className="micro-label text-[10px] text-[#0F1923] mb-1">
                    {t.utility.helpAuthTitle}
                  </h3>
                  <p>{t.utility.helpAuthDesc}</p>
                </div>
                <div className="border-b border-[#0F1923]/12 pb-3">
                  <h3 className="micro-label text-[10px] text-[#0F1923] mb-1">
                    {t.utility.helpCodTitle}
                  </h3>
                  <p>{t.utility.helpCodDesc}</p>
                </div>
                <div>
                  <h3 className="micro-label text-[10px] text-[#0F1923] mb-1">
                    {t.utility.helpCondTitle}
                  </h3>
                  <p>{t.utility.helpCondDesc}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
