import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  CheckCircle2,
  Lock,
  Truck,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CodOrderInput, OrderRecord, Product } from '../types';
import { DEFAULT_DELIVERY_FEE } from '../data/catalog';
import { TranslationBundle } from '../i18n/translations';

interface QuickViewModalProps {
  t: TranslationBundle;
  product: Product | null;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onPlaceCodOrder: (input: CodOrderInput) => Promise<OrderRecord>;
}

const MOROCCO_CITIES = [
  'Casablanca',
  'Rabat',
  'Marrakech',
  'Tangier',
  'Fes',
  'Agadir',
  'Meknes',
  'Kenitra',
  'Oujda',
];

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  t,
  product,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onPlaceCodOrder,
}) => {
  const [activeMedia, setActiveMedia] = useState<'video' | number>('video');
  const [isMuted, setIsMuted] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('Casablanca');
  const [customerAddress, setCustomerAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );

  useEffect(() => {
    if (product) {
      setActiveMedia(product.video_url ? 'video' : 0);
      setIsMuted(true);
      setErrorMessage(null);
      setConfirmedOrder(null);
      setSubmitting(false);
    }
  }, [product]);

  if (!product) return null;

  const images = Array.from(
    new Set([product.image_url, ...(product.gallery_urls ?? [])].filter(Boolean))
  );
  const hasVideo = Boolean(product.video_url);
  const isAvailable = product.status === 'available';
  const totalPrice = product.selling_price + DEFAULT_DELIVERY_FEE;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAvailable || submitting) return;
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const order = await onPlaceCodOrder({
        product,
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        customer_city: customerCity.trim(),
        customer_address: customerAddress.trim(),
        delivery_fee: DEFAULT_DELIVERY_FEE,
      });
      setConfirmedOrder(order);
    } catch (err) {
      const raw = err instanceof Error ? err.message : '';
      if (raw.toLowerCase().includes('reserved')) {
        setErrorMessage(t.quickView.justReservedError);
      } else {
        setErrorMessage(raw || t.quickView.justReservedError);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${product.title} quick view`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-[#F7F6F3] text-[#0F1923] border border-[#0F1923]/15 shadow-2xl grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[92vh] overflow-y-auto animate-modal-in"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 end-4 z-20 w-9 h-9 bg-[#ECEAE4] hover:bg-[#111111] text-[#0F1923] hover:text-white border border-[#0F1923]/15 flex items-center justify-center transition-colors"
        >
          <X size={16} strokeWidth={1.6} />
        </button>

        {/* Left: Two-Part Media Showcase locked in dir="ltr" so vertical strip stays on RIGHT */}
        <div
          dir="ltr"
          className="md:col-span-6 bg-[#ECEAE4] p-4 sm:p-5 flex items-stretch gap-3"
        >
          {/* Main Stage (80% width) */}
          <div className="relative w-[80%] aspect-[3/4] overflow-hidden border border-[#0F1923]/10 bg-[#111111]">
            {activeMedia === 'video' && hasVideo ? (
              <>
                <video
                  key={product.video_url}
                  src={product.video_url ?? undefined}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  controls={false}
                  disablePictureInPicture
                  className="w-full h-full object-cover object-center"
                />
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-[#111111]/75 hover:bg-[#111111] text-[#ECEAE4] border border-white/20 flex items-center justify-center transition-colors"
                >
                  {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                </button>
              </>
            ) : (
              <img
                src={
                  typeof activeMedia === 'number'
                    ? (images[activeMedia] ?? product.image_url)
                    : product.image_url
                }
                alt={product.title}
                className="w-full h-full object-cover object-top"
              />
            )}

            <span className="absolute top-3 left-3 z-20 bg-[#111111] text-[#ECEAE4] micro-label text-[9px] px-2.5 py-1">
              {isAvailable
                ? t.quickView.availableBadge
                : product.status.toUpperCase()}
            </span>
          </div>

          {/* Vertical Product Images Strip (20% width on the right) */}
          <div className="w-[20%] flex flex-col gap-2 overflow-y-auto max-h-[480px] pr-0.5">
            {hasVideo && (
              <button
                type="button"
                onClick={() => setActiveMedia('video')}
                aria-label="Play product video"
                className={`relative w-full aspect-[3/4] shrink-0 overflow-hidden border-2 transition-all ${
                  activeMedia === 'video'
                    ? 'border-[#111111]'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={product.image_url}
                  alt={`${product.title} video preview`}
                  className="w-full h-full object-cover object-top brightness-75"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-7 h-7 rounded-full bg-[#111111]/85 text-white flex items-center justify-center border border-white/30">
                    <Play size={11} fill="currentColor" className="ml-0.5" />
                  </span>
                </span>
              </button>
            )}

            {images.map((img, idx) => {
              const active = activeMedia === idx;
              return (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveMedia(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`w-full aspect-[3/4] shrink-0 overflow-hidden border-2 transition-all bg-[#F4F2ED] ${
                    active
                      ? 'border-[#111111]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} angle ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Piece Specs & Atomic 1-of-1 COD Reservation */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          {confirmedOrder ? (
            <div className="my-auto py-4 text-center flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#0F1923] text-[#ECEAE4] flex items-center justify-center mb-4">
                <CheckCircle2 size={26} strokeWidth={1.5} />
              </div>
              <p className="micro-label text-[10px] text-[#0F1923]/60 mb-1">
                {t.quickView.reservedEyebrow}
              </p>
              <h2 className="font-serifDisplay font-bold text-2xl text-[#0F1923] mb-2">
                {t.quickView.orderHeading} {confirmedOrder.order_code}
              </h2>
              <p className="text-xs sm:text-sm text-[#0F1923]/75 max-w-sm leading-relaxed mb-5">
                {t.quickView.reservedThanks(
                  confirmedOrder.customer_name,
                  confirmedOrder.customer_phone
                )}
              </p>

              <div className="w-full border border-[#0F1923]/15 bg-[#ECEAE4]/70 p-4 text-start text-xs space-y-2 mb-6">
                <div className="flex justify-between gap-2">
                  <span className="micro-label text-[10px] text-[#0F1923]/60">
                    {t.quickView.pieceLabel}
                  </span>
                  <span className="font-semibold text-end">
                    {confirmedOrder.product_title}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="micro-label text-[10px] text-[#0F1923]/60">
                    {t.quickView.cityLabel}
                  </span>
                  <span>{confirmedOrder.customer_city}</span>
                </div>
                <div className="flex justify-between gap-2 border-t border-[#0F1923]/10 pt-2 font-semibold">
                  <span className="micro-label text-[10px] text-[#0F1923]/60">
                    {t.quickView.totalCodLabel}
                  </span>
                  <span>{confirmedOrder.total_price.toLocaleString()} DH</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full bg-[#111111] text-[#ECEAE4] hover:bg-[#0F1923] micro-label text-[11px] py-3.5 transition-colors"
              >
                {t.quickView.returnBtn}
              </button>
            </div>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="micro-label text-[10px] text-[#0F1923]/60">
                    {t.categories[product.category]} • {t.quickView.editionLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                    }
                    className={`p-2 border transition-colors ${
                      isWishlisted
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'border-[#0F1923]/20 text-[#0F1923] hover:border-[#0F1923]'
                    }`}
                  >
                    <Heart
                      size={14}
                      strokeWidth={1.6}
                      fill={isWishlisted ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <h2 className="font-serifDisplay font-bold text-2xl sm:text-3xl text-[#0F1923] leading-tight">
                  {product.title}
                </h2>
                <p className="micro-label text-[10px] text-[#0F1923]/70 mt-1.5">
                  {product.size_condition}
                </p>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-xl font-semibold tracking-[0.04em] text-[#0F1923]">
                    {product.selling_price.toLocaleString()} DH
                  </span>
                  <span className="text-xs text-[#0F1923]/60 flex items-center gap-1">
                    <Truck size={13} />
                    <span>{t.quickView.codFee}</span>
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-[13px] text-[#0F1923]/80 leading-relaxed border-t border-[#0F1923]/12 pt-4">
                  {product.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#0F1923]/12">
                {!isAvailable ? (
                  <div className="border border-[#0F1923]/20 bg-[#ECEAE4] p-4 text-center space-y-2">
                    <div className="flex items-center justify-center gap-2 text-xs font-semibold micro-label">
                      <Lock size={14} />
                      <span>
                        {t.quickView.lockedTitle} {product.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-[#0F1923]/70">
                      {t.quickView.lockedDesc}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <p className="micro-label text-[10px] text-[#0F1923]">
                      {t.quickView.reserveHeading}
                    </p>

                    {errorMessage && (
                      <div className="bg-red-50 border border-red-300 text-red-900 px-3 py-2 text-xs">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={t.quickView.namePlaceholder}
                        className="bg-white border border-[#0F1923]/25 px-3 py-2.5 text-xs focus:outline-none focus:border-[#0F1923]"
                      />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder={t.quickView.phonePlaceholder}
                        className="bg-white border border-[#0F1923]/25 px-3 py-2.5 text-xs focus:outline-none focus:border-[#0F1923]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <select
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        className="bg-white border border-[#0F1923]/25 px-3 py-2.5 text-xs focus:outline-none focus:border-[#0F1923]"
                      >
                        {MOROCCO_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        required
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder={t.quickView.addressPlaceholder}
                        className="bg-white border border-[#0F1923]/25 px-3 py-2.5 text-xs focus:outline-none focus:border-[#0F1923]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#111111] hover:bg-[#0F1923] disabled:opacity-60 text-[#ECEAE4] micro-label text-[11px] py-3.5 px-5 transition-colors"
                    >
                      {submitting
                        ? t.quickView.submitting
                        : `${t.quickView.confirmCta} — ${totalPrice.toLocaleString()} DH`}
                    </button>
                  </form>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
