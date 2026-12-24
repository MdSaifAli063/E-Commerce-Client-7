import type { Metadata } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileNav } from "@/components/MobileNav";
import { QuickViewModal } from "@/components/QuickViewModal";
import { SearchVeil } from "@/components/SearchVeil";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { Toast } from "@/components/Toast";
import { StoreProvider } from "@/context/StoreContext";
import { STORE_CONFIG } from "@/data/storeConfig";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

const siteUrl = STORE_CONFIG.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SKANDA FASHIONS — All Types Of Western & Indian Collection",
    template: "%s | SKANDA FASHIONS",
  },
  description:
    "Skanda Fashions in Kengeri Satellite Town, Bengaluru — Shop Sarees, 3-Piece Kurti & Party Wear Sets, 2-Piece Co-ord Sets, Western Wear, Jeans, Short Tops, Night Wear & Leggings.",
  keywords: [
    "Skanda Fashions",
    "ladies wear Bengaluru",
    "Kengeri Satellite Town boutique",
    "sarees Bengaluru",
    "3 piece kurti set",
    "party wear 3 piece set",
    "2 piece co-ord set",
    "women western wear",
    "womens jeans",
    "short tops",
    "chudidar",
    "anarkali",
    "sharara",
    "night wear",
    "leggings and palazzo",
  ],
  authors: [{ name: "Skanda Fashions", url: siteUrl }],
  creator: "Skanda Fashions",
  publisher: "Skanda Fashions",
  category: "fashion",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/icon",
    shortcut: "/icon",
    apple: "/apple-icon",
  },
  openGraph: {
    title: "SKANDA FASHIONS — All Types Of Western & Indian Collection",
    description:
      "All Types Of Western & Indian Collection in Kengeri Satellite Town, Bengaluru. Festival Offer: Up to 30% Off.",
    url: siteUrl,
    type: "website",
    locale: "en_IN",
    siteName: "Skanda Fashions",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Skanda Fashions — All Types Of Western & Indian Ladies Collection",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SKANDA FASHIONS — All Types Of Western & Indian Collection",
    description:
      "Shop Sarees, 3-Piece Sets, Kurtis, Co-ord Sets, Jeans & Western Wear at Skanda Fashions, Bengaluru.",
    images: ["/og-image.jpg"],
  },
};

const STORE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ClothingStore",
      "@id": `${siteUrl}/#store`,
      name: STORE_CONFIG.name,
      url: siteUrl,
      logo: `${siteUrl}/assets/skanda-social-logo.png`,
      image: `${siteUrl}/og-image.jpg`,
      description:
        "All Types Of Western & Indian Ladies Collection in Kengeri Satellite Town, Bengaluru. Sarees, 3-Piece Kurti & Party Wear Sets, 2-Piece Co-ord Sets, Jeans, Short Tops, Night Wear & Leggings.",
      email: STORE_CONFIG.email,
      telephone: STORE_CONFIG.phones.map((p) => p.display),
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Net Banking",
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "#867, 1st Main Road, Kengeri Satellite Town, Behind Maruthi Medical",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560060",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 12.9177,
        longitude: 77.4833,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "19:00",
        },
      ],
      hasMap: STORE_CONFIG.googleMapsDirectionsUrl,
      sameAs: ["https://www.instagram.com/skanda255"],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: STORE_CONFIG.name,
      publisher: { "@id": `${siteUrl}/#store` },
      inLanguage: "en-IN",
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteUrl}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${playfair.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STORE_JSON_LD) }}
        />
        <StoreProvider>
          <Header />
          <MobileNav />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <SearchVeil />
          <QuickViewModal />
          <SizeGuideModal />
          <Toast />
          <FloatingWhatsApp />
        </StoreProvider>
      </body>
    </html>
  );
}
