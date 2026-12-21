"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";
import { byId, fmt, IMG_BASE } from "@/data/catalog";

export default function CartPage() {
  const {
    cartItems,
    cartSubtotal,
    couponRate,
    couponCode,
    applyCoupon,
    updateCartQty,
    removeFromCart,
    moveToWishlist,
  } = useStore();
  const [couponInput, setCouponInput] = useState(couponCode);

  const subtotal = cartSubtotal();
  const disc = Math.round(subtotal * couponRate);
  const ship = subtotal - disc >= 999 ? 0 : 99;
  const total = subtotal - disc + ship;

  if (cartItems.length === 0) {
    return (
      <>
        <PageHero eyebrow="Your Selection" title="Shopping Cart" />
        <section className="pt-[50px] pb-16 md:pb-[88px]">
          <div className="w-[min(1280px,92%)] mx-auto">
            <div className="text-center py-[90px] px-5 bg-cream rounded-[10px]">
              <h3 className="font-serif text-[26px] mt-4 mb-2">
                Your bag is feeling light
              </h3>
              <p className="text-ink-soft mb-[26px]">
                Fill it with something beautiful.
              </p>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Review Your Selection"
        title="Shopping Cart"
        blurb="Almost there — your favourites are one step away."
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-11 items-start">
            <div>
              {cartItems.map((item, idx) => {
                const p = byId(item.id);
                if (!p) return null;
                return (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="grid grid-cols-[90px_1fr_auto] sm:grid-cols-[110px_1fr_auto] gap-4 py-4 border-b border-line"
                  >
                    <div className="relative w-[90px] h-[114px] sm:w-[110px] sm:h-[138px] rounded-[8px] overflow-hidden bg-beige">
                      <Image
                        src={`${IMG_BASE}${p.img}`}
                        alt={p.name}
                        fill
                        sizes="110px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.32em] uppercase text-gold font-medium">
                        {p.sub}
                      </div>
                      <h4 className="font-serif text-[20px] my-1">
                        <Link
                          href={`/product/${p.id}`}
                          className="hover:text-gold transition-colors"
                        >
                          {p.name}
                        </Link>
                      </h4>
                      <div className="text-[12px] text-ink-soft mb-2">
                        {item.color} · Size {item.size} · {fmt(p.price)} each
                      </div>
                      <div className="inline-flex items-center border border-line rounded-[6px] overflow-hidden mt-2.5">
                        <button
                          type="button"
                          onClick={() => updateCartQty(idx, -1)}
                          className="w-[42px] h-10 text-[18px] hover:bg-cream transition-colors cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="w-10 text-center font-medium">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(idx, 1)}
                          className="w-[42px] h-10 text-[18px] hover:bg-cream transition-colors cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <div className="flex gap-3.5 mt-3 text-[11px] tracking-[0.1em] uppercase text-ink-soft">
                        <button
                          type="button"
                          onClick={() => moveToWishlist(idx)}
                          className="hover:text-gold transition-colors cursor-pointer"
                        >
                          Move to Wishlist
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(idx)}
                          className="hover:text-gold transition-colors cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-[17px] font-medium">
                      {fmt(p.price * item.qty)}
                    </div>
                  </div>
                );
              })}

              <Link
                href="/shop"
                className="inline-block mt-[26px] text-[12px] tracking-[0.22em] uppercase font-medium border-b border-gold pb-1 text-ink hover:text-gold transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>

            <div className="bg-cream rounded-[10px] p-[30px] lg:sticky lg:top-[110px]">
              <h3 className="font-serif text-[22px] mb-5">Order Summary</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  applyCoupon(couponInput);
                }}
                className="flex gap-2 my-3.5"
              >
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code (try AVANYA10)"
                  className="bg-white border border-line rounded-[6px] px-3.5 py-3 text-[15px] w-full outline-none focus:border-gold"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[18px] py-3 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all cursor-pointer shrink-0"
                >
                  Apply
                </button>
              </form>

              <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
                <span>Subtotal</span>
                <span>{fmt(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
                <span>Discount</span>
                <span className="text-gold">
                  {disc > 0 ? `−${fmt(disc)}` : "—"}
                </span>
              </div>
              <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
                <span>Shipping</span>
                <span>{ship ? fmt(ship) : "FREE"}</span>
              </div>
              <div className="flex justify-between border-t border-line mt-2.5 pt-4 text-ink font-medium text-[17px]">
                <span>Total</span>
                <span>{fmt(total)}</span>
              </div>

              <Link
                href="/checkout"
                className="mt-4 w-full inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
              >
                Proceed to Checkout
              </Link>
              <p className="text-[12px] text-ink-soft mt-3.5 text-center">
                Taxes included · Secure 256-bit SSL checkout
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
