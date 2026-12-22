"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { byId, IMG_BASE } from "@/data/catalog";
import { STORE_CONFIG } from "@/data/storeConfig";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-4 h-4 shrink-0 fill-current"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z" />
    </svg>
  );
}

export default function CartPage() {
  const { cartItems, updateCartQty, removeFromCart } = useStore();

  return (
    <section className="py-12 sm:py-16 md:py-20 min-h-[70vh] bg-ivory-bg">
      <div className="w-[min(1200px,92%)] mx-auto">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-ink-soft mb-3">
            Something Beautiful Is Taking Shape
          </div>
          <h1 className="font-serif text-[clamp(34px,5vw,56px)] leading-[1.12] text-ink">
            Your little bag of{" "}
            <em className="italic text-gold">beautiful.</em>
          </h1>
          <p className="text-ink-soft text-[14px] sm:text-[15px] mt-3 max-w-[480px] mx-auto">
            Every piece, personally curated. Every detail, thoughtfully
            considered.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 px-6 bg-cream rounded-[12px] max-w-[600px] mx-auto">
            <h2 className="font-serif text-[28px] mb-2">
              Your bag is feeling light
            </h2>
            <p className="text-ink-soft text-[15px] mb-7">
              Explore our collections and add your favourites to request a quote
              on WhatsApp.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.2em] uppercase font-medium px-8 py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
            >
              Keep Exploring
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-10 lg:gap-14 items-start">
            {/* Items List */}
            <div>
              <div className="divide-y divide-line border-t border-b border-line">
                {cartItems.map((item, idx) => {
                  const p = byId(item.id);
                  if (!p) return null;
                  return (
                    <div
                      key={`${item.id}-${item.size}-${item.color}`}
                      className="py-6 flex gap-5 sm:gap-6 items-start"
                    >
                      <Link
                        href={`/product/${p.id}`}
                        className="relative w-[96px] sm:w-[116px] aspect-[3/4] rounded-[6px] overflow-hidden bg-beige shrink-0"
                      >
                        <Image
                          src={`${IMG_BASE}${p.img}`}
                          alt={p.name}
                          fill
                          sizes="116px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="font-serif text-[19px] sm:text-[21px] text-ink leading-snug">
                              <Link
                                href={`/product/${p.id}`}
                                className="hover:text-gold transition-colors"
                              >
                                {p.name}
                              </Link>
                            </h3>
                            <p className="text-[13px] text-ink-soft mt-1">
                              {item.color} · Size {item.size}
                            </p>
                            <p className="text-[12px] tracking-[0.04em] text-gold mt-1">
                              Price on request
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFromCart(idx)}
                            aria-label={`Remove ${p.name}`}
                            className="text-ink-soft hover:text-ink text-[20px] leading-none p-1 cursor-pointer transition-colors"
                          >
                            ×
                          </button>
                        </div>

                        <div className="mt-5 inline-flex items-center border border-line bg-white rounded-[4px]">
                          <button
                            type="button"
                            onClick={() => updateCartQty(idx, -1)}
                            aria-label="Decrease quantity"
                            className="w-10 h-10 text-[16px] text-ink-soft hover:text-ink hover:bg-cream transition-colors cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-10 text-center text-[13px] font-medium text-ink">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(idx, 1)}
                            aria-label="Increase quantity"
                            className="w-10 h-10 text-[16px] text-ink-soft hover:text-ink hover:bg-cream transition-colors cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-3 text-[13px] tracking-[0.08em] text-ink border-b border-line hover:border-gold pb-2 transition-colors"
                >
                  Keep exploring
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Summary Panel */}
            <aside className="bg-cream rounded-[8px] p-7 sm:p-9 lg:sticky lg:top-[110px]">
              <h2 className="font-serif text-[26px] sm:text-[28px] text-ink mb-6">
                Your considered collection
              </h2>

              <div className="space-y-3.5 text-[14px] pb-5 border-b border-line">
                <div className="flex justify-between gap-4">
                  <span className="text-ink-soft">Final quote</span>
                  <span className="text-ink font-medium text-right">
                    After confirmation
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-ink-soft">
                    Delivery &amp; customisation
                  </span>
                  <span className="text-ink font-medium text-right">
                    Quoted by boutique
                  </span>
                </div>
              </div>

              <p className="text-[13px] text-ink-soft leading-[1.65] my-5">
                Final pricing depends on fabric, festive offers, and any
                customisation. {STORE_CONFIG.name} will confirm availability,
                sizing, and your final quote before placing an order.
              </p>

              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center gap-2.5 text-[13px] tracking-[0.1em] font-medium px-6 py-4 rounded-[4px] bg-[#2D4B3E] text-white hover:bg-[#233B30] transition-colors"
              >
                <WhatsAppIcon />
                Checkout via WhatsApp
                <span aria-hidden="true">→</span>
              </Link>

              <p className="text-[12px] text-ink-soft leading-[1.6] mt-4">
                Share your bag and preferences with our boutique on WhatsApp.
                Final pricing and payment are arranged directly with{" "}
                {STORE_CONFIG.name}.
              </p>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
