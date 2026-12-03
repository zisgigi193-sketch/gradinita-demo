import type { FriendId } from "@/lib/content";
import { cn } from "@/lib/utils";

/*
 * Prietenii lui Licu, desenați vectorial. Sunt „schițele” care țin locul
 * ilustrațiilor AI până la generarea lor (lib/ai-images.ts).
 * Toate au viewBox 200×200 și stau pe un mic nor-umbră.
 */

type Props = { className?: string };

const vb = "0 0 200 200";

function Shadow() {
  return <ellipse cx="100" cy="190" rx="52" ry="7" fill="#1a1446" opacity="0.12" />;
}

function Eyes({ y = 80, dx = 15, cx = 100, r = 7 }: { y?: number; dx?: number; cx?: number; r?: number }) {
  return (
    <g className="blink">
      <circle cx={cx - dx} cy={y} r={r} fill="#1a1446" />
      <circle cx={cx + dx} cy={y} r={r} fill="#1a1446" />
      <circle cx={cx - dx + 2.5} cy={y - 2.5} r={r * 0.36} fill="#fff" />
      <circle cx={cx + dx + 2.5} cy={y - 2.5} r={r * 0.36} fill="#fff" />
    </g>
  );
}

/** Ursuleț supererou cu pelerină și mască. */
export function Curaj({ className }: Props) {
  return (
    <svg viewBox={vb} className={cn("overflow-visible", className)} role="img" aria-label="Căpitanul Curaj, ursulețul supererou">
      <Shadow />
      <g className="sway" style={{ ["--d" as string]: "3s" }}>
        <path d="M62 112 Q30 160 44 188 L156 188 Q170 160 138 112 Z" fill="#ff4f6d" />
        <path d="M62 112 Q48 150 60 186" stroke="#d9314f" strokeWidth="4" fill="none" opacity="0.6" />
      </g>
      <ellipse cx="100" cy="146" rx="42" ry="40" fill="#c98a4b" />
      <ellipse cx="100" cy="152" rx="27" ry="27" fill="#f2cd9b" />
      <path d="M100 136 l5 10 11 1.5 -8 7.5 2 11 -10 -5.5 -10 5.5 2 -11 -8 -7.5 11 -1.5z" fill="#ffc94a" stroke="#e8a92a" strokeWidth="1.5" />
      {/* Brațul ridicat, pumn de erou */}
      <g transform="rotate(-40 140 120)">
        <rect x="132" y="80" width="20" height="44" rx="10" fill="#c98a4b" />
        <circle cx="142" cy="80" r="13" fill="#b67a3e" />
      </g>
      <ellipse cx="60" cy="150" rx="10" ry="16" fill="#b67a3e" transform="rotate(20 60 150)" />
      <ellipse cx="80" cy="186" rx="15" ry="8" fill="#b67a3e" />
      <ellipse cx="120" cy="186" rx="15" ry="8" fill="#b67a3e" />
      {/* Cap */}
      <circle cx="64" cy="46" r="16" fill="#c98a4b" />
      <circle cx="136" cy="46" r="16" fill="#c98a4b" />
      <circle cx="64" cy="46" r="8" fill="#f2cd9b" />
      <circle cx="136" cy="46" r="8" fill="#f2cd9b" />
      <circle cx="100" cy="80" r="42" fill="#d4965a" />
      <rect x="62" y="64" width="76" height="24" rx="12" fill="#4a7dff" />
      <path d="M62 72 L50 66 L58 78 Z" fill="#4a7dff" />
      <ellipse cx="85" cy="76" rx="10" ry="8" fill="#fff" />
      <ellipse cx="115" cy="76" rx="10" ry="8" fill="#fff" />
      <Eyes y={77} r={5} />
      <ellipse cx="100" cy="100" rx="17" ry="13" fill="#f2cd9b" />
      <ellipse cx="100" cy="94" rx="7" ry="5" fill="#3a2414" />
      <path d="M92 104 Q100 111 108 104" stroke="#3a2414" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="70" cy="98" rx="7" ry="4" fill="#ff8fa3" opacity="0.7" />
      <ellipse cx="130" cy="98" rx="7" ry="4" fill="#ff8fa3" opacity="0.7" />
    </svg>
  );
}

