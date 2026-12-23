import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactSection } from "@/components/ContactSection";
import { IMG_BASE } from "@/data/catalog";
import { STORE_CONFIG } from "@/data/storeConfig";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${STORE_CONFIG.name}. Call or WhatsApp us, email us, or visit our boutique.`,
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Banner matching About Us */}
      <section className="relative min-h-[52vh] sm:min-h-[62vh] lg:min-h-[70vh] flex items-center overflow-hidden bg-beige">
        <div className="absolute inset-0">
          <Image
            src={`${IMG_BASE}ethnic4.jpg`}
            alt={`${STORE_CONFIG.name} — visit our boutique or get in touch`}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_18%] animate-hero-zoom"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(248,243,234,.96) 0%, rgba(248,243,234,.88) 44%, rgba(248,243,234,.35) 75%, rgba(237,227,211,.12) 100%)",
            }}
          />
        </div>

        <div className="w-[min(1280px,92%)] mx-auto relative z-10 py-12 sm:py-16">
          <div className="max-w-[600px]">
            <div className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-3 sm:mb-4 animate-fade-up">
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>{" "}
              &nbsp;/&nbsp; Contact Us
            </div>
            <div
              className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-gold font-medium animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              {STORE_CONFIG.name}
            </div>
            <h1
              className="font-serif text-[clamp(34px,6vw,76px)] leading-[1.08] mt-2.5 sm:mt-3 mb-3 sm:mb-4 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              CONTACT US
            </h1>
            <p
              className="text-[15px] sm:text-[18px] lg:text-[19px] text-ink-soft max-w-[460px] animate-fade-up"
              style={{ animationDelay: "0.35s" }}
            >
              Questions about our collections, sizing, or store visits? We&rsquo;d
              love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <ContactSection id="contact" />
    </>
  );
}
