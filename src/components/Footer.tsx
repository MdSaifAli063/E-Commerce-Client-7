import Image from "next/image";
import Link from "next/link";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/data/storeConfig";

export function Footer() {
  return (
    <footer className="bg-ink text-[#E5DFD6] border-t border-gold/20">
      <div className="w-[min(1280px,92%)] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.4fr] gap-9 py-14 lg:pt-[72px] lg:pb-[52px]">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              aria-label="Skanda Fashions Home"
              className="inline-flex items-center gap-3.5"
            >
              <span className="bg-cream rounded-[8px] px-2.5 py-2 inline-flex items-center justify-center shrink-0 shadow-sm">
                <Image
                  src="/assets/skanda-monogram.png"
                  alt="Skanda Fashions monogram"
                  width={56}
                  height={78}
                  className="h-[46px] w-auto object-contain mix-blend-multiply"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-serif text-[26px] tracking-[0.2em] font-semibold text-cream">
                  SKANDA
                </span>
                <span className="font-sans text-[11px] tracking-[0.38em] font-semibold text-gold mt-1.5 pl-[1px]">
                  FASHIONS
                </span>
              </span>
            </Link>
            <p className="text-[14px] leading-[1.7] mt-4 mb-[22px] max-w-[290px] text-[#CFC8BE]">
              All Types Of Western &amp; Indian Collection for Ladies. Curated
              with timeless elegance at {STORE_CONFIG.name}.
            </p>
            <div className="flex gap-3">
              <Link
                href="/contact"
                aria-label="Instagram"
                className="w-[38px] h-[38px] border border-gold/40 rounded-full grid place-items-center hover:bg-gold hover:border-gold transition-colors group"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-cream group-hover:stroke-white fill-none"
                  strokeWidth={1.5}
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="#F8F3EA" />
                </svg>
              </Link>
              <Link
                href="/contact"
                aria-label="Facebook"
                className="w-[38px] h-[38px] border border-gold/40 rounded-full grid place-items-center hover:bg-gold hover:border-gold transition-colors group"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-cream group-hover:stroke-white fill-none"
                  strokeWidth={1.5}
                >
                  <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8z" />
                </svg>
              </Link>
              <Link
                href="/contact"
                aria-label="Pinterest"
                className="w-[38px] h-[38px] border border-gold/40 rounded-full grid place-items-center hover:bg-gold hover:border-gold transition-colors group"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-cream group-hover:stroke-white fill-none"
                  strokeWidth={1.5}
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 20c1-3 1.5-5.5 2-8m0 0c.2-1.2 1-2 2-2 1.4 0 2.2 1 2.2 2.4 0 2-1.2 3.6-2.8 3.6-1 0-1.7-.6-1.9-1.4" />
                </svg>
              </Link>
              <Link
                href="/contact"
                aria-label="YouTube"
                className="w-[38px] h-[38px] border border-gold/40 rounded-full grid place-items-center hover:bg-gold hover:border-gold transition-colors group"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-cream group-hover:stroke-white fill-none"
                  strokeWidth={1.5}
                >
                  <rect x="2.5" y="6" width="19" height="12" rx="4" />
                  <path
                    d="M10.5 9.8l4.5 2.2-4.5 2.2z"
                    fill="#F8F3EA"
                    stroke="none"
                  />
                </svg>
              </Link>
            </div>
          </div>

          <div>
            <h5 className="text-[11px] tracking-[0.26em] uppercase text-gold-soft mb-5 font-semibold font-sans">
              Quick Links
            </h5>
            <div className="flex flex-col">
              {[
                { href: "/", label: "Home" },
                { href: "/shop", label: "Shop" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact Us" },
                { href: "/sarees", label: "Sarees" },
                { href: "/western", label: "Western Wear" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-[14px] py-1.5 text-[#D8D1C7] hover:text-gold-soft hover:pl-1.5 transition-all"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-[11px] tracking-[0.26em] uppercase text-gold-soft mb-5 font-semibold font-sans">
              Help
            </h5>
            <div className="flex flex-col">
              {[
                { href: "/contact", label: "Contact Page" },
                { href: "/faq", label: "FAQ" },
                { href: "/shipping", label: "Shipping" },
                { href: "/shipping#returns", label: "Returns" },
                { href: "/faq#size-guide", label: "Size Guide" },
              ].map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="text-[14px] py-1.5 text-[#D8D1C7] hover:text-gold-soft hover:pl-1.5 transition-all"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-[11px] tracking-[0.26em] uppercase text-gold-soft mb-5 font-semibold font-sans">
              Legal
            </h5>
            <div className="flex flex-col">
              <Link
                href="/privacy"
                className="text-[14px] py-1.5 text-[#D8D1C7] hover:text-gold-soft hover:pl-1.5 transition-all"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[14px] py-1.5 text-[#D8D1C7] hover:text-gold-soft hover:pl-1.5 transition-all"
              >
                Terms &amp; Conditions
              </Link>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h5 className="text-[11px] tracking-[0.26em] uppercase text-gold-soft mb-5 font-semibold font-sans">
              Visit &amp; Contact
            </h5>
            <div className="flex flex-col space-y-2.5 text-[14px] text-[#D8D1C7]">
              <span className="text-cream font-medium">
                {STORE_CONFIG.name}
              </span>
              {STORE_CONFIG.address && (
                <Link
                  href="/#store-location"
                  className="leading-[1.6] text-[#D8D1C7] hover:text-gold-soft transition-colors"
                >
                  {STORE_CONFIG.address}
                </Link>
              )}
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                className="hover:text-gold-soft transition-colors break-all"
              >
                {STORE_CONFIG.email}
              </a>
              <div className="pt-1 flex flex-col space-y-1.5">
                {STORE_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.number}
                    href={buildWhatsAppUrl(phone.whatsappUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-soft transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#4a443d] py-6 pr-16 sm:pr-20 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[13px] text-[#CFC8BE] gap-3">
          <span>© 2026 {STORE_CONFIG.name}. All Rights Reserved.</span>
          <span>
            Develop and Design by{" "}
            <a
              href="https://www.softtrickscode.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-soft hover:text-cream underline underline-offset-4 decoration-gold/70 hover:decoration-cream font-medium transition-colors"
            >
              Soft Tricks Code
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
