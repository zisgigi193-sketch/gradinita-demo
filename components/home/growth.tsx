"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { MagicText } from "@/components/magic-text";
import { GROWTH } from "@/lib/content";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * „Creștem împreună”: o tulpină care crește odată cu derularea și, la fiecare
 * etapă, o nouă formă (sămânță, mugur, frunză, floare, copac) care înflorește.
 */
export function Growth() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-stem]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-stem-wrap]", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-stage]", scope).forEach((el) => {
          const icon = el.querySelector("[data-bloom]");
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 72%", once: true } });
          tl.from(icon, { scale: 0, rotate: -90, duration: 0.9, ease: "elastic.out(1, 0.5)" }).from(
            el.querySelector("[data-stage-card]"),
            { autoAlpha: 0, y: 30, duration: 0.6, ease: "power3.out" },
            0.1,
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="crestere-titlu" className="paper-dots relative overflow-hidden py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p data-reveal className="type-label text-menta">
          Creștem împreună
        </p>
        <MagicText as="h2" text="Din sămânță, copac." className="type-h2 mt-3 text-noapte" />
        <p data-reveal className="type-lead mt-5 text-cerneala/75">
          Fiecare copil crește în ritmul lui. Noi avem grijă de pământ, de apă și de lumină: răbdare, joacă și încredere. Restul îl face el.
        </p>
      </div>

      <div data-stem-wrap className="relative mx-auto mt-16 max-w-5xl px-5 md:px-8">
        {/* Tulpina: pe telefon în stânga, pe desktop pe mijloc. Crește cu derularea. */}
        <div aria-hidden="true" className="absolute top-0 bottom-0 left-[3.5rem] w-2.5 -translate-x-1/2 rounded-full bg-lavanda/40 md:left-1/2">
          <div data-stem className="h-full w-full origin-top rounded-full bg-gradient-to-b from-menta via-violet to-aur" />
        </div>

        <ol className="relative space-y-14 md:space-y-20">
          {GROWTH.map((stage, i) => (
            <li key={stage.title} data-stage className={cn("relative flex items-center gap-6 md:gap-0", i % 2 ? "md:flex-row-reverse" : "")}>
              <div className="relative z-10 shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                <span
                  data-bloom
                  className="grid size-[4.5rem] place-items-center rounded-full bg-white shadow-[0_14px_30px_-12px_rgb(43_35_80/0.5)] ring-4 md:size-24"
                  style={{ ["--tw-ring-color" as string]: stage.color }}
                >
                  <StageArt index={i} className="size-12 md:size-16" />
                </span>
              </div>
              <div className={cn("md:w-1/2", i % 2 ? "md:pl-20" : "md:pr-20 md:text-right")}>
                <div data-stage-card className="card p-6">
                  <p className="type-label" style={{ color: stage.color }}>
                    {stage.age}
                  </p>
                  <h3 className="type-h3 mt-1 text-noapte">{stage.title}</h3>
                  <p className="mt-2 text-cerneala/75">{stage.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Desenul fiecărei etape: sămânță, mugur, frunză, floare, copac. */
function StageArt({ index, className }: { index: number; className?: string }) {
  const common = { viewBox: "0 0 64 64", className, "aria-hidden": true } as const;
  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <ellipse cx="32" cy="50" rx="22" ry="6" fill="#c79a5b" opacity="0.5" />
          <ellipse cx="32" cy="40" rx="10" ry="13" fill="#a8743d" />
          <ellipse cx="29" cy="35" rx="3" ry="5" fill="#e0bf94" opacity="0.7" />
          <path d="M32 27 Q34 20 40 18" stroke="#3fcf9f" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <ellipse cx="32" cy="54" rx="20" ry="5" fill="#c79a5b" opacity="0.5" />
          <path d="M32 54 L32 28" stroke="#3fcf9f" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 34 Q18 34 14 20 Q28 18 32 34Z" fill="#3fcf9f" />
          <path d="M32 30 Q46 30 50 16 Q36 14 32 30Z" fill="#5fe0b7" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <path d="M32 58 L32 22" stroke="#33b98a" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 44 Q14 44 10 30 Q28 26 32 44Z" fill="#3fcf9f" />
          <path d="M32 36 Q50 36 54 22 Q36 18 32 36Z" fill="#5fe0b7" />
          <path d="M32 24 Q22 14 32 4 Q42 14 32 24Z" fill="#7cc7ff" />
        </svg>
      );
    case 3:
      return (
        <svg {...common}>
          <path d="M32 60 L32 30" stroke="#33b98a" strokeWidth="4" strokeLinecap="round" />
          <path d="M32 48 Q16 48 12 36 Q28 32 32 48Z" fill="#3fcf9f" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="32" cy="14" rx="7" ry="11" fill="#ff8fc1" transform={`rotate(${a} 32 24)`} />
          ))}
          <circle cx="32" cy="24" r="7" fill="#ffc94a" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="28" y="36" width="8" height="24" rx="3" fill="#a8743d" />
          <circle cx="32" cy="26" r="18" fill="#3fcf9f" />
          <circle cx="20" cy="32" r="10" fill="#33b98a" />
          <circle cx="44" cy="32" r="10" fill="#33b98a" />
          <circle cx="26" cy="20" r="3" fill="#ff6fae" />
          <circle cx="40" cy="24" r="3" fill="#ffc94a" />
          <circle cx="32" cy="14" r="3" fill="#ff6fae" />
        </svg>
      );
  }
}
