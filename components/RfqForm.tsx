"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { LeadSubmitButton, useLeadSubmit } from "@/components/LeadSubmit";
import { landingPages } from "@/lib/landing";
import { clearBasket, removeFromBasket, useQuoteBasket } from "@/lib/quote-basket";

const countries = [
  "Nepal (domestic)", "India", "China", "United States", "Canada", "United Kingdom", "Germany", "France", "Netherlands",
  "Italy", "Spain", "Switzerland", "Poland", "Sweden", "Australia", "Japan",
  "South Korea", "UAE", "Saudi Arabia", "Singapore", "Other",
];

const timelines = [
  "Immediate / in stock now",
  "1–3 months",
  "3–6 months",
  "6–12 months",
  "12+ months / exploring options",
];

const volumeUnits = ["kg", "tonnes", "litres", "drums (190kg)", "IBC totes (1000L)", "20ft container", "units / pieces"];

type Quantity = { volume: string; unit: string };

/** Rejects a value made only of spaces, which `required` lets through. */
const NOT_BLANK = ".*\\S.*";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-line bg-ground-2 px-4 py-2.5 text-ink placeholder:text-ink-3 focus:border-marigold focus:outline-none";

const lineInputClass =
  "rounded-lg border border-line bg-ground-2 px-3 py-2 text-sm text-ink placeholder:text-ink-3 focus:border-marigold focus:outline-none";

