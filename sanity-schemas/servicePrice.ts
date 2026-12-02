import { defineField, defineType } from "sanity";

/**
 * servicePrice — one priced position in the site-wide price catalog. The client
 * edits prices/services HERE and they update everywhere on the site (calculator,
 * service pages, future SEO pages). Single source of truth — no hardcoded prices
 * per page.
 *
 * Drop this file into the Grønt Land Sanity Studio's schema folder and add it to
 * the schema types array. Requires serviceCategory.ts.
 */
export const servicePrice = defineType({
  name: "servicePrice",
  title: "Pris / ydelse",
  type: "document",
  fields: [
    defineField({
      name: "titleDa",
      title: "Titel (dansk)",
      type: "string",
      description: "Vises på hjemmesiden — skriv præcist som i tilbuddet.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleRu",
      title: "Название (рус, внутреннее)",
      type: "string",
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "reference",
      to: [{ type: "serviceCategory" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "group",
      title: "Undergruppe (valgfri)",
      type: "string",
      description: 'F.eks. "Dræn og vandafledning" under Belægningsarbejde.',
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "titleDa", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "unit",
      title: "Enhed",
      type: "string",
      options: {
        list: [
          { title: "m² (kvadratmeter)", value: "m2" },
          { title: "lbm. (løbende meter)", value: "lbm" },
          { title: "stk. (styk / fast pris)", value: "stk" },
          { title: "time", value: "time" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "priceDkk",
      title: "Pris (DKK pr. enhed)",
      type: "number",
      validation: (r) => r.required().min(0),
    }),
    defineField({
      name: "descriptionDa",
      title: "Beskrivelse / spec (dansk)",
      type: "text",
      rows: 2,
      description: "Kort spec-linje under titlen (materialer, mål, forbehandling).",
    }),
    defineField({
      name: "ekskl",
      title: "Ikke inkluderet (ekskl.)",
      type: "string",
      description: 'F.eks. "Levering og indkøb af planter" eller "Stilladsleje".',
    }),
    defineField({
      name: "tillaeg",
      title: "Tillæg (valgfrit tilvalg)",
      type: "boolean",
      initialValue: false,
      description: "Markér hvis dette er et tillæg til en anden opgave (fx håndudgravning).",
    }),
    defineField({
      name: "order",
      title: "Rækkefølge i kategorien",
      type: "number",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "active",
      title: "Aktiv (vises på siden)",
      type: "boolean",
      initialValue: true,
    }),
  ],
  orderings: [
    { title: "Rækkefølge", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "titleDa", unit: "unit", price: "priceDkk", cat: "category.titleDa" },
    prepare({ title, unit, price, cat }) {
      return { title, subtitle: `${cat ?? "—"} · ${price} kr/${unit ?? "?"}` };
    },
  },
});

export default servicePrice;
