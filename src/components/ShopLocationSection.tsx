import { Reveal } from "@/components/Reveal";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/data/storeConfig";

export function ShopLocationSection() {
  const hasMap = Boolean(STORE_CONFIG.googleMapsEmbedUrl.trim());
  const hasDirections = Boolean(STORE_CONFIG.googleMapsDirectionsUrl.trim());
  const hasAddress = Boolean(STORE_CONFIG.address.trim());

  return (
    <section
      id="store-location"
      className="py-14 sm:py-16 md:py-[84px] bg-ivory-bg border-t border-line"
    >
      <div className="w-[min(1280px,92%)] mx-auto">
        <Reveal className="text-center mb-8 sm:mb-12">
          <div className="text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
            Find Us
          </div>
          <h2 className="font-serif text-[clamp(28px,4vw,44px)] mt-2.5 mb-2">
            Store Location
          </h2>
          <p className="text-ink-soft text-[14px] sm:text-[15px] max-w-[520px] mx-auto">
            Visit {STORE_CONFIG.name} in person to explore our latest sarees,
            kurtis, western wear, and festive collections.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-6 sm:gap-8 items-stretch">
          {/* Store Info Card */}
          <Reveal className="h-full">
            <div className="bg-cream border border-line rounded-[14px] p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <div className="text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-gold font-medium mb-1">
                    Boutique
                  </div>
                  <h3 className="font-serif text-[26px] text-ink">
                    {STORE_CONFIG.name}
                  </h3>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <div className="w-10 h-10 rounded-full bg-white grid place-items-center shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-[18px] h-[18px] stroke-gold fill-none"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    >
                      <path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z" />
                      <circle cx="12" cy="11" r="2" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-1">
                      Address
                    </div>
                    {hasAddress ? (
                      <p className="text-[15px] text-ink leading-[1.6]">
                        {STORE_CONFIG.address}
                      </p>
                    ) : (
                      <p className="text-[14px] text-ink-soft italic">
                        Store address will be updated shortly. Set{" "}
                        <code className="not-italic text-[12px] bg-white px-1.5 py-0.5 rounded">
                          STORE_CONFIG.address
                        </code>{" "}
                        in{" "}
                        <code className="not-italic text-[12px] bg-white px-1.5 py-0.5 rounded">
                          src/data/storeConfig.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <div className="w-10 h-10 rounded-full bg-white grid place-items-center shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-[18px] h-[18px] stroke-gold fill-none"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    >
                      <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-1">
                      Call / WhatsApp
                    </div>
                    <a
                      href={buildWhatsAppUrl(STORE_CONFIG.phones[0].whatsappUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[15px] text-ink hover:text-gold transition-colors block"
                    >
                      {STORE_CONFIG.phones[0].display}
                    </a>
                    <a
                      href={`mailto:${STORE_CONFIG.email}`}
                      className="text-[14px] text-ink-soft hover:text-gold transition-colors break-all block mt-0.5"
                    >
                      {STORE_CONFIG.email}
                    </a>
                  </div>
                </div>
              </div>

              {hasDirections ? (
                <a
                  href={STORE_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-medium px-6 py-3.5 rounded-[6px] bg-ink text-cream hover:bg-gold hover:text-white transition-colors"
                >
                  Get Directions
                  <span aria-hidden="true">→</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Configure googleMapsDirectionsUrl in src/data/storeConfig.ts"
                  className="w-full inline-flex items-center justify-center gap-2 text-[11px] sm:text-[12px] tracking-[0.22em] uppercase font-medium px-6 py-3.5 rounded-[6px] bg-beige text-ink-soft cursor-not-allowed"
                >
                  Get Directions
                </button>
              )}
            </div>
          </Reveal>

          {/* Responsive Google Map */}
          <Reveal delayMs={80} className="h-full">
            <div className="relative rounded-[14px] overflow-hidden border border-line bg-beige w-full h-[320px] sm:h-[380px] lg:h-full lg:min-h-[400px]">
              {hasMap ? (
                <iframe
                  title={`${STORE_CONFIG.name} Map Location`}
                  src={STORE_CONFIG.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{
                    width: "100%",
                    height: "100%",
                    border: 0,
                    display: "block",
                  }}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div
                  className="relative w-full h-full min-h-[300px] sm:min-h-[360px] px-6 flex flex-col items-center justify-center text-center"
                  style={{
                    background: "linear-gradient(135deg, #EDE3D3, #E2D4BC)",
                  }}
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
                      backgroundSize: "44px 44px",
                    }}
                  />
                  <div className="relative z-10 max-w-[360px]">
                    <div className="w-12 h-12 rounded-full bg-white/90 grid place-items-center mx-auto mb-3.5 shadow-boutique-sm">
                      <svg
                        viewBox="0 0 24 24"
                        className="w-6 h-6 stroke-gold fill-none"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      >
                        <path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2" />
                      </svg>
                    </div>
                    <p className="text-[12px] tracking-[0.22em] uppercase text-ink font-medium mb-1.5">
                      Map Coming Soon
                    </p>
                    <p className="text-[13px] text-ink-soft leading-[1.6]">
                      Add your verified Google Maps embed URL in{" "}
                      <code className="text-[11px] bg-white/80 px-1.5 py-0.5 rounded">
                        src/data/storeConfig.ts
                      </code>{" "}
                      to show the live interactive map here.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
