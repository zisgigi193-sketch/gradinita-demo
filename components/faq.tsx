import { Plus } from "lucide-react";
import { Ofelia } from "@/components/characters/friends";
import { MagicText } from "@/components/magic-text";
import { FAQ } from "@/lib/content";

/** Întrebările părinților, cu Bufnița Ofelia care știe toate răspunsurile. */
export function Faq({ items = FAQ }: { items?: ReadonlyArray<{ q: string; a: string }> }) {
  return (
    <section aria-labelledby="faq-titlu" className="relative py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p data-reveal className="type-label text-aur">
            Întrebări de la părinți
          </p>
          <MagicText as="h2" text="Bufnița Ofelia răspunde." className="type-h2 mt-3 text-noapte" />
          <p data-reveal className="type-lead mt-5 text-cerneala/75">
            Nu ai găsit ce cauți? Sună-ne sau vino în vizită. Nicio întrebare nu e prea mică atunci când e vorba de copilul tău.
          </p>
          <div data-pop="4" className="mt-8 w-40 md:w-52">
            <Ofelia className="float w-full" />
          </div>
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <details key={item.q} data-reveal className="faq card group overflow-hidden">
              <summary className="focus-ring flex items-center justify-between gap-4 rounded-[2rem] p-5 text-lg font-extrabold md:p-6">
                {item.q}
                <span className="faq-plus grid size-10 shrink-0 place-items-center rounded-full bg-aur-soft text-noapte group-open:bg-violet group-open:text-white">
                  <Plus aria-hidden="true" className="size-5" strokeWidth={3} />
                </span>
              </summary>
              <p className="px-5 pb-6 text-cerneala/80 md:px-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
