import FadeInSection from "./FadeInSection";
import { History, Map, Calendar, ShieldAlert } from "lucide-react";

export default function HistorySection() {
  return (
    <section id="history" className="relative bg-navy-night text-warm-sand py-20 px-6 border-b border-burnt-coral/30">
      
      {/* Container wrapper */}
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <FadeInSection>
          <div className="flex items-center space-x-3 mb-4">
            <span className="w-8 h-[1px] bg-burnt-coral" />
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-burnt-coral">
              The History of 619
            </h2>
          </div>
          <p className="text-sm md:text-base text-warm-sand/50 uppercase tracking-widest font-mono mb-8">
            California's Southern Frontier · Split from 213 in 1984
          </p>
        </FadeInSection>

        {/* Narrative columns or blocks */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mt-10">
          
          {/* Key Statement Left Side */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col justify-between">
            <FadeInSection delayMs={100}>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-warm-sand/90 font-sans italic border-l-4 border-burnt-coral pl-6">
                "Losing geographical real estate didn't shrink the 619. It concentrated it into San Diego's most prestigious urban core."
              </p>
              
              {/* Added Premium Local Image representing Coronado Beach */}
              <div className="mt-6 rounded overflow-hidden border border-burnt-coral/20 shadow-[0_10px_30px_rgba(0,0,0,0.5)] group relative">
                <img 
                  src="/coronado-beach.jpg" 
                  alt="Historic Coronado Beach sunset in San Diego 619 area" 
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-night via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 right-3 text-[10px] uppercase tracking-widest text-warm-sand font-mono flex justify-between">
                  <span>Coronado Shoreline</span>
                  <a href="#neighborhoods" className="text-burnt-coral hover:underline">Explore Peninsula</a>
                </div>
              </div>

              <div className="hidden lg:block mt-6 bg-burnt-coral/5 border border-burnt-coral/10 p-5 rounded">
                <h4 className="text-xs uppercase tracking-widest text-burnt-coral font-semibold mb-2 flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4" /> SEO Quick Fact
                </h4>
                <p className="text-xs text-warm-sand/65 leading-relaxed">
                  Searching for <strong>"when did 619 area code start"</strong> or the <strong>"San Diego original area code"</strong>? The answer lies in the massive Telecom split of November 1984. Navigate key <a href="#neighborhoods" className="text-burnt-coral underline decoration-burnt-coral/30 hover:decoration-burnt-coral">619 communities</a> and checkout the <a href="#culture" className="text-burnt-coral underline decoration-burnt-coral/30 hover:decoration-burnt-coral">local culture guidelines</a>.
                </p>
              </div>
            </FadeInSection>
          </div>

          {/* Narrative Right Side */}
          <div className="md:col-span-12 lg:col-span-7 space-y-6 text-sm sm:text-base text-warm-sand/75 leading-relaxed font-light">
            <FadeInSection delayMs={200}>
              <p>
                In the golden era of telecommunications, Southern California was cataloged under the massive <strong>213 area code</strong>. On <strong>November 5, 1984</strong>, AT&T orchestrated a historic split to accommodate the explosive growth of the southern border regions, birthing the iconic <strong>619 area code</strong>. At its launch, 619 covered a massive territory, including all of San Diego County, Imperial County, and parts of Riverside and San Bernardino counties stretching all the way to Palm Springs.
              </p>
            </FadeInSection>

            <FadeInSection delayMs={250}>
              <p>
                As tech companies boomed and cell phones flooded the market, the original footprint underwent dynamic contractions:
              </p>
              
              {/* Micro Timeline */}
              <div className="space-y-4 my-8 pl-4 border-l border-burnt-coral/20">
                <div className="relative">
                  <span className="absolute -left-[21px] top-1.5 w-[9px] h-[9px] rounded-full bg-burnt-coral" />
                  <p className="font-display text-lg text-warm-sand flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-burnt-coral/70" /> 1984 — Birth of 619
                  </p>
                  <p className="text-xs text-warm-sand/60">
                    Officially split from 213, establishing regional coverage for all of Southern California east of Los Angeles.
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] top-1.5 w-[9px] h-[9px] rounded-full bg-burnt-coral" />
                  <p className="font-display text-lg text-warm-sand flex items-center gap-2">
                    <History className="h-4 w-4 text-burnt-coral/70" /> 1997 — The 760 Split
                  </p>
                  <p className="text-xs text-warm-sand/60">
                    The eastern desert valleys and inland North County communities split away to form the 760 area code.
                  </p>
                </div>
                <div className="relative">
                  <span className="absolute -left-[21px] top-1.5 w-[9px] h-[9px] rounded-full bg-burnt-coral" />
                  <p className="font-display text-lg text-warm-sand flex items-center gap-2">
                    <Map className="h-4 w-4 text-burnt-coral/70" /> 1999 — The 858 Division
                  </p>
                  <p className="text-xs text-warm-sand/60">
                    La Jolla, Del Mar, and North County's tech corridors split into 858, leaving 619 with the dense, historic metropolitan heart.
                  </p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delayMs={300}>
              <p>
                Today, the 619 stands as the tightest, most intensely urban core in San Diego County. It encompasses the block communities of <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Downtown San Diego</a>, <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Chula Vista</a>, <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">National City</a>, the historic <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Gaslamp Quarter</a>, <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Logan Heights</a>, and coastal <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Coronado</a>. Carrying a 619 designation in the 21st century fits with <a href="#culture" className="text-burnt-coral hover:underline font-medium">local community pride</a>, signifying your place alongside <a href="#famous" className="text-burnt-coral hover:underline font-medium">notable San Diego icons</a>.
              </p>
            </FadeInSection>
          </div>

        </div>

      </div>

    </section>
  );
}
