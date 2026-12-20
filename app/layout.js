import { Cormorant_Garamond, Great_Vibes, EB_Garamond } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE_DESCRIPTION, BUSINESS_NAME, siteJsonLd } from "@/lib/seo";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});
const body = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "nailsbynatwu — your UCSD nail tech",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "nailsbynatwu — your UCSD nail tech",
    description: SITE_DESCRIPTION,
    siteName: BUSINESS_NAME,
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/hero.jpg", alt: "Natalie, nail tech at nailsbynatwu" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "nailsbynatwu — your UCSD nail tech",
    description: SITE_DESCRIPTION,
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable}`}>
      <body className="bg-stone text-ink font-body text-[17px] antialiased">
        <JsonLd data={siteJsonLd} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}