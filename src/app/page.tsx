import Image from "next/image";
import Link from "next/link";
import { FestiveOffersSection } from "@/components/FestiveOffersSection";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";
import { ShopGallerySection } from "@/components/ShopGallerySection";
import { ShopLocationSection } from "@/components/ShopLocationSection";
import { CATS, IMG_BASE, PRODUCTS } from "@/data/catalog";

const IG_IMAGES = ["hero", "ethnic4", "dress4", "coord1", "saree4", "ethnic2"];

export default function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.isBest).slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[82vh] sm:min-h-[92vh] pt-44 pb-8 sm:py-24 flex items-end sm:items-center overflow-hidden bg-beige">
        <div className="absolute inset-0">
          <Image
            src={`${IMG_BASE}hero.jpg`}
            alt="Skanda Fashions — elegant Indian fashion"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[65%_15%] sm:object-[70%_20%] animate-hero-zoom"
          />
          <div
            className="absolute inset-0 sm:hidden"
            style={{
              background:
                "linear-gradient(to top, rgba(248,243,234,.78) 0%, rgba(248,243,234,.55) 50%, rgba(248,243,234,.22) 100%)",
            }}
          />
          <div
            className="hidden sm:block absolute inset-0"
            style={{
              background:
                "linear-gradient(100deg, rgba(248,243,234,.96) 0%, rgba(248,243,234,.85) 34%, rgba(248,243,234,.25) 62%, rgba(237,227,211,.05) 100%)",
            }}
          />
        </div>

        <div className="w-[min(1280px,92%)] mx-auto relative z-10">
          <div className="max-w-[340px] sm:max-w-[520px] mx-auto sm:mx-0 text-center sm:text-left">
            <div className="text-[10.5px] sm:text-[11px] tracking-[0.26em] sm:tracking-[0.32em] uppercase text-[#8C6D38] sm:text-[#9A7A44] font-semibold animate-fade-up">
              Festival Offer · Up to 30% Off
            </div>
            <h1
              className="font-serif text-[clamp(36px,5.2vw,70px)] leading-[1.08] mt-3 sm:mt-[18px] mb-4 sm:mb-[22px] text-ink animate-fade-up"
              style={{ animationDelay: "0.15s" }}
            >
              Western &amp; Indian
              <br />
              <em className="italic text-[#8C6D38] sm:text-[#9A7A44]">
                Collection
              </em>
            </h1>
            <p
              className="text-[14px] sm:text-[17px] text-ink sm:text-ink-soft font-normal sm:font-light max-w-[440px] mx-auto sm:mx-0 mb-7 sm:mb-9 animate-fade-up"
              style={{ animationDelay: "0.35s" }}
            >
              30% Off on Sarees, Western Wear &amp; Party Wear 3-Piece Sets,
              plus 10%–15% Off on Kurtis, 2-Piece Co-ord Sets, Jeans, Night Wear
              &amp; more.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-up"
              style={{ animationDelay: "0.55s" }}
            >
              <Link
                href="/shop"
                className="w-full sm:w-auto min-h-[46px] sm:min-h-[48px] inline-flex items-center justify-center text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-medium px-6 sm:px-[34px] py-3.5 sm:py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] hover:-translate-y-0.5 transition-all"
              >
                Shop Collection
              </Link>
              <Link
                href="/new"
                className="w-full sm:w-auto min-h-[46px] sm:min-h-[48px] inline-flex items-center justify-center text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-medium px-6 sm:px-[34px] py-3.5 sm:py-4 rounded-[6px] border border-ink text-ink bg-cream/75 sm:bg-transparent hover:bg-ink hover:text-cream transition-all"
              >
                Explore New Arrivals
              </Link>
            </div>
          </div>
        </div>

        <div className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-[10px] tracking-[0.4em] uppercase text-ink-soft flex-col items-center gap-2.5">
          <span>Scroll</span>
          <span className="w-px h-11 bg-gradient-to-b from-gold to-transparent animate-hint" />
        </div>
      </section>

      {/* Shop By Category */}
      <section className="py-16 md:py-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <Reveal className="text-center mb-8 sm:mb-12">
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              Curated For You
            </div>
            <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
              Shop By Category
            </h2>
            <p className="text-ink-soft text-[15px] tracking-[0.02em]">
              Eleven curated collections, tailored for every woman and occasion.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-[22px]">
            {CATS.map((c, i) => (
              <Reveal key={c.name} delayMs={(i % 4) * 80}>
                <Link
                  href={c.href}
                  className="group relative rounded-[14px] overflow-hidden aspect-[3/4] bg-beige block shadow-[0_5px_18px_rgba(43,39,35,0.06)] hover:-translate-y-1.5 hover:shadow-boutique transition-all duration-450"
                >
                  <Image
                    src={`${IMG_BASE}${c.img}`}
                    alt={c.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1080px) 33vw, 25vw"
                    className="object-cover transition-transform duration-1100 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-107"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 pt-[60px] px-[22px] pb-[22px] text-white"
                    style={{
                      background:
                        "linear-gradient(transparent, rgba(43,39,35,0.55))",
                    }}
                  >
                    <h3 className="font-serif text-[22px]">{c.name}</h3>
                    <span className="text-[11px] tracking-[0.26em] uppercase opacity-85 inline-flex items-center gap-2 mt-1">
                      Explore{" "}
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Festive Special Offers */}
      <FestiveOffersSection />

      {/* Promo Banner */}
      <section className="py-16 md:py-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <Reveal>
            <div
              className="rounded-[18px] overflow-hidden grid grid-cols-1 md:grid-cols-[1.1fr_1fr] min-h-[420px] shadow-[0_10px_30px_rgba(43,39,35,0.06)]"
              style={{
                background: "linear-gradient(120deg, #F8F3EA, #f1e7d8)",
              }}
            >
              <div className="p-[clamp(36px,6vw,80px)] flex flex-col justify-center items-start">
                <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
                  The Skanda Fashion Philosophy
                </div>
                <h2 className="font-serif text-[clamp(28px,3.6vw,46px)] mt-3.5 mb-4">
                  Timeless Styles,
                  <br />
                  Made For Every Occasion
                </h2>
                <p className="text-ink-soft max-w-[420px] mb-[30px]">
                  Discover our curated collection of modern Indian fashion —
                  where heritage craft meets contemporary silhouette.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
                >
                  Shop Now
                </Link>
              </div>
              <div className="relative min-h-[320px]">
                <Image
                  src={`${IMG_BASE}ethnic4.jpg`}
                  alt="Champagne Anarkali"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Most Loved */}
      <section className="pt-5 pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <Reveal className="text-center mb-8 sm:mb-12">
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              Customer Favourites
            </div>
            <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
              Most Loved
            </h2>
            <p className="text-ink-soft text-[15px] tracking-[0.02em]">
              Styles our customers can&rsquo;t stop wearing.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px_12px] sm:gap-[26px_22px]">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <Reveal className="text-center mt-9">
            <Link
              href="/bestsellers"
              className="text-[12px] tracking-[0.22em] uppercase font-medium border-b border-gold pb-1 text-ink hover:text-gold transition-colors"
            >
              Shop Best Sellers
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Editorial Craft Split */}
      <section className="py-16 md:py-[88px] bg-cream">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(30px,5vw,80px)] items-center">
            <Reveal className="group relative rounded-[10px] overflow-hidden aspect-[4/5] bg-beige">
              <Image
                src={`${IMG_BASE}atelier.jpg`}
                alt="The Skanda Fashion atelier"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1200 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105"
              />
            </Reveal>

            <Reveal>
              <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
                Our Craft
              </div>
              <h2 className="font-serif text-[clamp(28px,3.6vw,44px)] mt-3.5 mb-[18px]">
                Fashion That Feels
                <br />
                Like Home
              </h2>
              <p className="text-ink-soft mb-4 max-w-[480px]">
                We believe fashion is more than what you wear — it is how you
                express yourself. Every Skanda Fashion piece begins on the looms of
                artisan clusters across India and ends in your most cherished
                moments.
              </p>
              <div className="flex gap-3.5 flex-wrap mt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all"
                >
                  Our Story
                </Link>
                <Link
                  href="/ethnic"
                  className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
                >
                  Explore Ethnic Wear
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-11">
            {[
              {
                title: "Handcrafted Quality",
                desc: "Small-batch production with rigorous quality checks at every seam.",
                icon: (
                  <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
                ),
              },
              {
                title: "Timeless Design",
                desc: "Silhouettes designed to outlast trends and seasons alike.",
                icon: (
                  <path d="M12 21s-7.5-4.7-10-9.3C.3 8.4 2.6 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.4 1.7-2.2 3.4-3.4 5.6-3.4 3.8 0 6.1 3.9 4.4 7.2C19.5 16.3 12 21 12 21z" />
                ),
              },
              {
                title: "Honest Pricing",
                desc: "Artisan-made, directly to you — no middlemen, no inflated markups.",
                icon: (
                  <>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8 12.5l2.5 2.5L16 9.5" />
                  </>
                ),
              },
            ].map((v, i) => (
              <Reveal key={v.title} delayMs={i * 90}>
                <div className="border border-line rounded-[10px] px-[22px] py-[26px] bg-white hover:border-gold hover:-translate-y-1 transition-all duration-350 h-full">
                  <div className="w-[42px] h-[42px] rounded-full bg-cream grid place-items-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 stroke-gold fill-none"
                      strokeWidth={1.5}
                    >
                      {v.icon}
                    </svg>
                  </div>
                  <h4 className="font-serif text-[18px] mt-3 mb-1.5">
                    {v.title}
                  </h4>
                  <p className="text-[14px] text-ink-soft">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Feed */}
      <section className="py-16 md:py-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <Reveal className="text-center mb-8 sm:mb-12">
            <a
              href="https://www.instagram.com/skanda255"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium hover:underline underline-offset-4"
            >
              @skanda255
            </a>
            <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
              Follow Our Style
            </h2>
            <p className="text-ink-soft text-[15px] tracking-[0.02em]">
              Real women, real moments, real Skanda Fashions.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {IG_IMAGES.map((g, i) => (
              <Reveal key={g} delayMs={i * 60}>
                <a
                  href="https://www.instagram.com/skanda255"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-[8px] overflow-hidden aspect-square bg-beige block"
                >
                  <Image
                    src={`${IMG_BASE}${g}.jpg`}
                    alt="Skanda Fashion on Instagram"
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1080px) 33vw, 16vw"
                    className="object-cover transition-transform duration-900 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/28 transition-colors duration-400" />
                  <span className="absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-[26px] h-[26px] stroke-white fill-none"
                      strokeWidth={1.6}
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                    </svg>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shop Gallery */}
      <ShopGallerySection />

      {/* Store Location */}
      <ShopLocationSection />
    </>
  );
}
