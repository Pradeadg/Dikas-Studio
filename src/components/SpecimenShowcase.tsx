import React, { useState } from 'react';
import { FONTS } from '../data/fonts';
import { Sparkles, ArrowRight, Download, Eye } from 'lucide-react';
import { downloadSpecimenKit } from '../lib/fontHelpers';

interface SpecimenShowcaseProps {
  onSelectForLab: (fontId: string) => void;
  onShowToast: (msg: string) => void;
}

export const SpecimenShowcase: React.FC<SpecimenShowcaseProps> = ({
  onSelectForLab,
  onShowToast,
}) => {
  const [activeSpecimenIndex, setActiveSpecimenIndex] = useState<number>(0);

  const specimens = [
    {
      fontId: 'amorenchia',
      title: 'Haute Parfumerie & Botanical House',
      subtitle: 'Editorial Spread & Luxury Packaging',
      tag: '01 / LUXURY EDITORIAL',
      bgGradient: 'bg-neutral-900 text-white',
      accentColor: 'text-[#E5D4C0]',
      headline: 'FLEUR D’ORANGE & VÉTIVER SAUVAGE',
      body: 'Bespoke distillation of nocturnal jasmine petals, Bergamot Calabria, and smoky cedarwood harvested in Grasse.',
      meta: 'Amorenchia 300 Light + 600 Semibold • Small Caps Active',
      layout: 'editorial'
    },
    {
      fontId: 'rothen',
      title: 'Domaine de la Vallée Noire',
      subtitle: 'Artisanal Reserve Wine Label',
      tag: '02 / PACKAGING & SWASH',
      bgGradient: 'bg-[#18181B] text-[#F4F4F5]',
      accentColor: 'text-[#F59E0B]',
      headline: 'MILLÉSIME GRAND CRU 2019',
      body: 'Aged in charred French oak barrels on steep volcanic slopes. Expressive swashes evoke the cascading hillside vines.',
      meta: 'Rothen Black 900 + Italic Swash Alternates Enabled',
      layout: 'wine'
    },
    {
      fontId: 'defloras',
      title: 'Botanical Wedding & Monogram Suite',
      subtitle: 'Artisanal Calligraphy Invitation',
      tag: '03 / WEDDING & STATIONERY',
      bgGradient: 'bg-[#F5F2EB] text-[#292524]',
      accentColor: 'text-[#84754E]',
      headline: 'Together with their families',
      body: 'Request the honor of your presence at the solemnization of their marriage under the canopy of olive groves in Tuscany.',
      meta: 'de Floras Script • Contextual Ligatures Active',
      layout: 'wedding'
    },
    {
      fontId: 'almine',
      title: 'BRUTALIST FASHION & ARCHIVE',
      subtitle: 'Monograph Exhibition Poster',
      tag: '04 / DISPLAY & POSTER',
      bgGradient: 'bg-[#FF3B1F] text-white',
      accentColor: 'text-black',
      headline: 'RADICAL FORM 1984—2024',
      body: 'A retrospective catalogue examining monumental typographic weight, architectural structure, and oversized proportions.',
      meta: 'Almine Display Regular • Ultra-tight Optical Kerning',
      layout: 'poster'
    },
    {
      fontId: 'brotherland',
      title: 'Old Timber Heritage Coffee Roasters',
      subtitle: 'Vintage Letterpress Tin Label',
      tag: '05 / RETRO PACKAGING',
      bgGradient: 'bg-[#261E1A] text-[#EDE0D4]',
      accentColor: 'text-[#DDA15E]',
      headline: 'SLOW ROASTED HIGHLAND BEANS',
      body: 'Hand-sorted Arabica harvested from misty volcanic peaks in Java, roasted over seasoned tamarind wood.',
      meta: 'Brotherland Slab 400 • Authentic Wood Type Ligatures',
      layout: 'vintage'
    }
  ];

  const current = specimens[activeSpecimenIndex];
  const relatedFont = FONTS.find(f => f.id === current.fontId) || FONTS[0];

  const handleDownload = () => {
    downloadSpecimenKit(relatedFont, 'Editorial Specimen Evaluation');
    onShowToast(`Downloaded specimen sheet for ${relatedFont.label}`);
  };

  return (
    <section id="specimens" className="py-20 border-b border-[#0A0A0A]/12 bg-[#FFFFFF]">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-[#0A0A0A]/12">
          <div>
            <div className="text-[11px] font-mono-tech text-[#8C8C8C] uppercase tracking-wider mb-2">
              04 / In-Context Design Applications
            </div>
            <h2 className="font-ui font-extrabold text-[24px] sm:text-[28px] tracking-tight uppercase text-[#0A0A0A]">
              Typographic Specimen Showcase
            </h2>
          </div>
          <p className="font-mono-tech text-[12px] text-[#8C8C8C] max-w-sm">
            Lihat bagaimana setiap rupa huruf bekerja dalam desain nyata: dari kemasan parfum mewah, label wine, hingga poster brutalist.
          </p>
        </div>

        {/* Specimen Navigation Tabs: Horizontal scroll on mobile */}
        <div className="overflow-x-auto pb-3 mb-8 -mx-6 sm:mx-0 px-6 sm:px-0 flex gap-2 scrollbar-none">
          {specimens.map((spec, i) => (
            <button
              key={spec.fontId}
              onClick={() => setActiveSpecimenIndex(i)}
              className={`min-h-[42px] px-4 py-2.5 text-[12px] font-mono-tech border transition-all flex items-center gap-2 shrink-0 whitespace-nowrap ${
                activeSpecimenIndex === i
                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] font-bold'
                  : 'border-[#0A0A0A]/15 hover:border-[#0A0A0A] text-[#5A5A5A]'
              }`}
            >
              <span className="text-[10px] text-[#8C8C8C]">0{i + 1}</span>
              <span>{spec.title}</span>
            </button>
          ))}
        </div>

        {/* Main Specimen Artboard Stage */}
        <div className={`border border-[#0A0A0A]/15 p-6 sm:p-10 lg:p-14 transition-all duration-300 relative overflow-hidden ${current.bgGradient}`}>
          
          {/* Top Tag & Meta */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 border-b border-current/20 pb-4 mb-8 sm:mb-10 text-[11px] font-mono-tech">
            <span className="uppercase tracking-wider font-semibold">
              {current.tag}
            </span>
            <span className="opacity-70">
              {current.meta}
            </span>
          </div>

          {/* Typographic Core Layout */}
          <div className="my-6 sm:my-8 max-w-3xl space-y-4 sm:space-y-6">
            <div className="text-[11px] sm:text-[12px] font-mono-tech uppercase tracking-widest opacity-80">
              {current.subtitle}
            </div>

            <h3
              className={`text-[32px] min-[400px]:text-[40px] sm:text-[56px] md:text-[72px] lg:text-[76px] leading-[0.94] tracking-tight break-words ${relatedFont.fontClass} ${current.accentColor}`}
            >
              {current.headline}
            </h3>

            <p className="text-[14px] sm:text-[17px] font-ui leading-relaxed opacity-90 max-w-2xl font-light">
              {current.body}
            </p>
          </div>

          {/* Bottom Artboard Action Bar */}
          <div className="pt-6 sm:pt-8 mt-8 sm:mt-12 border-t border-current/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 text-[12px] font-mono-tech">
            
            <div className="flex items-center gap-3">
              <span className="font-bold uppercase tracking-wider text-sm">
                Typeface: {relatedFont.label}
              </span>
              <span className="opacity-60 hidden sm:inline">
                ({relatedFont.category})
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={handleDownload}
                className="min-h-[42px] px-4 py-2.5 border border-current/30 hover:border-current transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Kit</span>
              </button>

              <button
                onClick={() => onSelectForLab(current.fontId)}
                className="min-h-[42px] px-4 py-2.5 bg-white text-black hover:bg-[#FF3B1F] hover:text-white transition-colors font-bold flex items-center justify-center gap-2"
              >
                <span>Open in Type Lab</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
