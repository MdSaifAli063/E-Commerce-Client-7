"use client";

import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { FAQS } from "@/data/catalog";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="w-[min(820px,92%)] mx-auto">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <Reveal key={item.q}>
            <div className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full flex justify-between items-center py-[22px] px-1 font-serif text-[19px] text-left hover:text-gold transition-colors cursor-pointer"
              >
                <span>{item.q}</span>
                <span
                  className={`text-[22px] text-gold transition-transform duration-350 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-450 ease-[cubic-bezier(0.22,0.61,0.36,1)] text-ink-soft text-[15px] ${
                  isOpen ? "max-h-[300px]" : "max-h-0"
                }`}
              >
                <div className="px-1 pb-6 max-w-[760px]">{item.a}</div>
              </div>
            </div>
          </Reveal>
        );
      })}

      <Reveal className="text-center mt-[50px]">
        <p className="text-ink-soft mb-4">Still have a question?</p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all"
        >
          Contact Us
        </Link>
      </Reveal>
    </div>
  );
}
