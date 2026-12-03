"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Licu } from "@/components/characters/licu";
import { CloudEdge } from "@/components/cloud-edge";
import { Fireflies } from "@/components/fireflies";
import { TreeHouse } from "@/components/home/tree-house";
import { MagicText } from "@/components/magic-text";
import { Sparkle, Stars } from "@/components/stars";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ARC_MOBILE = "M520 780 C 560 300, 900 120, 880 330 S 760 520, 850 470";

/**
 * Prima scenă, ca deschiderea unui film de animație: cer de noapte, lună,
 * casa din copac luminată, un arc de praf de stele care se desenează peste
 * cer și Licu care zboară de-a lungul lui. Straturile se mișcă după mouse
 * și după derulare, fiecare cu adâncimea lui (data-depth).
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const scope = root.current;
      if (!scope) return;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        /* Arcul magic se desenează, iar Licu îl urmează. */
        const arc = scope.querySelector<SVGPathElement>("[data-arc]");
        const licu = scope.querySelector<HTMLElement>("[data-licu]");
        const tl = gsap.timeline({ delay: 0.3 });
        if (arc && licu) {
          /* Pe ecrane înguste cerul e tăiat pe lățime: arcul rămâne în zona vizibilă. */
          if (window.matchMedia("(max-width: 767px)").matches) arc.setAttribute("d", ARC_MOBILE);
          const length = arc.getTotalLength();
          gsap.set(arc, { strokeDasharray: length, strokeDashoffset: length });
          const follow = { t: 0 };
          const place = () => {
            const matrix = arc.getScreenCTM();
            if (!matrix) return;
            const host = scope.getBoundingClientRect();
            const p = arc.getPointAtLength(follow.t * length);
            const screen = new DOMPoint(p.x, p.y).matrixTransform(matrix);
            gsap.set(licu, { x: screen.x - host.left - licu.offsetWidth / 2, y: screen.y - host.top - licu.offsetHeight / 2 });
          };
          gsap.set(licu, { autoAlpha: 0 });
          tl.to(arc, { strokeDashoffset: 0, duration: 2.6, ease: "power2.inOut" }, 0)
            .to(licu, { autoAlpha: 1, duration: 0.3 }, 0)
            .to(follow, { t: 1, duration: 2.6, ease: "power2.inOut", onUpdate: place }, 0)
            .to(arc, { opacity: 0.35, duration: 1.2 }, 2.4)
            /* După sosire, Licu plutește în bucle mici. */
            .add(() => {
              gsap.to(licu, { y: "-=18", x: "+=10", duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
              gsap.to(licu, { rotation: 6, duration: 3, ease: "sine.inOut", yoyo: true, repeat: -1 });
            });
        }

        /* Scena intră: dealurile urcă, luna răsare. */
        tl.from("[data-layer='far']", { yPercent: 30, autoAlpha: 0, duration: 1.4, ease: "power3.out" }, 0)
          .from("[data-layer='mid']", { yPercent: 40, duration: 1.4, ease: "power3.out" }, 0.1)
          .from("[data-layer='house']", { yPercent: 18, autoAlpha: 0, scale: 0.92, transformOrigin: "50% 100%", duration: 1.6, ease: "back.out(1.4)" }, 0.2)
          .from("[data-layer='front']", { yPercent: 50, duration: 1.2, ease: "power3.out" }, 0.25)
          .from("[data-moon]", { y: 120, autoAlpha: 0, duration: 2, ease: "power2.out" }, 0);

        /* Paralaxă după mouse. */
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", scope).map((el) => ({
          depth: Number(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3.out" }),
        }));
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(-nx * l.depth * 40);
            l.y(-ny * l.depth * 20);
          });
        };
        window.addEventListener("pointermove", onMove, { passive: true });

        /* La derulare: textul se ridică și se stinge, straturile se despart. */
        const st = { trigger: scope, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-copy]", { yPercent: -30, autoAlpha: 0, ease: "none", scrollTrigger: st });
        gsap.to("[data-scroll='far']", { yPercent: 12, ease: "none", scrollTrigger: st });
        gsap.to("[data-scroll='house']", { yPercent: -6, scale: 1.06, ease: "none", scrollTrigger: st });
        gsap.to("[data-moon]", { yPercent: 60, ease: "none", scrollTrigger: st });

        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-titlu" className="sky-night relative isolate min-h-[100svh] overflow-hidden text-white">
      <Stars count={110} seed={11} />

      {/* Luna */}
      <div data-moon className="absolute top-[12%] right-[8%] md:top-[14%] md:right-[12%]">
        <div data-depth="0.4" className="relative size-24 md:size-36">
          <div className="absolute -inset-10 rounded-full bg-aur-soft/25 blur-3xl" />
          <div className="relative size-full rounded-full bg-gradient-to-br from-[#fffbe8] via-[#ffeeb8] to-[#ffd98a] shadow-[0_0_80px_20px_rgb(255_231_163/0.35)]">
            <span className="absolute top-[30%] left-[22%] size-[18%] rounded-full bg-[#f5dc9a]/70" />
            <span className="absolute top-[58%] left-[52%] size-[24%] rounded-full bg-[#f5dc9a]/60" />
            <span className="absolute top-[22%] left-[60%] size-[10%] rounded-full bg-[#f5dc9a]/70" />
          </div>
        </div>
      </div>

      {/* Arcul de praf de stele */}
      <svg aria-hidden="true" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="arc-grad" x1="0" x2="1">
            <stop offset="0%" stopColor="#ffd24a" stopOpacity="0" />
            <stop offset="30%" stopColor="#ffe98a" />
            <stop offset="70%" stopColor="#ff8fc1" />
            <stop offset="100%" stopColor="#b9a8ff" />
          </linearGradient>
          <filter id="arc-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          data-arc
          d="M-40 640 C 260 120, 760 40, 1060 300 S 1180 520, 1010 470"
          stroke="url(#arc-grad)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="1 14"
          fill="none"
          filter="url(#arc-glow)"
        />
      </svg>

      {/* Munți îndepărtați */}
      <div data-scroll="far" className="absolute inset-x-0 bottom-0">
        <div data-layer="far" data-depth="0.25">
          <svg aria-hidden="true" viewBox="0 0 1440 400" preserveAspectRatio="none" className="block h-[42vh] w-[110%] -translate-x-[5%]">
            <path d="M0 400 L0 220 L120 140 L230 210 L360 90 L500 200 L620 130 L760 230 L900 110 L1040 200 L1180 120 L1300 190 L1440 150 L1440 400 Z" fill="#3b2f93" opacity="0.75" />
            <path d="M360 90 L330 118 L350 116 L372 126 L392 112 Z M900 110 L872 136 L896 132 L920 140 Z M1180 120 L1156 142 L1178 138 L1200 146 Z" fill="#b9a8ff" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Dealuri de mijloc */}
      <div className="absolute inset-x-0 bottom-0">
        <div data-layer="mid" data-depth="0.5">
          <svg aria-hidden="true" viewBox="0 0 1440 300" preserveAspectRatio="none" className="block h-[30vh] w-[110%] -translate-x-[5%]">
            <path d="M0 300 L0 170 Q200 70 420 150 T860 130 T1300 120 T1440 140 L1440 300 Z" fill="#2a2170" />
          </svg>
        </div>
      </div>

      {/* Casa din copac */}
      <div data-scroll="house" className="pointer-events-none absolute right-[-18%] bottom-[4vh] w-[min(92vw,560px)] sm:right-[-6%] lg:right-[4%] lg:w-[min(46vw,640px)]">
        <div data-layer="house" data-depth="0.8">
          <TreeHouse className="w-full" />
        </div>
      </div>

      {/* Licurici */}
      <Fireflies count={64} />

      {/* Dealul din față, cu flori și ciuperci care strălucesc */}
      <div className="absolute inset-x-0 -bottom-px">
        <div data-layer="front" data-depth="1.2">
          <svg aria-hidden="true" viewBox="0 0 1440 220" preserveAspectRatio="none" className="block h-[20vh] w-[112%] -translate-x-[6%]">
            <path d="M0 220 L0 120 Q240 40 520 110 T1040 90 T1440 70 L1440 220 Z" fill="#1d1652" />
          </svg>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-[8vh] flex justify-around px-[6%]">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="sway relative block" style={{ ["--d" as string]: `${3 + (i % 3)}s`, animationDelay: `${-i * 0.7}s` }}>
                {i % 2 ? (
                  <span className="block h-6 w-8 rounded-t-full bg-roz shadow-[0_0_20px_rgb(255_111_174/0.7)]">
                    <span className="absolute top-1.5 left-2 size-1.5 rounded-full bg-white/80" />
                  </span>
                ) : (
                  <Sparkle className="size-5 text-menta drop-shadow-[0_0_8px_#3fcf9f]" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Licu, care zboară pe arc */}
      <div data-licu className="pointer-events-none absolute top-0 left-0 z-10 w-24 md:w-32">
        <Licu className="w-full drop-shadow-[0_0_30px_rgb(255_210_74/0.6)]" uid="hero-licu" />
      </div>

      {/* Textul */}
      <div data-hero-copy className="relative z-20 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pt-28 pb-[30vh] md:px-8 lg:pb-[18vh]">
        <p data-reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-extrabold backdrop-blur">
          <Sparkles aria-hidden="true" className="size-4 text-aur" />
          Grădiniță & After-School · 2–11 ani
        </p>
        <h1 id="hero-titlu" className="type-mega mt-6 max-w-4xl">
          <MagicText text="Aici visele" className="block" />
          <MagicText text="cresc mari." className="text-magic block pb-2" delay={0.35} />
        </h1>
        <p data-reveal="0.6" className="type-lead mt-6 max-w-xl text-white/85">
          Un tărâm sigur și cald, plin de joacă, prieteni și descoperiri, unde fiecare copil e eroul propriei povești și crește frumos, zi de
          zi.
        </p>
        <div data-reveal="0.7" className="mt-9 flex flex-wrap gap-3">
          <Link href="/inscrieri" className="btn btn-aur">
            Programează o vizită
            <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
          </Link>
          <a href="#taram" className="btn btn-sticla">
            Intră în poveste
          </a>
        </div>
      </div>

      {/* Indiciu de derulare */}
      <div aria-hidden="true" className="absolute bottom-[calc(60px+3vh)] left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="type-hand text-xl text-white/70">derulează în poveste</span>
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-white/50 pt-2">
          <span className="float h-2 w-1.5 rounded-full bg-aur" style={{ ["--fy" as string]: "10px", ["--d" as string]: "1.6s" }} />
        </span>
      </div>

      <CloudEdge className="absolute inset-x-0 -bottom-px z-20" />
    </section>
  );
}
