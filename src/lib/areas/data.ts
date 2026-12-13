/**
 * Bydele (district) landing-page data. Every area carries its own copy —
 * building stock, typical jobs, local angle per service — so the pages are
 * genuinely different and not a template with the name swapped.
 * Only add an area when there is real local substance to write about.
 */

export type ServiceSlug =
  | "havearbejde"
  | "belaegningsarbejde"
  | "murerarbejde"
  | "malerservice"
  | "tomrerarbejde"
  | "totalentreprise"
  | "demonteringsarbejde"
  | "rengoringsarbejde";

export const SERVICE_LABELS: Record<ServiceSlug, string> = {
  havearbejde: "Havearbejde",
  belaegningsarbejde: "Belægningsarbejde",
  murerarbejde: "Murerarbejde",
  malerservice: "Malerservice",
  tomrerarbejde: "Tømrerarbejde",
  totalentreprise: "Totalentreprise",
  demonteringsarbejde: "Demonteringsarbejde",
  rengoringsarbejde: "Rengøringsarbejde",
};

export type AreaService = { slug: ServiceSlug; angle: string };

export type Area = {
  slug: string;
  name: string;
  /** Postal districts, shown in the local block. */
  postcodes: string;
  /** Short hub-card teaser. */
  teaser: string;
  /** 2-3 sentence intro under the H1. */
  intro: string;
  /** Hero sub line. */
  sub: string;
  /** Local-character section: heading + paragraphs. */
  localHeading: string;
  local: readonly string[];
  /** Highlighted services (subset) with a local angle each. */
  services: readonly AreaService[];
  /** Neighbouring area slugs for cross-links. */
  neighbours: readonly string[];
};

