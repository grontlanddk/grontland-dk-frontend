"use client";

import { useMemo, useState } from "react";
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
  categoryHint: "Vælg et fagområde",
  addedBadge: "Tilføjet",
  tillaegBadge: "Tillæg",
  add: "Tilføj",
  remove: "Fjern",
  perUnit: (u: ServicePrice["unit"]) => `kr / ${UNIT_LABEL[u]}`,
  summaryTitle: "Dit estimat",
  emptyTitle: "Ingen ydelser valgt endnu",
  emptyBody: "Vælg ydelser og angiv mængder — så beregnes et vejledende estimat her.",
  totalLabel: "Estimat i alt",
  vat: "ekskl. moms",
  ekesklTitle: "Ikke inkluderet",
  disclaimer:
    "Vejledende estimat ud fra standardpriser. Vi sender et fast tilbud efter en kort gennemgang af opgaven.",
  formTitle: "Få et fast tilbud",
  formSub: "Vi sender dit estimat med og vender tilbage inden 24 timer.",
  fields: { name: "Navn", phone: "Telefon", email: "E-mail", message: "Besked (valgfri)" },
  submit: "Send min beregning",
  sending: "Sender…",
  needItems: "Vælg mindst én ydelse først",
  successTitle: "Tak — vi har modtaget din beregning",
  successBody: "Vi vender tilbage med et fast tilbud inden 24 timer.",
  errGeneric:
    "Noget gik galt. Prøv igen, eller ring 91 70 01 03 / skriv til grontlanddk@gmail.com.",
  errUnavailable:
    "Kan ikke sendes lige nu. Ring 91 70 01 03, eller skriv til grontlanddk@gmail.com.",
  barItems: (n: number) => (n === 1 ? "1 ydelse" : `${n} ydelser`),
  barCta: "Se estimat",
};

const inputClass =
  "h-11 w-full rounded-xl border border-line bg-white px-4 text-sm text-pine outline-none transition-colors placeholder:text-pine/40 focus:border-leaf";
const labelClass = "mb-1 block text-sm font-semibold text-pine";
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

/* ----------------------------------------------------------- qty control */
function parseQty(raw: string): number {
  const n = parseFloat(raw.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function QtyControl({
  value,
  unit,
  onChange,
}: {
  value: number;
  unit: ServicePrice["unit"];
  onChange: (v: number) => void;
}) {
  const integerOnly = unit === "stk";
  const step = 1;
  // Local text draft so partial entries like "1," / "1." are not collapsed to
  // an integer mid-typing (decimals matter for m²/lbm quantities). Synced to an
  // external value change (± buttons / remove) during render, not in an effect.
  const [text, setText] = useState(value > 0 ? String(value) : "");
  const [prevValue, setPrevValue] = useState(value);
  if (value !== prevValue) {
    setPrevValue(value);
    setText(value > 0 ? String(value) : "");
  }

  if (value <= 0) {
    return (
      <button
        type="button"
        onClick={() => onChange(1)}
        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-leaf/50 bg-leaf/10 px-4 text-sm font-bold text-moss transition-all duration-200 active:scale-95 xl:hover:bg-leaf/20"
      >
        <span className="text-base leading-none">+</span>
        {COPY.add}
      </button>
    );
  }

  const dec = () => onChange(Math.max(0, +(value - step).toFixed(2)));
  const inc = () => onChange(+(value + step).toFixed(2));

  return (
    <div className="inline-flex h-10 items-center rounded-full border border-leaf/60 bg-white p-1 shadow-[0_1px_2px_rgba(31,61,46,0.08)]">
      <button
        type="button"
        aria-label="Færre"
        onClick={dec}
        className="flex size-8 items-center justify-center rounded-full text-pine transition-all duration-150 active:scale-90 xl:hover:bg-mist"
      >
        <span className="text-lg leading-none">−</span>
      </button>
      <input
        inputMode={integerOnly ? "numeric" : "decimal"}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onChange(parseQty(e.target.value));
        }}
        className="w-12 border-0 bg-transparent text-center text-sm font-bold text-pine outline-none"
        aria-label={`Mængde i ${UNIT_PER_LABEL[unit]}`}
      />
      <button
        type="button"
        aria-label="Flere"
        onClick={inc}
        className="flex size-8 items-center justify-center rounded-full text-pine transition-all duration-150 active:scale-90 xl:hover:bg-mist"
      >
        <span className="text-lg leading-none">+</span>
      </button>
    </div>
  );
}

