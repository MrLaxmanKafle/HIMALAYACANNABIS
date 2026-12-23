import { renderOgImage, ogImageSize, ogContentType } from "@/lib/og-image";

export const dynamic = "force-static";
export const alt = "Buying hemp from Nepal for India";
export const size = ogImageSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage({
    eyebrow: "Buyer guide · India",
    title: "Buying hemp from Nepal for India",
    description: "FSSAI rules, importer licences, documents and the overland route.",
  });
}
