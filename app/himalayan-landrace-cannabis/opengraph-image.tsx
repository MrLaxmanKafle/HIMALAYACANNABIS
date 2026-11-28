import { renderOgImage, ogImageSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "Nepali landrace cannabis";
export const size = ogImageSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({
    eyebrow: "Heritage",
    title: "Nepali landrace cannabis",
    description: "Grown and legally traded until 1973. Where the genetics went, and why landraces are not industrial hemp.",
  });
}
