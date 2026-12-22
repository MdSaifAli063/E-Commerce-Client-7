"use client";

import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { useStore } from "@/context/StoreContext";

export default function AccountPage() {
  const { showToast } = useStore();

  return (
    <>
      <PageHero
        eyebrow="Members"
        title="My Account"
        blurb="Sign in to track orders, manage your wishlist and check out faster."
      />
      <section className="pt-[50px] pb-16 md:pb-[88px]">
        <div className="w-[min(1280px,92%)] mx-auto max-w-[460px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              showToast("Welcome back to Skanda Fashion ✦");
            }}
            className="bg-white border border-line rounded-[10px] p-7"
          >
            <div className="mb-3.5">
              <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
              />
            </div>
            <div className="mb-5">
              <label className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full border border-line rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none focus:border-gold"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all cursor-pointer"
            >
              Sign In
            </button>
            <p className="text-center text-[13px] text-ink-soft mt-4">
              New to Skanda Fashion?{" "}
              <Link
                href="/contact"
                className="text-gold border-b border-gold"
              >
                Create an account
              </Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
