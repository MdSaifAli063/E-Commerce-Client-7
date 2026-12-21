import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { IMG_BASE } from "@/data/catalog";

export const metadata: Metadata = {
  title: "About Us",
  description: "Born in Jaipur, worn with love everywhere.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="About Avanya"
        blurb="Born in Jaipur, worn with love everywhere."
      />

      <section id="story" className="pt-14 pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(30px,5vw,80px)] items-center">
            <Reveal>
              <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
                The Philosophy
              </div>
              <h2 className="font-serif text-[clamp(28px,3.6vw,44px)] mt-3.5 mb-[18px]">
                More Than What
                <br />
                You Wear
              </h2>
              <p className="text-ink-soft mb-4 max-w-[480px]">
                We believe fashion is more than what you wear. It is how you
                express yourself — in boardrooms, at weddings, on quiet Sunday
                mornings.
              </p>
              <p className="text-ink-soft mb-4 max-w-[480px]">
                Avanya was founded in 2021 with a single loom and a stubborn
                belief: that modern Indian women deserve clothing that honours
                heritage craft without asking them to choose between elegance,
                comfort and conscience.
              </p>
              <p className="text-ink-soft mb-4 max-w-[480px]">
                Today we work with 200+ artisan families across Rajasthan,
                Varanasi and Lucknow — paying fair wages, using low-impact
                dyes, and creating pieces designed to be worn for decades, not
                seasons.
              </p>
            </Reveal>

            <Reveal className="group relative rounded-[10px] overflow-hidden aspect-[4/5] bg-beige">
              <Image
                src={`${IMG_BASE}atelier.jpg`}
                alt="Inside the Avanya atelier"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1200 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105"
              />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-11">
            {[
              {
                title: "Quality First",
                desc: "Every piece passes a 22-point quality inspection before it leaves our studio.",
                icon: (
                  <path d="M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z" />
                ),
              },
              {
                title: "Timeless Design",
                desc: "We design for the woman you are becoming, not the trend of the week.",
                icon: (
                  <path d="M12 21s-7.5-4.7-10-9.3C.3 8.4 2.6 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.4 1.7-2.2 3.4-3.4 5.6-3.4 3.8 0 6.1 3.9 4.4 7.2C19.5 16.3 12 21 12 21z" />
                ),
              },
              {
                title: "Comfort Always",
                desc: "Breathable fabrics, forgiving silhouettes, honest sizing — beauty should never pinch.",
                icon: (
                  <path d="M12 3c-4 4-6 6.5-6 10a6 6 0 0 0 12 0c0-3.5-2-6-6-10z" />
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

      <section className="py-16 md:py-[88px] bg-cream">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(30px,5vw,80px)] items-center">
            <Reveal className="group relative rounded-[10px] overflow-hidden aspect-[4/5] bg-beige">
              <Image
                src={`${IMG_BASE}ethnic2.jpg`}
                alt="Hand-embroidered Anarkali"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1200 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-105"
              />
            </Reveal>

            <Reveal>
              <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
                Modern Indian Fashion
              </div>
              <h2 className="font-serif text-[clamp(28px,3.6vw,44px)] mt-3.5 mb-[18px]">
                Heritage, Rewoven
              </h2>
              <p className="text-ink-soft mb-6 max-w-[480px]">
                Chikankari from Lucknow. Zardozi from Jaipur. Jamawar from
                Kashmir. We bring India&rsquo;s finest crafts into silhouettes
                that belong to today — so tradition travels with you,
                effortlessly.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
              >
                Shop The Collection
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
