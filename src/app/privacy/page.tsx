import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Skanda Fashion Privacy Policy — how we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        blurb="Last updated: January 2026"
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto">
          <div className="max-w-[760px] text-ink-soft text-[15px]">
            <h3 className="font-serif text-ink text-[22px] mt-0 mb-3">
              1. Information We Collect
            </h3>
            <p className="mb-3.5">
              When you shop with Skanda Fashion, we collect your name, contact details,
              delivery address and order history. Payment information is
              processed by PCI-DSS compliant gateways and is never stored on our
              servers.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              2. How We Use It
            </h3>
            <ul className="mb-3.5 ml-5 list-disc space-y-2">
              <li>To process, fulfil and deliver your orders</li>
              <li>To share order updates via SMS, WhatsApp and email</li>
              <li>To personalise recommendations (only with your consent)</li>
              <li>
                To improve our products and services through anonymised
                analytics
              </li>
            </ul>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              3. Sharing
            </h3>
            <p className="mb-3.5">
              We share data only with delivery partners, payment processors and
              legal authorities where required by law. We never sell your
              personal information.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              4. Your Rights
            </h3>
            <p className="mb-3.5">
              You may request access, correction or deletion of your data at any
              time by writing to skandafashion666@gmail.com. Cookie preferences can be
              managed in your browser settings.
            </p>

            <h3 className="font-serif text-ink text-[22px] mt-[34px] mb-3">
              5. Security
            </h3>
            <p>
              All traffic is encrypted with TLS 1.3. Our demo storefront stores
              cart and wishlist data locally in your browser (localStorage) — it
              never leaves your device.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