/** Vulpiță prințesă cu coroniță, rochie de stele și baghetă. */
export function Stela({ className }: Props) {
  return (
    <svg viewBox={vb} className={cn("overflow-visible", className)} role="img" aria-label="Prințesa Stela, vulpița prințesă">
      <Shadow />
      {/* Coada */}
      <g className="sway" style={{ transformBox: "view-box", transformOrigin: "130px 170px", ["--d" as string]: "2.6s" }}>
        <path d="M130 170 Q190 160 178 104 Q170 130 140 146 Z" fill="#ff8a3d" />
        <path d="M178 104 Q182 120 172 128 Q168 116 178 104 Z" fill="#fff" />
      </g>
      {/* Rochia */}
      <path d="M100 108 L58 188 Q100 198 142 188 Z" fill="#c9b3ff" />
      <path d="M100 108 L72 188 Q100 194 128 188 Z" fill="#ffc2dc" />
      {[
        [86, 150],
        [112, 140],
        [100, 170],
        [122, 176],
        [78, 178],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.6" fill="#fff" className="twinkle" style={{ ["--delay" as string]: `${i * -0.6}s` }} />
      ))}
      {/* Bagheta */}
      <line x1="60" y1="140" x2="36" y2="92" stroke="#ffd24a" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="62" cy="142" rx="8" ry="7" fill="#ff8a3d" />
      <g className="twinkle" style={{ ["--d" as string]: "1.6s" }}>
        <path d="M36 74 l5 11 12 1.5 -9 8 2.5 12 -10.5 -6 -10.5 6 2.5 -12 -9 -8 12 -1.5z" fill="#ffe07a" stroke="#ffc94a" strokeWidth="1.5" />
      </g>
      {/* Cap de vulpe */}
      <path d="M58 36 L76 70 L60 76 Z" fill="#ff8a3d" />
      <path d="M142 36 L124 70 L140 76 Z" fill="#ff8a3d" />
      <path d="M63 46 L72 66 L64 70 Z" fill="#5a2c14" />
      <path d="M137 46 L128 66 L136 70 Z" fill="#5a2c14" />
      <path d="M100 116 Q56 108 58 76 Q62 52 100 52 Q138 52 142 76 Q144 108 100 116 Z" fill="#ff9a52" />
      <path d="M100 116 Q70 110 72 92 Q86 100 100 100 Q114 100 128 92 Q130 110 100 116 Z" fill="#fff" />
      <Eyes y={82} dx={17} r={6.5} />
      <ellipse cx="100" cy="100" rx="6" ry="4.5" fill="#1a1446" />
      <path d="M93 106 Q100 112 107 106" stroke="#1a1446" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <ellipse cx="72" cy="96" rx="6" ry="3.5" fill="#ff8fc1" opacity="0.8" />
      <ellipse cx="128" cy="96" rx="6" ry="3.5" fill="#ff8fc1" opacity="0.8" />
      {/* Coronița */}
      <path d="M78 56 L82 34 L92 46 L100 28 L108 46 L118 34 L122 56 Z" fill="#ffd24a" stroke="#e8a92a" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="100" cy="44" r="4" fill="#ff6fae" />
      <circle cx="82" cy="34" r="3" fill="#7cc7ff" />
      <circle cx="118" cy="34" r="3" fill="#7cc7ff" />
    </svg>
  );
}

