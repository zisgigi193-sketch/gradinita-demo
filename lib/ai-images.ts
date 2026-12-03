/*
 * Ilustrațiile AI ale site-ului. Nu folosim fotografii cu copii: toată lumea
 * Licurici e desenată (mascote, animăluțe, locuri de basm).
 *
 * Cum adaugi o imagine:
 *   1. Generează-o cu promptul de mai jos (Midjourney, DALL·E, Firefly, Ideogram…).
 *   2. Salveaz-o ca public/ai/<id>.webp (de exemplu public/ai/licu-mascota.webp).
 *   3. Pune `ready: true` la intrarea ei.
 * Până atunci, site-ul arată un desen vectorial și o etichetă „Ilustrație AI”.
 *
 * Lista completă, cu format și dimensiuni: docs/prompturi-ai.md.
 */

export type AiTone = "noapte" | "aur" | "roz" | "menta" | "cer" | "violet" | "piersica";

export type AiImageSpec = {
  id: string;
  alt: string;
  /** Raport laturi, ca în CSS: "16/10", "4/5", "1/1". */
  ratio: string;
  tone: AiTone;
  prompt: string;
  ready?: boolean;
};

/** Stilul comun, adăugat la finalul fiecărui prompt ca toată lumea să arate la fel. */
export const STYLE =
  "Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.";

