"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";
import {
  DEFAULT_FESTIVE_PROMO,
  getActiveFestivalPromotion,
} from "@/data/festiveOffers";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/sarees", label: "Sarees" },
  { href: "/dresses", label: "Dresses" },
  { href: "/ethnic", label: "Ethnic Wear" },
  { href: "/western", label: "Western Wear" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

function MarqueeSegment({ isDuplicate = false }: { isDuplicate?: boolean }) {
  const activeFestival = getActiveFestivalPromotion();
  const promoLabel = activeFestival
    ? `${activeFestival.name} Festive Sale`
    : DEFAULT_FESTIVE_PROMO.heading;

  return (
    <div
      className="flex shrink-0 items-center whitespace-nowrap"
      aria-hidden={isDuplicate ? "true" : undefined}
    >
      <Link
        href="/#festive-offers"
        tabIndex={isDuplicate ? -1 : undefined}
        className="text-[#F3DEC0] font-semibold hover:text-white transition-colors duration-200"
      >
        {promoLabel} · {DEFAULT_FESTIVE_PROMO.highlight}
      </Link>
      <span className="mx-3.5 sm:mx-5 text-gold" aria-hidden="true">
        ✦
      </span>
      <span className="text-cream font-medium">
        Sarees, Western Wear &amp; Party Wear 3-Piece Sets 30% OFF
      </span>
      <span className="mx-3.5 sm:mx-5 text-gold" aria-hidden="true">
        ✦
      </span>
      <span className="text-cream font-medium">
        Remaining Ladies Wear 10%–15% OFF
      </span>
      <span className="mx-3.5 sm:mx-5 text-gold" aria-hidden="true">
        ✦
      </span>
      <Link
        href="/#store-location"
        tabIndex={isDuplicate ? -1 : undefined}
        className="text-[#F3DEC0] font-medium hover:text-white transition-colors duration-200"
      >
        Visit Us: Kengeri Satellite Town, Bengaluru
      </Link>
      <span className="mx-3.5 sm:mx-5 text-gold" aria-hidden="true">
        ✦
      </span>
      <Link
        href="/contact"
        tabIndex={isDuplicate ? -1 : undefined}
        className="text-[#F3DEC0] font-semibold hover:text-white transition-colors duration-200 underline underline-offset-4 decoration-gold hover:decoration-white"
      >
        Contact Us · +91 91872 23929
      </Link>
      <span className="mx-5 sm:mx-8 text-gold" aria-hidden="true">
        ✦
      </span>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const {
    cartCount,
    wishItems,
    setCartOpen,
    setSearchOpen,
    setMobileNavOpen,
    hydrated,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const wishCount = hydrated ? wishItems.length : 0;
  const bagCount = hydrated ? cartCount : 0;

  return (
    <>
      <div
        role="region"
        aria-label="Store announcements and contact information"
        className="marquee-container w-full overflow-hidden bg-ink text-cream text-[11px] sm:text-[12px] tracking-[0.16em] sm:tracking-[0.22em] uppercase min-h-[38px] flex items-center font-medium border-b border-gold/25"
      >
        <div className="marquee-track">
          <MarqueeSegment />
          <MarqueeSegment isDuplicate />
          <MarqueeSegment isDuplicate />
          <MarqueeSegment isDuplicate />
        </div>
      </div>

      <header
        className={`sticky top-0 z-[200] bg-white/92 backdrop-blur-[14px] border-b border-line transition-shadow duration-300 ${
          scrolled ? "shadow-boutique-sm" : ""
        }`}
      >
        <div className="w-[min(1280px,92%)] mx-auto flex items-center justify-between h-[72px] sm:h-[82px]">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Menu"
            className="xl:hidden relative w-[34px] h-[34px] sm:w-[38px] sm:h-[38px] grid place-items-center rounded-full hover:bg-cream transition-colors cursor-pointer shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 stroke-ink fill-none"
              strokeWidth={1.5}
            >
              <path d="M3 6h18M3 12h18M3 18h12" />
            </svg>
          </button>

          <Link
            href="/"
            aria-label="Skanda Fashion Home"
            className="flex items-center gap-2 sm:gap-3 shrink-0"
          >
            <Image
              src="/assets/skanda-monogram.png"
              alt="Skanda Fashion monogram"
              width={64}
              height={88}
              priority
              className="h-[36px] sm:h-[52px] w-auto object-contain mix-blend-multiply"
            />
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[17px] sm:text-[24px] tracking-[0.14em] sm:tracking-[0.18em] font-semibold text-ink">
                SKANDA
              </span>
              <span className="font-sans text-[8.5px] sm:text-[10.5px] tracking-[0.3em] sm:tracking-[0.38em] font-semibold text-gold mt-0.5 sm:mt-1 pl-[1px]">
                FASHIONS
              </span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden xl:block mx-3">
            <ul className="flex items-center gap-4 2xl:gap-5 list-none">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`text-[11px] xl:text-[12px] tracking-[0.12em] xl:tracking-[0.16em] uppercase font-medium whitespace-nowrap relative py-1.5 text-ink hover:text-gold transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-350 ${
                        active ? "after:w-full text-gold" : "after:w-0 hover:after:w-full"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-0.5 sm:gap-3 xl:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="relative w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-cream transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 stroke-ink fill-none"
                strokeWidth={1.5}
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-cream transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 stroke-ink fill-none"
                strokeWidth={1.5}
              >
                <path d="M12 21s-7.5-4.7-10-9.3C.3 8.4 2.6 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.4 1.7-2.2 3.4-3.4 5.6-3.4 3.8 0 6.1 3.9 4.4 7.2C19.5 16.3 12 21 12 21z" />
              </svg>
              <span
                className={`absolute top-0 right-0 bg-gold text-white text-[10px] min-w-[17px] h-[17px] rounded-full grid place-items-center font-medium px-1 transition-transform duration-300 ${
                  wishCount > 0 ? "scale-100" : "scale-0"
                }`}
              >
                {wishCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping bag"
              className="relative w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-cream transition-colors cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 stroke-ink fill-none"
                strokeWidth={1.5}
              >
                <path d="M6 8h12l1 13H5L6 8z" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" />
              </svg>
              <span
                className={`absolute top-0 right-0 bg-gold text-white text-[10px] min-w-[17px] h-[17px] rounded-full grid place-items-center font-medium px-1 transition-transform duration-300 ${
                  bagCount > 0 ? "scale-100" : "scale-0"
                }`}
              >
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
