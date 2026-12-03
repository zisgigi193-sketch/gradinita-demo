import Image from "next/image";
import { CopyPrompt } from "@/components/copy-prompt";
import { Sparkle } from "@/components/stars";
import { STYLE, aiImage, type AiTone } from "@/lib/ai-images";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const TONES: Record<AiTone, string> = {
  noapte: "from-[#2a2170] via-[#3b2f93] to-[#6c4cf1]",
  aur: "from-[#fff1c4] via-[#ffe08a] to-[#ffc2a0]",
  roz: "from-[#ffe1ee] via-[#ffc2dc] to-[#d9c8ff]",
  menta: "from-[#e1fbf1] via-[#bff3df] to-[#cfeaff]",
  cer: "from-[#e6f5ff] via-[#c4e6ff] to-[#d8ccff]",
  violet: "from-[#e8e0ff] via-[#c9b8ff] to-[#ffc2dc]",
  piersica: "from-[#fff0e6] via-[#ffd3bd] to-[#ffe7a3]",
};

/**
 * Locul unei ilustrații AI (lib/ai-images.ts). Când imaginea există
 * (`ready: true`), o arată. Până atunci: un decor pastel cu desenul vectorial
 * primit în `children`, eticheta „Ilustrație AI” și, opțional, promptul.
 */
export function AiImage({
  id,
  className,
  children,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  rounded = "rounded-[2rem]",
  showPrompt = site.showAiPrompts,
}: {
  id: string;
  className?: string;
  /** Desenul care ține locul imaginii (de obicei un personaj SVG). */
  children?: React.ReactNode;
  sizes?: string;
  priority?: boolean;
  rounded?: string;
  showPrompt?: boolean;
}) {
  const spec = aiImage(id);
  const dark = spec.tone === "noapte";

  if (spec.ready) {
    return (
      <div className={cn("relative overflow-hidden", rounded, className)} style={{ aspectRatio: spec.ratio }}>
        <Image src={`/ai/${spec.id}.webp`} alt={spec.alt} fill sizes={sizes} priority={priority} quality={90} className="object-cover" />
      </div>
    );
  }

  return (
    <figure
      className={cn("relative isolate overflow-hidden bg-gradient-to-br", TONES[spec.tone], rounded, className)}
      style={{ aspectRatio: spec.ratio }}
      aria-label={spec.alt}
      role="img"
    >
      {/* Lumini de basm în fundal */}
      <div aria-hidden="true" className="absolute -top-1/4 -left-1/4 size-3/4 rounded-full bg-white/40 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-1/4 -bottom-1/4 size-2/3 rounded-full bg-white/30 blur-3xl" />
      {[
        [12, 18, 14],
        [82, 14, 10],
        [70, 72, 12],
        [20, 78, 9],
        [50, 10, 8],
      ].map(([x, y, s], i) => (
        <Sparkle
          key={i}
          className={cn("twinkle absolute", dark ? "text-aur" : "text-white")}
          style={{ left: `${x}%`, top: `${y}%`, width: s * 2, height: s * 2, ["--delay" as string]: `${-i * 0.7}s` }}
        />
      ))}

      <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-[10%]">
        {children}
      </div>

      <figcaption className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
        <span
          title={`public/ai/${spec.id}.webp`}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.65rem] font-black tracking-[0.12em] uppercase backdrop-blur",
            dark ? "bg-white/15 text-white" : "bg-white/70 text-cerneala",
          )}
        >
          <Sparkle className="size-3 text-violet" />
          Ilustrație AI
        </span>
        {showPrompt ? <CopyPrompt prompt={`${spec.prompt} ${STYLE}`} dark={dark} /> : null}
      </figcaption>
    </figure>
  );
}
