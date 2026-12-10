"use client"; // needs useState to move between reviews

import { useState } from "react";
import Link from "next/link";

// A carousel shows one review at a time, so the reviews need to be in a list.
// "index" (below) says which one is showing: 0 = first, 1 = second, ...
const reviews = [
  { quote: "My waves lasted all weekend.", name: "Nina P.", service: "Hair styling" },
  { quote: "A little hour of calm.", name: "Jade L.", service: "Massage" },
  { quote: "The copper shade looks just as warm in daylight as it did in the studio.", name: "Mira S.", service: "Hair color" },
  { quote: "Short nails, a soft pink polish, and exactly the shape I asked for.", name: "Leah R.", service: "Manicure" },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  // % (remainder) makes it wrap around: after the last review comes the first
  function next() {
    setIndex((index + 1) % reviews.length);
  }

  function previous() {
    setIndex((index - 1 + reviews.length) % reviews.length);
  }

  return (
    <section className="bg-blush py-[84px]">
      <div className="page-container flex flex-wrap items-center gap-12">
        {/* Left: heading + Google rating */}
        <div className="flex flex-[1_1_300px] flex-col gap-3.5">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">Reviews</p>
          <h2 className="text-[clamp(34px,4vw,46px)] leading-[1.08]">What our clients say</h2>
          <div className="flex items-center gap-3.5 self-start rounded-[14px] bg-white px-[18px] py-4">
            <span className="font-display text-[40px] leading-none text-plum">[4.8]</span>
            <div>
              <p className="tracking-[2px] text-gold-text">★★★★★</p>
              <p className="text-[13px] text-muted">[N] reviews on Google</p>
            </div>
          </div>
          <div className="flex gap-4 text-sm font-semibold text-rose-deep">
            <Link href="/reviews" className="hover:text-plum">Read all reviews</Link>
            <Link href="/reviews" className="hover:text-plum">Write a review</Link>
          </div>
        </div>

        {/* Right: the carousel */}
        <div className="flex flex-[2_1_520px] flex-col gap-5 max-sm:basis-full">
          <figure className="flex min-h-[220px] flex-col gap-[18px] rounded-[20px] bg-white px-6 py-7 sm:px-11 sm:py-10">
            <span className="tracking-[2px] text-gold-text" aria-label="5 out of 5 stars">★★★★★</span>
            <blockquote className="font-display text-[clamp(22px,2.6vw,30px)] italic leading-[1.3] text-plum">
              “{review.quote}”
            </blockquote>
            <figcaption className="text-[15px] text-muted">
              <strong className="text-ink">{review.name}</strong> · {review.service}
            </figcaption>
          </figure>

          <div className="flex items-center justify-between">
            {/* Dots: the one matching index is wider and darker */}
            <div className="flex gap-2">
              {reviews.map((r, i) => (
                <span
                  key={r.name}
                  className={`h-2 rounded-full transition-all ${i === index ? "w-7 bg-plum" : "w-2 bg-[#c9a9b0]"}`}
                />
              ))}
            </div>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={previous}
                aria-label="Previous review"
                className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-plum bg-white text-plum hover:border-rose-deep hover:bg-rose-deep hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m15 6-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next review"
                className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-plum bg-plum text-white hover:border-rose-deep hover:bg-rose-deep"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
