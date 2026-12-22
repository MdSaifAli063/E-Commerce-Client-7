import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { IMG_BASE } from "@/data/catalog";

const COLLECTIONS_SHOWCASE = [
  { name: "Three-Piece Sets", img: "ethnic2.jpg", href: "/ethnic" },
  { name: "Kurtis", img: "kurti1.jpg", href: "/kurtis" },
  { name: "Party Wear", img: "dress4.jpg", href: "/dresses" },
  { name: "Casual & Everyday Wear", img: "dress1.jpg", href: "/shop" },
  { name: "Two-Piece / Co-ord Sets", img: "coord1.jpg", href: "/western" },
  { name: "Women's Jeans", img: "coord3.jpg", href: "/western?sub=Jeans" },
  { name: "Jeans Kurti", img: "ethnic3.jpg", href: "/kurtis" },
  { name: "Jeans Western Wear", img: "coord4.jpg", href: "/western?sub=Jeans" },
  { name: "Nightwear", img: "coord6.jpg", href: "/dresses" },
  { name: "Sarees", img: "saree4.jpg", href: "/sarees" },
  {
    name: "Western Party Wear",
    img: "coord2.jpg",
    href: "/dresses?sub=Party%20Dresses",
  },
];

const PHILOSOPHY_PILLARS = [
  {
    title: "Style For Every Occasion",
    desc: "From effortless daily wear to festive drapes and evening statements, curated silhouettes for every chapter of your calendar.",
    icon: (
      <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
    ),
  },
  {
    title: "Traditional & Contemporary Collections",
    desc: "A thoughtful balance of classic Indian artistry and modern cuts — celebrating heritage while staying effortlessly current.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v18M3 12h18" />
      </>
    ),
  },
  {
    title: "Customer Satisfaction",
    desc: "Personal attention, honest sizing guidance, and a boutique experience designed to make every woman feel valued.",
    icon: (
      <path d="M12 21s-7.5-4.7-10-9.3C.3 8.4 2.6 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.4 1.7-2.2 3.4-3.4 5.6-3.4 3.8 0 6.1 3.9 4.4 7.2C19.5 16.3 12 21 12 21z" />
    ),
  },
  {
    title: "Fashion & Affordability",
    desc: "Timeless boutique style and dependable quality made accessible, so looking your best never feels out of reach.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.5 2.5L16 9.5" />
      </>
    ),
  },
];

