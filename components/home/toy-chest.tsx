"use client";

import gsap from "gsap";
import { useRef, useState } from "react";
import { MagicText } from "@/components/magic-text";
import { Sparkle } from "@/components/stars";
import { cn } from "@/lib/utils";

type Toy = { id: string; name: string; lesson: string; x: number; y: number; rot: number; art: React.ReactNode };

/* Poziții finale în procente din scenă (x stânga→dreapta, y sus→jos). */
const TOYS: Toy[] = [
  { id: "racheta", name: "Racheta", lesson: "curajul de a explora", x: 12, y: 18, rot: -18, art: <Rocket /> },
  { id: "ursulet", name: "Ursulețul", lesson: "grija față de ceilalți", x: 30, y: 4, rot: 8, art: <Teddy /> },
  { id: "coronita", name: "Coronița", lesson: "încrederea în sine", x: 52, y: 0, rot: -6, art: <Crown /> },
  { id: "cuburi", name: "Cuburile", lesson: "logica și răbdarea", x: 72, y: 6, rot: 10, art: <Blocks /> },
  { id: "minge", name: "Mingea", lesson: "mișcarea și jocul în echipă", x: 88, y: 22, rot: 0, art: <Ball /> },
  { id: "carte", name: "Cartea", lesson: "cuvintele și poveștile", x: 20, y: 44, rot: -10, art: <Book /> },
  { id: "pensula", name: "Pensula", lesson: "imaginația", x: 80, y: 46, rot: 14, art: <Brush /> },
];

/**
 * Cufărul cu minuni: îl atingi, capacul sare, jucăriile zboară afară în arc și
 * fiecare îți spune ce învață copilul cu ea. Încă o atingere le strânge la loc.
 */
export function ToyChest() {
  const stage = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const toggle = () => {
    const root = stage.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lid = root.querySelector("[data-lid]");
    const toys = gsap.utils.toArray<HTMLElement>("[data-toy]", root);
    const next = !open;
    setOpen(next);
    setActive(null);
    gsap.killTweensOf([lid, ...toys]);

    if (next) {
      gsap.to(lid, { rotate: -30, x: -6, y: 4, transformOrigin: "0% 100%", duration: reduced ? 0 : 0.7, ease: "elastic.out(1, 0.5)" });
      toys.forEach((toy, i) => {
        const t = TOYS[i];
        const box = root.getBoundingClientRect();
        const tx = ((t.x - 50) / 100) * box.width;
        const ty = -((70 - t.y) / 100) * box.height;
        if (reduced) {
          gsap.set(toy, { x: tx, y: ty, rotate: t.rot, scale: 1, autoAlpha: 1 });
          return;
        }
        /* Arc: urcă peste țintă, apoi cade în locul ei. */
        gsap
          .timeline({ delay: 0.15 + i * 0.07 })
          .set(toy, { autoAlpha: 1 })
          .fromTo(toy, { x: 0, y: 0, scale: 0.2, rotate: 0 }, { x: tx * 0.7, y: ty - 90, scale: 1.1, rotate: t.rot * 3, duration: 0.45, ease: "power2.out" })
          .to(toy, { x: tx, y: ty, scale: 1, rotate: t.rot, duration: 0.7, ease: "bounce.out" })
          .to(toy, { y: ty - 10, duration: 1.6 + i * 0.1, ease: "sine.inOut", yoyo: true, repeat: -1 });
      });
    } else {
      gsap.to(lid, { rotate: 0, x: 0, y: 0, transformOrigin: "0% 100%", duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.45, ease: "bounce.out" });
      toys.forEach((toy, i) => {
        gsap.to(toy, { x: 0, y: 0, scale: 0.2, rotate: 0, autoAlpha: 0, duration: reduced ? 0 : 0.5, delay: reduced ? 0 : i * 0.04, ease: "back.in(1.6)" });
      });
    }
  };

  const current = TOYS.find((t) => t.id === active);

  return (
    <section aria-labelledby="cufar-titlu" className="relative overflow-hidden bg-gradient-to-b from-crem via-[#fff0f6] to-crem py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p data-reveal className="type-label text-roz">
          Cufărul cu minuni
        </p>
        <MagicText as="h2" text="Jucăriile sunt uneltele copilăriei." className="type-h2 mt-3 text-noapte" />
        <p data-reveal className="type-lead mt-5 text-cerneala/75">
          Cu o rachetă înveți curajul, cu un ursuleț înveți grija, cu cuburile înveți răbdarea. Deschide cufărul și vezi singur!
        </p>
      </div>

      <div ref={stage} className="relative mx-auto mt-10 h-[26rem] max-w-4xl md:h-[32rem]">
        {/* Jucăriile, toate pornesc din cufăr */}
        {TOYS.map((toy) => (
          <button
            key={toy.id}
            type="button"
            data-toy
            data-no-dust
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            onClick={() => setActive(toy.id)}
            onMouseEnter={() => setActive(toy.id)}
            onFocus={() => setActive(toy.id)}
            className="focus-ring invisible absolute bottom-[18%] left-1/2 -ml-10 size-20 rounded-3xl opacity-0 md:-ml-12 md:size-24"
            aria-label={`${toy.name}: ${toy.lesson}`}
          >
            <span className={cn("block size-full transition-transform duration-300", active === toy.id && "scale-125")}>{toy.art}</span>
          </button>
        ))}

        {/* Cufărul */}
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className="focus-ring group absolute bottom-0 left-1/2 w-56 -translate-x-1/2 rounded-3xl md:w-72"
          aria-label={open ? "Închide cufărul cu jucării" : "Deschide cufărul cu jucării"}
        >
          <Chest open={open} />
          {!open ? (
            <span className="type-hand pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 animate-bounce rounded-full bg-noapte px-4 py-1.5 text-2xl whitespace-nowrap text-aur shadow-lg">
              Atinge-mă!
            </span>
          ) : null}
        </button>
      </div>

      <p aria-live="polite" className="mx-auto mt-6 min-h-16 max-w-md px-5 text-center">
        {current ? (
          <span className="card inline-flex items-center gap-2 px-5 py-3 font-bold">
            <Sparkle className="size-5 text-aur" />
            <span>
              <span className="text-violet">{current.name}</span> ne învață {current.lesson}.
            </span>
          </span>
        ) : open ? (
          <span className="type-hand text-2xl text-cerneala/60">Atinge o jucărie ca să afli ce ne învață.</span>
        ) : null}
      </p>
    </section>
  );
}

