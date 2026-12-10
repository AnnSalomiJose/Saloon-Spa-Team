
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TreatmentCatalogSection } from "@/components/TreatmentCatalogSection";

import {
  SEED_BRANCHES,
  SEED_CATEGORIES,
  SEED_TREATMENTS,
} from "@/lib/spa-catalog";

export const metadata = {
  title: "Spa Treatments & Categories | Aurelia Spa & Wellness",
  description:
    "Explore Full Body Massage, Head Massage, Aromatherapy, Ayurvedic Therapies, and Relaxation Treatments.",
};

export default function TreatmentsPage() {
  const categories = SEED_CATEGORIES;
  const treatments = SEED_TREATMENTS;
  const branches = SEED_BRANCHES;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        <div className="border-b border-[#C9A86A]/40 bg-[#3D1A2E] py-16 text-[#FFF8F2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#C9A86A] uppercase">
              Therapeutic Menu
            </p>

            <h1 className="mt-2 font-serif text-4xl font-medium text-[#FFF8F2] sm:text-5xl">
              Spa Treatments &amp; Categories
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF8F2]/75 sm:text-base">
              Browse our signature bodywork, cranial therapies, botanical
              aromatherapy, and authentic Ayurvedic rituals.
            </p>
          </div>
        </div>

        <TreatmentCatalogSection
          categories={categories}
          treatments={treatments}
        />
      </main>

      <Footer branches={branches} />
    </>
  );
}
