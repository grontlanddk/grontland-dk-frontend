/**
 * DA copy resolvers for the "local" pages (home, om-os, kontakt, private,
 * entreprenorer) whose copy stays in constants. CMS-driven pages read
 * plain DA strings via GROQ (lib/sanity/queries.ts).
 */
import * as home from "@/constants/home";
import * as om from "@/constants/om";
import * as kontakt from "@/constants/kontakt";
import * as privateC from "@/constants/privatePage";
import * as b2b from "@/constants/b2b";
import * as cookies from "@/constants/cookiepolitik";
import { PROJECTS_LIST, PROJECT_CATEGORY_LABEL } from "@/constants/projects";

export function homeCopy() {
  return {
    NAV_MENU: home.NAV_MENU,
    SERVICES_MENU: home.SERVICES_MENU,
    FOOTER: home.FOOTER,
    HERO: home.HERO,
    AUDIENCES: home.AUDIENCES,
    ONETEAM: home.ONETEAM,
    SERVICES: home.SERVICES,
    PROCESS: home.PROCESS,
    MARQUEE_WORDS: home.MARQUEE_WORDS,
    GALLERY: home.GALLERY,
    ABOUT: home.ABOUT,
    SEOTEXT: home.SEOTEXT,
    FAQ: home.FAQ,
    QUOTE_FORM: home.QUOTE_FORM,
  };
}

export function omCopy() {
  return {
    OM_META: om.OM_META,
    OM_HERO: om.OM_HERO,
    OM_INTRO: om.OM_INTRO,
    OM_VALUES: om.OM_VALUES,
    OM_TEAM: om.OM_TEAM,
    OM_ONEPLAN: om.OM_ONEPLAN,
    OM_GALLERY: om.OM_GALLERY,
    OM_CTA: om.OM_CTA,
  };
}

export function kontaktCopy() {
  return {
    KONTAKT_META: kontakt.KONTAKT_META,
    KONTAKT_HERO: kontakt.KONTAKT_HERO,
    KONTAKT_FORM: kontakt.KONTAKT_FORM,
    KONTAKT_INFO: kontakt.KONTAKT_INFO,
    KONTAKT_STEPS: kontakt.KONTAKT_STEPS,
    KONTAKT_AUDIENCES: kontakt.KONTAKT_AUDIENCES,
  };
}

export function privateCopy() {
  return {
    PRIVATE_META: privateC.PRIVATE_META,
    PRIVATE_HERO: privateC.PRIVATE_HERO,
    PRIVATE_SERVICES: privateC.PRIVATE_SERVICES,
    PRIVATE_PROJECTS: privateC.PRIVATE_PROJECTS,
    PRIVATE_ONE_TEAM: privateC.PRIVATE_ONE_TEAM,
    PRIVATE_PROCESS: privateC.PRIVATE_PROCESS,
    PRIVATE_REVIEWS: privateC.PRIVATE_REVIEWS,
    PRIVATE_FAQ: privateC.PRIVATE_FAQ,
    PRIVATE_CTA: privateC.PRIVATE_CTA,
  };
}

export function b2bCopy() {
  return {
    B2B_META: b2b.B2B_META,
    B2B_HERO: b2b.B2B_HERO,
    B2B_SCENARIOS: b2b.B2B_SCENARIOS,
    B2B_SERVICES: b2b.B2B_SERVICES,
    B2B_WHY: b2b.B2B_WHY,
    B2B_PROJECTS: b2b.B2B_PROJECTS,
    B2B_MODEL: b2b.B2B_MODEL,
    B2B_CTA: b2b.B2B_CTA,
  };
}

export function projectsCopy() {
  return {
    PROJECTS_LIST,
    PROJECT_CATEGORY_LABEL,
  };
}

/* Fixed UI labels for the CMS-driven pages (service + project detail) and the
   shared CtaBand phone button — strings that live in code, not the CMS. */
const UI = {
  callPrefix: "Ring",
  servicesLabel: "Ydelser",
  getQuote: "Få et tilbud",
  seeProjects: "Se projekter",
  startMessage: "Start med en kort besked",
  serviceCasesH2: "Det har vi lavet",
  galleryStripH2: "Billeder fra opgaverne",
  openGallery: "Åbn hele galleriet",
  allServices: "Alle ydelser",
  serviceCtaH2: "Skal vi give et tilbud på din opgave?",
  serviceCtaText:
    "Send en kort beskrivelse og gerne et par billeder. Vi vurderer opgaven og vender tilbage inden 24 timer.",
  projectAboutH2: "Om projektet",
  projectWorkH3: "Opgaven omfattede",
  projectResultH2: "Resultat",
  projectFocusH3: "Fokus i udførelsen",
  projectGalleryH2: "Galleri",
  projectReviewsH2: "Kundens ord",
  projectReviewQuote:
    "Grønt Land DK leverede et gennemført stykke arbejde — tydelig kommunikation, aftalte tidsplaner blev holdt, og resultatet står skarpt. Vi anbefaler dem gerne.",
  projectReviewName: "Kunde (placeholder)",
  projectReviewMeta: "Privatkunde · Storkøbenhavn",
  projectRelatedH2: "Andre projekter",
} as const;

export function ui() {
  return UI;
}

export function cookiesCopy() {
  return {
    COOKIES_META: cookies.COOKIES_META,
    COOKIES_HERO: cookies.COOKIES_HERO,
    COOKIES_INTRO: cookies.COOKIES_INTRO,
    COOKIES_CONSENT: cookies.COOKIES_CONSENT,
    COOKIES_CATEGORIES: cookies.COOKIES_CATEGORIES,
    COOKIES_TABLE: cookies.COOKIES_TABLE,
    COOKIES_THIRD_PARTIES: cookies.COOKIES_THIRD_PARTIES,
    COOKIES_BROWSER: cookies.COOKIES_BROWSER,
    COOKIES_RIGHTS: cookies.COOKIES_RIGHTS,
  };
}
