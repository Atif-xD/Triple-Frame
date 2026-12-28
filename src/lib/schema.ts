import { services, servicePath, type Faq } from "@/data/services";
import { abs, site, SITE_URL } from "./site";

const BUSINESS_ID = `${SITE_URL}/#business`;

export const businessLd = () => ({
  "@type": ["ProfessionalService", "LocalBusiness"],
  "@id": BUSINESS_ID,
  name: site.name,
  url: abs("/"),
  logo: abs("/logo.png"),
  image: abs("/og.jpg"),
  telephone: site.phoneE164,
  sameAs: [site.instagram],
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kuala Lumpur",
    addressRegion: "Wilayah Persekutuan Kuala Lumpur",
    addressCountry: "MY",
  },
  areaServed: [
    { "@type": "City", name: "Kuala Lumpur" },
    { "@type": "City", name: "Petaling Jaya" },
    { "@type": "State", name: "Selangor" },
  ],
  knowsAbout: services.map((s) => s.keyword),
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phoneE164,
    contactType: "customer service",
    areaServed: "MY",
    availableLanguage: ["English"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Photography and videography services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: `${s.keyword} in Kuala Lumpur`, url: abs(servicePath(s)) },
    })),
  },
});

export const websiteLd = () => ({
  "@type": "WebSite",
  "@id": `${SITE_URL}/#site`,
  url: abs("/"),
  name: site.name,
  inLanguage: "en-MY",
  publisher: { "@id": BUSINESS_ID },
});

export const pageLd = (path: string, name: string, description: string) => ({
  "@type": "WebPage",
  "@id": `${abs(path)}#page`,
  url: abs(path),
  name,
  description,
  inLanguage: "en-MY",
  isPartOf: { "@id": `${SITE_URL}/#site` },
  about: { "@id": BUSINESS_ID },
});

export const serviceLd = (path: string, name: string, serviceType: string, description: string) => ({
  "@type": "Service",
  name,
  serviceType,
  description,
  url: abs(path),
  provider: { "@id": BUSINESS_ID },
  areaServed: ["Kuala Lumpur", "Selangor", "Petaling Jaya"],
});

export const crumbsLd = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});

export const faqLd = (faqs: Faq[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
