"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import {
  CATEGORY_LABELS,
  fmt,
  IMG_BASE,
  off,
  starStr,
} from "@/data/catalog";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductDetailViewProps {
  product: Product;
  related: Product[];
  thumbs: string[];
}

const REVIEWS = [
  {
    author: "Aishwarya R.",
    city: "Bengaluru",
    text: "The drape falls like a dream. Wore it to my sister’s sangeet and got asked about it all evening.",
  },
  {
    author: "Meera K.",
    city: "Mumbai",
    text: "Beautiful finish, true to pictures. The colour is exactly the soft ivory I hoped for.",
  },
  {
    author: "Sana P.",
    city: "Delhi",
    text: "Quality is exceptional for the price. Sizing was accurate and delivery came two days early.",
  },
];

const TAB_TITLES = [
  "Product Details",
  "Fabric & Care",
  "Shipping Information",
  "Returns & Exchange",
  "Customer Reviews",
];

export function ProductDetailView({
  product,
  related,
  thumbs,
}: ProductDetailViewProps) {
  const router = useRouter();
  const { addToCart, toggleWish, inWish, setSizeGuideOpen } = useStore();

  const [activeImg, setActiveImg] = useState(product.img);
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState("center");
  const [isZoomed, setIsZoomed] = useState(false);

  const wished = inWish(product.id);
  const discount = off(product);
  const categoryHref =
    product.cat === "accessories" ? "/shop?cat=accessories" : `/${product.cat}`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  return (
    <section className="pt-11 pb-16 md:pb-[88px]">
      <div className="w-[min(1280px,92%)] mx-auto">
        <div className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-3.5">
          <Link href="/" className="hover:text-gold transition-colors">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/shop" className="hover:text-gold transition-colors">
            Shop
          </Link>{" "}
          /{" "}
          <Link
            href={categoryHref}
            className="hover:text-gold transition-colors"
          >
            {CATEGORY_LABELS[product.cat]}
          </Link>{" "}
          / {product.name}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1.05fr_1fr] gap-[clamp(30px,5vw,70px)] items-start">
          {/* Gallery */}
          <div className="md:sticky md:top-[110px]">
            <div
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => {
                setIsZoomed(false);
                setZoomOrigin("center");
              }}
              className="relative rounded-[10px] overflow-hidden aspect-[3/4] bg-beige cursor-zoom-in"
            >
              <Image
                src={`${IMG_BASE}${activeImg}`}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ transformOrigin: zoomOrigin }}
                className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                  isZoomed ? "scale-190" : "scale-100"
                }`}
              />
            </div>

            <div className="flex gap-3 mt-3">
              {thumbs.map((t, i) => (
                <button
                  key={`${t}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(t)}
                  aria-label={`View image ${i + 1}`}
                  className={`relative w-[76px] h-24 rounded-[8px] overflow-hidden border bg-beige transition-colors cursor-pointer ${
                    activeImg === t ? "border-gold" : "border-transparent"
                  }`}
                >
                  <Image
                    src={`${IMG_BASE}${t}`}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    sizes="76px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
              {product.sub}
            </div>
            <h1 className="font-serif text-[clamp(28px,3.4vw,40px)] mt-2 mb-2.5">
              {product.name}
            </h1>

            <div className="flex items-center gap-3.5 mb-4 text-[13px] text-ink-soft">
              <span className="text-gold tracking-[2px]">
                {starStr(product.rating)}
              </span>
              <span>
                <b className="text-ink font-medium">{product.rating}</b> ·{" "}
                {product.reviews} reviews
              </span>
              <span className="text-gold">·</span>
              <span>{product.isNew ? "New Arrival" : "In Stock"}</span>
            </div>

            <div className="text-[26px] font-medium mt-3.5 mb-1">
              {fmt(product.price)}
              <s className="text-[17px] text-ink-soft font-light ml-2.5">
                {fmt(product.mrp)}
              </s>
              <span className="text-[14px] text-gold ml-2.5">
                {discount}% OFF
              </span>
            </div>
            <div className="text-[12px] text-ink-soft mb-[22px]">
              MRP inclusive of all taxes
            </div>

            {/* Color */}
            <div className="text-[11px] tracking-[0.22em] uppercase font-medium mt-5 mb-2.5 flex justify-between items-center">
              <span>
                Colour —{" "}
                <span className="text-ink-soft tracking-[0.04em] normal-case font-light">
                  {selectedColor}
                </span>
              </span>
            </div>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  aria-label={`Select colour ${c.name}`}
                  onClick={() => setSelectedColor(c.name)}
                  style={{ backgroundColor: c.hex }}
                  className={`w-[30px] h-[30px] rounded-full border border-line cursor-pointer transition-all ${
                    selectedColor === c.name
                      ? "ring-2 ring-ink ring-offset-2"
                      : ""
                  }`}
                />
              ))}
            </div>

            {/* Size */}
            <div className="text-[11px] tracking-[0.22em] uppercase font-medium mt-5 mb-2.5 flex justify-between items-center">
              <span>Size</span>
              {product.sizes.length > 1 && (
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[11px] tracking-[0.14em] uppercase text-gold border-b border-gold cursor-pointer"
                >
                  Size Guide
                </button>
              )}
            </div>
            <div className="flex gap-2.5 flex-wrap">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`min-w-[48px] px-3.5 py-2.5 border rounded-[6px] text-[13px] text-center cursor-pointer transition-colors ${
                    selectedSize === s
                      ? "bg-ink text-cream border-ink"
                      : "bg-white border-line hover:border-ink"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Quantity */}
            <div className="text-[11px] tracking-[0.22em] uppercase font-medium mt-5 mb-2.5">
              Quantity
            </div>
            <div className="inline-flex items-center border border-line rounded-[6px] overflow-hidden">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-[42px] h-12 text-[18px] hover:bg-cream transition-colors cursor-pointer"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-11 text-center font-medium">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(9, q + 1))}
                className="w-[42px] h-12 text-[18px] hover:bg-cream transition-colors cursor-pointer"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            {/* CTAs */}
            <div className="flex gap-3 mt-7 mb-[18px] flex-wrap">
              <button
                type="button"
                onClick={() =>
                  addToCart(product.id, selectedSize, selectedColor, qty, true)
                }
                className="flex-1 min-w-[160px] inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] transition-all cursor-pointer"
              >
                Add to Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, selectedSize, selectedColor, qty, false);
                  router.push("/checkout");
                }}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-gold text-white hover:bg-gold-hover transition-all cursor-pointer"
              >
                Buy Now
              </button>
              <button
                type="button"
                onClick={() => toggleWish(product.id)}
                aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
                className="w-[52px] h-[52px] border border-line rounded-[6px] grid place-items-center hover:border-gold transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 ${
                    wished ? "fill-gold stroke-gold" : "fill-none stroke-ink"
                  }`}
                  strokeWidth={1.6}
                >
                  <path d="M12 21s-7.5-4.7-10-9.3C.3 8.4 2.6 4.5 6.4 4.5c2.2 0 3.9 1.2 5.6 3.4 1.7-2.2 3.4-3.4 5.6-3.4 3.8 0 6.1 3.9 4.4 7.2C19.5 16.3 12 21 12 21z" />
                </svg>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex gap-[22px] flex-wrap mt-[22px] pt-[22px] border-t border-line text-[12px] text-ink-soft tracking-[0.04em]">
              <div className="flex items-center gap-[9px]">
                <svg
                  viewBox="0 0 24 24"
                  className="w-[18px] h-[18px] stroke-gold fill-none"
                  strokeWidth={1.5}
                >
                  <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
                  <circle cx="7" cy="17" r="1.6" />
                  <circle cx="17" cy="17" r="1.6" />
                </svg>
                Free shipping over ₹999
              </div>
              <div className="flex items-center gap-[9px]">
                <svg
                  viewBox="0 0 24 24"
                  className="w-[18px] h-[18px] stroke-gold fill-none"
                  strokeWidth={1.5}
                >
                  <path d="M4 12.5l5 5L20 6.5" />
                </svg>
                7-day easy returns
              </div>
              <div className="flex items-center gap-[9px]">
                <svg
                  viewBox="0 0 24 24"
                  className="w-[18px] h-[18px] stroke-gold fill-none"
                  strokeWidth={1.5}
                >
                  <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
                </svg>
                Secure checkout
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-[70px]">
          <div className="flex gap-1.5 border-b border-line overflow-x-auto no-scrollbar">
            {TAB_TITLES.map((title, idx) => (
              <button
                key={title}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`text-[12px] tracking-[0.18em] uppercase px-5 py-3.5 border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === idx
                    ? "text-ink border-gold"
                    : "text-ink-soft border-transparent hover:text-ink"
                }`}
              >
                {title}
              </button>
            ))}
          </div>

          <div className="py-[30px] px-1 text-ink-soft text-[15px] max-w-[820px]">
            {activeTab === 0 && (
              <div>
                <p>{product.desc}</p>
                <ul className="ml-[18px] mt-4 list-disc space-y-1.5">
                  <li>
                    Category: {CATEGORY_LABELS[product.cat]} — {product.sub}
                  </li>
                  <li>Fabric: {product.fabric}</li>
                  <li>Occasion: {product.occasion}</li>
                  <li>SKU: AV-{String(product.id).padStart(4, "0")}</li>
                  <li>
                    Net quantity: 1 piece
                    {product.cat === "sarees" ? " + blouse piece" : ""}
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 1 && (
              <div>
                <p>
                  <b className="text-ink font-medium">Fabric:</b> Premium{" "}
                  {product.fabric}, sourced from certified artisan clusters.
                </p>
                <p className="mt-2">
                  <b className="text-ink font-medium">Care:</b> Dry clean
                  recommended for first wash. For machine wash, use a gentle
                  cycle with mild detergent in cold water. Dry in shade and iron
                  on low heat. Store sarees and delicate embroidery wrapped in
                  muslin.
                </p>
              </div>
            )}

            {activeTab === 2 && (
              <p>
                Orders are dispatched within 24–48 hours from our Jaipur studio.
                Standard delivery takes 3–6 business days across India; express
                delivery takes 1–3 business days. Shipping is complimentary on
                orders above ₹999 (standard). You will receive tracking details
                on SMS, WhatsApp and email.
              </p>
            )}

            {activeTab === 3 && (
              <p>
                Not the perfect fit? We offer a 7-day easy return and exchange
                policy on all unused items with tags intact. Refunds are
                processed to the original payment method within 5–7 business
                days after pickup. Sale items and customised pieces are
                exchange-only.
              </p>
            )}

            {activeTab === 4 && (
              <div>
                {REVIEWS.map((r) => (
                  <div key={r.author} className="border-b border-line py-5">
                    <span className="text-gold tracking-[2px] text-[13px]">
                      {starStr(5)}
                    </span>
                    <h5 className="font-sans text-[14px] font-medium text-ink mt-1.5">
                      {r.author} — {r.city}
                    </h5>
                    <p className="mt-1.5">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20">
            <div className="text-center mb-12">
              <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
                Complete The Look
              </div>
              <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5">
                You May Also Like
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[20px_12px] sm:gap-[26px_22px]">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
