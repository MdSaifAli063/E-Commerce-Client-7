import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: "Clear shipping and 7-day easy returns policies at Skanda Fashion.",
};

export default function ShippingPage() {
  return (
    <>
      <PageHero
        eyebrow="Help Centre"
        title="Shipping & Returns"
        blurb="Clear policies, zero fine print."
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="max-w-[760px] text-ink-soft text-[15px]">
            <h3 className="font-serif text-ink text-[22px] mt-0 mb-3">
              Shipping
            </h3>
            <ul className="mb-3.5 ml-5 list-disc space-y-2">
              <li>
                <b className="text-ink font-medium">Dispatch:</b> Within 24–48
                hours from our Kengeri Satellite Town, Bengaluru store
              </li>
              <li>
                <b className="text-ink font-medium">Standard:</b> 3–6 business
                days · FREE above ₹999, else ₹99
              </li>
              <li>
                <b className="text-ink font-medium">Express:</b> 1–3 business
                days · ₹149 flat
              </li>
              <li>
                <b className="text-ink font-medium">COD:</b> Available pan-India
                on orders up to ₹10,000
              </li>
              <li>
                <b className="text-ink font-medium">Tracking:</b> Sent via SMS,
                WhatsApp and email on dispatch
              </li>
            </ul>

            <h3
              id="returns"
              className="font-serif text-ink text-[22px] mt-[34px] mb-3"
            >
              Returns &amp; Exchanges
            </h3>
            <ul className="mb-3.5 ml-5 list-disc space-y-2">
              <li>7-day window from date of delivery</li>
              <li>
                Items must be unused, unwashed, with tags and original packaging
              </li>
              <li>
                Refunds to original payment method within 5–7 business days of
                pickup
              </li>
              <li>Exchanges for a different size ship free</li>
              <li>Sale and customised items: exchange-only</li>
            </ul>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              How To Initiate
            </h3>
            <p>
              Write to skandafashion666@gmail.com with your order number, or call +91 9187223929
              (Mon–Sat, 10 AM – 7 PM). Our courier partner will pick up
              from your doorstep — no printing, no post office queues.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
