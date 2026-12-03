import { ArrowRight, Backpack, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AiImage } from "@/components/ai-image";
import { Dino, FRIEND_ART, Stela } from "@/components/characters/friends";
import { Licu } from "@/components/characters/licu";
import { Faq } from "@/components/faq";
import { Icon } from "@/components/icons";
import { MagicText } from "@/components/magic-text";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { PlateArt } from "@/components/plate-art";
import { Tape } from "@/components/tape";
import { VisitCta } from "@/components/visit-cta";
import { DAY, FAQ, FRIENDS, GROWTH } from "@/lib/content";

export const metadata: Metadata = {
  title: "Grădiniță 2–6 ani",
  description:
    "Grădinița Licurici: program normal și prelungit pentru copii de 2–6 ani. Ateliere, povești, joacă afară, mâncare gătită în casă și pregătire pentru școală prin joc.",
};

const BAG = [
  "Două schimburi de haine, cu numele copilului",
  "Papuci de interior care se încalță ușor",
  "Păturica sau pernuța preferată pentru somn",
  "Jucăria-prieten, dacă îl ajută să adoarmă",
  "Scutece și șervețele, pentru cei mici",
  "Multă curiozitate (pe asta o avem și noi în plus)",
];

export default function GradinitaPage() {
  return (
    <PageShell>
      <PageIntro
        label="Grădiniță · 2–6 ani"
        title="O zi plină"
        accent="de minuni."
        text="Joacă cu rost, povești, prieteni și o curte în care se aleargă zilnic. Copiii învață fără să-și dea seama că învață, iar tu primești seara un copil fericit și obosit frumos."
        art={
          <div className="flex items-end justify-center">
            <Stela className="float -mr-6 w-[38%]" />
            <Licu className="float relative z-10 w-[42%]" uid="gr-licu" />
            <Dino className="float -ml-6 w-[38%]" />
          </div>
        }
      >
        <Link href="/inscrieri" className="btn btn-aur">
          Programează o vizită
          <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
        </Link>
        <a href="#program" className="btn btn-sticla">
          Vezi programul zilei
        </a>
      </PageIntro>

      {/* Cele șase puteri */}
      <section aria-labelledby="puteri-titlu" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-3xl">
          <p data-reveal className="type-label text-roz">
            Ce crește în copilul tău
          </p>
          <MagicText as="h2" text="Șase puteri, șase prieteni." className="type-h2 mt-3 text-noapte" />
          <p data-reveal className="type-lead mt-4 text-cerneala/75">
            Activitățile urmează curriculumul pentru educație timpurie, dar le spunem prin povești. Fiecare arie de dezvoltare are un prieten care
            o „păzește”.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FRIENDS.map((f) => {
            const Art = FRIEND_ART[f.id];
            return (
              <li key={f.id} data-drop className="card flex items-center gap-4 p-4" style={{ background: `linear-gradient(135deg, white 40%, ${f.soft})` }}>
                <span className="grid size-24 shrink-0 place-items-center rounded-3xl" style={{ background: f.soft }}>
                  <Art className="h-20 w-20" />
                </span>
                <span>
                  <span className="type-label block" style={{ color: f.color }}>
                    {f.area}
                  </span>
                  <span className="type-h3 mt-1 block text-noapte">{f.power}</span>
                  <span className="mt-1 block text-sm text-cerneala/70">{f.skills.join(" · ")}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <Tape tone="roz" />

      {/* Programul zilei */}
      <section id="program" aria-labelledby="program-titlu" className="paper-dots scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p data-reveal className="type-label text-violet">
              Programul zilei
            </p>
            <MagicText as="h2" text="Un ritm care liniștește." className="type-h2 mt-3 text-noapte" />
            <p data-reveal className="type-lead mt-4 text-cerneala/75">
              Copiii se simt în siguranță când știu ce urmează. Programul e același în fiecare zi, iar activitățile din el se schimbă după temă
              și anotimp.
            </p>
            <div data-drop className="mt-8">
              <AiImage id="program-gradinita">
                <div className="flex h-full items-end justify-center gap-3">
                  <Licu className="float h-[80%] w-auto" uid="gr-prog-licu" />
                  <Stela className="float h-[66%] w-auto" />
                </div>
              </AiImage>
            </div>
          </div>
          <ol className="relative space-y-4 border-l-4 border-dashed border-lavanda/70 pl-8">
            {DAY.map((h) => (
              <li key={h.time} data-reveal className="card relative p-5">
                <span
                  className="absolute top-5 -left-[3.15rem] grid size-10 place-items-center rounded-full text-white shadow-md"
                  style={{ background: `linear-gradient(135deg, ${h.sky[0]}, ${h.sky[1]})` }}
                >
                  <Icon name={h.icon} className="size-5" />
                </span>
                <p className="font-display text-2xl font-extrabold text-violet">{h.time}</p>
                <h3 className="type-h3 mt-1 text-noapte">{h.title}</h3>
                <p className="mt-1 text-cerneala/75">{h.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Grupele */}
      <section aria-labelledby="grupe-titlu" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="type-label text-menta">
            Grupele pe vârste
          </p>
          <MagicText as="h2" text="Fiecare vârstă, grădina ei." className="type-h2 mt-3 text-noapte" />
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GROWTH.slice(0, 4).map((g, i) => (
            <li key={g.title} data-drop className="card relative overflow-hidden p-6 pt-8">
              <span className="absolute inset-x-0 top-0 h-2" style={{ background: g.color }} />
              <span className="font-display text-5xl font-extrabold" style={{ color: g.color }}>
                {i + 1}
              </span>
              <p className="type-label mt-3 text-cerneala/60">{g.age}</p>
              <h3 className="type-h3 mt-1 text-noapte">Grupa {g.title}</h3>
              <p className="mt-2 text-cerneala/75">{g.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Masa */}
      <section aria-labelledby="masa-titlu" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-10 md:px-8 lg:grid-cols-2">
        <div data-drop>
          <AiImage id="masa-sanatoasa">
            <PlateArt className="float h-full w-auto" />
          </AiImage>
        </div>
        <div>
          <p data-reveal className="type-label text-piersica">
            Bucătăria noastră
          </p>
          <MagicText as="h2" text="Gustăm de toate, cu poftă." className="type-h2 mt-3 text-noapte" />
          <p data-reveal className="type-lead mt-4 text-cerneala/75">
            Mic dejun, prânz și două gustări, gătite în fiecare zi în bucătăria proprie, cu legume și fructe de sezon. Meniul e afișat săptămânal
            și îl adaptăm pentru alergii și intoleranțe.
          </p>
          <ul className="mt-6 space-y-2 font-bold">
            {["Fără prăjeli și fără zahăr adăugat la cei mici", "Apă și ceaiuri neîndulcite la discreție", "Copiii învață să se servească singuri"].map((t) => (
              <li key={t} data-reveal className="flex items-center gap-2">
                <span className="grid size-6 place-items-center rounded-full bg-menta text-white">
                  <Check aria-hidden="true" className="size-4" strokeWidth={3.5} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ghiozdanul */}
      <section aria-labelledby="ghiozdan-titlu" className="mx-auto max-w-5xl px-5 py-16 md:px-8">
        <div data-drop className="card relative overflow-hidden p-8 md:p-12" style={{ background: "linear-gradient(135deg, #fff, var(--aur-soft))" }}>
          <Backpack aria-hidden="true" className="absolute -right-6 -bottom-6 size-48 text-aur/40" strokeWidth={1.5} />
          <p className="type-label text-violet">Pentru prima zi</p>
          <h2 id="ghiozdan-titlu" className="type-h2 mt-3 text-noapte">
            Ce pui în ghiozdănel
          </h2>
          <ul className="relative mt-6 grid gap-3 sm:grid-cols-2">
            {BAG.map((b, i) => (
              <li key={b} className="flex items-start gap-3 rounded-2xl bg-white/70 p-3 font-bold">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-violet text-sm text-white">{i + 1}</span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq items={FAQ.slice(0, 4)} />
      <VisitCta />
    </PageShell>
  );
}
