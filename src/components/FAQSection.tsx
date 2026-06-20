import { useEffect } from "react";
import { FAQS } from "../lib/content";
import FadeInSection from "./FadeInSection";
import { HelpCircle, ChevronRight } from "lucide-react";

export default function FAQSection() {
  
  // Inject SEO JSON-LD FAQ Schema dynamically on mount
  useEffect(() => {
    // Check if script already exists to prevent duplicate injection
    const existingScript = document.getElementById("619-faq-schema");
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "619-faq-schema";
      script.type = "application/ld+json";
      
      const schemaData = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map((item) => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      };

      script.innerHTML = JSON.stringify(schemaData);
      document.head.appendChild(script);
    }

    // Inject geographical Location schema as well for geo-signals
    const existingGeoScript = document.getElementById("619-geo-schema");
    if (!existingGeoScript) {
      const geoScript = document.createElement("script");
      geoScript.id = "619-geo-schema";
      geoScript.type = "application/ld+json";

      const geoData = {
        "@context": "https://schema.org",
        "@type": "Place",
        "name": "San Diego Original 619 Area Code Region",
        "description": "The historical metropolitan core of San Diego, California, bounded under the 619 phone dialing code since 1984.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "San Diego",
          "addressRegion": "CA",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "32.7157",
          "longitude": "-117.1611"
        }
      };

      geoScript.innerHTML = JSON.stringify(geoData);
      document.head.appendChild(geoScript);
    }
  }, []);

  return (
    <section id="faq" className="relative bg-navy-night text-warm-sand py-20 px-6 border-b border-burnt-coral/30">
      
      <div className="max-w-4xl mx-auto">
        
        {/* Section Heading */}
        <FadeInSection>
          <div className="flex items-center space-x-3 mb-4">
            <span className="w-8 h-[1px] bg-burnt-coral" />
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-burnt-coral">
              Frequently Asked Questions (619)
            </h2>
          </div>
          <p className="text-sm md:text-base text-warm-sand/50 uppercase tracking-widest font-mono mb-12">
            Optimized local knowledge base · Featured Snippet Ready
          </p>
        </FadeInSection>

        {/* Pure CSS details/summary accordions */}
        <div className="space-y-4">
          {FAQS.map((item, index) => {
            return (
              <div key={index}>
                <FadeInSection delayMs={index * 50}>
                  <details className="group border border-burnt-coral/20 hover:border-burnt-coral/40 bg-[#0b1f3a]/60 rounded overflow-hidden transition-all duration-300">
                    
                    {/* Summary Header (Interactive part click) */}
                    <summary className="flex items-center justify-between p-6 cursor-pointer select-none list-none outline-none font-medium hover:text-burnt-coral transition-colors">
                      
                      <div className="flex items-center space-x-4 pr-4">
                        <HelpCircle className="h-5 w-5 text-burnt-coral flex-shrink-0" />
                        <span className="text-sm sm:text-base tracking-wide font-sans text-warm-sand text-balance font-medium">
                          {item.question}
                        </span>
                      </div>

                      {/* Chevron Indicator styling */}
                      <div className="text-burnt-coral/40 group-open:text-burnt-coral transition-transform duration-300 group-open:rotate-90">
                        <ChevronRight className="h-5 w-5" />
                      </div>

                    </summary>

                    {/* Body Content containing optimized answer */}
                    <div className="px-6 pb-6 pt-0 border-t border-burnt-coral/10 bg-[#071629]/40">
                      <p className="text-sm sm:text-base text-warm-sand/75 leading-relaxed font-light font-sans pt-4">
                        {item.answer}
                      </p>
                    </div>

                  </details>
                </FadeInSection>
              </div>
            );
          })}
        </div>

        {/* Microdata footer citation for crawlers */}
        <FadeInSection className="mt-8 text-center bg-burnt-coral/5 border border-burnt-coral/10 p-4 rounded text-xs text-warm-sand/50 font-mono">
          <p>
            This section renders structured <strong>JSON-LD details</strong> dynamically loaded into the browser document head for seamless search motor spider indexing. Search optimized for key phrases in San Diego, CA.
          </p>
        </FadeInSection>

      </div>
    </section>
  );
}
