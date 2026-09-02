/** /cookiepolitik — DA legal page.
 *
 *  The cookie table is deliberately described per CATEGORY, not per named
 *  vendor cookie: which tools go into the GTM container is not settled yet,
 *  and a policy naming cookies the site does not set is worse than one
 *  describing what each category is allowed to do. Once the container is
 *  final, replace the generic third-party rows with the actual cookie names
 *  and lifetimes — that is the more precise (and more GDPR-friendly) form.
 *  Keep each row's category matching the Consent Mode signal that gates it
 *  (see lib/cookie-consent/config.ts). */

export const COOKIES_META = {
  title: "Cookiepolitik — Grønt Land DK",
  description:
    "Sådan bruger Grønt Land DK cookies: hvilke kategorier vi sætter, hvor længe de gemmes, og hvordan du giver eller trækker dit samtykke tilbage.",
} as const;

export const COOKIES_HERO = {
  h1: "Cookiepolitik",
  sub: "Denne side forklarer, hvilke cookies grontland.dk bruger, hvad de gør, og hvordan du styrer dit samtykke.",
  updated: "Senest opdateret: 2. september 2026",
} as const;

export const COOKIES_INTRO = {
  h2: "Hvad er cookies?",
  body: [
    "En cookie er en lille tekstfil, som en hjemmeside gemmer i din browser. Den bruges til at huske dine valg, til at få siden til at fungere, og — hvis du giver lov — til at måle hvordan siden bliver brugt.",
    "Vi sætter kun nødvendige cookies, indtil du aktivt har taget stilling. Alt andet kræver dit samtykke, og du kan ændre eller trække det tilbage når som helst.",
  ],
} as const;

export const COOKIES_CONSENT = {
  h2: "Dit samtykke",
  body: [
    "Første gang du besøger siden, viser vi et banner, hvor du kan acceptere alle cookies, afvise alle, eller vælge kategori for kategori. Indtil du vælger, er alle ikke-nødvendige kategorier slået fra.",
    "Dit valg gemmes i en cookie hos os — ikke hos en tredjepart — og gælder i et år. Derefter spørger vi igen. Vi spørger også igen, hvis vi tilføjer en ny kategori eller en ny tjeneste, så du kan tage stilling til den.",
  ],
  withdrawLead: "Du kan til enhver tid ændre eller trække dit samtykke tilbage:",
} as const;

export const COOKIES_CATEGORIES = {
  h2: "Kategorier",
  items: [
    {
      label: "Nødvendige",
      body: "Får siden til at fungere og husker dit cookievalg. De kan ikke slås fra, og de kræver ikke samtykke.",
    },
    {
      label: "Funktionelle",
      body: "Husker dine præferencer, for eksempel valg i brugerfladen. Siden virker uden dem — den husker bare mindre.",
    },
    {
      label: "Statistik",
      body: "Anonym besøgsstatistik: hvilke sider der bliver læst, hvor længe, og hvor besøgende kommer fra. Vi bruger det til at forbedre indholdet.",
    },
    {
      label: "Marketing",
      body: "Annoncering og remarketing. Måler effekten af vores kampagner og kan bruges til at vise dig vores annoncer på andre sider.",
    },
  ],
} as const;

export const COOKIES_TABLE = {
  h2: "Cookies vi bruger",
  note: "Ud over vores egen cookie nedenfor indlæser vi statistik- og marketingværktøjer gennem Google Tag Manager. De sætter først cookies, når du har givet samtykke til den pågældende kategori — uden samtykke kører de i begrænset tilstand uden cookies, eller slet ikke.",
  headers: ["Cookie", "Sat af", "Kategori", "Varighed", "Formål"] as const,
  rows: [
    {
      // Name and lifetime are injected from lib/cookie-consent/config.ts so the
      // table cannot drift from the implementation.
      name: null,
      setBy: "grontland.dk",
      category: "Nødvendige",
      duration: null,
      purpose: "Husker dit cookievalg, så du ikke bliver spurgt ved hvert besøg.",
    },
    {
      name: "Funktionelle cookies",
      setBy: "grontland.dk eller tredjepart",
      category: "Funktionelle",
      duration: "Varierer",
      purpose:
        "Husker dine præferencer, for eksempel valg i brugerfladen, så de holder mellem besøg.",
    },
    {
      name: "Statistikcookies",
      setBy: "Tredjepart via Google Tag Manager",
      category: "Statistik",
      duration: "Op til 2 år",
      purpose:
        "Adskiller besøgende og sessioner, så vi anonymt kan se hvilke sider der bliver læst, og hvor besøgende kommer fra.",
    },
    {
      name: "Marketingcookies",
      setBy: "Tredjepart via Google Tag Manager",
      category: "Marketing",
      duration: "Op til 2 år",
      purpose:
        "Måler om en annonce førte til en henvendelse, og kan bruges til at vise dig vores annoncer på andre hjemmesider og sociale medier.",
    },
  ],
} as const;

export const COOKIES_THIRD_PARTIES = {
  h2: "Tredjeparter og overførsel til tredjelande",
  body: [
    "Vi indlæser vores statistik- og marketingværktøjer gennem Google Tag Manager, der leveres af Google Ireland Limited. Selve Tag Manager sætter ikke cookies til statistik eller markedsføring — det gør de værktøjer, den indlæser, og kun med dit samtykke.",
    "Afhængigt af hvilke værktøjer der er aktive, kan dine oplysninger blive behandlet af leverandører uden for EU/EØS, herunder i USA. Overførslerne sker på grundlag af EU-Kommissionens afgørelser om tilstrækkeligt beskyttelsesniveau eller EU's standardkontraktbestemmelser.",
    "Vi sælger ikke dine oplysninger og deler dem ikke med andre end de leverandører, der er nødvendige for de kategorier, du har givet samtykke til. Opdaterer vi listen over værktøjer, opdaterer vi denne side.",
  ],
} as const;

export const COOKIES_BROWSER = {
  h2: "Sådan sletter du cookies",
  body: "Ud over vores cookiebanner kan du slette og blokere cookies direkte i din browser. Du finder indstillingerne under Indstillinger → Privatliv og sikkerhed i Chrome, Edge, Firefox og Safari. Bemærk, at siden kan holde op med at fungere korrekt, hvis du blokerer alle cookies.",
} as const;

export const COOKIES_RIGHTS = {
  h2: "Dine rettigheder",
  body: [
    "Når vi behandler personoplysninger om dig, har du ret til indsigt i oplysningerne, ret til at få dem rettet eller slettet, ret til at begrænse behandlingen, og ret til at gøre indsigelse. Skriv til os, hvis du vil bruge en af dem.",
    "Er du uenig i, hvordan vi behandler dine oplysninger, kan du klage til Datatilsynet, Carl Jacobsens Vej 35, 2500 Valby — datatilsynet.dk.",
  ],
  contactLead: "Dataansvarlig:",
} as const;
