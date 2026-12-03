import { cn } from "@/lib/utils";

/** Farfuria-peisaj: broccoli copăcei, soare de portocală, râu de mazăre. */
export function PlateArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={cn("overflow-visible", className)} aria-hidden="true">
      <circle cx="110" cy="114" r="96" fill="#1a1446" opacity="0.08" />
      <circle cx="110" cy="108" r="96" fill="#ffffff" />
      <circle cx="110" cy="108" r="78" fill="#fff8ee" stroke="#ffe2cf" strokeWidth="4" />
      {/* Soare din portocală */}
      <g className="spin-slow" style={{ transformBox: "view-box", transformOrigin: "150px 62px", ["--d" as string]: "30s" }}>
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="M150 62 L146 40 L154 40 Z" fill="#ffae3a" transform={`rotate(${i * 45} 150 62)`} />
        ))}
      </g>
      <circle cx="150" cy="62" r="14" fill="#ffc94a" />
      {/* Munți de piure */}
      <path d="M48 120 Q70 74 92 120 Z" fill="#ffe9a8" />
      <path d="M78 120 Q100 86 122 120 Z" fill="#fff1c4" />
      {/* Copăcei de broccoli */}
      {[
        [130, 104],
        [150, 112],
        [168, 102],
      ].map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 3} y={y} width="6" height="18" rx="3" fill="#7fcf8a" />
          <circle cx={x} cy={y - 4} r="10" fill="#3fbf6f" />
          <circle cx={x - 7} cy={y + 2} r="7" fill="#33a85f" />
          <circle cx={x + 7} cy={y + 2} r="7" fill="#33a85f" />
        </g>
      ))}
      {/* Râul de mazăre */}
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={52 + i * 11} cy={146 + Math.sin(i * 0.9) * 6} r="5.5" fill={i % 2 ? "#7ed957" : "#6cc84a"} />
      ))}
      {/* Nori de conopidă */}
      <g fill="#fffdf6" stroke="#efe6d2" strokeWidth="2">
        <circle cx="70" cy="64" r="9" />
        <circle cx="82" cy="58" r="11" />
        <circle cx="95" cy="64" r="9" />
      </g>
      {/* Morcov-pește în râu */}
      <path d="M120 170 Q140 160 160 170 Q140 180 120 170 Z" fill="#ff8a3d" />
      <path d="M160 170 L170 162 L170 178 Z" fill="#3fbf6f" />
      <circle cx="128" cy="168" r="1.8" fill="#1a1446" />
    </svg>
  );
}
