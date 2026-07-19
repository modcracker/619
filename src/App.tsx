import { useEffect, useState } from "react";
import Hero from "./components/Hero";
import HistorySection from "./components/HistorySection";
import NeighborhoodGrid from "./components/NeighborhoodGrid";
import LookupTool from "./components/LookupTool";
import CultureSection from "./components/CultureSection";
import FamousSection from "./components/FamousSection";
import FAQSection from "./components/FAQSection";
import ForSaleCTA from "./components/ForSaleCTA";
import LocationPage from "./components/LocationPage";
import BuyDomainFloatingBadge from "./components/BuyDomainFloatingBadge";
import { LOCATIONS } from "./lib/locations";
import { getSEOData } from "./lib/seo";
import { Anchor, ArrowUp, ShieldAlert } from "lucide-react";

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState(() => {
    let rawPath = "/";
    if (typeof window !== "undefined") {
      rawPath = (window as any).__INITIAL_PATH__ || window.location.pathname || "/";
    } else {
      rawPath = initialPath || "/";
    }
    // Normalize trailing slash
    if (rawPath !== "/" && rawPath.endsWith("/")) {
      rawPath = rawPath.slice(0, -1);
    }
    return rawPath;
  });
  const seo = getSEOData(currentPath);

  // Custom navigation handler to process spa client routing
  const onNavigate = (path: string) => {
    let clean = path;
    if (clean !== "/" && clean.endsWith("/")) {
      clean = clean.slice(0, -1);
    }
    if (typeof window !== "undefined") {
      window.history.pushState(null, "", clean);
    }
    setCurrentPath(clean);
  };

  // Synchronize path back state and actual load path
  useEffect(() => {
    if (typeof window !== "undefined") {
      let actualPath = window.location.pathname;
      if (actualPath !== "/" && actualPath.endsWith("/")) {
        actualPath = actualPath.slice(0, -1);
      }
      if (actualPath !== currentPath) {
        setCurrentPath(actualPath);
      }
    }

    const handlePopState = () => {
      let p = window.location.pathname;
      if (p !== "/" && p.endsWith("/")) {
        p = p.slice(0, -1);
      }
      setCurrentPath(p);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Inject SEO metadata tags, canonical keys, list items and structured JSON-LD on route shift
  useEffect(() => {
    // Apply main document title
    document.title = seo.title;

    // Manage metatag Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", seo.description);

    // Manage metatag Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement("meta");
      metaKeywords.setAttribute("name", "keywords");
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute("content", seo.keywords);

    // Manage Canonical Link tag dynamically to avoid search engine crawler confusion
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", seo.canonicalUrl);

    // Manage JSON-LD Structured Data Schema injections
    let schemaScript = document.getElementById("jsonld-schema");
    if (!schemaScript) {
      schemaScript = document.createElement("script");
      schemaScript.setAttribute("id", "jsonld-schema");
      schemaScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(seo.schema);

    // Also update OpenGraph dynamic fields based on Active SEO
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", seo.title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", seo.description);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute("content", seo.canonicalUrl);

    // Keep the social share image + Twitter card in sync with the active route
    const upsertMeta = (selector: string, attr: string, key: string, content: string) => {
      let elem = document.querySelector(selector);
      if (!elem) {
        elem = document.createElement("meta");
        elem.setAttribute(attr, key);
        document.head.appendChild(elem);
      }
      elem.setAttribute("content", content);
    };
    upsertMeta('meta[property="og:image"]', "property", "og:image", seo.ogImage);
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", seo.title);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", seo.description);
    upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", seo.ogImage);

  }, [currentPath]);

  useEffect(() => {
    // OpenGraph Tags Setup
    const ogTags = [
      { property: "og:site_name", content: "619.me" },
      { property: "og:locale", content: "en_US" },
      { property: "og:type", content: "website" }
    ];

    // Ensure a Twitter card type is always present for rich link previews
    let twitterCard = document.querySelector('meta[name="twitter:card"]');
    if (!twitterCard) {
      twitterCard = document.createElement("meta");
      twitterCard.setAttribute("name", "twitter:card");
      document.head.appendChild(twitterCard);
    }
    twitterCard.setAttribute("content", "summary_large_image");

    ogTags.forEach((tagDef) => {
      let elem = document.querySelector(`meta[property="${tagDef.property}"]`);
      if (!elem) {
        elem = document.createElement("meta");
        elem.setAttribute("property", tagDef.property);
        document.head.appendChild(elem);
      }
      elem.setAttribute("content", tagDef.content);
    });

  }, []);

  const cleanPath = currentPath.replace(/^\//, "");
  const isLocationPage = cleanPath && LOCATIONS[cleanPath];

  return (
    <>
      {isLocationPage ? (
        <LocationPage slug={cleanPath} onNavigate={onNavigate} />
      ) : (
        <div className="min-h-screen bg-navy-night text-warm-sand flex flex-col selection:bg-burnt-coral selection:text-navy-night overflow-x-hidden antialiased">
      
      {/* 1. Hero banner with SVG wave system */}
      <Hero />

      {/* Main Container for structural page layouts */}
      <main className="flex-grow">
        
        {/* 2. History Section - 1984 original split details */}
        <HistorySection />

        {/* 3. Interactive Neighborhood CSS Grid (15+ items) */}
        <NeighborhoodGrid onNavigate={onNavigate} />

        {/* 3.5 Dynamic Search and Zip Directory Lookup Tool */}
        <LookupTool />

        {/* 4. Culture section detailing slang & tattoos */}
        <CultureSection />

        {/* 5. Famous 619 representatives */}
        <FamousSection />

        {/* 6. Pure CSS Details/Summary FAQ section with JSON-LD schemas */}
        <FAQSection />

        {/* 7. For Sale Pitch Deck Card Slide */}
        <ForSaleCTA />

      </main>

      {/* Dynamic Footer with local references */}
      <footer className="bg-[#061426] text-warm-sand/55 py-12 px-6 border-t border-burnt-coral/20 text-xs text-center relative z-10">
        
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center space-x-2">
            <Anchor className="h-4 w-4 text-burnt-coral" />
            <span className="font-display text-xl text-burnt-coral tracking-wider">619.ME</span>
            <span className="text-warm-sand/20 font-light">|</span>
            <span className="font-sans font-light text-[11px] uppercase tracking-widest text-[#F5F0E8]/40">
              San Diego Area Code Resource
            </span>
          </div>

          <p className="text-[11px] leading-relaxed font-light font-sans max-w-sm md:text-right">
            Made with genuine San Diego heart. Dedicated to the murals of Logan Heights, the historic sands of Coronado, and the local creators making 619 more than a phone code.
          </p>

        </div>

        {/* 619 Regional Landing Nodes Map */}
        <div className="max-w-4xl mx-auto mt-6 pt-4 border-t border-burnt-coral/10 text-center">
          <p className="text-[9px] uppercase tracking-widest text-[#E05C2A]/70 mb-3 font-mono">Premium Regional Authority Nodes (For Sale):</p>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 text-[10px] font-mono uppercase tracking-widest max-w-2xl mx-auto">
            {Object.entries(LOCATIONS).map(([key, data], idx) => (
              <span key={key} className="flex items-center">
                <button 
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "instant" });
                    onNavigate(`/${key}`);
                  }} 
                  className="text-warm-sand/55 hover:text-burnt-coral transition-colors cursor-pointer"
                >
                  {data.name} 619
                </button>
                {idx < Object.keys(LOCATIONS).length - 1 && (
                  <span className="text-burnt-coral/20 ml-3">•</span>
                )}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto mt-6 pt-6 border-t border-burnt-coral/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-warm-sand/30 font-mono">
          <p>© {new Date().getFullYear()} 619.ME. All local rights reserved. • <a href="https://feelize.com/start" target="_blank" rel="noopener noreferrer" className="hover:text-burnt-coral underline decoration-burnt-coral/30 hover:decoration-burnt-coral transition-all">Design by Feelize</a></p>
          <div className="flex space-x-6">
            <a href="#history" className="hover:text-burnt-coral transition-colors">History</a>
            <a href="#neighborhoods" className="hover:text-burnt-coral transition-colors">Neighborhoods</a>
            <a href="#lookup" className="hover:text-burnt-coral transition-colors">Zip Lookup</a>
            <a href="#culture" className="hover:text-burnt-coral transition-colors">Slang</a>
            <a href="#faq" className="hover:text-burnt-coral transition-colors">FAQ</a>
            <a href="https://www.godaddy.com/domainsearch/find?domainToCheck=619.me" target="_blank" rel="noopener noreferrer" className="hover:text-burnt-coral transition-colors">Acquire Asset</a>
          </div>
        </div>

        {/* Dynamic Search Index Integrity Metadata Specifications (Simply in the Footer) */}
        <div className="max-w-4xl mx-auto mt-8 pt-6 border-t border-burnt-coral/10 text-left space-y-4">
          <details className="group border border-burnt-coral/10 rounded bg-navy-night/30 overflow-hidden transition-all duration-300">
            <summary className="px-4 py-3 text-[10px] uppercase font-mono tracking-widest text-[#E05C2A] cursor-pointer hover:bg-burnt-coral/5 flex items-center justify-between transition-colors list-none select-none">
              <span className="flex items-center space-x-2">
                <ShieldAlert className="h-3.5 w-3.5 text-burnt-coral" />
                <span className="font-bold">Google Bot Indexing Signals &amp; SEO Registry</span>
              </span>
              <span className="text-[9px] text-warm-sand/30 font-light group-open:rotate-180 transition-transform duration-300">▼</span>
            </summary>
            
            <div className="p-4 border-t border-burnt-coral/5 text-[11px] font-sans leading-relaxed text-warm-sand/70 space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] uppercase font-mono text-burnt-coral/40 block mb-1">Canonical Document Title</span>
                  <div className="p-2.5 bg-black/30 rounded border border-burnt-coral/5 text-xs text-warm-sand font-mono">{seo.title}</div>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono text-burnt-coral/40 block mb-1">Canonical Index URL Link</span>
                  <div className="p-2.5 bg-black/30 rounded border border-burnt-coral/5 text-xs text-[#E05C2A] font-mono">{seo.canonicalUrl}</div>
                </div>
              </div>

              <div>
                <span className="text-[9px] uppercase font-mono text-burnt-coral/40 block mb-1">Active meta description Content</span>
                <div className="p-2.5 bg-black/30 rounded border border-burnt-coral/5 text-xs font-light">{seo.description}</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <span className="text-[9px] uppercase font-mono text-burnt-coral/40 block mb-1">Indexed Keywords Array</span>
                  <div className="p-2.5 bg-black/30 rounded border border-burnt-coral/5 text-xs font-light">{seo.keywords}</div>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono text-burnt-coral/40 block mb-1">Dynamic Crawl Sources</span>
                  <div className="p-2.5 bg-black/30 rounded border border-burnt-coral/5 text-xs font-mono flex flex-col space-y-1 text-center justify-center">
                    <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="text-burnt-coral hover:underline">/sitemap.xml →</a>
                    <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="text-burnt-coral hover:underline">/robots.txt →</a>
                  </div>
                </div>
              </div>

              <div>
                <details className="group/schema">
                  <summary className="text-[9px] uppercase font-mono text-burnt-coral/40 hover:text-burnt-coral cursor-pointer block mb-1 list-none flex items-center space-x-1.5 select-none">
                    <span>▶ Click to view active JSON-LD Schema Snippet</span>
                  </summary>
                  <pre className="mt-2 p-3 bg-black/50 border border-burnt-coral/10 rounded text-[9px] font-mono text-amber-100/80 overflow-x-auto leading-normal select-text">
                    {JSON.stringify(seo.schema, null, 2)}
                  </pre>
                </details>
              </div>
            </div>
          </details>
        </div>

        {/* Silent Scroll to top hook */}
        <div className="mt-8">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="p-2 border border-burnt-coral/10 hover:border-burnt-coral hover:text-burnt-coral text-warm-sand/40 rounded transition-all cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="h-4 w-4 mx-auto" />
          </button>
        </div>

      </footer>

        </div>
      )}
      <BuyDomainFloatingBadge currentPath={currentPath} />
    </>
  );
}
