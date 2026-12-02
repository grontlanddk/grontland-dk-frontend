/**
 * Calculator lead → Telegram. Reuses the quote flow's credentials and error
 * classes (lib/quote/telegram) so there is one Telegram setup for the site.
 * The message carries the full itemised estimate the visitor built.
 */
import {
  isTelegramConfigured,
  TelegramConfigError,
  TelegramSendError,
} from "@/lib/quote/telegram";

import { UNIT_PER_LABEL, formatDkk } from "@/lib/catalog";
import type { CalculatorLeadPayload } from "./schema";

export { isTelegramConfigured, TelegramConfigError, TelegramSendError };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function formatQty(qty: number): string {
  return new Intl.NumberFormat("da-DK", { maximumFractionDigits: 2 }).format(qty);
}

function formatLeadMessage(payload: CalculatorLeadPayload): string {
  const lines = [
    "<b>🧮 Ny beregning fra hjemmesiden</b>",
    "",
    `<b>Navn:</b> ${escapeHtml(payload.name)}`,
    `<b>Telefon:</b> ${escapeHtml(payload.phone)}`,
    `<b>E-mail:</b> ${escapeHtml(payload.email)}`,
    "",
    "<b>Valgte ydelser:</b>",
  ];

  for (const item of payload.items) {
    const unit = UNIT_PER_LABEL[item.unit];
    const badge = item.tillaeg ? " (tillæg)" : "";
    lines.push(
      `• ${escapeHtml(item.titleDa)}${badge} — ${formatQty(item.qty)} ${unit} × ${formatDkk(
        item.priceDkk,
      )} = <b>${formatDkk(item.lineTotal)}</b>`,
    );
  }

  lines.push("", `<b>Estimat i alt (ekskl. moms):</b> ${formatDkk(payload.total)}`);

  if (payload.ekskl && payload.ekskl.length > 0) {
    lines.push("", "<b>Ikke inkluderet (ekskl.):</b>");
    for (const e of payload.ekskl) lines.push(`– ${escapeHtml(e)}`);
  }

  if (payload.message) {
    lines.push("", "<b>Besked:</b>", escapeHtml(payload.message));
  }

  return lines.join("\n");
}

export async function sendCalculatorLeadToTelegram(
  payload: CalculatorLeadPayload,
): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    throw new TelegramConfigError();
  }

  let res: Response;
  try {
    res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatLeadMessage(payload),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
    });
  } catch {
    throw new TelegramSendError("Telegram network error");
  }

  let data: { ok?: boolean; description?: string } = {};
  try {
    data = (await res.json()) as { ok?: boolean; description?: string };
  } catch {
    if (!res.ok) throw new TelegramSendError(`Telegram HTTP ${res.status}`);
    throw new TelegramSendError("Telegram returned invalid JSON");
  }

  if (!res.ok || !data.ok) {
    throw new TelegramSendError(data.description ?? `Telegram HTTP ${res.status}`);
  }
}
