
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Navbar } from "@/components/aurelia/Navbar";
import { Footer } from "@/components/aurelia/Footer";

import {
  SEED_BRANCHES,
  SEED_TREATMENTS,
} from "@/lib/spa-catalog";

// Generate all treatment slugs during the build
export function generateStaticParams() {
  return SEED_TREATMENTS.map((treatment) => ({
    slug: treatment.slug,
  }));
}

export default async function AureliaTreatmentDetailPage({ params }) {
  const { slug } = await params;

  // Find treatment using the URL slug
  const treatment = SEED_TREATMENTS.find(
    (item) => item.slug === slug
  );

  // Show 404 if treatment does not exist
  if (!treatment) {
    notFound();
  }

  // Find related treatments
  const related = SEED_TREATMENTS
    .filter(
      (item) =>
        item.slug !== treatment.slug &&
        item.category?.slug === treatment.category?.slug
    )
    .slice(0, 3);

  const branches = SEED_BRANCHES;

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#FFF8F2] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

          <Link
            href="/aurelia-treatments"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#B76E79] uppercase transition-colors hover:text-[#3D1A2E]"
          >
            &larr; Back to All Treatments
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">

            {/* Treatment Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#C9A86A]/40 bg-[#FFF8F2] lg:col-span-6">
              <Image
                src={treatment.imageUrl}
                alt={treatment.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Treatment Details */}
            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">

              <span className="w-fit rounded-full bg-[#B76E79]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                {treatment.category?.name}
              </span>

              <h1 className="font-serif text-4xl font-semibold text-[#3D1A2E] sm:text-5xl">
                {treatment.name}
              </h1>

              {/* Duration and Price */}
              <div className="flex items-center gap-5 border-y border-[#C9A86A]/40 py-4">

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#B76E79] uppercase">
                    Duration
                  </p>

                  <p className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                    {treatment.duration} Minutes
                  </p>
                </div>

                <div className="h-8 w-px bg-[#C9A86A]/50" />

                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#B76E79] uppercase">
                    Tariff
                  </p>

                  <p className="font-serif text-2xl font-semibold text-[#3D1A2E]">
                    ₹{Number(treatment.price).toLocaleString("en-IN")}
                  </p>
                </div>

              </div>

              {/* Description */}
              <p className="text-base leading-relaxed text-[#231A1E]">
                {treatment.description}
              </p>

              {/* Benefits */}
              <div className="rounded-2xl border border-[#C9A86A]/40 bg-white p-5">

                <p className="text-xs font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                  Therapeutic Benefits
                </p>

                <ul className="mt-3 space-y-2">
                  {(Array.isArray(treatment.benefits)
                    ? treatment.benefits
                    : []
                  ).map((benefit, index) => (
                    <li
                      key={`${benefit}-${index}`}
                      className="flex items-center gap-2.5 text-sm text-[#231A1E]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#5F7A68]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">

                <Link
                  href={`/aurelia-booking?type=treatment&id=${encodeURIComponent(treatment.id)}`}
                  className="rounded-full bg-[#3D1A2E] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                >
                  Book Now
                </Link>

                <Link
                  href="/aurelia-treatments"
                  className="rounded-full border border-[#C9A86A]/60 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#3D1A2E] uppercase transition-colors hover:bg-[#B76E79]/10"
                >
                  Explore More
                </Link>

              </div>

            </div>
          </div>

          {/* Related Treatments */}
          {related.length > 0 && (
            <div className="mt-20 border-t border-[#C9A86A]/40 pt-14">

              <h2 className="font-serif text-3xl font-medium text-[#3D1A2E]">
                More in {treatment.category?.name}
              </h2>

              <div className="mt-8 grid gap-6 md:grid-cols-3">

                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/aurelia-treatments/${item.slug}`}
                    className="group overflow-hidden rounded-2xl border border-[#C9A86A]/40 bg-white transition-all hover:-translate-y-1 hover:shadow-md"
                  >

                    <div className="relative h-44 w-full">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>

                    <div className="p-5">

                      <h3 className="font-serif text-xl font-semibold text-[#3D1A2E] transition-colors group-hover:text-[#B76E79]">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-xs text-[#231A1E]/75">
                        {item.duration} min · ₹
                        {Number(item.price).toLocaleString("en-IN")}
                      </p>

                    </div>

                  </Link>
                ))}

              </div>
            </div>
          )}

        </div>
      </main>

      <Footer branches={branches} />
    </>
  );
}
