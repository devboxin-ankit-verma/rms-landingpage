import { cn } from "@/lib/utils";

type HeroDashboardIllustrationProps = {
  className?: string;
};

/** Inline RMS dashboard illustration for hero TiltedCard (no external asset). */
export function HeroDashboardIllustration({
  className,
}: HeroDashboardIllustrationProps) {
  return (
    <svg
      viewBox="0 0 560 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-full w-full", className)}
      role="img"
      aria-labelledby="hero-dashboard-title"
    >
      <title id="hero-dashboard-title">RestoPOS restaurant management dashboard</title>
      <defs>
        <linearGradient id="hd-bg" x1="0" y1="0" x2="560" y2="420" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FAF8F5" />
          <stop offset="1" stopColor="#FFF5F2" />
        </linearGradient>
        <linearGradient id="hd-chart" x1="128" y1="110" x2="128" y2="200" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF4D6D" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FF4D6D" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hd-accent" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#FF4D6D" />
          <stop offset="1" stopColor="#FF6B85" />
        </linearGradient>
        <filter id="hd-shadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#0A0F1E" floodOpacity="0.08" />
        </filter>
      </defs>

      <rect width="560" height="420" rx="20" fill="url(#hd-bg)" />
      <rect
        x="1"
        y="1"
        width="558"
        height="418"
        rx="19"
        stroke="#0A0F1E"
        strokeOpacity="0.06"
      />

      {/* Window chrome */}
      <circle cx="28" cy="28" r="6" fill="#FF6B6B" />
      <circle cx="48" cy="28" r="6" fill="#FFD93D" />
      <circle cx="68" cy="28" r="6" fill="#6BCB77" />
      <rect x="100" y="22" width="200" height="12" rx="6" fill="#0A0F1E" fillOpacity="0.06" />
      <rect x="460" y="16" width="80" height="24" rx="8" fill="url(#hd-accent)" />
      <text
        x="500"
        y="32"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="#fff"
        fontFamily="system-ui, sans-serif"
      >
        RestoPOS
      </text>

      {/* Sidebar */}
      <rect x="20" y="56" width="72" height="344" rx="12" fill="#fff" filter="url(#hd-shadow)" />
      <rect x="32" y="76" width="48" height="8" rx="4" fill="url(#hd-accent)" />
      {[100, 118, 136, 154, 172, 190].map((y, i) => (
        <rect
          key={y}
          x="32"
          y={y}
          width={40 - (i % 3) * 2}
          height="6"
          rx="3"
          fill="#0A0F1E"
          fillOpacity={0.05 + (i === 0 ? 0.03 : 0)}
        />
      ))}
      <circle cx="56" cy="240" r="18" fill="#FFF0F3" />
      <path
        d="M56 228v8M52 232h8"
        stroke="#FF4D6D"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Revenue panel */}
      <rect x="108" y="56" width="432" height="160" rx="12" fill="#fff" filter="url(#hd-shadow)" />
      <text x="128" y="88" fontSize="11" fill="#0A0F1E" fillOpacity="0.4" fontFamily="system-ui, sans-serif">
        Today&apos;s Revenue
      </text>
      <text x="128" y="118" fontSize="26" fontWeight="700" fill="#0A0F1E" fontFamily="system-ui, sans-serif">
        ₹2,45,680
      </text>
      <text x="128" y="142" fontSize="12" fontWeight="600" fill="#10B981" fontFamily="system-ui, sans-serif">
        +24% vs yesterday
      </text>
      <rect x="320" y="76" width="100" height="56" rx="10" fill="#EFF6FF" />
      <text x="336" y="98" fontSize="10" fill="#3B82F6" fontFamily="system-ui, sans-serif">
        Orders
      </text>
      <text x="336" y="118" fontSize="18" fontWeight="700" fill="#0A0F1E" fontFamily="system-ui, sans-serif">
        156
      </text>
      <rect x="432" y="76" width="92" height="56" rx="10" fill="#ECFDF5" />
      <text x="448" y="98" fontSize="10" fill="#10B981" fontFamily="system-ui, sans-serif">
        Tables
      </text>
      <text x="448" y="118" fontSize="18" fontWeight="700" fill="#0A0F1E" fontFamily="system-ui, sans-serif">
        18/24
      </text>
      <path
        d="M128 200 Q180 170 220 180 T300 150 T400 130 T500 110 L500 200 L128 200Z"
        fill="url(#hd-chart)"
      />
      <path
        d="M128 200 Q180 170 220 180 T300 150 T400 130 T500 110"
        stroke="#FF4D6D"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Kitchen display */}
      <rect x="108" y="232" width="200" height="168" rx="12" fill="#fff" filter="url(#hd-shadow)" />
      <text x="128" y="258" fontSize="11" fontWeight="600" fill="#0A0F1E" fontFamily="system-ui, sans-serif">
        Kitchen Display
      </text>
      <rect x="128" y="272" width="72" height="44" rx="8" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.5" />
      <text x="140" y="292" fontSize="9" fontWeight="700" fill="#DC2626" fontFamily="system-ui, sans-serif">
        T-4 · 2m
      </text>
      <text x="140" y="306" fontSize="8" fill="#0A0F1E" fillOpacity="0.5" fontFamily="system-ui, sans-serif">
        2× Biryani
      </text>
      <rect x="208" y="272" width="72" height="44" rx="8" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
      <text x="220" y="292" fontSize="9" fontWeight="700" fill="#D97706" fontFamily="system-ui, sans-serif">
        T-7 · 6m
      </text>
      <rect x="128" y="324" width="152" height="44" rx="8" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
      <text x="140" y="344" fontSize="9" fontWeight="700" fill="#059669" fontFamily="system-ui, sans-serif">
        T-2 · Ready
      </text>

      {/* Live orders */}
      <rect x="324" y="232" width="216" height="168" rx="12" fill="#fff" filter="url(#hd-shadow)" />
      <text x="344" y="258" fontSize="11" fontWeight="600" fill="#0A0F1E" fontFamily="system-ui, sans-serif">
        Live Orders
      </text>
      <rect x="344" y="272" width="176" height="36" rx="8" fill="#FFF0F3" />
      <text x="356" y="294" fontSize="10" fill="#0A0F1E" fontFamily="system-ui, sans-serif">
        Swiggy #2847 · ₹1,240
      </text>
      <rect x="344" y="316" width="176" height="36" rx="8" fill="#F5F0EB" />
      <text x="356" y="338" fontSize="10" fill="#0A0F1E" fontFamily="system-ui, sans-serif">
        Table 12 · ₹680
      </text>
      <rect x="344" y="360" width="176" height="28" rx="8" fill="url(#hd-accent)" />
      <text
        x="432"
        y="378"
        textAnchor="middle"
        fontSize="10"
        fontWeight="700"
        fill="#fff"
        fontFamily="system-ui, sans-serif"
      >
        + New Order
      </text>

      {/* POS terminal accent */}
      <rect x="108" y="188" width="56" height="36" rx="8" fill="#0A0F1E" fillOpacity="0.04" />
      <rect x="116" y="196" width="40" height="4" rx="2" fill="#FF4D6D" fillOpacity="0.6" />
      <rect x="116" y="204" width="32" height="3" rx="1.5" fill="#0A0F1E" fillOpacity="0.1" />
      <rect x="116" y="210" width="36" height="3" rx="1.5" fill="#0A0F1E" fillOpacity="0.08" />
    </svg>
  );
}
