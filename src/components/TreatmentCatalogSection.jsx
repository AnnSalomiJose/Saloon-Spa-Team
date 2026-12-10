
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

export function TreatmentCatalogSection({
  categories,
  treatments,
  initialCategorySlug = "all",
  onBookTreatment,
}) {
  const [selectedCategory, setSelectedCategory] = useState(
    initialCategorySlug
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTreatment, setActiveTreatment] = useState(null);

  // Read category from URL when the component loads
  useEffect(() => {
    const updateCategoryFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const category = params.get("category") || "all";

      const validCategory = categories.some(
        (cat) => cat.slug === category
      );

      setSelectedCategory(
        category === "all" || validCategory ? category : "all"
      );
    };

    updateCategoryFromUrl();

    // Handle browser back and forward buttons
    window.addEventListener("popstate", updateCategoryFromUrl);

    return () => {
      window.removeEventListener("popstate", updateCategoryFromUrl);
    };
  }, [categories]);

  // Update selected category and URL
  const handleCategoryChange = (category) => {
    setSelectedCategory(category);

    const params = new URLSearchParams(window.location.search);

    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    const query = params.toString();

    const newUrl = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname;

    window.history.pushState(null, "", newUrl);
  };

  // Filter treatments
  const filteredTreatments = useMemo(() => {
    return treatments.filter((treatment) => {
      const matchesCategory =
        selectedCategory === "all" ||
        treatment.category.slug === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();

      return (
        treatment.name.toLowerCase().includes(q) ||
        treatment.shortDescription.toLowerCase().includes(q) ||
        treatment.benefits.some((b) => b.toLowerCase().includes(q)) ||
        treatment.category.name.toLowerCase().includes(q)
      );
    });
  }, [treatments, selectedCategory, searchQuery]);

  return (
    <section id="treatments" className="bg-[#FFF8F2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#B76E79] uppercase">
              Curated Rituals
            </p>

            <h2 className="font-serif text-4xl font-medium tracking-tight text-[#3D1A2E] sm:text-5xl">
              Spa Treatment Categories
            </h2>

            <p className="text-base leading-relaxed text-[#5D5155]">
              Select a therapeutic category to explore bespoke rituals designed
              to release muscular tension, quiet the mind, and awaken natural
              radiance.
            </p>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="treatment-search" className="sr-only">
              Search treatments
            </label>

            <div className="relative">
              <input
                id="treatment-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search massage, shirodhara..."
                className="w-full rounded-full border border-[#E5D6D0] bg-white px-5 py-3 pr-10 text-sm text-[#231A1E] placeholder-[#8C7E80] focus:border-[#B76E79] focus:outline-none"
              />

              <svg
                className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#8C7E80]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.65 5.65a7.5 7.5 0 0 0 11 11Z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Category Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.slug;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() =>
                  handleCategoryChange(isSelected ? "all" : cat.slug)
                }
                className={`group relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all ${
                  isSelected
                    ? "border-[#3D1A2E] bg-[#3D1A2E] text-[#FFF8F2] shadow-lg"
                    : "border-[#EADFD8] bg-[#F7EDE7]/70 text-[#231A1E] hover:border-[#B76E79]/60 hover:bg-[#F7EDE7]"
                }`}
              >
                <div className="relative h-28 w-full overflow-hidden">
                  <Image
                    src={cat.imageUrl}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div
                    className={`absolute inset-0 ${
                      isSelected
                        ? "bg-gradient-to-t from-[#3D1A2E] via-[#3D1A2E]/35 to-transparent"
                        : "bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    }`}
                  />

                  <span className="absolute top-3 right-3 rounded-full bg-[#FFF8F2]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#231A1E]">
                    {cat.treatmentCount ?? 2} rituals
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold">
                      {cat.name}
                    </h3>

                    <p
                      className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                        isSelected ? "text-[#EADFD8]" : "text-[#5D5155]"
                      }`}
                    >
                      {cat.description}
                    </p>
                  </div>

                  <span
                    className={`mt-3 inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.15em] uppercase ${
                      isSelected ? "text-[#C9A86A]" : "text-[#B76E79]"
                    }`}
                  >
                    {isSelected ? "Selected · Show All" : "Filter Category"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Filter Pills Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5 border-b border-[#EADFD8] pb-6">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
              selectedCategory === "all"
                ? "bg-[#3D1A2E] text-[#FFF8F2]"
                : "border border-[#E5D6D0] bg-white text-[#5D5155] hover:border-[#B76E79]"
            }`}
          >
            All Treatments ({treatments.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.slug)}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-colors ${
                selectedCategory === cat.slug
                  ? "bg-[#B76E79] text-[#FFF8F2]"
                  : "border border-[#E5D6D0] bg-white text-[#5D5155] hover:border-[#B76E79]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Treatment Listing Grid */}
        {filteredTreatments.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#EADFD8] bg-[#F7EDE7]/60 p-12 text-center">
            <p className="font-serif text-2xl text-[#3D1A2E]">
              No matching treatments found
            </p>

            <p className="mt-2 text-sm text-[#5D5155]">
              Try clearing your search or selecting another spa category.
            </p>

            <button
              type="button"
              onClick={() => {
                handleCategoryChange("all");
                setSearchQuery("");
              }}
              className="mt-5 rounded-full bg-[#3D1A2E] px-6 py-2.5 text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredTreatments.map((treatment) => (
              <article
                key={treatment.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#EADFD8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-60 w-full overflow-hidden bg-[#F7EDE7]">
                  <Image
                    src={treatment.imageUrl}
                    alt={treatment.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  <span className="absolute top-4 left-4 rounded-full bg-[#FFF8F2]/95 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#B76E79] uppercase backdrop-blur-sm">
                    {treatment.category.name}
                  </span>

                  <div className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-[#3D1A2E]/90 px-3.5 py-1.5 text-xs font-medium text-[#FFF8F2] backdrop-blur-sm">
                    <span>{treatment.duration} min</span>

                    <span className="text-[#C9A86A]">·</span>

                    <span className="font-semibold text-[#C9A86A]">
                      ${treatment.price}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                    {treatment.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#5D5155]">
                    {treatment.shortDescription}
                  </p>

                  <div className="mt-5 space-y-2">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                      Key Benefits
                    </p>

                    <ul className="space-y-1.5">
                      {treatment.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-xs text-[#51464A]"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5F7A68]" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto flex items-center gap-3 border-t border-[#F0E6E1] pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveTreatment(treatment)}
                      className="flex-1 rounded-full border border-[#E5D6D0] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#3D1A2E] uppercase transition-colors hover:border-[#3D1A2E] hover:bg-[#F7EDE7]"
                    >
                      View Details
                    </button>

                    {onBookTreatment ? (
                      <button
                        type="button"
                        onClick={() => onBookTreatment(treatment)}
                        className="flex-1 rounded-full bg-[#3D1A2E] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                      >
                        Book Now
                      </button>
                    ) : (
                      <Link
                        href={`/booking?type=treatment&id=${encodeURIComponent(treatment.id)}`}
                        className="flex-1 rounded-full bg-[#3D1A2E] px-4 py-2.5 text-center text-xs font-semibold tracking-[0.12em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                      >
                        Book Now
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Treatment Details Modal */}
      {activeTreatment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveTreatment(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#EADFD8] bg-[#FFF8F2] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 w-full">
              <Image
                src={activeTreatment.imageUrl}
                alt={activeTreatment.name}
                fill
                className="object-cover"
              />

              <button
                type="button"
                onClick={() => setActiveTreatment(null)}
                aria-label="Close treatment details"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#3D1A2E]/85 text-[#FFF8F2] transition-colors hover:bg-[#B76E79]"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-[#F7EDE7] px-3.5 py-1 text-xs font-semibold tracking-wider text-[#B76E79] uppercase">
                  {activeTreatment.category.name}
                </span>

                <div className="flex items-center gap-3 text-sm font-semibold text-[#231A1E]">
                  <span>{activeTreatment.duration} Minutes</span>

                  <span className="text-[#C9A86A]">|</span>

                  <span className="text-lg text-[#B76E79]">
                    ${activeTreatment.price}
                  </span>
                </div>
              </div>

              <h3
                id="treatment-modal-title"
                className="font-serif text-3xl font-semibold text-[#3D1A2E]"
              >
                {activeTreatment.name}
              </h3>

              <p className="text-sm leading-relaxed text-[#51464A]">
                {activeTreatment.description}
              </p>

              <div className="rounded-2xl border border-[#EADFD8] bg-white p-5">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                  Therapeutic Benefits
                </p>

                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {activeTreatment.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2 text-sm text-[#231A1E]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#5F7A68]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <Link
                  href={`/treatments/${activeTreatment.slug}`}
                  className="text-xs font-semibold tracking-[0.14em] text-[#B76E79] uppercase underline underline-offset-4 transition-colors hover:text-[#3D1A2E]"
                >
                  Open Full Treatment Page &rarr;
                </Link>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTreatment(null)}
                    className="rounded-full border border-[#E5D6D0] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#3D1A2E] uppercase"
                  >
                    Close
                  </button>

                  {onBookTreatment ? (
                    <button
                      type="button"
                      onClick={() => {
                        const target = activeTreatment;
                        setActiveTreatment(null);
                        onBookTreatment(target);
                      }}
                      className="rounded-full bg-[#3D1A2E] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                    >
                      Book This Ritual
                    </button>
                  ) : (
                    <Link
                      href={`/booking?type=treatment&id=${encodeURIComponent(activeTreatment.id)}`}
                      className="rounded-full bg-[#3D1A2E] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                    >
                      Book This Ritual
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
