import { company } from "@/lib/company";
import { withSlash } from "@/lib/href";
import type { LandingPage } from "@/lib/landing";
import { productCategories } from "@/lib/nav";
import { specPropertiesFor } from "@/lib/specs";
import { photoFor, photoSrc, photoSourcePage, type Photo } from "@/lib/images";
import { termsFor, unitCodeFor } from "@/lib/pricing";

const BASE = "https://himalayacannabis.com";

/**
 * Product and Offer structured data.
 *
 * Why this exists: the 68 product pages carried FAQPage and BreadcrumbList but
 * nothing declaring they were products at all. Google product results and — more
 * importantly for a B2B supplier — the assistants buyers now use to shortlist
 * sources both read Product/Offer. Without it we are invisible to both.
 *
 * Two deliberate omissions:
 *
 * `price` is emitted only from lib/pricing.ts, which stays empty until the
 * company confirms real numbers. Inventing one to satisfy a rich-result
 * requirement would put a figure on the web we would then have to honour or
 * retract.
 *
 * `offers` is emitted only where something can actually be supplied. A product
 * still at the planned stage gets a Product node and no Offer, because an Offer
 * asserts a thing can be bought.
 */

const AVAILABILITY: Record<LandingPage["status"], string | null> = {
  available: "https://schema.org/InStock",
  // PreOrder asserts an order can be placed now, and search engines expect a
  // price with it. We publish neither, so no Offer until the line is available.
  "in-development": null,
  planned: null, // no Offer at all — nothing is on sale
};

/** Land and advisory pages describe a service, not goods held in stock. */
const SERVICE_CATEGORIES: LandingPage["category"][] = ["land", "service"];

/** ImageObject with the credit and licence the photo's CC licence asks for. */
export function imageJsonLd(photo: Photo) {
  const source = photoSourcePage(photo);
  return {
    "@type": "ImageObject",
    contentUrl: photoSrc(photo, 960),
    url: photoSrc(photo, 960),
    caption: photo.alt,
    creditText: photo.author,
    creator: { "@type": "Person", name: photo.author },
    license: photo.licenceUrl,
    acquireLicensePage: source ?? photo.licenceUrl,
    copyrightNotice: `${photo.author}, ${photo.licence}`,
  };
}

export function productJsonLd(page: LandingPage) {
  const url = `${BASE}${withSlash(`/${page.slug}`)}`;
  const availability = AVAILABILITY[page.status];
  const category = productCategories.find((c) => c.key === page.category);
  const isService = SERVICE_CATEGORIES.includes(page.category);

  const node: Record<string, unknown> = {
    "@type": isService ? "Service" : "Product",
    "@id": `${url}#product`,
    name: page.h1,
    description: page.description,
    url,
    image: imageJsonLd(photoFor(page)),
    ...(isService
      ? {
          provider: { "@type": "Organization", "@id": `${BASE}/#organization` },
          areaServed: { "@type": "Country", name: "Nepal" },
        }
      : {
          brand: { "@type": "Organization", "@id": `${BASE}/#organization` },
          manufacturer: {
            "@type": "Organization",
            "@id": `${BASE}/#organization`,
          },
          countryOfOrigin: { "@type": "Country", name: "Nepal" },
        }),
    ...(category ? { category: category.label } : {}),
    // schema.org defines additionalProperty on Product, not on Service.
    ...(isService
      ? {}
      : {
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Supply status",
              value: page.statusNote,
            },
            // The technical sheet, machine-readable — this is what an assistant
            // answering "who supplies cold-pressed hemp seed oil" can actually quote.
            ...specPropertiesFor(page),
          ],
        }),
  };

  if (availability && !isService) {
    const terms = termsFor(page);
    node.offers = {
      "@type": "Offer",
      "@id": `${url}#offer`,
      availability,
      // Only a confirmed price is published (lib/pricing.ts); otherwise quoted per enquiry.
      ...(terms
        ? {
            price: terms.from,
            priceCurrency: terms.currency,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: terms.from,
              priceCurrency: terms.currency,
              referenceQuantity: {
                "@type": "QuantitativeValue",
                value: 1,
                unitCode: unitCodeFor(terms),
              },
            },
          }
        : {}),
      businessFunction: "http://purl.org/goodrelations/v1#Sell",
      eligibleCustomerType: "http://purl.org/goodrelations/v1#Business",
      seller: { "@type": "Organization", "@id": `${BASE}/#organization` },
      url: `${BASE}${withSlash(`/quote?product=${page.slug}`)}`,
      availableAtOrFrom: {
        "@type": "Place",
        address: {
          "@type": "PostalAddress",
          addressCountry: "NP",
        },
      },
    };
  }

  return node;
}

/** The catalogue as an ItemList, for the shop page. */
export function catalogueJsonLd(pages: LandingPage[]) {
  return {
    "@type": "ItemList",
    name: `${company.name} product catalogue`,
    numberOfItems: pages.length,
    itemListElement: pages.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${BASE}${withSlash(`/${p.slug}`)}`,
      name: p.h1,
      image: photoSrc(photoFor(p), 960),
    })),
  };
}
