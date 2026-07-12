import React, { useState, useMemo } from "react";
import { Search, MapPin, Hash, Clock, ShieldCheck, HelpCircle } from "lucide-react";
import { ZIP_CODES, ZipCodeEntry } from "../lib/zipcodes";

export default function LookupTool() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCityFilter, setSelectedCityFilter] = useState("All");

  const filteredZips = useMemo(() => {
    return ZIP_CODES.filter((item) => {
      const matchesSearch =
        item.zip.includes(searchTerm) ||
        item.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.neighborhood.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCity =
        selectedCityFilter === "All" || item.city === selectedCityFilter;

      return matchesSearch && matchesCity;
    });
  }, [searchTerm, selectedCityFilter]);

  const uniqueCities = useMemo(() => {
    return ["All", ...Array.from(new Set(ZIP_CODES.map((item) => item.city)))];
  }, []);

  return (
    <section id="lookup" className="py-20 px-6 bg-navy-night relative border-b border-burnt-coral/20">
      {/* Decorative subtle visual elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-burnt-coral/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-[#4A9EBF]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-burnt-coral text-xs uppercase tracking-widest font-mono mb-2">
            <span className="w-2 h-2 rounded-full bg-burnt-coral animate-ping" />
            <span>Interactive Regional Index</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl uppercase tracking-wider text-warm-sand mb-4">
            619 Area Code Lookup &amp; Map Registry
          </h2>
          <p className="text-sm text-warm-sand/65 leading-relaxed font-light font-sans">
            Instantly search San Diego ZIP codes, historic neighborhood bounds, and metropolitan overlay regions assigned under the authority of California's most culturally recognized area code.
          </p>
        </div>

        {/* Technical Fast Facts Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <div className="p-5 bg-[#061426] border border-burnt-coral/10 rounded-lg flex items-start space-x-3 hover:border-burnt-coral/20 transition-all">
            <Hash className="h-5 w-5 text-burnt-coral mt-1 flex-shrink-0" />
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#E05C2A] font-mono block mb-1">Code Value</span>
              <h3 className="font-display text-lg uppercase text-warm-sand">619 California</h3>
              <p className="text-[11px] text-warm-sand/50 leading-relaxed font-light mt-1">
                Split from 714 in 1984; covers metro San Diego &amp; South Bay.
              </p>
            </div>
          </div>

          <div className="p-5 bg-[#061426] border border-burnt-coral/10 rounded-lg flex items-start space-x-3 hover:border-burnt-coral/20 transition-all">
            <Clock className="h-5 w-5 text-burnt-coral mt-1 flex-shrink-0" />
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#E05C2A] font-mono block mb-1">Time Zone</span>
              <h3 className="font-display text-lg uppercase text-warm-sand">Pacific Standard</h3>
              <p className="text-[11px] text-warm-sand/50 leading-relaxed font-light mt-1">
                PST (UTC-8) / PDT (UTC-7) with standard Daylight Savings.
              </p>
            </div>
          </div>

          <div className="p-5 bg-[#061426] border border-burnt-coral/10 rounded-lg flex items-start space-x-3 hover:border-burnt-coral/20 transition-all">
            <ShieldCheck className="h-5 w-5 text-burnt-coral mt-1 flex-shrink-0" />
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#E05C2A] font-mono block mb-1">Overlay Status</span>
              <h3 className="font-display text-lg uppercase text-warm-sand">858 Integrated</h3>
              <p className="let-[11px] text-warm-sand/50 leading-relaxed font-light mt-1">
                Merged in 2018. Requires full 10-digit dialing for local calls.
              </p>
            </div>
          </div>

          <div className="p-5 bg-[#061426] border border-burnt-coral/10 rounded-lg flex items-start space-x-3 hover:border-burnt-coral/20 transition-all">
            <HelpCircle className="h-5 w-5 text-burnt-coral mt-1 flex-shrink-0" />
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#E05C2A] font-mono block mb-1">Crawl Status</span>
              <h3 className="font-display text-lg uppercase text-warm-sand">Verified Node</h3>
              <p className="text-[11px] text-warm-sand/50 leading-relaxed font-light mt-1">
                Fully linked with dynamic JSON-LD mapping specifications.
              </p>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#061426] border border-burnt-coral/15 rounded-xl p-6 mb-8 relative">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Real Search Input */}
            <div className="relative w-full md:w-2/3">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <Search className="h-4 w-4 text-burnt-coral" />
              </span>
              <input
                id="zip-search-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search ZIP code (e.g., 92104), city (e.g., Coronado), or neighborhood name..."
                className="w-full bg-navy-night text-warm-sand placeholder:text-warm-sand/30 border border-burnt-coral/20 rounded px-4 py-3 pl-10 text-xs uppercase tracking-widest focus:outline-none focus:border-burnt-coral transition-colors"
              />
            </div>

            {/* City Segment Selector Filter */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto justify-end">
              {uniqueCities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCityFilter(city)}
                  className={`px-3 py-1.5 rounded text-[10px] uppercase tracking-wider font-mono font-medium transition-all cursor-pointer ${
                    selectedCityFilter === city
                      ? "bg-burnt-coral text-navy-night font-bold"
                      : "bg-navy-night text-warm-sand/55 border border-burnt-coral/10 hover:border-burnt-coral/30"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Live filtered list card output or empty block */}
        <div className="bg-[#051121] border border-burnt-coral/10 rounded-xl overflow-hidden">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#061426] border-b border-burnt-coral/15 text-[9px] uppercase tracking-[0.2em] text-burnt-coral font-mono">
                  <th className="py-4 px-6 font-bold">Zip Code</th>
                  <th className="py-4 px-6 font-bold">City / Location</th>
                  <th className="py-4 px-6 font-bold">Neighborhood / Sector</th>
                  <th className="py-4 px-6 font-bold">Area Code</th>
                  <th className="py-4 px-6 font-bold">Time Zone</th>
                  <th className="py-4 px-6 font-bold">System Status</th>
                  <th className="py-4 px-6 font-bold text-right">Coordinates</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-burnt-coral/5 text-xs font-sans text-warm-sand/85">
                {filteredZips.length > 0 ? (
                  filteredZips.map((item) => (
                    <tr 
                      key={item.zip} 
                      className="hover:bg-burnt-coral/5 transition-colors group"
                    >
                      <td className="py-3 px-6 font-mono text-[#E05C2A] font-bold tracking-widest">
                        {item.zip}
                      </td>
                      <td className="py-3 px-6 uppercase font-display tracking-wider text-warm-sand group-hover:text-burnt-coral transition-colors">
                        {item.city}
                      </td>
                      <td className="py-3 px-6 text-warm-sand/75">
                        {item.neighborhood}
                      </td>
                      <td className="py-3 px-6 font-mono text-xs text-[#4A9EBF]">
                        {item.areaCode}
                      </td>
                      <td className="py-3 px-6 text-[11px] text-warm-sand/55">
                        {item.timezone}
                      </td>
                      <td className="py-3 px-6">
                        <span className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-green-500/10 text-[9px] uppercase tracking-wider font-mono text-green-400">
                          <span className="w-1 h-1 rounded-full bg-green-400" />
                          <span>{item.status}</span>
                        </span>
                      </td>
                      <td className="py-3 px-6 font-mono text-[10px] text-warm-sand/35 text-right whitespace-nowrap">
                        <span className="inline-flex items-center">
                          <MapPin className="h-3 w-3 text-burnt-coral/30 mr-1" />
                          {item.coordinates}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-warm-sand/40 font-mono text-xs uppercase tracking-widest">
                      No matching 619 regional coordinates discovered.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-4 bg-[#061426] border-t border-burnt-coral/10 text-center text-[10px] uppercase tracking-widest text-warm-sand/35 font-mono">
            Showing {filteredZips.length} of {ZIP_CODES.length} authentic 619 territorial entries.
          </div>

        </div>

        {/* Detailed SEO Information Article Block (Rich contextual semantic keywords) */}
        <div className="mt-12 p-8 bg-[#061426]/50 border border-burnt-coral/10 rounded-xl space-y-6 text-xs text-warm-sand/75 leading-relaxed font-sans">
          <h3 className="font-display text-lg uppercase tracking-wider text-burnt-coral">
            Technical &amp; Historical Overlay Details of California Area Code 619
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-light">
            <p>
              California area code 619 is a key telecommunications resource serving the southern-most region of the state, centered on the metropolitan city of San Diego and expanding through the South Bay, East County, and key unincorporated borders. Originally implemented on November 5, 1984, the 619 code was carved out of the vast 714 area code to serve the massive population boom across San Diego County. Since its creation, it has undergone several geographic splits, including the creation of the 760 area code in 1997 and the 858 area code in 1999 to service San Diego's high-tech northern biotech corridors.
            </p>
            <p>
              In a historical move reflecting advanced carrier network conservation, the California Public Utilities Commission (CPUC) approved the integration of 619 and 858 as a single geographic overlay complex on June 16, 2018. This consolidated system eliminated boundaries between the two districts, meaning that both 619 and 858 numbers can be assigned across the same territorial footprints. Today, local callers are required to perform mandatory 1+10-digit dialing to complete calls, securing the cultural legacy of 619 as the original telephone identity for both historic landmarks and modern coastal enterprises.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
