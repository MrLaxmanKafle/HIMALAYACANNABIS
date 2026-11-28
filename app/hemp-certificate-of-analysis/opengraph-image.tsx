import { renderOgImage, ogImageSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "How to read a hemp certificate of analysis";
export const size = ogImageSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({
    eyebrow: "Buyer guide",
    title: "How to read a hemp COA",
    description: "What each panel shows, how to read results and limits, and the signs a certificate cannot be trusted.",
  });
}
