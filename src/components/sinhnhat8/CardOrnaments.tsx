"use client";

interface CornerFiligreeProps {
  position: "tl" | "tr" | "bl" | "br";
  className?: string;
}

const CORNER_ROTATION: Record<CornerFiligreeProps["position"], string> = {
  tl: "top-2.5 left-2.5",
  tr: "top-2.5 right-2.5 rotate-90",
  bl: "bottom-2.5 left-2.5 -rotate-90",
  br: "bottom-2.5 right-2.5 rotate-180",
};

/** Antique-gold corner filigree SVG ornament */
export function CornerFiligree({ position, className = "" }: CornerFiligreeProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute w-11 h-11 sm:w-14 sm:h-14 text-[#e8c97a] ${CORNER_ROTATION[position]} ${className}`}
    >
      <path
        d="M6 54V14C6 9.58 9.58 6 14 6H54"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M12 46V20C12 15.58 15.58 12 20 12H46"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeDasharray="2 3"
        opacity="0.6"
      />
      <path
        d="M6 26C12.5 26 16 22 16 16C16 12 19 9 23 9C25 9 26.5 10.5 26.5 12.2C26.5 14 25 15.2 23.2 15.2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M26 6C26 12.5 22 16 16 16"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.78"
      />
      <path
        d="M16 16L20 20"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.75"
      />
      <circle cx="16" cy="16" r="2.2" fill="#d4af37" />
      <circle cx="6" cy="54" r="1.6" fill="currentColor" opacity="0.75" />
      <circle cx="54" cy="6" r="1.6" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

interface GoldDividerProps {
  className?: string;
}

/** Slender antique-gold divider with centered diamond star */
export function GoldDivider({ className = "" }: GoldDividerProps) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px flex-1 max-w-[84px] bg-gradient-to-r from-transparent via-[#d4af37]/70 to-[#e8c97a]" />
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#e8c97a] fill-current shrink-0">
        <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
      </svg>
      <div className="h-px flex-1 max-w-[84px] bg-gradient-to-l from-transparent via-[#d4af37]/70 to-[#e8c97a]" />
    </div>
  );
}

interface WaxSealProps {
  size?: "md" | "sm";
  className?: string;
}

/** 3D embossed metallic burgundy & antique-gold wax seal with open book emblem */
export function WaxSeal({ size = "md", className = "" }: WaxSealProps) {
  const dim = size === "md" ? "w-[74px] h-[74px] sm:w-[82px] sm:h-[82px]" : "w-14 h-14";
  const gradId = size === "md" ? "waxGradMd" : "waxGradSm";
  const rimId = size === "md" ? "waxRimMd" : "waxRimSm";

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${dim} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="36%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#b03146" />
          <stop offset="48%" stopColor="#7d192b" />
          <stop offset="88%" stopColor="#4f0d19" />
          <stop offset="100%" stopColor="#35070f" />
        </radialGradient>
        <linearGradient id={rimId} x1="15%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#f5de9a" />
          <stop offset="45%" stopColor="#c89b2f" />
          <stop offset="100%" stopColor="#855e13" />
        </linearGradient>
      </defs>

      {/* Organic outer molten wax edge */}
      <path
        d="M50 3C60 2 69 7 77 12C86 17 94 26 95 36C97 46 98 57 93 67C89 77 82 86 73 91C63 96 52 97 41 95C30 93 19 88 12 79C5 70 3 59 4 47C5 36 8 24 16 16C25 8 38 4 50 3Z"
        fill={`url(#${gradId})`}
      />

      {/* Specular rim highlight */}
      <circle
        cx="50"
        cy="50"
        r="39"
        fill="none"
        stroke={`url(#${rimId})`}
        strokeWidth="2.8"
        opacity="0.92"
      />
      <circle
        cx="50"
        cy="50"
        r="33.5"
        fill="none"
        stroke="#f3d98f"
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
        opacity="0.7"
      />

      {/* Recessed center well */}
      <circle
        cx="50"
        cy="50"
        r="30.5"
        fill="#5a0f1d"
        opacity="0.55"
      />

      {/* Engraved open book emblem */}
      <g
        transform="translate(34, 29)"
        stroke="#f4dc98"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M16 5C13.6 2.8 9.2 2 2 2.6V22C9.2 21.4 13.6 22.2 16 24.4C18.4 22.2 22.8 21.4 30 22V2.6C22.8 2 18.4 2.8 16 5Z" />
        <path d="M16 5V24.4" />
      </g>

      {/* Engraved CTUT micro-label */}
      <text
        x="50"
        y="69"
        textAnchor="middle"
        fill="#f5de9a"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="2"
        style={{ fontFamily: "Georgia, serif" }}
      >
        CTUT
      </text>
    </svg>
  );
}
