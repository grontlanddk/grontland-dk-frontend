/**
 * Tailwind class-string constants. Colors are the app's theme tokens from
 * globals.css (pine / leaf / mist / line); when reusing the module in another
 * project, this file and locales/ are the only presentation edits needed.
 *
 * Sizing mirrors ui/Button.tsx (rounded-full, uppercase, bold) so the consent
 * surfaces read as part of the same design system. The inner column repeats
 * Container's `max-w-7xl px-6 xl:px-8` rather than importing it — the module
 * keeps to relative imports so it stays copy-pasteable.
 */

export const bannerClass =
  "fixed inset-x-0 bottom-0 z-[90] border-t border-line bg-white/95 backdrop-blur-md py-5 shadow-[0_-8px_32px_rgba(31,61,46,0.08)]";

export const bannerInnerClass =
  "mx-auto w-full max-w-7xl px-6 xl:px-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between";

export const bannerTitleClass = "font-sans text-[15px] font-bold text-pine";

export const bannerBodyClass =
  "mt-1 max-w-[720px] font-sans text-[13.5px] leading-[1.55] text-pine/70 [&_a]:text-moss [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-pine";

/* Mobile: two stacked rows — Tilpas on its own row, then Afvis + Accepter
   sharing one full-width row (equal halves). Desktop (lg+): one inline line. */
export const bannerActionsClass =
  "flex shrink-0 flex-col gap-3 lg:flex-row lg:items-center";

export const bannerChoiceRowClass =
  "flex w-full gap-3 lg:w-auto [&>button]:flex-1 lg:[&>button]:flex-none";

/* Buttons: Accepter and Afvis share size, shape and weight — GDPR requires
   rejecting to be as easy and as prominent as accepting. */
export const buttonBaseClass =
  "inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-full px-5 font-sans text-[12px] font-bold uppercase leading-[20px] tracking-[0.2px] transition duration-300 ease-in-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss xl:hover:brightness-110";

export const buttonPrimaryClass = "bg-leaf text-white";

export const buttonSecondaryClass = "bg-pine text-white";

export const buttonGhostClass =
  "border border-pine/25 bg-white text-pine hover:border-pine";

export const overlayClass =
  "fixed inset-0 z-[95] flex items-end justify-center bg-pine/40 p-0 backdrop-blur-[6px] sm:items-center sm:p-6";

export const dialogClass =
  "max-h-[85vh] w-full overflow-y-auto rounded-t-[22px] border border-line bg-white p-6 text-pine sm:max-w-[560px] sm:rounded-[22px] sm:p-7";

export const dialogTitleClass =
  "font-sans text-[22px] font-bold tracking-[-0.01em] text-pine";

export const dialogSubClass = "mt-1 text-[13.5px] leading-[1.5] text-pine/70";

export const categoryRowClass =
  "flex items-start justify-between gap-4 border-t border-line py-4 first:border-t-0";

export const categoryLabelClass = "font-sans text-[14.5px] font-semibold text-pine";

export const categoryDescClass = "mt-0.5 text-[13px] leading-[1.5] text-pine/70";

export const alwaysOnClass =
  "whitespace-nowrap pt-1 font-montserrat text-[10.5px] uppercase tracking-[0.14em] text-moss";

export const dialogFooterClass =
  "mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5";

export const switchTrackClass =
  "relative h-6 w-11 shrink-0 cursor-pointer rounded-full bg-line transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss aria-checked:bg-leaf disabled:cursor-not-allowed disabled:opacity-60";

export const switchThumbClass =
  "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200";

export const switchThumbCheckedClass = "translate-x-5";

/* Footer trigger — matches the footer's white/70 link treatment. */
export const settingsLinkClass =
  "inline-flex h-5 cursor-pointer items-center border-0 bg-transparent p-0 font-sans text-sm leading-5 text-white/70 no-underline transition-colors hover:text-white";
