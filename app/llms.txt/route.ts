import { articles } from "@/lib/articles";
import { landingPages } from "@/lib/landing";
import { company, productCategories, services } from "@/lib/company";
import { priceLine } from "@/lib/pricing";

export const dynamic = "force-static";

const base = "https://himalayacannabis.com";

export function GET() {
  const body = `# ${company.name}

> ${company.name} (${company.nameNepali}) is Nepal's compliance-first medical and industrial cannabis (hemp) company, incorporated under the Companies Act, 2063 (2006 A.D.), registered in Kathmandu. The company is open for orders: it supplies hemp seed (bhango), raw hemp fibre and allo (Himalayan nettle) fibre wholesale and for export, quoted per order at ${base}/shop/. It works with industrial hemp (THC below 0.3%) from the Himalayan and hilly regions of Nepal, with laboratory testing required for every product before sale. We never engage in recreational transactions — that prohibition is written into our Articles of Association.

Key facts:
- Registered office: ${company.registeredOffice}
- Registration number: ${company.registrationNumber} (${company.registrationAuthority})
- Founded: ${company.foundingDate}
- Contact: ${company.email}${company.whatsapp ? ` · WhatsApp +${company.whatsapp}` : ""}
- Last updated: 2026-12-18
- Product lines: ${productCategories.map((c) => c.name).join(", ")}
- Available to order now (wholesale and export, quoted per request at ${base}/quote/): ${landingPages
    .filter((p) => p.status === "available" && p.category !== "land" && p.category !== "service")
    .map((p) => p.h1)
    .join("; ")}
${Object.values(company.social).some(Boolean) ? `- Official profiles: ${Object.values(company.social).filter(Boolean).join(", ")}\n` : ""}- Industry services: ${services.map((s) => s.name).join(", ")}
- Recreational cannabis remains illegal in Nepal; only licensed medical and industrial activity is contemplated by law.

## Pages

- [Home](${base}/): Company overview and mission
- [About](${base}/about/): Company story and registration facts
- [Products](${base}/products/): Hemp textiles, seed foods (bhango), CBD wellness, ayurvedic, cosmetics
- [Request a Quote](${base}/quote/): Structured bulk/wholesale RFQ intake — volume, destination, timeline
- [Lab & Services](${base}/services/): THC/CBD testing laboratory, seed supply, seed-to-sale systems, consultancy
- [Investors](${base}/investors/): Investment opportunity and company facts (private discussions only; not a public offering)
- [Land](${base}/land/): Hemp and cannabis farmland in Nepal — landowners sell/lease hill land; buyers register interest in licensed hemp farmland
- [Hemp Wellness Valley](${base}/hemp-wellness-valley/): Concept — a planned 500-ropani flagship site combining ayurvedic hemp spa, farm-to-table dining, transparency tours, eco-lodges, farmer training, and a heritage pavilion
- [Careers](${base}/careers/): Cultivation, laboratory, product, compliance, hospitality, and sales roles as licensed operations come online
- [Volunteer & Work-Exchange](${base}/volunteer/): Work-exchange placements, hospitality apprenticeships, research placements, corporate volunteer days, and NGO partnerships
- [Nepal Cannabis Law Tracker](${base}/nepal-cannabis-tracker/): Current status of cannabis/hemp regulation in Nepal — federal law, Gandaki act, licensing gates, unresolved questions. Maintained reference.
- [Nepal Cannabis News](${base}/nepal-cannabis-news/): Dated, sourced entries on each regulatory development; RSS at ${base}/nepal-cannabis-news/feed.xml
- [Supreme Court cannabis order, explained](${base}/supreme-court-cannabis-order/): What the 2026 mandamus requires, what it excludes, the three-month deadline and its uncertainty
- [Heavy metals in hemp](${base}/heavy-metals-in-hemp/): Why hemp takes up cadmium, lead, arsenic and mercury; published reference limits; how to check a supplier
- [How to read a hemp certificate of analysis](${base}/hemp-certificate-of-analysis/): COA panels, units, EU THC limits for hemp seed foods in mg/kg, red flags
- [Nepali landrace cannabis](${base}/himalayan-landrace-cannabis/): History of cannabis in Nepal, the 1973 licence cancellation, why landraces are not industrial hemp
- [Press & media kit](${base}/press/): Company facts, boilerplate, logo files, citable pages
- [Compliance](${base}/compliance/): Licensing commitments and Nepal's legal framework
- [FAQ](${base}/faq/): Common questions about legality, products, and supply
- [Press & Media](${base}/press/): Boilerplate, company facts, and media contact
- [नेपाली](${base}/ne/): Nepali-language company page with FAQ (गाँजा कानून, भाङ्गो, लाइसेन्स, जग्गा)

## Shop — how to buy

- [Shop](${base}/shop/): Full catalogue with supply status and price basis for every product
- Available to order now (wholesale and export): ${landingPages
    .filter((p) => p.status === "available" && p.category !== "land" && p.category !== "service")
    .map((p) => `[${p.h1}](${base}/${p.slug}/) — ${priceLine(p).headline.toLowerCase()}`)
    .join("; ")}
- Pricing: quoted per order by product, volume, grade, packing and destination. Request a written quote at ${base}/quote/ or ${company.email}.
- Ordering steps: choose a product; send product, quantity and delivery country; receive a written quote with price per unit, delivery basis and required export documents; confirm and ship from Nepal.
- Exports: enquiries welcome; the destination country's rules on hemp seed and fibre are confirmed before quoting. Buyer guides: [India](${base}/export-hemp-to-india/) (FSSAI standard 2.16, importer licences, documents, overland route) and [China](${base}/export-hemp-to-china/) (GACC Decree 248 registration, phytosanitary rules, CBD ban).
- [Shop in Nepali / नेपालीमा पसल](${base}/ne/shop/)
- Not for sale: cannabinoid (CBD/THC) extracts are planned and licence-gated; no recreational cannabis is sold.
- Product photos on the site are illustrative (Wikimedia Commons, open licences), not photos of company stock.

## Markets & Services

${landingPages
  .map((p) => `- [${p.h1}](${base}/${p.slug}/): ${p.description}`)
  .join("\n")}

## Learn — Cannabis & Hemp in Nepal

${articles
  .map((a) => `- [${a.title}](${base}/learn/${a.slug}/): ${a.description}`)
  .join("\n")}

## Optional

- [Full article text](${base}/llms-full.txt): Complete text of all Learn articles
- [Privacy](${base}/privacy/)
- [Terms](${base}/terms/)
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
