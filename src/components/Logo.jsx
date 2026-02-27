/* ============================================
   Logo Component — Geometric "PC" Monogram
   Hexagonal frame with angular letterforms
   ============================================ */
export default function Logo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="logo-svg"
      aria-hidden="true"
    >
      {/* Outer hexagon */}
      <polygon
        points="30,2 55,16 55,44 30,58 5,44 5,16"
        stroke="url(#logo-gradient)"
        strokeWidth="2"
        fill="none"
      />
      {/* Inner hexagon — subtle */}
      <polygon
        points="30,10 48,20 48,40 30,50 12,40 12,20"
        stroke="rgba(0,245,255,0.15)"
        strokeWidth="1"
        fill="rgba(0,245,255,0.03)"
      />
      {/* Letter P — geometric */}
      <path
        d="M19 40V20h6c3.5 0 6 2 6 5.5S28.5 31 25 31h-6"
        stroke="#00F5FF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Letter C — geometric */}
      <path
        d="M41 24c-1.5-2-3.5-3-6-3-4.5 0-7 3.5-7 9s2.5 9 7 9c2.5 0 4.5-1 6-3"
        stroke="#7B2FFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Corner accents */}
      <line x1="5" y1="16" x2="10" y2="16" stroke="#00F5FF" strokeWidth="1.5" opacity="0.5" />
      <line x1="55" y1="16" x2="50" y2="16" stroke="#7B2FFF" strokeWidth="1.5" opacity="0.5" />
      <line x1="5" y1="44" x2="10" y2="44" stroke="#7B2FFF" strokeWidth="1.5" opacity="0.5" />
      <line x1="55" y1="44" x2="50" y2="44" stroke="#00F5FF" strokeWidth="1.5" opacity="0.5" />
      {/* Gradient def */}
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="60" y2="60">
          <stop offset="0%" stopColor="#00F5FF" />
          <stop offset="100%" stopColor="#7B2FFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}
