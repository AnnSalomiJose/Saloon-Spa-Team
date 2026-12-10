// Server component: a simple list, no clicks to handle.
import Link from "next/link";

export default function PopularTreatments() {
  return (
    <section className="pb-[72px] pt-14">
      <div className="page-container">
        {/* Section heading */}
        <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">Most booked</p>
        <h2 className="mb-7 text-[clamp(34px,4vw,46px)] leading-[1.08]">Popular treatments</h2>

        {/* The list: two columns on wide screens, one on smaller ones */}
        <div className="grid gap-x-12 xl:grid-cols-2">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line py-5 sm:flex-nowrap sm:gap-[18px]">
            <span className="w-[34px] shrink-0 font-display text-2xl text-rose">01</span>
            <div className="min-w-0 flex-1 basis-[calc(100%-48px)] sm:basis-auto">
              <h3 className="text-[22px] leading-tight">Hair color</h3>
              <p className="text-sm text-muted">Fresh shade or root touch-up · [90] min</p>
            </div>
            <span className="shrink-0 whitespace-nowrap text-[15px] font-bold text-plum max-sm:ml-12">₹[PRICE]</span>
            <Link href="/book" className="shrink-0 rounded-full border border-rose-deep px-[18px] py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white max-sm:ml-auto">Book</Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line py-5 sm:flex-nowrap sm:gap-[18px]">
            <span className="w-[34px] shrink-0 font-display text-2xl text-rose">02</span>
            <div className="min-w-0 flex-1 basis-[calc(100%-48px)] sm:basis-auto">
              <h3 className="text-[22px] leading-tight">Facial</h3>
              <p className="text-sm text-muted">Cleanse, mask and facial massage · [60] min</p>
            </div>
            <span className="shrink-0 whitespace-nowrap text-[15px] font-bold text-plum max-sm:ml-12">₹[PRICE]</span>
            <Link href="/book" className="shrink-0 rounded-full border border-rose-deep px-[18px] py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white max-sm:ml-auto">Book</Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line py-5 sm:flex-nowrap sm:gap-[18px]">
            <span className="w-[34px] shrink-0 font-display text-2xl text-rose">03</span>
            <div className="min-w-0 flex-1 basis-[calc(100%-48px)] sm:basis-auto">
              <h3 className="text-[22px] leading-tight">Hair spa</h3>
              <p className="text-sm text-muted">Conditioning ritual for dry hair · [45] min</p>
            </div>
            <span className="shrink-0 whitespace-nowrap text-[15px] font-bold text-plum max-sm:ml-12">₹[PRICE]</span>
            <Link href="/book" className="shrink-0 rounded-full border border-rose-deep px-[18px] py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white max-sm:ml-auto">Book</Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line py-5 sm:flex-nowrap sm:gap-[18px]">
            <span className="w-[34px] shrink-0 font-display text-2xl text-rose">04</span>
            <div className="min-w-0 flex-1 basis-[calc(100%-48px)] sm:basis-auto">
              <h3 className="text-[22px] leading-tight">Bridal makeup trial</h3>
              <p className="text-sm text-muted">Try your wedding-day look · [90] min</p>
            </div>
            <span className="shrink-0 whitespace-nowrap text-[15px] font-bold text-plum max-sm:ml-12">₹[PRICE]</span>
            <Link href="/book" className="shrink-0 rounded-full border border-rose-deep px-[18px] py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white max-sm:ml-auto">Book</Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line py-5 sm:flex-nowrap sm:gap-[18px]">
            <span className="w-[34px] shrink-0 font-display text-2xl text-rose">05</span>
            <div className="min-w-0 flex-1 basis-[calc(100%-48px)] sm:basis-auto">
              <h3 className="text-[22px] leading-tight">Relaxing massage</h3>
              <p className="text-sm text-muted">Unhurried full-body massage · [60] min</p>
            </div>
            <span className="shrink-0 whitespace-nowrap text-[15px] font-bold text-plum max-sm:ml-12">₹[PRICE]</span>
            <Link href="/book" className="shrink-0 rounded-full border border-rose-deep px-[18px] py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white max-sm:ml-auto">Book</Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line py-5 sm:flex-nowrap sm:gap-[18px]">
            <span className="w-[34px] shrink-0 font-display text-2xl text-rose">06</span>
            <div className="min-w-0 flex-1 basis-[calc(100%-48px)] sm:basis-auto">
              <h3 className="text-[22px] leading-tight">Manicure</h3>
              <p className="text-sm text-muted">Shaping, cuticle care and polish · [40] min</p>
            </div>
            <span className="shrink-0 whitespace-nowrap text-[15px] font-bold text-plum max-sm:ml-12">₹[PRICE]</span>
            <Link href="/book" className="shrink-0 rounded-full border border-rose-deep px-[18px] py-2.5 text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white max-sm:ml-auto">Book</Link>
          </div>
        </div>

        <Link href="/services" className="mt-6 inline-block text-[15px] font-semibold text-rose-deep hover:text-plum">
          See the full price list →
        </Link>
      </div>
    </section>
  );
}
