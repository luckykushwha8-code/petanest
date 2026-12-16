import type { Product } from "@/lib/products";

/**
 * Built-in floral artwork for product cards. Using generated SVG keeps the
 * shop fast and fully self-contained (no hot-linked stock photos that can
 * break); swap in real product photography via Firebase Storage later.
 */
export default function FlowerArt({ product }: { product: Product }) {
  const { from, to, petal, centre } = product.palette;
  const uid = product.id;
  const blooms = [
    { cx: 100, cy: 78, r: 34 },
    { cx: 58, cy: 104, r: 24 },
    { cx: 144, cy: 104, r: 24 },
    { cx: 78, cy: 52, r: 18 },
    { cx: 126, cy: 52, r: 18 },
  ];
  return (
    <svg
      viewBox="0 0 200 170"
      role="img"
      aria-label={`${product.name} illustration`}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <radialGradient id={`pt-${uid}`} cx="0.5" cy="0.4" r="0.75">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="55%" stopColor={petal} stopOpacity="0.25" />
          <stop offset="100%" stopColor={petal} />
        </radialGradient>
      </defs>
      <rect width="200" height="170" fill={`url(#bg-${uid})`} />
      <circle cx="168" cy="26" r="34" fill="#ffffff" opacity="0.35" />
      <circle cx="24" cy="146" r="26" fill="#ffffff" opacity="0.3" />
      {/* stems */}
      <g stroke="#3d7a4a" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        <path d="M100 92 C 98 122, 96 142, 92 164" fill="none" />
        <path d="M62 118 C 72 136, 82 150, 92 164" fill="none" />
        <path d="M140 118 C 130 136, 118 150, 104 164" fill="none" />
      </g>
      {/* leaves */}
      <g fill="#4c9464" opacity="0.85">
        <ellipse cx="76" cy="138" rx="16" ry="7" transform="rotate(-32 76 138)" />
        <ellipse cx="126" cy="138" rx="16" ry="7" transform="rotate(32 126 138)" />
      </g>
      {/* blooms: six petals each */}
      {blooms.map((b, i) => (
        <g key={i} transform={`translate(${b.cx} ${b.cy})`}>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy={-b.r * 0.52}
              rx={b.r * 0.42}
              ry={b.r * 0.62}
              fill={`url(#pt-${uid})`}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle r={b.r * 0.3} fill={centre} />
          <circle r={b.r * 0.14} fill="#ffffff" opacity="0.5" cx={-b.r * 0.08} cy={-b.r * 0.08} />
        </g>
      ))}
    </svg>
  );
}
