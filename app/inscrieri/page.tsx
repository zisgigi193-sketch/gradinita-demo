import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Curaj, Stela } from "@/components/characters/friends";
import { Licu } from "@/components/characters/licu";
import { EnrollForm } from "@/components/enroll-form";
import { Faq } from "@/components/faq";
import { MagicText } from "@/components/magic-text";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { FAQ } from "@/lib/content";
import { mailHref, site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Înscrieri și vizite",
  description: "Programează o vizită la Grădinița & After-School Licurici. Îți arătăm totul și răspundem la toate întrebările.",
};

const STEPS = [
  { title: "Ne scrii", text: "Completezi formularul sau ne suni. Îți răspundem în aceeași zi lucrătoare.", color: "var(--aur)" },
  { title: "Vii în vizită", text: "Vedeți împreună sălile, curtea și bucătăria. Cel mic se joacă, tu întrebi tot.", color: "var(--roz)" },
  { title: "Adaptarea", text: "Primele zile le petrecem împreună, în ritmul copilului, fără grabă.", color: "var(--menta)" },
  { title: "Prima aventură", text: "Copilul tău devine oficial un licurici. Sărbătorim cu o insignă și o poveste!", color: "var(--violet)" },
];

export default function InscrieriPage() {
  return (
    <PageShell>
      <PageIntro
        label="Înscrieri"
        title="Hai să ne"
        accent="cunoaștem!"
        text="Cel mai bun mod de a ne alege e să ne vezi. Programează o vizită și vino cu cel mic: îi pregătim un mic tur prin tărâmul Licurici."
        art={
          <div className="flex items-end justify-center">
            <Curaj className="float w-[42%]" />
            <Licu className="float relative z-10 -mx-4 w-[40%]" uid="ins-licu" />
            <Stela className="float w-[42%]" />
          </div>
        }
      />

      {/* Pașii */}
      <section aria-labelledby="pasi-titlu" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-3xl">
          <p data-reveal className="type-label text-violet">
            Cum se face înscrierea
          </p>
          <MagicText as="h2" text="Patru pași mici, o aventură mare." className="type-h2 mt-3 text-noapte" />
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} data-drop className="card relative p-7 pt-12">
              <span
                className="absolute -top-7 left-7 grid size-14 place-items-center rounded-full font-display text-3xl font-extrabold text-white shadow-lg"
                style={{ background: s.color, boxShadow: `0 10px 30px -8px ${s.color}` }}
              >
                {i + 1}
              </span>
              <h3 className="type-h3 text-noapte">{s.title}</h3>
              <p className="mt-2 text-cerneala/75">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Formularul și datele de contact */}
      <section aria-label="Programare și contact" className="paper-dots py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-8 lg:grid-cols-[1.4fr_1fr]">
          <div data-reveal>
            <EnrollForm />
          </div>
          <aside className="space-y-5">
            <div data-reveal className="card sky-night relative overflow-hidden p-7 text-white">
              <h2 className="type-h3">Ne găsești aici</h2>
              <ul className="mt-5 space-y-4 font-bold">
                <li className="flex gap-3">
                  <MapPin aria-hidden="true" className="size-6 shrink-0 text-roz" />
                  <span>
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.county}
                  </span>
                </li>
                <li>
                  <a href={telHref} className="flex gap-3 hover:text-aur">
                    <Phone aria-hidden="true" className="size-6 shrink-0 text-menta" />
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={mailHref} className="flex gap-3 break-all hover:text-aur">
                    <Mail aria-hidden="true" className="size-6 shrink-0 text-cer" />
                    {site.email}
                  </a>
                </li>
              </ul>
              <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-aur mt-6">
                Deschide harta
              </a>
              <Licu className="float absolute -right-4 -bottom-6 w-28 opacity-90" uid="contact-licu" />
            </div>
            <div data-reveal className="card p-7">
              <h2 className="type-h3 flex items-center gap-2 text-noapte">
                <Clock aria-hidden="true" className="size-6 text-violet" />
                Program
              </h2>
              <ul className="mt-4 space-y-3">
                {site.hours.map((h) => (
                  <li key={h.days} className="flex flex-wrap justify-between gap-x-4 border-b border-linie pb-3 last:border-0 last:pb-0">
                    <span className="text-cerneala/70">{h.days}</span>
                    <span className="font-extrabold">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Faq items={[FAQ[5], FAQ[1], FAQ[6], FAQ[0]]} />
    </PageShell>
  );
}
