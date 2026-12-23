"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useStore } from "@/context/StoreContext";
import { byId } from "@/data/catalog";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/data/storeConfig";

type Step = 1 | 2 | 3;

interface CheckoutForm {
  name: string;
  whatsapp: string;
  city: string;
  fulfillment: "Store pickup" | "Home delivery";
  occasionDate: string;
  notes: string;
  agreed: boolean;
}

const INITIAL_FORM: CheckoutForm = {
  name: "",
  whatsapp: "",
  city: "",
  fulfillment: "Store pickup",
  occasionDate: "",
  notes: "",
  agreed: false,
};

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

export default function CheckoutPage() {
  const { cartItems } = useStore();
  const [step, setStep] = useState<Step>(1);
  const [form, setForm] = useState<CheckoutForm>(INITIAL_FORM);
  const [error, setError] = useState<string>("");

  const orderLines = cartItems
    .map((item) => {
      const p = byId(item.id);
      if (!p) return null;
      return {
        name: p.name,
        color: item.color,
        size: item.size,
        qty: item.qty,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const buildOrderMessage = () => {
    const itemsText = orderLines
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.color}, Size: ${item.size}) — Qty: ${item.qty} [Price on request]`
      )
      .join("\n");

    return [
      `Hello ${STORE_CONFIG.name}! I would like to place an enquiry for my bag:`,
      "",
      itemsText,
      "",
      `Name: ${form.name.trim()}`,
      `WhatsApp: ${form.whatsapp.trim()}`,
      `City: ${form.city.trim()}`,
      `Order preference: ${form.fulfillment}`,
      ...(form.occasionDate ? [`Occasion date: ${form.occasionDate}`] : []),
      ...(form.notes.trim() ? [`Notes: ${form.notes.trim()}`] : []),
      "",
      "Please confirm availability, festive offers, and the final quote.",
    ].join("\n");
  };

  const whatsappCheckoutUrl = buildWhatsAppUrl(
    STORE_CONFIG.phones[0].whatsappUrl,
    buildOrderMessage()
  );

  const handleDetailsSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.whatsapp.trim() || !form.city.trim()) {
      setError("Please fill in your name, WhatsApp number, and city.");
      return;
    }
    if (!form.agreed) {
      setError("Please agree to share your details via WhatsApp to continue.");
      return;
    }
    setError("");
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSendToWhatsApp = () => {
    window.open(whatsappCheckoutUrl, "_blank", "noopener,noreferrer");
    setStep(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (orderLines.length === 0) {
    return (
      <section className="py-16 md:py-24 bg-ivory-bg min-h-[70vh]">
        <div className="w-[min(640px,92%)] mx-auto text-center bg-cream rounded-[12px] p-12">
          <h1 className="font-serif text-[32px] mb-3">Your bag is empty</h1>
          <p className="text-ink-soft mb-7">
            Add your favourite styles before starting a WhatsApp enquiry.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center text-[12px] tracking-[0.2em] uppercase font-medium px-8 py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
          >
            Explore Collection
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-14 md:py-16 bg-ivory-bg min-h-[80vh]">
      <div className="w-[min(1180px,92%)] mx-auto">
        {/* 3-Step Indicator */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-10 sm:mb-14 text-[12px] tracking-[0.06em]">
          {[
            { num: 1 as Step, label: "01 Your details" },
            { num: 2 as Step, label: "02 Review your order" },
            { num: 3 as Step, label: "03 Continue in WhatsApp" },
          ].map((s) => (
            <button
              key={s.num}
              type="button"
              disabled={s.num > step}
              onClick={() => {
                if (s.num < step) setStep(s.num);
              }}
              className={`pb-1.5 border-b transition-colors ${
                step === s.num
                  ? "text-ink font-medium border-ink"
                  : s.num < step
                  ? "text-ink-soft border-transparent hover:text-gold cursor-pointer"
                  : "text-ink-soft/60 border-transparent cursor-default"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14 items-start">
          {/* Left Column */}
          <div>
            {step === 1 && (
              <form onSubmit={handleDetailsSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="wa-name"
                    className="block text-[12px] text-ink mb-2"
                  >
                    Your name *
                  </label>
                  <input
                    id="wa-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your full name"
                    className="w-full border border-line rounded-[4px] bg-white px-4 py-3.5 text-[14px] outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-phone"
                    className="block text-[12px] text-ink mb-2"
                  >
                    Your WhatsApp number *
                  </label>
                  <input
                    id="wa-phone"
                    type="tel"
                    required
                    value={form.whatsapp}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, whatsapp: e.target.value }))
                    }
                    placeholder="10-digit mobile number or +91..."
                    className="w-full border border-line rounded-[4px] bg-white px-4 py-3.5 text-[14px] outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-city"
                    className="block text-[12px] text-ink mb-2"
                  >
                    Your city *
                  </label>
                  <input
                    id="wa-city"
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, city: e.target.value }))
                    }
                    placeholder="Where will your piece find you?"
                    className="w-full border border-line rounded-[4px] bg-white px-4 py-3.5 text-[14px] outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-fulfillment"
                    className="block text-[12px] text-ink mb-2"
                  >
                    How would you like your order?
                  </label>
                  <select
                    id="wa-fulfillment"
                    value={form.fulfillment}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        fulfillment: e.target.value as CheckoutForm["fulfillment"],
                      }))
                    }
                    className="w-full border border-line rounded-[4px] bg-white px-4 py-3.5 text-[14px] outline-none focus:border-gold"
                  >
                    <option value="Store pickup">Store pickup</option>
                    <option value="Home delivery">Home delivery</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="wa-date"
                    className="block text-[12px] text-ink mb-2"
                  >
                    Occasion date (optional)
                  </label>
                  <input
                    id="wa-date"
                    type="date"
                    value={form.occasionDate}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        occasionDate: e.target.value,
                      }))
                    }
                    className="w-full border border-line rounded-[4px] bg-white px-4 py-3.5 text-[14px] outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="wa-notes"
                    className="block text-[12px] text-ink mb-2"
                  >
                    A little about your vision (optional)
                  </label>
                  <textarea
                    id="wa-notes"
                    rows={4}
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="Your preferred fit, special details, or occasion..."
                    className="w-full border border-line rounded-[4px] bg-white px-4 py-3.5 text-[14px] outline-none focus:border-gold resize-y"
                  />
                </div>

                <label className="flex items-start gap-3 text-[12px] text-ink-soft leading-[1.6] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={form.agreed}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, agreed: e.target.checked }))
                    }
                    className="mt-1 w-4 h-4 accent-[#2D4B3E] shrink-0 cursor-pointer"
                  />
                  <span>
                    I agree to share these details with {STORE_CONFIG.name}{" "}
                    through WhatsApp. I understand my order and final quote need
                    boutique confirmation.{" "}
                    <Link
                      href="/privacy"
                      className="underline hover:text-ink transition-colors"
                    >
                      Privacy details
                    </Link>
                  </span>
                </label>

                {error && (
                  <p role="alert" className="text-[13px] text-[#B42318]">
                    {error}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.18em] uppercase font-medium px-8 py-4 rounded-[4px] bg-ink text-cream hover:bg-[#443d36] transition-colors cursor-pointer"
                  >
                    Review Your Order
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <div className="bg-white border border-line rounded-[8px] p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-serif text-[26px] text-ink mb-1">
                    Review your details
                  </h2>
                  <p className="text-[13px] text-ink-soft">
                    Confirm everything looks right before opening WhatsApp.
                  </p>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px] border-y border-line py-5">
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1">
                      Name
                    </dt>
                    <dd className="text-ink font-medium">{form.name}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1">
                      WhatsApp
                    </dt>
                    <dd className="text-ink font-medium">{form.whatsapp}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1">
                      City
                    </dt>
                    <dd className="text-ink font-medium">{form.city}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1">
                      Order Preference
                    </dt>
                    <dd className="text-ink font-medium">{form.fulfillment}</dd>
                  </div>
                  {form.occasionDate && (
                    <div>
                      <dt className="text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1">
                        Occasion Date
                      </dt>
                      <dd className="text-ink font-medium">
                        {form.occasionDate}
                      </dd>
                    </div>
                  )}
                  {form.notes && (
                    <div className="sm:col-span-2">
                      <dt className="text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1">
                        Notes
                      </dt>
                      <dd className="text-ink">{form.notes}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center justify-center text-[12px] tracking-[0.16em] uppercase font-medium px-6 py-3.5 rounded-[4px] border border-ink text-ink hover:bg-ink hover:text-cream transition-colors cursor-pointer"
                  >
                    ← Edit Details
                  </button>
                  <button
                    type="button"
                    onClick={handleSendToWhatsApp}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.16em] uppercase font-medium px-7 py-3.5 rounded-[4px] bg-[#2D4B3E] text-white hover:bg-[#233B30] transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon />
                    Continue in WhatsApp
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white border border-line rounded-[8px] p-7 sm:p-10 text-center space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#2D4B3E] text-white grid place-items-center mx-auto">
                  <WhatsAppIcon />
                </div>
                <h2 className="font-serif text-[28px] text-ink">
                  Ready to continue in WhatsApp
                </h2>
                <p className="text-[14px] text-ink-soft max-w-[440px] mx-auto leading-[1.7]">
                  Your bag summary and preferences have been prepared for{" "}
                  {STORE_CONFIG.name}. If WhatsApp didn&rsquo;t open
                  automatically, use the button below.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={whatsappCheckoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.16em] uppercase font-medium px-7 py-3.5 rounded-[4px] bg-[#2D4B3E] text-white hover:bg-[#233B30] transition-colors"
                  >
                    <WhatsAppIcon />
                    Open WhatsApp
                  </a>
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center text-[12px] tracking-[0.16em] uppercase font-medium px-7 py-3.5 rounded-[4px] border border-ink text-ink hover:bg-ink hover:text-cream transition-colors"
                  >
                    Keep Exploring
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary */}
          <aside className="bg-cream rounded-[8px] p-7 sm:p-9 lg:sticky lg:top-[110px]">
            <h2 className="font-serif text-[26px] sm:text-[28px] text-ink mb-6">
              Your order summary
            </h2>

            <div className="space-y-4 pb-5 border-b border-line">
              {orderLines.map((item) => (
                <div
                  key={`${item.name}-${item.color}-${item.size}`}
                  className="flex justify-between items-start gap-4 text-[14px]"
                >
                  <div>
                    <div className="text-ink font-medium">{item.name}</div>
                    <div className="text-[12px] text-ink-soft mt-0.5">
                      {item.color} · Size {item.size} · Qty {item.qty}
                    </div>
                  </div>
                  <span className="text-[13px] text-ink-soft whitespace-nowrap">
                    Price on request
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-between items-center gap-2 py-5 text-[14px]">
              <span className="text-ink font-medium">Pricing</span>
              <span className="text-ink font-medium text-right">
                Price on request (via WhatsApp)
              </span>
            </div>

            <p className="text-[12px] text-ink-soft leading-[1.65] mb-6">
              Delivery, custom details, and applicable offers are confirmed in
              your final quote. Your complete bag and preferences will be
              included in the WhatsApp message.
            </p>

            <Link
              href="/cart"
              className="inline-flex items-center text-[13px] text-ink border-b border-line hover:border-gold pb-1 transition-colors"
            >
              Edit your bag
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
