// Server component: no "use client", no state. Fast and good for SEO.
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-blush">
      <div className="page-container flex flex-wrap items-center gap-9 py-10 lg:gap-14 lg:py-16">
        {/* Left: text */}
        <div className="flex flex-[1_1_440px] flex-col gap-[22px]">
          <p className="text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">
            Hair · Skin · Bridal · Spa — Nedumangad
          </p>

          <h1 className="text-[clamp(42px,6vw,68px)] leading-[1.04]">Beauty, at your own pace.</h1>

          <p className="max-w-[480px] text-lg text-muted">
            Hair, skin, bridal and spa care in one calm studio. See real prices and
            durations, pick your expert, and book a slot in under two minutes.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/book"
              className="rounded-full border border-rose-deep bg-rose-deep px-[30px] py-[15px] text-[15px] font-semibold text-white transition-colors hover:border-plum hover:bg-plum"
            >
              Book Now
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-plum bg-white px-[30px] py-[15px] text-[15px] font-semibold text-plum transition-colors hover:bg-plum hover:text-white"
            >
              Explore services
            </Link>
          </div>

          {/* Trust badges */}
          <ul className="mt-1.5 flex flex-wrap gap-2.5">
            <li className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-sage" aria-hidden="true">
                <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              Hygiene &amp; safety standards
            </li>
            <li className="flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-sage" aria-hidden="true">
                <rect x="3" y="6" width="18" height="13" rx="2" />
                <path d="M3 10h18" />
              </svg>
              UPI · Card · Pay at salon
            </li>
          </ul>
        </div>

        {/* Right: arched photo (the file is in public/images/hero.jpg) */}
        <div className="relative w-full flex-[1_1_380px] lg:max-w-[470px]">
          <Image
            src="/images/hero.jpg"
            alt="Client relaxing after a facial at Glow Luxe"
            width={1120}
            height={1560}
            preload // Next 16: loads this image first (replaces the old `priority` prop)
            sizes="(max-width: 1024px) 100vw, 470px"
            className="block h-[420px] w-full rounded-t-[240px] rounded-b-2xl object-cover object-[center_70%] lg:h-[560px]"
          />
        </div>
      </div>
    </section>
  );
}
