import { renderOgImage, ogImageSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "Himalaya Cannabis";
export const size = ogImageSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({
    eyebrow: "Shop — Nepali",
    title: "Himalaya Cannabis Pvt. Ltd.",
    description: "Hemp seed (bhango), raw hemp fibre and allo fibre, wholesale and export.",
  });
}
