import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { newsItems } from "@/lib/data";

export default function NewsPreview() {
  const news = newsItems.slice(0, 3);

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-its-blue font-semibold text-sm uppercase tracking-wider">
              Berita & Kegiatan
            </span>
            <h2 className="heading-2 mt-4">
              Update <span className="text-its-blue">Terbaru</span>
            </h2>
          </div>
          <Link
            href="/berita"
            className="btn-secondary inline-flex items-center mt-6 md:mt-0"
          >
            Semua Berita
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <article key={item.id} className="card group">
              <div className="aspect-video bg-gradient-to-br from-its-blue to-its-lightblue relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl font-bold text-white/20">
                    {item.id}
                  </span>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-its-gold text-white text-xs font-medium px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {item.date}
                  </span>
                  <span className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {item.author}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-its-blue transition-colors line-clamp-2">
                  <Link href={`/berita/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                  {item.excerpt}
                </p>
                <Link
                  href={`/berita/${item.slug}`}
                  className="inline-flex items-center text-its-blue font-medium text-sm hover:text-its-lightblue transition-colors"
                >
                  Baca Selengkapnya
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
