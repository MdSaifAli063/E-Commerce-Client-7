"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { byId } from "@/data/catalog";
import type { CartItem, OrderRecord, Product } from "@/types";

interface StoreContextValue {
  cartItems: CartItem[];
  wishItems: number[];
  lastOrder: OrderRecord | null;
  couponRate: number;
  couponCode: string;
  hydrated: boolean;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMobileNavOpen: boolean;
  quickViewProduct: Product | null;
  isSizeGuideOpen: boolean;
  toastMessage: string | null;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setSizeGuideOpen: (open: boolean) => void;
  closeAllOverlays: () => void;
  showToast: (msg: string) => void;
  addToCart: (
    id: number,
    size: string,
    color: string,
    qty?: number,
    openDrawer?: boolean
  ) => void;
  buyDefault: (id: number) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeFromCart: (index: number) => void;
  moveToWishlist: (index: number) => void;
  toggleWish: (id: number) => void;
  inWish: (id: number) => boolean;
  cartSubtotal: () => number;
  cartCount: number;
  applyCoupon: (code: string) => boolean;
  clearCoupon: () => void;
  saveOrder: (order: OrderRecord) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishItems, setWishItems] = useState<number[]>([]);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [couponRate, setCouponRate] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setCartOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [isSizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      setCartItems(readStorage<CartItem[]>("av_cart", []));
      setWishItems(readStorage<number[]>("av_wish", []));
      setLastOrder(readStorage<OrderRecord | null>("av_order", null));
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("av_cart", JSON.stringify(cartItems));
  }, [cartItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("av_wish", JSON.stringify(wishItems));
  }, [wishItems, hydrated]);

  useEffect(() => {
    const anyOverlayOpen =
      isCartOpen ||
      isSearchOpen ||
      isMobileNavOpen ||
      quickViewProduct !== null ||
      isSizeGuideOpen;
    document.body.style.overflow = anyOverlayOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [
    isCartOpen,
    isSearchOpen,
    isMobileNavOpen,
    quickViewProduct,
    isSizeGuideOpen,
  ]);

  const closeAllOverlays = useCallback(() => {
    setCartOpen(false);
    setSearchOpen(false);
    setMobileNavOpen(false);
    setQuickViewProduct(null);
    setSizeGuideOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAllOverlays();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAllOverlays]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 2400);
  }, []);

  const addToCart = useCallback(
    (
      id: number,
      size: string,
      color: string,
      qty = 1,
      openDrawer = true
    ) => {
      const product = byId(id);
      if (!product) return;
      setCartItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.id === id && i.size === size && i.color === color
        );
        if (idx > -1) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: next[idx].qty + qty };
          return next;
        }
        return [...prev, { id, size, color, qty }];
      });
      showToast(`${product.name} added to bag`);
      if (openDrawer) setCartOpen(true);
    },
    [showToast]
  );

  const buyDefault = useCallback(
    (id: number) => {
      const product = byId(id);
      if (!product) return;
      addToCart(id, product.sizes[0], product.colors[0].name, 1, true);
    },
    [addToCart]
  );

  const updateCartQty = useCallback((index: number, delta: number) => {
    setCartItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (index: number) => {
      setCartItems((prev) => {
        const target = prev[index];
        const product = target ? byId(target.id) : undefined;
        if (product) showToast(`${product.name} removed`);
        return prev.filter((_, i) => i !== index);
      });
    },
    [showToast]
  );

  const moveToWishlist = useCallback(
    (index: number) => {
      const target = cartItems[index];
      if (!target) return;
      setWishItems((prev) =>
        prev.includes(target.id) ? prev : [...prev, target.id]
      );
      setCartItems((prev) => prev.filter((_, i) => i !== index));
      showToast("Moved to wishlist");
    },
    [cartItems, showToast]
  );

  const toggleWish = useCallback(
    (id: number) => {
      setWishItems((prev) => {
        const exists = prev.includes(id);
        showToast(exists ? "Removed from wishlist" : "Added to wishlist");
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const inWish = useCallback(
    (id: number) => wishItems.includes(id),
    [wishItems]
  );

  const cartSubtotal = useCallback(() => {
    return cartItems.reduce((sum, item) => {
      const p = byId(item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
  }, [cartItems]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const applyCoupon = useCallback(
    (rawCode: string) => {
      const normalized = rawCode.trim().toUpperCase();
      if (normalized === "XMAS30") {
        setCouponRate(0.3);
        setCouponCode(normalized);
        showToast("Christmas coupon applied — 30% off");
        return true;
      }
      if (normalized === "SKANDA15") {
        setCouponRate(0.15);
        setCouponCode(normalized);
        showToast("Coupon applied — 15% off");
        return true;
      }
      if (normalized === "SKANDA10") {
        setCouponRate(0.1);
        setCouponCode(normalized);
        showToast("Coupon applied — 10% off");
        return true;
      }
      setCouponRate(0);
      setCouponCode("");
      showToast("Invalid coupon code");
      return false;
    },
    [showToast]
  );

  const clearCoupon = useCallback(() => {
    setCouponRate(0);
    setCouponCode("");
  }, []);

  const saveOrder = useCallback((order: OrderRecord) => {
    setLastOrder(order);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("av_order", JSON.stringify(order));
    }
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        wishItems,
        lastOrder,
        couponRate,
        couponCode,
        hydrated,
        isCartOpen,
        isSearchOpen,
        isMobileNavOpen,
        quickViewProduct,
        isSizeGuideOpen,
        toastMessage,
        setCartOpen,
        setSearchOpen,
        setMobileNavOpen,
        setQuickViewProduct,
        setSizeGuideOpen,
        closeAllOverlays,
        showToast,
        addToCart,
        buyDefault,
        updateCartQty,
        removeFromCart,
        moveToWishlist,
        toggleWish,
        inWish,
        cartSubtotal,
        cartCount,
        applyCoupon,
        clearCoupon,
        saveOrder,
        clearCart,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
