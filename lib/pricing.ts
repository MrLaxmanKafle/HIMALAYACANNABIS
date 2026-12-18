import type { LandingPage } from "@/lib/landing";

/**
 * Commercial terms per product.
 *
 * Empty on purpose until the company confirms real numbers: a price on the web
 * is an offer buyers will hold us to. Fill an entry and the shop card, the
 * product page price box and the Offer structured data all pick it up — and
 * with a price present, Google can show the product with its price in results.
 *
 * Example:
 *   "hemp-seeds-nepal": { from: 4.5, currency: "USD", unit: "kg", moq: "500 kg", incoterms: "FOB Kathmandu" },
 */
export type PriceTerms = {
  /** Lowest per-unit price at the largest standard volume. */
  from: number;
  currency: "USD" | "NPR" | "INR" | "EUR";
  /** Sales unit, shown to buyers: "kg", "litre", "tonne", "piece". */
  unit: "kg" | "litre" | "tonne" | "piece";
  /** Minimum order, as shown to buyers, e.g. "500 kg". */
  moq?: string;
  /** Delivery basis, e.g. "FOB Kathmandu", "EXW farm". */
  incoterms?: string;
};

export const priceTerms: Record<string, PriceTerms> = {};

/** UN/CEFACT codes for schema.org unitCode. */
const UNIT_CODE: Record<PriceTerms["unit"], string> = {
  kg: "KGM",
  litre: "LTR",
  tonne: "TNE",
  piece: "H87",
};

const SYMBOL: Record<PriceTerms["currency"], string> = {
  USD: "US$",
  NPR: "Rs ",
  INR: "₹",
  EUR: "€",
};

export function termsFor(page: Pick<LandingPage, "slug">): PriceTerms | undefined {
  return priceTerms[page.slug];
}

export function unitCodeFor(t: PriceTerms) {
  return UNIT_CODE[t.unit];
}

/** The one-line price a buyer sees on a card or in the price box. */
export function priceLine(page: Pick<LandingPage, "slug" | "status" | "category">): {
  headline: string;
  detail: string;
} {
  const t = termsFor(page);
  if (t) {
    return {
      headline: `From ${SYMBOL[t.currency]}${t.from.toLocaleString("en-US")} / ${t.unit}`,
      detail: [t.moq && `MOQ ${t.moq}`, t.incoterms].filter(Boolean).join(" · ") || "Volume pricing on request",
    };
  }
  if (page.category === "land") {
    return { headline: "Price per ropani on request", detail: "Sale or lease, by plot" };
  }
  if (page.category === "service") {
    return { headline: "Fee quoted per project", detail: "Scope first, then a fixed quote" };
  }
  if (page.status === "available") {
    return { headline: "Taking orders now", detail: "Send quantity and destination for your price" };
  }
  if (page.status === "in-development") {
    return { headline: "Taking reservations", detail: "Reserve volume ahead of first production" };
  }
  return { headline: "Not yet on sale", detail: "Register interest for launch pricing" };
}
