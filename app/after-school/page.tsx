import { ArrowRight, BookOpenCheck, Bus, Soup } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AiImage } from "@/components/ai-image";
import { Curaj, Dino, Ofelia, Rara, Robo } from "@/components/characters/friends";
import { Faq } from "@/components/faq";
import { MagicText } from "@/components/magic-text";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { Tape } from "@/components/tape";
import { VisitCta } from "@/components/visit-cta";
import { AFTER_SCHOOL_DAY, CLUBS, FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "After-School 6–11 ani",
  description:
    "After-School Licurici: preluare de la școală, prânz cald, teme verificate de profesori și cluburi de robotică, engleză, artă și mișcare pentru copiii de 6–11 ani.",
};

const CLUB_ART = [Robo, Ofelia, Rara, Dino];
const CLUB_COLORS = ["var(--cer)", "var(--aur)", "var(--roz)", "var(--menta)"];

const PILLARS = [
  { icon: Bus, title: "Drumul, rezolvat", text: "Îi luăm noi de la școală, pe jos sau cu microbuzul, însoțiți de un adult din echipă." },
  { icon: Soup, title: "Burtica plină", text: "Prânz cald gătit în casă și o gustare de după-amiază. Nimeni nu face teme flămând." },
  { icon: BookOpenCheck, title: "Teme, fără lacrimi", text: "Profesori de primar verifică, explică și îi învață să lucreze singuri, nu doar să termine." },
];

export default function AfterSchoolPage() {
  return (
    <PageShell>
      <PageIntro
        label="After-School · 6–11 ani"
        title="După școală,"
        accent="aventura continuă."
        text="Un loc al lor între școală și casă: prânz cald, teme făcute cu cap, cluburi alese de ei și prieteni. Tu îi iei acasă cu ghiozdanul gata și zâmbetul la locul lui."
        art={
          <div className="flex items-end justify-center">
            <Robo className="float w-[46%]" />
            <Ofelia className="float -ml-4 w-[46%]" />
          </div>
        }
      >
        <Link href="/inscrieri" className="btn btn-aur">
          Rezervă un loc
          <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
        </Link>
        <a href="#cluburi" className="btn btn-sticla">
          Vezi cluburile
        </a>
      </PageIntro>

      {/* Trei promisiuni */}
      <section aria-label="Ce primește copilul" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <ul className="grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <li key={p.title} data-drop className="card p-7">
              <span
                className="grid size-14 place-items-center rounded-2xl text-white"
                style={{ background: CLUB_COLORS[i], boxShadow: `0 12px 28px -10px ${CLUB_COLORS[i]}` }}
              >
                <p.icon aria-hidden="true" className="size-7" strokeWidth={2.4} />
              </span>
              <h2 className="type-h3 mt-5 text-noapte">{p.title}</h2>
              <p className="mt-2 text-cerneala/75">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Ziua de după școală */}
      <section aria-labelledby="as-zi-titlu" className="paper-dots py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p data-reveal className="type-label text-violet">
              O după-amiază la noi
            </p>
            <MagicText as="h2" text="Din bancă, direct în poveste." className="type-h2 mt-3 text-noapte" />
            <div data-drop className="mt-8">
              <AiImage id="program-after-school">
                <div className="flex h-full items-end justify-center gap-4">
                  <Robo className="float h-[72%] w-auto" />
                  <Curaj className="float h-[72%] w-auto" />
                </div>
              </AiImage>
            </div>
          </div>
          <ol className="space-y-4">
            {AFTER_SCHOOL_DAY.map((s, i) => (
              <li key={s.title} data-reveal className="card flex gap-5 p-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-noapte font-display text-2xl font-extrabold text-aur">
                  {i + 1}
                </span>
                <span>
                  <span className="type-label block text-violet">{s.time}</span>
                  <span className="type-h3 mt-1 block text-noapte">{s.title}</span>
                  <span className="mt-1 block text-cerneala/75">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Tape tone="noapte" tilt={-1.5} words={["Robotică", "Engleză", "Teatru", "Pictură", "Dans", "Șah", "Experimente"]} />

      {/* Cluburi */}
      <section id="cluburi" aria-labelledby="cluburi-titlu" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="type-label text-roz">
            Cluburile Licurici
          </p>
          <MagicText as="h2" text="Fiecare își găsește superputerea." className="type-h2 mt-3 text-noapte" />
          <p data-reveal className="type-lead mt-4 text-cerneala/75">
            După teme, copiii aleg. Unii construiesc roboți, alții pun în scenă o piesă. Toți pleacă acasă cu ceva nou de povestit.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CLUBS.map((c, i) => {
            const Art = CLUB_ART[i];
            return (
              <li key={c.title} data-drop className="card flex flex-col overflow-hidden p-3">
                <AiImage id={c.image} rounded="rounded-[1.5rem]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw">
                  <Art className="float h-full w-auto" />
                </AiImage>
                <div className="p-4">
                  <span className="block h-1.5 w-10 rounded-full" style={{ background: CLUB_COLORS[i] }} />
                  <h3 className="type-h3 mt-3 text-noapte">{c.title}</h3>
                  <p className="mt-2 text-cerneala/75">{c.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Faq items={[FAQ[4], FAQ[5], FAQ[6], FAQ[3]]} />
      <VisitCta />
    </PageShell>
  );
}
