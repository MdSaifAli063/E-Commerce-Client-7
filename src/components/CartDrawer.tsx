"use client";

import Image from "next/image";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { byId, IMG_BASE } from "@/data/catalog";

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

export function CartDrawer() {
  const {
    cartItems,
    cartCount,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    moveToWishlist,
  } = useStore();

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
                Explore Collection
              </Link>
            </div>
          ) : (
            cartItems.map((item, idx) => {
              const p = byId(item.id);
              if (!p) return null;
              return (
                <div
                  key={`${item.id}-${item.size}-${item.color}`}
                  className="grid grid-cols-[72px_1fr_auto] sm:grid-cols-[86px_1fr_auto] gap-3 sm:gap-4 py-4 border-b border-line"
                >
                  <div className="relative w-[72px] h-[94px] sm:w-[86px] sm:h-[108px] rounded-[8px] overflow-hidden bg-beige">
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
                    <div className="text-[12px] text-ink-soft mb-1">
                      {item.color} · Size {item.size}
                    </div>
                    <div className="text-[11px] tracking-[0.06em] text-gold mb-2.5">
                      Price on request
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
                  <div className="text-right flex flex-col justify-between items-end">
                    <button
                      type="button"
                      onClick={() => removeFromCart(idx)}
                      aria-label={`Remove ${p.name}`}
                      className="text-ink-soft hover:text-ink text-[18px] leading-none cursor-pointer p-1"
                    >
                      ×
                    </button>
                    <button
                      type="button"
                      onClick={() => moveToWishlist(idx)}
                      className="text-[10px] tracking-[0.12em] uppercase text-ink-soft hover:text-gold transition-colors cursor-pointer"
                    >
                      Wishlist
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="px-[26px] py-5 border-t border-line bg-cream">
            <div className="flex justify-between text-[13px] py-1.5 text-ink-soft">
              <span>Final quote</span>
              <span className="text-ink font-medium">Via WhatsApp</span>
            </div>
            <div className="flex justify-between text-[13px] py-1.5 text-ink-soft mb-3">
              <span>Delivery &amp; sizing</span>
              <span className="text-ink font-medium">Confirmed by boutique</span>
            </div>

            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="mt-1 w-full inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.18em] uppercase font-medium px-6 py-4 rounded-[6px] bg-[#2D4B3E] text-white hover:bg-[#233B30] transition-all"
            >
              <WhatsAppIcon />
              Checkout via WhatsApp
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/cart"
              onClick={() => setCartOpen(false)}
              className="mt-2.5 w-full inline-flex items-center justify-center text-[12px] tracking-[0.2em] uppercase font-medium px-6 py-3.5 rounded-[6px] border border-ink text-ink hover:bg-ink hover:text-cream transition-all"
            >
              View Bag
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