function Chest({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 240 190" className="w-full overflow-visible drop-shadow-[0_24px_30px_rgb(43_35_80/0.35)]" aria-hidden="true">
      <defs>
        <radialGradient id="chest-glow" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffc94a" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Lumina care iese din cufăr */}
      <ellipse cx="120" cy="70" rx="130" ry="80" fill="url(#chest-glow)" opacity={open ? 0.9 : 0} style={{ transition: "opacity 500ms" }} />
      {/* Cutia */}
      <rect x="20" y="80" width="200" height="104" rx="22" fill="#ff8fc1" />
      <rect x="20" y="118" width="200" height="14" fill="#e0609a" />
      <rect x="40" y="80" width="18" height="104" fill="#ffc94a" />
      <rect x="182" y="80" width="18" height="104" fill="#ffc94a" />
      <circle cx="120" cy="125" r="18" fill="#ffc94a" stroke="#e8a92a" strokeWidth="3" />
      <path d="M120 116 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#fff" />
      {[60, 100, 140, 180].map((x, i) => (
        <circle key={x} cx={x} cy={160} r="5" fill="#fff" opacity="0.6" className="twinkle" style={{ ["--delay" as string]: `${-i * 0.5}s` }} />
      ))}
      {/* Capacul */}
      <g data-lid>
        <path d="M14 86 Q14 30 120 30 Q226 30 226 86 Z" fill="#ff6fae" />
        <path d="M14 86 Q14 30 120 30 Q226 30 226 86" stroke="#e0609a" strokeWidth="6" fill="none" />
        <rect x="40" y="40" width="18" height="46" fill="#ffc94a" />
        <rect x="182" y="40" width="18" height="46" fill="#ffc94a" />
        <rect x="10" y="80" width="220" height="12" rx="6" fill="#e0609a" />
      </g>
    </svg>
  );
}

/* ---------- Jucăriile, desenate simplu ---------- */

