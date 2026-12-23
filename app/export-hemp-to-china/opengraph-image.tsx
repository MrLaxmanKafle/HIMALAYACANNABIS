import { renderOgImage, ogImageSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "Buying hemp from Nepal for China";
export const size = ogImageSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({
    eyebrow: "Buyer guide · China",
    title: "Buying hemp from Nepal for China",
    description: "GACC registration, fibre first, and what China does not allow.",
  });
}
