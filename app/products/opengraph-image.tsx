import { renderOgImage, ogImageSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "Himalaya Cannabis";
export const size = ogImageSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({
    eyebrow: "Himalaya Cannabis",
    title: "Hemp Products",
    description: "Textiles, seed foods, CBD wellness, ayurvedic formulations, and cosmetics — under licence, tested by lot.",
  });
}
