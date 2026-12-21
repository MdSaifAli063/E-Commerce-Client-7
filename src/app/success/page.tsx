"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStore } from "@/context/StoreContext";
import { byId, fmt, IMG_BASE } from "@/data/catalog";

export default function SuccessPage() {
  const router = useRouter();
  const { lastOrder, hydrated } = useStore();

  useEffect(() => {
    if (hydrated && !lastOrder) {
      router.replace("/");
    }
  }, [hydrated, lastOrder, router]);

  if (!hydrated || !lastOrder) {
    return (
      <div className="min-h-[60vh] grid place-items-center text-ink-soft">
        Loading order confirmation...
      </div>
    );
  }

  return (
    <section className="max-w-[680px] mx-auto text-center py-[90px] px-4">
      <div className="w-[90px] h-[90px] rounded-full bg-cream grid place-items-center mx-auto mb-[26px] animate-pop">
        <svg
          viewBox="0 0 24 24"
          className="w-10 h-10 stroke-gold fill-none"
          strokeWidth={2}
        >
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
      </div>

      <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
        Order Confirmed
      </div>
      <h1 className="font-serif text-[clamp(32px,5vw,52px)] mt-3 mb-2.5">
        Thank You For Your Order
      </h1>
      <p className="text-ink-soft">
        Your order has been placed successfully. A confirmation has been sent to{" "}
        <b className="text-ink font-medium">{lastOrder.email}</b>.
      </p>

      <div className="bg-cream rounded-[10px] p-[30px] my-[34px] text-left">
        <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
          <span>Order Number</span>
          <b className="text-ink font-medium">{lastOrder.no}</b>
        </div>
        <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
          <span>Payment Method</span>
          <span>{lastOrder.pay}</span>
        </div>
        <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
          <span>Estimated Delivery</span>
          <span>{lastOrder.eta}</span>
        </div>

        {lastOrder.items.map((item) => {
          const p = byId(item.id);
          if (!p) return null;
          return (
            <div
              key={`${item.id}-${item.size}-${item.color}`}
              className="flex justify-between items-center text-[14px] py-[9px] text-ink-soft"
            >
              <span className="flex items-center gap-2.5">
                <span className="relative w-10 h-[50px] rounded-[6px] overflow-hidden bg-beige shrink-0">
                  <Image
                    src={`${IMG_BASE}${p.img}`}
                    alt={p.name}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <span>
                  {p.name} × {item.qty}
                </span>
              </span>
              <span>{fmt(p.price * item.qty)}</span>
            </div>
          );
        })}

        {lastOrder.disc > 0 && (
          <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
            <span>Discount</span>
            <span>−{fmt(lastOrder.disc)}</span>
          </div>
        )}
        <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
          <span>Shipping</span>
          <span>{lastOrder.ship ? `₹${lastOrder.ship}` : "FREE"}</span>
        </div>
        <div className="flex justify-between border-t border-line mt-2.5 pt-4 text-ink font-medium text-[17px]">
          <span>Total Paid</span>
          <span>{fmt(lastOrder.total)}</span>
        </div>
        <div className="flex justify-between text-[14px] text-ink-soft border-t border-line mt-2.5 pt-3.5">
          <span>Deliver To</span>
          <span className="text-right max-w-[60%]">
            {lastOrder.name}
            <br />
            {lastOrder.addr}
            <br />
            {lastOrder.phone}
          </span>
        </div>
      </div>

      <Link
        href="/shop"
        className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
      >
        Continue Shopping
      </Link>
    </section>
  );
}
