
"use client";

import { useState } from "react";

import { SpaHero } from "@/components/SpaHero";
import { TreatmentCatalogSection } from "@/components/TreatmentCatalogSection";
import { PackagesSection } from "@/components/aurelia/PackagesSection";
import { TherapistsSection } from "@/components/aurelia/TherapistsSection";
import { AmbianceGallerySection } from "@/components/AmbianceGallerySection";
import { BookingSection } from "@/components/aurelia/BookingSection";

export function SpaHomeClient({
  categories = [],
  treatments = [],
  packages = [],
  branches = [],
  therapists = [],
  galleryItems = [],
}) {
  const [preselection, setPreselection] = useState();

  function scrollToBooking(next) {
    setPreselection({
      ...next,
      nonce: Date.now(),
    });

    const target = document.getElementById("booking");

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  return (
    <main className="flex-1">
      <SpaHero
        exploreHref="#treatments"
        bookHref="#booking"
      />

      <TreatmentCatalogSection
        categories={categories}
        treatments={treatments}
        onBookTreatment={(treatment) =>
          scrollToBooking({
            itemType: "TREATMENT",
            treatmentId: treatment.id,
          })
        }
      />

      <PackagesSection
        packages={packages}
        mode="all"
        onBookPackage={(pkg) =>
          scrollToBooking({
            itemType: "PACKAGE",
            packageId: pkg.id,
          })
        }
      />

      <TherapistsSection
        therapists={therapists}
        onBookWithTherapist={(therapist) =>
          scrollToBooking({
            therapistId: therapist.id,
            branchId: therapist.branchId,
          })
        }
      />

      <AmbianceGallerySection items={galleryItems} />

      <BookingSection
        key={preselection?.nonce ?? "initial"}
        treatments={treatments}
        packages={packages}
        branches={branches}
        therapists={therapists}
        preselection={preselection}
      />
    </main>
  );
}