/* ---------------------------------------------------------- position row */
function PositionRow({
  p,
  qty,
  onChange,
}: {
  p: ServicePrice;
  qty: number;
  onChange: (slug: string, v: number) => void;
}) {
  const active = qty > 0;
  return (
    <div
      className={cn(
        "rounded-2xl border p-4 transition-all duration-300 sm:p-5",
        active
          ? "border-leaf/70 bg-leaf/[0.06] shadow-[0_6px_20px_-12px_rgba(47,111,87,0.5)]"
          : "border-line bg-white xl:hover:border-moss/40",
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-[15px] font-semibold leading-snug text-pine">{p.titleDa}</h4>
            {p.tillaeg && (
              <span className="rounded-full bg-moss/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-moss">
                {COPY.tillaegBadge}
              </span>
            )}
          </div>
          {p.descriptionDa && (
            <p className="mt-1 text-[13px] leading-snug text-pine/55">{p.descriptionDa}</p>
          )}
          {p.ekskl && (
            <p className="mt-1 text-[12px] text-pine/45">
              <span className="font-semibold">Ekskl.:</span> {p.ekskl}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
          <div className="text-right leading-tight">
            <span className="font-mono text-base font-bold text-pine">
              {formatDkk(p.priceDkk)}
            </span>
            <span className="block text-[11px] text-pine/50">{COPY.perUnit(p.unit)}</span>
          </div>
          <QtyControl value={qty} unit={p.unit} onChange={(v) => onChange(p.slug, v)} />
        </div>
      </div>

      {active && (
        <div className="mt-3 flex items-center justify-between border-t border-leaf/20 pt-3 text-sm">
          <span className="text-pine/60">
            {new Intl.NumberFormat("da-DK", { maximumFractionDigits: 2 }).format(qty)}{" "}
            {UNIT_PER_LABEL[p.unit]} × {formatDkk(p.priceDkk)}
          </span>
          <span className="font-mono font-bold text-moss">{formatDkk(qty * p.priceDkk)}</span>
        </div>
      )}
    </div>
  );
}

/* --------------------------------------------------------- summary panel */
function SummaryPanel({
  lines,
  total,
  ekskl,
  onRemove,
}: {
  lines: SelectedLine[];
  total: number;
  ekskl: string[];
  onRemove: (slug: string) => void;
}) {
  const animated = useCountUp(total);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [succeeded, setSucceeded] = useState(false);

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
        /* non-JSON — fall through on status */
      }
      if (res.ok && payload.ok !== false) {
        setSucceeded(true);
        return;
      }
      if (res.status === 503 || payload.error === "unavailable") {
        setSubmitError(COPY.errUnavailable);
        return;
      }
      setSubmitError(COPY.errGeneric);
    } catch {
      setSubmitError(COPY.errGeneric);
    }
  });

  const hasItems = lines.length > 0;

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_20px_60px_-30px_rgba(31,61,46,0.4)]">
      {/* total header */}
      <div className="bg-pine px-5 py-5 text-white sm:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-leaf">
          {COPY.summaryTitle}
        </p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-mono text-[32px] font-extrabold leading-none tabular-nums sm:text-[38px]">
            {formatDkk(Math.round(animated))}
          </span>
        </div>
        <p className="mt-1 text-xs text-white/55">{COPY.vat}</p>
      </div>

      <div className="px-5 py-5 sm:px-6">
        {!hasItems ? (
          <div className="py-4 text-center">
            <p className="text-sm font-semibold text-pine">{COPY.emptyTitle}</p>
            <p className="mt-1 text-[13px] text-pine/55">{COPY.emptyBody}</p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {lines.map((l) => (
              <li key={l.slug} className="rise flex items-start justify-between gap-3 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-pine" title={l.titleDa}>
                    {l.titleDa}
                  </p>
                  <p className="text-[12px] text-pine/50">
                    {new Intl.NumberFormat("da-DK", { maximumFractionDigits: 2 }).format(l.qty)}{" "}
                    {UNIT_PER_LABEL[l.unit]} × {formatDkk(l.priceDkk)}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-mono font-bold text-pine">{formatDkk(l.lineTotal)}</span>
                  <button
                    type="button"
                    aria-label={`${COPY.remove} ${l.titleDa}`}
                    onClick={() => onRemove(l.slug)}
                    className="flex size-6 items-center justify-center rounded-full text-pine/40 transition-colors xl:hover:bg-mist xl:hover:text-red-600"
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {ekskl.length > 0 && (
          <div className="mt-4 rounded-xl bg-mist px-4 py-3">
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

        <p className="mt-4 text-[12px] leading-snug text-pine/50">{COPY.disclaimer}</p>

        {/* lead form */}
        <div className="mt-5 border-t border-line pt-5">
          {succeeded ? (
            <div className="rounded-2xl bg-leaf/10 px-4 py-5 text-center">
              <p className="text-base font-bold text-pine">{COPY.successTitle}</p>
              <p className="mt-1 text-sm text-pine/65">{COPY.successBody}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h3 className="text-[17px] font-bold text-pine">{COPY.formTitle}</h3>
              <p className="mb-3 mt-0.5 text-[13px] text-pine/55">{COPY.formSub}</p>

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
                  <textarea
                    className={cn(inputClass, "h-20 resize-none py-2.5")}
                    {...register("message")}
                  />
                  {errors.message && <p className={errorClass}>{errors.message.message}</p>}
                </label>
              </div>

              {submitError && (
                <p className="mt-3 text-center text-sm text-red-700" role="alert">
                  {submitError}
                </p>
              )}

              <div className="mt-4">
                <Button type="submit" variant="leaf" className="w-full" disabled={isSubmitting || !hasItems}>
                  {isSubmitting ? COPY.sending : hasItems ? COPY.submit : COPY.needItems}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- root */
export function Calculator({ catalog }: { catalog: PriceCatalog }) {
  const categories = useMemo(
    () => [...catalog.categories].sort((a, b) => a.order - b.order),
    [catalog.categories],
  );
  const [activeCat, setActiveCat] = useState(categories[0]?.slug ?? "");
  const [qty, setQty] = useState<Record<string, number>>({});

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

  const activeCategory = categories.find((c) => c.slug === activeCat);
  const activePrices = byCategory.get(activeCat) ?? [];
  const activeGroups = groupPrices(activePrices);
  const selectedCount = lines.length;

  const scrollToEstimate = () => {
    const el = document.getElementById("estimat");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="pb-28 lg:pb-0">
      {/* category tabs */}
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-moss">
        {COPY.categoryHint}
      </p>
      <div className="no-scrollbar -mx-6 flex gap-2 overflow-x-auto px-6 pb-1 xl:px-8 lg:mx-0 lg:flex-wrap lg:px-0">
        {categories.map((c) => {
          const count = (byCategory.get(c.slug) ?? []).filter((p) => (qty[p.slug] ?? 0) > 0).length;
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
              {count > 0 && (
                <span
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full text-[11px] font-bold",
                    isActive ? "bg-leaf text-pine" : "bg-leaf/20 text-moss",
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_minmax(340px,390px)] lg:items-start">
        {/* positions */}
        <div>
          {activeCategory?.blurbDa && (
            <p className="mb-4 text-sm text-pine/60">{activeCategory.blurbDa}</p>
          )}
          <div key={activeCat} className="rise space-y-6">
            {activeGroups.map((g, gi) => (
              <div key={g.group ?? `grp-${gi}`}>
                {g.group && (
                  <h3 className="mb-3 text-[13px] font-bold uppercase tracking-wide text-moss">
                    {g.group}
                  </h3>
                )}
                <div className="space-y-3">
                  {g.items.map((p) => (
                    <PositionRow key={p.slug} p={p} qty={qty[p.slug] ?? 0} onChange={setQuantity} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* summary */}
        <div id="estimat" className="scroll-mt-24 lg:sticky lg:top-24">
          <SummaryPanel lines={lines} total={total} ekskl={ekskl} onRemove={(s) => setQuantity(s, 0)} />
        </div>
      </div>

      {/* mobile sticky bar */}
      {selectedCount > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-8px_30px_-15px_rgba(31,61,46,0.5)] backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="leading-tight">
              <p className="text-[11px] text-pine/55">
                {COPY.barItems(selectedCount)} · {COPY.vat}
              </p>
              <p className="font-mono text-lg font-extrabold text-pine">{formatDkk(total)}</p>
            </div>
            <Button type="button" variant="leaf" size="sm" onClick={scrollToEstimate} withArrow>
              {COPY.barCta}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
