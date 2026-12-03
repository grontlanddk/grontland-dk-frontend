import { z } from "zod";

/** One priced line in a submitted estimate. */
export const estimateLineSchema = z.object({
  titleDa: z.string().trim().min(1).max(200),
  categoryDa: z.string().trim().max(120).optional(),
  unit: z.enum(["m2", "lbm", "stk", "time"]),
  qty: z.number().finite().positive().max(100000),
  priceDkk: z.number().finite().nonnegative().max(10000000),
  lineTotal: z.number().finite().nonnegative().max(1000000000),
  tillaeg: z.boolean().optional(),
});

export const calculatorLeadSchema = z.object({
  name: z.string().trim().min(1, "Angiv dit navn"),
  phone: z.string().trim().min(1, "Angiv dit telefonnummer"),
  email: z.email("Angiv en gyldig e-mail"),
  message: z.string().trim().max(2000, "Beskeden er for lang").optional().default(""),
  /** The live estimate at submit time. */
  items: z.array(estimateLineSchema).min(1, "Vælg mindst én ydelse").max(60),
  total: z.number().finite().nonnegative().max(1000000000),
  ekskl: z.array(z.string().trim().max(200)).max(60).optional().default([]),
  /** Honeypot — bots fill this; the route returns 200 without sending. */
  website: z.string(),
});

export type CalculatorLeadInput = z.infer<typeof calculatorLeadSchema>;
export type EstimateLine = z.infer<typeof estimateLineSchema>;
/** Payload after honeypot strip — what Telegram receives. */
export type CalculatorLeadPayload = Omit<CalculatorLeadInput, "website">;
