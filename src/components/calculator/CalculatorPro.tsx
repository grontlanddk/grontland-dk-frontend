"use client";

import { useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Button } from "@/components/ui";
import {
  UNIT_LABEL,
  UNIT_PER_LABEL,
  formatDkk,
  groupPrices,
  type PriceCatalog,
  type ServicePrice,
} from "@/lib/catalog";
import { cn } from "@/util/cn";

import { useCountUp } from "./useCountUp";

/* ------------------------------------------------------------------ copy */
const COPY = {
  totalLabel: "Dit estimat",
  vat: "ekskl. moms",
  empty: "Tryk på en ydelse for at begynde",
  itemsBar: (n: number) => (n === 1 ? "1 ydelse valgt" : `${n} ydelser valgt`),
  seeQuote: "Få tilbud",
  add: "Tilføj",
  added: "Tilføjet",
  amount: "Mængde",
  remove: "Fjern",
  ekesklTitle: "Ikke inkluderet i estimatet",
  disclaimer: "Vejledende pris ud fra standardsatser. Du får et fast tilbud efter en kort gennemgang.",
  formTitle: "Få et fast tilbud",
  formSub: "Vi sender din beregning med og vender tilbage inden 24 timer.",
  fields: { name: "Navn", phone: "Telefon", email: "E-mail", message: "Besked (valgfri)" },
  submit: "Send min beregning",
  sending: "Sender…",
  needItems: "Vælg mindst én ydelse",
  successTitle: "Tak — beregningen er modtaget",
  successBody: "Vi vender tilbage med et fast tilbud inden 24 timer.",
  errGeneric: "Noget gik galt. Prøv igen, eller ring 91 70 01 03.",
  errUnavailable: "Kan ikke sendes lige nu. Ring 91 70 01 03, eller skriv til grontlanddk@gmail.com.",
  summaryHeading: "Oversigt",
  categoryHint: "Vælg et fagområde",
};

/* Sensible defaults + quick presets per unit, so most users never touch a stepper. */
const UNIT_CFG: Record<ServicePrice["unit"], { def: number; max: number; presets: number[] }> = {
  m2: { def: 20, max: 300, presets: [10, 25, 50, 100] },
  lbm: { def: 10, max: 150, presets: [5, 10, 25, 50] },
  stk: { def: 1, max: 20, presets: [1, 2, 3, 5] },
  time: { def: 4, max: 40, presets: [2, 4, 8, 16] },
};

const inputClass =
  "h-12 w-full rounded-2xl border border-line bg-white px-4 text-[15px] text-pine outline-none transition-colors placeholder:text-pine/40 focus:border-leaf";
const labelClass = "mb-1.5 block text-sm font-semibold text-pine";
const errorClass = "mt-1 text-xs text-red-700";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Angiv dit navn"),
  phone: z.string().trim().min(1, "Angiv dit telefonnummer"),
  email: z.email("Angiv en gyldig e-mail"),
  message: z.string().trim().max(2000, "Beskeden er for lang"),
  website: z.string(),
});
type ContactInput = z.infer<typeof contactSchema>;
type SelectedLine = ServicePrice & { qty: number; lineTotal: number };

const fmtQty = (n: number) => new Intl.NumberFormat("da-DK", { maximumFractionDigits: 2 }).format(n);

