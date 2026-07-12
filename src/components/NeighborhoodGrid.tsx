import { useState } from "react";
import { NEIGHBORHOODS, Neighborhood } from "../lib/content";
import FadeInSection from "./FadeInSection";
import { MapPin, Search } from "lucide-react";

export default function NeighborhoodGrid({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredNeighborhoods = NEIGHBORHOODS.filter((n) =>
    n.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <section id="neighborhoods" className="relative bg-navy-night text-warm-sand py-20 px-6 border-b border-burnt-coral/30">
      
      {/* Background radial gradient to frame cards */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-[#e05c2a04] to-transparent pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Title */}
        <FadeInSection>
          <div className="flex items-center space-x-3 mb-4">
            <span className="w-8 h-[1px] bg-burnt-coral" />
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-burnt-coral">
              619 Neighborhoods
            </h2>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
            <p className="text-sm md:text-base text-warm-sand/50 uppercase tracking-widest font-mono">
              The Communities behind the numbers
            </p>

            {/* Interactive Search Field */}
            <div className="relative w-full md:w-72">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-warm-sand/40">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Search neighborhoods..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-navy-night text-sm text-warm-sand placeholder-warm-sand/30 border border-burnt-coral/20 focus:border-burnt-coral focus:outline-none rounded px-3 py-2 pl-9 transition-all"
              />
            </div>
          </div>
        </FadeInSection>

        {/* Neighborhood CSS Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredNeighborhoods.map((n, index) => (
            <div key={n.id}>
              <FadeInSection
                delayMs={(index % 3) * 50}
                className="group relative h-full bg-[#0b1f3a]/60 border border-burnt-coral/15 hover:border-burnt-coral/50 p-6 rounded transition-all duration-300 flex flex-col justify-between hover:bg-[#0c2444] shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
              >
                {/* Card Accent Lines on Hover */}
                <div className="absolute inset-0 border border-burnt-coral/0 group-hover:border-burnt-coral/20 rounded pointer-events-none transition-all duration-300" />
                
                <div>
                  {/* Header Name */}
                  <div className="flex items-start justify-between mb-3 text-burnt-coral">
                    <div className="flex flex-col">
                      <h3 className="font-display text-2xl uppercase tracking-wide group-hover:text-warm-sand transition-colors">
                        {n.name}
                      </h3>
                      <a
                        href={`/${n.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          window.scrollTo({ top: 0, behavior: "instant" });
                          onNavigate(`/${n.id}`);
                        }}
                        className="text-[9px] uppercase tracking-widest text-[#E05C2A] text-left hover:underline font-bold mt-1 cursor-pointer transition-colors hover:text-burnt-coral flex items-center"
                      >
                        Explore Authority Page • For Sale →
                      </a>
                    </div>
                    <MapPin className="h-4 w-4 text-burnt-coral/40 group-hover:text-burnt-coral transition-colors mt-1.5" />
                  </div>

                  {/* Descriptor Line */}
                  <p className="text-sm text-warm-sand/75 leading-relaxed font-light mb-4 text-balance">
                    {n.description}
                  </p>
                </div>

                {/* Tag Badges - Made interactive for SEO crosslink pathways */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {n.tags.map((tag) => {
                    let targetSection = "";
                    const tagLower = tag.toLowerCase();
                    if (tagLower === "gaslamp") targetSection = "#culture";
                    else if (tagLower === "culture" || tagLower === "heritage") targetSection = "#culture";
                    else if (tagLower === "historic" || tagLower === "community") targetSection = "#history";
                    else if (tagLower === "beach front" || tagLower === "resort") targetSection = "#history";

                    if (targetSection) {
                      return (
                        <a
                          key={tag}
                          href={targetSection}
                          className="text-[9px] uppercase tracking-widest bg-burnt-coral/10 hover:bg-burnt-coral hover:text-navy-night border border-burnt-coral/20 px-2 py-0.5 rounded transition-all duration-200"
                        >
                          {tag}
                        </a>
                      );
                    }
                    return (
                      <span
                        key={tag}
                        className="text-[9px] uppercase tracking-wider bg-burnt-coral/5 border border-burnt-coral/10 text-warm-sand/55 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </FadeInSection>
            </div>
          ))}

          {filteredNeighborhoods.length === 0 && (
            <div className="col-span-full py-12 text-center text-warm-sand/50 border border-dashed border-burnt-coral/20 rounded">
              <p>No 619 neighborhoods found matching "{searchTerm}"</p>
              <button 
                onClick={() => setSearchTerm("")} 
                className="mt-2 text-xs uppercase tracking-wider text-burnt-coral hover:underline"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>

        {/* Informative Grid Summary footer */}
        <FadeInSection className="mt-8 text-center sm:text-right">
          <p className="text-xs text-warm-sand/40 font-mono italic">
            *Originally covering East County and North County, subsequent splits locked 619 to this dense geographic block.
          </p>
        </FadeInSection>

      </div>
    </section>
  );
}
