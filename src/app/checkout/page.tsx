"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";
import { byId, fmt, IMG_BASE } from "@/data/catalog";

const STATES = [
  "Andhra Pradesh",
  "Delhi",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
  "Other",
];

const PAYMENT_OPTIONS = [
  {
    value: "UPI",
    label: "UPI",
    desc: "GPay, PhonePe, Paytm & more",
    badge: "Instant",
  },
  {
    value: "Card",
    label: "Credit / Debit Card",
    desc: "Visa, Mastercard, RuPay, Amex",
    badge: "Secure",
  },
  {
    value: "NetBanking",
    label: "Net Banking",
    desc: "All major Indian banks",
    badge: "",
  },
  {
    value: "COD",
    label: "Cash on Delivery",
    desc: "Pay when your order arrives",
    badge: "",
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cartItems,
    cartSubtotal,
    couponRate,
    hydrated,
    saveOrder,
    clearCart,
    clearCoupon,
  } = useStore();

  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [payMethod, setPayMethod] = useState("UPI");

  useEffect(() => {
    if (hydrated && cartItems.length === 0) {
      router.replace("/cart");
    }
  }, [hydrated, cartItems.length, router]);

  if (!hydrated || cartItems.length === 0) {
    return (
      <>
        <PageHero eyebrow="Secure Checkout" title="Checkout" />
        <div className="min-h-[40vh] grid place-items-center text-ink-soft">
          Loading checkout...
        </div>
      </>
    );
  }

  const subtotal = cartSubtotal();
  const disc = Math.round(subtotal * couponRate);
  const standardShip = subtotal - disc >= 999 ? 0 : 99;
  const ship = deliveryMethod === "express" ? 149 : standardShip;
  const total = subtotal - disc + ship;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const days = deliveryMethod === "express" ? 3 : 5;
    const eta = new Date(Date.now() + days * 864e5).toLocaleDateString(
      "en-IN",
      {
        weekday: "short",
        day: "numeric",
        month: "short",
      }
    );

    const orderNo = `AV${100000 + Math.floor(Math.random() * 899999)}`;
    saveOrder({
      no: orderNo,
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      addr: `${formData.get("addr")}, ${formData.get("city")}, ${formData.get("state")} — ${formData.get("pin")}`,
      pay: payMethod,
      deliveryMethod,
      items: [...cartItems],
      subtotal,
      disc,
      ship,
      total,
      eta,
    });
    clearCart();
    clearCoupon();
    router.push("/success");
  };

  return (
    <>
      <PageHero eyebrow="Secure Checkout" title="Checkout" />
      <section className="pt-[46px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-11 items-start">
            <form onSubmit={handleSubmit}>
              <div className="bg-white border border-line rounded-[10px] p-7 mb-[22px]">
                <h3 className="font-serif text-[20px] mb-5 flex items-center gap-3">
                  <span className="w-[26px] h-[26px] rounded-full bg-ink text-cream text-[12px] grid place-items-center font-sans">
                    1
                  </span>
                  Contact &amp; Delivery Details
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
                  <div>
                    <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                      Full Name *
                    </label>
                    <input
                      name="name"
                      required
                      placeholder="Aarohi Sharma"
                      className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      name="phone"
                      required
                      pattern="[0-9]{10}"
                      placeholder="9876543210"
                      className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
                  <div>
                    <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                      Pincode *
                    </label>
                    <input
                      name="pin"
                      required
                      pattern="[0-9]{6}"
                      placeholder="302001"
                      className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div className="mb-3.5">
                  <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                    Address (House no., Street, Area) *
                  </label>
                  <input
                    name="addr"
                    required
                    placeholder="Flat 4B, Pearl Residency, C-Scheme"
                    className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                      City *
                    </label>
                    <input
                      name="city"
                      required
                      placeholder="Jaipur"
                      className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                      State *
                    </label>
                    <select
                      name="state"
                      required
                      defaultValue=""
                      className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                    >
                      <option value="">Select state</option>
                      {STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <h3 className="font-serif text-[20px] mt-[26px] mb-5 flex items-center gap-3">
                  <span className="w-[26px] h-[26px] rounded-full bg-ink text-cream text-[12px] grid place-items-center font-sans">
                    2
                  </span>
                  Delivery Option
                </h3>

                <label
                  onClick={() => setDeliveryMethod("standard")}
                  className={`flex justify-between items-center border rounded-[8px] p-4 mb-2.5 cursor-pointer transition-colors ${
                    deliveryMethod === "standard"
                      ? "border-ink bg-cream"
                      : "border-line hover:border-gold"
                  }`}
                >
                  <span>
                    <span className="text-[14px] font-normal block">
                      Standard Delivery
                    </span>
                    <span className="text-[12px] text-ink-soft">
                      3–6 business days
                    </span>
                  </span>
                  <b>{standardShip ? fmt(standardShip) : "FREE"}</b>
                </label>

                <label
                  onClick={() => setDeliveryMethod("express")}
                  className={`flex justify-between items-center border rounded-[8px] p-4 cursor-pointer transition-colors ${
                    deliveryMethod === "express"
                      ? "border-ink bg-cream"
                      : "border-line hover:border-gold"
                  }`}
                >
                  <span>
                    <span className="text-[14px] font-normal block">
                      Express Delivery
                    </span>
                    <span className="text-[12px] text-ink-soft">
                      1–3 business days
                    </span>
                  </span>
                  <b>₹149</b>
                </label>
              </div>

              <div className="bg-white border border-line rounded-[10px] p-7 mb-[22px]">
                <h3 className="font-serif text-[20px] mb-5 flex items-center gap-3">
                  <span className="w-[26px] h-[26px] rounded-full bg-ink text-cream text-[12px] grid place-items-center font-sans">
                    3
                  </span>
                  Payment Method
                </h3>

                {PAYMENT_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    onClick={() => setPayMethod(opt.value)}
                    className={`flex items-center gap-3.5 border rounded-[8px] p-4 mb-2.5 cursor-pointer transition-colors ${
                      payMethod === opt.value
                        ? "border-ink bg-cream"
                        : "border-line hover:border-gold"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pay"
                      value={opt.value}
                      checked={payMethod === opt.value}
                      onChange={() => setPayMethod(opt.value)}
                      className="w-[17px] h-[17px] accent-ink"
                    />
                    <span>
                      <span className="text-[14px] font-normal block">
                        {opt.label}
                      </span>
                      <span className="text-[12px] text-ink-soft">
                        {opt.desc}
                      </span>
                    </span>
                    {opt.badge && (
                      <span className="ml-auto text-[11px] tracking-[0.14em] uppercase text-gold">
                        {opt.badge}
                      </span>
                    )}
                  </label>
                ))}

                <p className="text-[12px] text-ink-soft mt-3.5">
                  This is a demonstration store — no real payment is processed
                  and no payment details are collected.
                </p>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-[19px] rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all cursor-pointer"
              >
                Place Order · {fmt(total)}
              </button>
            </form>

            {/* Summary */}
            <div className="bg-cream rounded-[10px] p-[30px] lg:sticky lg:top-[110px]">
              <h3 className="font-serif text-[22px] mb-5">Order Summary</h3>
              {cartItems.map((item) => {
                const p = byId(item.id);
                if (!p) return null;
                return (
                  <div
                    key={`${item.id}-${item.size}-${item.color}`}
                    className="flex justify-between items-center gap-2.5 text-[14px] py-[9px] text-ink-soft"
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

              <div className="flex justify-between text-[14px] py-[9px] text-ink-soft border-t border-line mt-3 pt-3.5">
                <span>Subtotal</span>
                <span>{fmt(subtotal)}</span>
              </div>
              {disc > 0 && (
                <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
                  <span>Coupon (AVANYA10)</span>
                  <span className="text-gold">−{fmt(disc)}</span>
                </div>
              )}
              <div className="flex justify-between text-[14px] py-[9px] text-ink-soft">
                <span>Shipping</span>
                <span>{ship ? fmt(ship) : "FREE"}</span>
              </div>
              <div className="flex justify-between border-t border-line mt-2.5 pt-4 text-ink font-medium text-[17px]">
                <span>Total</span>
                <span>{fmt(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
