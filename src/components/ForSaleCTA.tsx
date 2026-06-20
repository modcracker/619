import FadeInSection from "./FadeInSection";
import { ExternalLink, ShieldCheck, ArrowRight, Sparkles, AlertCircle } from "lucide-react";

export default function ForSaleCTA() {
  return (
    <section id="inquire" className="relative bg-navy-night text-warm-sand py-24 px-6">
      
      {/* Dynamic background element */}
      <div className="absolute inset-0 bg-radial-gradient from-[rgba(224,92,42,0.05)] via-transparent to-transparent pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Pitch deck title card container */}
        <FadeInSection className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 bg-burnt-coral/10 border border-burnt-coral/20 px-3 py-1 rounded text-xs text-burnt-coral font-mono uppercase tracking-widest mb-4">
            <Sparkles className="h-3 w-3 animate-spin" />
            <span>Digital Asset Investment Portfolio</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-wider text-burnt-coral text-balance leading-none mb-4">
            Own the Identity of San Diego
          </h2>
          <p className="text-sm sm:text-base text-warm-sand/65 max-w-lg mx-auto font-light leading-relaxed">
            The domain <strong className="text-warm-sand">619.me</strong> is a premium, memorable cultural gateway capturing San Diego's original dialing signal.
          </p>
        </FadeInSection>

        {/* Pitch Card: border 1px styled with solid coral and navy background */}
        <FadeInSection className="max-w-2xl mx-auto border border-burnt-coral bg-navy-night/95 rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden">
          
          {/* Accent header of the Pitch card */}
          <div className="bg-burnt-coral/10 border-b border-burnt-coral/30 px-8 py-5 flex items-center justify-between col-span-2">
            <span className="font-display text-2xl tracking-widest text-[#E05C2A]">
              619.ME — AVAILABLE NOW
            </span>
            <div className="flex items-center space-x-1.5 bg-[#E05C2A]/20 text-[#E05C2A] text-[9px] uppercase tracking-wider font-semibold py-1 px-2.5 rounded border border-[#E05C2A]/30">
              <ShieldCheck className="h-3 w-3" />
              <span>Verifiable Asset</span>
            </div>
          </div>

          <div className="p-8 space-y-8">
            
            {/* Value metrics grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider font-mono text-warm-sand/40">Market Size</span>
                <p className="font-display text-3xl text-burnt-coral leading-none">3.3 Million</p>
                <p className="text-xs text-warm-sand/60 font-light">San Diego County population base.</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider font-mono text-warm-sand/40">Organic Demand</span>
                <p className="font-display text-3xl text-burnt-coral leading-none">Thousands</p>
                <p className="text-xs text-warm-sand/60 font-light">Local monthly searches for "619".</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs uppercase tracking-wider font-mono text-warm-sand/40">Domain Character</span>
                <p className="font-display text-3xl text-burnt-coral leading-none">5 Letters</p>
                <p className="text-xs text-warm-sand/60 font-light">Ultra-short .me extension for high memorability.</p>
              </div>

            </div>

            {/* Strategic Fit List */}
            <div className="border-t border-burnt-coral/20 pt-6">
              <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-warm-sand/50 font-sans mb-4">
                Strategic Value Opportunities
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-warm-sand/80 font-light">
                <div className="flex items-start space-x-2.5">
                  <ArrowRight className="h-4 w-4 text-burnt-coral shrink-0 mt-0.5" />
                  <span>A lifestyle, streetwear, or beach apparel brand.</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <ArrowRight className="h-4 w-4 text-burnt-coral shrink-0 mt-0.5" />
                  <span>A modern hyper-local digital newsletter or media outlet.</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <ArrowRight className="h-4 w-4 text-burnt-coral shrink-0 mt-0.5" />
                  <span>A tourism aggregator, community guide, or restaurant finder.</span>
                </div>
                <div className="flex items-start space-x-2.5">
                  <ArrowRight className="h-4 w-4 text-burnt-coral shrink-0 mt-0.5" />
                  <span>A high-end real estate brokerage seeking immediate prestige.</span>
                </div>
              </div>
            </div>

            {/* CTA action wrapper */}
            <div className="border-t border-burnt-coral/20 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <p className="text-xs uppercase tracking-widest text-[#E05C2A]/70 mb-1 font-semibold">Immediate Acquisition</p>
                <p className="text-sm font-sans text-warm-sand/77 font-light">Direct and secure transfer processes through premium registrar services.</p>
              </div>

              <a
                href="https://www.godaddy.com/domainsearch/find?domainToCheck=619.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-burnt-coral hover:bg-burnt-coral/90 text-navy-night font-bold uppercase tracking-widest text-xs flex items-center justify-center space-x-2 rounded transition-all shadow-[0_4px_20px_rgba(224,92,42,0.3)] hover:transform hover:-translate-y-0.5"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Acquire Domain</span>
              </a>
            </div>

          </div>

        </FadeInSection>

        {/* Security Warning notice */}
        <FadeInSection className="max-w-2xl mx-auto mt-6 flex items-start space-x-3 text-[11px] text-warm-sand/40 bg-burnt-coral/[0.03] border border-burnt-coral/10 p-3 rounded">
          <AlertCircle className="h-4.5 w-4.5 text-burnt-coral/40 shrink-0 mt-0.5" />
          <p className="leading-relaxed font-sans">
            Acquiring premium region-authentic domain assets provides local search ranking advantages and sets immediate customer confidence over long-tail variations. For serious branding inquiries only.
          </p>
        </FadeInSection>

      </div>
    </section>
  );
}
