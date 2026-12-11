import React from 'react';

interface BrandCrestProps {
  className?: string;
  compact?: boolean;
}

/**
 * Full symmetrical heritage crest for BON ÉTAT — CLASSIC & VINTAGE.
 * Features double dotted rules flanking a collar/necktie emblem above,
 * bold Playfair wordmark + subtitle, and top-down brogue Oxford dress shoes below.
 */
export const BonEtatHeritageCrest: React.FC<BrandCrestProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`inline-flex flex-col items-center justify-center bg-[#F4F2ED] text-[#0F1923] px-7 py-6 border border-[#0F1923]/20 shadow-sm relative select-none ${className}`}
      aria-label="BON ÉTAT — CLASSIC & VINTAGE Heritage Crest"
    >
      {/* Inner Atelier Hairline Frame */}
      <div className="pointer-events-none absolute inset-[6px] border border-[#0F1923]/15" />

      <svg
        viewBox="0 0 320 206"
        className="w-full max-w-[270px] h-auto text-[#0F1923]"
        role="img"
        aria-labelledby="bon-etat-crest-title"
      >
        <title id="bon-etat-crest-title">BON ÉTAT — CLASSIC &amp; VINTAGE</title>

        {/* === TOP HORIZONTAL DOUBLE LINES + DOTTED ACCENTS + COLLAR/TIE EMBLEM === */}
        {/* Left Double Rules */}
        <line x1="18" y1="26" x2="112" y2="26" stroke="#0F1923" strokeWidth="1.35" />
        <line x1="28" y1="30" x2="106" y2="30" stroke="#0F1923" strokeWidth="0.65" />
        {/* Left Dotted Accents */}
        <circle cx="118" cy="28" r="1.4" fill="#0F1923" />
        <circle cx="124" cy="28" r="1.1" fill="#0F1923" />
        <circle cx="129.5" cy="28" r="0.85" fill="#0F1923" />

        {/* Right Double Rules */}
        <line x1="208" y1="26" x2="302" y2="26" stroke="#0F1923" strokeWidth="1.35" />
        <line x1="214" y1="30" x2="292" y2="30" stroke="#0F1923" strokeWidth="0.65" />
        {/* Right Dotted Accents */}
        <circle cx="202" cy="28" r="1.4" fill="#0F1923" />
        <circle cx="196" cy="28" r="1.1" fill="#0F1923" />
        <circle cx="190.5" cy="28" r="0.85" fill="#0F1923" />

        {/* Center Minimalist Collar & Necktie Emblem */}
        <g transform="translate(160, 28)">
          {/* Shirt Collar Band & Spread Wings */}
          <path
            d="M -18,-10 L -10,-15 L 0,-11 L 10,-15 L 18,-10 L 14,1 L 5,-4 L 0,-1 L -5,-4 L -14,1 Z"
            fill="none"
            stroke="#0F1923"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Tie Windsor Knot */}
          <polygon
            points="-4.2,-7.5 4.2,-7.5 2.7,-1.5 -2.7,-1.5"
            fill="#0F1923"
          />
          {/* Tie Blade */}
          <polygon
            points="-2.4,-0.5 2.4,-0.5 4.3,16 0,21.5 -4.3,16"
            fill="#0F1923"
          />
          {/* Subtle Tie Diagonal Stripe Accent */}
          <line x1="-2.2" y1="7" x2="2.6" y2="4" stroke="#F4F2ED" strokeWidth="0.9" />
          <line x1="-2.9" y1="12.5" x2="3.2" y2="9.2" stroke="#F4F2ED" strokeWidth="0.9" />
        </g>

        {/* === BOLD SERIF BON ÉTAT WORDMARK === */}
        <text
          x="160"
          y="88"
          textAnchor="middle"
          fill="#0F1923"
          fontFamily="'Playfair Display', Georgia, serif"
          fontWeight="800"
          fontSize="40"
          letterSpacing="3"
        >
          BON ÉTAT
        </text>

        {/* === SUBTITLE •• CLASSIC & VINTAGE •• === */}
        <text
          x="160"
          y="109"
          textAnchor="middle"
          fill="#0F1923"
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
          fontWeight="600"
          fontSize="8.6"
          letterSpacing="3.4"
        >
          •• CLASSIC &amp; VINTAGE ••
        </text>

        {/* === BOTTOM HORIZONTAL DOUBLE LINES + DOTTED ACCENTS + PAIR OF BROGUE OXFORDS === */}
        {/* Left Double Rules */}
        <line x1="18" y1="154" x2="104" y2="154" stroke="#0F1923" strokeWidth="1.35" />
        <line x1="28" y1="158" x2="98" y2="158" stroke="#0F1923" strokeWidth="0.65" />
        <circle cx="110" cy="156" r="1.4" fill="#0F1923" />
        <circle cx="116" cy="156" r="1.1" fill="#0F1923" />
        <circle cx="121.5" cy="156" r="0.85" fill="#0F1923" />

        {/* Right Double Rules */}
        <line x1="216" y1="154" x2="302" y2="154" stroke="#0F1923" strokeWidth="1.35" />
        <line x1="222" y1="158" x2="292" y2="158" stroke="#0F1923" strokeWidth="0.65" />
        <circle cx="210" cy="156" r="1.4" fill="#0F1923" />
        <circle cx="204" cy="156" r="1.1" fill="#0F1923" />
        <circle cx="198.5" cy="156" r="0.85" fill="#0F1923" />

        {/* Center Top-Down Symmetrical Pair of Classic Brogue Oxford Dress Shoes */}
        {/* Left Shoe */}
        <g transform="translate(144, 156)">
          {/* Outer Welt & Shoe Silhouette */}
          <path
            d="M 0,-30 C -6,-30 -10.5,-22 -11,-11 C -11.5,-1 -9.5,8 -9.5,16 C -9.5,24 -6,29 0,29 C 6,29 9.5,24 9.5,16 C 9.5,8 10.5,-1 10,-11 C 9.5,-22 6,-30 0,-30 Z"
            fill="#F4F2ED"
            stroke="#0F1923"
            strokeWidth="1.3"
          />
          {/* Inner Footbed Opening (Heel Collar) */}
          <path
            d="M -5.5,10 C -6,19 -4,25 0,25 C 4,25 6,19 5.5,10 C 3.5,12 -3.5,12 -5.5,10 Z"
            fill="#0F1923"
          />
          {/* Wingtip W-Cap Brogue Seam */}
          <path
            d="M -9.8,-10 C -5.5,-13 -2.5,-16 0,-18.5 C 2.5,-16 5.5,-13 9.8,-10"
            fill="none"
            stroke="#0F1923"
            strokeWidth="0.95"
          />
          {/* Toe Medallion Perforations */}
          <circle cx="0" cy="-24.5" r="1.05" fill="#0F1923" />
          <circle cx="-2.4" cy="-22.3" r="0.7" fill="#0F1923" />
          <circle cx="2.4" cy="-22.3" r="0.7" fill="#0F1923" />
          <circle cx="0" cy="-21.5" r="0.7" fill="#0F1923" />
          {/* Wingtip Pinking Dots */}
          <circle cx="-6" cy="-12.8" r="0.6" fill="#0F1923" />
          <circle cx="-3" cy="-15.2" r="0.6" fill="#0F1923" />
          <circle cx="3" cy="-15.2" r="0.6" fill="#0F1923" />
          <circle cx="6" cy="-12.8" r="0.6" fill="#0F1923" />
          {/* Closed Oxford Lacing Panel & Cross Laces */}
          <path
            d="M -4.2,-9.5 L -5,7 M 4.2,-9.5 L 5,7"
            fill="none"
            stroke="#0F1923"
            strokeWidth="0.85"
          />
          <line x1="-3.5" y1="-6.5" x2="3.5" y2="-6.5" stroke="#0F1923" strokeWidth="1" />
          <line x1="-3.8" y1="-3.2" x2="3.8" y2="-3.2" stroke="#0F1923" strokeWidth="1" />
          <line x1="-4" y1="0.2" x2="4" y2="0.2" stroke="#0F1923" strokeWidth="1" />
          <line x1="-4.2" y1="3.6" x2="4.2" y2="3.6" stroke="#0F1923" strokeWidth="1" />
          <line x1="-4.3" y1="6.8" x2="4.3" y2="6.8" stroke="#0F1923" strokeWidth="1" />
        </g>

        {/* Right Shoe (Mirrored symmetry) */}
        <g transform="translate(176, 156)">
          <path
            d="M 0,-30 C -6,-30 -9.5,-22 -10,-11 C -10.5,-1 -9.5,8 -9.5,16 C -9.5,24 -6,29 0,29 C 6,29 9.5,24 9.5,16 C 9.5,8 11.5,-1 11,-11 C 10.5,-22 6,-30 0,-30 Z"
            fill="#F4F2ED"
            stroke="#0F1923"
            strokeWidth="1.3"
          />
          <path
            d="M -5.5,10 C -6,19 -4,25 0,25 C 4,25 6,19 5.5,10 C 3.5,12 -3.5,12 -5.5,10 Z"
            fill="#0F1923"
          />
          <path
            d="M -9.8,-10 C -5.5,-13 -2.5,-16 0,-18.5 C 2.5,-16 5.5,-13 9.8,-10"
            fill="none"
            stroke="#0F1923"
            strokeWidth="0.95"
          />
          <circle cx="0" cy="-24.5" r="1.05" fill="#0F1923" />
          <circle cx="-2.4" cy="-22.3" r="0.7" fill="#0F1923" />
          <circle cx="2.4" cy="-22.3" r="0.7" fill="#0F1923" />
          <circle cx="0" cy="-21.5" r="0.7" fill="#0F1923" />
          <circle cx="-6" cy="-12.8" r="0.6" fill="#0F1923" />
          <circle cx="-3" cy="-15.2" r="0.6" fill="#0F1923" />
          <circle cx="3" cy="-15.2" r="0.6" fill="#0F1923" />
          <circle cx="6" cy="-12.8" r="0.6" fill="#0F1923" />
          <path
            d="M -4.2,-9.5 L -5,7 M 4.2,-9.5 L 5,7"
            fill="none"
            stroke="#0F1923"
            strokeWidth="0.85"
          />
          <line x1="-3.5" y1="-6.5" x2="3.5" y2="-6.5" stroke="#0F1923" strokeWidth="1" />
          <line x1="-3.8" y1="-3.2" x2="3.8" y2="-3.2" stroke="#0F1923" strokeWidth="1" />
          <line x1="-4" y1="0.2" x2="4" y2="0.2" stroke="#0F1923" strokeWidth="1" />
          <line x1="-4.2" y1="3.6" x2="4.2" y2="3.6" stroke="#0F1923" strokeWidth="1" />
          <line x1="-4.3" y1="6.8" x2="4.3" y2="6.8" stroke="#0F1923" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

