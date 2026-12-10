// Server component: just content.
export default function WhyChooseUs() {
  return (
    <section className="bg-plum py-[84px] text-white">
      <div className="page-container">
        {/* Heading + numbers */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-gold">Why Glow Luxe</p>
            <h2 className="text-[clamp(34px,4vw,46px)] leading-[1.08] text-white">Why choose us</h2>
          </div>
          <div className="flex flex-wrap gap-10">
            <div>
              <p className="font-display text-[44px] leading-none text-gold">[X]</p>
              <p className="text-[13px] text-petal">years of experience</p>
            </div>
            <div>
              <p className="font-display text-[44px] leading-none text-gold">[X]+</p>
              <p className="text-[13px] text-petal">happy clients</p>
            </div>
            <div>
              <p className="font-display text-[44px] leading-none text-gold">[X.X]★</p>
              <p className="text-[13px] text-petal">Google rating</p>
            </div>
          </div>
        </div>

        {/* Six reasons */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[18px]">
          <div className="flex flex-col gap-1.5 rounded-2xl border border-gold/30 bg-white/5 p-6">
            <span className="font-display text-[22px] text-gold">01</span>
            <h3 className="font-body text-[17px] font-bold text-white">Specialist care</h3>
            <p className="text-sm text-petal">A dedicated expert for each service.</p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-2xl border border-gold/30 bg-white/5 p-6">
            <span className="font-display text-[22px] text-gold">02</span>
            <h3 className="font-body text-[17px] font-bold text-white">Personal consultations</h3>
            <p className="text-sm text-petal">We listen before every treatment.</p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-2xl border border-gold/30 bg-white/5 p-6">
            <span className="font-display text-[22px] text-gold">03</span>
            <h3 className="font-body text-[17px] font-bold text-white">Hygiene &amp; safety</h3>
            <p className="text-sm text-petal">Sanitised tools and fresh linen for every client.</p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-2xl border border-gold/30 bg-white/5 p-6">
            <span className="font-display text-[22px] text-gold">04</span>
            <h3 className="font-body text-[17px] font-bold text-white">Gentle, trusted products</h3>
            <p className="text-sm text-petal">Professional brands chosen for your skin and hair.</p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-2xl border border-gold/30 bg-white/5 p-6">
            <span className="font-display text-[22px] text-gold">05</span>
            <h3 className="font-body text-[17px] font-bold text-white">Transparent pricing</h3>
            <p className="text-sm text-petal">Prices and durations upfront, GST invoice on every bill.</p>
          </div>
          <div className="flex flex-col gap-1.5 rounded-2xl border border-gold/30 bg-white/5 p-6">
            <span className="font-display text-[22px] text-gold">06</span>
            <h3 className="font-body text-[17px] font-bold text-white">Easy online booking</h3>
            <p className="text-sm text-petal">Book 24×7, pay by UPI or card, or pay at the salon.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
