"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { services as serviceDetails } from "../../lib/services/sample-data";

const detailSlugByImage = new Map(
  serviceDetails.flatMap(({ slug, images }) =>
    (images ?? []).map(({ src }) => [src, slug]),
  ),
);

const categories = [
  "Hair Services",
  "Skin Care & Facial Treatments",
  "Bridal Makeup",
  "Makeup & Beauty",
  "Nail Art & Nail Care",
  "Eyebrow & Eyelash Treatments",
  "Waxing & Threading",
  "Body Treatments",
  "Massage & Spa",
  "Hair Removal Treatments",
  "Men's Grooming",
  "Wellness & Relaxation",
];

const imageMap = {
  "Signature Haircut": "/images/signature-haircut.jpg",
  "Hydrating Facial": "/images/hydrating-facial.jpg",
  "Premium Bridal Makeup": "/images/bridal-makeup.jpg",
  "Professional Party Makeup": "/images/party-makeup.jpg",
  "Luxury Manicure": "/images/luxury-manicure.jpg",
  "Eyebrow & Eyelash Styling": "/images/eyebrow-eyelash.jpg",
  "Full Face Threading": "/images/face-threading.jpg",
  "Luxury Body Scrub": "/images/luxury-body-scrub.jpg",
  "Relaxing Body Massage": "/images/relaxing-body-massage.jpg",
  "Full Body Hair Removal": "/images/full-body-hair-removal.jpg",
  "Men's Grooming Package": "/images/mens-grooming.jpg",
  "Wellness Relaxation Therapy": "/images/wellness-relaxation.jpg",
};

const categoryImageMap = {
  "Hair Services": imageMap["Signature Haircut"],
  "Skin Care & Facial Treatments": imageMap["Hydrating Facial"],
  "Bridal Makeup": imageMap["Premium Bridal Makeup"],
  "Makeup & Beauty": imageMap["Professional Party Makeup"],
  "Nail Art & Nail Care": imageMap["Luxury Manicure"],
  "Eyebrow & Eyelash Treatments": imageMap["Eyebrow & Eyelash Styling"],
  "Waxing & Threading": imageMap["Full Face Threading"],
  "Body Treatments": imageMap["Luxury Body Scrub"],
  "Massage & Spa": imageMap["Relaxing Body Massage"],
  "Hair Removal Treatments": imageMap["Full Body Hair Removal"],
  "Men's Grooming": imageMap["Men's Grooming Package"],
  "Wellness & Relaxation": imageMap["Wellness Relaxation Therapy"],
};

