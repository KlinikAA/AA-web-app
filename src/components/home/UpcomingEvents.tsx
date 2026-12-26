import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { newsItems, upcomingEvents } from "@/lib/data";

export default function UpcomingEvents() {
  const recentNews = newsItems.slice(0, 4);

  return (
    <section className="section-padding bg-canvas border-b border-line">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="heading-2">Agenda Seminar</h2>
            </div>

            <div className="divide-y divide-line border-y border-line bg-surface px-5">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="py-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono font-medium text-crimson dark:text-ice tabular-nums">
                      {event.date}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-subtle border border-line text-ink-muted">
                      {event.type}
                    </span>
                  </div>
                  <h3 className="font-medium text-ink text-sm sm:text-base leading-snug">
                    {event.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {event.time}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {event.location}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4 mb-6">
              <h2 className="heading-2">Berita Laboratorium</h2>
              <Link
                href="/berita"
                className="text-sm font-medium text-indigo-brand dark:text-ice hover:underline underline-offset-4 shrink-0"
              >
                Arsip berita
              </Link>
            </div>

            <div className="divide-y divide-line border-y border-line">
              {recentNews.map((item) => (
                <article key={item.id} className="py-4 group">
                  <div className="flex items-center gap-3 text-xs text-ink-muted mb-1.5">
                    <time className="font-mono tabular-nums">{item.date}</time>
                    <span aria-hidden="true">/</span>
                    <span className="text-indigo-brand dark:text-ice font-medium">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-ink group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors mb-1">
                    <Link href={`/berita/${item.slug}`}>{item.title}</Link>
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed line-clamp-2 max-w-[65ch]">
                    {item.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
