# Licurici · Grădiniță & After-School

Site de prezentare pentru o grădiniță și un after-school, în stil de film de animație: cer de noapte, licurici, o casă din copac și o mascotă, Licu, cu șase prieteni. Construit cu Next.js 16, React 19, Tailwind 4, GSAP + ScrollTrigger și Lenis (aceeași bază ca proiectul Alegrin).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # toate paginile se generează static
```

## Unde schimbi lucrurile

| Ce | Fișier |
|---|---|
| Nume, telefon, e-mail, adresă, program, rețele | `lib/site.ts` |
| Textele: prieteni, programul zilei, siguranță, întrebări, cluburi | `lib/content.ts` |
| Ilustrațiile AI (prompturi, „gata/nu e gata”) | `lib/ai-images.ts`, lista completă în `docs/prompturi-ai.md` |
| Culori, fonturi, animații CSS, tranziția între pagini | `app/globals.css` |
| Conceptul (poveste, personaje, paletă, mișcare) | `docs/concept.md` |

**Atenție:** numele „Licurici”, adresa, telefonul, e-mailul, programul și cifrele (de exemplu „maximum 15 copii pe grupă”) sunt date de demo. Verifică-le și înlocuiește-le înainte de publicare.

## Pagini

- `/` Acasă: scena de noapte, Licu, prietenii lui, o zi pe cer, copacul creșterii, cufărul cu jucării, programele, siguranța, întrebări.
- `/gradinita` Grădiniță: cele șase puteri, programul zilei, grupele, bucătăria, ce pui în ghiozdan.
- `/after-school` After-School: preluarea de la școală, teme, cluburi.
- `/despre` Despre noi: povestea, valorile, echipa (locuri pentru fotografii reale ale adulților), siguranța.
- `/inscrieri` Înscrieri: pașii, formularul de vizită (trimite pe WhatsApp sau e-mail), contact.

## Fără fotografii cu copii

Toate imaginile sunt ilustrații. Până generezi imaginile AI, fiecare loc arată un desen vectorial animat (personajele din `components/characters/`) cu eticheta „Ilustrație AI” și un buton „Prompt” care copiază promptul. Pașii sunt în `docs/prompturi-ai.md`.

## Mișcare

- `components/motion-scope.tsx` e motorul unic. Elementele se marchează cu `data-magic`, `data-reveal`, `data-drop`, `data-pop`, `data-parallax` sau `data-count`.
- Licuricii sunt desenați pe canvas (`components/fireflies.tsx`) și se adună în jurul cursorului sau al degetului.
- Cursorul lasă praf de stele, iar o atingere scoate o explozie de stele (`components/magic-dust.tsx`).
- Schimbarea paginii folosește `<ViewTransition>` din React: pagina se închide și se deschide într-un cerc, ca la finalul unui desen animat.
- `prefers-reduced-motion` oprește toate animațiile; totul rămâne vizibil și funcțional.

## Formularul de vizită

Nu există server. Formularul compune un mesaj și îl deschide în WhatsApp (numărul din `lib/site.ts`) sau în aplicația de e-mail a părintelui. Site-ul nu stochează date personale.
