import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { IMG_BASE } from "@/data/catalog";
import {
  COMPLETE_COLLECTIONS,
  DEFAULT_FESTIVE_PROMO,
  FESTIVE_OFFER_CARDS,
  getActiveFestivalPromotion,
} from "@/data/festiveOffers";

export function FestiveOffersSection() {
  const activeFestival = getActiveFestivalPromotion();

  const eyebrow = activeFestival
    ? `${activeFestival.name} Special Offers`
    : DEFAULT_FESTIVE_PROMO.eyebrow;
  const heading = activeFestival
    ? activeFestival.heading
    : DEFAULT_FESTIVE_PROMO.heading;
  const subtitle = activeFestival
    ? activeFestival.subtitle
    : DEFAULT_FESTIVE_PROMO.subtitle;

  return (
    <section
      id="festive-offers"
      className="py-14 sm:py-16 md:py-[88px] bg-cream border-y border-line"
    >
      <div className="w-[min(1280px,92%)] mx-auto">
        <Reveal className="text-center mb-9 sm:mb-12">
          <div className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
            {eyebrow}
          </div>
          <h2 className="font-serif text-[clamp(28px,4.2vw,48px)] mt-2.5 mb-2 tracking-[0.03em]">
            {heading}
          </h2>
          <p className="text-ink-soft text-[14px] sm:text-[15px] max-w-[540px] mx-auto mb-5">
            {subtitle}
          </p>
          <span className="inline-flex items-center px-5 py-2 rounded-full bg-ink text-gold-soft text-[11px] sm:text-[12px] tracking-[0.24em] uppercase font-medium">
            {DEFAULT_FESTIVE_PROMO.highlight}
          </span>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {FESTIVE_OFFER_CARDS.map((offer, i) => (
            <Reveal
              key={offer.id}
              delayMs={i * 75}
              className="w-full max-w-[400px] mx-auto sm:max-w-none"
            >
              <div className="group bg-white border border-line rounded-[14px] overflow-hidden h-full flex flex-col shadow-[0_5px_18px_rgba(43,39,35,0.05)] hover:border-gold hover:-translate-y-1.5 hover:shadow-boutique transition-all duration-400">
                <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                  <Image
                    src={`${IMG_BASE}${offer.img}`}
                    alt={offer.category}
                    fill
                    sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 23vw"
                    className="object-cover object-top transition-transform duration-1000 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-107"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-ink/92 text-gold-soft text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-medium px-3 py-1.5 rounded-[4px] backdrop-blur-sm">
                    {offer.discount}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-serif text-[20px] leading-snug text-ink mb-1.5">
                    {offer.category}
                  </h3>
                  <p className="text-[13px] text-ink-soft leading-[1.6] mb-5 flex-1">
                    {offer.subtitle}
                  </p>
                  <Link
                    href={offer.href}
                    className="w-full inline-flex items-center justify-center text-[11px] tracking-[0.2em] uppercase font-medium px-4 py-3 rounded-[6px] bg-ink text-cream hover:bg-gold hover:text-white transition-colors"
                  >
                    Explore Collection
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 sm:mt-14 pt-9 border-t border-line/80">
          <div className="text-center mb-6">
            <div className="text-[11px] tracking-[0.28em] uppercase text-gold font-medium">
              Complete Ladies&rsquo; Wear Collections
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {COMPLETE_COLLECTIONS.map((col) => (
              <Link
                key={col.name}
                href={col.href}
                className="group flex items-center justify-between gap-2 px-4 py-3.5 rounded-[10px] bg-white border border-line text-ink hover:bg-ink hover:text-cream hover:border-ink transition-all duration-300 shadow-[0_2px_8px_rgba(43,39,35,0.03)]"
              >
                <span className="text-[11px] sm:text-[12px] tracking-[0.12em] uppercase font-medium truncate">
                  {col.name}
                </span>
                <span
                  aria-hidden="true"
                  className="text-gold group-hover:text-gold-soft group-hover:translate-x-0.5 transition-all text-[13px] shrink-0"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