export function AboutContent() {
  return (
    <>
      {/* Section 1 – Hero */}
      <section className="relative min-h-[52vh] sm:min-h-[62vh] lg:min-h-[70vh] flex items-center overflow-hidden bg-beige">
        <div className="absolute inset-0">
          <Image
            src={`${IMG_BASE}hero.jpg`}
            alt="Skanda Fashions — celebrating elegance and every woman"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_20%] animate-hero-zoom"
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
              &nbsp;/&nbsp; About Us
            </div>
            <div
              className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-gold font-medium animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              Skanda Fashions
            </div>
            <h1
              className="font-serif text-[clamp(34px,6vw,76px)] leading-[1.08] mt-2.5 sm:mt-3 mb-3 sm:mb-4 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              OUR STORY
            </h1>
            <p
              className="text-[15px] sm:text-[18px] lg:text-[19px] text-ink-soft max-w-[460px] animate-fade-up"
              style={{ animationDelay: "0.35s" }}
            >
              Celebrating Elegance, Style and Every Woman.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2 – About Skanda Fashions */}
      <section id="story" className="py-12 sm:py-16 md:py-[88px] bg-ivory-bg">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            <Reveal>
              <div className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
                Who We Are
              </div>
              <h2 className="font-serif text-[clamp(26px,3.6vw,44px)] mt-3 mb-4 sm:mb-5">
                About Skanda Fashions
              </h2>
              <p className="text-ink-soft text-[15px] sm:text-[16px] leading-[1.8] max-w-[520px]">
                At Skanda Fashions, we believe that every outfit tells a story.
                Our collection brings together traditional elegance and modern
                fashion, offering styles for everyday moments, celebrations and
                special occasions. From beautiful sarees and kurtis to western
                wear and party collections, we aim to help every customer find
                something that reflects her personality.
              </p>
            </Reveal>

            <Reveal className="group relative rounded-[12px] overflow-hidden aspect-[4/5] w-full max-w-[440px] mx-auto md:max-w-none max-h-[560px] bg-beige shadow-boutique-sm">
              <Image
                src={`${IMG_BASE}boutique-storefront.jpg`}
                alt="Skanda Fashions boutique storefront"
                fill
                sizes="(max-width: 767px) 92vw, (max-width: 1280px) 45vw, 560px"
                className="object-cover object-center transition-transform duration-1200 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105"
              />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
            <Reveal className="group relative rounded-[12px] overflow-hidden aspect-[4/5] w-full max-w-[440px] mx-auto sm:max-w-none max-h-[540px] bg-beige shadow-boutique-sm">
              <Image
                src={`${IMG_BASE}boutique-interior-1.jpg`}
                alt="Inside the boutique — curated shelves and displays"
                fill
                sizes="(max-width: 639px) 92vw, (max-width: 1280px) 45vw, 600px"
                className="object-cover object-center transition-transform duration-1200 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105"
              />
            </Reveal>
            <Reveal
              delayMs={90}
              className="group relative rounded-[12px] overflow-hidden aspect-[4/5] w-full max-w-[440px] mx-auto sm:max-w-none max-h-[540px] bg-beige shadow-boutique-sm"
            >
              <Image
                src={`${IMG_BASE}boutique-interior-2.jpg`}
                alt="Boutique interior view with ethnic and western collections"
                fill
                sizes="(max-width: 639px) 92vw, (max-width: 1280px) 45vw, 600px"
                className="object-cover object-center transition-transform duration-1200 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3 – Our Collections */}
      <section className="py-16 md:py-[88px] bg-cream">
        <div className="w-[min(1280px,92%)] mx-auto">
          <Reveal className="text-center mb-10 sm:mb-14">
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              Curated Wardrobe
            </div>
            <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
              Our Collections
            </h2>
            <p className="text-ink-soft text-[15px] max-w-[540px] mx-auto">
              Traditional grace and contemporary essentials — thoughtfully
              curated for women and young stars alike.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {COLLECTIONS_SHOWCASE.map((item, i) => (
              <Reveal key={item.name} delayMs={(i % 3) * 80}>
                <Link
                  href={item.href}
                  className="group relative rounded-[14px] overflow-hidden aspect-[3/4] bg-beige block shadow-[0_5px_18px_rgba(43,39,35,0.06)] hover:-translate-y-1.5 hover:shadow-boutique transition-all duration-450"
                >
                  <Image
                    src={`${IMG_BASE}${item.img}`}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-1100 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-107"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 pt-12 sm:pt-16 px-3.5 sm:px-5 pb-3.5 sm:pb-5 text-white"
                    style={{
                      background:
                        "linear-gradient(transparent, rgba(43,39,35,0.6))",
                    }}
                  >
                    <h3 className="font-serif text-[16px] sm:text-[21px] leading-snug">
                      {item.name}
                    </h3>
                    <span className="text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.24em] uppercase opacity-90 inline-flex items-center gap-1.5 sm:gap-2 mt-1">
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

      {/* Section 4 – Our Philosophy */}
      <section className="py-16 md:py-[88px] bg-ivory-bg">
        <div className="w-[min(1280px,92%)] mx-auto">
          <Reveal className="text-center mb-10 sm:mb-14">
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              What Guides Us
            </div>
            <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
              Our Philosophy
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PHILOSOPHY_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delayMs={i * 80}>
                <div className="border border-line rounded-[12px] px-6 py-7 bg-white hover:border-gold hover:-translate-y-1 transition-all duration-350 h-full">
                  <div className="w-[44px] h-[44px] rounded-full bg-cream grid place-items-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-5 h-5 stroke-gold fill-none"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    >
                      {pillar.icon}
                    </svg>
                  </div>
                  <h3 className="font-serif text-[19px] mt-4 mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] text-ink-soft leading-[1.7]">
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 – Call to Action */}
      <section className="py-16 md:py-[92px] bg-cream border-t border-line">
        <div className="w-[min(1280px,92%)] mx-auto text-center">
          <Reveal>
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              Visit Skanda Fashions
            </div>
            <h2 className="font-serif text-[clamp(30px,4.2vw,50px)] mt-3 mb-4 tracking-[0.03em]">
              WE&rsquo;D LOVE TO WELCOME YOU
            </h2>
            <p className="text-ink-soft max-w-[500px] mx-auto mb-8">
              Discover pieces curated to celebrate your individuality — online
              or in our boutique.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] hover:-translate-y-0.5 transition-all"
              >
                EXPLORE COLLECTION
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all"
              >
                CONTACT US
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
