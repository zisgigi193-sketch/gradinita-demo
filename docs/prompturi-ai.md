# Prompturi pentru ilustrațiile AI

Site-ul nu folosește fotografii cu copii. Toate imaginile sunt ilustrații: mascota Licu, prietenii lui și locuri de basm.

## Cum adaugi o imagine

1. Copiază promptul de mai jos (sau apasă butonul „Prompt” de pe imaginea din site).
2. Generează imaginea (Midjourney, DALL·E, Adobe Firefly, Ideogram etc.) la dimensiunea indicată.
3. Salveaz-o ca `public/ai/<id>.webp`.
4. În `lib/ai-images.ts`, pune `ready: true` la intrarea respectivă.
5. Când toate sunt gata, pune `showAiPrompts: false` în `lib/site.ts`.

**Sfat pentru consecvență:** generează întâi mascota Licu și prietenii, apoi folosește-i ca imagini de referință (character reference) pentru scene, ca personajele să arate la fel peste tot.

## Stilul comun

Se adaugă automat la finalul fiecărui prompt copiat din site:

> Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.

## Lista imaginilor (17)

| ID / fișier | Format | Dimensiune recomandată | Unde apare |
|---|---|---|---|
| `public/ai/hero-casa-copac.webp` | 16/10 | 1920 × 1200 px | Acasă: „Bun venit în tărâm” |
| `public/ai/licu-mascota.webp` | 1/1 | 1200 × 1200 px | Referință pentru mascotă (sigla, toate paginile) |
| `public/ai/capitanul-curaj.webp` | 4/5 | 1200 × 1500 px | Acasă: Prietenii lui Licu |
| `public/ai/printesa-stela.webp` | 4/5 | 1200 × 1500 px | Acasă: Prietenii lui Licu |
| `public/ai/dino-explo.webp` | 4/5 | 1200 × 1500 px | Acasă: Prietenii lui Licu |
| `public/ai/robo-bip.webp` | 4/5 | 1200 × 1500 px | Acasă: Prietenii lui Licu |
| `public/ai/bufnita-ofelia.webp` | 4/5 | 1200 × 1500 px | Acasă: Prietenii lui Licu |
| `public/ai/rara-unicorn.webp` | 4/5 | 1200 × 1500 px | Acasă: Prietenii lui Licu |
| `public/ai/program-gradinita.webp` | 16/10 | 1920 × 1200 px | Acasă: Programe; Grădiniță: Programul zilei |
| `public/ai/program-after-school.webp` | 16/10 | 1920 × 1200 px | Acasă: Programe; After-School |
| `public/ai/loc-sigur.webp` | 4/3 | 1600 × 1200 px | Acasă și Despre: „Un loc sigur” |
| `public/ai/masa-sanatoasa.webp` | 4/3 | 1600 × 1200 px | Grădiniță: Bucătăria noastră |
| `public/ai/povestea-felinar.webp` | 4/3 | 1600 × 1200 px | Despre: Cum a început |
| `public/ai/club-robotica.webp` | 1/1 | 1200 × 1200 px | After-School: Cluburi |
| `public/ai/club-arta.webp` | 1/1 | 1200 × 1200 px | After-School: Cluburi |
| `public/ai/club-sport.webp` | 1/1 | 1200 × 1200 px | After-School: Cluburi |
| `public/ai/club-engleza.webp` | 1/1 | 1200 × 1200 px | After-School: Cluburi |

## Prompturile

### hero-casa-copac

*Casa din copac a grădiniței Licurici, luminată de licurici într-o seară magică* · format 16/10

```text
Un stejar uriaș și prietenos care ține în crengi o căsuță-castel de poveste cu turnulețe rotunde, acoperișuri violet și ferestre rotunde luminate cald. Scări în spirală, poduri de frânghie, un tobogan care coboară în iarbă. Cer de amurg indigo cu lună mare și sute de licurici aurii care desenează o boltă de lumină deasupra casei. Ciuperci care strălucesc, felinare agățate în crengi, o potecă de pietre care duce spre ușă.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### licu-mascota

*Licu, licuriciul-mascotă al grădiniței, zâmbind cu felinarul aprins* · format 1/1

```text
Mascota unei grădinițe: Licu, un licurici mic și pufos, cu cap rotund violet, ochi mari strălucitori, obraji roz, două antene cu vârfuri aurii luminoase, aripioare transparente irizate și o burtică-felinar care strălucește auriu. Poartă un fular mic portocaliu. Zboară vesel și face cu mâna. Poză de personaj principal, pe fundal simplu de cer de noapte cu stele.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### capitanul-curaj

*Căpitanul Curaj, un ursuleț supererou cu pelerină roșie* · format 4/5

```text
Căpitanul Curaj: un ursuleț de pluș maro-caramel, supererou, cu pelerină roșie care flutură, mască albastră pe ochi și o stea aurie pe piept. Stă în poză de erou pe un nor pufos, cu pumnul ridicat, zâmbind cald și încurajator. Fundal cu cer albastru și raze de soare.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### printesa-stela

*Prințesa Stela, o vulpiță prințesă cu coroniță și rochie de stele* · format 4/5

```text
Prințesa Stela: o vulpiță portocalie drăgălașă, cu coroniță aurie cu o stea, rochie lungă roz-lavandă brodată cu stele mici și o baghetă din care ies scântei. Stă într-o grădină de trandafiri lângă un turn de castel pastel, face o reverență prietenoasă. Fluturi și petale care plutesc.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### dino-explo

*Dino Explo, un dinozaur explorator cu pălărie și lupă* · format 4/5

