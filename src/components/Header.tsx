"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/sarees", label: "Sarees" },
  { href: "/dresses", label: "Dresses" },
  { href: "/ethnic", label: "Ethnic Wear" },
  { href: "/western", label: "Western Wear" },
  { href: "/new", label: "New Arrivals" },
];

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
      <div className="bg-ink text-cream text-center text-[10px] sm:text-[11px] tracking-[0.18em] sm:tracking-[0.28em] uppercase py-[9px] px-3 font-normal">
        Complimentary shipping on orders above{" "}
        <span className="text-gold">₹999</span> &nbsp;·&nbsp; COD available
        across India
      </div>

      <header
        className={`sticky top-0 z-[200] bg-white/92 backdrop-blur-[14px] border-b border-line transition-shadow duration-300 ${
          scrolled ? "shadow-boutique-sm" : ""
        }`}
      >
        <div className="w-[min(1280px,92%)] mx-auto flex items-center justify-between h-16 sm:h-[76px]">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Menu"
            className="lg:hidden relative w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-cream transition-colors cursor-pointer"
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
            className="font-serif text-[21px] sm:text-[26px] tracking-[0.35em] font-semibold"
          >
            AVANY<em className="text-gold not-italic">A</em>
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:block">
            <ul className="flex gap-[30px] list-none">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`text-[12px] tracking-[0.18em] uppercase font-normal relative py-1.5 text-ink after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:bg-gold after:transition-all after:duration-350 ${
                        active ? "after:w-full" : "after:w-0 hover:after:w-full"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-5">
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
              href="/account"
              aria-label="Account"
              className="relative w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-cream transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 stroke-ink fill-none"
                strokeWidth={1.5}
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
              </svg>
            </Link>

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
