import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { publications } from "@/lib/data";

export default function FeaturedPublications() {
  const latestPublications = publications.slice(0, 4);

  return (
    <section className="section-padding bg-surface border-b border-line">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <h2 className="heading-2 mb-3">Publikasi Terbaru</h2>
            <p className="text-ink-muted text-base leading-relaxed">
              Artikel jurnal dan prosiding terbaru dari peneliti dan mahasiswa
              pascasarjana Laboratorium AAP.
            </p>
          </div>
          <Link
            href="/publikasi"
            className="text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4 shrink-0"
          >
            Semua publikasi ({publications.length})
          </Link>
        </div>

        <ol className="divide-y divide-line border-y border-line">
          {latestPublications.map((pub) => (
            <li
              key={pub.id}
              className="py-6 grid md:grid-cols-12 gap-3 md:gap-6 items-baseline"
            >
              <div className="md:col-span-2 flex items-center md:flex-col md:items-start gap-2">
                <span className="font-mono text-sm font-medium text-ink tabular-nums">
                  {pub.year}
                </span>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-xs px-2 py-0.5 rounded font-medium ${
                      pub.type === "Q1"
                        ? "bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300"
                        : "bg-subtle text-ink-muted border border-line"
                    }`}
                  >
                    {pub.type}
                  </span>
                  <span className="text-xs text-ink-muted">{pub.category}</span>
                </div>
              </div>

              <div className="md:col-span-10 space-y-1.5">
                <h3 className="font-serif text-lg sm:text-xl font-medium text-ink leading-snug">
                  {pub.title}
                </h3>
                <p className="text-sm text-ink-muted">
                  {pub.authors.join(", ")}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm pt-0.5">
                  <span className="italic text-ink">
                    {pub.journal}
                    {pub.volume ? `, Vol. ${pub.volume}` : ""}
                    {pub.issue ? `(${pub.issue})` : ""}
                    {pub.pages ? `, pp. ${pub.pages}` : ""}
                  </span>
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-indigo-brand dark:text-ice hover:underline underline-offset-4"
                  >
                    DOI: {pub.doi}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
