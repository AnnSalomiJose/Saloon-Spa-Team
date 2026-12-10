
"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

const GALLERY_TABS = [
  { key: "ALL", label: "All Spaces" },
  { key: "MASSAGE_ROOMS", label: "Massage Rooms" },
  { key: "RELAXATION_AREAS", label: "Relaxation Areas" },
  { key: "SPA_INTERIORS", label: "Spa Interiors" },
  { key: "TREATMENT_ENVIRONMENT", label: "Treatment Environment" },
];

const CATEGORY_LABELS = {
  MASSAGE_ROOMS: "Massage Room",
  RELAXATION_AREAS: "Relaxation Area",
  SPA_INTERIORS: "Spa Interior",
  TREATMENT_ENVIRONMENT: "Treatment Environment",
};

export function AmbianceGallerySection({ items = [] }) {
  const [selectedTab, setSelectedTab] = useState("ALL");
  const [lightboxItem, setLightboxItem] = useState(null);

  const galleryItems = Array.isArray(items) ? items : [];

  const visibleItems = useMemo(() => {
    if (selectedTab === "ALL") return galleryItems;

    return galleryItems.filter(
      (item) => item.category === selectedTab
    );
  }, [galleryItems, selectedTab]);

  const getCategoryLabel = (category) =>
    CATEGORY_LABELS[category] || "Spa Gallery";

  return (
    <section
      id="gallery"
      className="border-t border-[#C9A86A]/40 bg-[#FFF8F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#B76E79] uppercase">
              Architectural Calm
            </p>

            <h2 className="font-serif text-4xl font-medium tracking-tight text-[#3D1A2E] sm:text-5xl">
              Spa Ambiance Gallery
            </h2>

            <p className="text-base leading-relaxed text-[#231A1E]/75">
              Explore our serene massage rooms, sun-filtered relaxation areas,
              honed travertine spa interiors, and bespoke treatment environments.
            </p>
          </div>

          {/* Gallery Filters */}
          <div className="flex flex-wrap gap-2">
            {GALLERY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedTab(tab.key)}
                aria-pressed={selectedTab === tab.key}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                  selectedTab === tab.key
                    ? "bg-[#3D1A2E] text-[#FFF8F2]"
                    : "border border-[#C9A86A]/40 bg-white text-[#231A1E] hover:border-[#B76E79] hover:text-[#B76E79]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        {visibleItems.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item, idx) => {
              const isHeroSpan =
                selectedTab === "ALL" && (idx === 0 || idx === 5);

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`View ${item.title || "spa gallery image"}`}
                  className={`group relative overflow-hidden rounded-3xl border border-[#C9A86A]/40 bg-[#3D1A2E] text-left shadow-sm ${
                    isHeroSpan
                      ? "aspect-[4/3] sm:col-span-2 lg:aspect-[16/10]"
                      : "aspect-square"
                  }`}
                >
                  {item.imageUrl && (
                    <Image
                      src={item.imageUrl}
                      alt={item.title || "Spa interior"}
                      fill
                      sizes={
                        isHeroSpan
                          ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 66vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#231A1E]/85 via-[#231A1E]/15 to-transparent transition-opacity group-hover:opacity-90" />

                  <div className="absolute right-5 bottom-5 left-5 space-y-1">
                    <span className="inline-block rounded-full bg-[#FFF8F2]/95 px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#B76E79] uppercase">
                      {getCategoryLabel(item.category)}
                    </span>

                    <h3 className="font-serif text-xl font-semibold text-[#FFF8F2]">
                      {item.title || "Spa Gallery"}
                    </h3>

                    <p className="line-clamp-2 text-xs text-[#FFF8F2]/80">
                      {item.caption || ""}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-[#C9A86A]/40 bg-white px-6 py-16 text-center">
            <h3 className="font-serif text-2xl text-[#3D1A2E]">
              No Gallery Images Found
            </h3>

            <p className="mt-2 text-sm text-[#231A1E]/65">
              Gallery images will appear here when they are available.
            </p>
          </div>
        )}
      </div>

      {/* Gallery Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title || "Gallery image preview"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231A1E]/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#C9A86A]/30 bg-[#3D1A2E] text-[#FFF8F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full">
              {lightboxItem.imageUrl && (
                <Image
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.title || "Spa interior"}
                  fill
                  sizes="(max-width: 768px) 100vw, 896px"
                  className="object-cover"
                />
              )}

              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#231A1E]/75 text-white transition-colors hover:bg-[#B76E79]"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col justify-between gap-3 p-6 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A86A] uppercase">
                  {getCategoryLabel(lightboxItem.category)}
                </span>

                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FFF8F2]">
                  {lightboxItem.title || "Spa Gallery"}
                </h3>

                <p className="mt-1 text-sm text-[#FFF8F2]/75">
                  {lightboxItem.caption || ""}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="shrink-0 rounded-full border border-[#C9A86A]/60 px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#C9A86A] hover:text-[#3D1A2E]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
