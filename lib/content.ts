/*
 * Textele site-ului. Cifrele și promisiunile de aici sunt PROPUNERI DE DEMO:
 * confirmă-le cu echipa înainte de publicare (mărimea grupelor, programul, meniul).
 */

export type FriendId = "curaj" | "stela" | "dino" | "robo" | "ofelia" | "rara";

export type Friend = {
  id: FriendId;
  name: string;
  who: string;
  power: string;
  area: string;
  text: string;
  /** Ce face copilul concret, ca să se vadă dezvoltarea. */
  skills: string[];
  image: string;
  color: string;
  soft: string;
};

/** Prietenii lui Licu: fiecare poartă una dintre „puterile” pe care le crește copilul. */
export const FRIENDS: Friend[] = [
  {
    id: "curaj",
    name: "Căpitanul Curaj",
    who: "ursuleț supererou",
    power: "Puterea curajului",
    area: "Încredere & emoții",
    text: "Ne învață să spunem ce simțim, să încercăm din nou și să fim mândri de pașii noștri mici.",
    skills: ["Își numește emoțiile", "Încearcă lucruri noi", "Se liniștește singur"],
    image: "capitanul-curaj",
    color: "var(--roz)",
    soft: "var(--roz-soft)",
  },
  {
    id: "stela",
    name: "Prințesa Stela",
    who: "vulpiță prințesă",
    power: "Puterea prieteniei",
    area: "Bunătate & lucru în echipă",
    text: "Ne arată că o prințesă adevărată împarte jucăriile, ascultă și îi ajută pe ceilalți.",
    skills: ["Împarte și așteaptă rândul", "Rezolvă certuri cu vorbe", "Ajută un prieten"],
    image: "printesa-stela",
    color: "var(--violet)",
    soft: "var(--lavanda)",
  },
  {
    id: "dino",
    name: "Dino Explo",
    who: "dinozaur explorator",
    power: "Puterea curiozității",
    area: "Natură & științe",
    text: "Pune o mie de întrebări pe zi și nu se oprește până nu află: de ce plutește barca? unde dorm furnicile?",
    skills: ["Observă și compară", "Face mici experimente", "Iubește natura"],
    image: "dino-explo",
    color: "var(--menta)",
    soft: "var(--menta-soft)",
  },
  {
    id: "robo",
    name: "Robo Bip",
    who: "robot inventator",
    power: "Puterea logicii",
    area: "Matematică & construcții",
    text: "Numără, sortează și construiește turnuri care nu cad. Pentru el, fiecare problemă e un joc.",
    skills: ["Numără și sortează", "Recunoaște forme", "Gândește pas cu pas"],
    image: "robo-bip",
    color: "var(--cer)",
    soft: "var(--cer-soft)",
  },
  {
    id: "ofelia",
    name: "Bufnița Ofelia",
    who: "bufniță povestitoare",
    power: "Puterea cuvintelor",
    area: "Limbaj, povești & engleză",
    text: "Deschide în fiecare zi o carte nouă. Cuvintele ei se transformă în castele, dragoni și corăbii.",
    skills: ["Povestește ce a trăit", "Învață cuvinte noi", "Primii pași în engleză"],
    image: "bufnita-ofelia",
    color: "var(--aur)",
    soft: "var(--aur-soft)",
  },
  {
    id: "rara",
    name: "Rara",
    who: "unicorn artist",
    power: "Puterea imaginației",
    area: "Artă, muzică & mișcare",
    text: "Pictează curcubeie, cântă la tobă și dansează. Cu ea, orice idee prinde culoare.",
    skills: ["Desenează și modelează", "Cântă și ține ritmul", "Se mișcă liber"],
    image: "rara-unicorn",
    color: "var(--piersica)",
    soft: "#ffe0cf",
  },
];

/**
 * O zi la grădiniță, de la răsărit la licurici. Fiecare oră are cerul ei:
 * pagina de start amestecă aceste culori pe măsură ce derulezi.
 */
