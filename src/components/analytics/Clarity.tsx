import Script from "next/script";

/** Microsoft Clarity project id (GRØNT LAND DK). */
const CLARITY_PROJECT_ID = "zmraa0ko1t";

/**
 * Microsoft Clarity — heatmaps + session recordings.
 *
 * Rendered only on Vercel deployments (production + preview), never during
 * local `next dev`, so the client's Clarity project isn't polluted by
 * developer sessions. Loaded with `afterInteractive` so it never blocks
 * first paint.
 */
export function Clarity() {
  const env = process.env.VERCEL_ENV;
  if (env !== "production" && env !== "preview") return null;

  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
    </Script>
  );
}
