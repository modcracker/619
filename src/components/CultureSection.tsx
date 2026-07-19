import FadeInSection from "./FadeInSection";
import { Smile, Sparkles, Heart } from "lucide-react";

export default function CultureSection() {
  return (
    <section id="culture" className="relative bg-navy-night text-warm-sand py-20 px-6 border-b border-burnt-coral/30">
      
      {/* Decorative Warm Sand Backdrop overlay */}
      <div className="absolute inset-0 bg-[#f5f0e8]/[0.015] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <FadeInSection>
          <div className="flex items-center space-x-3 mb-4">
            <span className="w-8 h-[1px] bg-burnt-coral" />
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wider text-burnt-coral">
              619 In Culture
            </h2>
          </div>
          <p className="text-sm md:text-base text-warm-sand/50 uppercase tracking-widest font-mono mb-12">
            A Badge of Honor · Worn with pride from the South Bay to the blocks
          </p>
        </FadeInSection>

        {/* Culture features */}
        <div className="space-y-16">
          
          {/* Main cultural thesis */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8 items-stretch">
            
            <FadeInSection className="space-y-4 text-sm sm:text-base text-warm-sand/85 font-light leading-relaxed md:col-span-2 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl uppercase tracking-wider text-warm-sand flex items-center gap-2 mb-3">
                  <Smile className="h-5 w-5 text-burnt-coral" /> The Mark of Local Identity
                </h3>
                <p className="mb-4">
                  In San Diego, <strong>619</strong> is far more than a telecommunication index—it’s dynamic local slang, a badge of subcultural authenticity, and a statement of geographic identity. For decades, locals have proudly claimed 619 to declare deep-seated pride.
                </p>
                <p>
                  It represents walking through the marine layer of Ocean Beach mornings, grabbing tacos in <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Chula Vista</a> block joints, watching <a href="#famous" className="text-burnt-coral hover:underline font-semibold">the Padres</a> under downtown lanterns, and growing up in a community that is deeply tied to the border, the ocean, and the military presence.
                </p>
              </div>
              <p className="text-xs text-warm-sand/50 font-mono mt-4 border-t border-burnt-coral/10 pt-3">
                Backed by historic roots beginning with the <a href="#history" className="text-burnt-coral hover:underline">1984 telecom split</a>.
              </p>
            </FadeInSection>

            {/* Added Premium Local Image representing Gaslamp Quarter */}
            <div className="rounded overflow-hidden border border-burnt-coral/20 shadow-[0_12px_40px_rgba(0,0,0,0.5)] group relative h-64 md:h-auto min-h-[220px]">
              <img 
                src="/gaslamp-quarter.jpg" 
                alt="Historic Gaslamp Quarter archway banner San Diego 619" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-night via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-10 text-[10px] uppercase tracking-widest text-warm-sand font-mono">
                <span>Downtown Gaslamp Quarter</span>
                <a href="#neighborhoods" className="text-burnt-coral hover:underline font-bold">See Map</a>
              </div>
            </div>

          </div>

          {/* Tattoo info and Barrio Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-[#0c2444]/60 border border-burnt-coral/10 p-6 md:p-8 rounded">
            <div className="md:col-span-2">
              <FadeInSection className="space-y-4 text-sm sm:text-base text-warm-sand/85 font-light leading-relaxed">
                <h3 className="font-display text-2xl uppercase tracking-wider text-warm-sand flex items-center gap-2">
                  <Smile className="h-5 w-5 text-burnt-coral" /> The 619 Tattoo Meaning
                </h3>
                <p>
                  Walk through <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Barrio Logan</a> or the <a href="#neighborhoods" className="text-burnt-coral hover:underline font-semibold">Gaslamp Quarter</a>, and you'll spot <strong>"619" tattoos</strong> on the biceps, forearms, and shoulders of artists, athletes, and chefs alike. 
                </p>
                <p>
                  In subcultures across the South Bay, a 619 tattoo represents lifelong allegiances. It means having your character shaped by the neighborhood brick walls, coastal winds, and the legendary bi-national spirit of America's finest corner.
                </p>
              </FadeInSection>
            </div>

            <FadeInSection className="bg-[#0b1f3a] border border-burnt-coral/15 p-6 rounded shadow-[0_8px_30px_rgba(0,0,0,0.5)] h-full flex flex-col justify-between">
              <h4 className="font-display text-base uppercase tracking-widest text-burnt-coral mb-2 flex items-center gap-2">
                <Smile className="h-4 w-4 text-burnt-coral" /> 619 Folklore
              </h4>
              <p className="text-xs text-warm-sand/70 leading-relaxed font-light">
                This powerful dynamic badge links back to regional sports icons like wrestler <a href="#famous" className="text-burnt-coral hover:underline">Rey Mysterio</a> and the iconic <a href="#famous" className="text-burnt-coral hover:underline">SDSU Aztec</a> heritage.
              </p>
            </FadeInSection>
          </div>

          {/* Visual Showcase - Barrio Logan reference */}
          <div className="border border-burnt-coral/15 bg-navy-night p-6 md:p-8 rounded hover:border-burnt-coral/30 transition-colors">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
              
              <FadeInSection className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-burnt-coral/10 border border-burnt-coral/20 flex items-center justify-center text-burnt-coral mx-auto md:mx-0">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h4 className="font-display text-xl uppercase tracking-widest text-warm-sand mt-3">Barrio Murals</h4>
                <p className="text-xs text-warm-sand/65 leading-relaxed font-light">
                  Spray-painted on brick walls, concrete freeway supports under Chicano Park, and local skate parks, the 619 code is immortalized in colorful mural panels.
                </p>
              </FadeInSection>

              <FadeInSection delayMs={100} className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-burnt-coral/10 border border-burnt-coral/20 flex items-center justify-center text-burnt-coral mx-auto md:mx-0">
                  <Heart className="h-5 w-5" />
                </div>
                <h4 className="font-display text-xl uppercase tracking-widest text-warm-sand mt-3">Street Pride</h4>
                <p className="text-xs text-warm-sand/65 leading-relaxed font-light">
                  From street wear brands to local craft breweries naming IPAs, the three numbers are a gold seal of hyper-local street credibility on menus and hats.
                </p>
              </FadeInSection>

              <FadeInSection delayMs={200} className="space-y-2">
                <div className="w-10 h-10 rounded-full bg-burnt-coral/10 border border-burnt-coral/20 flex items-center justify-center text-burnt-coral mx-auto md:mx-0">
                  <Smile className="h-5 w-5" />
                </div>
                <h4 className="font-display text-xl uppercase tracking-widest text-warm-sand mt-3">San Diego Sound</h4>
                <p className="text-xs text-warm-sand/65 leading-relaxed font-light">
                  San Diego’s underground hip-hop, punk rock, and metal bands regularly shout out the 619, embedding it forever into underground music history and West Coast anthems.
                </p>
              </FadeInSection>

            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
