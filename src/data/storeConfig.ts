export interface StorePhone {
  display: string;
  number: string;
  whatsappUrl: string;
}

export const STORE_CONFIG = {
  name: "Skanda Fashions",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.skandafashions.shop",
  email: "skandafashion666@gmail.com",
  whatsappGreeting:
    "Hello Skanda Fashions! I am interested in your clothing collection. Please share the latest offers.",
  phones: [
    {
      display: "+91 9187223929",
      number: "919187223929",
      whatsappUrl: "https://wa.me/919187223929",
    },
    {
      display: "+91 8495825286",
      number: "918495825286",
      whatsappUrl: "https://wa.me/918495825286",
    },
    {
      display: "+91 6360136913",
      number: "916360136913",
      whatsappUrl: "https://wa.me/916360136913",
    },
  ] satisfies StorePhone[],

  /**
   * LOCATION PLACEHOLDER:
   * Replace the empty strings below once the physical shop address and
   * Google Maps links are finalized.
   *
   * Example embed URL:
   *   "https://www.google.com/maps/embed?pb=..."
   * Example directions URL:
   *   "https://www.google.com/maps/dir/?api=1&destination=Your+Shop+Address"
   */
  address:
    "#867, 1st Main Road, Kengeri Satellite Town, Behind Maruthi Medical, Bengaluru - 560060",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=%23867%201st%20Main%20Road%2C%20Kengeri%20Satellite%20Town%2C%20Behind%20Maruthi%20Medical%2C%20Bengaluru%20560060&t=&z=17&ie=UTF8&iwloc=&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=867+1st+Main+Road+Kengeri+Satellite+Town+Behind+Maruthi+Medical+Bengaluru+560060",

  /**
   * CONTACT FORM BACKEND PLACEHOLDER:
   * Set NEXT_PUBLIC_CONTACT_FORM_ENDPOINT in your environment (e.g. .env.local)
   * to connect the enquiry form to a real backend API or form service.
   */
  contactFormEndpoint:
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT || "/api/contact",
} as const;

export function buildWhatsAppUrl(baseUrl: string, message?: string): string {
  const text = message ?? STORE_CONFIG.whatsappGreeting;
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}
