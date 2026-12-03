import { cn } from "@/lib/utils";

/**
 * Licu, licuriciul-mascotă. Desen vectorial animat din CSS (aripi, clipit,
 * felinar care pulsează), ca să trăiască și fără ilustrația AI.
 * `wave` ridică o mânuță; `lantern` aprinde mai tare burtica.
 */
export function Licu({
  className,
  wave = true,
  title = "Licu, licuriciul grădiniței",
  uid = "licu",
}: {
  className?: string;
  wave?: boolean;
  title?: string;
  /** Id unic pentru gradienți, când apare de mai multe ori pe pagină. */
  uid?: string;
}) {
  const g = (name: string) => `${uid}-${name}`;
  return (
    <svg viewBox="0 0 200 210" className={cn("overflow-visible", className)} role="img" aria-label={title}>
      <defs>
        <radialGradient id={g("halo")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ffc94a" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffc94a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("belly")} cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#fffbe0" />
          <stop offset="55%" stopColor="#ffe07a" />
          <stop offset="100%" stopColor="#ffb52e" />
        </radialGradient>
        <linearGradient id={g("head")} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#9b82ff" />
          <stop offset="100%" stopColor="#5a3bd9" />
        </linearGradient>
        <linearGradient id={g("wing")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#cfe9ff" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ffc2dc" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Lumina felinarului */}
      <circle cx="100" cy="150" r="70" fill={`url(#${g("halo")})`} className="glow-pulse" />

      {/* Aripioare */}
      <g className="wing" style={{ transformBox: "view-box", transformOrigin: "90px 106px" }}>
        <ellipse cx="62" cy="92" rx="34" ry="20" transform="rotate(-28 62 92)" fill={`url(#${g("wing")})`} stroke="#ffffff" strokeWidth="2" />
      </g>
      <g className="wing-r" style={{ transformBox: "view-box", transformOrigin: "110px 106px" }}>
        <ellipse cx="138" cy="92" rx="34" ry="20" transform="rotate(28 138 92)" fill={`url(#${g("wing")})`} stroke="#ffffff" strokeWidth="2" />
      </g>

      {/* Burtica-felinar */}
      <ellipse cx="100" cy="152" rx="36" ry="34" fill={`url(#${g("belly")})`} />
      <path d="M70 146 Q100 156 130 146" stroke="#ffb52e" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
      <path d="M74 164 Q100 174 126 164" stroke="#ffb52e" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.6" />
      <ellipse cx="88" cy="140" rx="9" ry="6" fill="#ffffff" opacity="0.8" />

      {/* Piept și fular */}
      <ellipse cx="100" cy="114" rx="30" ry="20" fill="#5a3bd9" />
      <path d="M72 108 Q100 124 128 108 L130 116 Q100 132 70 116 Z" fill="#ff8a4c" />
      <path d="M118 116 L128 140 L116 136 Z" fill="#ff6f3c" />

      {/* Mânuțe */}
      <ellipse cx="70" cy="128" rx="8" ry="11" fill="#7a5cf5" transform="rotate(25 70 128)" />
      {wave ? (
        <g className="sway" style={{ transformBox: "view-box", transformOrigin: "128px 112px", ["--d" as string]: "1.2s" }}>
          <ellipse cx="138" cy="100" rx="8" ry="12" fill="#7a5cf5" transform="rotate(-35 138 100)" />
        </g>
      ) : (
        <ellipse cx="130" cy="128" rx="8" ry="11" fill="#7a5cf5" transform="rotate(-25 130 128)" />
      )}

      {/* Antene */}
      <path d="M86 46 Q78 24 66 14" stroke="#4a2fc0" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M114 46 Q122 24 134 14" stroke="#4a2fc0" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <circle cx="66" cy="14" r="12" fill="#ffe07a" opacity="0.5" className="glow-pulse" />
      <circle cx="134" cy="14" r="12" fill="#ffe07a" opacity="0.5" className="glow-pulse" style={{ animationDelay: "-1.1s" }} />
      <circle cx="66" cy="14" r="6.5" fill="#ffd24a" />
      <circle cx="134" cy="14" r="6.5" fill="#ffd24a" />

      {/* Cap */}
      <circle cx="100" cy="76" r="40" fill={`url(#${g("head")})`} />
      <ellipse cx="84" cy="54" rx="14" ry="8" fill="#ffffff" opacity="0.25" transform="rotate(-20 84 54)" />

      {/* Ochi */}
      <g className="blink">
        <ellipse cx="85" cy="76" rx="11" ry="13" fill="#ffffff" />
        <ellipse cx="115" cy="76" rx="11" ry="13" fill="#ffffff" />
        <circle cx="87" cy="78" r="7.5" fill="#1a1446" />
        <circle cx="117" cy="78" r="7.5" fill="#1a1446" />
        <circle cx="90" cy="74" r="2.8" fill="#ffffff" />
        <circle cx="120" cy="74" r="2.8" fill="#ffffff" />
        <circle cx="85" cy="81" r="1.3" fill="#ffffff" />
        <circle cx="115" cy="81" r="1.3" fill="#ffffff" />
      </g>

      {/* Obrăjori și zâmbet */}
      <ellipse cx="72" cy="92" rx="8" ry="5" fill="#ff8fc1" opacity="0.8" />
      <ellipse cx="128" cy="92" rx="8" ry="5" fill="#ff8fc1" opacity="0.8" />
      <path d="M90 94 Q100 104 110 94" stroke="#1a1446" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}
