import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { company } from "@/lib/company";
import { breadcrumbJsonLd } from "@/lib/seo";
import { trackerUpdated } from "@/lib/tracker";
import { prettyDate } from "@/lib/news";

const DESC =
  "Press kit for Himalaya Cannabis: company facts, boilerplate, logo files, citable resources on Nepal's cannabis law, and a direct media contact.";

export const metadata: Metadata = {
  title: "Press & Media Kit",
  description: DESC,
  openGraph: {
    title: "Press & Media Kit — Himalaya Cannabis",
    description: DESC,
    url: "https://himalayacannabis.com/press",
    type: "website",
    images: [
      {
        url: "https://himalayacannabis.com/press/opengraph-image.png",
        width: 2400,
        height: 1260,
        alt: "Himalaya Cannabis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Press & Media Kit — Himalaya Cannabis",
    description: DESC,
    images: ["https://himalayacannabis.com/press/opengraph-image.png"],
  },
  alternates: { canonical: "/press" },
};

const shortBoilerplate =
  "Himalaya Cannabis Pvt. Ltd. is a Nepali hemp and cannabis company registered in Kathmandu. It supplies Himalayan natural fibre, is building licensed cultivation and processing of medical and industrial hemp, and publishes the Nepal Cannabis Law Tracker.";

const longBoilerplate =
  "Himalaya Cannabis Pvt. Ltd. is a Nepali company incorporated in 2026 under the Companies Act, 2063, with its registered office in Kathmandu. Its work covers Himalayan natural fibre including allo and hemp textiles, hemp seed oil and foods, and the licensed cultivation and processing of medical and industrial hemp as Nepal's legal framework comes into force. The company publishes the Nepal Cannabis Law Tracker and Nepal Cannabis News, English-language records of the country's cannabis regulation. Its Articles of Association prohibit any transaction for recreational purposes.";

const facts = [
  { label: "Company name", value: company.name },
  { label: "Name in Nepali", value: company.nameNepali },
  { label: "Registered", value: `${company.registrationAuthority}, no. ${company.registrationNumber}` },
  { label: "Incorporated", value: "15 July 2026, under the Companies Act, 2063 (2006)" },
  { label: "Registered office", value: company.registeredOffice },
  { label: "Sector", value: "Hemp, natural fibre and medical and industrial cannabis" },
  { label: "Website", value: company.domain },
  { label: "Media contact", value: company.email },
];

const topics = [
  "The Supreme Court's 2026 order on cannabis regulation and its deadline",
  "Gandaki Province's cannabis act and what has to happen before a licence can issue",
  "What Nepal can and cannot lawfully export today",
  "Allo, hemp fibre and the hill households that process them",
  "The history of cannabis in Nepal before and after 1973",
  "How Nepal compares with neighbouring hemp jurisdictions",
];

const resources = [
  {
    href: "/nepal-cannabis-tracker/",
    label: "Nepal Cannabis Law Tracker",
    note: "Current status of federal and provincial law",
  },
  {
    href: "/nepal-cannabis-news/",
    label: "Nepal Cannabis News",
    note: "Dated, sourced entries on each development, with an RSS feed",
  },
  {
    href: "/supreme-court-cannabis-order/",
    label: "The Supreme Court order, explained",
    note: "What was ordered, what was not, and the deadline",
  },
  {
    href: "/himalayan-landrace-cannabis/",
    label: "Nepali landrace cannabis",
    note: "The plant's history in Nepal and the 1973 ban",
  },
  {
    href: "/compliance/",
    label: "Compliance and licensing",
    note: "The licences the company holds and what each permits",
  },
];

const colours = [
  { name: "Forest", hex: "#0D1912" },
  { name: "Leaf", hex: "#2E7D32" },
  { name: "Marigold", hex: "#E0A83E" },
  { name: "Cream", hex: "#F2EDE0" },
];

const jsonLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Press & Media", path: "/press" },
]);

