"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { byId, fmt, IMG_BASE } from "@/data/catalog";

export function CartDrawer() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    moveToWishlist,
  } = useStore();

  const subtotal = cartSubtotal();
  const freeThreshold = 999;
  const pct = Math.min(100, (subtotal / freeThreshold) * 100);
  const ship = subtotal >= freeThreshold ? 0 : 99;

  return (
    <div
      className={`fixed inset-0 z-[400] ${
        isCartOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isCartOpen}
    >
      <div
        onClick={() => setCartOpen(false)}
        className={`absolute inset-0 bg-ink/42 transition-opacity duration-350 ${
          isCartOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`absolute top-0 right-0 bottom-0 w-[min(430px,94%)] bg-white flex flex-col transition-transform duration-450 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center px-[26px] py-[22px] border-b border-line">
          <h3 className="font-serif text-[22px]">
            Your Bag{" "}
            {cartCount > 0 && (
              <span className="font-sans text-[13px] text-ink-soft font-normal">
                ({cartCount})
              </span>
            )}
          </h3>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close bag"
            className="w-[38px] h-[38px] grid place-items-center rounded-full hover:bg-cream transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 stroke-ink fill-none"
              strokeWidth={1.5}
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-[26px] py-5">
          {cartItems.length === 0 ? (
            <div className="text-center py-[60px] px-2.5">
              <p className="font-serif text-[22px] mb-2">Your bag is empty</p>
              <p className="text-[13px] text-ink-soft mb-[22px]">
                Beautiful things are waiting.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            cartItems.map((item, idx) => {
              const p = byId(item.id);
              if (!p) return null;
              return (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="grid grid-cols-[86px_1fr_auto] gap-4 py-4 border-b border-line"
                >
                  <div className="relative w-[86px] h-[108px] rounded-[8px] overflow-hidden bg-beige">
                    <Image
                      src={`${IMG_BASE}${p.img}`}
                      alt={p.name}
                      fill
                      sizes="86px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-sans text-[14px] font-medium mb-0.5">
                      {p.name}
                    </h4>
                    <div className="text-[12px] text-ink-soft mb-2">
                      {item.color} · Size {item.size}
                    </div>
                    <div className="inline-flex items-center border border-line rounded-[6px] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateCartQty(idx, -1)}
                        className="w-[30px] h-8 text-[15px] hover:bg-cream transition-colors cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-[13px] font-medium">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(idx, 1)}
                        className="w-[30px] h-8 text-[15px] hover:bg-cream transition-colors cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[14px] font-medium">
                      {fmt(p.price * item.qty)}
                    </div>
                    <div className="flex gap-3.5 mt-2 text-[11px] tracking-[0.1em] uppercase text-ink-soft justify-end">
                      <button
                        type="button"
                        onClick={() => moveToWishlist(idx)}
                        className="hover:text-gold transition-colors cursor-pointer"
                      >
                        Wishlist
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
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="px-[26px] py-5 border-t border-line bg-cream">
            <div className="text-[12px] text-ink-soft mb-3">
              {subtotal >= freeThreshold ? (
                <>
                  You&rsquo;ve unlocked <b className="text-ink">FREE shipping</b>
                </>
              ) : (
                <>Add {fmt(freeThreshold - subtotal)} more for FREE shipping</>
              )}
            </div>
            <div className="h-[5px] bg-beige rounded-[4px] overflow-hidden my-2">
              <div
                className="h-full bg-gold rounded-[4px] transition-all duration-600 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="flex justify-between text-[14px] py-2 text-ink-soft mt-3">
              <span>Subtotal</span>
              <b className="text-ink font-medium">{fmt(subtotal)}</b>
            </div>
            <div className="flex justify-between text-[14px] py-2 text-ink-soft">
              <span>Shipping</span>
              <span>{ship ? fmt(ship) : "FREE"}</span>
            </div>

            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="mt-3 w-full inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={() => setCartOpen(false)}
              className="mt-2.5 w-full inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all"
            >
              View Cart
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
