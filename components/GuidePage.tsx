import Link from "next/link";
import PageHero from "@/components/PageHero";
import { prettyDate } from "@/lib/news";
import { guideJsonLd, type Guide } from "@/lib/guides";

export default function GuidePage({ guide }: { guide: Guide }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideJsonLd(guide)) }}
      />

      <PageHero title={guide.h1} lede={guide.lede} />

      <section className="border-b border-line-2 bg-ground-2">
        <div className="mx-auto max-w-4xl px-5 py-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-marigold">
            The short answer
          </h2>
          <p data-answer className="mt-3 text-lg leading-relaxed text-ink">
            {guide.answer}
          </p>
          <p className="mt-4 text-sm text-ink-3">
            {guide.eyebrow} · Last reviewed{" "}
            <time dateTime={guide.updated}>{prettyDate(guide.updated)}</time>
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-5 py-6">
        {guide.sections.map((s) => (
          <section key={s.h} className="border-b border-line-2 py-12 last:border-b-0">
            <h2 className="text-2xl font-bold tracking-[-0.01em]">{s.h}</h2>

            {s.ps?.map((p) => (
              <p key={p.slice(0, 48)} className="mt-4 max-w-2xl leading-relaxed text-ink-2">
                {p}
              </p>
            ))}

            {s.list && (
              <ul className="mt-5 max-w-2xl space-y-3">
                {s.list.map((li) => (
                  <li key={li.slice(0, 48)} className="flex gap-3 leading-relaxed text-ink-2">
                    <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-marigold" />
                    <span>{li}</span>
                  </li>
                ))}
              </ul>
            )}

            {s.table && (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                  <caption className="pb-3 text-left text-xs font-semibold uppercase tracking-[0.14em] text-ink-3">
                    {s.table.caption}
                  </caption>
                  <thead>
                    <tr>
                      {s.table.head.map((h) => (
                        <th key={h} scope="col" className="border-b border-line py-2.5 pr-5 font-semibold text-ink">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((r) => (
                      <tr key={r[0]}>
                        {r.map((c, i) =>
                          i === 0 ? (
                            <th key={i} scope="row" className="border-b border-line-2 py-3 pr-5 align-top font-medium text-ink">
                              {c}
                            </th>
                          ) : (
                            <td key={i} className="border-b border-line-2 py-3 pr-5 align-top tabular-nums text-ink-2">
                              {c}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
                {s.table.note && (
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-3">{s.table.note}</p>
                )}
              </div>
            )}
          </section>
        ))}
      </article>

      <section className="border-t border-line-2 bg-ground-2">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 className="text-2xl font-bold">Common questions</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {guide.faq.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="font-bold">{f.q}</dt>
                <dd className="mt-2 max-w-2xl leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-14 text-lg font-bold">Sources</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {guide.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-ink-2 underline hover:text-ink">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-3">{guide.sourceNote}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            {guide.cta.map((c, i) => (
              <Link
                key={c.href}
                href={c.href}
                className={
                  i === guide.cta.length - 1
                    ? "rounded-full bg-marigold px-7 py-3 font-semibold text-ground transition-colors hover:bg-ink"
                    : "rounded-full border border-line px-7 py-3 font-medium text-ink transition-colors hover:border-ink"
                }
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
