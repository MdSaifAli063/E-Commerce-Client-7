"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalog";
import type { CategorySlug, PriceRangeKey, SortOption } from "@/types";

const CAT_OPTIONS: [CategorySlug, string][] = [
  ["sarees", "Sarees"],
  ["dresses", "Dresses"],
  ["kurtis", "Kurtis"],
  ["ethnic", "Ethnic Wear"],
  ["western", "Western Wear"],
  ["accessories", "Accessories"],
];

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

const COLOR_OPTIONS: [string, string][] = [
  ["Ivory", "#F3ECDC"],
  ["Cream", "#F1E6CE"],
  ["Beige", "#D9C7A7"],
  ["White", "#FFFFFF"],
  ["Gold", "#C6A15B"],
  ["Rose", "#D8B4A0"],
];

const PRICE_OPTIONS: [PriceRangeKey, string][] = [
  ["u2", "Under ₹2,000"],
  ["25", "₹2,000 – ₹5,000"],
  ["510", "₹5,000 – ₹10,000"],
  ["a10", "Above ₹10,000"],
];

const FABRIC_OPTIONS = [
  ...new Set(PRODUCTS.map((p) => p.fabric)),
].filter((f) => f !== "—");

const OCCASION_OPTIONS = [...new Set(PRODUCTS.map((p) => p.occasion))];

function toggleInArray<T>(arr: T[], value: T): T[] {
  return arr.includes(value)
    ? arr.filter((item) => item !== value)
    : [...arr, value];
}

