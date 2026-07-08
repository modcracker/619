import React, { useState, useEffect } from "react";
import { Tag, ExternalLink } from "lucide-react";

interface BuyDomainFloatingBadgeProps {
  currentPath: string;
}

export default function BuyDomainFloatingBadge({ currentPath }: BuyDomainFloatingBadgeProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Elegant fade-in after a generic micro-second load
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleAcquireClick = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // If we are on a custom subpage/location path, navigate back to home and scroll to inquire.
    // Otherwise, scroll straight to the inquiry deck!
    const cleanPath = currentPath.split("?")[0].split("#")[0].replace(/^\//, "");
    
    if (cleanPath !== "") {
      // Direct deep link to register sale on GoDaddy or go home section
      window.open("https://www.godaddy.com/domainsearch/find?domainToCheck=619.me", "_blank", "noopener,noreferrer");
    } else {
      const target = document.getElementById("inquire");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        window.open("https://www.godaddy.com/domainsearch/find?domainToCheck=619.me", "_blank", "noopener,noreferrer");
      }
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
      <button
        id="buy-domain-floating-trigger"
        onClick={handleAcquireClick}
        className="px-5 py-3.5 bg-gradient-to-r from-burnt-coral to-[#E05C2A] hover:from-[#E05C2A] hover:to-burnt-coral text-navy-night border border-burnt-coral/50 hover:border-burnt-coral rounded-full flex items-center space-x-2.5 text-xs font-mono uppercase tracking-widest font-bold shadow-[0_12px_40px_rgba(224,92,42,0.4)] cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300 group"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
        <span>Buy 619.me Domain</span>
        <Tag className="h-3.5 w-3.5 text-navy-night group-hover:rotate-12 transition-transform duration-300" />
      </button>
    </div>
  );
}
