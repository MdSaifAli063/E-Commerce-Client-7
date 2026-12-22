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

export const metadata: Metadata = {
  title: {
    default: "SKANDA FASHION — Elegance, Woven For You",
    template: "%s | SKANDA FASHION",
  },
  icons: {
    icon: "/assets/skanda-logo.png",
    apple: "/assets/skanda-logo.png",
  },
  description:
    "Skanda Fashion is a premium Indian women's fashion house. Shop sarees, dresses, kurtis, ethnic and western wear crafted with timeless elegance.",
  openGraph: {
    title: "SKANDA FASHION — Elegance, Woven For You",
    description:
      "Timeless Indian fashion, thoughtfully crafted for the modern woman. Designed in Jaipur, worn with love everywhere.",
    type: "website",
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
      className={`${playfair.variable} ${jost.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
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
