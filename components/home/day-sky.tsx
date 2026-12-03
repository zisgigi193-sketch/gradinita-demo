"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Licu } from "@/components/characters/licu";
import { Fireflies } from "@/components/fireflies";
import { Icon } from "@/components/icons";
import { MagicText } from "@/components/magic-text";
import { Stars } from "@/components/stars";
import { DAY } from "@/lib/content";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * „O zi la Licurici”: cerul din spate trece de la răsărit la noapte pe măsură
 * ce derulezi prin programul zilei. Soarele urcă pe un arc și apune; la final
 * se aprind stelele și licuricii (de-aici ne vine și numele).
 */
export function DaySky() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const sky = scope.querySelector<HTMLElement>("[data-sky]")!;
      const sun = scope.querySelector<HTMLElement>("[data-sun]")!;
      const night = scope.querySelector<HTMLElement>("[data-night]")!;
      const tops = DAY.map((d) => d.sky[0]);
      const bottoms = DAY.map((d) => d.sky[1]);
      const top = gsap.utils.interpolate(tops);
      const bottom = gsap.utils.interpolate(bottoms);

      const paint = (p: number) => {
        sky.style.setProperty("--top", top(p));
        sky.style.setProperty("--bottom", bottom(p));
        /* Soarele urcă până la amiază și coboară spre seară. */
        const sp = Math.min(p / 0.86, 1);
        const angle = Math.PI * (1 - sp);
        sun.style.transform = `translate3d(${50 + Math.cos(angle) * 40}vw, ${70 - Math.sin(angle) * 52}vh, 0) translate(-50%, -50%)`;
        sun.style.opacity = String(p > 0.86 ? Math.max(0, 1 - (p - 0.86) / 0.08) : 1);
        night.style.opacity = String(Math.max(0, (p - 0.8) / 0.2));
      };
      paint(0);

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: scope,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => paint(self.progress),
        });

        /* Fiecare oră intră din partea ei. */
        gsap.utils.toArray<HTMLElement>("[data-hour]", scope).forEach((el, i) => {
          gsap.from(el, {
            x: i % 2 ? 80 : -80,
            autoAlpha: 0,
            rotate: i % 2 ? 4 : -4,
            duration: 0.9,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          });
        });
      });
      media.add("(prefers-reduced-motion: reduce)", () => paint(0.35));
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="zi-titlu" className="relative">
      {/* Cerul lipit de ecran */}
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          data-sky
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, var(--top, #ffb3a7), var(--bottom, #ffd9b0))" }}
        />
        <div data-sun className="absolute top-0 left-0 will-change-transform">
          <div className="relative size-28 md:size-40">
            <div className="absolute -inset-16 rounded-full bg-[#fff3b0]/50 blur-3xl" />
            <div className="spin-slow absolute -inset-6" style={{ ["--d" as string]: "40s" }}>
              {Array.from({ length: 12 }, (_, i) => (
                <span
                  key={i}
                  className="absolute top-1/2 left-1/2 h-3 w-[46%] origin-left rounded-full bg-[#ffe07a]/80"
                  style={{ transform: `rotate(${i * 30}deg) translateX(70%)` }}
                />
              ))}
            </div>
            <div className="relative size-full rounded-full bg-gradient-to-br from-[#fff6c8] to-[#ffc94a] shadow-[0_0_60px_10px_rgb(255_201_74/0.6)]">
              <span className="absolute top-[42%] left-[30%] size-[9%] rounded-full bg-noapte" />
              <span className="absolute top-[42%] right-[30%] size-[9%] rounded-full bg-noapte" />
              <span className="absolute top-[58%] left-1/2 h-[12%] w-[30%] -translate-x-1/2 rounded-b-full border-b-4 border-noapte" />
              <span className="absolute top-[55%] left-[18%] h-[8%] w-[14%] rounded-full bg-roz/60" />
              <span className="absolute top-[55%] right-[18%] h-[8%] w-[14%] rounded-full bg-roz/60" />
            </div>
          </div>
        </div>
        {/* Norișori care trec */}
        <div aria-hidden="true" className="drift absolute top-[18%] left-0 flex w-[200%] gap-[18vw] opacity-80" style={{ ["--d" as string]: "70s" }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Cloud key={i} className={cn("w-40 md:w-56", i % 2 === 1 && "mt-24 w-28 md:w-40")} />
          ))}
        </div>
        <div data-night className="absolute inset-0 opacity-0">
          <Stars count={70} seed={5} />
          <Fireflies count={40} />
        </div>
        {/* Dealuri jos */}
        <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[18vh] w-full">
          <path d="M0 200 L0 110 Q300 30 640 100 T1440 80 L1440 200 Z" fill="rgb(63 207 159 / 0.55)" />
          <path d="M0 200 L0 150 Q360 90 760 150 T1440 130 L1440 200 Z" fill="rgb(43 35 80 / 0.35)" />
        </svg>
      </div>

      {/* Orele zilei, care trec peste cer */}
      <div className="relative -mt-[100svh] pb-[30vh]">
        <div className="mx-auto max-w-3xl px-5 pt-[16vh] text-center md:px-8">
          <p className="type-label inline-block rounded-full bg-white/70 px-4 py-2 text-violet backdrop-blur">O zi la Licurici</p>
          <MagicText
            as="h2"
            text="De la primul soare până ies licuricii."
            className="type-h2 mt-4 text-noapte drop-shadow-[0_2px_0_rgb(255_255_255/0.6)]"
          />
          <p className="type-lead mx-auto mt-4 max-w-xl rounded-3xl bg-white/60 p-4 text-cerneala/85 backdrop-blur">
            Un ritm blând și previzibil, în care copiii se simt în siguranță: știu ce urmează și abia așteaptă.
          </p>
        </div>

        <ol className="relative mx-auto mt-[22vh] max-w-5xl space-y-[26vh] px-5 md:px-8">
          {DAY.map((hour, i) => (
            <li key={hour.time} data-hour className={cn("flex", i % 2 ? "md:justify-end" : "md:justify-start")}>
              <article className="card relative w-full max-w-md p-6 pt-8">
                <span
                  className="absolute -top-6 left-6 inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xl font-extrabold text-white shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${hour.sky[0]}, ${i > 5 ? "#6c4cf1" : "#ff6fae"})` }}
                >
                  <Icon name={hour.icon} className="size-5 text-white" />
                  {hour.time}
                </span>
                <h3 className="type-h3 text-noapte">{hour.title}</h3>
                <p className="mt-2 text-cerneala/75">{hour.text}</p>
                {hour.icon === "firefly" ? <Licu className="float absolute -right-6 -bottom-10 w-24" uid="day-licu" /> : null}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Cloud({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 90" className={cn("shrink-0", className)} aria-hidden="true">
      <path d="M30 80 Q0 80 6 58 Q12 40 36 44 Q40 14 74 16 Q100 0 124 22 Q150 10 166 34 Q196 36 194 60 Q192 80 166 80 Z" fill="white" opacity="0.9" />
    </svg>
  );
}
