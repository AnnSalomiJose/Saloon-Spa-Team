
"use client";

import Image from "next/image";
import Link from "next/link";

export function TherapistsSection({
  therapists = [],
  onBookWithTherapist,
}) {
  return (
    <section
      id="therapists"
      className="border-t border-[#C9A86A]/40 bg-[#FFF8F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-[0.24em] text-[#B76E79] uppercase">
              Master Practitioners
            </p>

            <h2 className="font-serif text-4xl font-medium tracking-tight text-[#3D1A2E] sm:text-5xl">
              Our Spa Therapists
            </h2>

            <p className="text-base leading-relaxed text-[#231A1E]/75">
              Every Aurelia therapist brings years of clinical bodywork,
              Ayurvedic training, and intuitive care tailored to your comfort.
            </p>
          </div>

          <Link
            href="/therapists"
            className="text-xs font-semibold tracking-[0.16em] text-[#B76E79] uppercase underline underline-offset-4 transition-colors hover:text-[#3D1A2E]"
          >
            View All Specialists &rarr;
          </Link>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {therapists.length > 0 ? (
            therapists.map((therapist) => (
              <article
                key={therapist.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#C9A86A]/35 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7EDE7]">
                  {therapist.photoUrl ? (
                    <Image
                      src={therapist.photoUrl}
                      alt={`${therapist.name} - ${therapist.title}`}
                      fill
                      unoptimized={therapist.photoUrl.endsWith(".svg")}
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#8A5945]">
                      No image available
                    </div>
                  )}

                  <div className="absolute top-4 right-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-sm ${
                        therapist.isAvailable
                          ? "bg-[#E8F0E9]/95 text-[#365C40]"
                          : "bg-[#F7EDE7]/95 text-[#8A5945]"
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          therapist.isAvailable
                            ? "bg-[#5F7A68]"
                            : "bg-[#B76E79]"
                        }`}
                      />

                      {therapist.isAvailable
                        ? "Available Today"
                        : "Booked Today"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B76E79] uppercase">
                    {therapist.experienceYears} Years Experience
                  </p>

                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#3D1A2E]">
                    {therapist.name}
                  </h3>

                  <p className="text-xs font-medium text-[#231A1E]/70">
                    {therapist.title}
                  </p>

                  <div className="mt-4 rounded-xl border border-[#C9A86A]/20 bg-[#FFF8F2] p-3">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#B76E79] uppercase">
                      Specialisation
                    </p>

                    <p className="mt-0.5 text-xs font-medium text-[#231A1E]">
                      {therapist.specialisation}
                    </p>
                  </div>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-[#231A1E]/70">
                    {therapist.bio}
                  </p>

                  {therapist.branch && (
                    <p className="mt-3 text-[11px] text-[#231A1E]/55">
                      Branch: {therapist.branch.name.split("—")[0].trim()}
                    </p>
                  )}

                  <div className="mt-5 border-t border-[#C9A86A]/30 pt-4">
                    {onBookWithTherapist ? (
                      <button
                        type="button"
                        disabled={!therapist.isAvailable}
                        onClick={() => onBookWithTherapist(therapist)}
                        className={`w-full rounded-full px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                          therapist.isAvailable
                            ? "bg-[#3D1A2E] text-[#FFF8F2] hover:bg-[#B76E79]"
                            : "cursor-not-allowed bg-[#F0E6E0] text-[#8A8377]"
                        }`}
                      >
                        {therapist.isAvailable
                          ? `Book with ${therapist.name.split(" ")[0]}`
                          : "Check Future Dates"}
                      </button>
                    ) : (
                      <Link
                        href={`/book?therapistId=${encodeURIComponent(therapist.id)}`}
                        className="block w-full rounded-full bg-[#3D1A2E] px-4 py-2.5 text-center text-xs font-semibold tracking-[0.14em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
                      >
                        Book with {therapist.name.split(" ")[0]}
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p className="col-span-full py-10 text-center text-sm text-[#231A1E]/60">
              No therapists available at the moment.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
