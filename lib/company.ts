export const company = {
  name: "Himalaya Cannabis Pvt. Ltd.",
  nameNepali: "हिमालय क्यानाबिस प्रा.लि.",
  domain: "himalayacannabis.com",
  tagline: "Himalayan hemp, grown right.",
  registeredOffice: "Kathmandu, Bagmati Province, Nepal",
  incorporation:
    "Incorporated under the Companies Act, 2063 (2006 A.D.), Nepal",
  foundingDate: "2026-07-15",
  registrationNumber: "396894/83/84",
  registrationAuthority: "Office of the Company Registrar, Government of Nepal",
  email: "info@himalayacannabis.com",
  /**
   * WhatsApp number in international format, digits only (e.g. "9779800000000").
   * Empty hides every WhatsApp button on the site.
   */
  whatsapp: "",
  /**
   * Web3Forms access key (web3forms.com — free; the key is public by design and
   * only lets visitors send to the inbox it was created for). With a key, every
   * form on the site submits straight to that inbox. Empty = forms fall back to
   * opening the visitor's email app, as before.
   */
  formsAccessKey: "",
  /**
   * Search-engine ownership tokens: the content="…" value of the HTML-tag
   * verification method in Google Search Console and Bing Webmaster Tools.
   */
  /**
   * Official profiles, e.g. "https://www.youtube.com/@himalayacannabis".
   * Listed as sameAs in the Organization data so search engines and AI
   * assistants tie the channel and the site to the same company. The launch
   * video, when set, is embedded on the homepage.
   */
  social: {
    youtube: "",
    facebook: "",
    instagram: "",
    linkedin: "",
    tiktok: "",
  },
  /** YouTube video ID of the launch film (the part after "v=" or youtu.be/). */
  launchVideoId: "",
  searchVerification: {
    google: "",
    bing: "",
  },
  natureOfBusiness:
    "Cultivation, processing, and manufacturing of medical and industrial cannabis (hemp) and related products.",
  knowsAbout: [
    "industrial hemp",
    "medical cannabis regulation in Nepal",
    "hemp textiles and fibre",
    "hemp seed (bhango)",
    "CBD wellness products",
    "THC and CBD testing",
    "allo (Himalayan nettle) fibre",
    "cannabis licensing in Nepal",
    "hemp farmland and land leasing",
  ],
};

export type ProductCategory = {
  slug: string;
  name: string;
  nameNepali?: string;
  summary: string;
  items: string[];
  status: "available" | "in-development" | "planned";
};

export const productCategories: ProductCategory[] = [
  {
    slug: "textiles-fibre",
    name: "Hemp Textiles & Fibre",
    summary:
      "Fibre, yarn, and cloth spun from Himalayan industrial hemp — durable, breathable, and fully traceable from field to fabric.",
    items: ["Raw hemp fibre", "Hemp yarn", "Woven hemp cloth", "Hemp bags & accessories"],
    status: "available",
  },
  {
    slug: "seed-food",
    name: "Hemp Seed & Foods",
    nameNepali: "भाङ्गो",
    summary:
      "Hemp seed (bhango) has been part of Himalayan kitchens for generations. We package it to modern food-safety standards.",
    items: ["Whole hemp seed", "Hemp seed oil (cold-pressed)", "Hemp seed powder & flour", "Hemp food products"],
    status: "available",
  },
  {
    slug: "cbd-wellness",
    name: "CBD & Wellness",
    summary:
      "CBD and wellness formulations to be produced under licence, laboratory-tested with certified THC content below the legal threshold.",
    items: ["CBD extracts", "Tinctures", "Topicals & balms", "Wellness supplements"],
    status: "planned",
  },
  {
    slug: "ayurvedic",
    name: "Ayurvedic & Medicinal",
    summary:
      "Ayurvedic oils and medicinal preparations that pair traditional Himalayan formulations with certified laboratory testing.",
    items: ["Ayurvedic oils", "Medicinal preparations", "Therapeutic blends"],
    status: "planned",
  },
  {
    slug: "cosmetics",
    name: "Hemp Cosmetics",
    summary:
      "Skin and body care built on hemp seed oil — clean formulations, Himalayan botanicals, and honest labelling.",
    items: ["Hemp soaps", "Skin care oils", "Creams & lotions", "Hair care"],
    status: "planned",
  },
];

export const services = [
  {
    name: "THC/CBD Testing Laboratory",
    summary:
      "A planned certified laboratory for THC/CBD content and quality testing as prescribed by prevailing law — for our own products and as a service to the sector, in collaboration with the relevant authority.",
  },
  {
    name: "Seed Supply & Genetics",
    summary:
      "Research-backed cultivation and seed production for medical and industrial cannabis suited to Nepal's Himalayan and hilly regions.",
  },
  {
    name: "Seed-to-Sale & Compliance Systems",
    summary:
      "Software and tracking systems that give regulators and buyers full traceability from cultivation through processing to sale.",
  },
  {
    name: "Consultancy & Training",
    summary:
      "Packaging, equipment, marketing, consultancy, and training for farmers and enterprises entering Nepal's legal cannabis sector — functioning as a resource centre for the industry.",
  },
];
