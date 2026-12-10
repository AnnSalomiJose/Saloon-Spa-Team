
import Link from "next/link";

export function Footer({ branches = [] }) {
  return (
    <footer className="mt-auto border-t border-[#C9A86A]/40 bg-[#3D1A2E] text-[#FFF8F2]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Information */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A86A] bg-[#FFF8F2]/10 font-serif text-xl font-semibold text-[#C9A86A]">
                A
              </span>

              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.14em] text-[#FFF8F2] uppercase">
                  Aurelia
                </p>
                <p className="text-[10px] tracking-[0.26em] text-[#C9A86A] uppercase">
                  Spa &amp; Wellness
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#FFF8F2]/75">
              A quiet botanical sanctuary crafted for unhurried stillness,
              authentic Ayurvedic rituals, and bespoke holistic bodywork.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#C9A86A] uppercase">
              Sanctuary Pages
            </h3>

            <ul className="space-y-2.5 text-sm text-[#FFF8F2]/85">
              <li>
                <Link href="/aurelia-home" className="transition-colors hover:text-[#B76E79]">
                  Spa &amp; Wellness Home
                </Link>
              </li>
              <li>
                <Link href="/treatments" className="transition-colors hover:text-[#B76E79]">
                  Spa Treatments &amp; Categories
                </Link>
              </li>
              <li>
                <Link href="/packages" className="transition-colors hover:text-[#B76E79]">
                  Couple &amp; Spa Day Packages
                </Link>
              </li>
              <li>
                <Link href="/therapists" className="transition-colors hover:text-[#B76E79]">
                  Our Spa Therapists
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition-colors hover:text-[#B76E79]">
                  Spa Ambiance Gallery
                </Link>
              </li>
              <li>
                <Link href="/aurelia-booking" className="transition-colors hover:text-[#B76E79]">
                  Online Booking
                </Link>
              </li>
            </ul>
          </div>

          {/* Branch Information */}
          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#C9A86A] uppercase">
              Our Branches
            </h3>

            <ul className="space-y-3 text-sm text-[#FFF8F2]/85">
              {branches.length > 0 ? (
                branches.map((branch) => (
                  <li key={branch.id}>
                    <p className="font-medium text-[#FFF8F2]">
                      {branch.name}
                    </p>
                    <p className="text-xs text-[#FFF8F2]/65">
                      {branch.address}
                    </p>
                    <p className="text-xs text-[#C9A86A]">
                      {branch.hours}
                    </p>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <p className="font-medium text-[#FFF8F2]">
                      Aurelia Flagship — Botanical Quarter
                    </p>
                    <p className="text-xs text-[#FFF8F2]/65">
                      420 Travertine Way · Daily 9:00 AM – 9:30 PM
                    </p>
                  </li>
                  <li>
                    <p className="font-medium text-[#FFF8F2]">
                      Aurelia Garden Pavilion
                    </p>
                    <p className="text-xs text-[#FFF8F2]/65">
                      18 Olive Grove Lane · Daily 9:30 AM – 9:30 PM
                    </p>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Arrival Etiquette */}
          <div>
            <h3 className="mb-4 text-xs font-semibold tracking-[0.2em] text-[#C9A86A] uppercase">
              Arrival Etiquette
            </h3>

            <p className="text-sm leading-relaxed text-[#FFF8F2]/75">
              We recommend arriving 20 minutes prior to your ritual to enjoy
              complimentary herbal infusions in our relaxation conservatory.
            </p>

            <Link
              href="/aurelia-booking"
              className="mt-5 inline-flex items-center rounded-full border border-[#C9A86A] px-5 py-2.5 text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-all duration-300 hover:bg-[#C9A86A] hover:text-[#3D1A2E]"
            >
              Reserve Your Ritual
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#C9A86A]/30 pt-8 text-xs text-[#FFF8F2]/60 sm:flex-row">
          <p>
            &copy; 2026 Aurelia Spa &amp; Wellness. All rights reserved.
          </p>

          <p>
            Crafted with Next.js, JavaScript &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
