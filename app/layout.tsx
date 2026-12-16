import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const fraunces = localFont({
  src: "../public/fonts/fraunces.woff2", weight: "100 900",
  variable: "--f-display", display: "swap", preload: true, fallback: ["Georgia", "serif"],
});
const inter = localFont({
  src: "../public/fonts/inter.woff2", weight: "100 900", variable: "--f-body", display: "swap", fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sakalaresortbali.com"),
  title: "The Sakala Resort Bali | Beachfront suites in Tanjung Benoa, Nusa Dua",
  description: "An independent beachfront resort where nearly every room is a suite. Four restaurants, three pools and its own stretch of sand on Bali’s sunrise side.",
  openGraph: { title: "The Sakala Resort Bali", description: "Bali’s sunrise side.", images: ["/img/bc-day.webp"], type: "website" },
};
export const viewport: Viewport = { themeColor: "#2c1340", width: "device-width", initialScale: 1, viewportFit: "cover" };

const ld = {
  "@context": "https://schema.org", "@type": "Resort", name: "The Sakala Resort Bali", url: "https://www.sakalaresortbali.com",
  telephone: "+62 361 775216", email: "info@sakalaresortbali.com",
  address: { "@type": "PostalAddress", streetAddress: "Jl. Pratama 95, Tanjung Benoa", addressLocality: "Nusa Dua", addressRegion: "Bali", postalCode: "80363", addressCountry: "ID" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
