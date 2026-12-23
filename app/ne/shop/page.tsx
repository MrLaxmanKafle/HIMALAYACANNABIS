import type { Metadata } from "next";
import Link from "next/link";
import { company } from "@/lib/company";
import { landingPages } from "@/lib/landing";
import { withSlash } from "@/lib/href";
import { photoCredit, photoFor, photos, photoSrc, photoSrcSet } from "@/lib/images";
import { breadcrumbJsonLd } from "@/lib/seo";

const BASE = "https://himalayacannabis.com";

const title = "पसल — भाङ्गो, भाङको रेसा र अल्लो थोक बिक्री";
const description =
  "हिमालय क्यानाबिसबाट भाङ्गो (भाङको बीउ), भाङको काँचो रेसा र अल्लोको रेसा थोक तथा निर्यातका लागि किन्नुहोस्। परिमाण र गन्तव्य पठाउनुहोस्, लिखित मूल्य पाउनुहोस्।";

export const metadata: Metadata = {
  title: { absolute: `${title} | हिमालय क्यानाबिस` },
  description,
  keywords: ["भाङ्गो किन्ने", "भाङ्गो थोक", "भाङको रेसा", "अल्लो रेसा", "अल्लो धागो", "हिमालय क्यानाबिस पसल"],
  openGraph: { title, description, url: `${BASE}/ne/shop/`, type: "website", locale: "ne_NP" },
  alternates: { canonical: "/ne/shop", languages: { en: "/shop", ne: "/ne/shop" } },
};

/** Nepali names and copy for the lines on sale now, keyed by English slug. */
const nepali: Record<string, { name: string; text: string }> = {
  "hemp-seeds-nepal": {
    name: "भाङ्गो (भाङको बीउ)",
    text: "पहाडमा फलेको भाङको बीउ — अचार, तेल पेल्न र खाद्य उत्पादनका लागि। सफा गरिएको, थोक परिमाणमा।",
  },
  "hemp-fabric-nepal": {
    name: "भाङको काँचो रेसा",
    text: "धागो कात्न, कपडा बुन्न, डोरी र हस्तकलाका लागि भाङको बोक्राबाट निकालिएको रेसा।",
  },
  "allo-fibre-nepal": {
    name: "अल्लोको रेसा",
    text: "हिमाली सिस्नु (अल्लो) को बलियो र चम्किलो रेसा — कपडा, झोला, गलैँचा र धागोका लागि।",
  },
};

const onSale = landingPages.filter((p) => nepali[p.slug] && p.status === "available");

const steps = [
  { name: "उत्पादन छान्नुहोस्", text: "तलका उत्पादनमध्ये आफूलाई चाहिने छान्नुहोस्।" },
  { name: "परिमाण र ठेगाना पठाउनुहोस्", text: "कति किलो चाहिन्छ, कुन रूपमा, र कहाँ पुर्‍याउनुपर्छ — फारम वा इमेलबाट पठाउनुहोस्।" },
  { name: "लिखित मूल्य पाउनुहोस्", text: "हामी तपाईंको परिमाणअनुसार प्रतिकिलो मूल्य, प्याकिङ र आवश्यक कागजात सहित लिखित मूल्य पठाउँछौं।" },
  { name: "पुष्टि र ढुवानी", text: "मूल्य स्वीकार गरेपछि भुक्तानीका सर्त मिलाएर सामान पठाइन्छ।" },
];

const faq = [
  {
    q: "मूल्य कति पर्छ?",
    a: "मूल्य परिमाण, गुणस्तर, प्याकिङ र गन्तव्यअनुसार फरक पर्ने भएकाले प्रत्येक अर्डरको छुट्टै लिखित मूल्य दिइन्छ। फारममा उत्पादन, परिमाण र ठेगाना पठाउनुहोस्।",
  },
  {
    q: "के तपाईं भारत र चीन निर्यात गर्नुहुन्छ?",
    a: "निर्यातका अनुरोध स्वागत छन्। गन्तव्य देशका नियम र आवश्यक कागजात पहिले पुष्टि गरेर मात्र मूल्य दिइन्छ। भारत र चीनका लागि अंग्रेजीमा विस्तृत खरिदकर्ता निर्देशिका उपलब्ध छ।",
  },
  {
    q: "के तपाईं सीबीडी वा गाँजा बेच्नुहुन्छ?",
    a: "होइन। हामी भाङ्गो, भाङको रेसा र अल्लोको रेसा बेच्छौं। मनोरञ्जनात्मक गाँजाको कारोबार गरिँदैन।",
  },
];

