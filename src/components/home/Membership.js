// Server component: just content.
import Link from "next/link";

export default function Membership() {
  return (
    <section className="pb-[88px]">
      <div className="page-container">
        <div className="flex flex-wrap items-center gap-10 rounded-3xl border border-line bg-white px-[22px] py-7 sm:p-12">
          {/* Left: name, price, buttons */}
          <div className="flex flex-[1_1_320px] flex-col gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-gold-text">Packages &amp; memberships</p>
            <h2 className="text-[clamp(32px,4vw,42px)] leading-[1.08]">The Glow Luxe membership</h2>
            <p className="font-display text-[32px] text-plum">
              ₹[PRICE] <span className="font-body text-[15px] text-muted">/ month · Monthly, Premium &amp; Annual plans</span>
            </p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <Link href="/packages" className="rounded-full border border-rose-deep bg-rose-deep px-[26px] py-[13px] text-[15px] font-semibold text-white hover:border-plum hover:bg-plum">Join now</Link>
              <Link href="/packages" className="rounded-full border border-plum px-[26px] py-[13px] text-[15px] font-semibold text-plum hover:bg-plum hover:text-white">Compare plans</Link>
            </div>
          </div>

          {/* Right: three benefits */}
          <div className="grid flex-[1_1_420px] grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3.5">
            <div className="flex flex-col gap-2 rounded-2xl bg-cream p-[22px]">
              <span className="font-display text-[22px] text-gold-text">01</span>
              <h3 className="font-body text-base font-bold">A facial every month</h3>
              <p className="text-sm text-muted">Included in your plan.</p>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl bg-cream p-[22px]">
              <span className="font-display text-[22px] text-gold-text">02</span>
              <h3 className="font-body text-base font-bold">10% off extras</h3>
              <p className="text-sm text-muted">On hair, spa and nail treatments.</p>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl bg-cream p-[22px]">
              <span className="font-display text-[22px] text-gold-text">03</span>
              <h3 className="font-body text-base font-bold">Loyalty points</h3>
              <p className="text-sm text-muted">Earn on every visit, redeem on services.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
