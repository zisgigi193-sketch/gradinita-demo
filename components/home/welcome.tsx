import { AiImage } from "@/components/ai-image";
import { Licu } from "@/components/characters/licu";
import { TreeHouse } from "@/components/home/tree-house";
import { Icon } from "@/components/icons";
import { MagicText } from "@/components/magic-text";
import { Sparkle } from "@/components/stars";
import { PROMISES } from "@/lib/content";

/** „Bun venit în tărâm”: casa din copac, Licu care se prezintă și cele trei promisiuni. */
export function Welcome() {
  return (
    <section id="taram" aria-labelledby="taram-titlu" className="paper-dots relative scroll-mt-24 pt-14 pb-20 md:pt-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative">
          <div data-drop>
            <AiImage id="hero-casa-copac" className="w-full shadow-[0_40px_80px_-40px_rgb(43_35_80/0.7)]">
              <TreeHouse className="h-full w-auto" />
            </AiImage>
          </div>
          {/* Licu și balonul lui de vorbă */}
          <div data-pop="-4" className="relative z-10 -mt-12 flex items-end justify-end gap-1 pr-2 md:-mt-16 md:pr-6">
            <p className="card mb-14 max-w-[14rem] rounded-br-md px-4 py-3 text-sm leading-snug font-bold md:max-w-[16rem] md:text-base">
              <span className="type-hand block text-2xl text-violet">Salut, eu sunt Licu!</span>
              Aprind lumina în fiecare zi, ca niciun copil să nu se simtă singur.
            </p>
            <Licu className="float w-24 shrink-0 md:w-32" uid="welcome-licu" />
          </div>
        </div>

        <div className="pt-10 lg:pt-0">
          <p data-reveal className="type-label text-violet">
            Bun venit în tărâmul Licurici
          </p>
          <MagicText as="h2" text="Un loc unde copilăria strălucește." className="type-h2 mt-3 text-noapte" />
          <p data-reveal className="type-lead mt-5 text-cerneala/80">
            Știm cât de greu e să-ți lași copilul în grija altcuiva. De aceea am construit un loc în care te-ai simți și tu copil: cald, sigur și
            plin de lucruri de descoperit. Aici se învață jucând, se crește în ritmul fiecăruia și fiecare zi are o poveste.
          </p>

          <ul className="mt-9 grid gap-4">
            {PROMISES.map((p, i) => (
              <li key={p.title} data-reveal className="card flex items-start gap-4 p-5">
                <span
                  className="relative grid size-14 shrink-0 place-items-center rounded-2xl text-white"
                  style={{ background: p.color, boxShadow: `0 12px 28px -10px ${p.color}` }}
                >
                  <Icon name={p.icon} className="size-7" />
                  <Sparkle className="twinkle absolute -top-1.5 -right-1.5 size-4 text-aur" style={{ ["--delay" as string]: `${-i}s` }} />
                </span>
                <span>
                  <span className="type-h3 block text-noapte">{p.title}</span>
                  <span className="mt-1 block text-cerneala/75">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