/** Pui de dinozaur explorator, cu pălărie și lupă. */
export function Dino({ className }: Props) {
  return (
    <svg viewBox={vb} className={cn("overflow-visible", className)} role="img" aria-label="Dino Explo, dinozaurul explorator">
      <Shadow />
      {/* Coada */}
      <path d="M58 160 Q18 168 14 140 Q34 152 62 140 Z" fill="#33b98a" />
      {/* Corp */}
      <ellipse cx="96" cy="148" rx="46" ry="40" fill="#3fcf9f" />
      <ellipse cx="102" cy="156" rx="28" ry="28" fill="#fff0a8" />
      <path d="M80 142 Q102 148 124 142" stroke="#f2d86b" strokeWidth="3" fill="none" />
      <path d="M80 158 Q102 164 124 158" stroke="#f2d86b" strokeWidth="3" fill="none" />
      {/* Țepi pe spate */}
      <path d="M56 128 l-6 -16 14 8z M62 112 l-2 -18 14 12z M74 100 l2 -18 12 14z" fill="#ffae85" />
      <ellipse cx="80" cy="186" rx="15" ry="8" fill="#33b98a" />
      <ellipse cx="116" cy="186" rx="15" ry="8" fill="#33b98a" />
      {/* Cap */}
      <path d="M70 92 Q64 52 104 48 Q150 46 152 80 Q154 108 116 110 Q78 112 70 92 Z" fill="#46d6a6" />
      <ellipse cx="88" cy="70" rx="7" ry="8" fill="#fff" />
      <circle cx="89" cy="71" r="4.5" fill="#1a1446" />
      <circle cx="90.5" cy="69.5" r="1.6" fill="#fff" />
      <circle cx="142" cy="86" r="2.4" fill="#1a1446" opacity="0.6" />
      <circle cx="134" cy="88" r="2.4" fill="#1a1446" opacity="0.6" />
      <path d="M104 96 Q122 106 140 96" stroke="#1a1446" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="96" cy="92" rx="7" ry="4" fill="#ff8fc1" opacity="0.7" />
      {/* Pălărie de explorator */}
      <ellipse cx="100" cy="52" rx="44" ry="9" fill="#c79a5b" />
      <path d="M74 52 Q76 22 100 22 Q124 22 126 52 Z" fill="#dcb274" />
      <rect x="75" y="42" width="50" height="7" rx="3" fill="#8a5a2b" />
      {/* Lupa, cu ochiul mărit */}
      <g className="float" style={{ ["--fy" as string]: "-4px", ["--d" as string]: "3s" }}>
        <line x1="140" y1="104" x2="160" y2="136" stroke="#8a5a2b" strokeWidth="7" strokeLinecap="round" />
        <circle cx="122" cy="72" r="24" fill="#e8f7ff" fillOpacity="0.55" stroke="#ffc94a" strokeWidth="6" />
        <circle cx="122" cy="72" r="13" fill="#fff" />
        <circle cx="124" cy="74" r="8" fill="#1a1446" />
        <circle cx="127" cy="70" r="3" fill="#fff" />
        <path d="M108 60 Q114 54 120 56" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>
  );
}

/** Robot mic și rotund, cu antenă-bec și un cub în mână. */
export function Robo({ className }: Props) {
  return (
    <svg viewBox={vb} className={cn("overflow-visible", className)} role="img" aria-label="Robo Bip, robotul inventator">
      <Shadow />
      {/* Antena */}
      <line x1="100" y1="40" x2="100" y2="20" stroke="#8aa4c8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="16" r="14" fill="#ffe07a" opacity="0.45" className="glow-pulse" />
      <circle cx="100" cy="16" r="7" fill="#ffc94a" />
      {/* Cap */}
      <rect x="54" y="38" width="92" height="72" rx="30" fill="#ffffff" stroke="#d8e6f7" strokeWidth="3" />
      <rect x="66" y="50" width="68" height="46" rx="20" fill="#1f2a5c" />
      <path d="M78 76 Q86 64 94 76" stroke="#5ff0ff" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M106 76 Q114 64 122 76" stroke="#5ff0ff" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M92 86 Q100 92 108 86" stroke="#ff8fc1" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="54" cy="74" r="8" fill="#ffae85" />
      <circle cx="146" cy="74" r="8" fill="#ffae85" />
      {/* Corp */}
      <rect x="64" y="112" width="72" height="60" rx="22" fill="#ffffff" stroke="#d8e6f7" strokeWidth="3" />
      <rect x="78" y="124" width="44" height="26" rx="9" fill="#7cc7ff" />
      <circle cx="88" cy="137" r="4.5" fill="#ff6fae" />
      <circle cx="100" cy="137" r="4.5" fill="#ffc94a" />
      <circle cx="112" cy="137" r="4.5" fill="#3fcf9f" />
      <rect x="86" y="156" width="28" height="6" rx="3" fill="#d8e6f7" />
      {/* Brațe */}
      <path d="M64 130 Q42 140 44 160" stroke="#8aa4c8" strokeWidth="7" fill="none" strokeLinecap="round" />
      <circle cx="44" cy="162" r="7" fill="#ffae85" />
      <path d="M136 130 Q158 122 160 104" stroke="#8aa4c8" strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* Cubul cu cifra 1 */}
      <g className="float" style={{ ["--fy" as string]: "-6px", ["--d" as string]: "2.4s" }}>
        <rect x="146" y="76" width="30" height="30" rx="6" fill="#ff6fae" />
        <text x="161" y="98" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff" fontFamily="system-ui">
          1
        </text>
      </g>
      {/* Roți */}
      <rect x="70" y="170" width="24" height="18" rx="9" fill="#6c4cf1" />
      <rect x="106" y="170" width="24" height="18" rx="9" fill="#6c4cf1" />
    </svg>
  );
}

