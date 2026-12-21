"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { fmt, IMG_BASE, off, starStr } from "@/data/catalog";
import type { Product } from "@/types";
import { Reveal } from "./Reveal";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = "" }: ProductCardProps) {
  const { inWish, toggleWish, buyDefault, setQuickViewProduct } = useStore();
  const wished = inWish(product.id);
  const discount = off(product);

  return (
    <Reveal className={`relative group ${className}`}>
      <div className="relative rounded-[14px] overflow-hidden aspect-[3/4] bg-beige shadow-[0_4px_16px_rgba(43,39,35,0.06)] transition-shadow duration-450 group-hover:shadow-boutique">
        <Link
          href={`/product/${product.id}`}
          className="block relative w-full h-full"
        >
          <Image
            src={`${IMG_BASE}${product.img}`}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1080px) 33vw, 25vw"
            className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-108"
          />
        </Link>

        {product.isNew && (
          <span className="absolute top-3 left-3 z-10 text-[10px] tracking-[0.18em] uppercase bg-cream text-ink px-2.5 py-1 rounded-[4px] font-medium pointer-events-none">
            New
          </span>
        )}
        {discount >= 30 && (
          <span
            className={`absolute left-3 z-10 text-[10px] tracking-[0.18em] uppercase bg-gold text-white px-2.5 py-1 rounded-[4px] font-medium pointer-events-none ${
              product.isNew ? "top-11" : "top-3"
            }`}
          >
            -{discount}%
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWish(product.id)}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-2.5 right-2.5 z-10 w-[38px] h-[38px] rounded-full bg-white/92 grid place-items-center transition-all duration-350 cursor-pointer ${
            wished
              ? "opacity-100 translate-y-0"
              : "sm:opacity-0 sm:-translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className={`w-[17px] h-[17px] transition-colors ${
              wished
                ? "fill-gold stroke-gold animate-pop"
                : "fill-none stroke-ink"
            }`}
            strokeWidth={1.6}
          >
            <path d="M12 21s-7.5-4.7-10-9.3C.3 8.4 2.6 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.4 1.7-2.2 3.4-3.4 5.6-3.4 3.8 0 6.1 3.9 4.4 7.2C19.5 16.3 12 21 12 21z" />
          </svg>
        </button>

        <div className="absolute left-3 right-3 bottom-3 z-10 flex gap-2 transition-all duration-400 sm:opacity-0 sm:translate-y-3 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="flex-1 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-medium py-2.5 sm:py-3 px-1 sm:px-2 rounded-[6px] bg-white/95 text-ink hover:bg-ink hover:text-cream transition-colors backdrop-blur-sm cursor-pointer"
          >
            Quick View
          </button>
          <button
            type="button"
            onClick={() => buyDefault(product.id)}
            className="flex-1 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase font-medium py-2.5 sm:py-3 px-1 sm:px-2 rounded-[6px] bg-ink text-cream hover:bg-gold transition-colors cursor-pointer"
          >
            Add to Bag
          </button>
        </div>
      </div>

      <div className="pt-3.5 px-1 text-center">
        <div className="text-[10px] tracking-[0.24em] uppercase text-gold">
          {product.sub}
        </div>
        <h3 className="font-serif text-[14px] sm:text-[17px] mt-1.5 mb-1.5 font-medium">
          <Link
            href={`/product/${product.id}`}
            className="hover:text-gold transition-colors"
          >
            {product.name}
          </Link>
        </h3>
        <div className="text-[12px] text-ink-soft">
          <span className="text-gold tracking-[2px] text-[13px]">
            {starStr(product.rating)}
          </span>{" "}
          <b className="text-gold font-medium">{product.rating}</b> (
          {product.reviews})
        </div>
        <div className="text-[15px] font-medium mt-1">
          {fmt(product.price)}
          <s className="text-ink-soft font-light ml-2 text-[13px]">
            {fmt(product.mrp)}
          </s>
          <span className="text-gold text-[12px] ml-2">{discount}% off</span>
        </div>
      </div>
    </Reveal>
  );
}
