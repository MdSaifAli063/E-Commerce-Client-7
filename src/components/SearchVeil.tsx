"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/context/StoreContext";
import { fmt, PRODUCTS } from "@/data/catalog";

const TRENDING = [
  "Saree",
  "Anarkali",
  "Co-ord Set",
  "Chikankari Kurti",
  "Party Dress",
  "Silk",
];

export function SearchVeil() {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen) {
      const t = setTimeout(() => {
        setQuery("");
        inputRef.current?.focus();
      }, 60);
      return () => clearTimeout(t);
    }
  }, [isSearchOpen]);

  const trimmed = query.trim().toLowerCase();
  const matchedProducts = trimmed
    ? PRODUCTS.filter((p) =>
        `${p.name} ${p.cat} ${p.sub} ${p.occasion}`
          .toLowerCase()
          .includes(trimmed)
      ).slice(0, 6)
    : [];
  const matchedCategories = trimmed
    ? [
        ...new Set(
          PRODUCTS.filter((p) =>
            `${p.cat} ${p.sub}`.toLowerCase().includes(trimmed)
          ).map((p) => p.sub)
        ),
      ].slice(0, 3)
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div
      className={`fixed inset-0 z-[450] bg-cream/98 backdrop-blur-[8px] pt-[100px] px-[5%] pb-10 overflow-y-auto transition-opacity duration-350 ${
        isSearchOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isSearchOpen}
    >
      <button
        type="button"
        onClick={() => setSearchOpen(false)}
        aria-label="Close search"
        className="absolute top-[26px] right-[26px] w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-beige transition-colors cursor-pointer"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 stroke-ink fill-none"
          strokeWidth={1.5}
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="max-w-[760px] mx-auto">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3.5 border-b-2 border-ink pb-3"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[26px] h-[26px] stroke-ink fill-none shrink-0"
            strokeWidth={1.5}
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sarees, dresses, kurtis..."
            autoComplete="off"
            className="border-none bg-transparent font-serif text-[clamp(22px,4vw,36px)] p-1 w-full outline-none text-ink"
          />
        </form>

        <div className="mt-[26px]">
          {!trimmed ? (
            <>
              <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium mb-2.5">
                Trending Searches
              </div>
              {TRENDING.map((t) => (
                <Link
                  key={t}
                  href={`/search?q=${encodeURIComponent(t)}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex justify-between items-center py-[13px] px-1.5 border-b border-line text-[15px] hover:pl-3.5 hover:text-gold transition-all"
                >
                  <span className="text-ink">{t}</span>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-sand">
                    Search
                  </span>
                </Link>
              ))}
            </>
          ) : matchedCategories.length === 0 &&
            matchedProducts.length === 0 ? (
            <p className="py-5 px-1 text-ink-soft">
              No matches for &ldquo;{query}&rdquo; — try &ldquo;saree&rdquo;,
              &ldquo;kurti&rdquo; or &ldquo;dress&rdquo;.
            </p>
          ) : (
            <>
              {matchedCategories.map((c) => (
                <Link
                  key={c}
                  href={`/search?q=${encodeURIComponent(c)}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex justify-between items-center py-[13px] px-1.5 border-b border-line text-[15px] hover:pl-3.5 hover:text-gold transition-all"
                >
                  <span className="text-ink">{c}</span>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-sand">
                    Category
                  </span>
                </Link>
              ))}
              {matchedProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.id}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex justify-between items-center py-[13px] px-1.5 border-b border-line text-[15px] hover:pl-3.5 hover:text-gold transition-all"
                >
                  <span className="text-ink">{p.name}</span>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-sand">
                    {fmt(p.price)}
                  </span>
                </Link>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
