import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for shopping with Skanda Fashion.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        blurb="Last updated: January 2026"
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="max-w-[760px] text-ink-soft text-[15px]">
            <h3 className="font-serif text-ink text-[22px] mt-0 mb-3">
              1. General
            </h3>
            <p className="mb-3.5">
              By accessing Skanda Fashion you agree to these terms. Skanda Fashion reserves
              the right to update prices, promotions and policies without prior
              notice.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              2. Products &amp; Pricing
            </h3>
            <p className="mb-3.5">
              All prices are in Indian Rupees and inclusive of GST. We
              photograph products in natural light; minor colour variation is
              inherent to handloom and hand-dyed fabrics and is not a defect.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              3. Orders
            </h3>
            <p className="mb-3.5">
              An order is confirmed once payment is authorised (or COD is
              verified). We may cancel orders in cases of stock unavailability or
              pricing errors, with a full refund.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              4. Returns
            </h3>
            <p className="mb-3.5">
              7-day returns/exchanges apply to unused items with tags intact. See
              our Shipping &amp; Returns page for full details.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              5. Intellectual Property
            </h3>
            <p className="mb-3.5">
              All content — imagery, text, designs and the Skanda Fashion mark — is the
              property of Skanda Fashion and may not be reproduced without written
              permission.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              6. Demonstration Notice
            </h3>
            <p>
              This storefront is a design demonstration. No real transactions
              are processed and no orders are fulfilled.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
