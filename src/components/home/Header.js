"use client"; // needs useState for the mobile menu, so it runs in the browser

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the phone menu after a link is tapped
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* 1. Thin top bar: branch, hours, phone, WhatsApp, rating */}
      <div className="bg-plum text-[13px] text-[#f6e7ea]">
        <div className="page-container flex flex-wrap justify-between gap-x-6 gap-y-2 py-2.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <label className="flex items-center gap-1.5">
              Branch
              <select
                aria-label="Choose branch"
                className="rounded border border-white/35 bg-transparent px-1.5 py-0.5 text-[13px] text-white"
              >
                <option className="text-ink">Nedumangad</option>
              </select>
            </label>
            <span>Open today · [HOURS]</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="tel:+91">+91 [PHONE]</a>
            <a href="https://wa.me/">WhatsApp us</a>
            <span className="text-gold">★ [4.8] on Google</span>
          </div>
        </div>
      </div>

      {/* 2. Sticky header: logo, buttons, menu */}
      <header className="sticky top-0 z-50 border-b border-line bg-cream/95">
        <div className="page-container flex items-center justify-between gap-4 pt-4 max-lg:pb-3.5">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-display text-xl font-semibold tracking-[0.12em] text-plum lg:text-[28px] lg:tracking-[0.18em]">
              GLOW LUXE
            </span>
            <span className="mt-1 text-[11px] font-semibold tracking-[0.3em] text-rose-deep lg:tracking-[0.42em]">
              SALON &amp; SPA
            </span>
          </Link>

          <div className="flex items-center gap-2.5">
            {/* Search and account: only on big screens */}
            <button
              type="button"
              aria-label="Search"
              className="hidden size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-plum lg:flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <Link
              href="/portal"
              aria-label="My account"
              className="hidden size-11 items-center justify-center rounded-full border border-line bg-white text-plum lg:flex"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
              </svg>
            </Link>

            <Link
              href="/book"
              className="whitespace-nowrap rounded-full bg-rose-deep px-[18px] py-[11px] text-sm font-semibold text-white transition-colors hover:bg-plum lg:px-6 lg:py-3"
            >
              Book Now
            </Link>

            {/* Menu button: only on small screens */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-plum lg:hidden"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop menu: hidden on small screens */}
        <nav
          aria-label="Main"
          className="page-container hidden flex-wrap gap-x-[26px] gap-y-1.5 pb-3.5 pt-3 text-sm font-medium text-plum lg:flex [&_a:hover]:text-rose-deep"
        >
          <Link href="/" className="font-bold text-rose-deep">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/bridal">Bridal</Link>
          <Link href="/spa">Spa</Link>
          <Link href="/team">Team</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/offers">Offers</Link>
          <Link href="/gift-cards">Gift Cards</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/reviews">Reviews</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Phone menu: only shown when menuOpen is true */}
        {menuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="flex flex-col px-5 pb-4 pt-1 text-plum lg:hidden [&_a]:border-b [&_a]:border-line [&_a]:py-3"
          >
            <Link href="/" onClick={closeMenu}>Home</Link>
            <Link href="/about" onClick={closeMenu}>About</Link>
            <Link href="/services" onClick={closeMenu}>Services</Link>
            <Link href="/bridal" onClick={closeMenu}>Bridal</Link>
            <Link href="/spa" onClick={closeMenu}>Spa</Link>
            <Link href="/team" onClick={closeMenu}>Team</Link>
            <Link href="/gallery" onClick={closeMenu}>Gallery</Link>
            <Link href="/packages" onClick={closeMenu}>Packages</Link>
            <Link href="/offers" onClick={closeMenu}>Offers</Link>
            <Link href="/gift-cards" onClick={closeMenu}>Gift Cards</Link>
            <Link href="/blog" onClick={closeMenu}>Blog</Link>
            <Link href="/reviews" onClick={closeMenu}>Reviews</Link>
            <Link href="/contact" onClick={closeMenu}>Contact</Link>
          </nav>
        )}
      </header>
    </>
  );
}
