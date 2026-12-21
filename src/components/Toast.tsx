"use client";

import { useStore } from "@/context/StoreContext";

export function Toast() {
  const { toastMessage } = useStore();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-[26px] left-1/2 -translate-x-1/2 bg-ink text-cream px-[26px] py-[14px] rounded-[30px] text-[13px] tracking-[0.06em] z-[600] flex gap-2.5 items-center shadow-boutique transition-transform duration-450 ease-[cubic-bezier(0.22,0.61,0.36,1)] pointer-events-none ${
        toastMessage ? "translate-y-0" : "translate-y-24"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 stroke-gold fill-none shrink-0"
        strokeWidth={2}
      >
        <path d="M4 12.5l5 5L20 6.5" />
      </svg>
      <span>{toastMessage ?? ""}</span>
    </div>
  );
}
