import type { Metadata } from "next";
import { absoluteUrl, siteConfig, socialLinks } from "@/config/site";
import type { Faq } from "@/config/faqs";

type PageSeo = {
  /** Page title without the brand suffix (template adds " | Supply India"). */
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Use an absolute title (no template) — e.g. for the home page. */
  absoluteTitle?: boolean;
};

export function buildMetadata({ title, description, path, keywords, absoluteTitle }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

/* ───────────────────────────── JSON-LD builders ───────────────────────────── */

const orgId = () => `${siteConfig.url}/#organization`;

export function organizationSchema() {
  const { contact } = siteConfig;
  const contactPoint =
    contact.phone || contact.email
      ? [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(contact.phone && { telephone: contact.phone }),
            ...(contact.email && { email: contact.email }),
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ]
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId(),
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo.src),
    description: siteConfig.description,
    ...(contactPoint && { contactPoint }),
    ...(socialLinks().length > 0 && { sameAs: socialLinks().map((s) => s.href) }),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    publisher: { "@id": orgId() },
    inLanguage: "en-IN",
  };
}

/** Only emitted once a verified address is configured. */
export function localBusinessSchema() {
  const { address, contact } = siteConfig;
  if (!address) return null;
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: absoluteUrl(siteConfig.logo.src),
    parentOrganization: { "@id": orgId() },
    address: { "@type": "PostalAddress", ...address },
    ...(contact.phone && { telephone: contact.phone }),
    ...(contact.email && { email: contact.email }),
    areaServed: siteConfig.areaServed,
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.href),
    })),
  };
}

/** Service schema for genuine services (rental, sales). No prices or ratings. */
export function serviceSchema(opts: { name: string; description: string; path: string; serviceType: string; offers?: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: absoluteUrl(opts.path),
    provider: { "@id": orgId() },
    areaServed: { "@type": "Country", name: siteConfig.areaServed },
    ...(opts.offers && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: opts.name,
        itemListElement: opts.offers.map((o) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: o },
        })),
      },
    }),
  };
}
