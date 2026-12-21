"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { fmt, IMG_BASE, off, starStr } from "@/data/catalog";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, buyDefault } = useStore();
  const open = quickViewProduct !== null;

  return (
    <div
      className={`fixed inset-0 z-[500] grid place-items-center p-5 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!open}
    >
      <div
        onClick={() => setQuickViewProduct(null)}
        className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`relative bg-white rounded-[14px] max-w-[860px] w-full max-h-[88vh] overflow-y-auto transition-all duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
          open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[26px]"
        }`}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 z-10 w-[38px] h-[38px] rounded-full bg-white grid place-items-center shadow-boutique-sm hover:bg-cream transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[18px] h-[18px] stroke-ink fill-none"
            strokeWidth={1.6}
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {quickViewProduct && (
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative w-full min-h-[340px] md:min-h-[420px] bg-beige">
              <Image
                src={`${IMG_BASE}${quickViewProduct.img}`}
                alt={quickViewProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 430px"
                className="object-cover"
              />
            </div>
            <div className="p-7 sm:p-[34px_30px]">
              <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
                {quickViewProduct.sub}
              </div>
              <h3 className="font-serif text-[26px] my-2">
                {quickViewProduct.name}
              </h3>
              <div className="text-[12px] text-ink-soft">
                <span className="text-gold tracking-[2px] text-[13px]">
                  {starStr(quickViewProduct.rating)}
                </span>{" "}
                <b className="text-gold font-medium">
                  {quickViewProduct.rating}
                </b>{" "}
                ({quickViewProduct.reviews} reviews)
              </div>
              <div className="text-[22px] font-medium mt-3.5 mb-1">
                {fmt(quickViewProduct.price)}
                <s className="text-[16px] text-ink-soft font-light ml-2.5">
                  {fmt(quickViewProduct.mrp)}
                </s>
                <span className="text-[14px] text-gold ml-2.5">
                  {off(quickViewProduct)}% off
                </span>
              </div>
              <p className="text-[14px] text-ink-soft mt-3.5 mb-[22px]">
                {quickViewProduct.desc}
              </p>
              <Link
                href={`/product/${quickViewProduct.id}`}
                onClick={() => setQuickViewProduct(null)}
                className="w-full mb-2.5 inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all"
              >
                View Full Details
              </Link>
              <button
                type="button"
                onClick={() => {
                  buyDefault(quickViewProduct.id);
                  setQuickViewProduct(null);
                }}
                className="w-full inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all cursor-pointer"
              >
                Add to Bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
