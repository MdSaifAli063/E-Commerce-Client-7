export interface FestivalPromotion {
  id: string;
  name: string;
  heading: string;
  subtitle: string;
  bannerImage: string;
  active: boolean;
  /** Optional ISO date string (YYYY-MM-DD) */
  startDate?: string;
  /** Optional ISO date string (YYYY-MM-DD) */
  endDate?: string;
}

export interface FestiveOfferCard {
  id: string;
  category: string;
  discount: string;
  subtitle: string;
  img: string;
  href: string;
}

export interface ShopCollectionLink {
  name: string;
  href: string;
}

/**
 * DEFAULT (YEAR-ROUND) PROMOTION COPY
 * Displayed automatically whenever no individual festival below is active.
 */
export const DEFAULT_FESTIVE_PROMO = {
  eyebrow: "FESTIVAL OFFER · UP TO 30% OFF",
  heading: "FESTIVE FASHION SALE",
  subtitle: "Celebrate Every Festival with Style and Elegance.",
  highlight: "UP TO 30% OFF",
} as const;

/**
 * CONFIGURABLE FESTIVAL PROMOTIONS
 * Set `active: true` on ONE festival at a time (optionally with startDate/endDate)
 * to switch the homepage banner copy dynamically throughout the year.
 */
export const FESTIVAL_PROMOTIONS: FestivalPromotion[] = [
  {
    id: "diwali",
    name: "Diwali",
    heading: "DIWALI FESTIVE SALE",
    subtitle: "Celebrate Diwali with Timeless Elegance.",
    bannerImage: "ethnic4.jpg",
    active: false,
  },
  {
    id: "eid",
    name: "Eid",
    heading: "EID FESTIVE COLLECTION",
    subtitle: "Celebrate Eid in Style.",
    bannerImage: "saree4.jpg",
    active: false,
  },
  {
    id: "ugadi",
    name: "Ugadi",
    heading: "UGADI SPECIAL OFFERS",
    subtitle: "Welcome New Beginnings with Beautiful Fashion.",
    bannerImage: "saree2.jpg",
    active: false,
  },
  {
    id: "sankranti",
    name: "Sankranti",
    heading: "SANKRANTI FESTIVE EDIT",
    subtitle: "Celebrate Harvest Season in Graceful Tradition.",
    bannerImage: "ethnic2.jpg",
    active: false,
  },
  {
    id: "navratri",
    name: "Navratri",
    heading: "NAVRATRI FESTIVE EDIT",
    subtitle: "Nine Nights of Colour, Craft and Celebration.",
    bannerImage: "ethnic3.jpg",
    active: false,
  },
  {
    id: "christmas",
    name: "Christmas",
    heading: "SEASONAL FESTIVE SALE",
    subtitle: "Celebrate the Season with Elegant Fashion.",
    bannerImage: "dress4.jpg",
    active: false,
  },
  {
    id: "new-year",
    name: "New Year",
    heading: "NEW YEAR STYLE EDIT",
    subtitle: "Step Into the New Year in Timeless Style.",
    bannerImage: "coord1.jpg",
    active: false,
  },
  {
    id: "special-occasions",
    name: "Special Occasions",
    heading: "CELEBRATE EVERY OCCASION",
    subtitle: "Celebrate Every Occasion in Style.",
    bannerImage: "hero.jpg",
    active: false,
  },
];

/**
 * PERMANENT PROMOTIONAL OFFER STRUCTURE
 * Update percentages or dates here whenever shop offers change.
 */
export const FESTIVE_OFFER_CARDS: FestiveOfferCard[] = [
  {
    id: "sarees",
    category: "Sarees",
    discount: "30% OFF",
    subtitle: "Silk, Banarasi, organza and festive drapes.",
    img: "saree4.jpg",
    href: "/sarees",
  },
  {
    id: "western",
    category: "Western Wear",
    discount: "30% OFF",
    subtitle: "Modern co-ords, tops, dresses and jeans.",
    img: "coord1.jpg",
    href: "/western",
  },
  {
    id: "party-three-piece",
    category: "Party Wear Three-Piece Sets",
    discount: "30% OFF",
    subtitle: "Celebration-ready embroidered ensembles.",
    img: "ethnic2.jpg",
    href: "/ethnic",
  },
  {
    id: "remaining",
    category: "Remaining Collections",
    discount: "10%–15% OFF",
    subtitle: "Kurtis, two-piece sets, nightwear and everyday styles.",
    img: "kurti1.jpg",
    href: "/shop",
  },
];

/**
 * COMPLETE LADIES' WEAR COLLECTIONS
 * Mapped to existing storefront routes.
 */
export const COMPLETE_COLLECTIONS: ShopCollectionLink[] = [
  { name: "3-Piece Sets", href: "/ethnic" },
  { name: "Kurtis & Pants", href: "/kurtis" },
  { name: "2-Piece Co-ord Sets", href: "/western?sub=2-Piece%20Co-ord%20Sets" },
  { name: "Sarees", href: "/sarees" },
  { name: "Chudidar & Anarkali", href: "/ethnic" },
  { name: "Sharara Sets", href: "/ethnic" },
  { name: "Western Party Wear", href: "/dresses?sub=Western%20Party%20Wear" },
  { name: "Women's Jeans", href: "/western?sub=Jeans" },
  { name: "Short Western Skirts", href: "/western?sub=Short%20Western%20Skirt" },
  { name: "Short Tops", href: "/western?sub=Short%20Tops" },
  { name: "Night Wear", href: "/shop?cat=accessories" },
  { name: "Leggings & Palazzo", href: "/shop?cat=accessories" },
];

export function getActiveFestivalPromotion(
  now: Date = new Date()
): FestivalPromotion | null {
  const today = now.toISOString().slice(0, 10);
  return (
    FESTIVAL_PROMOTIONS.find((promo) => {
      if (!promo.active) return false;
      if (promo.startDate && today < promo.startDate) return false;
      if (promo.endDate && today > promo.endDate) return false;
      return true;
    }) ?? null
  );
}
