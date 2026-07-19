import { LOCATIONS, LocationData } from "../lib/locations";
import { ArrowLeft, ExternalLink, ShieldCheck, Sparkles, AlertCircle, MapPin, Compass, Landmark, Briefcase, Info } from "lucide-react";
import FadeInSection from "./FadeInSection";

interface LocationPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export default function LocationPage({ slug, onNavigate }: LocationPageProps) {
  const data: LocationData = LOCATIONS[slug];

  if (!data) {
    return (
      <div className="min-h-screen bg-navy-night text-warm-sand flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="h-12 w-12 text-burnt-coral mb-4 animate-bounce" />
        <h1 className="font-display text-3xl uppercase tracking-widest text-burnt-coral mb-2">Location Not Found</h1>
        <p className="text-sm text-warm-sand/60 mb-6 max-w-md">The requested 619 regional domain page is not active or has been consolidated.</p>
        <a 
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
          className="px-6 py-3 bg-burnt-coral text-navy-night rounded font-bold uppercase tracking-widest text-xs flex items-center space-x-2 transition-all hover:bg-burnt-coral/90 inline-flex"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to 619 Hub</span>
        </a>
      </div>
    );
  }

  // Get other locations for dense cross-linking SEO
  const otherLocations = Object.values(LOCATIONS).filter((loc) => loc.slug !== slug);

