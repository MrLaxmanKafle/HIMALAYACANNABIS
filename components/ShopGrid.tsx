"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { withSlash } from "@/lib/href";
import { landingPages, type LandingCategory } from "@/lib/landing";
import { productCategories } from "@/lib/nav";
import { photoFor, photoSrc, photoSrcSet } from "@/lib/images";
import { priceLine } from "@/lib/pricing";

const STATUS_LABEL: Record<string, string> = {
  available: "Available",
  "in-development": "In development",
  planned: "Planned",
};

const STATUS_CLASS: Record<string, string> = {
  available: "border-leaf/60 bg-ground/80 text-leaf",
  "in-development": "border-marigold/50 bg-ground/80 text-marigold",
  planned: "border-line bg-ground/80 text-ink-2",
};

const STATUS_ORDER = { available: 0, "in-development": 1, planned: 2 } as const;

const CATEGORY_LABEL: Record<string, string> = {
  ...Object.fromEntries(productCategories.map((c) => [c.key, c.label])),
  land: "Farmland",
  service: "Services",
};

export default function ShopGrid() {
  const [cat, setCat] = useState<LandingCategory | "all">("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    return landingPages
      .filter((p) => (cat === "all" ? true : p.category === cat))
      .filter((p) => (onlyAvailable ? p.status === "available" : true))
      .filter((p) =>
        term
          ? p.h1.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term) ||
            p.keywords.some((k) => k.toLowerCase().includes(term))
          : true
      )
      // What can be bought today comes first; the order within a status is the
      // catalogue's own.
      .map((p, i) => ({ p, i }))
      .sort((a, b) => STATUS_ORDER[a.p.status] - STATUS_ORDER[b.p.status] || a.i - b.i)
      .map(({ p }) => p);
  }, [cat, onlyAvailable, q]);

  return (
    <>
      {/* Controls */}
      <div className="sticky top-[57px] z-30 border-b border-line-2 bg-ground/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 py-4">
          <div className="flex flex-wrap items-center gap-3">
            <label className="sr-only" htmlFor="shop-search">
              Search the catalogue
            </label>
            <input
              id="shop-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search — grade, application, cannabinoid…"
              className="min-w-0 flex-1 rounded-full border border-line bg-transparent px-4 py-2 text-sm text-ink placeholder:text-ink-3 focus:border-ink focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOnlyAvailable((v) => !v)}
              aria-pressed={onlyAvailable}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                onlyAvailable
                  ? "border-leaf bg-leaf/10 text-leaf"
                  : "border-line text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              Available now
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCat("all")}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                cat === "all"
                  ? "border-ink bg-ink text-ground"
                  : "border-line text-ink-2 hover:border-ink hover:text-ink"
              }`}
            >
              All {landingPages.length}
            </button>
            {productCategories.map((c) => {
              const n = landingPages.filter((p) => p.category === c.key).length;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setCat(c.key)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    cat === c.key
                      ? "border-ink bg-ink text-ground"
                      : "border-line text-ink-2 hover:border-ink hover:text-ink"
                  }`}
                >
                  {c.label} {n}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="mx-auto max-w-6xl px-5 py-10">
        <p className="text-sm text-ink-3" aria-live="polite">
          {items.length} {items.length === 1 ? "product" : "products"}
        </p>

        {items.length === 0 ? (
          <p className="mt-10 text-ink-2">
            Nothing matches that. Try a broader term, or{" "}
            <Link href="/quote/" className="text-marigold hover:text-ink">
              tell us what you need
            </Link>{" "}
            — the catalogue is not the limit of what we can source.
          </p>
        ) : (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p, idx) => {
              const photo = photoFor(p);
              const price = priceLine(p);
              const href = withSlash(`/${p.slug}`);
              return (
                <li
                  key={p.slug}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-ground-2/60 transition-colors hover:border-ink-3"
                >
                  <Link href={href} className="block" tabIndex={-1} aria-hidden>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-ground-3">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export, remote CDN thumbnails with srcset */}
                      <img
                        src={photoSrc(photo, 500)}
                        srcSet={photoSrcSet(photo)}
                        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading={idx < 3 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ground/70 via-transparent to-transparent" />
                      <span
                        className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] backdrop-blur-sm ${STATUS_CLASS[p.status]}`}
                      >
                        {STATUS_LABEL[p.status]}
                      </span>
                      <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink/90">
                        {CATEGORY_LABEL[p.category]}
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-bold leading-snug">
                      <Link href={href} className="transition-colors group-hover:text-marigold">
                        {p.h1}
                      </Link>
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-2">
                      {p.description}
                    </p>

                    <div className="mt-auto pt-4">
                      <p className="text-sm font-bold text-ink">{price.headline}</p>
                      <p className="text-xs text-ink-3">{price.detail}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <Link
                          href={withSlash(`/quote?product=${p.slug}`)}
                          className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                            p.status === "available"
                              ? "bg-marigold text-ground hover:bg-ink"
                              : "border border-line text-ink hover:border-ink"
                          }`}
                        >
                          {p.status === "available" ? "Get a price" : "Register interest"}
                        </Link>
                        <Link href={href} className="text-sm font-semibold text-ink-2 hover:text-marigold">
                          Details →
                        </Link>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
