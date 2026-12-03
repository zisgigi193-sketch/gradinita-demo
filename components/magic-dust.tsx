"use client";

import { useEffect } from "react";

const COLORS = ["#ffc94a", "#ff6fae", "#7cc7ff", "#3fcf9f", "#b9a8ff", "#fff3b0"];
const STAR =
  '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="currentColor"/></svg>';

/**
 * Praf de stele: pe desktop, cursorul lasă o dâră de steluțe; oriunde, o
 * atingere scoate o mică explozie de stele. Folosește Web Animations, nu
 * React, ca să nu re-randeze nimic. Oprit pentru „reduce motion”.
 */
export function MagicDust() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let last = 0;
    let live = 0;

    const spark = (x: number, y: number, opts: { size: number; dx: number; dy: number; duration: number; spin: number }) => {
      if (live > 90) return;
      live++;
      const el = document.createElement("span");
      el.className = "spark";
      el.innerHTML = STAR;
      el.style.width = el.style.height = `${opts.size}px`;
      el.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      el.style.filter = "drop-shadow(0 0 6px currentColor)";
      document.body.appendChild(el);
      const anim = el.animate(
        [
          { transform: `translate3d(${x - opts.size / 2}px, ${y - opts.size / 2}px, 0) scale(0.2) rotate(0deg)`, opacity: 1 },
          {
            transform: `translate3d(${x - opts.size / 2 + opts.dx * 0.6}px, ${y - opts.size / 2 + opts.dy * 0.6}px, 0) scale(1) rotate(${opts.spin * 0.6}deg)`,
            opacity: 1,
            offset: 0.35,
          },
          { transform: `translate3d(${x - opts.size / 2 + opts.dx}px, ${y - opts.size / 2 + opts.dy}px, 0) scale(0) rotate(${opts.spin}deg)`, opacity: 0 },
        ],
        { duration: opts.duration, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" },
      );
      anim.onfinish = () => {
        el.remove();
        live--;
      };
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < 38) return;
      last = now;
      spark(e.clientX, e.clientY, {
        size: 8 + Math.random() * 10,
        dx: (Math.random() - 0.5) * 30,
        dy: 20 + Math.random() * 40,
        duration: 800 + Math.random() * 400,
        spin: (Math.random() - 0.5) * 360,
      });
    };

    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [data-no-dust]")) return;
      const n = 10;
      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2 + Math.random() * 0.4;
        const dist = 40 + Math.random() * 50;
        spark(e.clientX, e.clientY, {
          size: 10 + Math.random() * 12,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist,
          duration: 700 + Math.random() * 300,
          spin: (Math.random() - 0.5) * 540,
        });
      }
    };

    if (finePointer) window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return null;
}