export const DAY = [
  {
    time: "07:30",
    title: "Bună dimineața, soare!",
    text: "Primire cu zâmbet, joc liber și un mic dejun cald, gătit în bucătăria noastră.",
    sky: ["#ffb3a7", "#ffd9b0"],
    icon: "sun",
  },
  {
    time: "09:00",
    title: "Cercul poveștilor",
    text: "Ne strângem în cerc: cum ne simțim azi, ce vreme e afară, ce aventură ne așteaptă.",
    sky: ["#8fd3ff", "#d4f0ff"],
    icon: "book",
  },
  {
    time: "10:00",
    title: "Ateliere de descoperire",
    text: "Științe, artă, construcții sau muzică. Copiii aleg colțul, educatoarea îi ghidează.",
    sky: ["#5fb8ff", "#bfe6ff"],
    icon: "flask",
  },
  {
    time: "11:15",
    title: "Joacă în curte",
    text: "Alergăm, săpăm, ne cățărăm. Mișcarea zilnică în aer liber e sfântă, pe orice vreme bună.",
    sky: ["#4aa8ff", "#a8ddff"],
    icon: "ball",
  },
  {
    time: "12:30",
    title: "Prânzul cel gustos",
    text: "Mâncare gătită în ziua respectivă, cu legume de sezon. Învățăm să gustăm de toate.",
    sky: ["#6cb6ff", "#ffe7a3"],
    icon: "plate",
  },
  {
    time: "13:30",
    title: "Călătorie în Țara Viselor",
    text: "Somn liniștit, cu muzică blândă și lumini stinse. Cei mari se odihnesc cu o carte.",
    sky: ["#9b8cff", "#ffc2dc"],
    icon: "moon",
  },
  {
    time: "15:30",
    title: "Gustare și cluburi",
    text: "Fructe, apoi dans, engleză sau mici experimente, după ziua din săptămână.",
    sky: ["#ffae85", "#ffd78a"],
    icon: "music",
  },
  {
    time: "17:00",
    title: "Vin licuricii!",
    text: "Joacă liniștită până vin părinții. Fiecare copil pleacă acasă cu o poveste nouă de spus.",
    sky: ["#3b2f93", "#ff6fae"],
    icon: "firefly",
  },
] as const;

/** Copacul care crește: etapele prin care trece copilul la noi. */
export const GROWTH = [
  {
    age: "2–3 ani",
    title: "Sămânța",
    text: "Adaptare blândă, alături de părinte. Primele cuvinte noi, primii prieteni, prima pictură.",
    color: "var(--menta)",
  },
  {
    age: "3–4 ani",
    title: "Mugurașul",
    text: "Mâncăm singuri, ne îmbrăcăm singuri, ne spunem numele cu mândrie. Autonomia înflorește.",
    color: "var(--cer)",
  },
  {
    age: "4–5 ani",
    title: "Frunzulița",
    text: "Întrebări, experimente, jocuri cu reguli. Învățăm să lucrăm în echipă și să ascultăm.",
    color: "var(--violet)",
  },
  {
    age: "5–6 ani",
    title: "Floarea",
    text: "Pregătire pentru școală prin joc: litere, cifre, atenție, încredere. Gata de clasa pregătitoare!",
    color: "var(--roz)",
  },
  {
    age: "6–11 ani",
    title: "Copacul",
    text: "La After-School: teme făcute cu drag, cluburi, prieteni și un loc al lor după școală.",
    color: "var(--aur)",
  },
] as const;

export const PROMISES = [
  {
    title: "Un loc sigur",
    text: "Intrare controlată, grupe mici și ochi atenți în fiecare clipă. Aici, copilul tău e păzit ca o comoară.",
    icon: "shield",
    color: "var(--menta)",
  },
  {
    title: "Un loc cald",
    text: "Educatoare care îl cunosc pe nume, pe gusturi și pe frici. Fiecare zi începe cu o îmbrățișare.",
    icon: "heart",
    color: "var(--roz)",
  },
  {
    title: "Un loc plin de minuni",
    text: "Povești, experimente, muzică și joacă. Orizonturile se deschid câte puțin, în fiecare zi.",
    icon: "sparkles",
    color: "var(--aur)",
  },
] as const;

export const SAFETY = [
  { title: "Intrare securizată", text: "Ușă cu acces controlat. Copilul pleacă doar cu persoanele trecute de tine în fișă." },
  { title: "Grupe mici", text: "Grupe de maximum 15 copii, cu educatoare și asistentă în fiecare sală." },
  { title: "Prim ajutor", text: "Toată echipa are curs de prim ajutor pediatric, reîmprospătat anual." },
  { title: "Bucătărie proprie", text: "Meniu gătit zilnic, afișat săptămânal, adaptat alergiilor și intoleranțelor." },
  { title: "Curat și aerisit", text: "Igienizare zilnică a sălilor și jucăriilor, aer purificat în fiecare încăpere." },
  { title: "Părinții știu tot", text: "Un rezumat al zilei în fiecare seară: ce a mâncat, cât a dormit, ce a descoperit." },
] as const;

