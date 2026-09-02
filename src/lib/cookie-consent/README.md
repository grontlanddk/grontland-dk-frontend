# cookie-consent

Self-contained GDPR cookie-consent module: Google Consent Mode v2 bootstrap,
banner, preferences dialog, first-party persistence, per-category gating.

Ported from `code-site-solutions` (2026-09-02): locale plumbing removed (this
site is DA-only), Tailwind tokens remapped to the pine/leaf theme.

## Wiring (this project)

1. `<ConsentBootstrap />` — first child of `<body>` in `app/layout.tsx`,
   **before** `<GoogleTagManager />`. Pushes GCM `default=denied` and
   re-applies a returning visitor's stored choice synchronously.
2. `<ConsentProvider>` — wraps `{children}` in the same root layout. Renders
   the banner and the preferences dialog.
3. `<CookieSettingsLink />` — footer, reopens preferences (withdrawal).
4. `<ConsentGate category="…">` — wrap any future non-GTM script/embed.

GTM tags themselves are gated by Consent Mode: GA4 / Pixel run in cookieless
ping mode (or not at all) until the matching category is granted.

## Cookie-policy link

`CONSENT_POLICY_PATH` in `config.ts` is `null` until the site has a cookie
policy page — the banner then renders without the policy sentence rather than
linking to a 404. Set it to the page's path once that page exists.

## Reusing in another project

Copy this folder. Rules that make that work:
- Relative imports only inside the module; deps: React + `next/link`.
- Edit **`config.ts`** only: cookie name, version, TTL, category→GCM mapping,
  policy path, GTM event name.
- Remap Tailwind tokens in `styles/classes.ts` to the target project.
- Replace the dictionary under `locales/`.

## Forcing re-consent

Bump `CONSENT_VERSION` in `config.ts` — stored consent with an older version
parses as null, so banner + default-denied apply again.

## Tests

`npm test` (node:test) covers `core/*` — the GCM mapping, the bootstrap script
shape, and cookie serialisation/validation.
