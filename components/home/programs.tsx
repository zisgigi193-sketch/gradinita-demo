import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { AiImage } from "@/components/ai-image";
import { Dino, Ofelia, Robo, Stela } from "@/components/characters/friends";
import { Licu } from "@/components/characters/licu";
import { MagicText } from "@/components/magic-text";

const PROGRAMS = [
  {
    href: "/gradinita",
    label: "2 – 6 ani",
    title: "Grădiniță",
    text: "O zi întreagă de joacă cu rost: ateliere, povești, curte, somn liniștit și mâncare gătită în casă.",
    points: ["Program normal sau prelungit", "Adaptare blândă, alături de părinte", "Pregătire pentru școală prin joc"],
    image: "program-gradinita",
    accent: "var(--aur)",
    btn: "btn-aur",
    art: (
      <div className="flex h-full items-end justify-center gap-2">
        <Stela className="float h-[70%] w-auto" />
        <Licu className="float h-[80%] w-auto" uid="prog-licu" />
        <Dino className="float h-[70%] w-auto" />
      </div>
    ),
  },
  {
    href: "/after-school",
    label: "6 – 11 ani",
    title: "After-School",
    text: "Îi luăm de la școală, mănâncă cald, fac temele cu un profesor și apoi aleg un club: robotică, engleză, artă sau mișcare.",
    points: ["Preluare de la școală", "Teme verificate de profesori", "Cluburi alese de copii"],
    image: "program-after-school",
    accent: "var(--cer)",
    btn: "btn-violet",
    art: (
      <div className="flex h-full items-end justify-center gap-4">
        <Robo className="float h-[72%] w-auto" />
        <Ofelia className="float h-[72%] w-auto" />
      </div>
    ),
  },
] as const;

/** Cele două „portaluri”: Grădinița și After-School-ul. */
export function Programs() {
  return (
    <section aria-labelledby="programe-titlu" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="max-w-3xl">
          <p data-reveal className="type-label text-violet">
            Două uși, același tărâm
          </p>
          <MagicText as="h2" text="Pentru cei mici și pentru școlari." className="type-h2 mt-3 text-noapte" />
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {PROGRAMS.map((p) => (
            <article key={p.href} data-drop className="card group flex flex-col overflow-hidden p-3">
              <div className="overflow-hidden rounded-[1.6rem]">
                <AiImage id={p.image} rounded="rounded-[1.6rem]" className="transition-transform duration-700 group-hover:scale-[1.03]">
                  {p.art}
                </AiImage>
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-7">
                <span className="w-fit rounded-full px-3 py-1 text-sm font-black text-noapte" style={{ background: p.accent }}>
                  {p.label}
                </span>
                <h3 className="type-h2 mt-3 text-noapte">{p.title}</h3>
                <p className="mt-3 text-lg text-cerneala/75">{p.text}</p>
                <ul className="mt-5 space-y-2 font-bold">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="grid size-6 place-items-center rounded-full bg-menta text-white">
                        <Check aria-hidden="true" className="size-4" strokeWidth={3.5} />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link href={p.href} className={`btn ${p.btn} mt-7 w-fit`}>
                  Descoperă {p.title}
                  <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
