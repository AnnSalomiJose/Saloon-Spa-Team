"use client"; // needs useState for the slider position

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BeforeAfter() {
  // 0 = all "after", 100 = all "before". Starts in the middle.
  const [position, setPosition] = useState(50);

  return (
    <section className="py-[88px]">
      <div className="page-container flex flex-wrap items-center gap-12">
        {/* Left: text */}
        <div className="flex flex-[1_1_300px] flex-col gap-3.5">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">Gallery</p>
          <h2 className="text-[clamp(34px,4vw,46px)] leading-[1.08]">Before &amp; after</h2>
          <p className="max-w-[360px] text-muted">Drag the slider to compare. Colour gloss and soft waves by Amelia.</p>
          <div className="flex flex-wrap gap-2 [&_span]:rounded-full [&_span]:border [&_span]:border-line [&_span]:bg-white [&_span]:px-3.5 [&_span]:py-1.5 [&_span]:text-[13px] [&_span]:font-semibold [&_span]:text-plum">
            <span>Hair</span>
            <span>Bridal</span>
            <span>Facial</span>
            <span>Nails</span>
          </div>
          <Link href="/gallery" className="mt-2 self-start rounded-full bg-plum px-6 py-[13px] text-sm font-semibold text-white hover:bg-rose-deep">
            View full gallery
          </Link>
        </div>

        {/* Right: the slider */}
        <div className="flex flex-[2_1_520px] flex-col gap-3.5">
          <div className="relative h-[340px] overflow-hidden rounded-[20px] sm:h-[440px]">
            {/* "After" photo fills the frame */}
            <Image src="/images/after.jpg" alt="Hair after colour and styling" fill
              sizes="(max-width: 860px) 100vw, 700px" className="object-cover" />

            {/* "Before" photo sits on top, cut off on the right by clip-path */}
            <Image src="/images/before.jpg" alt="Hair before treatment" fill
              sizes="(max-width: 860px) 100vw, 700px" className="object-cover"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} />

            {/* White line where the two photos meet */}
            <div
              className="absolute inset-y-0 -ml-px w-[3px] bg-white shadow-[0_0_0_1px_rgba(61,26,46,0.15)]"
              style={{ left: `${position}%` }}
            />

            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-plum">Before</span>
            <span className="absolute right-4 top-4 rounded-full bg-rose-deep px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white">After</span>
          </div>

          <label className="flex items-center gap-3 text-[13px] font-semibold text-muted">
            Compare
            <input
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Before and after comparison"
              className="flex-1 accent-rose-deep"
            />
          </label>
        </div>
      </div>
    </section>
  );
}
