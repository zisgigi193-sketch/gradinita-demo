"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Un singur motor de mișcare pentru toate paginile. Componentele server doar
 * marchează elementele cu atribute; aici le găsim și le dăm viață:
 *
 *   [data-magic]     literele vin plutind, ca scoase dintr-o baghetă (MagicText)
 *   [data-reveal]    se ridică ușor, în grup, când intră pe ecran
 *   [data-drop]      cad ca o jucărie: depășesc, se turtesc, revin elastic
 *   [data-pop]       apar cu un „pop” și o mică răsucire (insigne, stele)
 *   [data-parallax]  alunecă cu valoarea dată (în %) cât traversează ecranul
 *   [data-count]     numără până la valoarea lui
 *
 * Elementele pornesc ascunse prin html.m (scriptul din <head>), deci nimic nu
 * clipește. Pentru „reduce motion”: totul se vede, nimic nu se mișcă.
 */
export function MotionScope({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      (window as unknown as { __motion?: boolean }).__motion = true;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(scope.querySelectorAll("[data-reveal], [data-drop], [data-pop], [data-magic] .ch"), { autoAlpha: 1 });
        scope.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
          el.textContent = el.dataset.count ?? el.textContent;
        });
      });

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const fold = window.innerHeight;
        const isAbove = (el: Element) => el.getBoundingClientRect().top < fold * 0.95;

        /* Litere fermecate, pe rânduri. Rândurile din primul ecran pornesc imediat. */
        gsap.utils.toArray<HTMLElement>("[data-magic]", scope).forEach((line) => {
          const chars = line.querySelectorAll(".ch");
          const tween = gsap.fromTo(
            chars,
            { autoAlpha: 0, y: "0.7em", rotate: (i: number) => (i % 2 ? 14 : -14), scale: 0.4, filter: "blur(8px)" },
            {
              autoAlpha: 1,
              y: 0,
              rotate: 0,
              scale: 1,
              filter: "blur(0px)",
              duration: 1,
              ease: "back.out(2.4)",
              stagger: { each: 0.035, from: "start" },
              delay: Number(line.dataset.magicDelay ?? 0),
              paused: true,
              clearProps: "filter",
            },
          );
          if (isAbove(line)) tween.play();
          else ScrollTrigger.create({ trigger: line, start: "top 88%", once: true, onEnter: () => tween.play() });
        });

        /* Apariții simple, în grup, ca un rând să vină împreună. */
        const reveals = gsap.utils.toArray<HTMLElement>("[data-reveal]", scope);
        gsap.set(reveals, { autoAlpha: 0, y: 40 });
        ScrollTrigger.batch(reveals, {
          start: "top 92%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.09,
              delay: Number((batch[0] as HTMLElement).dataset.reveal || 0),
              clearProps: "transform",
            }),
        });

        /* Căderea jucăriei, pentru cartonașe. */
        const drops = gsap.utils.toArray<HTMLElement>("[data-drop]", scope);
        gsap.set(drops, {
          autoAlpha: 0,
          y: 120,
          scaleX: 0.86,
          scaleY: 1.14,
          rotation: (i: number) => (i % 2 ? 5 : -5),
          transformOrigin: "50% 100%",
        });
        ScrollTrigger.batch(drops, {
          start: "top 94%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              keyframes: [
                { autoAlpha: 1, y: -20, rotation: 0, scaleX: 0.94, scaleY: 1.08, duration: 0.36, ease: "power3.out" },
                { y: 0, scaleX: 1.08, scaleY: 0.9, duration: 0.12, ease: "power2.in" },
                { scaleX: 1, scaleY: 1, duration: 0.8, ease: "elastic.out(1.1, 0.4)" },
              ],
              stagger: 0.1,
              onComplete: () => gsap.set(batch, { clearProps: "transform,transformOrigin" }),
            }),
        });

        /* Pop-uri pentru insigne și stele. */
        gsap.utils.toArray<HTMLElement>("[data-pop]", scope).forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, scale: 0.2, rotation: -40 },
            {
              autoAlpha: 1,
              scale: 1,
              rotation: Number(el.dataset.pop || 0),
              duration: 0.9,
              ease: "elastic.out(1, 0.45)",
              delay: isAbove(el) ? 0.7 : 0,
              scrollTrigger: isAbove(el) ? undefined : { trigger: el, start: "top 90%", once: true },
            },
          );
        });

        /* Paralaxă. */
        gsap.utils.toArray<HTMLElement>("[data-parallax]", scope).forEach((el) => {
          const amount = Number(el.dataset.parallax || 12);
          gsap.fromTo(
            el,
            { yPercent: -amount / 2 },
            {
              yPercent: amount / 2,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        /* Numărători. */
        gsap.utils.toArray<HTMLElement>("[data-count]", scope).forEach((el) => {
          const target = Number(el.dataset.count);
          const state = { value: 0 };
          el.textContent = "0";
          gsap.to(state, {
            value: target,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => {
              el.textContent = String(Math.round(state.value));
            },
          });
        });
      });

      /* Imaginile și fonturile schimbă înălțimile după încărcare; remăsurăm o dată. */
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      document.fonts?.ready.then(refresh);
      return () => {
        window.removeEventListener("load", refresh);
        media.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
