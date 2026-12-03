import { cn } from "@/lib/utils";

/**
 * Împarte un rând în cuvinte și litere, ca motion-scope să le aducă una câte
 * una, plutind. Cititoarele de ecran primesc textul întreg.
 * Cuvintele nu se rup niciodată, deci așezarea rămâne aceeași înainte și după.
 */
export function MagicText({
  text,
  className,
  as: Tag = "span",
  delay,
}: {
  text: string;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  /** Secunde de așteptare, pentru rânduri care vin după altele. */
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <Tag className={cn(className)} data-magic data-magic-delay={delay}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={`${word}-${w}`} aria-hidden="true" className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, c) => (
            <span key={c} className="ch inline-block origin-[50%_80%]">
              {char}
            </span>
          ))}
          {w < words.length - 1 ? <span className="inline-block w-[0.24em]" /> : null}
        </span>
      ))}
    </Tag>
  );
}
