
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/aurelia-home", label: "Spa & Wellness" },
  { href: "/treatments", label: "Treatments" },
  { href: "/packages", label: "Packages" },
  { href: "/therapists", label: "Therapists" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const bookingHref =
    pathname === "/aurelia-home"
      ? "#booking"
      : "/aurelia-booking";

  return (
    <header className="sticky top-0 z-50 border-b border-[#C9A86A]/50 bg-[#FFF8F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Brand Logo */}
        <Link
          href="/aurelia-home"
          className="group flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A86A] bg-[#3D1A2E] font-serif text-xl font-semibold text-[#FFF8F2] transition-colors group-hover:bg-[#B76E79]">
            A
          </span>

          <div className="flex flex-col">
            <span className="font-serif text-xl font-semibold tracking-[0.14em] text-[#3D1A2E] uppercase">
              Aurelia
            </span>

            <span className="text-[10px] font-medium tracking-[0.26em] text-[#B76E79] uppercase">
              Spa &amp; Wellness
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/aurelia-home" &&
                pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#B76E79] underline decoration-[#C9A86A] decoration-2 underline-offset-8"
                    : "text-[#231A1E] hover:text-[#B76E79]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Booking Button and Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href={bookingHref}
            className="hidden rounded-full bg-[#3D1A2E] px-5 py-2.5 text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-all duration-300 hover:bg-[#B76E79] sm:inline-flex"
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A86A]/60 bg-[#FFF8F2] text-[#3D1A2E] transition-colors hover:bg-[#3D1A2E] hover:text-[#FFF8F2] lg:hidden"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.6}
              stroke="currentColor"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 7.5h16.5M3.75 12h16.5M3.75 16.5h16.5"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#C9A86A]/40 bg-[#FFF8F2] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/aurelia-home" &&
                  pathname.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#3D1A2E]/10 text-[#B76E79]"
                      : "text-[#231A1E] hover:bg-[#B76E79]/10 hover:text-[#B76E79]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href={bookingHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-[#3D1A2E] px-5 py-3 text-center text-xs font-semibold tracking-[0.15em] text-[#FFF8F2] uppercase transition-colors hover:bg-[#B76E79]"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

//===============last==================//
