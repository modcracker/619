export interface SEOData {
  title: string;
  description: string;
  canonicalUrl: string;
  keywords: string;
  ogImage: string;
  schema: Record<string, any>;
}

import { LOCATIONS } from "./locations";
import { FAQS } from "./content";

// Canonical origin. The site is served on the www subdomain, so every
// canonical URL, sitemap entry and structured-data node points at www.619.me.
export const baseUrl = "https://www.619.me";
const defaultOgImage = `${baseUrl}/og-image.png`;

// The homepage FAQ structured data mirrors the questions rendered by the
// FAQ section (content.ts FAQS) so the rich result matches the visible page.
const HOME_FAQS = FAQS.map((faq) => ({ q: faq.question, a: faq.answer }));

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
