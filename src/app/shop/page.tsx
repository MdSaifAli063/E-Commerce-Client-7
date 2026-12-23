"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { ProductCard } from "@/components/ProductCard";
import { PRODUCTS } from "@/data/catalog";
import type { Product, SortOption } from "@/types";

interface FilterCategoryOption {
  id: string;
  label: string;
  match: (p: Product) => boolean;
}

const CAT_OPTIONS: FilterCategoryOption[] = [
  {
    id: "three-piece-sets",
    label: "Three-Piece Sets",
    match: (p) => p.cat === "ethnic",
  },
  {
    id: "kurtis",
    label: "Kurtis",
    match: (p) => p.cat === "kurtis",
  },
  {
    id: "party-wear",
    label: "Party Wear",
    match: (p) =>
      p.occasion === "Party" || p.sub.toLowerCase().includes("party"),
  },
  {
    id: "casual-everyday",
    label: "Casual & Everyday Wear",
    match: (p) =>
      p.occasion === "Casual" ||
      p.occasion === "Daywear" ||
      p.occasion === "Workwear",
  },
  {
    id: "two-piece-coords",
    label: "Two-Piece / Co-ord Sets",
    match: (p) =>
      p.sub.toLowerCase().includes("co-ord") ||
      p.name.toLowerCase().includes("co-ord"),
  },
  {
    id: "womens-jeans",
    label: "Women's Jeans",
    match: (p) =>
      p.sub.toLowerCase().includes("jeans") ||
      p.name.toLowerCase().includes("jeans"),
  },
  {
    id: "jeans-kurti",
    label: "Jeans Kurti",
    match: (p) =>
      p.cat === "kurtis" || p.name.toLowerCase().includes("kurti"),
  },
  {
    id: "jeans-western-wear",
    label: "Jeans Western Wear",
    match: (p) => p.cat === "western",
  },
  {
    id: "nightwear",
    label: "Nightwear",
    match: (p) =>
      p.cat === "dresses" &&
      (p.occasion === "Casual" || p.sub.toLowerCase().includes("maxi")),
  },
  {
    id: "sarees",
    label: "Sarees",
    match: (p) => p.cat === "sarees",
  },
  {
    id: "western-party-wear",
    label: "Western Party Wear",
    match: (p) =>
      (p.cat === "dresses" || p.cat === "western") &&
      (p.occasion === "Party" || p.occasion === "Evening"),
  },
];

const LEGACY_CAT_MAP: Record<string, string> = {
  sarees: "sarees",
  dresses: "party-wear",
  kurtis: "kurtis",
  ethnic: "three-piece-sets",
  western: "jeans-western-wear",
};

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

const COLOR_OPTIONS: [string, string][] = [
  ["Ivory", "#F3ECDC"],
  ["Cream", "#F1E6CE"],
  ["Beige", "#D9C7A7"],
  ["White", "#FFFFFF"],
  ["Gold", "#C6A15B"],
  ["Rose", "#D8B4A0"],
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

function FilterCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="group flex items-center gap-3 py-[6px] text-[14px] leading-none text-ink-soft hover:text-ink cursor-pointer select-none">
      <span className="relative inline-flex items-center justify-center w-4 h-4 shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`w-4 h-4 rounded-[3px] border transition-colors duration-200 grid place-items-center peer-focus-visible:ring-2 peer-focus-visible:ring-gold peer-focus-visible:ring-offset-2 ${
            checked
              ? "bg-gold border-gold"
              : "bg-white border-[#C9BFA9] group-hover:border-gold"
          }`}
        >
          {checked && (
            <svg
              viewBox="0 0 12 12"
              className="w-2.5 h-2.5 stroke-white fill-none"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 6.5l2.5 2.5L10 3.5" />
            </svg>
          )}
        </span>
      </span>
      <span className="leading-[1.3]">{label}</span>
    </label>
  );
}

function ShopContentInner({
  initialCat,
}: {
  initialCat: string | null;
}) {
  const mappedInitial = initialCat ? LEGACY_CAT_MAP[initialCat] ?? initialCat : null;
  const [cats, setCats] = useState<string[]>(
    mappedInitial && CAT_OPTIONS.some((c) => c.id === mappedInitial)
      ? [mappedInitial]
      : []
  );
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [fabrics, setFabrics] = useState<string[]>([]);
  const [occasions, setOccasions] = useState<string[]>([]);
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
    setAvail([]);
    setShown(12);
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS.slice();
    if (cats.length) {
      const activeMatchers = CAT_OPTIONS.filter((c) => cats.includes(c.id));
      list = list.filter((p) => activeMatchers.some((c) => c.match(p)));
    }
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
    if (sort === "newest")
      list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    if (sort === "best") list.sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [cats, sizes, colors, fabrics, occasions, avail, sort]);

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
                {CAT_OPTIONS.map((opt) => (
                  <FilterCheckbox
                    key={opt.id}
                    label={opt.label}
                    checked={cats.includes(opt.id)}
                    onChange={() =>
                      setCats((prev) => toggleInArray(prev, opt.id))
                    }
                  />
                ))}
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Size
                </h4>
                {SIZE_OPTIONS.map((s) => (
                  <FilterCheckbox
                    key={s}
                    label={s}
                    checked={sizes.includes(s)}
                    onChange={() => setSizes((prev) => toggleInArray(prev, s))}
                  />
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
                  Fabric
                </h4>
                {FABRIC_OPTIONS.map((f) => (
                  <FilterCheckbox
                    key={f}
                    label={f}
                    checked={fabrics.includes(f)}
                    onChange={() => setFabrics((prev) => toggleInArray(prev, f))}
                  />
                ))}
              </div>

              <div className="border-b border-line py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Occasion
                </h4>
                {OCCASION_OPTIONS.map((o) => (
                  <FilterCheckbox
                    key={o}
                    label={o}
                    checked={occasions.includes(o)}
                    onChange={() =>
                      setOccasions((prev) => toggleInArray(prev, o))
                    }
                  />
                ))}
              </div>

              <div className="py-5">
                <h4 className="font-sans text-[12px] tracking-[0.22em] uppercase font-medium mb-3.5">
                  Availability
                </h4>
                <FilterCheckbox
                  label="New Arrivals"
                  checked={avail.includes("new")}
                  onChange={() =>
                    setAvail((prev) => toggleInArray(prev, "new"))
                  }
                />
                <FilterCheckbox
                  label="Best Sellers"
                  checked={avail.includes("best")}
                  onChange={() =>
                    setAvail((prev) => toggleInArray(prev, "best"))
                  }
                />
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
  const initialCat = searchParams.get("cat");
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
