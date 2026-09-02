import Script from "next/script";

/* Google Tag Manager container loader.

   Rendered once from the root layout as the first child of <body>: the
   <noscript> iframe must sit there per GTM's install snippet, and the loader
   <Script> is hoisted into <head> by next/script regardless of where it is
   declared in the tree.

   `afterInteractive` is the strategy Next recommends for tag managers — the
   inline bootstrap still runs during hydration, well before any user
   interaction, but it never blocks first paint the way `beforeInteractive`
   would. */

/** Container ID, supplied per-environment (set in the Vercel project envs).
    Inlined at build time, so changing it needs a redeploy. Unset — local dev
    without the var, or a deploy that has not been given one — renders nothing
    at all rather than requesting a bogus container. */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

export function GoogleTagManager() {
  if (!GTM_ID) return null;
  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
        />
      </noscript>
    </>
  );
}
