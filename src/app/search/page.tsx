"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";

function SearchContent() {
  const searchParams = useSearchParams();
  const { setSearchOpen } = useStore();
  const q = (searchParams.get("q") ?? "").trim();

  const results = q
    ? PRODUCTS.filter((p) =>
        `${p.name} ${p.cat} ${p.sub} ${p.occasion} ${p.fabric}`
          .toLowerCase()
          .includes(q.toLowerCase())
      )
    : [];

  return (
    <>
      <PageHero eyebrow="Search Results" title={q ? `“${q}”` : "Search"} />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          {results.length > 0 ? (
            <>
              <p className="mb-[26px] text-ink-soft">
                {results.length} style{results.length > 1 ? "s" : ""} found
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px_12px] sm:gap-[26px_22px]">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-[90px] px-5 bg-cream rounded-[10px]">
              <h3 className="font-serif text-[26px] mt-4 mb-2">
                No results for &ldquo;{q || "—"}&rdquo;
              </h3>
              <p className="text-ink-soft mb-[26px]">
                Try &ldquo;saree&rdquo;, &ldquo;kurti&rdquo;,
                &ldquo;dress&rdquo;, &ldquo;co-ord&rdquo; or
                &ldquo;anarkali&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all cursor-pointer"
              >
                Search Again
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] grid place-items-center text-ink-soft">
          Searching...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