const specs: AiImageSpec[] = [
  {
    id: "hero-casa-copac",
    alt: "Casa din copac a grădiniței Licurici, luminată de licurici într-o seară magică",
    ratio: "16/10",
    tone: "noapte",
    prompt:
      "Un stejar uriaș și prietenos care ține în crengi o căsuță-castel de poveste cu turnulețe rotunde, acoperișuri violet și ferestre rotunde luminate cald. Scări în spirală, poduri de frânghie, un tobogan care coboară în iarbă. Cer de amurg indigo cu lună mare și sute de licurici aurii care desenează o boltă de lumină deasupra casei. Ciuperci care strălucesc, felinare agățate în crengi, o potecă de pietre care duce spre ușă.",
  },
  {
    id: "licu-mascota",
    alt: "Licu, licuriciul-mascotă al grădiniței, zâmbind cu felinarul aprins",
    ratio: "1/1",
    tone: "violet",
    prompt:
      "Mascota unei grădinițe: Licu, un licurici mic și pufos, cu cap rotund violet, ochi mari strălucitori, obraji roz, două antene cu vârfuri aurii luminoase, aripioare transparente irizate și o burtică-felinar care strălucește auriu. Poartă un fular mic portocaliu. Zboară vesel și face cu mâna. Poză de personaj principal, pe fundal simplu de cer de noapte cu stele.",
  },
  {
    id: "capitanul-curaj",
    alt: "Căpitanul Curaj, un ursuleț supererou cu pelerină roșie",
    ratio: "4/5",
    tone: "roz",
    prompt:
      "Căpitanul Curaj: un ursuleț de pluș maro-caramel, supererou, cu pelerină roșie care flutură, mască albastră pe ochi și o stea aurie pe piept. Stă în poză de erou pe un nor pufos, cu pumnul ridicat, zâmbind cald și încurajator. Fundal cu cer albastru și raze de soare.",
  },
  {
    id: "printesa-stela",
    alt: "Prințesa Stela, o vulpiță prințesă cu coroniță și rochie de stele",
    ratio: "4/5",
    tone: "roz",
    prompt:
      "Prințesa Stela: o vulpiță portocalie drăgălașă, cu coroniță aurie cu o stea, rochie lungă roz-lavandă brodată cu stele mici și o baghetă din care ies scântei. Stă într-o grădină de trandafiri lângă un turn de castel pastel, face o reverență prietenoasă. Fluturi și petale care plutesc.",
  },
  {
    id: "dino-explo",
    alt: "Dino Explo, un dinozaur explorator cu pălărie și lupă",
    ratio: "4/5",
    tone: "menta",
    prompt:
      "Dino Explo: un pui de dinozaur verde-mentă cu burtică galbenă, pălărie de explorator, rucsăcel și o lupă mare prin care se uită, cu un ochi mărit amuzant. Într-o junglă de ferigi uriașe, lângă o urmă de pas fosilizată și un vulcan mic care scoate fum în formă de inimă.",
  },
  {
    id: "robo-bip",
    alt: "Robo Bip, un robot mic și prietenos care construiește din cuburi",
    ratio: "4/5",
    tone: "cer",
    prompt:
      "Robo Bip: un robot mic și rotund, alb cu detalii bleu și portocalii, ecran-față cu ochi zâmbitori, o antenă cu bec care luminează. Construiește un turn colorat din cuburi cu cifre și forme geometrice. Rotițe și stele mici care plutesc în jur. Atelier luminos de inventator.",
  },
  {
    id: "bufnita-ofelia",
    alt: "Bufnița Ofelia, cu ochelari rotunzi, citind o carte de povești",
    ratio: "4/5",
    tone: "aur",
    prompt:
      "Bufnița Ofelia: o bufniță pufoasă bej-lavandă cu ochelari rotunzi aurii și o eșarfă tricotată, citește dintr-o carte de povești deschisă din care ies litere care zboară ca fluturii și mici scene luminoase (un castel, un dragon prietenos, o corabie). Stă pe o creangă într-o bibliotecă din scorbură, cu lumânări calde.",
  },
  {
    id: "rara-unicorn",
    alt: "Rara, un unicorn mic care pictează un curcubeu",
    ratio: "4/5",
    tone: "violet",
    prompt:
      "Rara: un unicorn mic alb-perlat cu coamă curcubeu pastel, ține o pensulă în gură și pictează un curcubeu pe cer; din copite îi ies note muzicale și stropi de culoare. Paletă de pictor, tobă mică și panglici de dans în jur. Câmp cu flori uriașe.",
  },
  {
    id: "program-gradinita",
    alt: "Sala de grupă de basm a grădiniței: colțuri de joacă, cărți și lumini calde",
    ratio: "16/10",
    tone: "aur",
    prompt:
      "Interiorul unei săli de grupă de grădiniță ca dintr-un film de animație, fără oameni: mobilier rotunjit din lemn deschis, un colț de lectură sub un cort-castel cu luminițe, un perete-copac cu frunze din hârtie, cuburi moi colorate, un acvariu, un șevalet cu desene. Pe rafturi, plușurile mascotelor: un ursuleț cu pelerină, o vulpiță cu coroniță, un dinozaur verde, un robot, o bufniță. Lumină caldă de dimineață prin ferestre rotunde.",
  },
  {
    id: "program-after-school",
    alt: "Atelierul After-School: birouri de teme, bibliotecă și colț de robotică",
    ratio: "16/10",
    tone: "cer",
    prompt:
      "Un spațiu After-School luminos ca dintr-un film de animație, fără oameni: mese rotunde cu caiete și creioane colorate, o bibliotecă-turn cu scară, un colț de robotică cu un robot mic și piese de construcție, o tablă cu desene de planete, perne mari de citit. Pe fereastră, după-amiază aurie și un balon cu aer cald în depărtare.",
  },
  {
    id: "loc-sigur",
    alt: "Curtea grădiniței, împrejmuită și păzită de un ursuleț-supererou",
    ratio: "4/3",
    tone: "menta",
    prompt:
      "O curte de joacă de basm, împrejmuită cu un gard alb rotunjit acoperit de flori, cu poartă din lemn și un clopoțel. Leagăne, tobogan în formă de turn, nisipar cu scoică uriașă, iarbă moale. Deasupra porții, un scut auriu cu un licurici luminos. Un ursuleț de pluș cu pelerină roșie stă de pază zâmbind. Lumină caldă, senzație de siguranță și liniște.",
  },
  {
    id: "masa-sanatoasa",
    alt: "Farfurie cu legume și fructe aranjate ca o față veselă",
    ratio: "4/3",
    tone: "piersica",
    prompt:
      "O farfurie pentru copii, privită de sus, cu legume și fructe colorate aranjate ca un peisaj de basm: broccoli copăcei, munți de piure, un soare din felii de portocală, nori de conopidă, un râu de mazăre. Pe o masă din lemn deschis, cu un pahar cu apă și o lingură mică. Lumină de zi caldă.",
  },
  {
    id: "povestea-felinar",
    alt: "Un felinar aprins pe o potecă, care luminează drumul spre casa din copac",
    ratio: "4/3",
    tone: "noapte",
    prompt:
      "Un felinar vechi din alamă, aprins, așezat pe o potecă de pietre care urcă spre o casă din copac luminată. Din felinar ies licurici care zboară spre cer și formează constelații în formă de inimă, carte, rachetă și coroniță. Noapte caldă, albastru-indigo, iarbă cu flori care strălucesc.",
  },
  {
    id: "club-robotica",
    alt: "Club de robotică: un robot mic construit din piese colorate",
    ratio: "1/1",
    tone: "cer",
    prompt:
      "Un robot mic construit din piese colorate de construcție, pe o masă de atelier, cu fire, roți și un ecran zâmbitor. În jur, schițe pe hârtie, o șurubelniță pentru copii și scântei de idei care plutesc ca becuri mici.",
  },
  {
    id: "club-arta",
    alt: "Club de artă: pensule, culori și un tablou cu un curcubeu",
    ratio: "1/1",
    tone: "roz",
    prompt:
      "Un șevalet mic cu un tablou naiv cu un curcubeu, un soare și o casă; borcane cu pensule, palete pline de culori, stropi de vopsea care se transformă în fluturi. Atelier luminos.",
  },
  {
    id: "club-sport",
    alt: "Club de mișcare: minge, coardă și un traseu cu obstacole moi",
    ratio: "1/1",
    tone: "menta",
    prompt:
      "Un traseu de obstacole moi și colorate într-o sală luminoasă: tunel, saltele, conuri, o minge mare cu stele, o coardă și o mică țintă cu inele. Panglici și confetti în aer, energie veselă.",
  },
  {
    id: "club-engleza",
    alt: "Club de engleză: un glob pământesc și cărți cu povești din toată lumea",
    ratio: "1/1",
    tone: "aur",
    prompt:
      "Un glob pământesc vesel cu ochi și zâmbet, înconjurat de cărți deschise din care ies baloane de vorbire colorate goale, avioane de hârtie și mici steaguri fără simboluri. Fundal cald, de bibliotecă.",
  },
];

export const AI_IMAGES: Record<string, AiImageSpec> = Object.fromEntries(specs.map((s) => [s.id, s]));
export const AI_IMAGE_LIST = specs;

export function aiImage(id: string) {
  const spec = AI_IMAGES[id];
  if (!spec) throw new Error(`Ilustrație AI necunoscută: ${id}`);
  return spec;
}