/** Bufniță cu ochelari rotunzi, citind dintr-o carte. */
export function Ofelia({ className }: Props) {
  return (
    <svg viewBox={vb} className={cn("overflow-visible", className)} role="img" aria-label="Bufnița Ofelia, povestitoarea">
      <Shadow />
      {/* Corp */}
      <path d="M100 190 Q44 190 46 120 Q48 54 100 50 Q152 54 154 120 Q156 190 100 190 Z" fill="#b8a3e6" />
      <path d="M100 186 Q66 184 68 136 Q72 104 100 102 Q128 104 132 136 Q134 184 100 186 Z" fill="#efe6ff" />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <path
            key={`${row}-${col}`}
            d={`M${82 + col * 12 + (row % 2) * 6} ${130 + row * 14} q6 7 12 0`}
            stroke="#c9b6f2"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        )),
      )}
      {/* Smocuri de urechi */}
      <path d="M56 70 L50 36 L76 58 Z" fill="#9d86d8" />
      <path d="M144 70 L150 36 L124 58 Z" fill="#9d86d8" />
      {/* Ochi mari cu ochelari */}
      <circle cx="78" cy="86" r="21" fill="#fff" />
      <circle cx="122" cy="86" r="21" fill="#fff" />
      <Eyes y={88} dx={22} r={9} />
      <circle cx="78" cy="86" r="23" fill="none" stroke="#ffc94a" strokeWidth="5" />
      <circle cx="122" cy="86" r="23" fill="none" stroke="#ffc94a" strokeWidth="5" />
      <line x1="98" y1="84" x2="102" y2="84" stroke="#ffc94a" strokeWidth="5" />
      <path d="M92 104 L100 118 L108 104 Z" fill="#ff9a52" />
      {/* Eșarfă */}
      <path d="M62 120 Q100 136 138 120 L140 130 Q100 146 60 130 Z" fill="#3fcf9f" />
      {/* Cartea deschisă */}
      <g className="float" style={{ ["--fy" as string]: "-3px", ["--d" as string]: "3.4s" }}>
        <path d="M60 150 Q80 142 100 150 L100 184 Q80 176 60 184 Z" fill="#fff" stroke="#ff6fae" strokeWidth="3" />
        <path d="M140 150 Q120 142 100 150 L100 184 Q120 176 140 184 Z" fill="#fffaf0" stroke="#ff6fae" strokeWidth="3" />
        <path d="M68 158 Q80 154 92 158 M68 166 Q80 162 92 166 M108 158 Q120 154 132 158 M108 166 Q120 162 132 166" stroke="#c9b6f2" strokeWidth="2.5" fill="none" />
      </g>
      {/* Litere care zboară din carte */}
      {[
        ["A", 46, 140, "#ff6fae"],
        ["B", 150, 132, "#6c4cf1"],
        ["C", 160, 160, "#3fcf9f"],
      ].map(([ch, x, y, c], i) => (
        <text
          key={i}
          x={x as number}
          y={y as number}
          fontSize="16"
          fontWeight="900"
          fill={c as string}
          fontFamily="Georgia, serif"
          className="twinkle"
          style={{ ["--delay" as string]: `${i * -0.8}s`, ["--d" as string]: "2.6s" }}
        >
          {ch}
        </text>
      ))}
    </svg>
  );
}

