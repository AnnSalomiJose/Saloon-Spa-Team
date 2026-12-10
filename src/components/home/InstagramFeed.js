// Server component: just content.
// Later this can show real posts from the Instagram API (PRD §6.1).
import Image from "next/image";

export default function InstagramFeed() {
  return (
    <section className="pb-[88px]">
      <div className="page-container">
        <div className="mb-[26px] flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">@glowluxesalon</p>
            <h2 className="text-[clamp(34px,4vw,46px)] leading-[1.08]">On Instagram</h2>
          </div>
          <a
            href="https://instagram.com/"
            className="flex items-center gap-2.5 rounded-full border border-plum px-[22px] py-3 text-sm font-semibold text-plum hover:bg-plum hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.6" />
            </svg>
            Follow us
          </a>
        </div>

        {/* 2 columns on phones, 4 on bigger screens. "group" lets the photo zoom when the link is hovered */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <a href="https://instagram.com/" className="group block overflow-hidden rounded-[14px]">
            <Image src="/images/ig1.jpg" alt="Studio styling stations" width={600} height={372}
              sizes="(max-width: 768px) 50vw, 300px" className="block aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </a>
          <a href="https://instagram.com/" className="group block overflow-hidden rounded-[14px]">
            <Image src="/images/ig2.jpg" alt="Spa towels and candles" width={604} height={372}
              sizes="(max-width: 768px) 50vw, 300px" className="block aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </a>
          <a href="https://instagram.com/" className="group block overflow-hidden rounded-[14px]">
            <Image src="/images/ig3.jpg" alt="Client receiving a facial massage" width={600} height={372}
              sizes="(max-width: 768px) 50vw, 300px" className="block aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </a>
          <a href="https://instagram.com/" className="group block overflow-hidden rounded-[14px]">
            <Image src="/images/ig4.jpg" alt="Flowers at reception" width={604} height={372}
              sizes="(max-width: 768px) 50vw, 300px" className="block aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105" />
          </a>
        </div>
      </div>
    </section>
  );
}
