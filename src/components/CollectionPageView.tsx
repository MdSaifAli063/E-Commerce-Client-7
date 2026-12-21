"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/components/ProductCard";
import { COLLECTIONS, IMG_BASE, PRODUCTS } from "@/data/catalog";
import type { CategorySlug } from "@/types";

function CollectionContent({
  slug,
}: {
  slug: Exclude<CategorySlug, "accessories">;
}) {
  const searchParams = useSearchParams();
  const activeSub = searchParams.get("sub") ?? "";
  const col = COLLECTIONS[slug];
  const all = PRODUCTS.filter((p) => p.cat === slug);
  const filtered = activeSub ? all.filter((p) => p.sub === activeSub) : all;

  return (
    <>
      <section className="bg-cream">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center">
          <div className="py-[70px] px-[clamp(24px,5vw,80px)] text-left">
            <div className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-3.5">
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>{" "}
              &nbsp;/&nbsp; {col.title}
            </div>
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              {col.eyebrow}
            </div>
            <h1 className="font-serif text-[clamp(34px,5vw,58px)] mt-3">
              {col.title}
            </h1>
            <p className="text-ink-soft max-w-[520px] mt-3.5">{col.blurb}</p>
          </div>
          <div className="relative aspect-[4/3.4] overflow-hidden bg-beige">
            <Image
              src={`${IMG_BASE}${col.img}`}
              alt={col.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="pt-[46px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          {col.subs.length > 0 && (
            <div className="flex gap-2.5 flex-wrap mb-7">
              <Link
                href={`/${slug}`}
                className={`text-[11px] tracking-[0.16em] uppercase px-[18px] py-[9px] border rounded-[30px] transition-colors ${
                  !activeSub
                    ? "bg-ink text-cream border-ink"
                    : "bg-white border-line hover:border-gold"
                }`}
              >
                All
              </Link>
              {col.subs.map((s) => (
                <Link
                  key={s}
                  href={`/${slug}?sub=${encodeURIComponent(s)}`}
                  className={`text-[11px] tracking-[0.16em] uppercase px-[18px] py-[9px] border rounded-[30px] transition-colors ${
                    activeSub === s
                      ? "bg-ink text-cream border-ink"
                      : "bg-white border-line hover:border-gold"
                  }`}
                >
                  {s}
                </Link>
              ))}
            </div>
          )}

          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px_12px] sm:gap-[26px_22px]">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-[90px] px-5 bg-cream rounded-[10px]">
              <h3 className="font-serif text-[26px] mt-4 mb-2">
                Coming to this edit soon
              </h3>
              <p className="text-ink-soft mb-[26px]">
                Explore the full {col.title} collection in the meantime.
              </p>
              <Link
                href={`/${slug}`}
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
              >
                View All {col.title}
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export function CollectionPageView({
  slug,
}: {
  slug: Exclude<CategorySlug, "accessories">;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] grid place-items-center text-ink-soft">
          Loading collection...
        </div>
      }
    >
      <CollectionContent slug={slug} />
    </Suspense>
  );
}
