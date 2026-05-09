import Link from "next/link";
import { ArrowRight, Calendar, User } from "lucide-react";
import { newsItems } from "@/lib/data";

export default function NewsPreview() {
  const news = newsItems.slice(0, 3);

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8 sm:mb-12">
          <div>
            <span className="text-its-blue dark:text-blue-400 font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Berita & Kegiatan
            </span>
            <h2 className="heading-2 mt-3 sm:mt-4">
              Update <span className="text-its-blue dark:text-blue-400">Terbaru</span>
            </h2>
          </div>
          <Link
            href="/berita"
            className="btn-secondary inline-flex items-center mt-4 md:mt-0 text-sm sm:text-base"
          >
            Semua Berita
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {news.map((item) => (
            <article key={item.id} className="card group">
              <div className="aspect-video bg-gradient-to-br from-its-blue to-its-lightblue relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl sm:text-8xl font-bold text-white/20">
                    {item.id}
                  </span>
                </div>
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                  <span className="bg-its-gold text-white text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-4 sm:p-6">
                <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3 sm:mb-4">
                  <span className="flex items-center">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    {item.date}
                  </span>
                  <span className="flex items-center">
                    <User className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                    {item.author}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2 sm:mb-3 group-hover:text-its-blue dark:group-hover:text-blue-300 transition-colors line-clamp-2">
                  <Link href={`/berita/${item.slug}`}>{item.title}</Link>
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm line-clamp-3 mb-3 sm:mb-4">
                  {item.excerpt}
                </p>
                <Link
                  href={`/berita/${item.slug}`}
                  className="inline-flex items-center text-its-blue dark:text-blue-400 font-medium text-xs sm:text-sm hover:text-its-lightblue dark:hover:text-blue-300 transition-colors"
                >
                  Baca Selengkapnya
                  <ArrowRight className="ml-1 h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
