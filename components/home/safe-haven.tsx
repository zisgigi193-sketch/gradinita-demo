import { ChefHat, DoorClosed, HeartPulse, MessageCircleHeart, Sparkles, Users } from "lucide-react";
import { AiImage } from "@/components/ai-image";
import { Curaj } from "@/components/characters/friends";
import { CloudEdge } from "@/components/cloud-edge";
import { Fireflies } from "@/components/fireflies";
import { MagicText } from "@/components/magic-text";
import { Stars } from "@/components/stars";
import { SAFETY, STATS } from "@/lib/content";

const ICONS = [DoorClosed, Users, HeartPulse, ChefHat, Sparkles, MessageCircleHeart];
const COLORS = ["var(--menta)", "var(--cer)", "var(--roz)", "var(--aur)", "var(--lavanda)", "var(--piersica)"];

/** „Un loc sigur”: cerul de noapte, Căpitanul Curaj de pază și ce facem concret. */
export function SafeHaven() {
  return (
    <section aria-labelledby="sigur-titlu" className="relative mt-10">
      <CloudEdge color="var(--noapte)" className="-mb-px" />
      <div className="sky-night relative overflow-hidden pt-10 pb-24 text-white">
        <Stars count={60} seed={33} />
        <Fireflies count={26} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p data-reveal className="type-label text-menta">
              Un loc sigur
            </p>
            <MagicText as="h2" text="Păzit ca un castel. Cald ca o casă." className="type-h2 mt-3" />
            <p data-reveal className="type-lead mt-5 text-white/80">
              Pentru ca un copil să îndrăznească să descopere lumea, are nevoie mai întâi să se simtă în siguranță. Asta e prima noastră
              promisiune, înaintea oricărei alte activități.
            </p>
            <div data-drop className="mt-10">
              <AiImage id="loc-sigur" className="shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]">
                <Curaj className="float h-full w-auto" />
              </AiImage>
            </div>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {SAFETY.map((s, i) => {
              const Ico = ICONS[i];
              return (
                <li key={s.title} data-reveal className="rounded-[1.75rem] border border-white/15 bg-white/[0.07] p-6 backdrop-blur-md">
                  <span className="grid size-12 place-items-center rounded-2xl" style={{ background: COLORS[i], boxShadow: `0 0 30px -4px ${COLORS[i]}` }}>
                    <Ico aria-hidden="true" className="size-6 text-noapte" strokeWidth={2.4} />
                  </span>
                  <h3 className="type-h3 mt-4">{s.title}</h3>
                  <p className="mt-2 text-white/75">{s.text}</p>
                </li>
              );
            })}
          </ul>
        </div>

        <dl className="relative mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-6 px-5 md:grid-cols-4 md:px-8">
          {STATS.map((s) => (
            <div key={s.label} data-reveal className="text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="text-magic font-display text-6xl font-extrabold md:text-7xl" style={{ fontVariationSettings: '"SOFT" 100' }}>
                  <span data-count={s.value}>{s.value}</span>
                  {s.suffix}
                </span>
                <span className="mt-2 block font-bold text-white/70">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <CloudEdge flip color="var(--noapte)" className="-mt-px" />
    </section>
  );
}
