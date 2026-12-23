import type { Metadata } from "next";
import Link from "next/link";
import ShopGrid from "@/components/ShopGrid";
import { breadcrumbJsonLd } from "@/lib/seo";
import { catalogueJsonLd } from "@/lib/product-schema";
import { landingPages } from "@/lib/landing";
import { withSlash } from "@/lib/href";
import { photoCredit, photoFor, photos, photoSrc, photoSrcSet } from "@/lib/images";
import { priceLine } from "@/lib/pricing";

const BASE = "https://himalayacannabis.com";

const title = "Shop Hemp Seeds, Hemp Fibre & Allo Fibre — Wholesale from Nepal";
const description =
  "Buy Himalayan hemp seed (bhango), raw hemp fibre and allo nettle fibre wholesale from Nepal. Every product shows its real supply status and how it is priced — request a quote by volume and destination.";

export const metadata: Metadata = {
  title: { absolute: "Buy Hemp Seeds, Hemp & Allo Fibre Wholesale | Nepal" },
  description,
  keywords: [
    "buy hemp seeds Nepal",
    "hemp seed wholesale",
    "raw hemp fibre supplier",
    "allo fibre Nepal",
    "Himalayan nettle fibre",
    "bhango wholesale",
    "hemp supplier Nepal",
    "hemp price per kg",
    "hemp export Nepal",
  ],
  openGraph: {
    title,
    description,
    url: `${BASE}/shop/`,
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/shop", languages: { en: "/shop", ne: "/ne/shop" } },
};

/** Goods a buyer can order today — land and advisory services live elsewhere. */
const featured = landingPages.filter(
  (p) => p.status === "available" && p.category !== "land" && p.category !== "service",
);

const steps = [
  {
    name: "Pick the product",
    text: "Filter the catalogue below. Green labels are available now; amber lines take reservations; grey lines are not on sale yet.",
  },
  {
    name: "Ask for a price",
    text: "Send the product, the quantity, the grade or form you need and the delivery country. The quote form takes two minutes.",
  },
  {
    name: "Get a written quote",
    text: "We reply with a price per unit for your volume, packing, delivery basis and the documents your destination will ask for.",
  },
  {
    name: "Confirm and ship",
    text: "Once you accept the quote we agree payment terms, prepare the paperwork and dispatch from Nepal.",
  },
];

const faq = [
  {
    q: "What can I buy from Himalaya Cannabis right now?",
    // Keep in step with the "available" statuses in lib/landing.ts.
    a: `Available to order now: hemp seed (bhango), raw hemp fibre and allo (Himalayan nettle) fibre, plus hemp and cannabis farmland and export and licensing services. Hemp seed oil and seed foods are in development and taking reservations. Cannabinoid extracts are planned and not on sale.`,
  },
  {
    q: "How much do hemp seeds and hemp fibre cost?",
    a: "Each order is priced individually, because the price depends on volume, grade, packing and destination. Send the product, quantity and delivery country through the quote form and you get a written price per kilogram for that order.",
  },
  {
    q: "Is there a minimum order?",
    a: "We supply wholesale. Tell us the volume you need, including trial or sample quantities, and the quote will state the minimum that applies to that product and packing.",
  },
  {
    q: "Do you export outside Nepal?",
    a: "Yes, export enquiries are welcome. Hemp seed and fibre cross borders under the destination country's rules, and some countries restrict them, so we confirm what your market requires before we quote. Our India and China buyer guides list the rules and documents for those two markets.",
  },
  {
    q: "Are the product photos of your own stock?",
    a: "Not yet. The photos are illustrative, from Wikimedia Commons under open licences, credited on each image. Ask for lot photos or a sample with your quote.",
  },
  {
    q: "Do you sell CBD or THC products?",
    a: "No. Cannabinoid extracts are listed as planned because they need licences that are not yet issued. We do not sell recreational cannabis.",
  },
];

export default function ShopPage() {
  const available = landingPages.filter((p) => p.status === "available").length;
  const hero = photos["cannabis-himalaya"];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CollectionPage",
                "@id": `${BASE}/shop/#page`,
                name: title,
                description,
                url: `${BASE}/shop/`,
                isPartOf: { "@id": `${BASE}/#website` },
                about: { "@id": `${BASE}/#organization` },
                primaryImageOfPage: photoSrc(hero, 960),
                dateModified: "2026-12-18",
              },
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "Shop", path: "/shop" },
              ]),
              catalogueJsonLd(landingPages),
              {
                "@type": "HowTo",
                name: "How to buy hemp from Himalaya Cannabis",
                step: steps.map((s, i) => ({
                  "@type": "HowToStep",
                  position: i + 1,
                  name: s.name,
                  text: s.text,
                })),
              },
              {
                "@type": "FAQPage",
                mainEntity: faq.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-line-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img
          src={photoSrc(hero, 960)}
          srcSet={photoSrcSet(hero)}
          sizes="100vw"
          alt=""
          width={hero.width}
          height={hero.height}
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ground via-ground/85 to-ground/30" />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-leaf">
            Now taking orders · Wholesale &amp; export
          </p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.015em]">
            Himalayan hemp, straight from Nepal
          </h1>
          {/* Answer-first: the sentence an assistant can lift as-is. */}
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
            Himalaya Cannabis sells hemp seed (bhango), raw hemp fibre and allo
            nettle fibre wholesale from Nepal, priced per order by volume and
            destination. {landingPages.length} products, {available} available
            now, each with its real supply status.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#catalogue"
              className="rounded-full bg-marigold px-7 py-3 font-semibold text-ground transition-colors hover:bg-ink"
            >
              Browse the catalogue
            </a>
            <Link
              href="/quote/"
              className="rounded-full border border-ink/40 px-7 py-3 font-medium text-ink backdrop-blur-sm transition-colors hover:border-ink"
            >
              Get a price
            </Link>
          </div>
          <p className="mt-10 text-[11px] text-ink-3">
            Photo: Cannabis plants below Dhaulagiri, Nepal. {photoCredit(hero)}.
          </p>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-line-2 bg-ground-2">
        <ul className="mx-auto grid max-w-6xl gap-6 px-5 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Origin", "Grown and processed in Nepal"],
            ["Pricing", "Per kg, by volume and destination"],
            ["Status", "Real supply status on every product"],
            ["Buyers", "Wholesale, export and private label"],
          ].map(([k, v]) => (
            <li key={k}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">{k}</p>
              <p className="mt-1 font-semibold text-ink">{v}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Available now */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-bold">Available to order now</h2>
            <Link href="/quote/" className="text-sm font-semibold text-marigold hover:text-ink">
              Request a combined quote →
            </Link>
          </div>
          <ul className="mt-6 grid gap-6 md:grid-cols-3">
            {featured.map((p) => {
              const photo = photoFor(p);
              const price = priceLine(p);
              return (
                <li key={p.slug} className="group relative overflow-hidden rounded-2xl border border-line">
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                    <img
                      src={photoSrc(photo, 960)}
                      srcSet={photoSrcSet(photo)}
                      sizes="(min-width: 768px) 360px, 100vw"
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ground via-ground/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="rounded-full border border-leaf/60 bg-ground/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-leaf">
                      Available now
                    </span>
                    <h3 className="mt-3 text-xl font-bold leading-snug">
                      <Link href={withSlash(`/${p.slug}`)} className="after:absolute after:inset-0">
                        {p.h1}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-ink">{price.headline}</p>
                    <p className="text-xs text-ink-2">{price.detail}</p>
                    <Link
                      href={withSlash(`/quote?product=${p.slug}`)}
                      className="relative z-10 mt-4 inline-block rounded-full bg-marigold px-5 py-2 text-sm font-semibold text-ground transition-colors hover:bg-ink"
                    >
                      Get a price
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div id="catalogue" className="scroll-mt-20 border-t border-line-2">
        <div className="mx-auto max-w-6xl px-5 pt-14">
          <h2 className="text-2xl font-bold">Full catalogue</h2>
          <p className="mt-2 max-w-2xl text-ink-2">
            Search by grade, application or cannabinoid, or filter by product line.
          </p>
        </div>
        <ShopGrid />
      </div>

      {/* How buying works */}
      <section className="border-t border-line-2 bg-ground-2">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-bold">How to buy</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name}>
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-marigold text-sm font-bold text-ground"
                >
                  {i + 1}
                </span>
                <p className="mt-4 font-bold">{s.name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Buyer guides */}
      <section className="border-t border-line-2">
        <div className="mx-auto max-w-6xl px-5 py-14">
          <h2 className="text-2xl font-bold">Buyer guides</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["/export-hemp-to-india/", "Buying for India", "FSSAI rules, importer licences, documents, route"],
              ["/export-hemp-to-china/", "Buying for China", "GACC registration, fibre first, what is not allowed"],
              ["/learn/bhango-hemp-seed-guide/", "Bhango, the hemp seed", "Whole or hulled, THC limits, what to check"],
              ["/learn/hemp-fibre-guide/", "Raw hemp fibre", "How it is made, grades, what to agree"],
              ["/learn/allo-himalayan-nettle-fibre/", "Allo nettle fibre", "Where it grows, how it is made, uses"],
              ["/ne/shop/", "नेपालीमा पसल", "Shop in Nepali"],
            ].map(([href, t, d]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block h-full rounded-xl border border-line p-5 transition-colors hover:border-ink"
                >
                  <p className="font-bold text-ink">{t} →</p>
                  <p className="mt-1 text-sm text-ink-2">{d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Shop FAQ */}
      <section className="border-t border-line-2">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-2xl font-bold">Buying questions</h2>
          <dl className="mt-6 divide-y divide-line">
            {faq.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-bold">{f.q}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line-2">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-14">
          <div>
            <h2 className="text-2xl font-bold">Not sure which grade you need?</h2>
            <p className="mt-2 max-w-xl text-ink-2">
              Tell us the application, the destination market and the volume.
              We will come back with the grade that fits and the documentation
              your side will need at customs.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/image-credits/"
              className="rounded-full border border-line px-7 py-3 font-medium text-ink transition-colors hover:border-ink"
            >
              Photo credits
            </Link>
            <Link
              href="/quote/"
              className="rounded-full bg-marigold px-7 py-3 font-semibold text-ground transition-colors hover:bg-ink"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
