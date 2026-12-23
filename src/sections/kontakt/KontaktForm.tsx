
import Link from "next/link";
import { Container, Heading, InfoBox, GoogleRating } from "@/components/ui";
import { QuoteModalForm } from "@/components/quote";
import { kontaktCopy } from "@/lib/i18n/copy";
import { getSiteSettings } from "@/lib/sanity/queries";

/* Full-page quote form + direct-contact column. The form reuses the shared
   QuoteModalForm (same fields as the modal — one source of copy/markup).
   Phone + e-mail come from siteSettings (CMS), so editing them in the admin
   updates the contact cards here — not just the footer. */
export async function KontaktForm() {
  const { KONTAKT_FORM, KONTAKT_INFO } = kontaktCopy();
  const settings = await getSiteSettings();
  const infoItems = KONTAKT_INFO.items.map((item) => {
    if (item.label === "Telefon") return { ...item, value: settings.phone, href: settings.phoneHref };
    if (item.label === "E-mail") return { ...item, value: settings.email, href: `mailto:${settings.email}` };
    return item;
  });
  return (
    <section className="bg-white py-16 xl:py-24">
      <Container>
        <div className="grid gap-12 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-16">
          <div>
            <Heading as="h2" size="section">
              {KONTAKT_FORM.h2}
            </Heading>
            <InfoBox variant="mist" className="mt-8 p-6 sm:p-8">
              <QuoteModalForm />
            </InfoBox>
          </div>

          <div className="flex flex-col">
            <Heading as="h2" size="card">
              {KONTAKT_INFO.h2}
            </Heading>
            <ul className="mt-8 flex flex-col gap-3">
              {infoItems.map((item) => (
                <li key={item.label}>
                  <InfoBox variant="light" className="border border-line px-5 py-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-moss">{item.label}</p>
                    {"href" in item && item.href ? (
                      <Link
                        href={item.href}
                        className="mt-1 block text-[16px] font-semibold text-pine transition-colors hover:text-leaf"
                      >
                        {item.value}
                      </Link>
                    ) : (
                      <p className="mt-1 text-[16px] font-semibold text-pine">{item.value}</p>
                    )}
                    {"hint" in item && item.hint && (
                      <p className="mt-1 text-sm font-light text-pine/60">{item.hint}</p>
                    )}
                  </InfoBox>
                </li>
              ))}
            </ul>
            <GoogleRating className="mt-3 self-start" />
            {/* Google Business Profile map — connects the site to the GBP listing
                (trust signal for Google + directions/reviews for visitors). */}
            <div className="relative mt-3 min-h-[260px] flex-1 overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Grønt Land DK på Google Maps — Oberst Kochs Allé 21, 2770 Kastrup"
                src="https://maps.google.com/maps?q=Gr%C3%B8nt%20Land%20DK%2C%20Oberst%20Kochs%20All%C3%A9%2021%2C%202770%20Kastrup&z=15&output=embed"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href="https://maps.google.com/?cid=11745197987800095230"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-pine transition-colors hover:text-leaf"
            >
              Se os på Google Maps
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
