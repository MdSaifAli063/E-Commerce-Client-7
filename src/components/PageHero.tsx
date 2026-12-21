import Link from "next/link";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  blurb?: string;
}

export function PageHero({ eyebrow, title, blurb }: PageHeroProps) {
  return (
    <section className="bg-cream py-[60px] md:py-[70px] text-center">
      <div className="w-[min(1280px,92%)] mx-auto">
        <div className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-3.5">
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>{" "}
          &nbsp;/&nbsp; {title}
        </div>
        <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
          {eyebrow}
        </div>
        <h1 className="font-serif text-[clamp(34px,5vw,58px)] mt-3">{title}</h1>
        {blurb && (
          <p className="text-ink-soft max-w-[520px] mx-auto mt-3">{blurb}</p>
        )}
      </div>
    </section>
  );
}
