import type { Metadata } from "next";

import { QuoteModalProvider } from "@/components/quote";
import { Container, Heading } from "@/components/ui";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/layouts/Footer";
import { Header } from "@/layouts/Header";
import { CookieSettingsLink } from "@/lib/cookie-consent";
import { CONSENT_COOKIE, CONSENT_TTL_DAYS } from "@/lib/cookie-consent/config";
import { cookiesCopy } from "@/lib/i18n/copy";
import { getSiteSettings } from "@/lib/sanity/queries";
import { navBreadcrumbs } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { COOKIES_META } = cookiesCopy();
  return pageMetadata({
    locale: "da",
    path: "/cookiepolitik",
    title: COOKIES_META.title,
    description: COOKIES_META.description,
  });
}

const proseClass = "mt-3 max-w-[760px] text-[15px] leading-[1.7] text-pine/80";
const sectionH2Class = "mt-12 first:mt-0";

/* /cookiepolitik — the policy the consent banner links to. Plain prose page:
   no hero photo, no CTA band, so it reads as the legal document it is. */
export default async function CookiePolitikPage() {
  const c = cookiesCopy();
  const s = await getSiteSettings();

  return (
    // Header's quote CTA opens the modal, so the provider is required here too.
    <QuoteModalProvider>
      <JsonLd data={navBreadcrumbs("da", "/cookiepolitik")} />
      <Header />
      <main className="flex-1">
        <section className="bg-white py-14 xl:py-20">
          <Container>
            <Heading as="h1" size="hero">
              {c.COOKIES_HERO.h1}
            </Heading>
            <p className="mt-5 max-w-[760px] border-l-2 border-leaf pl-4 text-[16px] leading-[1.6] text-pine/80">
              {c.COOKIES_HERO.sub}
            </p>
            <p className="mt-4 text-[13px] text-pine/50">{c.COOKIES_HERO.updated}</p>
          </Container>
        </section>

        <section className="bg-mist py-14 xl:py-20">
          <Container>
            <div className={sectionH2Class}>
              <Heading as="h2" size="card">
                {c.COOKIES_INTRO.h2}
              </Heading>
              {c.COOKIES_INTRO.body.map((p) => (
                <p key={p} className={proseClass}>
                  {p}
                </p>
              ))}
            </div>

            <div className={sectionH2Class}>
              <Heading as="h2" size="card">
                {c.COOKIES_CONSENT.h2}
              </Heading>
              {c.COOKIES_CONSENT.body.map((p) => (
                <p key={p} className={proseClass}>
                  {p}
                </p>
              ))}
              <p className={proseClass}>
                {c.COOKIES_CONSENT.withdrawLead}{" "}
                <CookieSettingsLink className="font-semibold text-moss underline underline-offset-4 hover:text-pine" />
              </p>
            </div>

            <div className={sectionH2Class}>
              <Heading as="h2" size="card">
                {c.COOKIES_CATEGORIES.h2}
              </Heading>
              <dl className="mt-4 max-w-[760px]">
                {c.COOKIES_CATEGORIES.items.map((item) => (
                  <div key={item.label} className="border-t border-line py-4 first:border-t-0">
                    <dt className="text-[15px] font-semibold text-pine">{item.label}</dt>
                    <dd className="mt-1 text-[15px] leading-[1.7] text-pine/80">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={sectionH2Class}>
              <Heading as="h2" size="card">
                {c.COOKIES_TABLE.h2}
              </Heading>
              <p className={proseClass}>{c.COOKIES_TABLE.note}</p>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-line">
                      {c.COOKIES_TABLE.headers.map((h) => (
                        <th
                          key={h}
                          scope="col"
                          className="py-3 pr-4 font-montserrat text-[11px] uppercase tracking-[0.12em] text-moss"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {c.COOKIES_TABLE.rows.map((row) => (
                      <tr key={row.setBy + row.purpose} className="border-b border-line align-top">
                        <td className="py-3 pr-4 font-mono text-[13px] text-pine">
                          {row.name ?? CONSENT_COOKIE}
                        </td>
                        <td className="py-3 pr-4 text-pine/80">{row.setBy}</td>
                        <td className="py-3 pr-4 text-pine/80">{row.category}</td>
                        <td className="py-3 pr-4 whitespace-nowrap text-pine/80">
                          {row.duration ?? `${CONSENT_TTL_DAYS} dage`}
                        </td>
                        <td className="py-3 text-pine/80">{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={sectionH2Class}>
              <Heading as="h2" size="card">
                {c.COOKIES_THIRD_PARTIES.h2}
              </Heading>
              {c.COOKIES_THIRD_PARTIES.body.map((p) => (
                <p key={p} className={proseClass}>
                  {p}
                </p>
              ))}
            </div>

            <div className={sectionH2Class}>
              <Heading as="h2" size="card">
                {c.COOKIES_BROWSER.h2}
              </Heading>
              <p className={proseClass}>{c.COOKIES_BROWSER.body}</p>
            </div>

            <div className={sectionH2Class}>
              <Heading as="h2" size="card">
                {c.COOKIES_RIGHTS.h2}
              </Heading>
              {c.COOKIES_RIGHTS.body.map((p) => (
                <p key={p} className={proseClass}>
                  {p}
                </p>
              ))}
              <p className={proseClass}>
                {c.COOKIES_RIGHTS.contactLead} Grønt Land DK, CVR {s.cvr} —{" "}
                <a
                  href={`mailto:${s.email}`}
                  className="text-moss underline underline-offset-4 hover:text-pine"
                >
                  {s.email}
                </a>{" "}
                —{" "}
                <a
                  href={s.phoneHref}
                  className="text-moss underline underline-offset-4 hover:text-pine"
                >
                  {s.phone}
                </a>
              </p>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </QuoteModalProvider>
  );
}
