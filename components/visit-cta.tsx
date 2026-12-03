import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { Licu } from "@/components/characters/licu";
import { Fireflies } from "@/components/fireflies";
import { MagicText } from "@/components/magic-text";
import { Sparkle, Stars } from "@/components/stars";
import { site, telHref, whatsappHref } from "@/lib/site";

/** Invitația de la final: „Vino să ne cunoști!” */
export function VisitCta() {
  return (
    <section aria-labelledby="vizita-titlu" className="relative px-3 md:px-6">
      <div className="sky-night relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-white md:rounded-[3.5rem] md:px-16 md:py-24">
        <Stars count={50} seed={44} />
        <Fireflies count={30} />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p data-reveal className="type-label text-aur">
              Ușa e deschisă
            </p>
            <MagicText as="h2" text="Vino să ne cunoști!" className="type-h1 mt-3" />
            <p data-reveal className="type-lead mt-5 max-w-xl text-white/80">
              Programează o vizită: îți arătăm sălile, curtea și bucătăria, îți prezentăm educatoarele și răspundem la toate întrebările. Cel mic
              e invitatul nostru de onoare.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-3">
              <Link href="/inscrieri" className="btn btn-aur">
                Programează o vizită
                <ArrowRight aria-hidden="true" className="size-5" strokeWidth={3} />
              </Link>
              <a href={whatsappHref("Bună ziua! Aș dori mai multe informații despre Grădinița Licurici.")} className="btn btn-sticla" target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" className="size-5" />
                WhatsApp
              </a>
              <a href={telHref} className="btn btn-sticla">
                <Phone aria-hidden="true" className="size-5" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-56 md:w-72">
            <div className="absolute inset-0 rounded-full bg-aur/30 blur-3xl" />
            <Licu className="float relative w-full" uid="cta-licu" />
            <Sparkle className="twinkle absolute top-0 -left-4 size-8 text-aur" />
            <Sparkle className="twinkle absolute right-0 bottom-10 size-6 text-roz" style={{ ["--delay" as string]: "-1.2s" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
