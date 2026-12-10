// Server component: just content.
import Image from "next/image";
import Link from "next/link";

export default function Experts() {
  return (
    <section className="py-[88px]">
      <div className="page-container">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">Our team</p>
            <h2 className="text-[clamp(34px,4vw,46px)] leading-[1.08]">Featured experts</h2>
          </div>
          <Link href="/team" className="text-[15px] font-semibold text-rose-deep hover:text-plum">Meet the whole team →</Link>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-7">
          {/* Expert 1 */}
          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(61,26,46,0.06)]">
            <Image src="/images/maya.jpg" alt="Maya, skin specialist" width={720} height={580}
              sizes="(max-width: 640px) 100vw, 400px" className="block h-80 w-full object-cover object-[center_30%]" />
            <div className="flex flex-col gap-1.5 px-6 pb-6 pt-[22px]">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[26px]">Maya</h3>
                <span className="text-[13px] font-semibold text-gold-text">★ [4.9]</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-deep">Skin specialist · [X] yrs</p>
              <p className="text-[15px] text-muted">Facials, peels and skin consultations.</p>
              <Link href="/book" className="mt-2.5 rounded-full border border-rose-deep p-[11px] text-center text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white">Book with Maya</Link>
            </div>
          </article>

          {/* Expert 2 */}
          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(61,26,46,0.06)]">
            <Image src="/images/amelia.jpg" alt="Amelia, hair stylist" width={720} height={580}
              sizes="(max-width: 640px) 100vw, 400px" className="block h-80 w-full object-cover object-[center_30%]" />
            <div className="flex flex-col gap-1.5 px-6 pb-6 pt-[22px]">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[26px]">Amelia</h3>
                <span className="text-[13px] font-semibold text-gold-text">★ [4.9]</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-deep">Hair stylist · [X] yrs</p>
              <p className="text-[15px] text-muted">Colour, waves and hair spa rituals.</p>
              <Link href="/book" className="mt-2.5 rounded-full border border-rose-deep p-[11px] text-center text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white">Book with Amelia</Link>
            </div>
          </article>

          {/* Expert 3 */}
          <article className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_20px_rgba(61,26,46,0.06)]">
            <Image src="/images/sofia.jpg" alt="Sofia, spa therapist" width={720} height={560}
              sizes="(max-width: 640px) 100vw, 400px" className="block h-80 w-full object-cover object-[center_30%]" />
            <div className="flex flex-col gap-1.5 px-6 pb-6 pt-[22px]">
              <div className="flex items-baseline justify-between">
                <h3 className="text-[26px]">Sofia</h3>
                <span className="text-[13px] font-semibold text-gold-text">★ [4.9]</span>
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-rose-deep">Spa therapist · [X] yrs</p>
              <p className="text-[15px] text-muted">Massage, aromatherapy and spa rituals.</p>
              <Link href="/book" className="mt-2.5 rounded-full border border-rose-deep p-[11px] text-center text-sm font-semibold text-rose-deep transition-colors hover:bg-rose-deep hover:text-white">Book with Sofia</Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