const initialServices = [
  {
    id: 1,
    name: "Signature Haircut",
    detailImage: "/images/services/haircut.jpg",
    category: "Hair Services",
    price: 850,
    duration: 45,
    status: "Active",
    description: "A personalised haircut and styling experience.",
  },
  {
    id: 2,
    name: "Hydrating Facial",
    detailImage: "/images/services/facial.jpg",
    category: "Skin Care & Facial Treatments",
    price: 1500,
    duration: 60,
    status: "Active",
    description: "A refreshing facial treatment for hydrated skin.",
  },
  {
    id: 3,
    name: "Premium Bridal Makeup",
    detailImage: "/images/services/bridal-makeup.jpg",
    category: "Bridal Makeup",
    price: 12000,
    duration: 180,
    status: "Active",
    description: "An elegant bridal makeup experience for your special day.",
  },
  {
    id: 4,
    name: "Professional Party Makeup",
    detailImage: "/images/services/party-makeup.jpg",
    category: "Makeup & Beauty",
    price: 3500,
    duration: 90,
    status: "Active",
    description: "Professional makeup for parties and special occasions.",
  },
  {
    id: 5,
    name: "Luxury Manicure",
    category: "Nail Art & Nail Care",
    price: 950,
    duration: 50,
    status: "Active",
    description: "A relaxing manicure with professional nail care.",
    detailImage: "/images/luxury-manicure.jpg",
  },
  {
    id: 6,
    name: "Eyebrow & Eyelash Styling",
    detailImage: "/images/services/eyebrow.jpg",
    category: "Eyebrow & Eyelash Treatments",
    price: 1200,
    duration: 45,
    status: "Active",
    description: "Professional eyebrow shaping and eyelash styling.",
  },
  {
    id: 7,
    name: "Full Face Threading",
    category: "Waxing & Threading",
    price: 450,
    duration: 30,
    status: "Active",
    description: "Gentle and precise full-face threading service.",
    detailImage: "/images/face-threading.jpg",
  },
  {
    id: 8,
    name: "Luxury Body Scrub",
    detailImage: "/images/services/body-scrub.jpg",
    category: "Body Treatments",
    price: 1800,
    duration: 60,
    status: "Active",
    description: "A refreshing body exfoliation treatment.",
  },
  {
    id: 9,
    name: "Relaxing Body Massage",
    detailImage: "/images/services/massage.jpg",
    category: "Massage & Spa",
    price: 2200,
    duration: 60,
    status: "Active",
    description: "A calming massage experience for relaxation.",
  },
  {
    id: 10,
    name: "Full Body Hair Removal",
    detailImage: "/images/services/hair-removal.jpg",
    category: "Hair Removal Treatments",
    price: 3000,
    duration: 90,
    status: "Active",
    description: "Professional full-body hair removal treatment.",
  },
  {
    id: 11,
    name: "Men's Grooming Package",
    category: "Men's Grooming",
    price: 1500,
    duration: 60,
    status: "Inactive",
    description: "A complete grooming experience for men.",
    detailImage: "/images/mens-grooming.jpg",
  },
  {
    id: 12,
    name: "Wellness Relaxation Therapy",
    detailImage: "/images/services/wellness.jpg",
    category: "Wellness & Relaxation",
    price: 2500,
    duration: 75,
    status: "Active",
    description: "A peaceful wellness treatment for body and mind.",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All Services");
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    return initialServices.filter((service) => {
      const matchesCategory =
        selectedCategory === "All Services" ||
        service.category === selectedCategory;

      const matchesSearch =
        service.name.toLowerCase().includes(search.toLowerCase()) ||
        service.category.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  const activeCount = initialServices.filter(
    (service) => service.status === "Active",
  ).length;

  const averagePrice = Math.round(
    initialServices.reduce((total, service) => total + service.price, 0) /
      initialServices.length,
  );

  return (
    <div className="min-h-screen bg-[#faf6f3] text-[#403331]">
      <div className="flex min-h-screen">
        <aside className="hidden w-[250px] shrink-0 flex-col border-r border-[#eadbd3] bg-[#fffdfb] px-6 py-8 lg:flex">
          <div className="mb-12">
            <h1 className="font-serif text-3xl tracking-[3px] text-[#9d6b5d]">
              ÉLORA
            </h1>

            <p className="mt-1 text-[10px] tracking-[4px] text-[#b99b8e]">
              BEAUTY & WELLNESS
            </p>
          </div>

          <p className="mb-4 text-[10px] font-semibold tracking-[2px] text-[#b9a49b]">
            MAIN MENU
          </p>

          <nav className="space-y-2">
            <button className="flex w-full items-center gap-3 rounded-xl bg-[#f5e8e2] px-4 py-3 text-left text-sm font-medium text-[#9d6b5d]">
              <span>▦</span>
              Dashboard
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-[#806e68] transition hover:bg-[#faf1ed]">
              <span>✧</span>
              Services
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-[#806e68] transition hover:bg-[#faf1ed]">
              <span>♙</span>
              Customers
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-[#806e68] transition hover:bg-[#faf1ed]">
              <span>▤</span>
              Appointments
            </button>

            <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm text-[#806e68] transition hover:bg-[#faf1ed]">
              <span>♧</span>
              Staff
            </button>
          </nav>

          <div className="mt-auto rounded-2xl border border-[#edddd5] bg-[#fbf4f0] p-4">
            <p className="font-serif text-lg text-[#9d6b5d]">
              Beauty begins here.
            </p>

            <p className="mt-2 text-xs leading-5 text-[#9d8980]">
              Explore salon services with elegance and ease.
            </p>

            <div className="mt-4 h-1 w-12 rounded-full bg-[#c99c79]" />
          </div>

          <div className="mt-6 flex items-center gap-3 border-t border-[#eee3dd] pt-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ead4c8] font-serif text-lg text-[#966b5c]">
              E
            </div>

            <div>
              <p className="text-sm font-semibold">Élora Admin</p>
              <p className="text-xs text-[#a18e86]">Administrator</p>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-7 lg:px-10 lg:py-9">
          <header className="mb-8">
            <p className="text-xs font-medium tracking-[2px] text-[#b18b7b]">
              BEAUTY & WELLNESS MANAGEMENT
            </p>

            <h2 className="mt-2 font-serif text-3xl text-[#463531] sm:text-4xl">
              Services Dashboard
            </h2>

            <p className="mt-2 text-sm text-[#9b8981]">
              Explore our salon services and treatments.
            </p>
          </header>

          <section className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Services"
              value={initialServices.length}
              detail="Available service listings"
              symbol="✧"
            />

            <StatCard
              title="Active Services"
              value={activeCount}
              detail="Currently active"
              symbol="✓"
            />

            <StatCard
              title="Categories"
              value={categories.length}
              detail="Service categories"
              symbol="▦"
            />

            <StatCard
              title="Average Price"
              value={`₹${averagePrice.toLocaleString("en-IN")}`}
              detail="Average service price"
              symbol="₹"
            />
          </section>

          <section className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-2xl text-[#493832]">
                All Services
              </h3>

              <p className="mt-1 text-sm text-[#a18e86]">
                Explore our beauty and wellness services.
              </p>
            </div>

            <span className="rounded-full border border-[#eadbd3] bg-white px-4 py-2 text-xs text-[#98776a]">
              {filteredServices.length} services found
            </span>
          </section>

          <div className="mb-5 overflow-x-auto pb-3">
            <div className="flex w-max gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("All Services")}
                className={`rounded-full px-5 py-2.5 text-xs font-medium transition ${
                  selectedCategory === "All Services"
                    ? "bg-[#a87564] text-white shadow-sm"
                    : "border border-[#eadbd3] bg-white text-[#806e68] hover:bg-[#f8eeea]"
                }`}
              >
                All Services
              </button>

              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-5 py-2.5 text-xs font-medium transition ${
                    selectedCategory === category
                      ? "bg-[#a87564] text-white shadow-sm"
                      : "border border-[#eadbd3] bg-white text-[#806e68] hover:bg-[#f8eeea]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#ae9286]">
                ⌕
              </span>

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search services or categories..."
                className="w-full rounded-xl border border-[#eadbd3] bg-white py-3 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#b6a49c] focus:border-[#b88c78] focus:ring-2 focus:ring-[#b88c78]/10"
              />
            </div>

            <p className="text-xs text-[#a18e86]">
              Showing {filteredServices.length} of {initialServices.length} services
            </p>
          </div>

          {filteredServices.length > 0 ? (
            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredServices.map((service) => {
                const detailSlug = detailSlugByImage.get(service.detailImage);

                return (
                  <article
                    key={service.id}
                    className="group overflow-hidden rounded-2xl border border-[#eee1da] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#9e786a]/10"
                  >
                    <div className="relative h-52 overflow-hidden bg-[#f4e8e1]">
                      <img
                        src={
                          imageMap[service.name] ||
                          categoryImageMap[service.category] ||
                          "/images/signature-haircut.jpg"
                        }
                        alt={service.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <span
                        className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium shadow-sm ${
                          service.status === "Active"
                            ? "bg-[#e6f2e8] text-[#4d8057]"
                            : "bg-[#f8e7e3] text-[#b16c5c]"
                        }`}
                      >
                        {service.status}
                      </span>
                    </div>

                    <div className="p-5">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#b18b7b]">
                        {service.category}
                      </p>

                      <h4 className="font-serif text-xl text-[#493832]">
                        {service.name}
                      </h4>

                      <p className="mt-2 min-h-[40px] text-xs leading-5 text-[#9b8981]">
                        {service.description}
                      </p>

                      <div className="my-4 border-t border-[#f0e6e0]" />

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-[#aa968d]">
                            Service Price
                          </p>

                          <p className="mt-1 text-xl font-semibold text-[#9d6b5d]">
                            ₹{service.price.toLocaleString("en-IN")}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-[10px] uppercase tracking-wider text-[#aa968d]">
                            Duration
                          </p>

                          <p className="mt-1 text-sm font-medium text-[#66534d]">
                            ◷ {service.duration} min
                          </p>
                        </div>
                      </div>

                      {detailSlug && (
                        <div className="mt-5 border-t border-[#f0e6e0] pt-4">
                          <Link
                            href={`/services/${encodeURIComponent(detailSlug)}`}
                            className="block w-full rounded-lg border border-[#d9b8a8] bg-[#fbf3ef] px-4 py-3 text-center text-xs font-medium text-[#9d6b5d] transition hover:bg-[#f3e3db]"
                          >
                            ◉ View Details
                          </Link>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </section>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#dfc9bd] bg-white px-5 py-16 text-center">
              <p className="font-serif text-2xl text-[#9d6b5d]">
                No services found
              </p>

              <p className="mt-2 text-sm text-[#a18e86]">
                Try another search or select a different category.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All Services");
                }}
                className="mt-5 rounded-lg bg-[#a87564] px-5 py-2.5 text-xs text-white transition hover:bg-[#8f6254]"
              >
                Clear Filters
              </button>
            </div>
          )}

          <footer className="mt-12 border-t border-[#eadbd3] py-6 text-center text-xs text-[#ae9b92]">
            © 2026 ÉLORA Beauty & Wellness. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  );
}

function StatCard({ title, value, detail, symbol }) {
  return (
    <div className="rounded-2xl border border-[#eee1da] bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-[#9b8981]">{title}</p>

        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7ece6] text-base text-[#9d6b5d]">
          {symbol}
        </span>
      </div>

      <p className="mt-4 font-serif text-3xl text-[#493832]">{value}</p>
      <p className="mt-1 text-[11px] text-[#aa968d]">{detail}</p>
    </div>
  );
}