function Rocket() {
  return (
    <svg viewBox="0 0 80 80" className="size-full drop-shadow-lg">
      <path d="M40 6 Q58 22 56 52 L24 52 Q22 22 40 6Z" fill="#f3f0ff" stroke="#6c4cf1" strokeWidth="3" />
      <circle cx="40" cy="30" r="8" fill="#7cc7ff" stroke="#6c4cf1" strokeWidth="3" />
      <path d="M24 40 L12 56 L26 54Z M56 40 L68 56 L54 54Z" fill="#ff6fae" />
      <path d="M30 52 Q40 76 50 52Z" fill="#ffc94a" />
      <path d="M35 52 Q40 66 45 52Z" fill="#fff3b0" />
    </svg>
  );
}
function Teddy() {
  return (
    <svg viewBox="0 0 80 80" className="size-full drop-shadow-lg">
      <circle cx="22" cy="18" r="9" fill="#c98a4b" />
      <circle cx="58" cy="18" r="9" fill="#c98a4b" />
      <ellipse cx="40" cy="58" rx="22" ry="18" fill="#c98a4b" />
      <circle cx="40" cy="32" r="20" fill="#d4965a" />
      <ellipse cx="40" cy="40" rx="9" ry="7" fill="#f2cd9b" />
      <circle cx="40" cy="37" r="3" fill="#3a2414" />
      <circle cx="32" cy="29" r="2.6" fill="#1a1446" />
      <circle cx="48" cy="29" r="2.6" fill="#1a1446" />
      <path d="M33 56 L40 64 L47 56 Q40 50 33 56Z" fill="#ff6fae" />
    </svg>
  );
}
function Crown() {
  return (
    <svg viewBox="0 0 80 80" className="size-full drop-shadow-lg">
      <path d="M10 60 L14 22 L28 40 L40 14 L52 40 L66 22 L70 60 Z" fill="#ffd24a" stroke="#e8a92a" strokeWidth="3" strokeLinejoin="round" />
      <rect x="10" y="58" width="60" height="10" rx="4" fill="#ffc94a" stroke="#e8a92a" strokeWidth="3" />
      <circle cx="40" cy="46" r="6" fill="#ff6fae" />
      <circle cx="24" cy="50" r="4" fill="#7cc7ff" />
      <circle cx="56" cy="50" r="4" fill="#3fcf9f" />
    </svg>
  );
}
function Blocks() {
  return (
    <svg viewBox="0 0 80 80" className="size-full drop-shadow-lg">
      <rect x="8" y="42" width="30" height="30" rx="6" fill="#7cc7ff" />
      <rect x="42" y="42" width="30" height="30" rx="6" fill="#3fcf9f" />
      <rect x="25" y="10" width="30" height="30" rx="6" fill="#ff6fae" />
      <text x="23" y="64" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff" fontFamily="system-ui">A</text>
      <text x="57" y="64" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff" fontFamily="system-ui">2</text>
      <text x="40" y="32" textAnchor="middle" fontSize="18" fontWeight="900" fill="#fff" fontFamily="system-ui">★</text>
    </svg>
  );
}
function Ball() {
  return (
    <svg viewBox="0 0 80 80" className="size-full drop-shadow-lg">
      <circle cx="40" cy="40" r="30" fill="#ffc94a" />
      <path d="M10 40 Q40 22 70 40" stroke="#ff6fae" strokeWidth="9" fill="none" />
      <path d="M14 54 Q40 40 66 54" stroke="#6c4cf1" strokeWidth="7" fill="none" />
      <circle cx="30" cy="26" r="5" fill="#fff" opacity="0.7" />
    </svg>
  );
}
function Book() {
  return (
    <svg viewBox="0 0 80 80" className="size-full drop-shadow-lg">
      <path d="M8 18 Q24 12 40 20 L40 66 Q24 58 8 64 Z" fill="#fff" stroke="#6c4cf1" strokeWidth="3" />
      <path d="M72 18 Q56 12 40 20 L40 66 Q56 58 72 64 Z" fill="#fffaf0" stroke="#6c4cf1" strokeWidth="3" />
      <path d="M16 30 Q26 27 34 31 M16 40 Q26 37 34 41 M46 31 Q54 27 64 30 M46 41 Q54 37 64 40" stroke="#b9a8ff" strokeWidth="2.5" fill="none" />
    </svg>
  );
}
function Brush() {
  return (
    <svg viewBox="0 0 80 80" className="size-full drop-shadow-lg">
      <path d="M8 66 Q30 40 56 54 Q40 74 8 66Z" fill="#7cc7ff" opacity="0.6" />
      <rect x="44" y="6" width="10" height="46" rx="5" fill="#c79a5b" transform="rotate(30 49 29)" />
      <rect x="28" y="44" width="14" height="10" rx="2" fill="#b9a8ff" transform="rotate(30 35 49)" />
      <path d="M24 52 Q14 64 18 72 Q30 66 32 56Z" fill="#ff6fae" />
    </svg>
  );
}