export const STATS = [
  { value: 15, suffix: "", label: "copii maximum într-o grupă" },
  { value: 6, suffix: "", label: "prieteni-mascotă care cresc puteri" },
  { value: 11, suffix: "h", label: "pe zi de grijă, de la 07:30" },
  { value: 100, suffix: "%", label: "mâncare gătită în casă" },
] as const;

export const AFTER_SCHOOL_DAY = [
  { time: "11:30–13:00", title: "Te luăm de la școală", text: "Un adult din echipă îi preia pe copii de la școlile din apropiere și îi aduce în siguranță." },
  { time: "13:00", title: "Prânz cald", text: "Felul unu, felul doi și desert, gătite în bucătăria noastră." },
  { time: "14:00", title: "Teme, fără lacrimi", text: "Profesori de învățământ primar verifică temele și explică pe înțeles ce n-a fost clar." },
  { time: "16:00", title: "Cluburi", text: "Robotică, engleză, artă sau mișcare, în funcție de zi. Copilul alege ce-l pasionează." },
  { time: "17:00–18:30", title: "Joacă și plecare", text: "Jocuri de societate, lectură, curte. Ajunge acasă cu temele gata și capul liber." },
] as const;

export const CLUBS = [
  { title: "Robotică & logică", text: "Construim, programăm, testăm. Greșeala e doar următorul pas.", image: "club-robotica" },
  { title: "Engleză prin joc", text: "Povești, cântece și jocuri de rol. Engleza devine prietena lor.", image: "club-engleza" },
  { title: "Artă & teatru", text: "Pictură, modelaj și scenete. Imaginația are scenă proprie.", image: "club-arta" },
  { title: "Mișcare & dans", text: "Trasee, jocuri de echipă și dans. Energia merge unde trebuie.", image: "club-sport" },
] as const;

export const FAQ = [
  {
    q: "De la ce vârstă îl puteți primi pe cel mic?",
    a: "La grădiniță primim copii de la 2 ani, iar la After-School copii de la clasa pregătitoare până în clasa a IV-a (6–11 ani).",
  },
  {
    q: "Cum arată adaptarea în primele zile?",
    a: "Blând și fără grabă. În prima săptămână poți sta alături de copil, apoi creștem treptat timpul petrecut la noi. Fiecare copil are ritmul lui.",
  },
  {
    q: "Ce mănâncă copiii?",
    a: "Mic dejun, prânz și două gustări, gătite zilnic în bucătăria proprie. Meniul se afișează săptămânal și îl adaptăm pentru alergii sau intoleranțe.",
  },
  {
    q: "Cum aflu ce a făcut copilul în timpul zilei?",
    a: "Primești în fiecare seară un rezumat: ce a mâncat, cât a dormit, ce activități a avut și ce i-a plăcut cel mai mult. Ușa educatoarei e mereu deschisă pentru o discuție.",
  },
  {
    q: "Cine îl ia pe copil de la școală pentru After-School?",
    a: "Un membru al echipei îi preia pe copii de la școlile din apropiere și îi însoțește până la noi. Lista școlilor o primești la vizită.",
  },
  {
    q: "Pot veni să vizitez înainte de înscriere?",
    a: "Sigur! Chiar te rugăm. Programează o vizită, îți arătăm sălile, curtea, bucătăria și răspundem la toate întrebările. Cel mic e binevenit să vină cu tine.",
  },
  {
    q: "Cât costă?",
    a: "Taxa depinde de program (normal sau prelungit) și de opționale. Îți trimitem oferta completă după vizită, fără costuri ascunse.",
  },
] as const;

export const TEAM_VALUES = [
  { title: "Fiecare copil e diferit", text: "Nu grăbim, nu comparăm. Urmărim ritmul fiecăruia și îi hrănim punctele tari." },
  { title: "Joaca e treaba serioasă", text: "Copiii învață cel mai bine jucându-se. De aceea, aproape tot ce facem e un joc cu rost." },
  { title: "Părinții sunt parteneri", text: "Ne sfătuim, ne spunem tot, sărbătorim împreună fiecare pas înainte." },
  { title: "Natura e cea mai mare sală", text: "Ieșim zilnic afară, plantăm, observăm, ne murdărim pe mâini. Așa se crește sănătos." },
] as const;
