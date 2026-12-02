import type { Metadata } from "next";

import { QuoteModalProvider } from "@/components/quote";
import { CalculatorPro } from "@/components/calculator/CalculatorPro";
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
  title: "Prisberegner (nyt design) — beregn dit projekt | Grønt Land DK",
  description:
    "Beregn et vejledende estimat på havearbejde, belægning, murerarbejde, facade, tømrer- og demonteringsarbejde. Tryk, vælg mængde, få et fast tilbud fra Grønt Land DK.",
};

const HERO = {
  label: "Prisberegner",
  title: "Hvad koster dit projekt?",
  sub: "Tryk på de ydelser, du har brug for, og vælg mængden. Estimatet opdateres med det samme — send det, så vender vi tilbage med et fast tilbud inden 24 timer.",
  trustChips: ["Standardpriser · ekskl. moms", "Svar inden 24 timer", "København og Storkøbenhavn"],
};

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    locale: "da",
    path: "/beregner-pro",
    title: META.title,
    description: META.description,
  });
}

export default async function BeregnerProPage() {
  const catalog = await getPriceCatalog();

  return (
    <QuoteModalProvider>
      <JsonLd data={navBreadcrumbs("da", "/beregner-pro")} />
      <Header />
      <main className="flex-1">
        <PageHero label={HERO.label} title={HERO.title} sub={HERO.sub} trustChips={HERO.trustChips} />
        <section className="bg-mist py-10 xl:py-14">
          <Container>
            <div className="mb-8 flex justify-center">
              <VariantToggle current="pro" />
            </div>
            <CalculatorPro catalog={catalog} />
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
