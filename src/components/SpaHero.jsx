
import Image from "next/image";
import Link from "next/link";

export function SpaHero({
  exploreHref = "#treatments",
  bookHref = "#booking",
}) {
  return (
    <section className="relative flex min-h-[82vh] items-center overflow-hidden bg-[#3D1A2E]">
      <Image
        src="/images/gallery-spa-interior.jpg"
        alt="Luxury travertine spa sanctuary with serene water basin and warm sconces"
        fill
        priority
        className="object-cover object-center opacity-55"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#3D1A2E]/95 via-[#3D1A2E]/75 to-[#3D1A2E]/35"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-7">

          {/* Category Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A86A]/50 bg-[#3D1A2E]/60 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A86A]" />

            <span className="text-xs font-medium tracking-[0.22em] text-[#FFF8F2] uppercase">
              Botanical Spa &amp; Holistic Sanctuary
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-5xl leading-[1.06] font-medium tracking-tight text-[#FFF8F2] sm:text-6xl lg:text-7xl">
            Relax, Rejuvenate &amp; Restore
          </h1>

          {/* Description */}
          <p className="max-w-xl text-base leading-relaxed text-[#FFF8F2]/85 sm:text-lg">
            Step into a tranquil haven of warm travertine stone, cold-pressed
            botanical oils, and unhurried therapeutic care. From traditional
            Ayurvedic rituals and aromatherapy to intimate couple suites, every
            experience is tailored to restore mind and body.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={exploreHref}
              className="inline-flex items-center justify-center rounded-full bg-[#B76E79] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF8F2] uppercase shadow-lg shadow-black/20 transition-all duration-300 hover:bg-[#C9A86A] hover:text-[#3D1A2E]"
            >
              Explore Treatments
            </Link>

            <Link
              href={bookHref}
              className="inline-flex items-center justify-center rounded-full border border-[#FFF8F2]/60 bg-[#3D1A2E]/45 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#FFF8F2] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#C9A86A] hover:bg-[#C9A86A] hover:text-[#3D1A2E]"
            >
              Book Now
            </Link>
          </div>

          {/* Statistics */}
          <div className="grid max-w-xl grid-cols-3 gap-6 border-t border-[#FFF8F2]/20 pt-8 text-[#FFF8F2]/85">
            <div>
              <p className="font-serif text-2xl font-semibold text-[#C9A86A]">
                5 Categories
              </p>
              <p className="mt-1 text-xs text-[#FFF8F2]/70">
                Curated holistic rituals
              </p>
            </div>

            <div>
              <p className="font-serif text-2xl font-semibold text-[#C9A86A]">
                3 Branches
              </p>
              <p className="mt-1 text-xs text-[#FFF8F2]/70">
                Private suites &amp; lounges
              </p>
            </div>

            <div>
              <p className="font-serif text-2xl font-semibold text-[#C9A86A]">
                100% Organic
              </p>
              <p className="mt-1 text-xs text-[#FFF8F2]/70">
                Botanical &amp; Ayurvedic oils
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
