import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// PRD §14 fonts: Playfair Display for headings, Plus Jakarta Sans for body text.
// Their CSS variables are used by the theme in globals.css.
const display = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata = {
  title: "Glow Luxe Salon & Spa | Hair, Skin, Bridal & Spa in Nedumangad",
  description:
    "Book hair, skin, bridal and spa treatments online 24×7. Transparent prices, expert stylists, UPI or pay at salon.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
