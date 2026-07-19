import FadeInSection from "./FadeInSection";
import { FAMOUS_619S } from "../lib/content";
import { Trophy, Compass, Landmark } from "lucide-react";

export default function FamousSection() {
  return (
    <section id="famous" className="relative bg-navy-night text-warm-sand py-20 px-6 border-b border-burnt-coral/30">
      
      <div className="max-w-4xl mx-auto">
        
        {/* Dynamic Multi-Column Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Heading + Scenic Image */}
          <div className="lg:col-span-5 space-y-6">
            <FadeInSection>
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-8 h-[1px] bg-burnt-coral" />
                <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-burnt-coral">
                  Famous 619 Stalwarts
                </h2>
              </div>
              <p className="text-sm text-warm-sand/50 uppercase tracking-widest font-mono">
                Pillars of industry, sports, and local legend in San Diego.
              </p>
              <p className="text-xs text-warm-sand/70 leading-relaxed font-light mt-4">
                San Diego's culture is globally celebrated, tracing back from iconic characters in <a href="#culture" className="text-burnt-coral hover:underline">regional folklore</a> to foundational districts listed on our <a href="#neighborhoods" className="text-burnt-coral hover:underline">neighborhood guide</a>.
              </p>
            </FadeInSection>

            {/* Added Premium Local Image representing Balboa Park */}
            <FadeInSection delayMs={100}>
              <div className="rounded overflow-hidden border border-burnt-coral/20 shadow-[0_12px_45px_rgba(0,0,0,0.6)] group relative h-64 md:h-72 lg:h-80">
                <img 
                  src="/balboa-park.jpg" 
                  alt="Famous Balboa Park botanical gardens in San Diego 619" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-night via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 text-[10px] uppercase tracking-widest text-warm-sand font-mono">
                  <span>Balboa Park Botanical Dome</span>
                  <a href="#neighborhoods" className="text-burnt-coral hover:underline font-bold">Show on Map</a>
                </div>
              </div>
            </FadeInSection>
          </div>

          {/* Right Column: Famous List */}
          <div className="lg:col-span-7 space-y-6">
            {FAMOUS_619S.map((item, index) => {
              // Give each element a distinctive icon based on category
              let IconComp = Landmark;
              if (item.category.includes("Sport") || item.category.includes("Icon")) {
                IconComp = Trophy;
              } else if (item.category.includes("Innovation") || item.category.includes("Business")) {
                IconComp = Compass;
              }

              return (
                <div key={item.name}>
                  <FadeInSection 
                    delayMs={index * 50} 
                    className="group border border-burnt-coral/10 hover:border-burnt-coral/30 p-5 rounded bg-[#0b1f3a]/40 hover:bg-[#0c2444] transition-all duration-300"
                  >
                    <div className="flex flex-col space-y-2">
                    
                      <div className="flex items-start space-x-3">
                        {/* Icon container */}
                        <div className="mt-0.5 p-2 bg-burnt-coral/5 border border-burnt-coral/10 rounded group-hover:bg-burnt-coral/10 group-hover:border-burnt-coral/20 transition-all text-burnt-coral">
                          <IconComp className="h-4 w-4" />
                        </div>
                        <div>
                          <h3 className="font-display text-xl uppercase tracking-wider text-warm-sand group-hover:text-burnt-coral transition-colors">
                            {item.name}
                          </h3>
                          <p className="text-[10px] text-burnt-coral/70 font-mono uppercase tracking-widest mt-0.5">
                            {item.category}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm text-warm-sand/75 leading-relaxed font-light pl-1">
                        {item.description}
                      </p>

                    </div>
                  </FadeInSection>
                </div>
              );
            })}
          </div>

        </div>

        {/* Brand Grid - Quick logos row */}
        <FadeInSection className="mt-12 pt-10 border-t border-burnt-coral/10 text-center">
          <p className="text-[10px] uppercase tracking-[0.2em] text-warm-sand/40 font-mono mb-6">
            San Diego Giants & Major Org Alliances
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto text-xs uppercase tracking-widest text-warm-sand/50 font-semibold font-display text-center">
            <span className="p-3 bg-burnt-coral/5 rounded border border-burnt-coral/5 hover:border-burnt-coral/15 transition-all hover:text-warm-sand">Qualcomm</span>
            <span className="p-3 bg-burnt-coral/5 rounded border border-burnt-coral/5 hover:border-burnt-coral/15 transition-all hover:text-warm-sand">Petco</span>
            <span className="p-3 bg-burnt-coral/5 rounded border border-burnt-coral/5 hover:border-burnt-coral/15 transition-all hover:text-warm-sand">Taylor Guitars</span>
            <span className="p-3 bg-burnt-coral/5 rounded border border-burnt-coral/5 hover:border-burnt-coral/15 transition-all hover:text-warm-sand">USS Midway</span>
          </div>
        </FadeInSection>

      </div>
    </section>
  );
}