  return (
    <div className="min-h-screen bg-navy-night text-warm-sand flex flex-col selection:bg-burnt-coral selection:text-navy-night antialiased">
      
      {/* Dynamic SEO Header */}
      <header className="sticky top-0 z-50 bg-[#061426]/90 backdrop-blur border-b border-burnt-coral/15 px-6 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <a 
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "instant" });
              onNavigate("/");
            }}
            className="group flex items-center space-x-2 text-xs uppercase tracking-widest text-warm-sand/60 hover:text-burnt-coral transition-colors"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to 619 Core</span>
          </a>

          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-burnt-coral animate-ping" />
            <span className="font-display text-lg tracking-widest font-normal text-warm-sand">619.ME</span>
            <span className="text-warm-sand/35 text-[10px] uppercase font-mono tracking-wider">• GEOGRAPHIC PORTAL</span>
          </div>

          <a
            href="https://www.godaddy.com/domainsearch/find?domainToCheck=619.me"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-burnt-coral hover:bg-burnt-coral/90 text-navy-night text-[10px] font-bold uppercase tracking-widest rounded flex items-center space-x-1.5 transition-all shadow-[0_2px_10px_rgba(224,92,42,0.2)]"
          >
            <ExternalLink className="h-3 w-3" />
            <span>Acquire Domain</span>
          </a>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow py-12 md:py-20 px-6 max-w-6xl mx-auto w-full space-y-16">
        
        {/* Dynamic Location Hero Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Main Info Block */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            <FadeInSection>
              <div className="flex items-center space-x-2 text-burnt-coral font-mono text-[10px] uppercase tracking-widest mb-3">
                <MapPin className="h-4.5 w-4.5 text-burnt-coral" />
                <span>Premium Regional Landmark • {data.name}</span>
              </div>
              
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-warm-sand leading-tight mb-4">
                {data.title}
              </h1>
              
              <p className="text-base sm:text-lg text-burnt-coral font-light leading-relaxed mb-6">
                {data.subtitle}
              </p>
              
              <p className="text-sm sm:text-base text-warm-sand/80 leading-relaxed font-light font-sans">
                {data.audiencePitch}
              </p>
            </FadeInSection>

            {/* Local Context Box */}
            <FadeInSection delayMs={100} className="bg-[#0b1f3a]/40 border-l-2 border-burnt-coral/40 p-4 rounded-r mt-6">
              <span className="text-[10px] font-mono text-burnt-coral uppercase tracking-widest block mb-1">Local Geography Anchor</span>
              <p className="text-xs text-warm-sand/70 italic leading-relaxed">
                "{data.localContext}"
              </p>
            </FadeInSection>

          </div>

          {/* Asset Image Card & High Conversion Pitch Deck */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0b1f3a] border border-burnt-coral/15 rounded p-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)] relative overflow-hidden">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-burnt-coral/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="rounded overflow-hidden border border-burnt-coral/10 mb-6 group relative h-44 shadow-lg">
                <img 
                  src={data.image} 
                  alt={`${data.name} in San Diego's 619 area code`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-night via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-2 left-2 text-[8px] font-mono uppercase tracking-widest text-warm-sand/80 bg-navy-night/80 px-2 py-0.5 rounded">
                  {data.name} Core Scene
                </span>
              </div>

              <div className="flex items-center space-x-2 text-burnt-coral mb-3">
                <Sparkles className="h-4 w-4 animate-spin-slow" />
                <span className="text-xs font-mono uppercase tracking-widest font-bold">Domain Availability Check</span>
              </div>

              <h2 className="font-display text-4xl uppercase tracking-tighter text-warm-sand mb-2 flex items-baseline gap-1">
                619.me <span className="text-xs text-burnt-coral font-mono tracking-widest uppercase font-bold">FOR SALE</span>
              </h2>

              <p className="text-xs text-warm-sand/65 font-light leading-relaxed mb-6">
                Secure the premium, high-prestige <strong>619.me</strong> asset to redirect customers directly to your {data.name} business, listings, or portal. Own the numeric identity of San Diego's heart.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-[#0c2444] border border-burnt-coral/10 p-3.5 rounded flex items-start space-x-3">
                <ShieldCheck className="h-5 w-5 text-burnt-coral shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-[#E05C2A] font-bold">Transfer Security Guaranteed</h4>
                  <p className="text-[11px] text-warm-sand/70 font-light">Secure holding and standard escrow routing via premium registrar partnerships.</p>
                </div>
              </div>

              <a
                href="https://www.godaddy.com/domainsearch/find?domainToCheck=619.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-burnt-coral hover:bg-burnt-coral/95 text-navy-night font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 rounded transition-all shadow-[0_4px_25px_rgba(224,92,42,0.3)] hover:-translate-y-0.5"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Acquire 619.me for {data.name}</span>
              </a>
            </div>

          </div>

        </div>

        {/* Local Keywords & Tag Cloud SEO Booster */}
        <FadeInSection className="bg-[#051324] border border-burnt-coral/10 rounded-lg p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#E05C2A] font-bold mb-1 flex items-center gap-1.5">
                <Compass className="h-4 w-4" /> SEO Index Keywords Map
              </h4>
              <p className="text-[11px] text-warm-sand/50 font-sans">
                These geo-mapped terms anchor 619.me in active search engines to accelerate local search impressions:
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:max-w-xl">
              {data.localKeywords.map((keyword) => (
                <span key={keyword} className="text-[10px] uppercase font-mono tracking-wider bg-burnt-coral/5 border border-burnt-coral/10 text-warm-sand/75 px-3 py-1 rounded">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </FadeInSection>

        {/* Highlights Grid */}
        <div className="space-y-6">
          <div className="border-b border-burnt-coral/15 pb-4">
            <h2 className="font-display text-2xl uppercase tracking-wider text-burnt-coral flex items-center gap-2">
              <Landmark className="h-5 w-5 text-burnt-coral" /> Key Brand Advantages in {data.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.keyHighlights.map((high, idx) => (
              <div 
                key={high.title}
                className="bg-[#0b1f3a]/20 border border-burnt-coral/5 hover:border-burnt-coral/25 p-5 rounded transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-burnt-coral/5 border border-burnt-coral/15 flex items-center justify-center text-burnt-coral text-xs font-mono font-bold mb-4 group-hover:bg-burnt-coral/10">
                  {idx + 1}
                </div>
                <h3 className="text-sm font-display uppercase tracking-widest text-warm-sand mb-2 group-hover:text-burnt-coral transition-colors">
                  {high.title}
                </h3>
                <p className="text-xs text-warm-sand/65 leading-relaxed font-light">
                  {high.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tailored Local FAQs */}
        <div className="space-y-6">
          <div className="border-b border-burnt-coral/15 pb-4">
            <h2 className="font-display text-2xl uppercase tracking-wider text-burnt-coral flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-burnt-coral" /> Technical Domain & Search FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {data.faqs.map((faq) => (
              <div key={faq.q} className="bg-[#0b1f3a]/30 p-5 rounded border border-burnt-coral/10 hover:border-burnt-coral/15 transition-all">
                <h4 className="text-sm font-display uppercase tracking-wider text-warm-sand mb-2 flex items-start gap-2">
                  <span className="text-[#E05C2A] font-mono">Q.</span>
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs sm:text-sm text-warm-sand/75 leading-relaxed font-light pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* DENSE CROSSLINKING SEO MAP */}
        <FadeInSection className="border-t border-burnt-coral/15 pt-12 space-y-6">
          <div className="text-center md:text-left">
            <h2 className="font-display text-xl uppercase tracking-widest text-burnt-coral mb-2 flex items-center justify-center md:justify-start gap-1.5">
              <Info className="h-4.5 w-4.5" /> High-Authority Regional Nodes sitemap.xml
            </h2>
            <p className="text-xs text-warm-sand/40 max-w-2xl font-light font-sans">
              Search engine optimization relies heavily on logical internal link paths. Navigate other key 619 territory pages below to keep search crawls responsive.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherLocations.map((other) => (
              <a
                key={other.slug}
                href={`/${other.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "instant" });
                  onNavigate(`/${other.slug}`);
                }}
                className="group p-4 bg-[#0a1e36] border border-burnt-coral/10 hover:border-burnt-coral/30 rounded text-left transition-all hover:transform hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xs text-burnt-coral font-mono uppercase tracking-widest mb-1 group-hover:text-burnt-coral transition-colors">
                    Own {other.name} 619 Space
                  </h3>
                  <h4 className="text-sm font-display uppercase tracking-wider text-warm-sand group-hover:text-burnt-coral transition-colors line-clamp-1 mb-2">
                    {other.title}
                  </h4>
                  <p className="text-[11px] text-warm-sand/60 font-sans font-light line-clamp-2">
                    {other.tagline}
                  </p>
                </div>
                <div className="mt-4 text-[10px] text-burnt-coral font-bold uppercase tracking-widest group-hover:underline flex items-center justify-between">
                  <span>Explore Sector</span>
                  <span className="font-mono">→</span>
                </div>
              </a>
            ))}
          </div>
        </FadeInSection>

      </main>

      {/* Dynamic Location Footer */}
      <footer className="bg-[#051324] text-warm-sand/55 py-12 px-6 border-t border-burnt-coral/20 text-xs text-center relative z-10 mt-12">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-2">
            <span className="font-display text-xl text-burnt-coral tracking-wider">619.ME</span>
            <span className="text-warm-sand/20 font-light">|</span>
            <span className="font-sans font-light text-[11px] uppercase tracking-widest text-[#F5F0E8]/40">
              {data.name} Regional Landing Node
            </span>
          </div>

          <p className="text-[10px] leading-relaxed font-light font-sans max-w-sm md:text-right">
            Providing search engine mapping across the historic 1984 telecom boundaries of San Diego County. All local trademarks represented belong structurally to their organic communities.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mt-6 pt-6 border-t border-burnt-coral/5 flex flex-col md:flex-row justify-between gap-4 text-[9px] uppercase tracking-widest text-warm-sand/35 font-mono">
          <p>© {new Date().getFullYear()} 619.ME • <a href="https://feelize.com/start" target="_blank" rel="noopener noreferrer" className="underline decoration-burnt-coral/30 hover:decoration-burnt-coral hover:text-burnt-coral">Design by Feelize</a></p>
          <div className="flex space-x-4">
            <a 
              href="/" 
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/");
              }} 
              className="hover:text-burnt-coral transition-colors"
            >
              Main Hub
            </a>
            <a href="https://www.godaddy.com/domainsearch/find?domainToCheck=619.me" target="_blank" rel="noopener noreferrer" className="hover:text-burnt-coral transition-all">GoDaddy Portal</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
