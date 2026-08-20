import React from 'react';
import { FONTS } from '../data/fonts';
import { Sparkles, ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onSelectFont: (fontId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectFont }) => {
  return (
    <section id="hero" className="border-b border-[#0A0A0A]/12 pt-8 sm:pt-14 lg:pt-20 bg-[#FFFFFF]">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
        
        {/* Main Hero Layout Grid: Left column contains eyebrow + big heading; Right column contains description + CTA buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-end pb-10 sm:pb-16">
          
          {/* Left Column: Eyebrow + "Type with character." Heading */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-end">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono-tech text-[#8C8C8C] uppercase tracking-wider mb-4 sm:mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FF3B1F] animate-ping" />
              <span>Independent Type Foundry — Bogor, Indonesia</span>
            </div>

            <h1 className="font-amorenchia text-[38px] min-[380px]:text-[44px] min-[480px]:text-[56px] sm:text-[80px] md:text-[100px] lg:text-[116px] font-normal leading-[0.92] tracking-[-0.02em] text-[#0A0A0A] break-words">
              Type with<br />
              <span className="italic font-light">character.</span>
            </h1>
          </div>

          {/* Right Column: Description + CTA Action Buttons */}
          <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-end space-y-5 sm:space-y-6">
            <p className="font-ui text-[14px] sm:text-[15px] leading-relaxed text-[#5A5A5A] font-normal">
              Handcrafted serif, expressive script, and high-impact display typefaces crafted for distinctive branding, editorial publications, and luxury packaging.
            </p>

            {/* Action buttons: stacked vertically on mobile (<640px), inline on sm+ */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1 sm:pt-2">
              <a
                id="hero-explore-fonts-btn"
                href="#catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0A0A0A] text-white px-6 py-3.5 text-[12px] font-semibold uppercase tracking-wider hover:bg-[#FF3B1F] transition-colors min-h-[44px]"
              >
                <span>Explore Fonts</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
              <a
                id="hero-launch-lab-btn"
                href="#lab"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#0A0A0A] text-[#0A0A0A] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-wider hover:bg-[#0A0A0A] hover:text-white transition-colors min-h-[44px]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#FF3B1F]" />
                <span>Launch Type Lab</span>
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Marquee Strip */}
      <div className="border-t border-[#0A0A0A]/12 overflow-hidden bg-neutral-900 text-white select-none py-3.5 sm:py-6">
        <div className="animate-marquee flex items-center">
          {/* Double mapped to ensure seamless looping */}
          {[...FONTS, ...FONTS].map((font, idx) => (
            <div
              key={`${font.id}-${idx}`}
              onClick={() => onSelectFont(font.id)}
              className="inline-flex items-center cursor-pointer px-5 sm:px-10 md:px-12 group transition-opacity hover:opacity-100 opacity-80 shrink-0"
            >
              <span className="text-[10px] sm:text-[11px] font-mono-tech text-[#FF3B1F] mr-2.5 sm:mr-3">
                {font.tag}
              </span>
              <span
                className={`text-[30px] min-[420px]:text-[38px] sm:text-[54px] md:text-[72px] leading-none tracking-tight group-hover:text-[#FF3B1F] transition-colors ${font.fontClass}`}
              >
                {font.label}
              </span>
              <span className="text-neutral-600 ml-5 sm:ml-10 md:ml-12 font-light text-lg sm:text-2xl">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
