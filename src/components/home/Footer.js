// Server component. The newsletter form is only the design for now;
// it will be connected to an email service later.
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-plum text-sm text-petal">
      <div className="page-container grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-9 pb-9 pt-16">
        {/* Brand + social */}
        <div className="flex flex-col gap-3">
          <span className="font-display text-2xl font-semibold tracking-[0.16em] text-white">GLOW LUXE</span>
          <p>Hair, skin, bridal and spa care in one calm studio in Nedumangad.</p>
          <div className="flex gap-2.5 [&_a]:flex [&_a]:size-11 [&_a]:items-center [&_a]:justify-center [&_a]:rounded-full [&_a]:border [&_a]:border-white/30 [&_a]:text-white [&_a:hover]:bg-white/10">
            <a href="https://instagram.com/" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
              </svg>
            </a>
            <a href="https://facebook.com/" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7h3z" />
              </svg>
            </a>
            <a href="https://youtube.com/" aria-label="YouTube">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Quick links" className="flex flex-col gap-2 [&_a:hover]:text-white">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">Quick links</p>
          <Link href="/about">About</Link>
          <Link href="/team">Our team</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/offers">Offers &amp; gift cards</Link>
          <Link href="/blog">Blog</Link>
        </nav>

        {/* Services */}
        <nav aria-label="Services" className="flex flex-col gap-2 [&_a:hover]:text-white">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">Services</p>
          <Link href="/services">Hair</Link>
          <Link href="/services">Skin &amp; facials</Link>
          <Link href="/bridal">Bridal makeup</Link>
          <Link href="/services">Nails</Link>
          <Link href="/spa">Spa &amp; massage</Link>
          <Link href="/services">Men’s grooming</Link>
        </nav>

        {/* Contact */}
        <div className="flex flex-col gap-2 [&_a:hover]:text-white">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">Contact &amp; hours</p>
          <span>[Street], Nedumangad, Kerala</span>
          <a href="tel:+91">+91 [PHONE]</a>
          <a href="mailto:hello@glowluxe.example">hello@glowluxe.example</a>
          <span>Mon–Sat [HOURS]</span>
          <span>Sun [HOURS]</span>
        </div>

        {/* Newsletter */}
        <form className="flex flex-col gap-2">
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">Newsletter</p>
          <label htmlFor="newsletter-email">Offers and beauty tips, once a month.</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Your email"
            className="h-11 rounded-full border border-white/30 bg-transparent px-4 text-white placeholder:text-[#c9b1b8]"
          />
          <button type="button" className="h-11 cursor-pointer rounded-full bg-white font-bold text-plum hover:bg-blush">
            Subscribe
          </button>
        </form>
      </div>

      {/* Bottom strip: legal links, payments, copyright */}
      <div className="page-container flex flex-wrap items-center justify-between gap-x-7 gap-y-3.5 border-t border-white/15 pb-[30px] pt-[22px] text-[13px]">
        <div className="flex flex-wrap gap-x-[18px] gap-y-2 [&_a]:underline [&_a:hover]:text-white">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/cancellation-policy">Cancellation &amp; refund</Link>
          <Link href="/booking-policy">Booking policy</Link>
          <Link href="/cookies">Cookies</Link>
        </div>
        <div className="flex flex-wrap items-center gap-2 [&_b]:rounded [&_b]:bg-white [&_b]:px-2 [&_b]:py-0.5 [&_b]:text-xs [&_b]:text-plum">
          <span>Secure payments</span>
          <b>UPI</b>
          <b>RuPay</b>
          <b>VISA</b>
          <b>Mastercard</b>
          <b>Razorpay</b>
        </div>
        <p>© 2026 Glow Luxe Salon &amp; Spa · GST invoice on every bill</p>
      </div>
    </footer>
  );
}
