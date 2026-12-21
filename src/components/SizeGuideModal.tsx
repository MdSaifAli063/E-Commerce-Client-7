"use client";

import { useStore } from "@/context/StoreContext";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export function SizeGuideModal() {
  const { isSizeGuideOpen, setSizeGuideOpen } = useStore();

  return (
    <div
      className={`fixed inset-0 z-[500] grid place-items-center p-5 ${
        isSizeGuideOpen ? "pointer-events-auto" : "pointer-events-none"
      }`}
      aria-hidden={!isSizeGuideOpen}
    >
      <div
        onClick={() => setSizeGuideOpen(false)}
        className={`absolute inset-0 bg-ink/50 transition-opacity duration-300 ${
          isSizeGuideOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`relative bg-white rounded-[14px] max-w-[560px] w-full max-h-[88vh] overflow-y-auto transition-all duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
          isSizeGuideOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-[26px]"
        }`}
      >
        <button
          type="button"
          onClick={() => setSizeGuideOpen(false)}
          aria-label="Close size guide"
          className="absolute top-3.5 right-3.5 z-10 w-[38px] h-[38px] rounded-full bg-white grid place-items-center shadow-boutique-sm hover:bg-cream transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[18px] h-[18px] stroke-ink fill-none"
            strokeWidth={1.6}
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="p-8 sm:p-10">
          <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
            Size Guide
          </div>
          <h3 className="font-serif text-[26px] mt-2.5 mb-5">
            Find Your Perfect Fit
          </h3>
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr className="bg-cream">
                <th className="p-3 text-left font-medium">Size</th>
                <th className="p-3 text-left font-medium">Bust (in)</th>
                <th className="p-3 text-left font-medium">Waist (in)</th>
                <th className="p-3 text-left font-medium">Hip (in)</th>
              </tr>
            </thead>
            <tbody>
              {SIZES.map((s, i) => (
                <tr key={s} className="border-b border-line">
                  <td className="px-3 py-[11px] font-medium">{s}</td>
                  <td className="px-3 py-[11px]">{32 + i * 2}</td>
                  <td className="px-3 py-[11px]">{26 + i * 2}</td>
                  <td className="px-3 py-[11px]">{34 + i * 2}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-[13px] text-ink-soft mt-4">
            Sarees are free size with an adjustable blouse. Between sizes? We
            recommend sizing up for a relaxed drape.
          </p>
        </div>
      </div>
    </div>
  );
}
