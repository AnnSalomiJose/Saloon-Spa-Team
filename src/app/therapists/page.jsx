
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TherapistsSection } from "@/components/aurelia/TherapistsSection";

import {
  SEED_BRANCHES,
  SEED_THERAPISTS,
} from "@/lib/spa-catalog";

export const metadata = {
  title: "Our Spa Therapists | Aurelia Spa & Wellness",
  description:
    "Meet Aurelia's certified Ayurvedic practitioners, master massage therapists, and aromatherapists.",
};

export default function TherapistsPage() {
  const therapists = SEED_THERAPISTS.map((therapist) => ({
    ...therapist,
    photoUrl: "/images/therapist-1.jpg",
  }));

  const branches = SEED_BRANCHES;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        <div className="border-b border-[#C9A86A]/40 bg-[#3D1A2E] py-16 text-[#FFF8F2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#C9A86A] uppercase">
              Practitioners
            </p>

            <h1 className="mt-2 font-serif text-4xl font-medium text-[#FFF8F2] sm:text-5xl">
              Our Spa Therapists
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF8F2]/75 sm:text-base">
              View specialist experience, therapeutic focus, branch location,
              and daily availability.
            </p>
          </div>
        </div>

        <TherapistsSection therapists={therapists} />
      </main>

      <Footer branches={branches} />
    </>
  );
}
