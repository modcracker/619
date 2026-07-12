import { Anchor } from "lucide-react";

export default function Hero() {
  return (
    <header className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-between overflow-hidden bg-navy-night text-warm-sand px-6 py-8 md:py-12 border-b border-burnt-coral/30">
      
      {/* Wave SVG Background Container */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 select-none">
        <svg 
          className="absolute bottom-[-10%] left-1/2 w-[200%] sm:w-[150%] md:w-[120%] h-[350px] md:h-[500px] -translate-x-1/2 animate-wave" 
          viewBox="0 0 1440 400" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Layer 1 - Deep ocean blue */}
          <path 
            d="M0,224 C288,277.3 576,213.3 864,245.3 C1152,277.3 1440,320 1440,320 L1440,400 L0,400 Z" 
            fill="#4A9EBF" 
            fillOpacity="0.15"
          />
          {/* Layer 2 - Intermediate blue */}
          <path 
            d="M0,160 C180,240 420,120 720,180 C1020,240 1260,140 1440,160 L1440,400 L0,400 Z" 
            fill="#4A9EBF" 
            fillOpacity="0.25"
          />
          {/* Layer 3 - Surface marine highlight */}
          <path 
            d="M0,96 C360,192 720,96 1080,160 C1260,192 1380,128 1440,96 L1440,400 L0,400 Z" 
            fill="#4A9EBF" 
            fillOpacity="0.08"
          />
        </svg>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e05c2a08_1px,transparent_1px),linear-gradient(to_bottom,#e05c2a08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] z-0" />

      {/* Top Bar Navigation (Minimalist Header) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Anchor className="h-5 w-5 text-burnt-coral animate-pulse" />
          <span className="font-display text-2xl tracking-wider text-burnt-coral">619.ME</span>
        </div>
        <div className="hidden sm:flex space-x-8 text-xs uppercase tracking-widest font-medium text-warm-sand/70">
          <a href="#history" className="hover:text-burnt-coral transition-colors">History</a>
          <a href="#neighborhoods" className="hover:text-burnt-coral transition-colors">Neighborhoods</a>
          <a href="#lookup" className="hover:text-burnt-coral transition-colors">Zip Lookup</a>
          <a href="#culture" className="hover:text-burnt-coral transition-colors">Culture</a>
          <a href="#famous" className="hover:text-burnt-coral transition-colors">Icons</a>
          <a href="#faq" className="hover:text-burnt-coral transition-colors">FAQ</a>
        </div>
        <div>
          <a 
            href="#inquire" 
            className="px-4 py-2 border border-burnt-coral text-xs uppercase tracking-widest text-burnt-coral hover:bg-burnt-coral hover:text-navy-night transition-all rounded"
          >
            Own 619
          </a>
        </div>
      </div>

      {/* Main Hero Dynamic Visual Container */}
      <div className="relative z-10 w-full max-w-4xl mx-auto flex-grow flex flex-col justify-center items-center text-center my-auto py-12 md:py-24">
        
        {/* Eyebrow Label */}
        <div className="mb-4 inline-flex items-center space-x-3 bg-burnt-coral/10 border border-burnt-coral/20 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-burnt-coral animate-ping" />
          <span className="text-[11px] md:text-xs uppercase tracking-[0.25em] font-medium text-burnt-coral">
            Area Code · San Diego, CA · Since 1984
          </span>
        </div>

        {/* The Mighty 619 Typographic Masterpiece */}
        <div className="relative select-none my-2 md:my-4">
          
          {/* Background Outlined "619" */}
          <h1 
            className="font-display text-[150px] sm:text-[220px] md:text-[320px] leading-none text-transparent tracking-tight block"
            style={{ 
              WebkitTextStroke: "2px #E05C2A",
              textStroke: "2px #E05C2A"
            }}
          >
            619
          </h1>

          {/* Foreground Filled "619" (Animating on Enter) */}
          <h1 
            className="absolute top-0 left-0 right-0 bottom-0 font-display text-[150px] sm:text-[220px] md:text-[320px] leading-none text-burnt-coral tracking-tight animate-text-fill select-none block"
            style={{
              textShadow: "0 0 40px rgba(224, 92, 42, 0.25)"
            }}
          >
            619
          </h1>
        </div>

        {/* Supporting Taglines */}
        <p className="font-display text-3xl sm:text-4xl md:text-5xl uppercase tracking-widest text-warm-sand/95 max-w-2xl balance mt-3">
          San Diego's number. <span className="text-burnt-coral">San Diego's soul.</span>
        </p>

        <p className="font-sans text-sm md:text-base text-warm-sand/65 max-w-lg mx-auto mt-4 leading-relaxed font-light">
          More than an area code, the 619 is a coastal badge of authenticity, a localized heartbeat spanning from Barrio Logan to Coronado beach.
        </p>

        {/* Scroll Indicator Chevron */}
        <div className="mt-8 md:mt-12 animate-bounce">
          <a href="#history" className="text-burnt-coral/60 hover:text-burnt-coral transition-colors" aria-label="Scroll down">
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Decorative Beach Coordinates */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs uppercase tracking-widest text-warm-sand/40">
        <div className="mb-2 md:mb-0">32.7157° N, 117.1611° W</div>
        <div>PACIFIC STANDARD TIME</div>
      </div>

    </header>
  );
}
