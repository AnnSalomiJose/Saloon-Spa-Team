
import Header from "@/components/home/Header";
import Footer from "@/components/home/Footer";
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
  title: "Spa Services | Aurelia Spa & Wellness",
  description:
    "Explore massage treatments, aromatherapy, Ayurvedic-inspired therapies, couple packages, spa day packages, and online booking.",
};

export default function SpaPage() {
  return (
    <>
      <Header />

      <SpaHomeClient
        categories={SEED_CATEGORIES}
        treatments={SEED_TREATMENTS}
        packages={SEED_PACKAGES}
        branches={SEED_BRANCHES}
        therapists={SEED_THERAPISTS}
        galleryItems={SEED_GALLERY}
      />

      <Footer branches={SEED_BRANCHES} />
    </>
  );
}
