import type { Metadata } from "next";

import { QuoteModalProvider } from "@/components/quote";
import { Calculator } from "@/components/calculator/Calculator";
import { VariantToggle } from "@/components/calculator/VariantToggle";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/layouts/Footer";
import { Header } from "@/layouts/Header";
import { Container } from "@/components/ui";
import { getPriceCatalog } from "@/lib/catalog";
import { navBreadcrumbs } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/meta";
import { PageHero, CtaBand } from "@/sections/shared";

const META = {
  title: "Prisberegner — beregn prisen på dit projekt | Grønt Land DK",
  description:
    "Beregn et vejledende estimat på havearbejde, belægning, murerarbejde, facade, tømrer- og demonteringsarbejde. Vælg ydelser, angiv mængder, og få et fast tilbud fra Grønt Land DK.",
};

const HERO = {
  label: "Prisberegner",
  title: "Beregn prisen på dit projekt",
  sub: "Vælg ydelser, angiv mængder, og se et vejledende estimat med det samme. Send din beregning, så vender vi tilbage med et fast tilbud inden 24 timer.",
  trustChips: ["Standardpriser · ekskl. moms", "Svar inden 24 timer", "København og Storkøbenhavn"],
};

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    locale: "da",
    path: "/beregner",
    title: META.title,
    description: META.description,
  });
}

export default async function BeregnerPage() {
  const catalog = await getPriceCatalog();

  return (
    <QuoteModalProvider>
      <JsonLd data={navBreadcrumbs("da", "/beregner")} />
      <Header />
      <main className="flex-1">
        <PageHero
          label={HERO.label}
          title={HERO.title}
          sub={HERO.sub}
          trustChips={HERO.trustChips}
        />
        <section className="bg-mist py-14 xl:py-20">
          <Container>
            <div className="mb-8 flex justify-center">
              <VariantToggle current="classic" />
            </div>
            <Calculator catalog={catalog} />
          </Container>
        </section>
        <CtaBand
          h2="Usikker på mængderne?"
          text="Send en kort beskrivelse eller et par billeder af opgaven — så hjælper vi med at vurdere omfanget og giver dig et fast tilbud."
          primary={{ label: "Få et tilbud" }}
          primaryModal
          crosslinks={[
            { label: "Alle ydelser", href: "/ydelser" },
            { label: "Se projekter", href: "/projekter" },
          ]}
        />
      </main>
      <Footer />
    </QuoteModalProvider>
  );
}
