import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Most Loved",
  description: "Rated, reviewed and reordered — the pieces India adores.",
};

export default function BestSellersPage() {
  const list = PRODUCTS.filter((p) => p.isBest);

  return (
    <>
      <PageHero
        eyebrow="Styles our customers can’t stop wearing."
        title="Most Loved"
        blurb="Rated, reviewed and reordered — the pieces India adores."
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px_12px] sm:gap-[26px_22px]">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
