"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const GOLD = ["#ffd24a", "#ffe98a", "#fff3c4", "#ffb3d6"];

type Fly = { x: number; y: number; vx: number; vy: number; phase: number; speed: number; size: number; hue: number };

/**
 * Licurici pe canvas: puncte aurii care plutesc, clipesc și se adună ușor în
 * jurul degetului sau al cursorului. Desenăm o singură „sprite” cu lumină și
 * o refolosim, deci e ușor și pe telefoane. Se oprește când nu e pe ecran.
 */
export function Fireflies({
  className,
  count = 46,
  interactive = true,
  colors = GOLD,
}: {
  className?: string;
  count?: number;
  interactive?: boolean;
  colors?: string[];
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 640px)").matches;
    const total = Math.round(small ? count * 0.6 : count);

    /* O sprite de lumină pentru fiecare culoare. */
    const sprites = colors.map((color) => {
      const s = document.createElement("canvas");
      s.width = s.height = 64;
      const c = s.getContext("2d")!;
      const grad = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.12, color);
      grad.addColorStop(0.4, color + "55");
      grad.addColorStop(1, color + "00");
      c.fillStyle = grad;
      c.fillRect(0, 0, 64, 64);
      return s;
    });

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flies: Fly[] = Array.from({ length: total }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4,
      size: 10 + Math.random() * 22,
      hue: Math.floor(Math.random() * sprites.length),
    }));

    const pointer = { x: -9999, y: -9999, active: false };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= width && pointer.y <= height;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      for (const f of flies) {
        const blink = 0.35 + 0.65 * Math.max(0, Math.sin(t * 0.0012 * f.speed + f.phase)) ** 2;
        const s = f.size * (0.7 + blink * 0.4);
        ctx.globalAlpha = blink;
        ctx.drawImage(sprites[f.hue], f.x - s / 2, f.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const step = (t: number) => {
      for (const f of flies) {
        f.vx += Math.cos(t * 0.0004 * f.speed + f.phase) * 0.006;
        f.vy += Math.sin(t * 0.0005 * f.speed + f.phase * 1.3) * 0.006 - 0.0015;
        if (pointer.active && interactive) {
          const dx = pointer.x - f.x;
          const dy = pointer.y - f.y;
          const d = Math.hypot(dx, dy);
          if (d < 220 && d > 1) {
            /* Vin spre deget, dar fără să se lipească: orbitează. */
            const pull = (1 - d / 220) * 0.05;
            f.vx += (dx / d) * pull - (dy / d) * pull * 0.8;
            f.vy += (dy / d) * pull + (dx / d) * pull * 0.8;
          }
        }
        f.vx *= 0.975;
        f.vy *= 0.975;
        f.x += f.vx;
        f.y += f.vy;
        if (f.x < -30) f.x = width + 30;
        if (f.x > width + 30) f.x = -30;
        if (f.y < -30) f.y = height + 30;
        if (f.y > height + 30) f.y = -30;
      }
    };

    if (reduced) {
      draw(1000);
      return;
    }

    let frame = 0;
    let running = false;
    const loop = (t: number) => {
      step(t);
      draw(t);
      frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      observer.disconnect();
      ro.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [count, interactive, colors]);

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
