import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { company } from "@/lib/company";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  metadataBase: new URL("https://himalayacannabis.com"),
  title: {
    default: "Himalaya Cannabis — Himalayan Hemp, Nepal",
    template: "%s — Himalaya Cannabis",
  },
  description:
    "Medical and industrial hemp from Nepal, built licence by licence — textiles, seed foods, CBD wellness, and ayurvedic products. No recreational sales.",
  keywords: [
    "Himalaya Cannabis",
    "Nepal hemp",
    "industrial hemp Nepal",
    "medical cannabis Nepal",
    "hemp textiles",
    "hemp seed oil",
    "bhango",
    "CBD Nepal",
  ],
  authors: [{ name: company.name, url: "https://himalayacannabis.com" }],
  creator: company.name,
  publisher: company.name,
  alternates: { canonical: "/", languages: { en: "/", ne: "/ne" } },
  openGraph: {
    type: "website",
    url: "https://himalayacannabis.com",
    siteName: company.name,
    title: `${company.name} — Himalayan Hemp & Medical Cannabis, Nepal`,
    description:
      "Medical and industrial hemp from the Himalayan and hilly regions of Nepal, built licence by licence. Textiles, seed foods, wellness products, and cannabis-sector services.",
    images: [{ url: "https://himalayacannabis.com/opengraph-image.png", width: 2400, height: 1260, alt: "Himalaya Cannabis" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} — Himalayan Hemp, Nepal`,
    description:
      "Medical and industrial hemp from the Himalayan regions of Nepal, built licence by licence. No recreational sales.",
  },
  robots: { index: true, follow: true },
  // Ownership tokens for Google Search Console / Bing Webmaster Tools. Each tag
  // is only emitted once its token is filled in lib/company.ts.
  verification: {
    ...(company.searchVerification.google && { google: company.searchVerification.google }),
    ...(company.searchVerification.bing && {
      other: { "msvalidate.01": company.searchVerification.bing },
    }),
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://himalayacannabis.com/#organization",
      name: company.name,
      legalName: company.name,
      alternateName: company.nameNepali,
      slogan: company.tagline,
      url: "https://himalayacannabis.com",
      logo: "https://himalayacannabis.com/icon.svg",
      email: company.email,
      description: company.natureOfBusiness,
      ...(Object.values(company.social).some(Boolean)
        ? { sameAs: Object.values(company.social).filter(Boolean) }
        : {}),
      foundingDate: company.foundingDate,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "OCR Registration Number",
        value: company.registrationNumber,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kathmandu",
        addressRegion: "Bagmati Province",
        addressCountry: "NP",
      },
      areaServed: [
        { "@type": "Country", name: "Nepal" },
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "China" },
      ],
      knowsAbout: company.knowsAbout,
      knowsLanguage: ["en", "ne"],
    },
    {
      "@type": "WebSite",
      "@id": "https://himalayacannabis.com/#website",
      url: "https://himalayacannabis.com",
      name: company.name,
      description: company.natureOfBusiness,
      inLanguage: ["en", "ne"],
      publisher: { "@id": "https://himalayacannabis.com/#organization" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
