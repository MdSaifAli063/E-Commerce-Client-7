import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { IMG_BASE } from "@/data/catalog";

const GALLERY_ITEMS = [
  {
    src: `${IMG_BASE}boutique-storefront.jpg`,
    alt: "Skanda Fashions boutique storefront",
    label: "Our Boutique",
  },
  {
    src: `${IMG_BASE}boutique-interior-1.jpg`,
    alt: "Curated shelves and displays inside the shop",
    label: "Curated Shelves",
  },
  {
    src: `${IMG_BASE}boutique-interior-2.jpg`,
    alt: "Inside view showcasing ethnic and western collections",
    label: "In-Store Collection",
  },
];

export function ShopGallerySection() {
  return (
    <section className="py-14 sm:py-16 md:py-[88px] bg-cream border-t border-line">
      <div className="w-[min(1280px,92%)] mx-auto">
        <Reveal className="text-center mb-8 sm:mb-12">
          <div className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
            Step Inside
          </div>
          <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
            Shop Gallery
          </h2>
          <p className="text-ink-soft text-[14px] sm:text-[15px] max-w-[500px] mx-auto">
            A glimpse inside our boutique — traditional grace and modern styles
            thoughtfully arranged for you.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal
              key={item.src}
              delayMs={i * 80}
              className="w-full max-w-[440px] mx-auto sm:max-w-none"
            >
              <Link
                href="/about"
                className="group relative block rounded-[12px] overflow-hidden aspect-[4/5] max-h-[520px] bg-beige shadow-[0_5px_18px_rgba(43,39,35,0.06)] hover:-translate-y-1 hover:shadow-boutique transition-all duration-450"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 31vw"
                  className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105"
                />
                <div
                  className="absolute inset-x-0 bottom-0 pt-14 px-5 pb-4 text-white opacity-95 group-hover:opacity-100 transition-opacity"
                  style={{
                    background:
                      "linear-gradient(transparent, rgba(43,39,35,0.62))",
                  }}
                >
                  <span className="font-serif text-[18px] sm:text-[20px]">
                    {item.label}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-9 sm:mt-11">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-medium px-[30px] sm:px-[34px] py-3.5 sm:py-4 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all"
          >
            Visit Our Store
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
