"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Camera,
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  ImageIcon,
} from "lucide-react";
import { galleryItems } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SearchFilter from "@/components/ui/SearchFilter";

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentAlbum, setCurrentAlbum] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = [
    "Semua",
    ...Array.from(new Set(galleryItems.map((item) => item.category))),
  ];

  const filtered = galleryItems.filter((item) => {
    const matchCategory =
      activeCategory === "Semua" || item.category === activeCategory;
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const openLightbox = (albumId: number, imageIndex: number) => {
    setCurrentAlbum(albumId);
    setCurrentImageIndex(imageIndex);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setCurrentAlbum(null);
    setCurrentImageIndex(0);
  };

  const currentAlbumData = galleryItems.find(
    (item) => item.id === currentAlbum,
  );

  const navigateImage = useCallback(
    (direction: "prev" | "next") => {
      if (!currentAlbumData) return;
      const total = currentAlbumData.images.length;
      if (direction === "next") {
        setCurrentImageIndex((prev) => (prev + 1) % total);
      } else {
        setCurrentImageIndex((prev) => (prev - 1 + total) % total);
      }
    },
    [currentAlbumData],
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigateImage("prev");
      if (e.key === "ArrowRight") navigateImage("next");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, navigateImage]);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen]);

  return (
    <>
      <PageHero
        title="Galeri Kegiatan"
        subtitle="Dokumentasi seminar, lokakarya, kunjungan akademik, dan kegiatan riset di Laboratorium AAP."
      />
      <Breadcrumb items={[{ label: "Galeri" }]} />

      <section className="section-padding bg-canvas">
        <div className="container-custom space-y-8">
          <div className="max-w-2xl">
            <SearchFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              placeholder="Cari album kegiatan..."
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          <p className="text-xs text-ink-muted tabular-nums">
            {filtered.length} album —{" "}
            {filtered.reduce((sum, item) => sum + item.images.length, 0)} foto
          </p>

          {filtered.length === 0 ? (
            <div className="py-16 border-y border-line text-center text-sm text-ink-muted">
              Tidak ada album yang cocok dengan filter tersebut.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 border-t border-l border-line bg-surface">
              {filtered.map((album) => (
                <button
                  key={album.id}
                  type="button"
                  onClick={() => openLightbox(album.id, 0)}
                  className="text-left border-r border-b border-line p-6 hover:bg-subtle/60 transition-colors flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-4 w-full">
                    <div className="h-40 rounded-md bg-subtle border border-line flex flex-col items-center justify-center gap-2 text-ink-muted">
                      <ImageIcon className="w-8 h-8 opacity-50" />
                      <span className="text-xs font-mono tabular-nums">
                        {album.images.length} dokumentasi
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-ink-muted">
                        <span className="font-medium text-crimson dark:text-ice">
                          {album.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Calendar className="w-3 h-3" />
                          {album.date}
                        </span>
                      </div>
                      <h2 className="font-serif text-lg font-semibold text-ink group-hover:text-indigo-brand dark:group-hover:text-ice transition-colors">
                        {album.title}
                      </h2>
                      <p className="text-sm text-ink-muted line-clamp-2">
                        {album.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightboxOpen && currentAlbumData && (
        <div
          className="fixed inset-0 z-[100] bg-indigo-deep/95 flex flex-col items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div>
              <h3 className="text-white font-serif font-semibold">
                {currentAlbumData.title}
              </h3>
              <p className="text-white/60 text-xs font-mono tabular-nums">
                {currentImageIndex + 1} / {currentAlbumData.images.length}
              </p>
            </div>
            <button
              onClick={closeLightbox}
              className="text-white/80 hover:text-white p-2 rounded-md border border-white/20"
              aria-label="Tutup pratinjau"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center w-full px-16">
            <div className="w-full max-w-3xl h-80 bg-white/5 border border-white/15 rounded-md flex flex-col items-center justify-center gap-3">
              <Camera className="w-12 h-12 text-white/40" />
              <p className="text-white/80 text-sm">
                {currentAlbumData.title} — Foto {currentImageIndex + 1}
              </p>
            </div>
          </div>

          {currentAlbumData.images.length > 1 && (
            <>
              <button
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-md p-3 border border-white/20"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white rounded-md p-3 border border-white/20"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
