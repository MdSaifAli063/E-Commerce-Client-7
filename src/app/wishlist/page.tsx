"use client";

import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { byId } from "@/data/catalog";
import type { Product } from "@/types";

export default function WishlistPage() {
  const { wishItems, hydrated } = useStore();
  const list = hydrated
    ? wishItems
        .map((id) => byId(id))
        .filter((p): p is Product => Boolean(p))
    : [];

  return (
    <>
      <PageHero
        eyebrow="Saved With Love"
        title="Wishlist"
        blurb="The pieces you’re dreaming about, kept safe for later."
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          {list.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px_12px] sm:gap-[26px_22px]">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-[90px] px-5 bg-cream rounded-[10px]">
              <svg
                viewBox="0 0 24 24"
                className="w-11 h-11 stroke-gold fill-none mx-auto"
                strokeWidth={1.2}
              >
                <path d="M12 21s-7.5-4.7-10-9.3C.3 8.4 2.6 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.4 1.7-2.2 3.4-3.4 5.6-3.4 3.8 0 6.1 3.9 4.4 7.2C19.5 16.3 12 21 12 21z" />
              </svg>
              <h3 className="font-serif text-[26px] mt-4 mb-2">
                Your wishlist is waiting for something beautiful.
              </h3>
              <p className="text-ink-soft mb-[26px]">
                Tap the heart on any piece you love, and it will live here.
              </p>
              <Link
                href="/new"
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
              >
                Discover New Arrivals
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
