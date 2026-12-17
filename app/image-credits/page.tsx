import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { landingPages } from "@/lib/landing";
import { photoKeyFor, photos, photoSourcePage, photoSrc, type PhotoKey } from "@/lib/images";

export const metadata: Metadata = {
  title: "Photo credits",
  description:
    "Credits and licences for the photographs used across the Himalaya Cannabis shop and product pages.",
  alternates: { canonical: "/image-credits" },
  // A credits list is for attribution, not for search results.
  robots: { index: false, follow: true },
};

export default function ImageCreditsPage() {
  const usedOn = (key: PhotoKey) =>
    landingPages.filter((p) => photoKeyFor(p) === key).length;

  return (
    <>
      <PageHero
        title="Photo credits"
        lede="Until our own field and studio photography is ready, the shop uses photographs from Wikimedia Commons published under open licences. They are illustrative: they show the material, not our lots. Thank you to every photographer below."
      />
      <section className="mx-auto max-w-6xl px-5 py-14">
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {(Object.keys(photos) as PhotoKey[]).map((key) => {
            const p = photos[key];
            const source = photoSourcePage(p);
            const n = usedOn(key);
            return (
              <li key={key}>
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-line bg-ground-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                  <img
                    src={photoSrc(p, 500)}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-ink">{p.alt}</p>
                <p className="mt-1 text-sm text-ink-2">
                  By {p.author}
                  {source && (
                    <>
                      {" · "}
                      <a href={source} rel="noopener" className="text-marigold hover:text-ink">
                        Wikimedia Commons
                      </a>
                    </>
                  )}
                  {" · "}
                  <a href={p.licenceUrl} rel="noopener license" className="text-marigold hover:text-ink">
                    {p.licence}
                  </a>
                </p>
                <p className="mt-1 text-xs text-ink-3">
                  {n > 0 ? `Used on ${n} product ${n === 1 ? "page" : "pages"}` : "Used on the shop page"}. Shown
                  resized and cropped; otherwise unchanged.
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
