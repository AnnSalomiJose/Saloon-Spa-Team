// The sticky bar at the bottom of the screen on phones (PRD §6.1).
// "lg:hidden" hides it on big screens, where the header's Book Now button is enough.
import Link from "next/link";

export default function MobileBookBar() {
  return (
    <div className="sticky bottom-0 z-60 flex gap-2 border-t border-line bg-white px-3 py-2.5 shadow-[0_-6px_18px_rgba(61,26,46,0.08)] lg:hidden">
      <Link href="/book" className="flex-[2] rounded-full bg-rose-deep p-[13px] text-center text-[15px] font-bold text-white">
        Book Now
      </Link>
      <a href="tel:+91" className="flex-1 rounded-full border border-plum p-[13px] text-center text-[15px] font-semibold text-plum">
        Call
      </a>
      <a href="https://wa.me/" className="flex-1 rounded-full bg-sage p-[13px] text-center text-[15px] font-semibold text-white">
        WhatsApp
      </a>
    </div>
  );
}
