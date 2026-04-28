import type { Metadata } from "next";
import { Abril_Fatface, Merriweather } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";

const displayFont = Abril_Fatface({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = Merriweather({
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Craft Stack — Where Independent Drinks Find Their Audience",
    template: "%s | Craft Stack",
  },
  description:
    "The world's most visually compelling intelligence, community, and marketplace platform for the independent craft drinks industry — craft beer, spirits, wine, cider, and mead.",
  metadataBase: new URL("https://craftstack.co.uk"),
  openGraph: {
    siteName: "Craft Stack",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    site: "@craftstack",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-cream">
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar />
        {/* No padding-top on main — hero sections handle their own top spacing */}
        <main className="flex-grow">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
