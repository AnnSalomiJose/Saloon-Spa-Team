"use client"; // needs to know today's day on the visitor's computer

import { useSyncExternalStore } from "react";

// The day can change, but we don't need live updates, so "subscribe" does nothing.
function subscribe() {
  return () => {};
}

export default function ContactLocation() {
  // Today's day: 0 = Sunday, 1 = Monday ... 6 = Saturday.
  // useSyncExternalStore reads a value that only the browser knows:
  //  - 2nd argument: how to read it in the browser (the visitor's real day)
  //  - 3rd argument: what to use on the server, where we don't know the visitor's day (null = none)
  const today = useSyncExternalStore(subscribe, () => new Date().getDay(), () => null);

  // Today's row is highlighted; the others are plain
  function rowClass(day) {
    return day === today
      ? "-mx-2.5 flex justify-between rounded-lg bg-blush px-2.5 py-[7px] text-sm font-bold text-plum"
      : "flex justify-between border-b border-[#f3e8e2] py-[7px] text-sm text-muted";
  }

  return (
    <section className="bg-blush py-[84px]">
      <div className="page-container flex flex-wrap gap-10">
        {/* Left: address, buttons, hours */}
        <div className="flex flex-[1_1_360px] flex-col gap-6">
          <div>
            <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.26em] text-rose-deep">Visit us</p>
            <h2 className="text-[clamp(34px,4vw,46px)] leading-[1.08]">Contact &amp; location</h2>
          </div>

          <div>
            <p className="font-bold text-plum">Glow Luxe · Nedumangad</p>
            <p className="text-muted">[Street address], Nedumangad, Thiruvananthapuram, Kerala [PIN]</p>
          </div>

          <div className="flex flex-wrap gap-2.5 text-sm font-semibold">
            <a href="tel:+91" className="rounded-full border border-plum bg-plum px-5 py-3 text-white hover:border-rose-deep hover:bg-rose-deep">Call now</a>
            <a href="https://wa.me/" className="rounded-full border border-sage bg-sage px-5 py-3 text-white hover:border-rose-deep hover:bg-rose-deep">WhatsApp</a>
            <a href="mailto:hello@glowluxe.example" className="rounded-full border border-plum px-5 py-3 text-plum hover:border-rose-deep hover:bg-rose-deep hover:text-white">Email us</a>
            <a href="https://maps.google.com/?q=Nedumangad" className="rounded-full border border-plum px-5 py-3 text-plum hover:border-rose-deep hover:bg-rose-deep hover:text-white">Get directions</a>
          </div>

          <div className="rounded-2xl bg-white px-[22px] py-[18px]">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-plum">Opening hours</p>
            <div className={rowClass(1)}><span>Monday{today === 1 && " · Today"}</span><span>[HOURS]</span></div>
            <div className={rowClass(2)}><span>Tuesday{today === 2 && " · Today"}</span><span>[HOURS]</span></div>
            <div className={rowClass(3)}><span>Wednesday{today === 3 && " · Today"}</span><span>[HOURS]</span></div>
            <div className={rowClass(4)}><span>Thursday{today === 4 && " · Today"}</span><span>[HOURS]</span></div>
            <div className={rowClass(5)}><span>Friday{today === 5 && " · Today"}</span><span>[HOURS]</span></div>
            <div className={rowClass(6)}><span>Saturday{today === 6 && " · Today"}</span><span>[HOURS]</span></div>
            <div className={rowClass(0)}><span>Sunday{today === 0 && " · Today"}</span><span>[HOURS]</span></div>
          </div>
        </div>

        {/* Right: map placeholder. Replace with a Google Maps <iframe> later. */}
        <div className="relative flex min-h-[300px] flex-[1_1_440px] items-center justify-center overflow-hidden rounded-[20px] bg-[#ead8d2] sm:min-h-[420px]">
          <svg className="absolute inset-0 size-full" viewBox="0 0 520 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g stroke="#fff" strokeWidth="10" fill="none" opacity="0.85">
              <path d="M-20 130 L540 100" /><path d="M-20 300 L540 330" />
              <path d="M150 -20 L190 440" /><path d="M360 -20 L330 440" />
            </g>
            <g stroke="#fff" strokeWidth="4" fill="none" opacity="0.6">
              <path d="M-20 215 L540 210" /><path d="M260 -20 L265 440" />
            </g>
          </svg>
          <div className="relative flex flex-col items-center gap-2.5">
            <svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor" className="text-rose-deep" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            <span className="rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-plum">Glow Luxe · Nedumangad</span>
            <span className="text-xs text-muted">[Google Maps embed]</span>
          </div>
        </div>
      </div>
    </section>
  );
}