export const AREAS: readonly Area[] = [
  {
    slug: "frederiksberg",
    name: "Frederiksberg",
    postcodes: "2000 og 1800",
    teaser: "Villaer, ejendomme fra 1900-tallet og haver bag hæk og stakit.",
    sub: "Tømrer, murer og anlæg til Frederiksbergs villaer, ejerlejligheder og haver.",
    intro:
      "Frederiksberg er en by i byen: villaer med lukkede haver omkring Solbjerg og Søndermarken, gamle etageejendomme langs Gl. Kongevej og Allégade og mange andelsboliger fra begyndelsen af 1900-tallet. Det giver opgaver, hvor detaljen betyder noget. Vi arbejder med de originale træ- og murværksdetaljer i stedet for at skjule dem.",
    localHeading: "Det er typisk for opgaver på Frederiksberg",
    local: [
      "Mange af husene her er opført mellem 1900 og 1930, med bevaringsværdig facade, kalkmørtel i murværket og vinduer, der skal repareres frem for udskiftes. Vi bruger materialer, der passer til konstruktionen, så en facade ikke fugter op bagfra, fordi der er brugt for tæt mørtel.",
      "I villakvartererne er det oftest tilbygninger, nye terrasser, skure og carporte i træ samt fornyelse af havens belægning. Haverne er små og velplejede, og naboen er tæt på. Derfor planlægger vi adgang, støj og affald, så arbejdet generer mindst muligt.",
      "Kommunen stiller krav til facader og bevaringsværdige bygninger. Vi hjælper med at afklare, hvad der kræver byggetilladelse eller anmeldelse, før arbejdet går i gang.",
    ],
    services: [
      { slug: "tomrerarbejde", angle: "Tilbygninger, træterrasser og reparation af gamle vinduer og døre i villaer og ejendomme." },
      { slug: "murerarbejde", angle: "Kalkpuds, omfugning og facadereparation på bevaringsværdigt murværk." },
      { slug: "havearbejde", angle: "Beplantning og pleje af de lukkede villahaver med hæk, stakit og gamle træer." },
      { slug: "malerservice", angle: "Facade- og vinduesmaling, hvor farvevalg skal passe til husrækken." },
      { slug: "totalentreprise", angle: "Samlet renovering af villa eller ejerlejlighed med én ansvarlig kontakt." },
    ],
    neighbours: ["vesterbro", "noerrebro", "amager"],
  },
  {
    slug: "oesterbro",
    name: "Østerbro",
    postcodes: "2100",
    teaser: "Brokvarter, parkgader og store lejligheder med altan eller gårdhave.",
    sub: "Murer, maler og anlæg til Østerbros etageejendomme, gårde og villaer ved Fælledparken.",
    intro:
      "Østerbro er præget af store, velholdte etageejendomme fra 1890-1920 med fuldmurede facader, karnapper og baggårde, samt villaerne i Ryvangen og omkring Classensgade. Mange husstande her bor i store lejligheder, hvor en renovering skal planlægges med hensyn til trapper, naboer og fælles gård. Murerarbejde og facaderenovering er blandt de opgaver, vi oftest får her.",
    localHeading: "Sådan arbejder vi i brokvarteret",
    local: [
      "De fleste ejendomme på Østerbro har røde teglfacader med detaljer i sandsten og gesimser. Her er omfugning, udskiftning af skadede sten og reparation af fugtskader typiske opgaver, og de kræver en murer, der kender forskel på gammel og ny mørtel.",
      "Ejerforeninger og andelsforeninger står ofte for opgaven. Vi giver derfor tilbud, som bestyrelsen kan tage med til generalforsamlingen: tydeligt afgrænset omfang, tidsplan og pris. Vi taler gerne med administrator og rådgiver fra start.",
      "I baggårdene er det belægning, affaldsrum, cykelskure og beplantning, der skal fornyes. Her er adgangen smal, og arbejdet skal passe til beboernes hverdag.",
    ],
    services: [
      { slug: "murerarbejde", angle: "Omfugning, facadereparation og fugtskader på teglfacader i etageejendomme." },
      { slug: "malerservice", angle: "Opgange, vinduer og facadedetaljer til ejerforeninger og andelsboliger." },
      { slug: "belaegningsarbejde", angle: "Nye fliser og granit i baggårde, hvor adgangen er smal." },
      { slug: "tomrerarbejde", angle: "Døre, vinduer og indvendigt træarbejde i store lejligheder." },
      { slug: "totalentreprise", angle: "Køkken-, bad- og hovedrenovering i en samlet pakke." },
    ],
    neighbours: ["noerrebro", "frederiksberg", "amager"],
  },
  {
    slug: "vesterbro",
    name: "Vesterbro",
    postcodes: "1700-1800",
    teaser: "Tætbebyggede baggårde og ejendomme, hvor adgang og affald er en del af opgaven.",
    sub: "Renovering, nedrivning og belægning i Vesterbros tætte bykerne og gamle baggårde.",
    intro:
      "Vesterbro er tæt og levende: smalle gader, baggårde med lidt plads og ejendomme fra både 1870'erne og saneringstiden. En opgave her handler lige så meget om logistik som om håndværk. Hvor skal containeren stå, hvordan kommer materialerne op af trappen, og hvornår kan vi støje uden at genere naboerne?",
    localHeading: "Logistik og renovering i den tætte by",
    local: [
      "Mange af byggerierne på Vesterbro skal have ny belægning, nye bad eller en gennemgribende renovering efter år med slid. I ældre ejendomme finder man ofte uventede forhold bag væggene, og derfor beskriver vi i tilbuddet, hvad der er med, og hvad der kan blive tillæg.",
      "Nedrivning af vægge, gamle badeværelser og skillerum er en stor del af vores arbejde i området. Vi sorterer affaldet på stedet, bærer det ud og rengør bagefter, så opgangen er til at bo i hele forløbet.",
      "Baggårdene er ofte fælles. Vi koordinerer med ejerforening og naboer om adgang, containerplacering og arbejdstider, så der ikke opstår konflikter midtvejs.",
    ],
    services: [
      { slug: "demonteringsarbejde", angle: "Nedrivning af vægge, gamle bad og køkkener med sortering og bortkørsel fra femte sal." },
      { slug: "totalentreprise", angle: "Hovedrenovering af lejlighed, hvor vi samler alle fag under ét tilbud." },
      { slug: "rengoringsarbejde", angle: "Byggerengøring og slutrengøring i opgange og lejligheder, der skal afleveres." },
      { slug: "belaegningsarbejde", angle: "Fornyelse af baggårde med fliser, chaussesten og dræn." },
      { slug: "murerarbejde", angle: "Reparation af skorstene, brandmure og facader i ejendomme fra 1800-tallet." },
    ],
    neighbours: ["frederiksberg", "noerrebro", "amager"],
  },
  {
    slug: "noerrebro",
    name: "Nørrebro",
    postcodes: "2200",
    teaser: "Karrébebyggelse, andelsforeninger og mange lejligheder under ombygning.",
    sub: "Håndværkere til Nørrebros karréer, andelsboliger og lejligheder under renovering.",
    intro:
      "Nørrebro er et af byens tætteste kvarterer med lange karréer fra 1880-1910, mange andelsboligforeninger og et højt renoveringstempo. Her er vi ofte inde i hele lejligheder fra køkken til gulve eller udvendigt på gård og facade. Prisen skal give mening for en andelsforening eller en privat ejer, og tidsplanen skal holde.",
    localHeading: "Opgaver i karréerne",
    local: [
      "Mange andelsforeninger på Nørrebro har vedligeholdelsesplaner, hvor facaderne, vinduerne og gården står for tur. Vi laver prissætning efter de poster, bestyrelsen skal sammenligne, og leverer en tidsplan, der kan lægges ind i foreningens plan for året.",
      "I private lejligheder er det typisk nye gulve, vægge, lofter og bad. Gamle bjælkelag og skæve vægge kræver tømrer, der kan rette op uden at gå på kompromis med lydisolering mellem etagerne.",
      "Vi tager også mindre opgaver som ny hoveddør, reparation af trappe i opgangen og maling af loftsrum.",
    ],
    services: [
      { slug: "totalentreprise", angle: "Samlet renovering af lejligheder i karréer, med koordinering af alle fag." },
      { slug: "tomrerarbejde", angle: "Rettelse af skæve vægge og gamle bjælkelag, nye døre og indvendigt træarbejde." },
      { slug: "malerservice", angle: "Maling af opgange, loftsrum og hele lejligheder efter renovering." },
      { slug: "murerarbejde", angle: "Facade- og gårdmure i andelsforeninger, planlagt efter vedligeholdelsesplanen." },
      { slug: "demonteringsarbejde", angle: "Skånsom nedtagning af vægge og lofter i beboede ejendomme." },
    ],
    neighbours: ["oesterbro", "frederiksberg", "vesterbro"],
  },
  {
    slug: "amager",
    name: "Amager",
    postcodes: "2300, 2770 og 2791",
    teaser: "Rækkehuse, villaer og haver nær kysten, og vores eget udgangspunkt i Kastrup.",
    sub: "Anlæg, tømrer og murer til Amagers rækkehuse, villaer og haver. Vi har base i Kastrup.",
    intro:
      "Amager er vores hjemmebane. Vi har adresse i Kastrup, og vi kender kvarterernes huse: rækkehuse og villaer fra 1930-60'erne i Sundbyvester, Tårnby og Dragør, lavt og åbent byggeri tæt på kysten og nyere områder omkring Ørestad. Haven fylder mere her end i den indre by, og vejret fra Øresund sætter spor i både træ, mur og belægning.",
    localHeading: "Huse og haver tæt på vandet",
    local: [
      "Træ og maling slides hurtigere tæt på kysten, hvor vind og salt luft belaster facader og terrasser. Vi anbefaler materialer og behandling, der holder til det, og vi siger det ærligt, hvis en billigere løsning kun holder halvt så længe.",
      "Rækkehusene på Amager har ofte små, men lange haver med terrasse, skur og fliser. Her er opgaverne typisk ny terrasse i træ eller komposit, belægning til indkørsel og afgrænsning mod naboen.",
      "Fordi vi bor tæt på, kan vi komme forbi til besigtigelse hurtigt, og små opgaver er ikke for små. Det er også her, vi har flest tilbagevendende kunder.",
    ],
    services: [
      { slug: "havearbejde", angle: "Nye haver og terrasser til rækkehuse og villaer, med planter der tåler vinden fra Øresund." },
      { slug: "belaegningsarbejde", angle: "Indkørsler, stier og terrasser i fliser og chaussesten." },
      { slug: "tomrerarbejde", angle: "Træterrasser, carporte, skure og udvidelser af rækkehuse." },
      { slug: "murerarbejde", angle: "Reparation af sokkel, skorsten og murværk på huse fra 1930-60'erne." },
      { slug: "malerservice", angle: "Udvendig maling af træværk og facade, der skal holde til vejr og saltluft." },
    ],
    neighbours: ["oesterbro", "vesterbro", "frederiksberg"],
  },
];

export const getArea = (slug: string): Area | undefined => AREAS.find((a) => a.slug === slug);
