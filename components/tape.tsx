"use client";

import { useEffect, useRef } from "react";
import { Sparkle } from "@/components/stars";
import { cn } from "@/lib/utils";

const DEFAULT_WORDS = ["Joacă", "Aici visele cresc mari", "Învață", "Un loc sigur", "Crește", "Prieteni pe viață", "Visează"];

/**
 * Banda de cuvinte: curge încet, o ia la fugă când derulezi și se liniștește
 * apoi. Se mișcă doar cât timp e pe ecran.
 */
export function Tape({
  words = DEFAULT_WORDS,
  className,
  tone = "aur",
  tilt = -2,
  reverse,
}: {
  words?: readonly string[];
  className?: string;
  tone?: "aur" | "noapte" | "roz" | "violet";
  tilt?: number;
  reverse?: boolean;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lastY = window.scrollY;
    let lastT = 0;
    let boost = 0;
    let offset = 0;
    let frame = 0;
    const direction = reverse ? 1 : -1;
    const base = 60;
    const tick = (time: number) => {
      const dt = lastT ? Math.min((time - lastT) / 1000, 0.05) : 0;
      lastT = time;
      const y = window.scrollY;
      boost = boost * 0.92 + Math.min(Math.abs(y - lastY), 90) * 0.08;
      lastY = y;
      const half = el.scrollWidth / 2;
      offset = (offset + direction * base * (1 + boost / 8) * dt) % half;
      if (offset > 0) offset -= half;
      el.style.transform = `translate3d(${offset}px,0,0)`;
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      lastT = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reverse]);

  const tones = {
    aur: "bg-gradient-to-r from-aur via-[#ffd96e] to-aur text-noapte",
    noapte: "bg-noapte text-aur",
    roz: "bg-gradient-to-r from-roz to-[#ff8fc1] text-white",
    violet: "bg-gradient-to-r from-violet to-[#8a6dff] text-white",
  };
  const sparkColors = ["text-roz", "text-violet", "text-menta", "text-cer"];

  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="flex items-center">
          <span className={cn("px-6 whitespace-nowrap", i % 2 ? "type-hand text-[1.9rem] md:text-[2.4rem]" : "type-h3 text-[1.5rem] md:text-[2rem]")}>
            {word}
          </span>
          <Sparkle className={cn("size-6", tone === "aur" ? sparkColors[i % sparkColors.length] : "text-white/80")} />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={cn("relative z-10 -mx-4 overflow-hidden py-3 shadow-[0_18px_40px_-20px_rgb(43_35_80/0.5)] md:py-4", tones[tone], className)}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <div ref={track} className="tape-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
