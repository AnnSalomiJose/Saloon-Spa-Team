// Server component: just shows content, no clicks to handle.
import Image from "next/image";
import Link from "next/link";

export default function FeaturedServices() {
  return (
    <section className="pb-10 pt-[88px]">
      <div className="page-container">
        {/* Section heading */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">What we do</p>
            <h2 className="text-[clamp(34px,4vw,46px)] leading-[1.08]">Featured services</h2>
          </div>
          <Link href="/services" className="text-[15px] font-semibold text-rose-deep hover:text-plum">
            View all services →
          </Link>
        </div>

        {/* Four cards: as many 260px+ columns as fit */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
          {/* Card 1 */}
          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(61,26,46,0.06)] transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(61,26,46,0.12)]">
            <Image src="/images/skin.jpg" alt="Facial treatment" width={424} height={392}
              sizes="(max-width: 640px) 100vw, 300px" className="block h-60 w-full object-cover" />
            <div className="flex flex-1 flex-col gap-2 px-6 pb-6 pt-[22px]">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-2xl leading-tight">Skin &amp; facials</h3>
                <span className="shrink-0 text-[13px] font-semibold text-gold-text">★ [4.9]</span>
              </div>
              <p className="text-[15px] text-muted">Cleansing, masks and facial massage for every skin type.</p>
              <p className="mt-auto pt-2 text-sm font-semibold text-plum">From ₹[PRICE] · [60] min</p>
              <div className="mt-1.5 flex gap-2.5">
                <Link href="/book" className="flex-1 rounded-full bg-rose-deep p-3 text-center text-sm font-semibold text-white hover:bg-plum">Book</Link>
                <Link href="/services" className="flex-1 rounded-full border border-line p-3 text-center text-sm font-semibold text-plum hover:border-plum">Details</Link>
              </div>
            </div>
          </article>

          {/* Card 2 */}
          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(61,26,46,0.06)] transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(61,26,46,0.12)]">
            <Image src="/images/hair.jpg" alt="Soft waves after hair styling" width={416} height={452}
              sizes="(max-width: 640px) 100vw, 300px" className="block h-60 w-full object-cover" />
            <div className="flex flex-1 flex-col gap-2 px-6 pb-6 pt-[22px]">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-2xl leading-tight">Hair styling &amp; colour</h3>
                <span className="shrink-0 text-[13px] font-semibold text-gold-text">★ [4.9]</span>
              </div>
              <p className="text-[15px] text-muted">Colour, hair spa rituals, cuts and blow-outs.</p>
              <p className="mt-auto pt-2 text-sm font-semibold text-plum">From ₹[PRICE] · [45] min</p>
              <div className="mt-1.5 flex gap-2.5">
                <Link href="/book" className="flex-1 rounded-full bg-rose-deep p-3 text-center text-sm font-semibold text-white hover:bg-plum">Book</Link>
                <Link href="/services" className="flex-1 rounded-full border border-line p-3 text-center text-sm font-semibold text-plum hover:border-plum">Details</Link>
              </div>
            </div>
          </article>

          {/* Card 3 */}
          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(61,26,46,0.06)] transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(61,26,46,0.12)]">
            <Image src="/images/massage.jpg" alt="Spa towels, stones and oil" width={424} height={392}
              sizes="(max-width: 640px) 100vw, 300px" className="block h-60 w-full object-cover" />
            <div className="flex flex-1 flex-col gap-2 px-6 pb-6 pt-[22px]">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-2xl leading-tight">Spa &amp; wellness</h3>
                <span className="shrink-0 text-[13px] font-semibold text-gold-text">★ [4.9]</span>
              </div>
              <p className="text-[15px] text-muted">Massage, aromatherapy and Ayurvedic-inspired therapies.</p>
              <p className="mt-auto pt-2 text-sm font-semibold text-plum">From ₹[PRICE] · [60] min</p>
              <div className="mt-1.5 flex gap-2.5">
                <Link href="/book" className="flex-1 rounded-full bg-rose-deep p-3 text-center text-sm font-semibold text-white hover:bg-plum">Book</Link>
                <Link href="/services" className="flex-1 rounded-full border border-line p-3 text-center text-sm font-semibold text-plum hover:border-plum">Details</Link>
              </div>
            </div>
          </article>

          {/* Card 4: bridal, a dark card with no photo */}
          <article className="flex flex-col gap-3 rounded-2xl bg-plum px-7 py-[30px] text-[#f6e7ea]">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Bridal &amp; wedding</p>
            <h3 className="text-[28px] leading-[1.15] text-white">Your wedding look, planned with you.</h3>
            <p className="text-[15px]">
              Silver, Gold and Platinum bridal packages, pre-bridal skincare and groom packages.
            </p>
            <p className="mt-auto text-sm font-semibold text-white">From ₹[PRICE]</p>
            <Link href="/bridal" className="self-start rounded-full bg-white px-[22px] py-3 text-sm font-bold text-plum hover:bg-blush">
              Book a bridal trial
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