export default function RfqForm() {
  const searchParams = useSearchParams();
  // ?product=<slug> from a "Get a price" link. A catalogue product joins the
  // list below; anything else prefills the free-text field. Read once, so
  // whatever the visitor changes afterwards is never overwritten.
  const [linkedSlug, setLinkedSlug] = useState(() => {
    const param = searchParams.get("product");
    return landingPages.some((p) => p.slug === param) ? param : null;
  });
  const [product, setProduct] = useState(() =>
    linkedSlug ? "" : searchParams.get("product") ?? ""
  );
  const [wantsSample, setWantsSample] = useState(() => searchParams.get("sample") === "1");
  const [quantities, setQuantities] = useState<Record<string, Quantity>>({});
  const [country, setCountry] = useState("");
  const [timeline, setTimeline] = useState(timelines[0]);
  const [volumeUnit, setVolumeUnit] = useState(volumeUnits[0]);
  const { state, send } = useLeadSubmit();
  const basketSlugs = useQuoteBasket();
  // A product that is both linked and in the basket is one line, not two.
  const slugs =
    linkedSlug && !basketSlugs.includes(linkedSlug) ? [linkedSlug, ...basketSlugs] : basketSlugs;
  const lines = slugs
    .map((slug) => landingPages.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  function quantityFor(slug: string): Quantity {
    return quantities[slug] ?? { volume: "", unit: volumeUnits[0] };
  }

  function setQuantity(slug: string, change: Partial<Quantity>) {
    setQuantities((cur) => ({ ...cur, [slug]: { ...quantityFor(slug), ...change } }));
  }

  function removeLine(slug: string) {
    if (slug === linkedSlug) setLinkedSlug(null);
    removeFromBasket(slug);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const other = field("product");
    const otherVolume = field("volume");
    const products = [...lines.map((p) => p.h1), other].filter(Boolean).join("; ");
    const productLines = lines.map((p) => {
      const { volume, unit } = quantityFor(p.slug);
      return `- ${p.h1}: ${volume ? `${volume} ${unit}` : "quantity not given"}`;
    });
    if (other) {
      productLines.push(
        `- ${other}: ${otherVolume ? `${otherVolume} ${volumeUnit}` : "quantity not given"}`
      );
    }
    const subject = `[RFQ${wantsSample ? " + sample" : ""}] ${field("company") || field("name")} — ${products} — ${country}`;
    const body = [
      `Company / organisation: ${field("company") || "—"}`,
      `Contact name: ${field("name")}`,
      `Email: ${field("email")}`,
      `Phone / WhatsApp: ${field("phone") || "—"}`,
      `Destination country: ${country}`,
      "",
      "Products and quantities:",
      ...productLines,
      "",
      `Sample wanted first: ${wantsSample ? "Yes" : "No"}`,
      `Timeline: ${timeline}`,
      `End use / application: ${field("application") || "—"}`,
      "",
      "Additional specs or notes:",
      `${field("notes") || "—"}`,
    ].join("\n");
    send(
      { subject, body, name: field("name"), email: field("email"), phone: field("phone") },
      e.currentTarget
    ).then((result) => {
      // Empty the list only once the enquiry has actually gone.
      if (result !== "sent") return;
      clearBasket();
      setLinkedSlug(null);
      setQuantities({});
      setProduct("");
      setCountry("");
      setWantsSample(false);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-line bg-ground-2 p-8">
      <h2 className="text-2xl font-bold">Request a quote</h2>
      <p className="mt-1 text-sm text-ink-3">
        Tell us what you need and we&apos;ll come back with pricing, specs and
        availability — usually within two working days.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="block sm:col-span-1">
          <span className="text-sm font-medium text-ink-2">Company / organisation</span>
          <input name="company" className={inputClass} placeholder="Optional if individual" />
        </label>

        <label className="block sm:col-span-1">
          <span className="text-sm font-medium text-ink-2">Your name *</span>
          <input required name="name" autoComplete="name" pattern={NOT_BLANK} title="Please enter your name" className={inputClass} />
        </label>

        <label className="block sm:col-span-1">
          <span className="text-sm font-medium text-ink-2">Email *</span>
          <input required type="email" name="email" autoComplete="email" className={inputClass} />
        </label>

        <label className="block sm:col-span-1">
          <span className="text-sm font-medium text-ink-2">Phone / WhatsApp</span>
          <input type="tel" name="phone" autoComplete="tel" className={inputClass} placeholder="Optional, with country code" />
        </label>

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink-2">Destination country *</span>
          <select required value={country} onChange={(e) => setCountry(e.target.value)} className={inputClass}>
            <option value="" disabled>
              Select a country
            </option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>

        {lines.length > 0 && (
          <div className="sm:col-span-2">
            <span className="text-sm font-medium text-ink-2">Your quote list</span>
            <ul className="mt-2 divide-y divide-line rounded-lg border border-line">
              {lines.map((p) => {
                const { volume, unit } = quantityFor(p.slug);
                return (
                  <li key={p.slug} className="flex flex-wrap items-center gap-3 px-4 py-3">
                    <span className="min-w-0 flex-1 basis-full text-sm text-ink sm:basis-0">{p.h1}</span>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      inputMode="decimal"
                      value={volume}
                      onChange={(e) => setQuantity(p.slug, { volume: e.target.value })}
                      aria-label={`Quantity of ${p.h1}`}
                      placeholder="Quantity"
                      className={`${lineInputClass} w-28`}
                    />
                    <select
                      value={unit}
                      onChange={(e) => setQuantity(p.slug, { unit: e.target.value })}
                      aria-label={`Unit for ${p.h1}`}
                      className={`${lineInputClass} min-w-0 flex-1 sm:flex-none`}
                    >
                      {volumeUnits.map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => removeLine(p.slug)}
                      aria-label={`Remove ${p.h1}`}
                      className="rounded-full px-2 py-1 text-ink-3 hover:text-ink"
                    >
                      ×
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink-2">
            {lines.length > 0 ? "Anything else?" : "Product(s) of interest *"}
          </span>
          <input
            required={lines.length === 0}
            pattern={NOT_BLANK}
            title="Please name the product you need"
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={inputClass}
            placeholder="e.g. Cold-pressed hemp seed oil, CBD isolate, allo fibre…"
          />
        </label>

        {/* With products listed above, this pair only belongs to the extra item. */}
        {(lines.length === 0 || product.trim() !== "") && (
          <>
            <label className="block sm:col-span-1">
              <span className="text-sm font-medium text-ink-2">Quantity</span>
              <input type="number" min="0" step="any" inputMode="decimal" name="volume" className={inputClass} placeholder="e.g. 500" />
            </label>

            <label className="block sm:col-span-1">
              <span className="text-sm font-medium text-ink-2">Unit</span>
              <select value={volumeUnit} onChange={(e) => setVolumeUnit(e.target.value)} className={inputClass}>
                {volumeUnits.map((u) => (
                  <option key={u}>{u}</option>
                ))}
              </select>
            </label>
          </>
        )}

        <label className="flex items-start gap-3 sm:col-span-2">
          <input
            type="checkbox"
            checked={wantsSample}
            onChange={(e) => setWantsSample(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-marigold"
          />
          <span className="text-sm text-ink-2">
            <span className="font-medium">I&apos;d like a sample first.</span>{" "}
            We&apos;ll confirm availability and any cost in our reply.
          </span>
        </label>

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink-2">Timeline</span>
          <select value={timeline} onChange={(e) => setTimeline(e.target.value)} className={inputClass}>
            {timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink-2">End use / application</span>
          <input name="application" className={inputClass} placeholder="e.g. skincare formulation, food manufacturing, retail resale" />
        </label>

        <label className="block sm:col-span-2">
          <span className="text-sm font-medium text-ink-2">Additional specs or notes</span>
          <textarea name="notes" rows={4} className={inputClass} placeholder="Certifications required, packaging preferences, existing supplier comparisons, anything else we should know" />
        </label>
      </div>

      <LeadSubmitButton state={state} label="Send request" className="mt-8" />

      <p className="mt-6 text-xs leading-relaxed text-ink-3">
        This is a request for information and pricing, not a purchase order or
        binding commitment on either side. Some of our lines are still
        pre-production — we&apos;ll tell you plainly where each
        product actually stands when we reply.
      </p>
    </form>
  );
}
