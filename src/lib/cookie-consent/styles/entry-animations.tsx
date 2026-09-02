/**
 * Entry animations as a React-hoisted <style href precedence> tag rather than
 * a CSS module: the consent surfaces hang off the root layout, so a module
 * chunk would become a render-blocking stylesheet on every page for ~500
 * bytes of keyframes. A hoisted style is deduped by React, SSR-inlined into
 * <head> only when a consent surface renders, and costs no request.
 * Layout and colors stay Tailwind classes in classes.ts.
 */

export const consentBannerInClass = "gl-consent-banner-in";
export const consentDialogInClass = "gl-consent-dialog-in";

const CONSENT_ENTRY_CSS = `
.gl-consent-banner-in{animation:gl-consent-slide-up .35s cubic-bezier(.22,1,.36,1) both}
.gl-consent-dialog-in{animation:gl-consent-fade-scale .25s ease-out both}
@keyframes gl-consent-slide-up{from{transform:translateY(24px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes gl-consent-fade-scale{from{transform:scale(.97);opacity:0}to{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){.gl-consent-banner-in,.gl-consent-dialog-in{animation:none}}
`;

export function ConsentEntryCss() {
  return (
    <style href="gl-consent" precedence="gl">
      {CONSENT_ENTRY_CSS}
    </style>
  );
}
