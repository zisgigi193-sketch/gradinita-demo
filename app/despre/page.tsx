import { Camera } from "lucide-react";
import type { Metadata } from "next";
import { AiImage } from "@/components/ai-image";
import { Curaj, FRIEND_ART, Ofelia } from "@/components/characters/friends";
import { Licu } from "@/components/characters/licu";
import { SafeHaven } from "@/components/home/safe-haven";
import { TreeHouse } from "@/components/home/tree-house";
import { MagicText } from "@/components/magic-text";
import { PageIntro } from "@/components/page-intro";
import { PageShell } from "@/components/page-shell";
import { Sparkle } from "@/components/stars";
import { VisitCta } from "@/components/visit-cta";
import type { FriendId } from "@/lib/content";
import { TEAM_VALUES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Despre noi",
  description: "Povestea Grădiniței Licurici, valorile după care creștem copiii și echipa care îi îngrijește în fiecare zi.",
};

/* Rolurile din echipă. Fotografiile reale (adulți) se pun în locul desenelor. */
const TEAM: { role: string; text: string; friend: FriendId; color: string }[] = [
  { role: "Directoarea", text: "Ține totul în armonie și are mereu timp pentru o discuție cu părinții.", friend: "stela", color: "var(--violet)" },
  { role: "Educatoarele", text: "Specializate în educație timpurie, cu inima mare și răbdare cât cuprinde.", friend: "ofelia", color: "var(--aur)" },
  { role: "Profesorii After-School", text: "Profesori de învățământ primar care transformă temele în provocări.", friend: "robo", color: "var(--cer)" },
  { role: "Psihologul", text: "Ne ajută să înțelegem emoțiile copiilor și îi sprijină pe cei care au nevoie.", friend: "curaj", color: "var(--roz)" },
  { role: "Bucătăria", text: "Gătește zilnic, cu ingrediente proaspete și multă grijă la alergii.", friend: "dino", color: "var(--menta)" },
  { role: "Instructorii de cluburi", text: "Robotică, artă, dans și engleză, predate de oameni pasionați.", friend: "rara", color: "var(--piersica)" },
];

export default function DesprePage() {
  return (
    <PageShell>
      <PageIntro
        label="Despre noi"
        title="Povestea unui"
        accent="licurici."
        text="Un licurici e mic, dar luminează drumul celor din jur. Așa ne dorim să fim pentru copiii noștri: o lumină caldă care îi ajută să-și găsească singuri drumul."
        art={<Licu className="float mx-auto w-[70%]" uid="despre-licu" />}
      />

      {/* Povestea */}
      <section aria-labelledby="poveste-titlu" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
        <div data-drop>
          <AiImage id="povestea-felinar">
            <TreeHouse className="h-full w-auto" />
          </AiImage>
        </div>
        <div>
          <p data-reveal className="type-label text-violet">
            Cum a început
          </p>
          <MagicText as="h2" text="Am construit locul pe care ni l-am fi dorit pentru copiii noștri." className="type-h2 mt-3 text-noapte" />
          <div data-reveal className="type-body mt-5 space-y-4 text-lg text-cerneala/80">
            <p>
              Totul a pornit de la o întrebare simplă: unde ne-am lăsa copiii cu inima liniștită? Ne-am dorit un loc în care să fie îngrijiți ca
              acasă, dar în care să descopere în fiecare zi ceva nou.
            </p>
            <p>
              Așa a apărut Licurici: o casă cu ferestre mari, o curte cu iarbă, o bucătărie care miroase a supă bună și oameni care se apleacă
              la înălțimea copiilor ca să-i asculte.
            </p>
            <p className="type-hand text-3xl text-violet">„Fiecare copil are lumina lui. Noi doar o ajutăm să strălucească.”</p>
          </div>
        </div>
      </section>

      {/* Valori */}
      <section aria-labelledby="valori-titlu" className="paper-dots py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p data-reveal className="type-label text-roz">
              Ce credem
            </p>
            <MagicText as="h2" text="Patru stele după care ne ghidăm." className="type-h2 mt-3 text-noapte" />
          </div>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_VALUES.map((v, i) => (
              <li key={v.title} data-drop className="card relative p-7 pt-10">
                <span
                  className="absolute -top-6 left-7 grid size-12 place-items-center rounded-2xl text-white shadow-lg"
                  style={{ background: ["var(--violet)", "var(--roz)", "var(--menta)", "var(--aur)"][i] }}
                >
                  <Sparkle className="size-6" />
                </span>
                <h3 className="type-h3 text-noapte">{v.title}</h3>
                <p className="mt-2 text-cerneala/75">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Echipa */}
      <section aria-labelledby="echipa-titlu" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid items-end gap-6 md:grid-cols-[1.3fr_1fr]">
          <div>
            <p data-reveal className="type-label text-menta">
              Echipa
            </p>
            <MagicText as="h2" text="Oamenii din spatele magiei." className="type-h2 mt-3 text-noapte" />
          </div>
          <p data-reveal className="text-cerneala/70">
            Aici vor apărea fotografiile reale ale echipei (doar adulți). Până atunci, fiecare rol e reprezentat de prietenul care i se potrivește.
          </p>
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => {
            const Art = FRIEND_ART[m.friend];
            return (
              <li key={m.role} data-drop className="card flex items-center gap-5 p-5">
                <span className="relative grid size-24 shrink-0 place-items-center rounded-full" style={{ background: `color-mix(in srgb, ${m.color} 25%, white)` }}>
                  <Art className="size-20" />
                  <span className="absolute -right-1 -bottom-1 grid size-8 place-items-center rounded-full bg-white text-cerneala/60 shadow" title="Fotografie reală în curând">
                    <Camera aria-hidden="true" className="size-4" />
                  </span>
                </span>
                <span>
                  <span className="type-h3 block text-noapte">{m.role}</span>
                  <span className="mt-1 block text-cerneala/75">{m.text}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <div aria-hidden="true" className="mt-12 flex justify-center gap-6 opacity-90">
          <Curaj className="float w-24" />
          <Ofelia className="float w-24" />
        </div>
      </section>

      <SafeHaven />
      <div className="h-20" />
      <VisitCta />
    </PageShell>
  );
}
