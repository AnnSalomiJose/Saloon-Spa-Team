
import { Navbar } from "@/components/aurelia/Navbar";
import { Footer } from "@/components/aurelia/Footer";
import { PackagesSection } from "@/components/aurelia/PackagesSection";

import {
  SEED_BRANCHES,
  SEED_PACKAGES,
} from "@/lib/spa-catalog";

export const metadata = {
  title: "Couple & Spa Day Packages | Aurelia Spa & Wellness",
  description:
    "Discover romantic couple massage, couple relaxation therapy, premium couple spa experiences, and rejuvenation packages.",
};

export default function AureliaPackagesPage() {
  const packages = SEED_PACKAGES;
  const branches = SEED_BRANCHES;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        <div className="border-b border-[#C9A86A]/40 bg-[#3D1A2E] py-16 text-[#FFF8F2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#C9A86A] uppercase">
              Curated Journeys
            </p>

            <h1 className="mt-2 font-serif text-4xl font-medium text-[#FFF8F2] sm:text-5xl">
              Couple &amp; Spa Day Packages
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF8F2]/75 sm:text-base">
              Multi-ritual sanctuaries designed for shared romantic escapes or
              solo half-day and full-day holistic restoration.
            </p>
          </div>
        </div>

        <PackagesSection packages={packages} mode="all" />
      </main>

      <Footer branches={branches} />
    </>
  );
}
