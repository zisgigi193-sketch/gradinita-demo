import { CloudEdge } from "@/components/cloud-edge";
import { Fireflies } from "@/components/fireflies";
import { MagicText } from "@/components/magic-text";
import { Stars } from "@/components/stars";

/**
 * Începutul fiecărei subpagini: o bucată de cer de noapte, titlul fermecat,
 * o frază și personajele paginii în dreapta.
 */
export function PageIntro({
  label,
  title,
  accent,
  text,
  art,
  children,
}: {
  label: string;
  title: string;
  /** A doua linie a titlului, aurită. */
  accent?: string;
  text: string;
  art?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="sky-night relative isolate overflow-hidden text-white">
      <Stars count={70} seed={title.length} />
      <Fireflies count={36} />
      <div className="relative mx-auto grid max-w-7xl items-end gap-8 px-5 pt-32 pb-6 md:grid-cols-[1.3fr_1fr] md:px-8 md:pt-40">
        <div className="pb-10">
          <p data-reveal className="type-label text-aur">
            {label}
          </p>
          <h1 className="type-h1 mt-4">
            <MagicText text={title} className="block" />
            {accent ? <MagicText text={accent} className="text-magic block pb-2" delay={0.3} /> : null}
          </h1>
          <p data-reveal="0.4" className="type-lead mt-5 max-w-xl text-white/85">
            {text}
          </p>
          {children ? (
            <div data-reveal="0.5" className="mt-8 flex flex-wrap gap-3">
              {children}
            </div>
          ) : null}
        </div>
        {art ? (
          <div data-pop="0" className="relative mx-auto w-full max-w-md">
            <div aria-hidden="true" className="absolute inset-[15%] rounded-full bg-aur/25 blur-3xl" />
            <div className="relative">{art}</div>
          </div>
        ) : null}
      </div>
      <CloudEdge className="relative -mb-px" />
    </section>
  );
}
