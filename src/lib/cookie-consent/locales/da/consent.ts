/* Danish consent copy. The site is DA-only (the /en routes were stripped —
   see next.config.ts redirects), so this is the single dictionary; add
   siblings under locales/<locale>/ and a resolver if that ever changes. */
export const consentCopyDa = {
  banner: {
    title: "Vi respekterer dit privatliv",
    body: "Vi bruger cookies til statistik og markedsføring for at gøre hjemmesiden bedre. Nødvendige cookies er altid slået til.",
    policyLead: "Læs mere i vores",
    policyLinkLabel: "cookiepolitik",
    accept: "Accepter alle",
    reject: "Afvis alle",
    customise: "Tilpas",
  },
  preferences: {
    title: "Cookieindstillinger",
    sub: "Vælg hvilke cookies vi må bruge. Du kan altid ændre dit valg via “Cookieindstillinger” nederst på siden.",
    save: "Gem valg",
    acceptAll: "Accepter alle",
    rejectAll: "Afvis alle",
    close: "Luk",
    alwaysOn: "Altid aktiv",
    categories: {
      necessary: {
        label: "Nødvendige",
        description:
          "Kræves for at hjemmesiden virker: husker dit cookievalg og holder siden sikker. Kan ikke slås fra.",
      },
      functional: {
        label: "Funktionelle",
        description: "Husker dine præferencer, for eksempel valg i brugerfladen.",
      },
      analytics: {
        label: "Statistik",
        description:
          "Anonym besøgsstatistik, der hjælper os med at forbedre hjemmesiden.",
      },
      marketing: {
        label: "Marketing",
        description:
          "Annoncering og remarketing — måler effekten af vores kampagner og kan bruges til at vise dig vores annoncer andre steder.",
      },
    },
  },
  settingsLink: "Cookieindstillinger",
} as const;

export type ConsentCopy = {
  banner: {
    title: string;
    body: string;
    /** Lead-in of the policy sentence ("Læs mere i vores") — own line on desktop. */
    policyLead: string;
    policyLinkLabel: string;
    accept: string;
    reject: string;
    customise: string;
  };
  preferences: {
    title: string;
    sub: string;
    save: string;
    acceptAll: string;
    rejectAll: string;
    close: string;
    alwaysOn: string;
    categories: Record<
      "necessary" | "functional" | "analytics" | "marketing",
      { label: string; description: string }
    >;
  };
  settingsLink: string;
};
