"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";

const MOBILE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
  { href: "/sarees", label: "Sarees" },
  { href: "/dresses", label: "Dresses" },
  { href: "/kurtis", label: "Kurtis" },
  { href: "/ethnic", label: "Ethnic Wear" },
  { href: "/western", label: "Western Wear" },
  { href: "/new", label: "New Arrivals" },
  { href: "/bestsellers", label: "Best Sellers" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const { isMobileNavOpen, setMobileNavOpen } = useStore();

  return (
    <div
      className={`fixed inset-0 z-[300] ${
        isMobileNavOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isMobileNavOpen}
    >
      <div
        onClick={() => setMobileNavOpen(false)}
        className={`absolute inset-0 bg-ink/40 transition-opacity duration-350 ${
          isMobileNavOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`absolute top-0 left-0 bottom-0 w-[min(340px,86%)] bg-cream px-[30px] py-7 overflow-y-auto transition-transform duration-450 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
          isMobileNavOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center mb-[34px]">
          <span className="font-serif text-[20px] tracking-[0.35em] font-semibold">
            AVANY<em className="text-gold not-italic">A</em>
          </span>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close menu"
            className="w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-beige transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 stroke-ink fill-none"
              strokeWidth={1.5}
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-col">
          {MOBILE_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileNavOpen(false)}
              className="font-serif text-[24px] py-3 border-b border-line hover:text-gold hover:pl-2 transition-all"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="mt-[30px] text-[13px] text-ink-soft">
          FREE SHIPPING ABOVE ₹999
          <br />
          care@avanya.in · +91 98765 43210
        </div>
      </div>
    </div>
  );
}
