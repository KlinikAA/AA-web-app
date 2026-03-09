import { notFound } from "next/navigation";
import Link from "next/link";
import { Calendar, User, Tag, ArrowLeft, Share2, Clock } from "lucide-react";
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
  if (!article) return { title: "Berita Tidak Ditemukan" };
  return {
    title: `${article.title} - Lab AAP ITS`,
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
      {/* Reading Progress Bar */}
      <ReadingProgress />

      {/* Hero */}
      <section className="bg-gradient-to-br from-its-blue to-its-lightblue text-white py-16">
        <div className="container-custom">
          <Breadcrumb
            items={[
              { label: "Berita", href: "/berita" },
              { label: article.title },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-block bg-its-gold text-white text-sm font-semibold px-3 py-1 rounded-full mb-4">
              {article.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-blue-100 text-sm">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                {article.author}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {readingTime} menit baca
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Article content */}
            <article className="lg:col-span-2">
              {/* Placeholder image */}
              <div className="w-full h-64 md:h-96 bg-gradient-to-br from-its-blue/10 to-its-lightblue/10 rounded-2xl mb-8 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-3xl">📰</span>
                  </div>
                  <p className="text-sm">Gambar Berita</p>
                </div>
              </div>

              <div className="prose prose-lg max-w-none dark:prose-invert">
                {article.content.split("\n\n").map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6"
                  >
                    {paragraph.trim()}
                  </p>
                ))}
              </div>

              {/* Tags */}
              {article.tags && article.tags.length > 0 && (
                <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="w-4 h-4 text-gray-400" />
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Share */}
              <div className="mt-8 flex items-center gap-4">
                <span className="flex items-center gap-2 text-gray-600 dark:text-gray-300 font-medium">
                  <Share2 className="w-4 h-4" />
                  Bagikan:
                </span>
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#1DA1F2] text-white flex items-center justify-center hover:opacity-80 transition-opacity text-sm font-bold"
                >
                  X
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?quote=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#4267B2] text-white flex items-center justify-center hover:opacity-80 transition-opacity text-sm font-bold"
                >
                  f
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(article.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:opacity-80 transition-opacity text-sm font-bold"
                >
                  W
                </a>
              </div>

              {/* Navigation */}
              <div className="mt-10">
                <Link
                  href="/berita"
                  className="inline-flex items-center gap-2 text-its-blue hover:text-its-lightblue transition-colors font-medium"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Kembali ke Daftar Berita
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              {/* Related News */}
              {relatedNews.length > 0 && (
                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 mb-8">
                  <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">
                    Berita Terkait
                  </h3>
                  <div className="space-y-4">
                    {relatedNews.map((news) => (
                      <Link
                        key={news.id}
                        href={`/berita/${news.slug}`}
                        className="block group"
                      >
                        <div className="flex gap-3">
                          <div className="w-16 h-16 flex-shrink-0 bg-gradient-to-br from-its-blue/10 to-its-lightblue/10 rounded-lg flex items-center justify-center">
                            <span className="text-lg">📰</span>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200 group-hover:text-its-blue transition-colors line-clamp-2">
                              {news.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">
                              {news.date}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Categories */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 mb-8">
                <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">
                  Kategori
                </h3>
                <div className="space-y-2">
                  {[...new Set(newsItems.map((n) => n.category))].map((cat) => (
                    <Link
                      key={cat}
                      href={`/berita?category=${cat}`}
                      className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors text-gray-600 dark:text-gray-300 hover:text-its-blue"
                    >
                      <span className="text-sm">{cat}</span>
                      <span className="text-xs bg-white dark:bg-gray-600 px-2 py-0.5 rounded-full text-gray-500 dark:text-gray-300">
                        {newsItems.filter((n) => n.category === cat).length}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Quick Contact */}
              <div className="bg-its-blue rounded-2xl p-6 text-white">
                <h3 className="font-bold text-lg mb-2">Punya Berita?</h3>
                <p className="text-blue-100 text-sm mb-4">
                  Kirim press release atau informasi kegiatan ke tim kami.
                </p>
                <Link
                  href="/kontak"
                  className="inline-block bg-white text-its-blue px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-100 transition-colors"
                >
                  Hubungi Kami
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
