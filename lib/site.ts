/*
 * Datele grădiniței, într-un singur loc. Schimbă-le aici, niciodată într-o pagină.
 *
 * ATENȚIE: numele, adresa, telefonul și programul sunt DATE DE DEMO.
 * Înlocuiește-le cu cele reale înainte de publicare.
 */

export const site = {
  name: "Licurici",
  legalName: "Grădinița & After-School Licurici",
  tagline: "Aici visele cresc mari",
  description:
    "Grădiniță și After-School unde fiecare copil e eroul propriei povești: un loc sigur și cald, plin de joacă, prieteni și descoperiri, în care cel mic crește frumos, zi de zi.",
  url: "https://gradinita-licurici.ro",
  founded: 2026,
  phoneDisplay: "0700 000 000",
  phoneE164: "+40700000000",
  /** Număr WhatsApp în format internațional, doar cifre. */
  whatsapp: "40700000000",
  email: "salut@gradinita-licurici.ro",
  address: {
    street: "Str. Poveștilor nr. 7",
    city: "Brașov",
    county: "Brașov",
    postalCode: "500000",
    country: "România",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Brasov",
  hours: [
    { days: "Grădiniță · Luni–Vineri", time: "07:30 – 18:30" },
    { days: "After-School · Luni–Vineri", time: "11:30 – 18:30" },
    { days: "Sâmbătă–Duminică", time: "Închis (ateliere speciale anunțate)" },
  ],
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
  /**
   * Arată pe site promptul fiecărei ilustrații AI care lipsește încă.
   * Pune `false` după ce ai generat imaginile.
   */
  showAiPrompts: true,
} as const;

export const telHref = `tel:${site.phoneE164}`;
export const mailHref = `mailto:${site.email}`;

export function whatsappHref(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const nav = [
  { href: "/gradinita", label: "Grădiniță", blurb: "2 – 6 ani · o zi plină de minuni", color: "var(--aur)" },
  { href: "/after-school", label: "After-School", blurb: "6 – 11 ani · teme, cluburi, prieteni", color: "var(--cer)" },
  { href: "/despre", label: "Despre noi", blurb: "Povestea, echipa, siguranța", color: "var(--roz)" },
  { href: "/inscrieri", label: "Înscrieri", blurb: "Programează o vizită", color: "var(--menta)" },
] as const;
