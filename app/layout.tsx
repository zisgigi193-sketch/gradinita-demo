import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Nunito } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { MagicDust } from "@/components/magic-dust";
import { SmoothScroll } from "@/components/smooth-scroll";
import { site } from "@/lib/site";

/*
 * Trei voci, toate cu latin-ext pentru ă â î ș ț:
 *   Fraunces  titluri de carte de povești (axa SOFT la maxim, WONK pornit)
 *   Nunito    text rotunjit, prietenos, ușor de citit pe telefon
 *   Caveat    scris de mână, pentru bilețele și mici exclamații
 */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  axes: ["SOFT", "WONK", "opsz"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} · ${site.tagline}`,
    template: `%s · ${site.legalName}`,
  },
  description: site.description,
  keywords: ["grădiniță Brașov", "after-school Brașov", "grădiniță privată", "after school", "Licurici", "grădiniță cu program prelungit"],
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: site.legalName,
  },
};

export const viewport: Viewport = {
  themeColor: "#1a1446",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ChildCare",
  name: site.legalName,
  url: site.url,
  telephone: site.phoneE164,
  email: site.email,
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.county,
    postalCode: site.address.postalCode,
    addressCountry: "RO",
  },
  sameAs: Object.values(site.socials),
};

/* Rulează înainte de prima pictare: ascunde elementele animate doar când mișcarea e permisă. */
const motionGate = `(function(){var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('m');setTimeout(function(){if(!window.__motion)d.classList.add('m-off')},3000)}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${fraunces.variable} ${nunito.variable} ${caveat.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <SmoothScroll />
        <MagicDust />
        <Header />
        {children}
      </body>
    </html>
  );
}
