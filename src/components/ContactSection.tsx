"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/Reveal";
import { STORE_CONFIG, buildWhatsAppUrl } from "@/data/storeConfig";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

function WhatsAppIcon({ className = "w-4 h-4 shrink-0 fill-current" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29z" />
    </svg>
  );
}

function validateForm(values: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.phone.trim()) {
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = "Please enter a valid phone number (10–15 digits).";
    }
  }

  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a message (at least 10 characters).";
  }

  return errors;
}

export function ContactSection({ id = "contact" }: { id?: string }) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");

  const hasMap = Boolean(STORE_CONFIG.googleMapsEmbedUrl.trim());
  const hasDirections = Boolean(STORE_CONFIG.googleMapsDirectionsUrl.trim());
  const hasAddress = Boolean(STORE_CONFIG.address.trim());

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");
      setFeedback("Please review the highlighted fields and try again.");
      return;
    }

    const endpoint = STORE_CONFIG.contactFormEndpoint.trim();
    if (!endpoint) {
      setStatus("error");
      setFeedback(
        `Online form submission is not yet connected to a mail server. Please reach us directly on WhatsApp or email ${STORE_CONFIG.email}.`
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus("success");
      setFeedback("Thank you for reaching out to Skanda Fashions. Your message has been sent.");
      setForm(INITIAL_FORM);
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        `We could not send your message right now. Please try again later, email ${STORE_CONFIG.email}, or message us on WhatsApp.`
      );
    }
  };

  return (
    <section
      id={id}
      className="py-16 md:py-[88px] bg-cream border-t border-line scroll-mt-24"
    >
      <div className="w-[min(1280px,92%)] mx-auto">
        <Reveal className="text-center mb-10 sm:mb-14">
          <div className="text-[11px] tracking-[0.32em] uppercase text-gold font-medium">
            {STORE_CONFIG.name}
          </div>
          <h2 className="font-serif text-[clamp(30px,4vw,46px)] mt-2.5 mb-3 tracking-[0.04em]">
            GET IN TOUCH
          </h2>
          <p className="text-ink-soft text-[15px] max-w-[540px] mx-auto">
            We&rsquo;d love to hear from you. Visit our store or connect with us.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-11 items-start">
          {/* Contact Details + Map */}
          <div className="space-y-5">
            <Reveal>
              <div className="bg-white border border-line rounded-[12px] p-6 sm:p-8 space-y-6">
                <div>
                  <div className="text-[11px] tracking-[0.26em] uppercase text-gold font-medium mb-1">
                    Boutique
                  </div>
                  <h3 className="font-serif text-[26px] text-ink">
                    {STORE_CONFIG.name}
                  </h3>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <div className="w-10 h-10 rounded-full bg-cream grid place-items-center shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-[18px] h-[18px] stroke-gold fill-none"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    >
                      <path d="M4 6h16v12H4z" />
                      <path d="M4 7l8 6 8-6" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-1">
                      Email
                    </div>
                    <a
                      href={`mailto:${STORE_CONFIG.email}`}
                      className="text-[15px] text-ink hover:text-gold transition-colors break-all"
                    >
                      {STORE_CONFIG.email}
                    </a>
                  </div>
                </div>

                {/* WhatsApp Phone Numbers */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <div className="w-10 h-10 rounded-full bg-cream grid place-items-center shrink-0">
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
                    <div className="text-[11px] tracking-[0.2em] uppercase text-ink-soft mb-2">
                      Call / WhatsApp
                    </div>
                    <ul className="space-y-2">
                      {STORE_CONFIG.phones.map((phone) => (
                        <li key={phone.number}>
                          <a
                            href={buildWhatsAppUrl(phone.whatsappUrl)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Chat with ${STORE_CONFIG.name} on WhatsApp at ${phone.display}`}
                            className="inline-flex items-center gap-2 text-[15px] text-ink hover:text-gold transition-colors group"
                          >
                            <WhatsAppIcon className="w-4 h-4 shrink-0 fill-gold group-hover:scale-110 transition-transform" />
                            <span>{phone.display}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <div className="w-10 h-10 rounded-full bg-cream grid place-items-center shrink-0">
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
                      Store Location
                    </div>
                    {hasAddress ? (
                      <p className="text-[15px] text-ink">{STORE_CONFIG.address}</p>
                    ) : (
                      <p className="text-[14px] text-ink-soft italic">
                        Store address to be updated shortly. Update{" "}
                        <code className="not-italic text-[12px] bg-cream px-1.5 py-0.5 rounded">
                          STORE_CONFIG.address
                        </code>{" "}
                        in{" "}
                        <code className="not-italic text-[12px] bg-cream px-1.5 py-0.5 rounded">
                          src/data/storeConfig.ts
                        </code>
                        .
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Google Maps Card */}
            <Reveal delayMs={80}>
              <div className="bg-white border border-line rounded-[12px] overflow-hidden">
                {hasMap ? (
                  <div className="relative w-full h-[260px] sm:h-[300px]">
                    <iframe
                      title={`${STORE_CONFIG.name} Location Map`}
                      src={STORE_CONFIG.googleMapsEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                ) : (
                  <div
                    className="relative h-[240px] sm:h-[260px] px-6 flex flex-col items-center justify-center text-center"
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
                    <div className="relative z-10 max-w-[340px]">
                      <div className="w-11 h-11 rounded-full bg-white/90 grid place-items-center mx-auto mb-3 shadow-boutique-sm">
                        <svg
                          viewBox="0 0 24 24"
                          className="w-5 h-5 stroke-gold fill-none"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        >
                          <path d="M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10z" />
                          <circle cx="12" cy="11" r="2" />
                        </svg>
                      </div>
                      <p className="text-[12px] tracking-[0.22em] uppercase text-ink font-medium mb-1.5">
                        Google Maps Embed Placeholder
                      </p>
                      <p className="text-[13px] text-ink-soft">
                        Add the verified Google Maps embed URL in{" "}
                        <code className="text-[11px] bg-white/80 px-1.5 py-0.5 rounded">
                          src/data/storeConfig.ts
                        </code>{" "}
                        to display the live map here.
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-4 sm:p-5 flex items-center justify-between gap-4 flex-wrap bg-white border-t border-line">
                  <span className="text-[12px] tracking-[0.16em] uppercase text-ink-soft">
                    {STORE_CONFIG.name}
                  </span>
                  {hasDirections ? (
                    <a
                      href={STORE_CONFIG.googleMapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-medium px-5 py-2.5 rounded-[6px] bg-ink text-cream hover:bg-gold hover:text-white transition-colors"
                    >
                      Get Directions
                      <span aria-hidden="true">→</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      title="Configure googleMapsDirectionsUrl in src/data/storeConfig.ts"
                      className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-medium px-5 py-2.5 rounded-[6px] bg-beige text-ink-soft cursor-not-allowed"
                    >
                      Get Directions
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Enquiry Form */}
          <Reveal delayMs={120}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white border border-line rounded-[12px] p-6 sm:p-9"
            >
              <div className="mb-6">
                <div className="text-[11px] tracking-[0.26em] uppercase text-gold font-medium mb-1">
                  Send An Enquiry
                </div>
                <h3 className="font-serif text-[26px] text-ink">
                  Write To Us
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor={`${id}-fullName`}
                    className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id={`${id}-fullName`}
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full border rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none transition-colors focus:border-gold ${
                      errors.fullName ? "border-[#B42318]" : "border-line"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[12px] text-[#B42318] mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${id}-email`}
                    className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id={`${id}-email`}
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full border rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none transition-colors focus:border-gold ${
                      errors.email ? "border-[#B42318]" : "border-line"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[12px] text-[#B42318] mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor={`${id}-phone`}
                    className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id={`${id}-phone`}
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full border rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none transition-colors focus:border-gold ${
                      errors.phone ? "border-[#B42318]" : "border-line"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-[12px] text-[#B42318] mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${id}-subject`}
                    className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id={`${id}-subject`}
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    placeholder="Product enquiry, sizing, visit..."
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full border rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none transition-colors focus:border-gold ${
                      errors.subject ? "border-[#B42318]" : "border-line"
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[12px] text-[#B42318] mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-5">
                <label
                  htmlFor={`${id}-message`}
                  className="block text-[11px] tracking-[0.16em] uppercase text-ink-soft mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id={`${id}-message`}
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder="Tell us how we can help you..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full border rounded-[6px] px-3.5 py-3 text-[15px] bg-white outline-none transition-colors focus:border-gold resize-y ${
                    errors.message ? "border-[#B42318]" : "border-line"
                  }`}
                />
                {errors.message && (
                  <p className="text-[12px] text-[#B42318] mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role={status === "error" ? "alert" : "status"}
                  className={`mb-5 rounded-[6px] px-4 py-3 text-[13px] border ${
                    status === "success"
                      ? "bg-[#F3F8F4] border-[#B7D6BE] text-[#1E5B2D]"
                      : "bg-[#FDF4F3] border-[#F0C4BF] text-[#8A251B]"
                  }`}
                >
                  <p>{feedback}</p>
                  {status === "error" && !STORE_CONFIG.contactFormEndpoint.trim() && (
                    <div className="mt-2.5 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(STORE_CONFIG.phones[0].whatsappUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 hover:opacity-80"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                        WhatsApp Us
                      </a>
                      <a
                        href={`mailto:${STORE_CONFIG.email}?subject=${encodeURIComponent(
                          form.subject.trim() || "Enquiry for Skanda Fashions"
                        )}&body=${encodeURIComponent(form.message.trim())}`}
                        className="font-medium underline underline-offset-4 hover:opacity-80"
                      >
                        Open Email Client
                      </a>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto inline-flex items-center justify-center text-[12px] tracking-[0.22em] uppercase font-medium px-[34px] py-4 rounded-[6px] bg-ink text-cream hover:bg-[#443d36] disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
