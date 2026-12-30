import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { landingPages } from "@/lib/landing";
import { company } from "@/lib/company";
import { breadcrumbJsonLd } from "@/lib/seo";
import { withSlash } from "@/lib/href";
import { productJsonLd } from "@/lib/product-schema";
import SpecSheet from "@/components/SpecSheet";
import { productCategories } from "@/lib/nav";
import { photoCredit, photoFor, photoSourcePage, photoSrc, photoSrcSet } from "@/lib/images";
import { priceLine } from "@/lib/pricing";
import { AddToQuoteButton } from "@/components/AddToQuote";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) return {};
  const url = `https://himalayacannabis.com/${page.slug}/`;
  const image = `${url}opengraph-image.png`;
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.description,
      url,
      type: "website",
      siteName: "Himalaya Cannabis Pvt. Ltd.",
      images: [{ url: image, width: 2400, height: 1260, alt: page.h1 }],
    },
    other: {
      "article:published_time": "2026-08-13",
      "article:modified_time": "2026-12-18",
      "article:author": "Himalaya Cannabis Pvt. Ltd.",
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.description,
      images: [image],
    },
  };
}

const statusLabel = {
  "in-development": "In development",
  planned: "Planned — licence-gated",
  available: "Available now",
} as const;

export default async function KeywordLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = landingPages.find((p) => p.slug === slug);
  if (!page) notFound();

  const related = page.related
    .map((r) => landingPages.find((p) => p.slug === r))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const photo = photoFor(page);
  const price = priceLine(page);

  const categoryMeta = productCategories.find((c) => c.key === page.category);
  const categoryLabel = categoryMeta?.label ?? "this range";
  const categoryHub = categoryMeta?.hub;
  const siblings = landingPages.filter(
    (p) => p.category === page.category && p.slug !== page.slug,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: page.metaTitle,
        description: page.description,
        url: `https://himalayacannabis.com/${page.slug}/`,
        provider: { "@type": "Organization", name: company.name },
        primaryImageOfPage: photoSrc(photo, 960),
      },
      productJsonLd(page),
      {
        "@type": "FAQPage",
        mainEntity: page.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: page.h1, path: `/${page.slug}` },
      ]),
      ...(page.howTo
        ? [
            {
              "@type": "HowTo",
              name: page.h1,
              description: page.description,
              step: page.howTo.map((s, i) => ({
                "@type": "HowToStep",
                position: i + 1,
                name: s.name,
                text: s.text,
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-line-2">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-14 pt-20 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                page.status === "available" ? "text-leaf" : "text-marigold"
              }`}
            >
              {statusLabel[page.status]}
            </p>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.8rem)] font-extrabold tracking-[-0.015em]">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
              {page.lede}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                // Slash before the query string: next/link normalises this when
                // it renders, but the raw prop is also serialised into the RSC
                // payload, where Google's renderer finds it and crawls the
                // unslashed URL — which then redirects.
                href={withSlash(`/quote?product=${page.slug}`)}
                className="inline-block rounded-full bg-marigold px-7 py-3 font-semibold text-ground transition-colors hover:bg-ink"
              >
                Request a quote
              </Link>
              <AddToQuoteButton slug={page.slug} />
              <a
                href={`mailto:${company.email}?subject=${encodeURIComponent(page.inquirySubject)}`}
                className="text-sm font-semibold text-ink-2 hover:text-marigold"
              >
                or email us directly →
              </a>
            </div>
          </div>

          <figure>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-ground-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, remote CDN thumbnails with srcset */}
              <img
                src={photoSrc(photo, 960)}
                srcSet={photoSrcSet(photo)}
                sizes="(min-width: 1024px) 460px, 100vw"
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2 text-[11px] leading-snug text-ink-3">
              Illustrative photo.{" "}
              {photoSourcePage(photo) ? (
                <a href={photoSourcePage(photo)!} rel="noopener" className="hover:text-ink">
                  {photoCredit(photo)}
                </a>
              ) : (
                photoCredit(photo)
              )}
            </figcaption>
          </figure>
        </div>
      </section>

      {page.howTo && (
        <section className="border-b border-line-2 bg-ground-2">
          <div className="mx-auto max-w-3xl px-5 py-16">
            <h2 className="text-2xl font-bold">{page.h1}: step by step</h2>
            <ol className="mt-8 space-y-8">
              {page.howTo.map((s, i) => (
                <li key={s.name} className="flex gap-5">
                  <span
                    aria-hidden
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-marigold text-sm font-bold text-ground"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{s.name}</p>
                    <p className="mt-1.5 leading-relaxed text-ink-2">
                      {s.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {page.sections.map((s) => (
            <div key={s.h} className="mb-10 last:mb-0">
              <h2 className="text-2xl font-bold">{s.h}</h2>
              {s.ps.map((p, i) => (
                <p key={i} className="mt-4 leading-relaxed text-ink-2">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="mt-10 border-t border-line pt-5 text-sm leading-relaxed text-ink-3">
            {page.statusNote}
          </p>
        </div>

        <aside className="h-fit border-l border-line pl-8">
          <div className="mb-8 rounded-2xl border border-line bg-ground-2 p-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
              Price
            </h2>
            <p className="mt-2 text-lg font-bold text-ink">{price.headline}</p>
            <p className="text-sm text-ink-2">{price.detail}</p>
            <Link
              href={withSlash(`/quote?product=${page.slug}`)}
              className="mt-4 inline-block rounded-full bg-marigold px-5 py-2 text-sm font-semibold text-ground transition-colors hover:bg-ink"
            >
              {page.status === "available" ? "Get a price" : "Register interest"}
            </Link>
            {page.status === "available" && page.category !== "land" && page.category !== "service" && (
              <Link
                href={withSlash(`/quote?product=${page.slug}&sample=1`)}
                className="mt-3 block text-sm font-semibold text-marigold hover:text-ink"
              >
                Request a sample →
              </Link>
            )}
          </div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
            {page.offer.title}
          </h2>
          <ul className="mt-4 space-y-3">
            {page.offer.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-ink-2"
              >
                <span aria-hidden className="text-marigold">
                  —
                </span>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <SpecSheet page={page} />

      <section className="border-y border-line-2 bg-ground-2">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-2xl font-bold">Common questions</h2>
          <dl className="mt-6 divide-y divide-line">
            {page.faq.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-bold">{f.q}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
          Related
        </h2>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={withSlash(`/${r.slug}`)}
              className="font-semibold text-marigold hover:text-ink"
            >
              {r.h1} →
            </Link>
          ))}
          <Link
            href="/land/"
            className="font-semibold text-marigold hover:text-ink"
          >
            Hemp &amp; cannabis farmland →
          </Link>
          {(page.category === "seed-food" || page.category === "fibre") && (
            <>
              <Link
                href={
                  page.slug === "allo-fibre-nepal"
                    ? "/learn/allo-himalayan-nettle-fibre/"
                    : page.category === "fibre"
                      ? "/learn/hemp-fibre-guide/"
                      : "/learn/bhango-hemp-seed-guide/"
                }
                className="font-semibold text-marigold hover:text-ink"
              >
                Buyer&apos;s guide →
              </Link>
              <Link href="/export-hemp-to-india/" className="font-semibold text-marigold hover:text-ink">
                Buying for India →
              </Link>
              <Link href="/export-hemp-to-china/" className="font-semibold text-marigold hover:text-ink">
                Buying for China →
              </Link>
            </>
          )}
        </div>
      </section>

      {/* Full category index — keeps every page one click from its siblings
          so nothing in the catalogue becomes an orphan. */}
      {siblings.length > 0 && (
        <section className="border-t border-line-2 bg-ground-2">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                More in {categoryLabel}
              </h2>
              {categoryHub && categoryHub !== `/${page.slug}` && (
                <Link
                  href={categoryHub}
                  className="text-sm font-semibold text-marigold hover:text-ink"
                >
                  Category overview →
                </Link>
              )}
            </div>
            <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={withSlash(`/${s.slug}`)}
                    className="text-sm text-ink-2 hover:text-marigold"
                  >
                    {s.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
