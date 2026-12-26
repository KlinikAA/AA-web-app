import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import { newsItems } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ReadingProgress from "@/components/ui/ReadingProgress";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return newsItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = newsItems.find((item) => item.slug === slug);
  if (!article) return { title: "Berita Tidak Ditemukan — Lab AAP ITS" };
  return {
    title: `${article.title} — Lab AAP ITS`,
    description: article.excerpt,
  };
}

export default async function BeritaDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = newsItems.find((item) => item.slug === slug);

  if (!article) notFound();

  const relatedNews = newsItems
    .filter(
      (item) => item.id !== article.id && item.category === article.category,
    )
    .slice(0, 3);

  const readingTime = Math.max(
    1,
    Math.ceil(article.content.split(/\s+/).length / 200),
  );

  return (
    <>
      <ReadingProgress />

      <section className="bg-surface border-b border-line py-12 sm:py-16">
        <div className="container-custom">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block text-xs font-medium px-2.5 py-1 rounded bg-crimson/10 text-crimson dark:bg-crimson/20 dark:text-red-300">
              {article.category}
            </span>
            <h1 className="heading-1">{article.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-ink-muted pt-1">
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="w-4 h-4" />
                {readingTime} menit baca
              </span>
            </div>
          </div>
        </div>
      </section>

      <Breadcrumb
        items={[
          { label: "Berita", href: "/berita" },
          { label: article.title },
        ]}
      />

      <section className="section-padding bg-canvas">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-12">
            <article className="lg:col-span-8">
              <div className="space-y-5 max-w-[68ch]">
                {article.content.split("\n\n").map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-ink text-base leading-relaxed"
                  >
                    {paragraph.trim()}
                  </p>
                ))}
              </div>

              {article.tags && article.tags.length > 0 && (
                <div className="mt-10 pt-6 border-t border-line flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded bg-surface border border-line text-ink-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-10 pt-6 border-t border-line">
                <Link
                  href="/berita"
                  className="inline-flex items-center gap-2 text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali ke Arsip Berita
                </Link>
              </div>
            </article>

            <aside className="lg:col-span-4 space-y-8">
              {relatedNews.length > 0 && (
                <div className="bg-surface border border-line rounded-md p-6">
                  <h2 className="font-serif text-lg font-semibold text-ink mb-4">
                    Berita Terkait
                  </h2>
                  <div className="divide-y divide-line">
                    {relatedNews.map((news) => (
                      <Link
                        key={news.id}
                        href={`/berita/${news.slug}`}
                        className="block py-3 first:pt-0 last:pb-0 group"
                      >
                        <p className="text-xs font-mono text-ink-muted tabular-nums mb-1">
                          {news.date}
                        </p>
                        <h3 className="text-sm font-medium text-ink group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors leading-snug">
                          {news.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="bg-surface border border-line rounded-md p-6 space-y-3">
                <h2 className="font-serif text-lg font-semibold text-ink">
                  Pengiriman Informasi Kegiatan
                </h2>
                <p className="text-sm text-ink-muted leading-relaxed">
                  Kirimkan rilis kegiatan seminar, publikasi baru, atau
                  kolaborasi riset kepada pengelola situs Lab AAP.
                </p>
                <Link
                  href="/kontak"
                  className="btn-secondary inline-block text-sm"
                >
                  Hubungi Pengelola
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
