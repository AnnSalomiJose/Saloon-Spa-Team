
"use client";

import Image from "next/image";
import Link from "next/link";

function formatDuration(minutes) {
  if (minutes < 60) return `${minutes} min`;

  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;

  return mins === 0 ? `${hrs} hr` : `${hrs} hr ${mins} min`;
}

export function PackagesSection({
  packages,
  mode = "all",
  onBookPackage,
}) {
  const couplePackages = packages.filter(
    (p) => p.packageType === "COUPLE"
  );

  const spaDayPackages = packages.filter(
    (p) => p.packageType === "SPA_DAY"
  );

  return (
    <div id="packages">
      {/* Couple Spa Packages */}
      {(mode === "all" || mode === "couple") && (
        <section className="border-t border-[#EADFD8] bg-[#F7EDE7]/70 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#B76E79] uppercase">
                Shared Serenity
              </p>

              <h2 className="font-serif text-4xl font-medium tracking-tight text-[#3D1A2E] sm:text-5xl">
                Couple Spa Packages
              </h2>

              <p className="text-base leading-relaxed text-[#5D5155]">
                Celebrate stillness together inside our private candlelit couple
                villas, complete with synchronized bodywork and travertine
                soaking baths.
              </p>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {couplePackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#E5D6D0] bg-[#FFF8F2] shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={pkg.imageUrl}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

                    {pkg.badge && (
                      <span className="absolute top-4 left-4 rounded-full bg-[#C9A86A] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#3D1A2E] uppercase">
                        {pkg.badge}
                      </span>
                    )}

                    <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between text-[#FFF8F2]">
                      <span className="text-xs font-medium tracking-wider uppercase">
                        {pkg.guests} Guests · {formatDuration(pkg.duration)}
                      </span>

                      <div className="text-right">
                        {pkg.originalPrice && (
                          <span className="mr-2 text-xs text-[#EADFD8] line-through">
                            ${pkg.originalPrice}
                          </span>
                        )}

                        <span className="font-serif text-2xl font-semibold text-[#FFF8F2]">
                          ${pkg.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B76E79] uppercase">
                      {pkg.subtitle}
                    </p>

                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3D1A2E]">
                      {pkg.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#5D5155]">
                      {pkg.description}
                    </p>

                    <div className="mt-5 flex-1 space-y-2.5 border-t border-[#EADFD8] pt-4">
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                        Included Services
                      </p>

                      <ul className="space-y-2">
                        {pkg.includedServices.map((service) => (
                          <li
                            key={service}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#51464A]"
                          >
                            <svg
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#5F7A68]"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={2}
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="m4.5 12.75 6 6 9-13.5"
                              />
                            </svg>

                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      {onBookPackage ? (
                        <button
                          type="button"
                          onClick={() => onBookPackage(pkg)}
                          className="w-full rounded-full bg-[#3D1A2E] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                        >
                          Book Couple Package
                        </button>
                      ) : (
                        <Link
                          href={`/booking?type=package&id=${encodeURIComponent(pkg.id)}`}
                          className="block w-full rounded-full bg-[#3D1A2E] px-6 py-3 text-center text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                        >
                          Book Couple Package
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Spa Day Packages */}
      {(mode === "all" || mode === "spa-day") && (
        <section className="border-t border-[#C9A86A]/30 bg-[#3D1A2E] py-20 text-[#FFF8F2] sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-[0.24em] text-[#C9A86A] uppercase">
                  Full Immersion Retreats
                </p>

                <h2 className="font-serif text-4xl font-medium tracking-tight text-[#FFF8F2] sm:text-5xl">
                  Spa Day Packages
                </h2>

                <p className="text-base leading-relaxed text-[#EADFD8]">
                  Dedicate half a day or an entire afternoon to deep restoration
                  with multi-ritual journeys, hydrothermal circuits, and organic
                  wellness dining.
                </p>
              </div>

              <span className="rounded-full border border-[#C9A86A]/50 bg-[#512C40] px-4 py-2 text-xs font-medium text-[#FFF8F2]">
                Includes Herbal Conservatory Access
              </span>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {spaDayPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#C9A86A]/30 bg-[#512C40] transition-all hover:-translate-y-1 hover:border-[#C9A86A]/70"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={pkg.imageUrl}
                      alt={pkg.name}
                      fill
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#512C40] via-black/25 to-transparent" />

                    {pkg.badge && (
                      <span className="absolute top-4 left-4 rounded-full bg-[#FFF8F2]/95 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#3D1A2E] uppercase">
                        {pkg.badge}
                      </span>
                    )}

                    <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between">
                      <span className="text-xs font-semibold tracking-wider text-[#EADFD8] uppercase">
                        {formatDuration(pkg.duration)} Retreat
                      </span>

                      <div className="text-right">
                        {pkg.originalPrice && (
                          <span className="mr-2 text-xs text-[#D8C5CB] line-through">
                            ${pkg.originalPrice}
                          </span>
                        )}

                        <span className="font-serif text-2xl font-semibold text-[#C9A86A]">
                          ${pkg.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A86A] uppercase">
                      {pkg.subtitle}
                    </p>

                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#FFF8F2]">
                      {pkg.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#EADFD8]">
                      {pkg.description}
                    </p>

                    <div className="mt-5 flex-1 space-y-2.5 border-t border-[#C9A86A]/25 pt-4">
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C9A86A] uppercase">
                        Journey Includes
                      </p>

                      <ul className="space-y-2">
                        {pkg.includedServices.map((service) => (
                          <li
                            key={service}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-[#EADFD8]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A86A]" />
                            <span>{service}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-2">
                      {onBookPackage ? (
                        <button
                          type="button"
                          onClick={() => onBookPackage(pkg)}
                          className="w-full rounded-full bg-[#B76E79] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#C9A86A] hover:text-[#3D1A2E]"
                        >
                          Reserve Day Package
                        </button>
                      ) : (
                        <Link
                          href={`/booking?type=package&id=${encodeURIComponent(pkg.id)}`}
                          className="block w-full rounded-full bg-[#B76E79] px-6 py-3 text-center text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#C9A86A] hover:text-[#3D1A2E]"
                        >
                          Reserve Day Package
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
