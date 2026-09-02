import { buildBootstrapScript } from "../core/bootstrap-script";

/**
 * Inline GCM v2 bootstrap — MUST render before <GoogleTagManager /> in the
 * root layout. Server component; a plain inline script (not next/script) so
 * it lands in the streamed HTML and executes during parse, i.e. before the
 * `afterInteractive` GTM loader is injected after hydration.
 */
export function ConsentBootstrap() {
  return (
    <script id="consent-gcm" dangerouslySetInnerHTML={{ __html: buildBootstrapScript() }} />
  );
}
