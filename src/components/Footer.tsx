import React from 'react';
import { ArrowUp, MapPin, Mail, Instagram, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10 pt-16 pb-12 font-ui">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Manifesto */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 bg-white text-black flex items-center justify-center font-bold text-xs">
                DS
              </div>
              <span className="font-extrabold text-[16px] tracking-tight">
                DIKAS STUDIO
              </span>
            </div>
            <p className="text-[13px] text-neutral-400 font-normal leading-relaxed max-w-sm">
              Independent digital type foundry crafting bespoke display, script, and serif typefaces in Bogor, West Java, Indonesia.
            </p>
            <div className="text-[11px] font-mono-tech text-neutral-500 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF3B1F]" />
              <span>Bogor, Indonesia • GMT+7</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3 space-y-2 text-[13px] font-mono-tech">
            <div className="text-[10px] uppercase text-[#FF3B1F] tracking-wider mb-2 font-bold">
              Navigation
            </div>
            <div><a href="#catalog" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white transition-colors">01. The Catalog</a></div>
            <div><a href="#lab" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white transition-colors">02. Type Lab Tester</a></div>
            <div><a href="#inspector" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white transition-colors">03. Glyph Inspector</a></div>
            <div><a href="#specimens" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white transition-colors">04. In-Situ Specimens</a></div>
            <div><a href="#licensing" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white transition-colors">05. Licensing &amp; EULA</a></div>
            <div><a href="#about" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white transition-colors">06. About Foundry</a></div>
          </div>

          {/* Col 3: Typefaces */}
          <div className="md:col-span-4 space-y-2 text-[13px] font-mono-tech">
            <div className="text-[10px] uppercase text-[#FF3B1F] tracking-wider mb-2 font-bold">
              Released Typefaces
            </div>
            <div><a href="#lab" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white">Amorenchia — Serif (5 Styles)</a></div>
            <div><a href="#lab" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white">Rothen — Serif &amp; Swash (5 Styles)</a></div>
            <div><a href="#lab" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white">de Floras — Script Calligraphy</a></div>
            <div><a href="#lab" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white">Almine — Heavy Display Didone</a></div>
            <div><a href="#lab" className="inline-flex items-center min-h-[36px] text-neutral-300 hover:text-white">Brotherland — Vintage Western Slab</a></div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Scroll to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-tech text-neutral-500 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Dikas Studio (Andika Setiawan &amp; Muthia Fajrijannah). All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <span>OTF • TTF • WOFF • WOFF2</span>
            <button
              onClick={scrollToTop}
              className="min-h-[40px] px-3 py-1 flex items-center gap-1.5 text-neutral-300 hover:text-white uppercase transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#FF3B1F]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
