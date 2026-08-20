import React, { useState } from 'react';
import { FONTS } from '../data/fonts';
import { FontItem, Currency } from '../types';
import { formatPrice, downloadSpecimenKit } from '../lib/fontHelpers';
import { ArrowUpRight, Download, Plus, Minus, Sparkles, Check, Layers } from 'lucide-react';

interface CatalogSectionProps {
  currency: Currency;
  onSelectForLab: (fontId: string) => void;
  onAddToCart: (fontId: string, tierId: string) => void;
  onShowToast: (msg: string) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  currency,
  onSelectForLab,
  onAddToCart,
  onShowToast,
}) => {
  const [openCardId, setOpenCardId] = useState<string | null>('amorenchia');

  const toggleCard = (id: string) => {
    setOpenCardId(prev => (prev === id ? null : id));
  };

  const handleDownload = (font: FontItem, e: React.MouseEvent) => {
    e.stopPropagation();
    downloadSpecimenKit(font, 'Specimen / Evaluation');
    onShowToast(`Downloaded specimen kit for ${font.label}`);
  };

  return (
    <section id="catalog" className="max-w-[1180px] mx-auto px-6 sm:px-8 py-20 border-b border-[#0A0A0A]/12">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-8 border-b border-[#0A0A0A]/12">
        <div>
          <div className="text-[11px] font-mono-tech text-[#8C8C8C] uppercase tracking-wider mb-2">
            01 / Primary Collection
          </div>
          <h2 className="font-ui font-extrabold text-[24px] sm:text-[28px] tracking-tight uppercase text-[#0A0A0A]">
            The Type Catalog
          </h2>
        </div>
        <p className="font-mono-tech text-[12px] text-[#8C8C8C] max-w-sm">
          Lima typeface unggulan Dikas Studio. Klik kartu untuk melihat spesifikasi detail, berat font, dan opsi lisensi.
        </p>
      </div>

      {/* 2-Column Catalog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FONTS.map(font => {
          const isOpen = openCardId === font.id;
          const displayPrice = formatPrice(font.priceIdr, font.priceUsd, currency);

          return (
            <div
              key={font.id}
              id={`catalog-card-${font.id}`}
              className={`border transition-all duration-[250ms] ease-in-out flex flex-col justify-between ${
                isOpen
                  ? 'bg-[#FFFFFF] border-[#0A0A0A]/15 border-l-[4px] border-l-[#FF3B1F] shadow-[0_8px_24px_rgba(0,0,0,0.08)] relative z-10 md:col-span-2'
                  : 'bg-[#F5F5F5] border-[#0A0A0A]/12 hover:border-[#0A0A0A]/25 hover:bg-[#EFEFEF] text-[#0A0A0A] shadow-none'
              }`}
            >
              {/* Card Header clickable */}
              <div
                onClick={() => toggleCard(font.id)}
                className="p-6 sm:p-8 cursor-pointer select-none"
              >
                {/* Top Row: Number, Tag, Styles count + Status */}
                <div className="flex items-center justify-between text-[11px] font-mono-tech mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-[#8C8C8C]">
                      {font.num}
                    </span>
                    <span className={`px-2.5 py-0.5 border text-[10px] uppercase font-semibold ${
                      isOpen
                        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                        : 'border-[#0A0A0A]/20 bg-white/70 text-[#0A0A0A]'
                    }`}>
                      {font.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-[#8C8C8C]">
                    {isOpen && (
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#FF3B1F]/10 border border-[#FF3B1F]/20 text-[#FF3B1F] font-mono-tech text-[10px] tracking-[0.05em] uppercase font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B1F]" />
                        <span>VIEWING SPECS</span>
                      </div>
                    )}
                    <span>
                      {font.weights.length} {font.weights.length === 1 ? 'Style' : 'Styles'}
                      {font.hasItalic && ' + Italics'}
                    </span>
                  </div>
                </div>

                {/* Main Display Typeface Name */}
                <div className="my-6">
                  <h3
                    className={`text-[46px] sm:text-[58px] leading-[0.95] tracking-tight text-[#0A0A0A] ${font.fontClass}`}
                  >
                    {font.label}
                  </h3>
                  <p className={`text-[14px] leading-relaxed font-ui mt-3 break-words ${
                    isOpen ? 'text-[#4A4A4A]' : 'text-[#666666]'
                  }`}>
                    {font.description}
                  </p>
                </div>

                {/* Bottom Row: Usage, Price, Expand toggle */}
                <div className="flex items-center justify-between pt-4 border-t border-[#0A0A0A]/10 text-[12px] font-mono-tech">
                  <span className="text-[#8C8C8C] hidden sm:inline">
                    {font.use}
                  </span>
                  <div className="flex items-center gap-4 ml-auto">
                    <span className="font-bold text-[#0A0A0A]">
                      from {displayPrice}
                    </span>
                    
                    {/* Toggle button and indicator */}
                    <div className="flex items-center gap-2.5">
                      {isOpen ? (
                        <>
                          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#FF3B1F]/10 border border-[#FF3B1F]/20 text-[#FF3B1F] font-mono-tech text-[10px] tracking-[0.05em] uppercase font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B1F]" />
                            <span>VIEWING SPECS</span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#FF3B1F]">
                            <Minus className="w-3.5 h-3.5" />
                            <span>Close Specs</span>
                          </span>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A] hover:text-[#FF3B1F] transition-colors">
                          <Plus className="w-3.5 h-3.5" />
                          <span>View Specs</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Accordion Specification Drawer */}
              {isOpen && (
                <div className="border-t border-[#0A0A0A]/12 bg-[#FFFFFF] p-6 sm:p-8 animate-fadeIn">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Spec Columns */}
                    <div className="lg:col-span-8 space-y-6">
                      
                      {/* Weights available */}
                      <div>
                        <div className="text-[11px] font-mono-tech uppercase text-[#8C8C8C] tracking-wider mb-2">
                          Available Styles & Weights ({font.weights.length})
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {font.weights.map(w => (
                            <span
                              key={w.v}
                              className="px-3 py-1.5 bg-neutral-100 border border-[#0A0A0A]/10 text-[12px] font-mono-tech"
                            >
                              <strong className="font-semibold">{w.l}</strong> ({w.v})
                              {font.hasItalic && ' / Italic'}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Spec Rows */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px] font-ui pt-2">
                        <div className="border-t border-[#0A0A0A]/10 pt-3">
                          <span className="block font-mono-tech text-[10px] uppercase text-[#8C8C8C] mb-1">
                            Designer & Year
                          </span>
                          <p className="font-medium text-[#0A0A0A]">
                            {font.designer} — {font.year}
                          </p>
                        </div>

                        <div className="border-t border-[#0A0A0A]/10 pt-3">
                          <span className="block font-mono-tech text-[10px] uppercase text-[#8C8C8C] mb-1">
                            Glyphs & Language Support
                          </span>
                          <p className="font-medium text-[#0A0A0A]">
                            {font.info.glyphCount} Glyphs • Latin Extended
                          </p>
                        </div>

                        <div className="border-t border-[#0A0A0A]/10 pt-3">
                          <span className="block font-mono-tech text-[10px] uppercase text-[#8C8C8C] mb-1">
                            Included File Formats
                          </span>
                          <p className="font-medium text-[#0A0A0A]">
                            OTF, TTF, WOFF, WOFF2
                          </p>
                        </div>

                        <div className="border-t border-[#0A0A0A]/10 pt-3">
                          <span className="block font-mono-tech text-[10px] uppercase text-[#8C8C8C] mb-1">
                            OpenType Features
                          </span>
                          <p className="font-medium text-[#0A0A0A]">
                            {font.features.map(f => f.label).join(', ')}
                          </p>
                        </div>
                      </div>

                    </div>

                    {/* Right Action Box */}
                    <div className="lg:col-span-4 bg-neutral-900 text-white p-6 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="text-[10px] font-mono-tech text-[#FF3B1F] uppercase tracking-wider mb-1">
                          Direct Foundry License
                        </div>
                        <div className="text-[24px] font-bold font-ui">
                          {displayPrice}
                        </div>
                        <p className="text-[11px] font-mono-tech text-neutral-400 mt-1">
                          Desktop + Webfont Commercial License included.
                        </p>
                      </div>

                      <div className="space-y-2 pt-2">
                        <button
                          onClick={() => onSelectForLab(font.id)}
                          className="w-full py-2.5 bg-white text-[#0A0A0A] hover:bg-[#FF3B1F] hover:text-white transition-colors text-[12px] font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Test in Type Lab</span>
                        </button>

                        <button
                          onClick={() => onAddToCart(font.id, 'commercial')}
                          className="w-full py-2.5 border border-white/40 hover:border-white text-white hover:bg-white/10 transition-colors text-[12px] font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
                        >
                          <span>License {font.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={(e) => handleDownload(font, e)}
                          className="w-full py-2 text-[11px] font-mono-tech text-neutral-400 hover:text-white text-center flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Download className="w-3 h-3" />
                          <span>Download Free Specimen Kit ↓</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </section>
  );
};
