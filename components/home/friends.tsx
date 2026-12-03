"use client";

import { RotateCw } from "lucide-react";
import { useState } from "react";
import { AiImage } from "@/components/ai-image";
import { FRIEND_ART } from "@/components/characters/friends";
import { Sparkle } from "@/components/stars";
import type { Friend } from "@/lib/content";

/**
 * Cartonaș de personaj care se întoarce (hover pe desktop, atingere pe
 * telefon). În față: personajul. În spate: ce „putere” crește copilul cu el.
 */
export function FriendCard({ friend, index }: { friend: Friend; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const Art = FRIEND_ART[friend.id];

  return (
    <div data-drop className="flip-card h-full" data-flipped={flipped}>
      <div
        className="flip-inner h-full cursor-pointer"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("[data-no-dust]")) return;
          setFlipped((f) => !f);
        }}
      >
        {/* Fața */}
        <article className="flip-face card flex h-full flex-col overflow-hidden p-3" style={{ background: `linear-gradient(180deg, white, ${friend.soft})` }}>
          <AiImage id={friend.image} rounded="rounded-[1.5rem]" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw">
            <Art className="float h-full w-auto drop-shadow-[0_18px_20px_rgb(43_35_80/0.25)]" />
          </AiImage>
          <div className="flex flex-1 flex-col px-3 pt-4 pb-2">
            <p className="type-label" style={{ color: friend.color }}>
              {friend.who}
            </p>
            <h3 className="type-h3 mt-1 text-noapte">{friend.name}</h3>
            <div className="mt-auto flex items-center justify-between gap-3 pt-4">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-black text-white"
                style={{ background: friend.color }}
              >
                <Sparkle className="size-3.5" />
                {friend.power}
              </span>
              <button
                type="button"
                aria-label={`Întoarce cartonașul lui ${friend.name}`}
                aria-pressed={flipped}
                onClick={(e) => {
                  e.stopPropagation();
                  setFlipped((f) => !f);
                }}
                className="focus-ring grid size-10 place-items-center rounded-full bg-white text-cerneala shadow-md transition-transform hover:rotate-180"
              >
                <RotateCw aria-hidden="true" className="size-5" strokeWidth={2.6} />
              </button>
            </div>
          </div>
        </article>

        {/* Spatele */}
        <article
          className="flip-face flip-back card flex flex-col overflow-hidden p-7 text-white"
          aria-hidden={!flipped}
          style={{ background: `radial-gradient(120% 80% at 20% 0%, ${friend.color}, var(--noapte) 75%)` }}
        >
          <div className="absolute -right-10 -bottom-10 size-48 opacity-25">
            <Art className="h-full w-full" />
          </div>
          <p className="type-label text-aur">{friend.area}</p>
          <h3 className="type-h3 mt-2">{friend.power}</h3>
          <p className="mt-3 text-white/85">{friend.text}</p>
          <p className="type-hand mt-6 text-2xl text-aur">Cu {friend.name}, copilul tău:</p>
          <ul className="mt-2 space-y-2 font-bold">
            {friend.skills.map((s) => (
              <li key={s} className="flex items-center gap-2">
                <Sparkle className="size-4 text-aur" />
                {s}
              </li>
            ))}
          </ul>
          <span className="mt-auto pt-5 text-sm font-bold text-white/50">Atinge din nou ca să întorci cartonașul</span>
          <span className="sr-only">Cartonașul {index + 1}</span>
        </article>
      </div>
    </div>
  );
}