export default function NepaliShopPage() {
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
                name: title,
                description,
                url: `${BASE}/ne/shop/`,
                inLanguage: "ne",
                about: { "@id": `${BASE}/#organization` },
              },
              breadcrumbJsonLd([
                { name: "गृहपृष्ठ", path: "/ne" },
                { name: "पसल", path: "/ne/shop" },
              ]),
              {
                "@type": "FAQPage",
                inLanguage: "ne",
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

      <section className="relative isolate overflow-hidden border-b border-line-2" lang="ne">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img
          src={photoSrc(hero, 960)}
          srcSet={photoSrcSet(hero)}
          sizes="100vw"
          alt=""
          width={hero.width}
          height={hero.height}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ground via-ground/85 to-ground/30" />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-24">
          <p className="text-xs font-semibold tracking-[0.1em] text-leaf">अहिले अर्डर लिँदैछौं · थोक तथा निर्यात</p>
          <h1 className="mt-3 max-w-3xl text-[clamp(2rem,5vw,3.6rem)] font-extrabold leading-tight">
            हिमालयको भाङ, सिधै नेपालबाट
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-2">
            {company.nameNepali} ले भाङ्गो (भाङको बीउ), भाङको काँचो रेसा र अल्लोको रेसा
            थोक तथा निर्यातका लागि बिक्री गर्छ। मूल्य परिमाण र गन्तव्यअनुसार प्रत्येक
            अर्डरमा तय हुन्छ।
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/quote/"
              className="rounded-full bg-marigold px-7 py-3 font-semibold text-ground transition-colors hover:bg-ink"
            >
              मूल्य माग्नुहोस्
            </Link>
            <Link
              href="/shop/"
              lang="en"
              className="rounded-full border border-ink/40 px-7 py-3 font-medium text-ink transition-colors hover:border-ink"
            >
              Shop in English
            </Link>
          </div>
          <p className="mt-10 text-[11px] text-ink-3" lang="en">{photoCredit(hero)}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14" lang="ne">
        <h2 className="text-2xl font-bold">अहिले बिक्रीमा</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-3">
          {onSale.map((p) => {
            const photo = photoFor(p);
            const np = nepali[p.slug];
            return (
              <li key={p.slug} className="overflow-hidden rounded-2xl border border-line bg-ground-2/60">
                <div className="aspect-[4/3] overflow-hidden bg-ground-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img
                    src={photoSrc(photo, 500)}
                    srcSet={photoSrcSet(photo)}
                    sizes="(min-width: 768px) 360px, 100vw"
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold text-leaf">अर्डर लिँदैछौं</p>
                  <h3 className="mt-1.5 text-lg font-bold">{np.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{np.text}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href={withSlash(`/quote?product=${p.slug}`)}
                      className="rounded-full bg-marigold px-4 py-2 text-sm font-semibold text-ground transition-colors hover:bg-ink"
                    >
                      मूल्य माग्नुहोस्
                    </Link>
                    <Link
                      href={withSlash(`/${p.slug}`)}
                      className="text-sm font-semibold text-ink-2 hover:text-marigold"
                    >
                      विवरण (अंग्रेजी) →
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line-2 bg-ground-2" lang="ne">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-2xl font-bold">कसरी किन्ने</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name}>
                <span
                  aria-hidden
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-marigold text-sm font-bold text-ground"
                >
                  {["१", "२", "३", "४"][i]}
                </span>
                <p className="mt-4 font-bold">{s.name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line-2" lang="ne">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="text-2xl font-bold">बारम्बार सोधिने प्रश्न</h2>
          <dl className="mt-6 divide-y divide-line">
            {faq.map((f) => (
              <div key={f.q} className="py-5">
                <dt className="font-bold">{f.q}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-ink-2">
            इमेल:{" "}
            <a href={`mailto:${company.email}`} className="text-marigold hover:text-ink">
              {company.email}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
