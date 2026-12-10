
import { Navbar } from "@/components/aurelia/Navbar";
import { Footer } from "@/components/aurelia/Footer";
import { BookingSection } from "@/components/aurelia/BookingSection";

import {
  SEED_BRANCHES,
  SEED_PACKAGES,
  SEED_THERAPISTS,
  SEED_TREATMENTS,
} from "@/lib/spa-catalog";

export const metadata = {
  title: "Online Booking | Aurelia Spa & Wellness",
  description:
    "Book your spa treatment or package online. Select a branch, therapist, date, and available time.",
};

// Allow this route to block during navigation.
export const instant = false;

export default async function BookingPage({ searchParams }) {
  const params = await searchParams;

  const treatments = SEED_TREATMENTS;
  const packages = SEED_PACKAGES;
  const branches = SEED_BRANCHES;
  const therapists = SEED_THERAPISTS;

  const preselection = {
    itemType: params?.type === "package" ? "PACKAGE" : "TREATMENT",

    treatmentId:
      params?.type !== "package" && params?.id
        ? params.id
        : undefined,

    packageId:
      params?.type === "package" && params?.id
        ? params.id
        : undefined,

    therapistId: params?.therapistId,
    branchId: params?.branchId,
  };

  return (
    <>
      <Navbar />

      <main className="flex-1">
        <div className="border-b border-[#C9A86A]/40 bg-[#3D1A2E] py-14 text-[#FFF8F2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#C9A86A] uppercase">
              Reserve Online
            </p>

            <h1 className="mt-2 font-serif text-4xl font-medium text-[#FFF8F2] sm:text-5xl">
              Online Spa Booking
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF8F2]/75 sm:text-base">
              Choose your ritual, sanctuary branch, specialist, and preferred
              appointment window in five simple steps.
            </p>
          </div>
        </div>

        <BookingSection
          treatments={treatments}
          packages={packages}
          branches={branches}
          therapists={therapists}
          preselection={preselection}
        />
      </main>

      <Footer branches={branches} />
    </>
  );
}
