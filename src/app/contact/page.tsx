"use client";

import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const { showToast } = useStore();

  return (
    <>
      <PageHero
        eyebrow="We’d Love To Hear From You"
        title="Contact Us"
        blurb="Questions about an order, a fit, or a fabric? Write to us — a real human replies within 24 hours."
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-11 items-start">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                showToast("Thank you — we’ll be in touch within 24 hours.");
                e.currentTarget.reset();
              }}
              className="bg-white border border-line rounded-[10px] p-7"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
                <div>
                  <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                    Name *
                  </label>
                  <input
                    required
                    placeholder="Your name"
                    className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
                <div>
                  <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                    Phone
                  </label>
                  <input
                    placeholder="98765 43210"
                    className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                    Subject *
                  </label>
                  <select
                    required
                    defaultValue=""
                    className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                  >
                    <option value="">Choose a topic</option>
                    <option>Order Support</option>
                    <option>Returns &amp; Exchange</option>
                    <option>Size &amp; Fit</option>
                    <option>Collaboration</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={5}
                  required
                  placeholder="How can we help?"
                  className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all cursor-pointer"
              >
                Send Message
              </button>
            </form>

            <div>
              {[
                {
                  title: "Customer Support",
                  line1: "care@avanya.in",
                  line2: "Replies within 24 hours, 7 days a week",
                  icon: (
                    <>
                      <path d="M4 6h16v12H4z" />
                      <path d="M4 7l8 6 8-6" />
                    </>
                  ),
                },
                {
                  title: "Phone",
                  line1: "+91 98765 43210",
                  line2: "Mon–Sat, 10 AM – 7 PM IST",
                  icon: (
                    <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  ),
                },
                {
                  title: "Business Hours",
                  line1: "Monday – Saturday: 10 AM – 7 PM",
                  line2: "Sunday: Closed (we’re at the loom)",
                  icon: (
                    <>
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 3" />
                    </>
                  ),
                },
                {
                  title: "Flagship Studio",
                  line1: "14, Pearl Courtyard, C-Scheme,",
                  line2: "Jaipur, Rajasthan 302001",
                  icon: (
                    <>
                      <path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2" />
                    </>
                  ),
                },
              ].map((card) => (
                <Reveal key={card.title}>
                  <div className="bg-cream rounded-[10px] p-[30px] mb-4">
                    <h4 className="font-serif text-[17px] mb-2 flex items-center gap-2.5">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-[18px] h-[18px] stroke-gold fill-none"
                        strokeWidth={1.6}
                      >
                        {card.icon}
                      </svg>
                      {card.title}
                    </h4>
                    <p className="text-[14px] text-ink-soft">
                      {card.line1}
                      <br />
                      {card.line2}
                    </p>
                  </div>
                </Reveal>
              ))}

              <div
                className="rounded-[10px] overflow-hidden h-[240px] relative grid place-items-center text-ink-soft text-[12px] tracking-[0.24em] uppercase mt-2"
                style={{
                  background: "linear-gradient(135deg, #EDE3D3, #E2D4BC)",
                }}
              >
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                />
                <span className="relative z-10">
                  Map · Avanya Studio, Jaipur
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
