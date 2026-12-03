import { cn } from "@/lib/utils";

/**
 * Casa din copac a grădiniței, noaptea: un stejar mare care ține în brațe o
 * căsuță-castel cu turnulețe, ferestre aprinse, felinare și un leagăn.
 * Desen vectorial care ține locul ilustrației AI „hero-casa-copac”.
 */
export function TreeHouse({ className }: { className?: string }) {
  const leaf = "#2d2a7a";
  const leafHi = "#3f3aa0";
  const leafTop = "#5148c2";
  return (
    <svg viewBox="0 0 520 560" className={cn("overflow-visible", className)} aria-hidden="true">
      <defs>
        <radialGradient id="th-window" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c8" />
          <stop offset="60%" stopColor="#ffd24a" />
          <stop offset="100%" stopColor="#ff9f3a" />
        </radialGradient>
        <radialGradient id="th-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd24a" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffd24a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="th-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2464" />
          <stop offset="55%" stopColor="#5a3b8c" />
          <stop offset="100%" stopColor="#3a2464" />
        </linearGradient>
        <linearGradient id="th-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff8fc1" />
          <stop offset="100%" stopColor="#c04f9a" />
        </linearGradient>
      </defs>

      {/* Lumina caldă din jurul casei */}
      <circle cx="260" cy="250" r="230" fill="url(#th-glow)" className="glow-pulse" style={{ ["--d" as string]: "5s" }} />

      {/* Trunchiul și rădăcinile */}
      <path d="M220 560 C230 470 226 400 236 330 L292 330 C300 400 296 470 312 560 Z" fill="url(#th-trunk)" />
      <path d="M150 560 C190 540 214 520 230 490 L240 560 Z M380 560 C340 540 316 520 300 490 L292 560 Z" fill="#3a2464" />
      <path d="M250 520 C252 470 248 420 256 370" stroke="#6d4ba3" strokeWidth="4" fill="none" opacity="0.6" />

      {/* Crengi */}
      <path d="M240 340 C200 300 150 300 110 270" stroke="#4a2f7a" strokeWidth="20" strokeLinecap="round" fill="none" />
      <path d="M290 340 C330 300 390 300 420 262" stroke="#4a2f7a" strokeWidth="20" strokeLinecap="round" fill="none" />

      {/* Coroana */}
      <g>
        <circle cx="120" cy="230" r="78" fill={leaf} />
        <circle cx="400" cy="226" r="82" fill={leaf} />
        <circle cx="260" cy="130" r="120" fill={leaf} />
        <circle cx="170" cy="120" r="80" fill={leafHi} />
        <circle cx="360" cy="120" r="84" fill={leafHi} />
        <circle cx="262" cy="60" r="70" fill={leafTop} />
        <circle cx="90" cy="200" r="48" fill={leafHi} />
        <circle cx="440" cy="196" r="50" fill={leafHi} />
        {/* Margini luminate de lună */}
        <path d="M200 20 A120 120 0 0 1 330 14" stroke="#8f86ff" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M110 70 A80 80 0 0 1 190 44" stroke="#8f86ff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
      </g>

      {/* Ghirlandă de beculețe */}
      <path d="M100 250 Q180 300 260 268 Q340 300 430 246" stroke="#1a1446" strokeWidth="2" fill="none" opacity="0.7" />
      {[
        [120, 262],
        [150, 278],
        [182, 286],
        [214, 284],
        [244, 274],
        [278, 276],
        [310, 286],
        [344, 286],
        [376, 274],
        [408, 258],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="5"
          fill={["#ffd24a", "#ff8fc1", "#7cc7ff", "#3fcf9f"][i % 4]}
          className="twinkle"
          style={{ ["--d" as string]: "2.2s", ["--delay" as string]: `${-i * 0.3}s` }}
        />
      ))}

      {/* Platforma */}
      <rect x="150" y="322" width="230" height="16" rx="6" fill="#7a4f2f" />
      <rect x="150" y="334" width="230" height="6" rx="3" fill="#5a3820" />
      {[164, 196, 228, 260, 292, 324, 356].map((x) => (
        <rect key={x} x={x} y="300" width="6" height="26" rx="3" fill="#8a5a36" />
      ))}
      <rect x="156" y="298" width="218" height="6" rx="3" fill="#9a6a42" />

      {/* Casa principală */}
      <rect x="196" y="210" width="140" height="96" rx="18" fill="#ffe8d0" />
      <rect x="196" y="210" width="140" height="96" rx="18" fill="#fff" opacity="0.15" />
      <path d="M180 220 L266 150 L352 220 Z" fill="url(#th-roof)" />
      <path d="M180 220 L266 150 L352 220" stroke="#a03c80" strokeWidth="6" strokeLinejoin="round" fill="none" />
      {/* Ușa rotundă */}
      <path d="M248 306 L248 268 A18 18 0 0 1 284 268 L284 306 Z" fill="#7a4f2f" />
      <circle cx="278" cy="288" r="3" fill="#ffd24a" />
      {/* Ferestre */}
      <circle cx="226" cy="250" r="16" fill="url(#th-window)" className="glow-pulse" style={{ ["--d" as string]: "3.2s" }} />
      <path d="M226 234 V266 M210 250 H242" stroke="#7a4f2f" strokeWidth="3" />
      <circle cx="310" cy="250" r="16" fill="url(#th-window)" className="glow-pulse" style={{ ["--d" as string]: "3.8s", ["--delay" as string]: "-1s" }} />
      <path d="M310 234 V266 M294 250 H326" stroke="#7a4f2f" strokeWidth="3" />
      <circle cx="266" cy="196" r="10" fill="url(#th-window)" />

      {/* Turnulețul */}
      <rect x="336" y="150" width="56" height="110" rx="14" fill="#d9ccff" />
      <path d="M326 156 L364 70 L402 156 Z" fill="#6c4cf1" />
      <path d="M364 70 L364 44" stroke="#ffd24a" strokeWidth="3" />
      <path d="M364 44 L388 52 L364 60 Z" fill="#ff6fae" />
      <rect x="352" y="180" width="24" height="34" rx="12" fill="url(#th-window)" className="glow-pulse" style={{ ["--d" as string]: "2.6s" }} />

      {/* Turnulețul mic, stânga */}
      <rect x="156" y="236" width="44" height="70" rx="12" fill="#c4f0de" />
      <path d="M148 240 L178 180 L208 240 Z" fill="#3fcf9f" />
      <circle cx="178" cy="264" r="9" fill="url(#th-window)" />

      {/* Felinar agățat */}
      <line x1="120" y1="262" x2="120" y2="300" stroke="#1a1446" strokeWidth="2" />
      <g className="sway" style={{ transformBox: "view-box", transformOrigin: "120px 262px", ["--d" as string]: "3.5s" }}>
        <circle cx="120" cy="312" r="26" fill="url(#th-glow)" />
        <rect x="110" y="300" width="20" height="24" rx="5" fill="url(#th-window)" />
        <rect x="108" y="296" width="24" height="6" rx="3" fill="#7a4f2f" />
      </g>

      {/* Leagănul */}
      <g className="sway" style={{ transformBox: "view-box", transformOrigin: "420px 262px", ["--d" as string]: "4.5s" }}>
        <line x1="404" y1="262" x2="404" y2="420" stroke="#c9b6f2" strokeWidth="3" />
        <line x1="436" y1="262" x2="436" y2="420" stroke="#c9b6f2" strokeWidth="3" />
        <rect x="396" y="416" width="48" height="10" rx="5" fill="#ff8fc1" />
      </g>

      {/* Scara de frânghie */}
      <g>
        <line x1="190" y1="338" x2="182" y2="520" stroke="#c9a37a" strokeWidth="3" />
        <line x1="214" y1="338" x2="206" y2="520" stroke="#c9a37a" strokeWidth="3" />
        {[360, 390, 420, 450, 480, 508].map((y, i) => (
          <line key={y} x1={189 - i * 1.2} y1={y} x2={213 - i * 1.2} y2={y} stroke="#e0bf94" strokeWidth="4" strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
}
