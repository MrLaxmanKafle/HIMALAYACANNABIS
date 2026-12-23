import type { Metadata } from "next";

/**
 * Reference guides: buyer education and heritage pages that answer a question a
 * searcher types without the word "Nepal" in it.
 *
 * Figures quoted from regulations name the regulation, and the page carries a
 * review date. Where a number could not be confirmed against a primary text it
 * is left out and the regulation is named instead — a guide that is wrong on a
 * limit is worse than one that sends the reader to the source.
 */

export type GuideTable = {
  caption: string;
  head: string[];
  rows: string[][];
  note?: string;
};

export type GuideSection = {
  h: string;
  ps?: string[];
  list?: string[];
  table?: GuideTable;
};

export type Guide = {
  slug: string;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  lede: string;
  /** 40–60 word direct answer, shown first and marked speakable. */
  answer: string;
  published: string;
  updated: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  sources: { name: string; url: string }[];
  sourceNote: string;
  cta: { href: string; label: string }[];
};

const BASE = "https://himalayacannabis.com";

export const guides: Guide[] = [
  {
    slug: "heavy-metals-in-hemp",
    eyebrow: "Buyer guide",
    h1: "Heavy metals in hemp: why it happens and how to check a supplier",
    metaTitle: "Heavy Metals in Hemp — Limits, Testing, Supplier Checks",
    description:
      "Why hemp absorbs cadmium, lead, arsenic and mercury from soil, the limits buyers are held to, and the checks to run on any hemp supplier before ordering.",
    keywords: [
      "heavy metals in hemp",
      "heavy metals in hemp seed oil",
      "cadmium in hemp",
      "hemp heavy metal testing",
      "hemp phytoremediation",
      "hemp supplier due diligence",
    ],
    lede: "The most common reason a hemp shipment fails testing is not THC. It is what the plant took out of the ground.",
    answer:
      "Hemp absorbs heavy metals from soil more readily than most crops, which is why it is planted to clean contaminated land. Cadmium, lead, arsenic and mercury can reach seed, fibre and extracts. Before ordering, ask for a lot-specific certificate from an ISO/IEC 17025 laboratory covering all four metals, and for the history of the growing site.",
    published: "2026-11-28",
    updated: "2026-11-28",
    sections: [
      {
        h: "Why does hemp take up heavy metals?",
        ps: [
          "Hemp grows fast, roots deep and tolerates soils that stunt other crops. Those traits make it useful for phytoremediation: planting a crop to draw contaminants out of soil. Hemp has been trialled for this on industrially polluted land, including near Chernobyl in the 1990s.",
          "The same uptake that cleans a field contaminates a harvest. A hemp crop is a record of the soil and water it grew in, and a buyer of hemp seed, oil, fibre or extract is buying that record whether or not anyone tested it.",
        ],
      },
      {
        h: "Which metals matter?",
        list: [
          "Cadmium — the most mobile into plant tissue and the one most likely to reach seed. Sources include phosphate fertiliser, mining and industrial fallout.",
          "Lead — from legacy fuel, paint and industry. It tends to stay in roots, but dust and soil on harvested material carry it too.",
          "Arsenic — from groundwater in some regions and from old pesticides. Irrigation water is a route, not only soil.",
          "Mercury — from mining and coal burning. Usually the lowest of the four in plant material, but tested for the same reasons.",
        ],
      },
      {
        h: "Where in the plant do the metals end up?",
        ps: [
          "As a general pattern, concentrations are highest in roots, then leaves and flower, then stem, and lowest in seed. It varies with the metal, the cultivar and the soil, so the pattern is a guide and not a guarantee.",
          "Processing shifts the picture. When seed is pressed, metals stay largely with the solid cake and not the oil, so hemp seed oil usually carries less than the seed it came from and protein powder made from the cake carries more. Extraction from flower can concentrate whatever the flower held. That puts flower extracts at the high-risk end, seed cake and protein in the middle, and seed oil and fibre at the lower end.",
        ],
      },
      {
        h: "What limits are buyers held to?",
        ps: [
          "Limits depend on the market and on what the product is: food, cosmetic, medicine or inhaled cannabis product. Two published reference points show the scale, and a third names where the European food limits sit.",
        ],
        table: {
          caption: "Published heavy-metal reference limits",
          head: ["Standard", "Cadmium", "Lead", "Arsenic", "Mercury"],
          rows: [
            ["California, inhalable cannabis products (µg/g)", "0.2", "0.5", "0.2", "0.1"],
            ["California, other cannabis products (µg/g)", "0.5", "0.5", "1.5", "3.0"],
            ["ICH Q3D, oral medicines, permitted daily exposure (µg/day)", "5", "5", "15", "30"],
          ],
          note: "California figures are the action levels in Cal. Code Regs. Tit. 4 § 15723; several US states have adopted the same numbers. ICH Q3D is the pharmaceutical guideline many cannabis limits are derived from. For food sold in the EU, maximum levels for lead and cadmium in oilseeds and vegetable oils are set in Regulation (EU) 2023/915 by product category — read the current consolidated text for the category your product falls in. Limits change; confirm before you rely on any figure here.",
        },
      },
      {
        h: "How do you check a hemp supplier?",
        list: [
          "Ask for a certificate of analysis for the specific lot you are buying, not a representative or annual one.",
          "Confirm it reports cadmium, lead, arsenic and mercury individually, by ICP-MS, with units.",
          "Check the laboratory holds ISO/IEC 17025 accreditation and that metals testing is inside its accredited scope.",
          "Look at the limit of quantification for each metal. A result of 'not detected' means little if the method could not see below your limit.",
          "Ask for a soil analysis of the growing site and what the land was used for before hemp.",
          "Ask what irrigates the crop and which fertilisers are applied. Phosphate fertiliser is a known cadmium source.",
          "Test a retained sample yourself on arrival, at least for the first lots from a new supplier.",
        ],
      },
      {
        h: "What are the warning signs?",
        list: [
          "A certificate with a potency panel and no metals panel.",
          "One certificate offered for every lot, or a date older than the harvest.",
          "A supplier who cannot say where the crop was grown, or on what kind of land.",
          "Results reported as 'pass' with no numbers and no stated limit.",
          "Unusually cheap material from a region with heavy industry or mining.",
        ],
      },
      {
        h: "Where does Nepali hemp stand?",
        ps: [
          "Most hill farmland in Nepal has no industrial history and has seen little synthetic input, which is an advantage in principle. It is not a result. Natural geology and water can carry metals too: arsenic in groundwater is documented in parts of Nepal's southern plains.",
          "Our position is that origin claims need paperwork. We test soil before a plot is planted and each lot before it ships, at an accredited laboratory, and publish what we find. We have no lots yet, so we have no results to show; when we do, they will be on this site whether or not they flatter us.",
        ],
      },
    ],
    faq: [
      {
        q: "Does hemp seed oil contain heavy metals?",
        a: "It can, but usually at lower levels than the seed, because metals stay largely with the solid cake when seed is pressed. The only way to know for a given lot is a certificate of analysis covering cadmium, lead, arsenic and mercury.",
      },
      {
        q: "Is hemp grown to clean contaminated soil safe to use?",
        a: "Not for food, cosmetics or medicine. Hemp grown for phytoremediation has done its job by absorbing contaminants, and that material should stay out of consumer supply chains.",
      },
      {
        q: "What test method is used for heavy metals in hemp?",
        a: "Inductively coupled plasma mass spectrometry, ICP-MS, is the standard method. It measures each metal separately at very low concentrations.",
      },
      {
        q: "How often should hemp be tested for heavy metals?",
        a: "Every lot. Metal content changes with the field, the season and the water, so a result from one harvest says little about the next.",
      },
    ],
    sources: [
      {
        name: "Cal. Code Regs. Tit. 4, § 15723 — Heavy Metals Testing",
        url: "https://law.cornell.edu/regulations/california/4-CCR-15723",
      },
      {
        name: "Commission Regulation (EU) 2023/915 — maximum levels for contaminants in food",
        url: "https://eur-lex.europa.eu/eli/reg/2023/915/oj",
      },
      { name: "ICH Q3D — Guideline for Elemental Impurities", url: "https://www.ich.org/page/quality-guidelines" },
    ],
    sourceNote:
      "General information for buyers, not regulatory advice. Check current limits for your product category and market before placing an order.",
    cta: [
      { href: "/hemp-certificate-of-analysis/", label: "How to read a COA" },
      { href: "/quote/", label: "Request a quote" },
    ],
  },
  {
    slug: "hemp-certificate-of-analysis",
    eyebrow: "Buyer guide",
    h1: "How to read a hemp certificate of analysis",
    metaTitle: "How to Read a Hemp COA — Panels, Units, Red Flags",
    description:
      "A plain guide to hemp and CBD certificates of analysis: what each panel shows, how to read results and limits, and the signs that a COA cannot be trusted.",
    keywords: [
      "hemp certificate of analysis",
      "how to read a COA",
      "hemp COA explained",
      "CBD certificate of analysis",
      "hemp lab report",
      "fake COA",
    ],
    lede: "Every supplier will send you one. This is how to tell whether it says anything about the goods you are buying.",
    answer:
      "A certificate of analysis is a laboratory report on one specific lot. Check five things first: the lot number matches your goods, the report is recent, the laboratory is ISO/IEC 17025 accredited for the tests shown, every panel relevant to your product is present, and each result is given with units against a stated limit.",
    published: "2026-11-28",
    updated: "2026-11-28",
    sections: [
      {
        h: "What is a certificate of analysis?",
        ps: [
          "A certificate of analysis, or COA, is the report a laboratory issues after testing a sample. It describes that sample. Whether it describes your shipment depends on whether the sample came from the same lot, which is why the first things to read are the identifiers and dates, before any results.",
        ],
      },
      {
        h: "What should you check before the numbers?",
        table: {
          caption: "The header of a COA",
          head: ["Field", "What to check"],
          rows: [
            ["Laboratory", "Named, with an address and an ISO/IEC 17025 accreditation number you can look up"],
            ["Lot or batch ID", "Identical to the ID on the goods, the invoice and the packing list"],
            ["Dates", "Sampled, received and reported dates are present and fall after the harvest or production date"],
            ["Sample description", "Matches what you are buying: seed oil is not flower, crude is not distillate"],
            ["Methods", "Each test names its method, such as HPLC or ICP-MS"],
            ["Authorisation", "Signed or electronically authorised by a named person at the laboratory"],
          ],
        },
      },
      {
        h: "What does each panel show?",
        table: {
          caption: "Common COA panels",
          head: ["Panel", "What it shows", "Usual method"],
          rows: [
            ["Cannabinoids", "CBD, THC, THCA and others; total THC counts THCA as well as Δ9-THC", "HPLC"],
            ["Terpenes", "Aroma compounds; relevant to extracts and essential oils", "GC"],
            ["Heavy metals", "Cadmium, lead, arsenic, mercury", "ICP-MS"],
            ["Pesticide residues", "A list of named pesticides against limits", "LC-MS/MS and GC-MS/MS"],
            ["Microbials", "Total aerobic count, yeast and mould, E. coli, Salmonella", "Plate count or qPCR"],
            ["Mycotoxins", "Aflatoxins and ochratoxin A", "LC-MS/MS"],
            ["Residual solvents", "Solvents left from extraction; extracts only", "Headspace GC"],
            ["Oil quality", "Fatty acid profile, peroxide value, free fatty acids; seed oil only", "GC and titration"],
          ],
          note: "Which panels you need depends on the product. Cold-pressed seed oil needs oil quality, metals, pesticides and THC; it does not need residual solvents. An extract needs all of them.",
        },
      },
      {
        h: "How do you read a result line?",
        ps: [
          "Each line should give the analyte, the result, the units, the limit of quantification and the limit it was judged against. A 'pass' with no number and no limit is an opinion, not a result.",
          "'Not detected' and '<LOQ' mean the laboratory could not measure the substance above its method's threshold. That is reassuring only if the threshold is below the limit you have to meet, so read the LOQ column.",
          "Watch the units. mg/kg, µg/g and ppm are the same thing. Percent by weight is ten thousand times larger: 0.3% is 3,000 mg/kg.",
        ],
      },
      {
        h: "Why does THC in mg/kg matter for hemp foods?",
        ps: [
          "Since 1 January 2023 the EU has set maximum THC levels for hemp seed foods: 3.0 mg/kg for hemp seeds and dry products made from them, and 7.5 mg/kg for hemp seed oil, counted as the sum of Δ9-THC and THCA.",
          "A certificate that says only 'THC below 0.3%' tells an EU food buyer nothing, because 0.3% is 3,000 mg/kg and the oil limit is 7.5. For hemp seed oil going to Europe, ask for THC reported in mg/kg with a limit of quantification well under the legal level.",
        ],
      },
      {
        h: "What are the signs a COA cannot be trusted?",
        list: [
          "No lot number, or one that does not match the goods.",
          "A report date before the harvest, or more than a year old.",
          "A laboratory with no accreditation number, or accreditation that does not cover the tests shown.",
          "Only a cannabinoid panel, when the product is going into food or cosmetics.",
          "Fonts, alignment or logos that change within the page, which suggests an edited PDF.",
          "The same certificate supplied for different lots.",
          "The supplier's own laboratory as the only tester.",
        ],
      },
      {
        h: "How can you verify a COA?",
        list: [
          "Look the laboratory up on its national accreditation body's register and read its scope.",
          "Use the report's QR code or reference number on the laboratory's own website, not a link the supplier sends.",
          "Email the laboratory with the report number and ask it to confirm the report is genuine.",
          "Send a sample from your delivery to a laboratory you choose, at least for first orders.",
        ],
      },
      {
        h: "What will a Himalaya Cannabis COA look like?",
        ps: [
          "Each lot we ship will carry a certificate from an independent accredited laboratory, with the panels above that apply to the product, published at a permanent address. No accredited cannabis laboratory operates in Nepal yet, so the testing will be done abroad and the certificate will name the laboratory.",
          "We have not produced a lot yet. Until we have, the typical values on our product pages are class figures from published literature, and they are labelled that way.",
        ],
      },
    ],
    faq: [
      {
        q: "Who issues a certificate of analysis?",
        a: "The testing laboratory. For the result to carry weight with a buyer or regulator, it should be a laboratory independent of the supplier and accredited to ISO/IEC 17025 for the tests on the report.",
      },
      {
        q: "How old can a COA be?",
        a: "It should date from after the lot was produced, and for oils and extracts it should be recent enough that the product has not changed in storage. A certificate older than the lot is for different goods.",
      },
      {
        q: "What does ISO/IEC 17025 mean?",
        a: "It is the international standard for the competence of testing laboratories. Accreditation is granted for specific tests, so check that the tests on your certificate fall inside the laboratory's accredited scope.",
      },
      {
        q: "What does ND mean on a COA?",
        a: "Not detected: the substance was below the level the method can measure. Compare the limit of quantification with the legal limit to see whether that is good enough.",
      },
      {
        q: "How is total THC calculated?",
        a: "Total THC is Δ9-THC plus THCA multiplied by 0.877, which accounts for the weight THCA loses when it converts to THC on heating.",
      },
    ],
    sources: [
      {
        name: "Commission Regulation (EU) 2022/1393 — THC maximum levels in hemp seeds and derived products",
        url: "https://eur-lex.europa.eu/eli/reg/2022/1393/oj/eng",
      },
      {
        name: "Cal. Code Regs. Tit. 4, § 15723 — Heavy Metals Testing",
        url: "https://law.cornell.edu/regulations/california/4-CCR-15723",
      },
      {
        name: "ISO/IEC 17025 — Testing and calibration laboratories",
        url: "https://www.iso.org/ISO-IEC-17025-testing-and-calibration-laboratories.html",
      },
    ],
    sourceNote:
      "General information for buyers, not regulatory advice. Required panels and limits depend on the product and the destination market.",
    cta: [
      { href: "/heavy-metals-in-hemp/", label: "Heavy metals in hemp" },
      { href: "/quote/", label: "Request a quote" },
    ],
  },
  {
    slug: "himalayan-landrace-cannabis",
    eyebrow: "Heritage",
    h1: "Nepali landrace cannabis: the plant's history in the Himalaya",
    metaTitle: "Nepali Landrace Cannabis — History, 1973 Ban, Genetics",
    description:
      "What a cannabis landrace is, how Nepal's were grown and legally traded until 1973, where the genetics went, and why landraces are not industrial hemp.",
    keywords: [
      "Nepali landrace cannabis",
      "Nepalese landrace",
      "Himalayan landrace cannabis",
      "cannabis history Nepal",
      "Nepal cannabis ban 1973",
      "Freak Street hashish shops",
    ],
    lede: "Nepal did not discover cannabis in 2026. It is one of the places the plant comes from, and its return to legality starts with being accurate about that history.",
    answer:
      "A landrace is a plant population shaped over generations by one place, without formal breeding. Nepal's cannabis landraces were grown and legally traded until July 1973, when the government cancelled all cannabis licences. They are mostly high-THC plants, so they do not qualify as industrial hemp under a 0.3% THC limit.",
    published: "2026-11-28",
    updated: "2026-11-28",
    sections: [
      {
        h: "What is a landrace?",
        ps: [
          "A landrace is a locally adapted population of a crop, selected by farmers and by the environment over many generations and never put through a formal breeding programme. It is variable from plant to plant, and it carries traits fitted to its home: day length, altitude, rainfall, pests.",
          "Cannabis grows wild and semi-wild across Nepal's hills. The populations that farmers kept and replanted, valley by valley, are what the word landrace refers to here.",
        ],
      },
      {
        h: "How was cannabis used in Nepal before the ban?",
        list: [
          "Fibre — stem bast spun and woven into cloth, sacks and rope, especially in the western hills.",
          "Seed — bhango, roasted and ground into pickles and chutneys, still eaten in hill kitchens today.",
          "Medicine and ritual — in ayurvedic preparations and in Shaivite religious practice, most visibly at Shivaratri.",
          "Resin — hand-rubbed charas, sold through government-licensed shops in Kathmandu in the 1960s and early 1970s.",
        ],
      },
      {
        h: "What happened in 1973?",
        ps: [
          "Through the 1960s Kathmandu was a stop on the overland route from Europe to South Asia, and its licensed hashish shops, concentrated around Jhochhen, the lane travellers called Freak Street, became known worldwide.",
          "In July 1973 the government cancelled the licences of cannabis shops, dealers and farmers, a decision widely attributed to international and particularly American pressure. The Narcotic Drugs (Control) Act followed in 1976 and remains the federal law today. It draws no line between industrial hemp and drug-type cannabis.",
          "For hill households that grew cannabis as a cash crop, the ban removed an income and offered no substitute. That history is part of why legalisation is argued in Nepal as an agricultural and livelihoods question as much as a drug-policy one.",
        ],
      },
      {
        h: "Where did the genetics go?",
        ps: [
          "Travellers carried seed home, and Nepali lines entered breeding work in Europe and North America from the 1970s. Seed companies still list Nepalese parentage in commercial cultivars.",
          "The country the genetics came from has had no lawful way to grow, study or benefit from them for half a century.",
        ],
      },
      {
        h: "Why are landraces not industrial hemp?",
        ps: [
          "Industrial hemp is defined by a THC ceiling: 0.3% in Gandaki's act and in most hemp laws. Nepali landraces were selected for resin and are well above that. Planted as industrial hemp, they would fail the test.",
          "Licensed industrial cultivation in Nepal will therefore need certified low-THC seed, at first almost certainly imported. That brings its own problem: varieties bred for the long summer days of northern Europe or Canada tend to flower early at Nepal's latitude and stay short. Good Nepali hemp will eventually need low-THC varieties adapted to 28° north, which is breeding work nobody has done yet.",
          "Landraces belong on the medical, scientific and conservation side of any future framework, under licence, and as breeding material for locally adapted lines.",
        ],
      },
      {
        h: "What is at risk?",
        ps: [
          "Fifty years of eradication, and more recently the arrival of imported hybrid seed, erode landrace populations. Once a local population has crossed with outside pollen or been abandoned, it cannot be recovered.",
          "We are not aware of a public collection that conserves Nepal's cannabis landraces. Collecting or characterising them is a controlled activity that would need a licence, and it is the kind of work the Supreme Court's order, which names scientific purposes, could make possible.",
        ],
      },
      {
        h: "What does Himalaya Cannabis claim?",
        ps: [
          "The history, and nothing more yet. We do not hold landrace genetics and we make no claims about cultivars we have not grown and tested. If we collect or characterise landraces under licence, the results will be published here with the dates and the authority under which the work was done.",
        ],
      },
    ],
    faq: [
      {
        q: "Is Nepali landrace cannabis legal to grow?",
        a: "No. Cultivating cannabis without a licence is an offence under Nepal's Narcotic Drugs (Control) Act, 2033, and landraces are high-THC plants that fall outside industrial hemp definitions.",
      },
      {
        q: "Are landraces the same as hemp?",
        a: "No. Hemp is cannabis below a legal THC limit, usually 0.3%. Nepali landraces were selected for resin and exceed that limit.",
      },
      {
        q: "When was cannabis banned in Nepal?",
        a: "Licences for cannabis shops, dealers and farmers were cancelled in July 1973, and the Narcotic Drugs (Control) Act followed in 1976.",
      },
      {
        q: "Can European hemp varieties be grown in Nepal?",
        a: "They can be planted, but varieties bred for northern latitudes tend to flower early and stay short nearer the equator. Locally adapted low-THC varieties would perform better and do not yet exist.",
      },
    ],
    sources: [
      { name: "Cannabis in Nepal — Wikipedia overview and references", url: "https://en.wikipedia.org/wiki/Cannabis_in_Nepal" },
      { name: "The Record — Nepal's quest for legalising cannabis", url: "https://recordnepal.com/nepals-quest-for-legalising-cannabis" },
      { name: "Nepali Times — Nepal is moving to decriminalise cannabis", url: "https://nepalitimes.com/nepal-is-moving-to-decriminalising-cannabis" },
      { name: "Narcotic Drugs (Control) Act, 2033 (1976)", url: "https://www.nepalarchives.com/content/narcotic-drugs-control-act-2033-1976/" },
    ],
    sourceNote:
      "A historical outline drawn from published accounts. It is not a guide to obtaining or growing cannabis, which remains illegal in Nepal without a licence.",
    cta: [
      { href: "/nepal-cannabis-tracker/", label: "Where the law stands now" },
      { href: "/supreme-court-cannabis-order/", label: "The Supreme Court order" },
    ],
  },
  {
    slug: "export-hemp-to-india",
    eyebrow: "Buyer guide · India",
    h1: "Buying hemp from Nepal for India: rules, documents and shipping",
    metaTitle: "Import Hemp from Nepal to India: Rules & Documents",
    description:
      "How Indian buyers import hemp seed, raw hemp fibre and allo fibre from Nepal: FSSAI hemp seed standards, importer licences, documents, labelling and the overland route.",
    keywords: [
      "import hemp seed India",
      "hemp seed supplier for India",
      "FSSAI hemp seed standard",
      "hemp fibre import India",
      "buy hemp from Nepal",
      "allo fibre India",
      "hemp seed Nepal to India",
    ],
    lede: "India is next door, the border is open to road freight, and since 2021 hemp seed is a recognised food under FSSAI rules. Here is what an Indian buyer needs in place before the first truck leaves Nepal.",
    answer:
      "Indian buyers can import Nepali hemp fibre and hemp seed. Fibre moves as a plant product with a phytosanitary certificate. Hemp seed sold as food must meet FSSAI standard 2.16: hulled, non-viable seed with total THC at most 5 mg/kg. The Indian importer needs an IEC, an FSSAI importer licence and FICS clearance at the border.",
    published: "2026-12-23",
    updated: "2026-12-23",
    sections: [
      {
        h: "What you can buy for India",
        list: [
          "Raw hemp fibre and allo (Himalayan nettle) fibre: plant fibres for spinning, weaving, rope and composites.",
          "Hemp seed for food: FSSAI's standard covers hulled, non-viable seed. If your seed is for a food product, order hulled seed or tell us the end use so we quote the right form.",
          "Not for India from us: CBD or any cannabinoid extract, leaves or flowering tops. Cannabis cultivation and its products outside the food standard fall under the NDPS Act, 1985.",
        ],
      },
      {
        h: "FSSAI rules for hemp seed foods",
        ps: [
          "FSSAI recognises hemp seed, hemp seed oil and hemp seed flour as foods under Food Product Standard 2.16. The standard defines hemp seed as hulled, non-viable seed of Cannabis sativa, sets cannabinoid limits, and restricts what the label may say.",
        ],
        table: {
          caption: "FSSAI standard 2.16, key limits",
          head: ["Product", "Total THC (max)", "Other limits"],
          rows: [
            ["Hemp seed (hulled, non-viable)", "5 mg/kg", "Protein ≥ 30%, fat ≥ 45%"],
            ["Hemp seed oil", "10 mg/kg", "Free fatty acids ≤ 0.5%, peroxide value ≤ 10 mEq/kg"],
            ["Hemp seed flour", "5 mg/kg", "Labelled \"Deoiled hemp seed flour\" if made from pressed seed"],
            ["Any food with hemp seed products", "5 mg/kg", "CBD ≤ 75 mg/kg; no CBD health claims"],
          ],
          note: "Labels may say \"hemp\" but must not use \"cannabis\" or \"marijuana\" or show the plant other than the seed, and must not suggest a psychoactive effect. Not permitted in foods for infants up to 24 months.",
        },
      },
      {
        h: "What the Indian importer needs",
        list: [
          "Importer Exporter Code (IEC) from DGFT.",
          "FSSAI central licence with the importer category, for any food line.",
          "A customs broker (CHA) to file the Bill of Entry.",
          "FSSAI clearance through FICS after customs: inspection, sampling and a No Objection Certificate. Imported food must have more than 60% of its shelf life left at clearance.",
          "Indian labelling: net weight, best-before, nutrition, ingredients, veg symbol, batch number and the importer's name and address.",
        ],
      },
      {
        h: "Documents we prepare in Nepal",
        table: {
          caption: "Shipment paperwork from our side",
          head: ["Document", "Fibre", "Hemp seed (food)"],
          rows: [
            ["Commercial invoice and packing list", "Yes", "Yes"],
            ["Phytosanitary certificate", "Yes", "Yes"],
            ["Certificate of origin", "On request", "On request"],
            ["Lab certificate of analysis (THC, moisture)", "On request", "Yes, per lot"],
            ["Plain or private-label packing for India", "—", "Yes, no cannabis wording"],
          ],
        },
      },
      {
        h: "Duty, route and timing",
        ps: [
          "Under the India–Nepal Treaty of Trade, listed primary products, including agricultural and forest produce, cross duty-free and free of quantity limits on a reciprocal basis. Ask your customs broker to confirm the tariff line for your product before you budget duty at zero.",
          "Most freight goes by road through the integrated check posts at Birgunj–Raxaul or Biratnagar–Jogbani. Samples can go by courier. Each quote states the minimum order, packing, delivery basis and the documents for your consignment.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I import hemp seed into India from Nepal?",
        a: "Yes, as a food ingredient that meets FSSAI standard 2.16: hulled, non-viable seed with total THC at most 5 mg/kg. You need an IEC, an FSSAI importer licence and FICS clearance at entry.",
      },
      {
        q: "Is there import duty on hemp fibre from Nepal?",
        a: "Primary products listed under the India–Nepal Treaty of Trade are exempt from basic customs duty on a reciprocal basis. Confirm the tariff line for your shipment with your customs broker.",
      },
      {
        q: "Can the pack say Himalaya Cannabis?",
        a: "Not on food sold in India. FSSAI rules bar the words cannabis and marijuana on hemp food labels, so we pack plain or under your private label with \"hemp seed\" wording.",
      },
      {
        q: "Do you sell CBD to India?",
        a: "No. We supply hemp seed, hemp fibre and allo fibre. Cannabinoid extracts are not part of what we ship.",
      },
    ],
    sources: [
      { name: "FSSAI Food Product Standard 2.16, Hemp seeds and seed products", url: "https://mail.fssai.gov.in/upload/uploadfiles/files/17_%20Chapter%202_16%20(Hemp%20seeds%20and%20seed%20products).pdf" },
      { name: "APEDA, India–Nepal Treaty of Trade summary", url: "https://agriexchange.apeda.gov.in/Ready%20Reckoner/TradeAgreement/NEPAL.aspx" },
      { name: "IndiaFilings, how to import food products into India", url: "https://www.indiafilings.com/learn/how-to-import-food-products-into-india" },
      { name: "FSSAI Food Import Clearance System (FICS)", url: "https://fics.fssai.gov.in/" },
    ],
    sourceNote:
      "Reviewed December 2026 against the sources listed. Rules change: your customs broker and FSSAI have the final word on any consignment. This page is guidance, not legal advice.",
    cta: [
      { href: "/quote/?product=hemp-seeds-nepal", label: "Get a price for India" },
      { href: "/shop/", label: "Browse the shop" },
    ],
  },
  {
    slug: "export-hemp-to-china",
    eyebrow: "Buyer guide · China",
    h1: "Buying hemp from Nepal for China: rules, registration and shipping",
    metaTitle: "Import Hemp from Nepal to China: Rules & Registration",
    description:
      "What Chinese buyers need to import hemp fibre, allo fibre and hemp seed from Nepal: GACC producer registration, phytosanitary rules, the CBD ban and the overland route.",
    keywords: [
      "import hemp from Nepal to China",
      "火麻仁 进口",
      "hemp seed China import",
      "GACC registration hemp seed",
      "hemp fibre China import",
      "Himalayan nettle fibre China",
    ],
    lede: "China grows and processes more hemp than any other country, so Chinese buyers come to Nepal for something specific: Himalayan fibre, handmade allo, and seed with a mountain origin. The rules differ sharply between fibre and food.",
    answer:
      "Hemp fibre and allo fibre can be imported into China with a phytosanitary certificate and pest-free, soil-free packing. Hemp seed for food is harder: since 2022 overseas producers of oilseeds, nuts and seeds must be registered with China Customs (GACC) on the recommendation of their own government. CBD is banned in Chinese cosmetics.",
    published: "2026-12-23",
    updated: "2026-12-23",
    sections: [
      {
        h: "Fibre first",
        ps: [
          "Raw hemp fibre and allo fibre are the straightforward route into China. Australia's export database for hemp fibre to China lists China's conditions as a phytosanitary certificate and consignments free from pests, soil, weed seeds and extraneous material. Tell us your spinning or weaving spec and we quote grade, bale size and moisture.",
        ],
      },
      {
        h: "Hemp seed for food: registration comes first",
        ps: [
          "China treats hemp seed (火麻仁) as a traditional material used as both food and medicine. Under GACC Decree 248, in force since 1 January 2022, overseas producers of edible oils, oilseeds, and nuts and seeds must be registered with China Customs, recommended by the exporting country's competent authority. Without that registration, food-grade seed cannot clear.",
          "Seed that could germinate is also planting material and falls under separate plant quarantine controls. Before contracting seed for China, confirm with your importer that the product, the form (whole, hulled or heat-treated) and the producer registration are all in place. We will not ship seed to China until they are.",
        ],
      },
      {
        h: "What China does not allow",
        list: [
          "CBD and other cannabinoids in cosmetics: banned since 2021 by the National Medical Products Administration.",
          "Cannabinoid extracts generally: tightly controlled, and outside what we supply.",
          "Industrial hemp inside China is licensed only in a few provinces (notably Yunnan and Heilongjiang) at THC below 0.3%. Rules are set partly by province and change often, so your importer's current advice matters.",
        ],
      },
      {
        h: "Documents and route",
        table: {
          caption: "Typical paperwork for a China consignment",
          head: ["Document", "Fibre", "Hemp seed (food)"],
          rows: [
            ["Commercial invoice and packing list", "Yes", "Yes"],
            ["Phytosanitary certificate", "Yes", "Yes"],
            ["Certificate of origin", "On request", "Yes"],
            ["GACC overseas producer registration number on pack", "—", "Required"],
            ["Lab certificate of analysis", "On request", "Yes, per lot"],
          ],
        },
        ps: [
          "Overland freight crosses at Rasuwagadhi–Kerung. Sea freight leaves through an Indian port under the Nepal–India transit arrangements. Each quote states the minimum order, delivery basis and documents for your shipment.",
        ],
      },
    ],
    faq: [
      {
        q: "Can I import hemp fibre from Nepal into China?",
        a: "Yes. Raw hemp and allo fibre ship with a phytosanitary certificate and must be free of pests, soil and weed seeds. Australia's export database for hemp fibre to China lists no import permit.",
      },
      {
        q: "Can I import hemp seed from Nepal into China?",
        a: "Only once the producer is registered with China Customs under Decree 248 and the seed form meets quarantine rules. We confirm both with your importer before taking a seed order for China.",
      },
      {
        q: "Can hemp products with CBD go to China?",
        a: "No. China banned CBD in cosmetics in 2021 and controls cannabinoids. We do not supply cannabinoid products.",
      },
    ],
    sources: [
      { name: "GACC Decree 248, CFIA courtesy translation", url: "https://inspection.canada.ca/eng/1654884477178/1654884477986" },
      { name: "CMS, cannabis law and legislation in China", url: "https://cms.law/en/int/expert-guides/cms-expert-guide-to-a-legal-roadmap-to-cannabis/china" },
      { name: "USDA FAS, China's hemp and hemp products import policies (2021)", url: "https://www.fas.usda.gov/data/china-chinas-hemp-and-hemp-products-import-policies" },
      { name: "Australian MICOR, hemp fibre to China", url: "https://micor.agriculture.gov.au/plants/china_cn/hemp-fibre" },
      { name: "ChemLinked, CBD banned in Chinese cosmetics", url: "https://cosmetic.chemlinked.com/news/cosmetic-news/the-end-of-cbd-products-in-china" },
    ],
    sourceNote:
      "Reviewed December 2026. China's hemp rules are set partly by province and change often; your importer and China Customs have the final word. This page is guidance, not legal advice.",
    cta: [
      { href: "/quote/?product=allo-fibre-nepal", label: "Get a price for China" },
      { href: "/shop/", label: "Browse the shop" },
    ],
  },
];

export function getGuide(slug: string): Guide {
  const g = guides.find((x) => x.slug === slug);
  if (!g) throw new Error(`Unknown guide: ${slug}`);
  return g;
}

export function guideUrl(g: Guide) {
  return `${BASE}/${g.slug}/`;
}

export function guideMetadata(g: Guide): Metadata {
  const url = guideUrl(g);
  const img = `${url}opengraph-image.png`;
  return {
    title: { absolute: `${g.metaTitle} | Himalaya Cannabis` },
    description: g.description,
    keywords: g.keywords,
    openGraph: {
      title: g.metaTitle,
      description: g.description,
      url,
      type: "article",
      publishedTime: g.published,
      modifiedTime: g.updated,
      images: [{ url: img, width: 2400, height: 1260, alt: g.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: g.metaTitle,
      description: g.description,
      images: [img],
    },
    alternates: { canonical: `/${g.slug}` },
  };
}

export function guideJsonLd(g: Guide) {
  const url = guideUrl(g);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: "Learn", item: `${BASE}/learn/` },
          { "@type": "ListItem", position: 3, name: g.h1, item: url },
        ],
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: g.h1,
        description: g.description,
        url,
        datePublished: g.published,
        dateModified: g.updated,
        image: `${url}opengraph-image.png`,
        author: { "@id": `${BASE}/#organization` },
        publisher: { "@id": `${BASE}/#organization` },
        isPartOf: { "@id": `${BASE}/#website` },
        articleBody: [g.answer, ...g.sections.flatMap((s) => s.ps ?? [])].join(" "),
        citation: g.sources.map((s) => s.url),
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-answer]"] },
      },
      {
        "@type": "FAQPage",
        mainEntity: g.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
