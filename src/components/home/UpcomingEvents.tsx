"use client";

import { Calendar, MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const upcomingEvents = [
  {
    id: 1,
    title: "Seminar Nasional Matematika 2026",
    date: "15-16 Mar 2026",
    time: "08:00 - 17:00 WIB",
    location: "Auditorium ITS",
    type: "Seminar",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Workshop: Machine Learning untuk Matematikawan",
    date: "25 Mar 2026",
    time: "09:00 - 15:00 WIB",
    location: "Lab AAP, Gedung F",
    type: "Workshop",
    color: "bg-emerald-500",
  },
  {
    id: 3,
    title: "Guest Lecture: Prof. Tanaka (Osaka University)",
    date: "2 Apr 2026",
    time: "10:00 - 12:00 WIB",
    location: "Ruang Seminar Matematika",
    type: "Kuliah Tamu",
    color: "bg-purple-500",
  },
  {
    id: 4,
    title: "Progress Report Mahasiswa S3",
    date: "10 Apr 2026",
    time: "13:00 - 16:00 WIB",
    location: "Lab AAP, Gedung F",
    type: "Internal",
    color: "bg-amber-500",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <div className="text-center mb-8 sm:mb-12">
          <span className="inline-block bg-its-blue/10 dark:bg-blue-900/30 text-its-blue dark:text-blue-300 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-3 sm:mb-4 tracking-wide uppercase">
            Agenda
          </span>
          <h2 className="heading-2 mb-3 sm:mb-4">Kegiatan Mendatang</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Jadwal seminar, workshop, dan kegiatan akademik Lab AAP.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-3 sm:space-y-4">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-gray-900 rounded-xl p-4 sm:p-5 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all group flex gap-3 sm:gap-4"
              >
                {/* Date indicator */}
                <div className="flex-shrink-0 w-12 sm:w-16 text-center">
                  <div className="bg-its-blue/10 dark:bg-blue-900/30 rounded-xl py-1.5 sm:py-2">
                    <div className="text-[10px] sm:text-xs text-its-blue dark:text-blue-300 font-medium">
                      {event.date.split(" ")[1]}
                    </div>
                    <div className="text-lg sm:text-2xl font-bold text-its-blue dark:text-blue-300">
                      {event.date.split(" ")[0].replace("-16", "")}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`${event.color} text-white text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded-full`}
                    >
                      {event.type}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-100 group-hover:text-its-blue dark:group-hover:text-blue-300 transition-colors text-sm sm:text-base">
                    {event.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 sm:gap-3 mt-1.5 sm:mt-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {event.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      {event.location}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6 sm:mt-8">
            <Link
              href="/berita"
              className="inline-flex items-center gap-2 text-its-blue dark:text-blue-400 font-medium text-sm hover:text-its-lightblue dark:hover:text-blue-300 transition-colors"
            >
              Lihat Semua Kegiatan
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