/* ------------------------------------------------------------- service card */
function ServiceCard({
  p,
  qty,
  onChange,
}: {
  p: ServicePrice;
  qty: number;
  onChange: (slug: string, v: number) => void;
}) {
  const active = qty > 0;
  const cfg = UNIT_CFG[p.unit];
  const [draft, setDraft] = useState(String(qty || cfg.def));
  const [prev, setPrev] = useState(qty);
  if (qty !== prev) {
    setPrev(qty);
    if (qty > 0) setDraft(String(qty));
  }

  const commit = (raw: string) => {
    setDraft(raw);
    const n = parseFloat(raw.replace(",", "."));
    onChange(p.slug, Number.isFinite(n) && n > 0 ? n : 0);
  };

  return (
    <div
      className={cn(
        "group overflow-hidden rounded-[22px] border transition-all duration-300",
        active
          ? "border-leaf/70 bg-gradient-to-b from-leaf/[0.08] to-transparent shadow-[0_14px_40px_-22px_rgba(47,111,87,0.65)]"
          : "border-line bg-white xl:hover:-translate-y-0.5 xl:hover:border-moss/50 xl:hover:shadow-[0_14px_40px_-26px_rgba(31,61,46,0.45)]",
      )}
    >
      {/* header — whole row is the add/affordance when inactive */}
      <button
        type="button"
        onClick={() => !active && onChange(p.slug, cfg.def)}
        disabled={active}
        className={cn(
          "flex w-full items-center gap-4 p-4 text-left sm:p-5",
          !active && "cursor-pointer",
        )}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-[15px] font-semibold leading-snug text-pine">{p.titleDa}</h4>
            {p.tillaeg && (
              <span className="rounded-full bg-moss/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-moss">
                Tillæg
              </span>
            )}
          </div>
          {p.descriptionDa && (
            <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-pine/55">{p.descriptionDa}</p>
          )}
          <p className="mt-1.5 font-mono text-[13px] font-semibold text-moss">
            {formatDkk(p.priceDkk)}{" "}
            <span className="font-sans font-normal text-pine/45">/ {UNIT_LABEL[p.unit]}</span>
          </p>
        </div>

        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-full transition-all duration-300",
            active
              ? "bg-leaf text-white"
              : "bg-mist text-moss group-hover:bg-leaf group-hover:text-white",
          )}
          aria-hidden
        >
          {active ? (
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <span className="text-2xl leading-none">+</span>
          )}
        </span>
      </button>

      {/* amount controls — revealed when active */}
      <div
        className={cn(
          "grid transition-all duration-300 ease-out",
          active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="border-t border-leaf/20 px-4 pb-4 pt-3.5 sm:px-5">
            <div className="flex items-end justify-between gap-4">
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-pine/45">
                  {COPY.amount}
                </span>
                <span className="inline-flex items-baseline gap-1.5">
                  <input
                    inputMode={p.unit === "stk" ? "numeric" : "decimal"}
                    value={draft}
                    onChange={(e) => commit(e.target.value)}
                    className="w-16 rounded-lg bg-transparent text-2xl font-extrabold text-pine outline-none focus:bg-mist"
                    aria-label={`${COPY.amount} i ${UNIT_PER_LABEL[p.unit]}`}
                  />
                  <span className="text-sm font-semibold text-pine/50">{UNIT_LABEL[p.unit]}</span>
                </span>
              </label>
              <div className="text-right">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-pine/45">
                  Linjepris
                </span>
                <span className="font-mono text-xl font-extrabold text-moss">
                  {formatDkk((qty || 0) * p.priceDkk)}
                </span>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={cfg.max}
              step={1}
              value={Math.min(qty, cfg.max)}
              onChange={(e) => commit(e.target.value)}
              className="mt-3 w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-leaf [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-line [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-line [&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-leaf [&::-webkit-slider-thumb]:shadow-[0_2px_6px_rgba(47,111,87,0.5)]"
              aria-label={`Juster mængde for ${p.titleDa}`}
            />

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {cfg.presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => commit(String(preset))}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[13px] font-semibold transition-colors",
                    qty === preset
                      ? "border-leaf bg-leaf/15 text-moss"
                      : "border-line text-pine/60 xl:hover:border-moss/50",
                  )}
                >
                  {preset} {UNIT_LABEL[p.unit]}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onChange(p.slug, 0)}
                className="ml-auto text-[13px] font-semibold text-pine/45 underline underline-offset-2 transition-colors xl:hover:text-red-600"
              >
                {COPY.remove}
              </button>
            </div>

            {p.ekskl && (
              <p className="mt-2.5 text-[12px] text-pine/45">
                <span className="font-semibold">Ekskl.:</span> {p.ekskl}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- lead form */
function LeadForm({
  lines,
  total,
  ekskl,
}: {
  lines: SelectedLine[];
  total: number;
  ekskl: string[];
}) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [succeeded, setSucceeded] = useState(false);
  const hasItems = lines.length > 0;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "", website: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/calculator-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          phone: data.phone,
          email: data.email,
          message: data.message,
          website: data.website,
          total,
          ekskl,
          items: lines.map((l) => ({
            titleDa: l.titleDa,
            unit: l.unit,
            qty: l.qty,
            priceDkk: l.priceDkk,
            lineTotal: l.lineTotal,
            tillaeg: l.tillaeg ?? false,
          })),
        }),
      });
      let payload: { ok?: boolean; error?: string } = {};
      try {
        payload = (await res.json()) as { ok?: boolean; error?: string };
      } catch {
        /* ignore */
      }
      if (res.ok && payload.ok !== false) return setSucceeded(true);
      if (res.status === 503 || payload.error === "unavailable") return setSubmitError(COPY.errUnavailable);
      setSubmitError(COPY.errGeneric);
    } catch {
      setSubmitError(COPY.errGeneric);
    }
  });

  if (succeeded) {
    return (
      <div className="rounded-2xl bg-leaf/10 px-5 py-6 text-center">
        <p className="text-lg font-bold text-pine">{COPY.successTitle}</p>
        <p className="mt-1 text-sm text-pine/65">{COPY.successBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <h3 className="text-xl font-bold text-pine">{COPY.formTitle}</h3>
      <p className="mb-4 mt-1 text-sm text-pine/55">{COPY.formSub}</p>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        {...register("website")}
      />
      <div className="space-y-3">
        <label className="block">
          <span className={labelClass}>{COPY.fields.name}</span>
          <input type="text" autoComplete="name" className={inputClass} {...register("name")} />
          {errors.name && <p className={errorClass}>{errors.name.message}</p>}
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className={labelClass}>{COPY.fields.phone}</span>
            <input type="tel" autoComplete="tel" className={inputClass} {...register("phone")} />
            {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
          </label>
          <label className="block">
            <span className={labelClass}>{COPY.fields.email}</span>
            <input type="email" autoComplete="email" className={inputClass} {...register("email")} />
            {errors.email && <p className={errorClass}>{errors.email.message}</p>}
          </label>
        </div>
        <label className="block">
          <span className={labelClass}>{COPY.fields.message}</span>
          <textarea className={cn(inputClass, "h-24 resize-none py-3")} {...register("message")} />
          {errors.message && <p className={errorClass}>{errors.message.message}</p>}
        </label>
      </div>
      {submitError && (
        <p className="mt-3 text-center text-sm text-red-700" role="alert">
          {submitError}
        </p>
      )}
      <div className="mt-4">
        <Button type="submit" variant="leaf" size="lg" className="w-full" disabled={isSubmitting || !hasItems}>
          {isSubmitting ? COPY.sending : hasItems ? COPY.submit : COPY.needItems}
        </Button>
      </div>
    </form>
  );
}

/* --------------------------------------------------------------------- root */
export function CalculatorPro({ catalog }: { catalog: PriceCatalog }) {
  const categories = useMemo(
    () => [...catalog.categories].sort((a, b) => a.order - b.order),
    [catalog.categories],
  );
  const [qty, setQty] = useState<Record<string, number>>({});
  const [activeCat, setActiveCat] = useState(categories[0]?.slug ?? "");
  const summaryRef = useRef<HTMLDivElement>(null);

  const byCategory = useMemo(() => {
    const map = new Map<string, ServicePrice[]>();
    for (const p of [...catalog.prices].sort((a, b) => a.order - b.order)) {
      if (!map.has(p.category)) map.set(p.category, []);
      map.get(p.category)!.push(p);
    }
    return map;
  }, [catalog.prices]);

  const setQuantity = (slug: string, v: number) =>
    setQty((prev) => {
      const next = { ...prev };
      if (v <= 0) delete next[slug];
      else next[slug] = v;
      return next;
    });

  const lines: SelectedLine[] = useMemo(() => {
    const out: SelectedLine[] = [];
    for (const p of catalog.prices) {
      const q = qty[p.slug];
      if (q && q > 0) out.push({ ...p, qty: q, lineTotal: Math.round(q * p.priceDkk) });
    }
    return out;
  }, [qty, catalog.prices]);

  const total = useMemo(() => lines.reduce((s, l) => s + l.lineTotal, 0), [lines]);
  const ekskl = useMemo(() => {
    const set = new Set<string>();
    for (const l of lines) if (l.ekskl) set.add(l.ekskl);
    return [...set];
  }, [lines]);
  const animated = useCountUp(total);
  const count = lines.length;

  const activeCategory = categories.find((c) => c.slug === activeCat);
  const activeGroups = groupPrices(byCategory.get(activeCat) ?? []);

  const scrollToSummary = () =>
    summaryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="pb-24 lg:pb-0">
      {/* sticky live total — mobile/tablet only; desktop uses the right sidebar */}
      <div className="sticky top-[72px] z-30 -mx-6 mb-6 border-b border-line/70 bg-white/80 px-6 py-3 backdrop-blur-md lg:hidden xl:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
          <div className="leading-tight">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-moss">
              {COPY.totalLabel}
            </span>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-extrabold tabular-nums text-pine sm:text-[26px]">
                {formatDkk(Math.round(animated))}
              </span>
              <span className="text-xs text-pine/45">{COPY.vat}</span>
            </div>
          </div>
          {count > 0 ? (
            <Button type="button" variant="leaf" size="sm" onClick={scrollToSummary} withArrow>
              {COPY.seeQuote}
            </Button>
          ) : (
            <span className="shrink-0 text-right text-[12px] font-medium leading-tight text-pine/45">
              Vælg ydelser<br />nedenfor ↓
            </span>
          )}
        </div>
      </div>

      {/* category tabs — pick one fagområde at a time (parity with classic) */}
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-moss">
        {COPY.categoryHint}
      </p>
      <div className="no-scrollbar -mx-6 mb-8 flex gap-2 overflow-x-auto px-6 pb-1 xl:px-8 lg:mx-0 lg:flex-wrap lg:px-0">
        {categories.map((c) => {
          const catCount = (byCategory.get(c.slug) ?? []).filter((p) => (qty[p.slug] ?? 0) > 0).length;
          const isActive = c.slug === activeCat;
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => setActiveCat(c.slug)}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97]",
                isActive
                  ? "border-pine bg-pine text-white"
                  : "border-line bg-white text-pine/70 xl:hover:border-moss/50 xl:hover:text-pine",
              )}
            >
              {c.titleDa}
              {catCount > 0 && (
                <span
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full text-[11px] font-bold",
                    isActive ? "bg-leaf text-pine" : "bg-leaf/20 text-moss",
                  )}
                >
                  {catCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(340px,380px)] lg:items-start lg:gap-8">
        <div key={activeCat} className="rise">
          {activeCategory?.blurbDa && (
            <p className="mb-5 text-sm text-pine/55">{activeCategory.blurbDa}</p>
          )}
          <section aria-label={activeCategory?.titleDa} className="space-y-3">
            {activeGroups.map((g, gi) => (
              <div key={g.group ?? `g-${gi}`} className="space-y-3">
                {g.group && (
                  <p className="pt-2 text-[12px] font-bold uppercase tracking-wide text-moss">{g.group}</p>
                )}
                {g.items.map((p) => (
                  <ServiceCard key={p.slug} p={p} qty={qty[p.slug] ?? 0} onChange={setQuantity} />
                ))}
              </div>
            ))}
          </section>
        </div>

        {/* summary + form — right sticky panel on desktop, stacked below on mobile */}
        <div
          ref={summaryRef}
          className="mt-10 scroll-mt-28 lg:mt-0 lg:sticky lg:top-[88px]"
        >
          <div className="rounded-[26px] border border-line bg-white p-5 shadow-[0_24px_70px_-40px_rgba(31,61,46,0.5)] sm:p-7 lg:flex lg:max-h-[calc(100vh-108px)] lg:flex-col">
          <div className="rounded-3xl bg-gradient-to-br from-pine to-moss px-6 py-6 text-white lg:flex-none">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-leaf">{COPY.totalLabel}</p>
            <div className="mt-1 font-mono text-[40px] font-extrabold leading-none tabular-nums">
              {formatDkk(Math.round(animated))}
            </div>
            <p className="mt-1.5 text-sm text-white/55">
              {count > 0 ? `${COPY.itemsBar(count)} · ${COPY.vat}` : COPY.empty}
            </p>
          </div>

          <div className="lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overscroll-contain lg:pr-1">
          {count > 0 && (
            <>
              <h3 className="mb-3 mt-6 text-sm font-bold uppercase tracking-wide text-pine/50">
                {COPY.summaryHeading}
              </h3>
              <ul className="divide-y divide-line">
                {lines.map((l) => (
                  <li key={l.slug} className="flex items-start justify-between gap-3 py-2.5 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-pine">{l.titleDa}</p>
                      <p className="text-[12px] text-pine/50">
                        {fmtQty(l.qty)} {UNIT_PER_LABEL[l.unit]} × {formatDkk(l.priceDkk)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono font-bold text-pine">{formatDkk(l.lineTotal)}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(l.slug, 0)}
                        aria-label={`${COPY.remove}: ${l.titleDa}`}
                        className="flex size-6 items-center justify-center rounded-full text-lg leading-none text-pine/35 transition-colors xl:hover:bg-mist xl:hover:text-red-600"
                      >
                        ×
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              {ekskl.length > 0 && (
                <div className="mt-4 rounded-2xl bg-mist px-4 py-3">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-pine/50">
                    {COPY.ekesklTitle}
                  </p>
                  <ul className="mt-1 space-y-0.5 text-[12px] text-pine/60">
                    {ekskl.map((e) => (
                      <li key={e}>– {e}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          <p className="mt-4 text-[12px] leading-snug text-pine/50">{COPY.disclaimer}</p>
          <div className="mt-6 border-t border-line pt-6">
            <LeadForm lines={lines} total={total} ekskl={ekskl} />
          </div>
          </div>
          </div>
        </div>
      </div>

      {/* mobile sticky CTA */}
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-10px_30px_-18px_rgba(31,61,46,0.6)] backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-4">
            <div className="leading-tight">
              <p className="text-[11px] text-pine/55">{COPY.itemsBar(count)}</p>
              <p className="font-mono text-lg font-extrabold text-pine">{formatDkk(total)}</p>
            </div>
            <Button type="button" variant="leaf" size="sm" onClick={scrollToSummary} withArrow>
              {COPY.seeQuote}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
