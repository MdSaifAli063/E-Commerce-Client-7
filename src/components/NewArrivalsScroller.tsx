"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

export function NewArrivalsScroller({ products }: { products: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-[88px] bg-cream">
      <div className="w-[min(1280px,92%)] mx-auto">
        <Reveal className="mb-12 flex justify-between items-end flex-wrap gap-4">
          <div>
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              Just Landed
            </div>
            <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
              New Arrivals
            </h2>
            <p className="text-ink-soft text-[15px] tracking-[0.02em]">
              Fresh styles. Timeless elegance.
            </p>
          </div>
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous"
              className="w-11 h-11 border border-line rounded-full grid place-items-center bg-white hover:bg-ink hover:text-cream hover:border-ink transition-colors cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next"
              className="w-11 h-11 border border-line rounded-full grid place-items-center bg-white hover:bg-ink hover:text-cream hover:border-ink transition-colors cursor-pointer"
            >
              →
            </button>
          </div>
        </Reveal>

        <div
          ref={scrollerRef}
          className="flex gap-[22px] overflow-x-auto snap-x snap-mandatory pb-3.5 no-scrollbar"
        >
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              className="flex-[0_0_min(300px,74vw)] snap-start"
            />
          ))}
        </div>

        <Reveal className="text-center mt-[26px]">
          <Link
            href="/new"
            className="text-[12px] tracking-[0.22em] uppercase font-medium border-b border-gold pb-1 text-ink hover:text-gold transition-colors"
          >
            View All New Arrivals
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
