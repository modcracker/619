export interface SEOData {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords: string;
  ogImage: string;
  schema: Record<string, any>;
}

import { LOCATIONS } from "./locations";

// Canonical origin. The site is served on the www subdomain, so every
// canonical URL, sitemap entry and structured-data node points at www.619.me.
export const baseUrl = "https://www.619.me";
const defaultOgImage = `${baseUrl}/og-image.png`;

// Standard FAQ entries on the homepage for mapping
const HOME_FAQS = [
  {
    q: "When did the 619 area code start in San Diego?",
    a: "The 619 area code officially split from the original 714 area code on November 5, 1984. It initially covered almost all of San Diego County plus parts of Imperial County."
  },
  {
    q: "Why is the 619 numeric domain so valuable?",
    a: "Short 3-digit numeric brands represent authentic local authority and cultural heritage. It stands out instantly in search rankings for Chula Vista, Coronado, and Downtown businesses."
  },
  {
    q: "Are the 619 location landing pages for sale?",
    a: "Yes! By acquiring 619.me, you assume complete ownership of all localized landing channels, allowing you to route high-intent local clients directly."
  }
];

export function getSEOData(path: string): SEOData {
  const cleanPath = path.split("?")[0].split("#")[0].replace(/^\//, "");
  const location = LOCATIONS[cleanPath];

  if (location) {
    const canonical = `${baseUrl}/${location.slug}`;
    return {
      title: `${location.name} — Premium 619 Domain Authority Node | 619.me`,
      description: location.metaDescription,
      canonicalUrl: canonical,
      keywords: `${location.localKeywords.join(", ")}, 619 area code, ${location.name} business, San Diego numeric brand`,
      ogImage: `${baseUrl}${location.image}`,
      schema: {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": location.title,
        "description": location.metaDescription,
        "url": canonical,
        "isPartOf": {
          "@type": "WebSite",
          "name": "619.me",
          "url": baseUrl
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "619 Hub",
              "item": baseUrl
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": location.name,
              "item": canonical
            }
          ]
        },
        "mainEntity": {
          "@type": "FAQPage",
          "mainEntity": location.faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": faq.a
            }
          }))
        }
      }
    };
  }

  // Home Page Defaults
  return {
    title: "619 Area Code: Complete Map, Cities, ZIP Codes & San Diego History | 619.me",
    description: "Get the complete directory of cities and ZIP codes in San Diego's historic 619 area code. Search the interactive lookup tool, explore regional maps, and learn about local 619 culture and history.",
    canonicalUrl: `${baseUrl}/`,
    keywords: "619 area code, San Diego area code, area code 619 location, cities in 619 area code, 619 area code map, 619 zip codes, san diego zip codes, 619 history, Chula Vista, Coronado real estate, La Mesa, El Cajon",
    ogImage: defaultOgImage,
    schema: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "619.me — San Diego's Area Code & Digital Heritage",
      "url": baseUrl,
      "description": "Everything about 619: San Diego's area code history since 1984, neighborhoods, local culture, and why 619 is more than just a number.",
      "potentialAction": {
        "@type": "SearchAction",
        "target": `${baseUrl}/?s={search_term_string}`,
        "query-input": "required name=search_term_string"
      },
      "mainEntity": {
        "@type": "FAQPage",
        "mainEntity": HOME_FAQS.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      }
    }
  };
}
