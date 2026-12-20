/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Supply India — central site configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every factual company detail lives here (or in the env vars it reads).
 *  Components never hard-code contact details, statistics, clients or claims.
 *
 *  Anything left empty is simply NOT rendered — so the site never shows a
 *  made-up phone number, address, statistic or testimonial.
 *
 *  Values prefixed NEXT_PUBLIC_ are safe to expose to the browser. Never put
 *  secrets here.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/**
 * NOTE: env vars must be referenced statically (process.env.NEXT_PUBLIC_X) so
 * Next.js can inline them into client bundles.
 */
const env = (value: string | undefined, fallback = "") => (value ?? fallback).trim();

export type VerifiedStat = {
  /** Numeric value used by the animated counter. */
  value: number;
  /** Optional suffix, e.g. "+" or "%". */
  suffix?: string;
  label: string;
  /**
   * Must be explicitly set to true once the figure has been verified internally.
   * Unverified stats are never rendered.
   */
  verified: boolean;
};

export type PostalAddress = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: string;
};

export const siteConfig = {
  name: "Supply India",
  legalName: env(process.env.NEXT_PUBLIC_LEGAL_NAME, "Supply India"),
  /** Canonical production origin, no trailing slash. */
  url: env(process.env.NEXT_PUBLIC_SITE_URL, "https://rentfoxxy.com").replace(/\/$/, ""),
  locale: "en_IN",
  tagline: "Laptop Rentals & Sales for Businesses",
  description:
    "Supply India provides flexible laptop rental and laptop sales solutions for businesses, startups, enterprises, IT companies and institutions across India. Get a customised quotation for corporate and bulk laptop requirements.",

  /** Brand assets. Replace /public/brand/logo.svg with the official Supply India logo. */
  logo: {
    src: "/brand/logo.svg",
    /** Light version used on dark backgrounds (hero, footer). */
    srcOnDark: "/brand/logo-on-dark.svg",
    width: 196,
    height: 40,
    alt: "Supply India logo",
  },

  contact: {
    /** Displayed phone number, e.g. "+91 98765 43210". Hidden when empty. */
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    /** Business email. Hidden when empty. */
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** WhatsApp number in international format, digits only, e.g. "919876543210". */
    whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
    whatsappMessage: "Hi Supply India, I'd like a quotation for laptops for my business.",
    /** Business hours as free text, e.g. "Mon–Sat, 10:00 AM – 7:00 PM IST". */
    hours: env(process.env.NEXT_PUBLIC_BUSINESS_HOURS),
  },

  /**
   * Official office address. Leave `address` as null until verified — the
   * LocalBusiness schema and the address card are only rendered when it is set.
   */
  address: null as PostalAddress | null,
  /** Google Maps embed URL (Share → Embed a map → copy the src). */
  mapEmbedUrl: env(process.env.NEXT_PUBLIC_MAP_EMBED_URL),

  /** Official social profiles — used in the footer and Organization `sameAs`. */
  social: {
    linkedin: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN),
    instagram: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM),
    facebook: env(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK),
    x: env(process.env.NEXT_PUBLIC_SOCIAL_X),
    youtube: env(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE),
  },

  /** Areas served — keep to places Supply India actually serves. */
  areaServed: "India",

  /**
   * Verified company statistics shown as animated counters.
   * Leave empty until each number is verified; set `verified: true` per entry.
   * Example: { value: 500, suffix: "+", label: "Businesses served", verified: true }
   */
  stats: [] as VerifiedStat[],

  /** Optional hero photo (e.g. professionals using laptops). When empty, the
   * built-in laptop illustration is shown. Put the file in /public/images. */
  heroImage: "" as string,
} as const;

export const hasAddress = () => siteConfig.address !== null;

export function whatsappLink(message: string = siteConfig.contact.whatsappMessage) {
  if (!siteConfig.contact.whatsapp) return "";
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink() {
  const digits = siteConfig.contact.phone.replace(/[^\d+]/g, "");
  return digits ? `tel:${digits}` : "";
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function verifiedStats() {
  return siteConfig.stats.filter((s) => s.verified);
}

export function socialLinks() {
  return Object.entries(siteConfig.social)
    .filter(([, href]) => Boolean(href))
    .map(([network, href]) => ({ network, href }));
}
