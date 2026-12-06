import type { Locale } from "../i18n/translations";

/**
 * Partner listings for /partners.
 *
 * A partner is added here only after their work has been delivered and
 * verified by us, and the listing text has been approved by the partner
 * (see ADR-0442). Until then this list stays empty and the page shows
 * the "being confirmed" copy — no names are published ahead of proof.
 */
export type Partner = {
  /** Display name, exactly as the partner approved it. */
  name: string;
  /** One-line introduction per locale, approved by the partner. */
  intro: Record<Locale, string>;
  /** The partner's own link (their site or profile), as provided by them. */
  url: string;
  /** What they did for XingAI, per locale — facts we verified ourselves. */
  work: Record<Locale, string>;
};

export const partners: Partner[] = [];
