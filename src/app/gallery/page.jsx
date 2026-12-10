
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AmbianceGallerySection } from "@/components/AmbianceGallerySection";


import {
  SEED_BRANCHES,
  SEED_GALLERY,
} from "@/lib/spa-catalog";

export const metadata = {
  title: "Spa Ambiance Gallery | Aurelia Spa & Wellness",
  description:
    "Explore our massage rooms, relaxation areas, travertine spa interiors, and serene treatment environments.",
};

export default function GalleryPage() {
  const items = SEED_GALLERY;
  const branches = SEED_BRANCHES;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        <div className="border-b border-[#C9A86A]/40 bg-[#3D1A2E] py-16 text-[#FFF8F2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#C9A86A] uppercase">
              Sanctuary Spaces
            </p>

            <h1 className="mt-2 font-serif text-4xl font-medium text-[#FFF8F2] sm:text-5xl">
              Spa Ambiance Gallery
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FFF8F2]/75 sm:text-base">
              Step inside our massage rooms, sunlit relaxation conservatories,
              travertine stone interiors, and treatment environments.
            </p>
          </div>
        </div>

        <AmbianceGallerySection items={items} />
      </main>

      <Footer branches={branches} />
    </>
  );
}