function ShopContentInner({
  initialCat,
}: {
  initialCat: CategorySlug | null;
}) {
  const [cats, setCats] = useState<CategorySlug[]>(
    initialCat ? [initialCat] : []
  );
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [fabrics, setFabrics] = useState<string[]>([]);
  const [occasions, setOccasions] = useState<string[]>([]);
  const [prices, setPrices] = useState<PriceRangeKey[]>([]);
  const [avail, setAvail] = useState<("new" | "best")[]>([]);
  const [sort, setSort] = useState<SortOption>("featured");
  const [shown, setShown] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const resetFilters = () => {
    setCats([]);
    setSizes([]);
    setColors([]);
    setFabrics([]);
    setOccasions([]);
    setPrices([]);
    setAvail([]);
    setShown(12);
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS.slice();
    if (cats.length) list = list.filter((p) => cats.includes(p.cat));
    if (sizes.length)
      list = list.filter((p) => p.sizes.some((z) => sizes.includes(z)));
    if (colors.length)
      list = list.filter((p) =>
        p.colors.some((c) => colors.includes(c.name))
      );
    if (fabrics.length) list = list.filter((p) => fabrics.includes(p.fabric));
    if (occasions.length)
      list = list.filter((p) => occasions.includes(p.occasion));
    if (avail.includes("new")) list = list.filter((p) => p.isNew);
    if (avail.includes("best")) list = list.filter((p) => p.isBest);
    if (prices.length) {
      list = list.filter((p) =>
        prices.some(
          (r) =>
            (r === "u2" && p.price < 2000) ||
            (r === "25" && p.price >= 2000 && p.price < 5000) ||
            (r === "510" && p.price >= 5000 && p.price < 10000) ||
            (r === "a10" && p.price >= 10000)
        )
      );
    }
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "newest")
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === "best") list.sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [cats, sizes, colors, fabrics, occasions, prices, avail, sort]);

  return (
    <>
      <PageHero
        eyebrow="The Complete Collection"
        title="Shop All"
        blurb="Every saree, dress, kurti and co-ord — filter by what moves you."
      />

      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-11 items-start">
            {/* Filter Sidebar / Mobile Drawer */}
            <aside
              className={`lg:sticky lg:top-[110px] ${
                mobileFiltersOpen
                  ? "fixed inset-0 z-[350] bg-white p-6 overflow-y-auto translate-x-0"
                  : "fixed inset-0 z-[350] bg-white p-6 overflow-y-auto -translate-x-full lg:static lg:p-0 lg:bg-transparent lg:translate-x-0 lg:z-auto"
              } transition-transform duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)]`}
            >
              <div className="flex justify-between items-center mb-1.5">
                <h3 className="font-serif text-[20px]">Filters</h3>
                <div className="flex gap-3.5">
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-[11px] tracking-[0.14em] uppercase text-gold cursor-pointer"
                  >
                    Clear All
                  </button>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    className="lg:hidden text-[11px] tracking-[0.14em] uppercase text-ink cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Category
                </h4>
                {CAT_OPTIONS.map(([slug, label]) => (
                  <label
                    key={slug}
                    className="flex items-center gap-2.5 py-[5px] text-[14px] text-ink-soft hover:text-ink cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={cats.includes(slug)}
                      onChange={() => setCats((prev) => toggleInArray(prev, slug))}
                      className="w-[15px] h-[15px] accent-gold cursor-pointer"
                    />
                    {label}
                  </label>
                ))}
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Size
                </h4>
                {SIZE_OPTIONS.map((s) => (
                  <label
                    key={s}
                    className="flex items-center gap-2.5 py-[5px] text-[14px] text-ink-soft hover:text-ink cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={sizes.includes(s)}
                      onChange={() =>
                        setSizes((prev) => toggleInArray(prev, s))
                      }
                      className="w-[15px] h-[15px] accent-gold cursor-pointer"
                    />
                    {s}
                  </label>
                ))}
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Colour
                </h4>
                <div className="flex gap-2.5 flex-wrap">
                  {COLOR_OPTIONS.map(([name, hex]) => {
                    const active = colors.includes(name);
                    return (
                      <button
                        key={name}
                        type="button"
                        title={name}
                        aria-label={`Filter by ${name}`}
                        onClick={() =>
                          setColors((prev) => toggleInArray(prev, name))
                        }
                        style={{ backgroundColor: hex }}
                        className={`w-[26px] h-[26px] rounded-full border border-line cursor-pointer transition-all ${
                          active ? "ring-2 ring-gold ring-offset-2" : ""
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Price
                </h4>
                {PRICE_OPTIONS.map(([key, label]) => (
                  <label
                    key={key}
                    className="flex items-center gap-2.5 py-[5px] text-[14px] text-ink-soft hover:text-ink cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={prices.includes(key)}
                      onChange={() =>
                        setPrices((prev) => toggleInArray(prev, key))
                      }
                      className="w-[15px] h-[15px] accent-gold cursor-pointer"
                    />
                    {label}
                  </label>
                ))}
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Fabric
                </h4>
                {FABRIC_OPTIONS.map((f) => (
                  <label
                    key={f}
                    className="flex items-center gap-2.5 py-[5px] text-[14px] text-ink-soft hover:text-ink cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={fabrics.includes(f)}
                      onChange={() =>
                        setFabrics((prev) => toggleInArray(prev, f))
                      }
                      className="w-[15px] h-[15px] accent-gold cursor-pointer"
                    />
                    {f}
                  </label>
                ))}
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Occasion
                </h4>
                {OCCASION_OPTIONS.map((o) => (
                  <label
                    key={o}
                    className="flex items-center gap-2.5 py-[5px] text-[14px] text-ink-soft hover:text-ink cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={occasions.includes(o)}
                      onChange={() =>
                        setOccasions((prev) => toggleInArray(prev, o))
                      }
                      className="w-[15px] h-[15px] accent-gold cursor-pointer"
                    />
                    {o}
                  </label>
                ))}
              </div>

              <div className="py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Availability
                </h4>
                <label className="flex items-center gap-2.5 py-[5px] text-[14px] text-ink-soft hover:text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={avail.includes("new")}
                    onChange={() =>
                      setAvail((prev) => toggleInArray(prev, "new"))
                    }
                    className="w-[15px] h-[15px] accent-gold cursor-pointer"
                  />
                  New Arrivals
                </label>
                <label className="flex items-center gap-2.5 py-[5px] text-[14px] text-ink-soft hover:text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={avail.includes("best")}
                    onChange={() =>
                      setAvail((prev) => toggleInArray(prev, "best"))
                    }
                    className="w-[15px] h-[15px] accent-gold cursor-pointer"
                  />
                  Best Sellers
                </label>
              </div>
            </aside>

            {/* Product Grid & Toolbar */}
            <div>
              <div className="flex justify-between items-center mb-[26px] gap-3.5 flex-wrap">
                <div className="flex gap-3.5 items-center">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="lg:hidden inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-5 py-2.5 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all cursor-pointer"
                  >
                    Filters
                  </button>
                  <span className="text-[13px] text-ink-soft tracking-[0.06em]">
                    {filtered.length} styles
                  </span>
                </div>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  aria-label="Sort products"
                  className="border border-line rounded-[6px] bg-white px-4 py-2.5 text-[12px] tracking-[0.08em] uppercase cursor-pointer outline-none focus:border-gold"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="best">Best Selling</option>
                </select>
              </div>

              {filtered.length === 0 ? (
                <div className="text-center py-[90px] px-5 bg-cream rounded-[10px]">
                  <h3 className="font-serif text-[26px] mt-4 mb-2">
                    Nothing matches those filters
                  </h3>
                  <p className="text-ink-soft mb-[26px]">
                    Try removing a filter or two — beauty shouldn&rsquo;t be
                    this hard to find.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all cursor-pointer"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-[20px_12px] sm:gap-[26px_22px]">
                    {filtered.slice(0, shown).map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                  {filtered.length > shown && (
                    <div className="text-center mt-10">
                      <button
                        type="button"
                        onClick={() => setShown((prev) => prev + 8)}
                        className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all cursor-pointer"
                      >
                        Load More
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") as CategorySlug | null;
  return <ShopContentInner key={initialCat ?? "all"} initialCat={initialCat} />;
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] grid place-items-center text-ink-soft">
          Loading collection...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
