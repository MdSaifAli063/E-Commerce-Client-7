import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "Our latest drops — limited pieces, unlimited grace.",
};

export default function NewArrivalsPage() {
  const list = PRODUCTS.filter((p) => p.isNew);

  return (
    <>
      <PageHero
        eyebrow="Fresh styles. Timeless elegance."
        title="New Arrivals"
        blurb="Our latest drops — limited pieces, unlimited grace."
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
