export interface StorePhone {
  display: string;
  number: string;
  whatsappUrl: string;
}

export const STORE_CONFIG = {
  name: "Skanda Fashions",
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
      display: "+91 6360136973",
      number: "916360136973",
      whatsappUrl: "https://wa.me/916360136973",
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
  address: "",
  googleMapsEmbedUrl: "",
  googleMapsDirectionsUrl: "",

  /**
   * CONTACT FORM BACKEND PLACEHOLDER:
   * Set NEXT_PUBLIC_CONTACT_FORM_ENDPOINT in your environment (e.g. .env.local)
   * to connect the enquiry form to a real backend API or form service.
   */
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "",
} as const;

export function buildWhatsAppUrl(baseUrl: string, message?: string): string {
  const text = message ?? STORE_CONFIG.whatsappGreeting;
  return `${baseUrl}?text=${encodeURIComponent(text)}`;
}
