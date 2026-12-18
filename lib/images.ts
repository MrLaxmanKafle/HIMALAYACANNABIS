import type { LandingPage } from "@/lib/landing";

/**
 * Product photography.
 *
 * Until we have our own studio and field photos, every product shows a real
 * photograph from Wikimedia Commons. Each one was picked by hand for what it
 * actually shows, and each carries a licence that allows commercial use (CC0,
 * CC BY or CC BY-SA). Those licences require credit, which is why every photo
 * keeps its author, licence and source here, and why the photos are captioned
 * as illustrative wherever they appear: they show the material, not our lot.
 *
 * Files are served from Wikimedia's own image CDN at their standard thumbnail
 * widths. To replace one with our own photo, change `file` to a path under
 * /public (e.g. "/images/products/hemp-seed.jpg") and set `credit` to the
 * company.
 */

export type Photo = {
  /** Wikimedia Commons file name (without "File:"), or a local /public path. */
  file: string;
  /** The thumbnail directory hash Commons uses, e.g. "0/08". Empty for local files. */
  hash: string;
  width: number;
  height: number;
  alt: string;
  author: string;
  licence: string;
  licenceUrl: string;
};

const COMMONS_THUMB = "https://upload.wikimedia.org/wikipedia/commons/thumb";

export const photos = {
  "cannabis-himalaya": {
    file: "Cannabis_plants_in_front_of_the_Dhaulagiri_summit.jpg",
    hash: "0/0e",
    width: 1200,
    height: 800,
    alt: "Cannabis plants growing in the Nepal Himalaya, with the Dhaulagiri summit behind",
    author: "Arne Hückelheim",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "hemp-hearts": {
    file: "Hemp_seeds_protein.jpg",
    hash: "0/08",
    width: 1200,
    height: 675,
    alt: "A heap of hulled hemp seeds (hemp hearts)",
    author: "MPart4",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "hemp-hearts-bowl": {
    file: "Shelled_hemp_seeds.jpg",
    hash: "1/16",
    width: 1200,
    height: 1201,
    alt: "Shelled hemp seeds in a tin with a spoon",
    author: "ElinorD",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "hemp-powder": {
    file: "Hemp_cacao_nibs.jpg",
    hash: "7/73",
    width: 1200,
    height: 1600,
    alt: "Green hemp seed powder beside cacao nibs",
    author: "TudorTulok",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "hemp-seed-oil": {
    file: "HempSeedOil_TasmanianOrganic.jpg",
    hash: "b/b6",
    width: 1200,
    height: 1557,
    alt: "A glass jug of dark green cold-pressed hemp seed oil",
    author: "JasonHS",
    licence: "CC0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  "hemp-fibre": {
    file: "Hemp_fiber.jpg",
    hash: "6/61",
    width: 1200,
    height: 800,
    alt: "Raw hemp bast fibre peeling from the stalk",
    author: "SpessiG",
    licence: "CC0",
    licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  "hemp-fabric": {
    file: "Hemp_fabric.jpg",
    hash: "9/90",
    width: 1200,
    height: 1600,
    alt: "Close-up of natural, undyed woven hemp fabric",
    author: "Gaurav Dhwaj Khadka",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "hemp-hats-nepal": {
    file: "Hemp_Hats_in_Nepal_01.jpg",
    hash: "1/1c",
    width: 1200,
    height: 1600,
    alt: "Patchwork hemp hats for sale in Nepal",
    author: "Sabina Bajracharya",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "allo-plant": {
    file: "Girardinia_diversifolia_01.jpg",
    hash: "0/0f",
    width: 1200,
    height: 800,
    alt: "Allo, the Himalayan giant nettle (Girardinia diversifolia), growing wild",
    author: "Krish Dulal",
    licence: "CC BY-SA 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "hemp-field": {
    file: "Industrial_hemp_field_near_Biedermannsdorf_in_Lower_Austria,_Austria-field_VD_SE_hover_PNr°1281.jpg",
    hash: "d/d1",
    width: 1200,
    height: 777,
    alt: "A field of industrial hemp ready for harvest",
    author: "D-Kuru",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "cannabis-plant": {
    file: "Cannabis_sativa_plant_(4).JPG",
    hash: "d/dd",
    width: 1200,
    height: 800,
    alt: "Leaves and flowering tops of a Cannabis sativa plant",
    author: "Chmee2",
    licence: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  "cannabis-flower": {
    file: "Hampa_Cannabis_sativa_L._(närbild).jpg",
    hash: "7/78",
    width: 1200,
    height: 800,
    alt: "Close-up of a hemp flower, the source of hemp essential oil and terpenes",
    author: "Skalle-Per Hedenhös",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "botanical-oil": {
    file: "Rosemary_Oil_in_a_bottle_and_rosemary_herb.jpg",
    hash: "b/b8",
    width: 1200,
    height: 800,
    alt: "An amber dropper bottle of botanical oil",
    author: "formulatehealth",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  "hemp-cosmetic": {
    file: "Hemp_plastic_cosmetic_jar_and_shampoo_caps_-_BioLite.jpg",
    hash: "c/c5",
    width: 1200,
    height: 1200,
    alt: "Hemp-based cosmetic jar and caps with raw hemp fibre",
    author: "JeremiahDutton",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "lab-hplc": {
    file: "HPLC_-_High-Performance_Liquid_Chromatography_Laboratory_-_Laboratório_de_HPLC_Cromatografia_Líquida_de_Alto_Desempenho.jpg",
    hash: "a/af",
    width: 1200,
    height: 675,
    alt: "An HPLC laboratory, the instrument used to measure THC and CBD",
    author: "DMDaSilva",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "nepal-terraces": {
    file: "Terrace_Farming_in_Nepal_in_Rakathum_VDC-0375.jpg",
    hash: "3/32",
    width: 1200,
    height: 800,
    alt: "Terraced farmland on a hillside in Nepal",
    author: "Bijay Chaurasia",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "nepal-hill-village": {
    file: "Sisnepani_village.jpg",
    hash: "4/40",
    width: 1200,
    height: 900,
    alt: "A hill village and terraced fields in Nepal",
    author: "Arkcal12",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "karnali-humla": {
    file: "Karnali_River_humla.jpg",
    hash: "e/ed",
    width: 1200,
    height: 793,
    alt: "The Karnali River valley in Humla, Karnali Province",
    author: "Wang Lama Humla",
    licence: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Per-product picks where the category default would be the wrong picture. */
const bySlug: Record<string, PhotoKey> = {
  "hemp-seeds-nepal": "cannabis-himalaya",
  "whole-hemp-seed-bulk-nepal": "cannabis-himalaya",
  "wild-harvested-himalayan-hemp-seed-oil-nepal": "cannabis-himalaya",
  "hulled-hemp-hearts-nepal": "hemp-hearts",
  "dehulled-kernel-pressed-hemp-seed-oil-nepal": "hemp-hearts-bowl",
  "hemp-protein-powder-nepal": "hemp-powder",
  "hemp-flour-nepal": "hemp-powder",
  "hemp-press-cake-nepal": "hemp-powder",
  "hemp-fabric-nepal": "hemp-fibre", // raw fibre is what ships today
  "hemp-clothing-manufacturer-nepal": "hemp-fabric",
  "allo-fibre-nepal": "allo-plant",
  "hemp-face-oil-nepal": "botanical-oil",
  "hemp-hair-oil-nepal": "botanical-oil",
  "hemp-massage-oil-nepal": "botanical-oil",
  "hemp-beard-oil-nepal": "botanical-oil",
  "hemp-culinary-oil-nepal": "hemp-seed-oil",
  "hemp-gift-sets-nepal": "hemp-hats-nepal",
  "thc-testing-lab-nepal": "lab-hplc",
  "agri-food-testing-lab-nepal": "lab-hplc",
  "cannabis-license-consulting-nepal": "hemp-field",
  "hemp-exporter-nepal": "cannabis-himalaya",
  "hemp-farmland-nepal": "nepal-terraces",
  // Dhaulagiri stands in Gandaki Province.
  "hemp-farmland-gandaki": "cannabis-himalaya",
  "hemp-farmland-karnali": "karnali-humla",
  "hemp-farmland-sudurpashchim": "nepal-hill-village",
};

const byCategory: Record<LandingPage["category"], PhotoKey> = {
  "seed-oil": "hemp-seed-oil",
  cannabinoid: "cannabis-plant",
  "seed-food": "hemp-hearts-bowl",
  fibre: "hemp-fibre",
  "essential-oil": "cannabis-flower",
  finished: "hemp-cosmetic",
  land: "nepal-terraces",
  service: "hemp-field",
};

export function photoKeyFor(page: Pick<LandingPage, "slug" | "category">): PhotoKey {
  return bySlug[page.slug] ?? byCategory[page.category];
}

export function photoFor(page: Pick<LandingPage, "slug" | "category">): Photo {
  return photos[photoKeyFor(page)];
}

const isLocal = (p: Photo) => p.file.startsWith("/");

/** Wikimedia serves fixed thumbnail widths; 500 and 960 are both standard. */
export function photoSrc(p: Photo, width: 500 | 960 = 960): string {
  if (isLocal(p)) return p.file;
  return `${COMMONS_THUMB}/${p.hash}/${encodeURIComponent(p.file)}/${width}px-${encodeURIComponent(p.file)}`;
}

export function photoSrcSet(p: Photo): string | undefined {
  if (isLocal(p)) return undefined;
  return `${photoSrc(p, 500)} 500w, ${photoSrc(p, 960)} 960w`;
}

export function photoSourcePage(p: Photo): string | null {
  return isLocal(p) ? null : `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file)}`;
}

/** One-line credit, as the CC licences ask for it: author, source, licence. */
export function photoCredit(p: Photo): string {
  return `Photo: ${p.author} / Wikimedia Commons, ${p.licence}`;
}
