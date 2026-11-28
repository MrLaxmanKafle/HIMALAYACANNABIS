import { renderOgImage, ogImageSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "Heavy metals in hemp";
export const size = ogImageSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({
    eyebrow: "Buyer guide",
    title: "Heavy metals in hemp",
    description: "Why it happens, the limits buyers are held to, and how to check a supplier.",
  });
}
