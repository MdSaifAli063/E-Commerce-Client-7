import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PageHero } from "@/components/PageHero";
import { FAQS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Skanda Fashions festival offers, sizing, shipping, returns, Cash on Delivery, and our Kengeri Satellite Town, Bengaluru store.",
  alternates: {
    canonical: "/faq",
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <PageHero
        eyebrow="Help Centre"
        title="Frequently Asked Questions"
        blurb="Everything you need to know about orders, fits, fabrics and care."
      />
      <section id="size-guide" className="pt-[50px] pb-16 md:pb-[88px]">
        <FaqAccordion />
      </section>
    </>
  );
}
