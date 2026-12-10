"use client"; // needs useState for the "Copy code" button

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function SpecialOffers() {
  const [copied, setCopied] = useState(false);

  // Copies the coupon code to the clipboard, then changes the button text
  function copyCode() {
    navigator.clipboard.writeText("FIRSTGLOW15");
    setCopied(true);
  }

  return (
    <section className="pb-[88px] pt-6">
      <div className="page-container flex flex-wrap gap-5">
        {/* Big offer banner */}
        <div className="flex flex-[2_1_560px] flex-wrap overflow-hidden rounded-[20px] bg-blush">
          <Image
            src="/images/flower.jpg"
            alt=""
            width={600}
            height={272}
            sizes="(max-width: 860px) 100vw, 300px"
            className="min-h-[220px] w-full flex-[1_1_220px] object-cover sm:max-w-[300px]"
          />
          <div className="flex flex-[2_1_300px] flex-col gap-3 px-[22px] py-6 sm:px-[34px] sm:py-8">
            <span className="self-start rounded-full bg-rose-deep px-3 py-[5px] text-xs font-bold uppercase tracking-widest text-white">
              First-visit offer
            </span>
            <h2 className="text-[clamp(32px,4vw,44px)] leading-[1.05]">15% off your first facial</h2>

            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-[10px] border-2 border-dashed border-rose-deep bg-white px-4 py-[9px] font-bold tracking-[0.14em] text-plum">
                FIRSTGLOW15
              </span>
              <button
                type="button"
                onClick={copyCode}
                className="h-11 cursor-pointer rounded-[10px] bg-plum px-[18px] text-sm font-semibold text-white hover:bg-rose-deep"
              >
                {copied ? "Copied ✓" : "Copy code"}
              </button>
            </div>

            <p className="text-sm text-muted">
              Ends in <strong className="text-plum">[DD]d [HH]h</strong> · Apply the code when you book ·{" "}
              <Link href="/offers" className="text-rose-deep underline">T&amp;Cs</Link>
            </p>
          </div>
        </div>

        {/* Two smaller offers */}
        <div className="flex flex-[1_1_280px] flex-col gap-5">
          <div className="flex flex-1 flex-col gap-2 rounded-[20px] border border-line bg-white px-7 py-[26px]">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-gold-text">Members</span>
            <h3 className="text-2xl leading-[1.15]">10% off every extra treatment</h3>
            <Link href="/packages" className="mt-auto text-sm font-semibold text-rose-deep hover:text-plum">See membership →</Link>
          </div>
          <div className="flex flex-1 flex-col gap-2 rounded-[20px] border border-line bg-white px-7 py-[26px]">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-gold-text">Gift cards</span>
            <h3 className="text-2xl leading-[1.15]">Give a glow, any amount</h3>
            <Link href="/gift-cards" className="mt-auto text-sm font-semibold text-rose-deep hover:text-plum">Buy or check balance →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
