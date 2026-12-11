
import { Navbar } from "@/components/aurelia/Navbar";
import { Footer } from "@/components/aurelia/Footer";
import { SpaHomeClient } from "@/components/SpaHomeClient";

import {
  SEED_BRANCHES,
  SEED_CATEGORIES,
  SEED_GALLERY,
  SEED_PACKAGES,
  SEED_THERAPISTS,
  SEED_TREATMENTS,
} from "@/lib/spa-catalog";

export const metadata = {
  title: "Aurelia Spa & Wellness",
  description:
    "Discover relaxing spa treatments, wellness packages, and professional therapists at Aurelia Spa & Wellness.",
};

export default function AureliaHomePage() {
  const therapists = SEED_THERAPISTS.map((therapist) => ({
    ...therapist,
    photoUrl: "/images/therapist-1.jpg",
  }));

  return (
    <>
      <Navbar />

      <SpaHomeClient
        categories={SEED_CATEGORIES}
        treatments={SEED_TREATMENTS}
        packages={SEED_PACKAGES}
        branches={SEED_BRANCHES}
        therapists={therapists}
        galleryItems={SEED_GALLERY}
      />

      <Footer branches={SEED_BRANCHES} />
    </>
  );
}
