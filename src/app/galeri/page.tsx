"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Camera,
  Calendar,
  ChevronLeft,
  ChevronRight,
  X,
  Grid3X3,
  LayoutList,
  ImageIcon,
  ZoomIn,
} from "lucide-react";
import { galleryItems } from "@/lib/data";
import PageHero from "@/components/ui/PageHero";
import Breadcrumb from "@/components/ui/Breadcrumb";
import SectionHeader from "@/components/ui/SectionHeader";
import SearchFilter from "@/components/ui/SearchFilter";

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentAlbum, setCurrentAlbum] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const categories = [
    "Semua",
    ...new Set(galleryItems.map((item) => item.category)),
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

  const navigateImage = (direction: "prev" | "next") => {
    if (!currentAlbumData) return;
    const total = currentAlbumData.images.length;
    if (direction === "next") {
      setCurrentImageIndex((prev) => (prev + 1) % total);
    } else {
      setCurrentImageIndex((prev) => (prev - 1 + total) % total);
    }
  };

  // Keyboard navigation for lightbox
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigateImage("prev");
      if (e.key === "ArrowRight") navigateImage("next");
    },
    [lightboxOpen, currentAlbumData],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when lightbox is open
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
        subtitle="Dokumentasi kegiatan, seminar, workshop, dan momen penting di Laboratorium AAP."
        icon={Camera}
      />

      <section className="section-padding">
        <div className="container-custom">
          <Breadcrumb items={[{ label: "Galeri" }]} />

          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 items-start md:items-center justify-between">
            <div className="flex-1 w-full md:max-w-md">
              <SearchFilter
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                placeholder="Cari kegiatan..."
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg ${
                  viewMode === "grid"
                    ? "bg-its-blue text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg ${
                  viewMode === "list"
                    ? "bg-its-blue text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                <LayoutList className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 mb-8 text-sm text-gray-500">
            <span>{filtered.length} album</span>
            <span>
              {filtered.reduce((sum, item) => sum + item.images.length, 0)} foto
            </span>
          </div>

          {/* Grid View */}
          {viewMode === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((album) => (
                <div
                  key={album.id}
                  className="card group cursor-pointer"
                  onClick={() => openLightbox(album.id, 0)}
                >
                  {/* Image placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-its-blue/5 to-its-lightblue/10 flex items-center justify-center overflow-hidden">
                    <div className="text-center">
                      <ImageIcon className="w-12 h-12 text-its-blue/30 mx-auto mb-2" />
                      <span className="text-sm text-gray-400">
                        {album.images.length} foto
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-its-blue/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-medium">
                        Lihat Album
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium bg-its-blue/10 text-its-blue px-2 py-0.5 rounded-full">
                        {album.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-its-blue transition-colors">
                      {album.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3">
                      {album.description}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Calendar className="w-3 h-3" />
                      {album.date}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* List View */
            <div className="space-y-4">
              {filtered.map((album) => (
                <div
                  key={album.id}
                  className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-5 flex gap-6 items-center cursor-pointer hover:shadow-md transition-shadow group"
                  onClick={() => openLightbox(album.id, 0)}
                >
                  <div className="w-24 h-24 flex-shrink-0 bg-gradient-to-br from-its-blue/5 to-its-lightblue/10 rounded-xl flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-its-blue/30" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium bg-its-blue/10 text-its-blue dark:text-blue-400 px-2 py-0.5 rounded-full">
                        {album.category}
                      </span>
                      <span className="text-xs text-gray-400">
                        {album.date}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-its-blue transition-colors">
                      {album.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                      {album.description}
                    </p>
                  </div>
                  <div className="text-sm text-gray-400 flex-shrink-0">
                    {album.images.length} foto
                  </div>
                </div>
              ))}
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <Camera className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Tidak ada album ditemukan
              </h3>
              <p className="text-gray-500">
                Coba ubah filter atau kata kunci pencarian.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && currentAlbumData && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 py-4 bg-gradient-to-b from-black/60 to-transparent z-10">
            <div>
              <h3 className="text-white font-semibold">
                {currentAlbumData.title}
              </h3>
              <p className="text-gray-400 text-sm">
                {currentImageIndex + 1} / {currentAlbumData.images.length}
              </p>
            </div>
            <button
              onClick={closeLightbox}
              className="text-white hover:text-gray-300 transition-colors p-2 hover:bg-white/10 rounded-full"
              aria-label="Tutup"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          {/* Main image area */}
          <div className="flex-1 flex items-center justify-center w-full px-16">
            <div className="w-full max-w-4xl max-h-[70vh] min-h-[300px] bg-gray-800 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <ImageIcon className="w-20 h-20 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400">
                  {currentAlbumData.title} - Foto {currentImageIndex + 1}
                </p>
              </div>
            </div>
          </div>

          {/* Thumbnail strip */}
          {currentAlbumData.images.length > 1 && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent py-4 px-6">
              <div className="flex justify-center gap-2 overflow-x-auto pb-2">
                {currentAlbumData.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-14 h-14 rounded-lg flex-shrink-0 flex items-center justify-center transition-all ${
                      idx === currentImageIndex
                        ? "ring-2 ring-its-gold bg-gray-600 scale-110"
                        : "bg-gray-700 hover:bg-gray-600 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <ImageIcon className="w-6 h-6 text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation arrows */}
          {currentAlbumData.images.length > 1 && (
            <>
              <button
                onClick={() => navigateImage("prev")}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white rounded-full p-4 transition-all hover:scale-110 backdrop-blur-sm"
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => navigateImage("next")}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/25 text-white rounded-full p-4 transition-all hover:scale-110 backdrop-blur-sm"
                aria-label="Foto berikutnya"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
      )}
    </>
  );
}