```text
Dino Explo: un pui de dinozaur verde-mentă cu burtică galbenă, pălărie de explorator, rucsăcel și o lupă mare prin care se uită, cu un ochi mărit amuzant. Într-o junglă de ferigi uriașe, lângă o urmă de pas fosilizată și un vulcan mic care scoate fum în formă de inimă.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### robo-bip

*Robo Bip, un robot mic și prietenos care construiește din cuburi* · format 4/5

```text
Robo Bip: un robot mic și rotund, alb cu detalii bleu și portocalii, ecran-față cu ochi zâmbitori, o antenă cu bec care luminează. Construiește un turn colorat din cuburi cu cifre și forme geometrice. Rotițe și stele mici care plutesc în jur. Atelier luminos de inventator.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### bufnita-ofelia

*Bufnița Ofelia, cu ochelari rotunzi, citind o carte de povești* · format 4/5

```text
Bufnița Ofelia: o bufniță pufoasă bej-lavandă cu ochelari rotunzi aurii și o eșarfă tricotată, citește dintr-o carte de povești deschisă din care ies litere care zboară ca fluturii și mici scene luminoase (un castel, un dragon prietenos, o corabie). Stă pe o creangă într-o bibliotecă din scorbură, cu lumânări calde.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### rara-unicorn

*Rara, un unicorn mic care pictează un curcubeu* · format 4/5

```text
Rara: un unicorn mic alb-perlat cu coamă curcubeu pastel, ține o pensulă în gură și pictează un curcubeu pe cer; din copite îi ies note muzicale și stropi de culoare. Paletă de pictor, tobă mică și panglici de dans în jur. Câmp cu flori uriașe.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### program-gradinita

*Sala de grupă de basm a grădiniței: colțuri de joacă, cărți și lumini calde* · format 16/10

```text
Interiorul unei săli de grupă de grădiniță ca dintr-un film de animație, fără oameni: mobilier rotunjit din lemn deschis, un colț de lectură sub un cort-castel cu luminițe, un perete-copac cu frunze din hârtie, cuburi moi colorate, un acvariu, un șevalet cu desene. Pe rafturi, plușurile mascotelor: un ursuleț cu pelerină, o vulpiță cu coroniță, un dinozaur verde, un robot, o bufniță. Lumină caldă de dimineață prin ferestre rotunde.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### program-after-school

*Atelierul After-School: birouri de teme, bibliotecă și colț de robotică* · format 16/10

```text
Un spațiu After-School luminos ca dintr-un film de animație, fără oameni: mese rotunde cu caiete și creioane colorate, o bibliotecă-turn cu scară, un colț de robotică cu un robot mic și piese de construcție, o tablă cu desene de planete, perne mari de citit. Pe fereastră, după-amiază aurie și un balon cu aer cald în depărtare.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### loc-sigur

*Curtea grădiniței, împrejmuită și păzită de un ursuleț-supererou* · format 4/3

```text
O curte de joacă de basm, împrejmuită cu un gard alb rotunjit acoperit de flori, cu poartă din lemn și un clopoțel. Leagăne, tobogan în formă de turn, nisipar cu scoică uriașă, iarbă moale. Deasupra porții, un scut auriu cu un licurici luminos. Un ursuleț de pluș cu pelerină roșie stă de pază zâmbind. Lumină caldă, senzație de siguranță și liniște.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### masa-sanatoasa

*Farfurie cu legume și fructe aranjate ca o față veselă* · format 4/3

```text
O farfurie pentru copii, privită de sus, cu legume și fructe colorate aranjate ca un peisaj de basm: broccoli copăcei, munți de piure, un soare din felii de portocală, nori de conopidă, un râu de mazăre. Pe o masă din lemn deschis, cu un pahar cu apă și o lingură mică. Lumină de zi caldă.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### povestea-felinar

*Un felinar aprins pe o potecă, care luminează drumul spre casa din copac* · format 4/3

```text
Un felinar vechi din alamă, aprins, așezat pe o potecă de pietre care urcă spre o casă din copac luminată. Din felinar ies licurici care zboară spre cer și formează constelații în formă de inimă, carte, rachetă și coroniță. Noapte caldă, albastru-indigo, iarbă cu flori care strălucesc.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### club-robotica

*Club de robotică: un robot mic construit din piese colorate* · format 1/1

```text
Un robot mic construit din piese colorate de construcție, pe o masă de atelier, cu fire, roți și un ecran zâmbitor. În jur, schițe pe hârtie, o șurubelniță pentru copii și scântei de idei care plutesc ca becuri mici.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### club-arta

*Club de artă: pensule, culori și un tablou cu un curcubeu* · format 1/1

```text
Un șevalet mic cu un tablou naiv cu un curcubeu, un soare și o casă; borcane cu pensule, palete pline de culori, stropi de vopsea care se transformă în fluturi. Atelier luminos.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### club-sport

*Club de mișcare: minge, coardă și un traseu cu obstacole moi* · format 1/1

```text
Un traseu de obstacole moi și colorate într-o sală luminoasă: tunel, saltele, conuri, o minge mare cu stele, o coardă și o mică țintă cu inele. Panglici și confetti în aer, energie veselă.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```

### club-engleza

*Club de engleză: un glob pământesc și cărți cu povești din toată lumea* · format 1/1

```text
Un glob pământesc vesel cu ochi și zâmbet, înconjurat de cărți deschise din care ies baloane de vorbire colorate goale, avioane de hârtie și mici steaguri fără simboluri. Fundal cald, de bibliotecă.

Stil: ilustrație 3D de film de animație pentru copii, personaje rotunjoare și expresive, lumină caldă de basm, raze de lumină și praf de stele aurii, culori pastel saturate (indigo de noapte, auriu, roz, mentă, bleu), adâncime de câmp cinematografică. Fără text, fără litere, fără logo-uri, fără copii reali, fără personaje existente protejate de drepturi de autor.
```
