import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container, Heading } from "@/components/ui";
import { QuoteModalProvider } from "@/components/quote";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/layouts/Footer";
import { Header } from "@/layouts/Header";
import { AREAS, SERVICE_LABELS, getArea } from "@/lib/areas/data";
import { homeCopy, ui } from "@/lib/i18n/copy";
import { breadcrumbs, localBusiness } from "@/lib/seo/jsonld";
import { SITE_URL, pageMetadata } from "@/lib/seo/meta";
import { getSiteSettings } from "@/lib/sanity/queries";
import { CtaBand, PageHero } from "@/sections/shared";

type PageProps = { params: Promise<{ bydel: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ bydel: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { bydel } = await params;
  const a = getArea(bydel);
  if (!a) return { title: "Områder | Grønt Land DK" };
  return pageMetadata({
    locale: "da",
    path: `/omraader/${a.slug}`,
    title: `Håndværker i ${a.name} — murer, tømrer & anlæg | Grønt Land DK`,
    description: `Murer, tømrer, maler og anlægsgartner i ${a.name}. Gratis tilbud på din renovering, og vi svarer inden 24 timer.`,
  });
}

export default async function AreaPage({ params }: PageProps) {
  const { bydel } = await params;
  const a = getArea(bydel);
  if (!a) notFound();
  const t = ui();
  const homeLabel = homeCopy().NAV_MENU[0].label;
  const settings = await getSiteSettings();
  const url = `${SITE_URL}/omraader/${a.slug}`;
  const neighbours = a.neighbours.map((s) => getArea(s)).filter((n) => !!n);

  return (
    <QuoteModalProvider>
      <JsonLd
        data={[
          {
            ...localBusiness(settings),
            "@id": `${url}#business`,
            url,
            areaServed: { "@type": "Place", name: `${a.name}, København` },
          },
          breadcrumbs(
            [
              { name: homeLabel, path: "/" },
              { name: "Områder", path: "/omraader" },
              { name: a.name, path: `/omraader/${a.slug}` },
            ],
            "da",
          ),
        ]}
      />
      <Header />
      <main className="flex-1">
        <Breadcrumbs
          items={[
            { name: homeLabel, href: "/" },
            { name: "Områder", href: "/omraader" },
            { name: a.name },
          ]}
        />
        <PageHero
          title={`Håndværker i ${a.name}`}
          sub={a.sub}
          ctas={[{ label: t.getQuote, modal: true }]}
          trustChips={["Svar inden 24 timer", `Postnr. ${a.postcodes}`, "Gratis tilbud"]}
        />

        <section className="bg-white py-12 xl:py-16">
          <Container>
            <p className="max-w-[760px] text-lg font-light leading-relaxed text-pine">{a.intro}</p>
          </Container>
        </section>

        <section className="bg-white pb-12 xl:pb-16">
          <Container>
            <Heading as="h2" className="mb-8 max-w-[760px]">
              Ydelser, vi udfører i {a.name}
            </Heading>
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {a.services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/ydelser/${s.slug}`}
                    className="flex h-full flex-col rounded-[20px] border border-pine/15 p-6 transition-colors hover:border-leaf"
                  >
                    <span className="mb-2 font-display text-xl font-bold uppercase text-pine">
                      {SERVICE_LABELS[s.slug]}
                    </span>
                    <span className="font-light leading-snug text-pine/80">{s.angle}</span>
                    <span className="mt-4 text-sm font-bold text-moss">Læs mere om ydelsen</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section className="bg-white pb-12 xl:pb-16">
          <Container>
            <Heading as="h2" className="mb-6 max-w-[760px]">
              {a.localHeading}
            </Heading>
            <div className="max-w-[760px] space-y-4 font-light leading-relaxed text-pine">
              {a.local.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white pb-12 xl:pb-16">
          <Container>
            <div className="grid gap-8 rounded-[20px] bg-leaf/12 p-8 md:grid-cols-2">
              <div>
                <Heading as="h2" className="mb-4">
                  Lokal hjælp til {a.name}
                </Heading>
                <p className="font-light leading-relaxed text-pine">
                  Vi kommer ud til besigtigelse i {a.name}, giver et skriftligt tilbud og svarer
                  inden 24 timer på hverdage.
                </p>
              </div>
              <dl className="space-y-1 text-pine">
                <div>
                  <dt className="inline font-bold">Firma: </dt>
                  <dd className="inline">Grønt Land DK, CVR {settings.cvr}</dd>
                </div>
                <div>
                  <dt className="inline font-bold">Adresse: </dt>
                  <dd className="inline">Oberst Kochs Allé 21, 2770 Kastrup</dd>
                </div>
                <div>
                  <dt className="inline font-bold">Telefon: </dt>
                  <dd className="inline">
                    <a href={settings.phoneHref} className="underline">
                      {settings.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="inline font-bold">E-mail: </dt>
                  <dd className="inline">
                    <a href={`mailto:${settings.email}`} className="underline">
                      {settings.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="inline font-bold">Område: </dt>
                  <dd className="inline">{a.name} og resten af {settings.area}</dd>
                </div>
              </dl>
            </div>
          </Container>
        </section>

        {neighbours.length > 0 && (
          <section className="bg-white pb-12 xl:pb-16">
            <Container>
              <Heading as="h2" className="mb-6">
                Vi arbejder også i nærheden
              </Heading>
              <ul className="flex flex-wrap gap-3">
                {neighbours.map((n) => (
                  <li key={n!.slug}>
                    <Link
                      href={`/omraader/${n!.slug}`}
                      className="inline-block rounded-full border border-pine/20 px-5 py-2 font-medium text-pine hover:border-leaf"
                    >
                      {n!.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/omraader"
                    className="inline-block rounded-full px-5 py-2 font-medium text-moss underline"
                  >
                    Alle områder
                  </Link>
                </li>
              </ul>
            </Container>
          </section>
        )}

        <CtaBand
          h2={`Skal vi give et tilbud i ${a.name}?`}
          text={t.serviceCtaText}
          primary={{ label: t.getQuote }}
          primaryModal
          calc={{ label: "Beregn din renovering", href: "/beregner" }}
          crosslinks={[
            { label: t.allServices, href: "/ydelser" },
            { label: t.seeProjects, href: "/projekter" },
          ]}
        />
      </main>
      <Footer />
    </QuoteModalProvider>
  );
}