/** Unicorn mic, cu coamă curcubeu și pensulă. */
export function Rara({ className }: Props) {
  return (
    <svg viewBox={vb} className={cn("overflow-visible", className)} role="img" aria-label="Rara, unicornul artist">
      <Shadow />
      {/* Curcubeul pictat */}
      <g opacity="0.9">
        {["#ff6fae", "#ffae85", "#ffc94a", "#3fcf9f", "#7cc7ff", "#6c4cf1"].map((c, i) => (
          <path key={c} d={`M${14 + i * 6} 120 A ${70 - i * 6} ${70 - i * 6} 0 0 1 ${154 - i * 6} 120`} stroke={c} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.35" />
        ))}
      </g>
      {/* Corp */}
      <ellipse cx="104" cy="150" rx="46" ry="30" fill="#fffaff" stroke="#efe2ff" strokeWidth="3" />
      <rect x="70" y="160" width="14" height="30" rx="7" fill="#fffaff" stroke="#efe2ff" strokeWidth="3" />
      <rect x="122" y="160" width="14" height="30" rx="7" fill="#fffaff" stroke="#efe2ff" strokeWidth="3" />
      <rect x="70" y="182" width="14" height="8" rx="3" fill="#c9b3ff" />
      <rect x="122" y="182" width="14" height="8" rx="3" fill="#c9b3ff" />
      {/* Coada curcubeu */}
      <g className="sway" style={{ transformBox: "view-box", transformOrigin: "150px 144px", ["--d" as string]: "2.2s" }}>
        <path d="M148 140 Q182 128 176 168 Q168 150 150 152 Z" fill="#ff8fc1" />
        <path d="M150 146 Q176 140 172 166 Q164 154 150 154 Z" fill="#7cc7ff" />
      </g>
      {/* Gât și cap */}
      <path d="M72 140 Q66 106 78 88 L104 98 Q96 120 100 140 Z" fill="#fffaff" />
      <ellipse cx="86" cy="80" rx="30" ry="26" fill="#fffaff" stroke="#efe2ff" strokeWidth="3" />
      <ellipse cx="62" cy="90" rx="14" ry="11" fill="#ffe3f0" />
      <circle cx="58" cy="88" r="2" fill="#c97aa0" />
      <path d="M84 76 Q90 70 96 76" stroke="#1a1446" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <ellipse cx="80" cy="90" rx="6" ry="3.5" fill="#ff8fc1" opacity="0.7" />
      {/* Urechea și cornul */}
      <path d="M100 58 L112 40 L110 64 Z" fill="#fffaff" stroke="#efe2ff" strokeWidth="2" />
      <path d="M84 56 L94 14 L100 58 Z" fill="#ffd24a" />
      <path d="M86 48 L98 44 M88 38 L96 34 M90 28 L95 25" stroke="#e8a92a" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="94" cy="12" r="8" fill="#fff3b0" opacity="0.6" className="glow-pulse" />
      {/* Coama curcubeu */}
      <circle cx="108" cy="66" r="10" fill="#ff8fc1" />
      <circle cx="114" cy="80" r="10" fill="#ffc94a" />
      <circle cx="112" cy="94" r="10" fill="#3fcf9f" />
      <circle cx="106" cy="108" r="9" fill="#7cc7ff" />
      <circle cx="98" cy="58" r="8" fill="#b9a8ff" />
      {/* Pensula */}
      <line x1="50" y1="96" x2="26" y2="70" stroke="#c79a5b" strokeWidth="5" strokeLinecap="round" />
      <path d="M26 70 Q16 58 22 52 Q30 56 28 68 Z" fill="#ff6fae" />
      {/* Note muzicale */}
      <g className="float" style={{ ["--fy" as string]: "-8px", ["--d" as string]: "2.8s" }}>
        <path d="M150 64 L150 40 L166 36 L166 58" stroke="#6c4cf1" strokeWidth="3.5" fill="none" />
        <circle cx="146" cy="64" r="5" fill="#6c4cf1" />
        <circle cx="162" cy="58" r="5" fill="#6c4cf1" />
      </g>
    </svg>
  );
}

export const FRIEND_ART: Record<FriendId, (p: Props) => React.ReactElement> = {
  curaj: Curaj,
  stela: Stela,
  dino: Dino,
  robo: Robo,
  ofelia: Ofelia,
  rara: Rara,
};
