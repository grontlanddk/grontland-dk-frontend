import type { Metadata } from "next";
import Link from "next/link";

import { Container, Heading } from "@/components/ui";
import { QuoteModalProvider } from "@/components/quote";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/layouts/Footer";
import { Header } from "@/layouts/Header";
import { AREAS } from "@/lib/areas/data";
import { homeCopy, ui } from "@/lib/i18n/copy";
import { breadcrumbs } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/meta";
import { CtaBand, PageHero } from "@/sections/shared";

export function generateMetadata(): Metadata {
  return pageMetadata({
    locale: "da",
    path: "/omraader",
    title: "Områder vi dækker i København | Grønt Land DK",
    description:
      "Murer, tømrer, maler og anlæg i Frederiksberg, Østerbro, Vesterbro, Nørrebro og Amager. Se hvad vi laver i dit kvarter, og få svar inden 24 timer.",
  });
}

export default function AreasHubPage() {
  const t = ui();
  const homeLabel = homeCopy().NAV_MENU[0].label;

  return (
    <QuoteModalProvider>
      <JsonLd
        data={breadcrumbs(
          [
            { name: homeLabel, path: "/" },
            { name: "Områder", path: "/omraader" },
          ],
          "da",
        )}
      />
      <Header />
      <main className="flex-1">
        <Breadcrumbs items={[{ name: homeLabel, href: "/" }, { name: "Områder" }]} />
        <PageHero
          title="Områder vi dækker"
          sub="Vi har base i Kastrup og arbejder i hele København og på Frederiksberg. Vælg dit kvarter og se, hvilke opgaver vi oftest løser der."
          ctas={[{ label: t.getQuote, modal: true }]}
        />
        <section className="bg-white py-12 xl:py-16">
          <Container>
            <Heading as="h2" className="mb-8">
              Vælg dit kvarter
            </Heading>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {AREAS.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/omraader/${a.slug}`}
                    className="flex h-full flex-col rounded-[20px] border border-pine/15 p-6 transition-colors hover:border-leaf"
                  >
                    <span className="mb-2 font-display text-xl font-bold uppercase text-pine">
                      {a.name}
                    </span>
                    <span className="font-light leading-snug text-pine/80">{a.teaser}</span>
                    <span className="mt-4 text-sm font-bold text-moss">Se ydelser i {a.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
        <CtaBand
          h2={t.serviceCtaH2}
          text={t.serviceCtaText}
          primary={{ label: t.getQuote }}
          primaryModal
          calc={{ label: "Beregn din renovering", href: "/beregner" }}
          crosslinks={[{ label: t.allServices, href: "/ydelser" }]}
        />
      </main>
      <Footer />
    </QuoteModalProvider>
  );
}
