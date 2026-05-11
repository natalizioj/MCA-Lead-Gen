import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${brand.name} — Small Business Funding in 24 Hours`,
    template: `%s | ${brand.name}`
  },
  description:
    "Fast working capital for U.S. small businesses. Merchant cash advances, short-term loans, and lines of credit from $5,000 to $500,000. Apply in 5 minutes, decision in 24 hours.",
  openGraph: {
    type: "website",
    siteName: brand.name,
    url: brand.siteUrl
  },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
