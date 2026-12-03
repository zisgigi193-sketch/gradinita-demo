import { cn, seeded } from "@/lib/utils";

/**
 * Cer înstelat în SVG, cu stele care sclipesc din CSS. Pozițiile vin dintr-un
 * generator cu sămânță, deci serverul și browserul desenează la fel.
 */
export function Stars({ className, count = 70, seed = 7 }: { className?: string; count?: number; seed?: number }) {
  const rand = seeded(seed);
  const stars = Array.from({ length: count }, () => ({
    x: rand() * 100,
    y: rand() * 100,
    r: 0.6 + rand() * 1.6,
    d: 2 + rand() * 4,
    delay: -rand() * 6,
    big: rand() > 0.9,
  }));
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} preserveAspectRatio="none">
      {stars.map((s, i) =>
        s.big ? (
          <svg key={i} x={`${s.x}%`} y={`${s.y}%`} width="16" height="16" viewBox="0 0 24 24" overflow="visible">
            <path
              d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z"
              fill="#fff6d0"
              className="twinkle"
              style={{ ["--d" as string]: `${s.d}s`, ["--delay" as string]: `${s.delay}s` }}
            />
          </svg>
        ) : (
          <circle
            key={i}
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r}
            fill="#ffffff"
            className="twinkle"
            style={{ ["--d" as string]: `${s.d}s`, ["--delay" as string]: `${s.delay}s` }}
          />
        ),
      )}
    </svg>
  );
}

/** Steluța cu patru colțuri folosită peste tot (benzi, insigne, decor). */
export function Sparkle({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("shrink-0", className)} style={style}>
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="currentColor" />
    </svg>
  );
}
