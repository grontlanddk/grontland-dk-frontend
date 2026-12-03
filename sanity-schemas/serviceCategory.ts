import { defineField, defineType } from "sanity";

/**
 * serviceCategory — a top-level group in the site-wide price catalog
 * (Havearbejde, Belægningsarbejde, …). Drives the calculator tabs and groups
 * servicePrice documents. Part of the single source of truth for prices.
 *
 * Drop this file into the Grønt Land Sanity Studio's schema folder and add it
 * to the schema types array.
 */
export const serviceCategory = defineType({
  name: "serviceCategory",
  title: "Priskategori",
  type: "document",
  fields: [
    defineField({
      name: "titleDa",
      title: "Titel (dansk)",
      type: "string",
      description: "Vises på hjemmesiden.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "titleRu",
      title: "Название (рус, внутреннее)",
      type: "string",
      description: "Kun til internt brug — vises ikke på siden.",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "titleDa", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "blurbDa",
      title: "Kort beskrivelse (dansk)",
      type: "string",
      description: "Vises under kategoritiltlen i beregneren.",
    }),
    defineField({
      name: "order",
      title: "Rækkefølge",
      type: "number",
      validation: (r) => r.required(),
    }),
  ],
  orderings: [
    { title: "Rækkefølge", name: "orderAsc", by: [{ field: "order", direction: "asc" }] },
  ],
  preview: {
    select: { title: "titleDa", subtitle: "slug.current" },
  },
});

export default serviceCategory;