export default function PressPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        title="Press & Media"
        lede="Company facts, copy you can lift, logo files, and the pages we maintain on Nepal's cannabis law. For anything else, write to us and a person will answer."
      />

      <section className="mx-auto max-w-3xl px-5 py-14">
        <h2 className="text-xl font-bold">Company facts</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {facts.map((f) => (
            <div key={f.label} className="grid gap-1 py-4 sm:grid-cols-3">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                {f.label}
              </dt>
              <dd className="sm:col-span-2">{f.value}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-14 text-xl font-bold">Boilerplate</h2>
        <p className="mt-2 text-sm text-ink-3">Short</p>
        <p className="mt-2 rounded-xl border border-line bg-ground-2 p-6 leading-relaxed text-ink-2">
          {shortBoilerplate}
        </p>
        <p className="mt-6 text-sm text-ink-3">Long</p>
        <p className="mt-2 rounded-xl border border-line bg-ground-2 p-6 leading-relaxed text-ink-2">
          {longBoilerplate}
        </p>

        <h2 className="mt-14 text-xl font-bold">What we can speak to</h2>
        <ul className="mt-4 space-y-3">
          {topics.map((t) => (
            <li key={t} className="flex gap-3 leading-relaxed text-ink-2">
              <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-marigold" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 leading-relaxed text-ink-2">
          We will tell you what we know from documents, what we know only from
          reporting, and what we do not know. We do not comment on recreational
          use beyond the fact that it remains illegal in Nepal.
        </p>

        <h2 className="mt-14 text-xl font-bold">Pages you can cite</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {resources.map((r) => (
            <div key={r.href} className="py-4">
              <dt>
                <Link href={r.href} className="font-semibold text-marigold hover:text-ink">
                  {r.label}
                </Link>
              </dt>
              <dd className="mt-1 text-sm text-ink-2">{r.note}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm leading-relaxed text-ink-2">
          Suggested citation: Himalaya Cannabis, <em>Nepal Cannabis Law Tracker</em>,
          himalayacannabis.com/nepal-cannabis-tracker, reviewed{" "}
          <time dateTime={trackerUpdated}>{prettyDate(trackerUpdated)}</time>. Each
          page carries its own review date; please quote the one on the page
          you use.
        </p>

        <h2 className="mt-14 text-xl font-bold">Logo and colours</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <a
            href="/logo.svg"
            download
            className="flex items-center gap-5 rounded-xl border border-line p-5 transition-colors hover:border-ink"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Himalaya Cannabis logo, full colour" width={64} height={64} />
            <span>
              <span className="block font-semibold">Full colour</span>
              <span className="block text-sm text-ink-3">SVG, scales to any size</span>
            </span>
          </a>
          <a
            href="/logo-mono.svg"
            download
            className="flex items-center gap-5 rounded-xl border border-line bg-[#F2EDE0] p-5 transition-colors hover:border-ink"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mono.svg" alt="Himalaya Cannabis logo, single colour" width={64} height={64} />
            <span>
              <span className="block font-semibold text-[#12241A]">Single colour</span>
              <span className="block text-sm text-[#46574B]">SVG, for one-colour print</span>
            </span>
          </a>
        </div>
        <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {colours.map((c) => (
            <div key={c.hex}>
              <div
                className="h-14 rounded-lg border border-line"
                style={{ background: c.hex }}
                aria-hidden
              />
              <dt className="mt-2 text-sm font-semibold">{c.name}</dt>
              <dd className="font-mono text-xs text-ink-3">{c.hex}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm leading-relaxed text-ink-2">
          Please use the logo unaltered and with clear space around it. It
          should not appear alongside recreational cannabis imagery.
        </p>

        <h2 className="mt-14 text-xl font-bold">Coverage</h2>
        <p className="mt-3 leading-relaxed text-ink-2">
          None to list yet. When the company or its tracker is cited, the
          coverage will be linked here.
        </p>

        <h2 className="mt-14 text-xl font-bold">Media contact</h2>
        <p className="mt-3 leading-relaxed text-ink-2">
          For interviews, background, fact-checking before publication, or
          images, write to us. Tell us your deadline and we will work to it.
        </p>
        <a
          href={`mailto:${company.email}?subject=${encodeURIComponent("[Press] Media inquiry")}`}
          className="mt-6 inline-block rounded-full bg-marigold px-7 py-3 font-semibold text-ground transition-colors hover:bg-ink"
        >
          {company.email}
        </a>
      </section>
    </>
  );
}
