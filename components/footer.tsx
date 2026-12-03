import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Licu } from "@/components/characters/licu";
import { CloudEdge } from "@/components/cloud-edge";
import { Fireflies } from "@/components/fireflies";
import { Stars } from "@/components/stars";
import { mailHref, nav, site, telHref } from "@/lib/site";

/** Subsolul: noaptea se lasă, licuricii ies, Licu ne spune „noapte bună”. */
export function Footer() {
  return (
    <footer className="relative mt-24">
      <CloudEdge color="var(--noapte)" className="-mb-px" />
      <div className="sky-night relative overflow-hidden pt-10 text-white">
        <Stars count={60} seed={21} />
        <Fireflies count={24} />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <Licu className="float h-24 w-24" uid="footer-licu" />
              <div>
                <p className="font-display text-4xl font-extrabold" style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }}>
                  {site.name}
                </p>
                <p className="type-label mt-1 text-aur">grădiniță & after-school</p>
              </div>
            </div>
            <p className="type-hand mt-6 text-4xl text-aur">{site.tagline}.</p>
            <p className="mt-3 max-w-sm text-white/70">
              Un loc sigur și cald, în care fiecare copil e eroul propriei povești și crește, zi de zi, cu lumina lui.
            </p>
          </div>
          <div>
            <h2 className="type-label text-aur">Pagini</h2>
            <ul className="mt-4 space-y-2 font-bold">
              <li>
                <Link href="/" className="hover:text-aur">
                  Acasă
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-aur">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-label text-aur">Program</h2>
            <ul className="mt-4 space-y-3 font-bold">
              {site.hours.map((row) => (
                <li key={row.days}>
                  <span className="block text-sm text-white/55">{row.days}</span>
                  {row.time}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-label text-aur">Ne găsești</h2>
            <ul className="mt-4 space-y-3 font-bold">
              <li className="flex gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-roz" />
                <address className="not-italic">
                  {site.address.street}, {site.address.city}
                </address>
              </li>
              <li>
                <a href={telHref} className="flex gap-2 hover:text-aur">
                  <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-menta" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={mailHref} className="flex gap-2 break-all hover:text-aur">
                  <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-cer" />
                  {site.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex gap-2">
              <a href={site.socials.facebook} className="btn btn-sticla h-10 min-h-0 px-4 text-sm" target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={site.socials.instagram} className="btn btn-sticla h-10 min-h-0 px-4 text-sm" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Dealuri care adorm */}
        <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="relative mt-16 block h-24 w-full md:h-40">
          <path d="M0 200 L0 120 Q200 40 420 110 T860 90 T1440 100 L1440 200 Z" fill="#2a2170" />
          <path d="M0 200 L0 150 Q260 90 520 150 T1040 140 T1440 150 L1440 200 Z" fill="#1d1652" />
        </svg>
        <div className="relative bg-[#1d1652]">
          <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 pb-8 text-sm text-white/55 md:px-8">
            <p>
              © {new Date().getFullYear()} {site.legalName}. Toate drepturile rezervate.
            </p>
            <p>Noapte bună, licurici! ✦ Ne vedem mâine dimineață.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