interface HeroCrestProps {
  color?: string;
  cutoutBg?: string;
  className?: string;
}

/**
 * Transparent-background inline SVG heritage crest for mounting directly over hero photography.
 */
export const BonEtatHeroCrest: React.FC<HeroCrestProps> = ({
  color = '#0F1923',
  cutoutBg = 'transparent',
  className = '',
}) => {
  return (
    <svg
      viewBox="0 0 320 206"
      className={`h-auto select-none ${className}`}
      role="img"
      aria-label="BON ÉTAT — CLASSIC & VINTAGE"
    >
      {/* Top Double Rules & Dotted Accents */}
      <line x1="18" y1="26" x2="112" y2="26" stroke={color} strokeWidth="1.5" />
      <line x1="28" y1="30" x2="106" y2="30" stroke={color} strokeWidth="0.75" />
      <circle cx="118" cy="28" r="1.4" fill={color} />
      <circle cx="124" cy="28" r="1.1" fill={color} />
      <circle cx="129.5" cy="28" r="0.85" fill={color} />

      <line x1="208" y1="26" x2="302" y2="26" stroke={color} strokeWidth="1.5" />
      <line x1="214" y1="30" x2="292" y2="30" stroke={color} strokeWidth="0.75" />
      <circle cx="202" cy="28" r="1.4" fill={color} />
      <circle cx="196" cy="28" r="1.1" fill={color} />
      <circle cx="190.5" cy="28" r="0.85" fill={color} />

      {/* Center Collar & Necktie Emblem */}
      <g transform="translate(160, 28)">
        <path
          d="M -18,-10 L -10,-15 L 0,-11 L 10,-15 L 18,-10 L 14,1 L 5,-4 L 0,-1 L -5,-4 L -14,1 Z"
          fill="none"
          stroke={color}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <polygon points="-4.2,-7.5 4.2,-7.5 2.7,-1.5 -2.7,-1.5" fill={color} />
        <polygon points="-2.4,-0.5 2.4,-0.5 4.3,16 0,21.5 -4.3,16" fill={color} />
      </g>

      {/* Bold Serif BON ÉTAT Wordmark */}
      <text
        x="160"
        y="88"
        textAnchor="middle"
        fill={color}
        fontFamily="'Playfair Display', Georgia, serif"
        fontWeight="800"
        fontSize="40"
        letterSpacing="3"
      >
        BON ÉTAT
      </text>

      {/* Subtitle */}
      <text
        x="160"
        y="109"
        textAnchor="middle"
        fill={color}
        fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
        fontWeight="700"
        fontSize="8.6"
        letterSpacing="3.4"
      >
        •• CLASSIC &amp; VINTAGE ••
      </text>

      {/* Bottom Double Rules & Dotted Accents */}
      <line x1="18" y1="154" x2="104" y2="154" stroke={color} strokeWidth="1.5" />
      <line x1="28" y1="158" x2="98" y2="158" stroke={color} strokeWidth="0.75" />
      <circle cx="110" cy="156" r="1.4" fill={color} />
      <circle cx="116" cy="156" r="1.1" fill={color} />
      <circle cx="121.5" cy="156" r="0.85" fill={color} />

      <line x1="216" y1="154" x2="302" y2="154" stroke={color} strokeWidth="1.5" />
      <line x1="222" y1="158" x2="292" y2="158" stroke={color} strokeWidth="0.75" />
      <circle cx="210" cy="156" r="1.4" fill={color} />
      <circle cx="204" cy="156" r="1.1" fill={color} />
      <circle cx="198.5" cy="156" r="0.85" fill={color} />

      {/* Top-Down Pair of Classic Brogue Oxfords */}
      {[144, 176].map((cx) => (
        <g key={cx} transform={`translate(${cx}, 156)`}>
          <path
            d="M 0,-30 C -6,-30 -10.5,-22 -11,-11 C -11.5,-1 -9.5,8 -9.5,16 C -9.5,24 -6,29 0,29 C 6,29 9.5,24 9.5,16 C 9.5,8 10.5,-1 10,-11 C 9.5,-22 6,-30 0,-30 Z"
            fill={cutoutBg}
            stroke={color}
            strokeWidth="1.45"
          />
          <path
            d="M -5.5,10 C -6,19 -4,25 0,25 C 4,25 6,19 5.5,10 C 3.5,12 -3.5,12 -5.5,10 Z"
            fill={color}
          />
          <path
            d="M -9.8,-10 C -5.5,-13 -2.5,-16 0,-18.5 C 2.5,-16 5.5,-13 9.8,-10"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
          <circle cx="0" cy="-24.5" r="1.05" fill={color} />
          <circle cx="-2.4" cy="-22.3" r="0.7" fill={color} />
          <circle cx="2.4" cy="-22.3" r="0.7" fill={color} />
          <circle cx="0" cy="-21.5" r="0.7" fill={color} />
          <circle cx="-6" cy="-12.8" r="0.6" fill={color} />
          <circle cx="-3" cy="-15.2" r="0.6" fill={color} />
          <circle cx="3" cy="-15.2" r="0.6" fill={color} />
          <circle cx="6" cy="-12.8" r="0.6" fill={color} />
          <path
            d="M -4.2,-9.5 L -5,7 M 4.2,-9.5 L 5,7"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
          />
          <line x1="-3.5" y1="-6.5" x2="3.5" y2="-6.5" stroke={color} strokeWidth="1" />
          <line x1="-3.8" y1="-3.2" x2="3.8" y2="-3.2" stroke={color} strokeWidth="1" />
          <line x1="-4" y1="0.2" x2="4" y2="0.2" stroke={color} strokeWidth="1" />
          <line x1="-4.2" y1="3.6" x2="4.2" y2="3.6" stroke={color} strokeWidth="1" />
          <line x1="-4.3" y1="6.8" x2="4.3" y2="6.8" stroke={color} strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
};

/**
 * Compact horizontal wordmark for the sticky editorial navbar.
 */
export const BonEtatNavMark: React.FC<BrandCrestProps> = ({ className = '' }) => {
  return (
    <div
      className={`inline-flex items-center gap-2 text-[#0F1923] select-none whitespace-nowrap ${className}`}
    >
      {/* Micro Dotted Tie Emblem */}
      <svg
        viewBox="0 0 28 24"
        className="hidden sm:block w-5 h-4 shrink-0 text-[#0F1923]"
        aria-hidden="true"
      >
        <path
          d="M 4,4 L 9,1 L 14,3.5 L 19,1 L 24,4 L 21.5,9.5 L 17,7 L 14,8.5 L 11,7 L 6.5,9.5 Z"
          fill="none"
          stroke="#0F1923"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polygon points="11.5,5.5 16.5,5.5 15.5,9 12.5,9" fill="#0F1923" />
        <polygon points="12.5,9.5 15.5,9.5 16.8,19.5 14,22.5 11.2,19.5" fill="#0F1923" />
      </svg>

      <div className="flex flex-col items-center leading-none whitespace-nowrap">
        <span className="font-serifDisplay font-extrabold text-[17px] sm:text-[21px] tracking-[0.06em] text-[#0F1923] whitespace-nowrap">
          BON ÉTAT
        </span>
        <span className="hidden sm:block font-sansEditorial text-[7.5px] font-semibold tracking-[0.24em] text-[#0F1923]/75 uppercase mt-0.5 whitespace-nowrap">
          •• CLASSIC &amp; VINTAGE ••
        </span>
      </div>
    </div>
  );
};
