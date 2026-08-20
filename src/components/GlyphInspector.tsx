import React, { useState, useMemo } from 'react';
import { FONTS, GLYPH_SETS } from '../data/fonts';
import { FontItem } from '../types';
import { Check, Copy, Sliders, Sparkles, ZoomIn } from 'lucide-react';

interface GlyphInspectorProps {
  selectedFontId: string;
  onSelectFont: (id: string) => void;
  onShowToast: (msg: string) => void;
}

type GlyphTab = 'uppercase' | 'lowercase' | 'numerals' | 'punctuation' | 'extended';

export const GlyphInspector: React.FC<GlyphInspectorProps> = ({
  selectedFontId,
  onSelectFont,
  onShowToast,
}) => {
  const currentFont = useMemo(
    () => FONTS.find(f => f.id === selectedFontId) || FONTS[0],
    [selectedFontId]
  );

  const [activeTab, setActiveTab] = useState<GlyphTab>('uppercase');
  const [selectedChar, setSelectedChar] = useState<string>('A');
  const [mode, setMode] = useState<'solid' | 'outline'>('solid');
  const [zoom, setZoom] = useState<number>(220);
  const [weight, setWeight] = useState<number>(() => currentFont.weights[0].v);
  const [isItalic, setIsItalic] = useState<boolean>(false);
  const [copiedChar, setCopiedChar] = useState<boolean>(false);

  const charCode = selectedChar.charCodeAt(0);
  const unicodeHex = 'U+' + charCode.toString(16).toUpperCase().padStart(4, '0');
  const htmlEntity = `&#${charCode};`;
  const cssEscape = `\\${charCode.toString(16).toUpperCase().padStart(4, '0')}`;

  const currentGlyphList = GLYPH_SETS[activeTab];

  const handleCopyCharacter = () => {
    navigator.clipboard.writeText(selectedChar);
    setCopiedChar(true);
    onShowToast(`Copied glyph "${selectedChar}" to clipboard`);
    setTimeout(() => setCopiedChar(false), 2000);
  };

  const handleCopyUnicode = () => {
    navigator.clipboard.writeText(unicodeHex);
    onShowToast(`Copied ${unicodeHex} to clipboard`);
  };

  return (
    <section id="inspector" className="bg-[#0A0A0A] text-white py-20 border-b border-[#0A0A0A]/12">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-white/15">
          <div>
            <div className="text-[11px] font-mono-tech text-[#FF3B1F] uppercase tracking-wider mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>03 / Vector &amp; Metrics Stage</span>
            </div>
            <h2 className="font-ui font-extrabold text-[24px] sm:text-[32px] tracking-tight uppercase">
              Glyph Matrix &amp; Anatomical Inspector
            </h2>
          </div>
          <p className="font-mono-tech text-[12px] text-neutral-400 max-w-sm">
            Inspect bezier contours, baseline alignment, x-height balance, and Unicode encodings across all character subsets.
          </p>
        </div>

        {/* Top Controls: Font Selector, Mode Toggle, Weight */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8">
          
          {/* Font picker - horizontally scrollable on mobile */}
          <div className="overflow-x-auto pb-2 -mx-6 sm:mx-0 px-6 sm:px-0 flex items-center gap-2 scrollbar-none">
            {FONTS.map(font => (
              <button
                key={font.id}
                onClick={() => {
                  onSelectFont(font.id);
                  setWeight(font.weights[0].v);
                  setIsItalic(false);
                }}
                className={`min-h-[40px] px-3.5 py-2 text-[12px] font-mono-tech border transition-all shrink-0 whitespace-nowrap ${
                  font.id === currentFont.id
                    ? 'bg-white text-black border-white font-bold'
                    : 'border-white/20 text-neutral-400 hover:text-white hover:border-white/50'
                }`}
              >
                {font.label}
              </button>
            ))}
          </div>

          {/* Mode & Zoom Controls */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-[11px] font-mono-tech">
            
            {/* Solid vs Outline */}
            <div className="flex border border-white/20 p-0.5 min-h-[40px] items-center">
              <button
                onClick={() => setMode('solid')}
                className={`px-3 py-1.5 min-h-[36px] transition-colors flex items-center justify-center ${mode === 'solid' ? 'bg-white text-black font-bold' : 'text-neutral-400'}`}
              >
                Solid
              </button>
              <button
                onClick={() => setMode('outline')}
                className={`px-3 py-1.5 min-h-[36px] transition-colors flex items-center justify-center ${mode === 'outline' ? 'bg-white text-black font-bold' : 'text-neutral-400'}`}
              >
                Outline
              </button>
            </div>

            {/* Weight selector */}
            <select
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="min-h-[40px] bg-transparent border border-white/20 px-3 py-2 text-white text-[11px] focus:outline-none cursor-pointer"
            >
              {currentFont.weights.map(w => (
                <option key={w.v} value={w.v} className="bg-neutral-900 text-white">
                  {w.l} ({w.v})
                </option>
              ))}
            </select>

            {/* Italic toggle */}
            {currentFont.hasItalic && (
              <button
                onClick={() => setIsItalic(!isItalic)}
                className={`min-h-[40px] px-3.5 py-2 border transition-colors flex items-center justify-center ${
                  isItalic ? 'bg-white text-black font-bold' : 'border-white/20 text-neutral-400'
                }`}
              >
                Italic
              </button>
            )}

            {/* Zoom Slider */}
            <div className="flex items-center gap-2 text-neutral-400 min-h-[40px] px-2 border border-white/10">
              <ZoomIn className="w-4 h-4 text-[#FF3B1F]" />
              <input
                type="range"
                min={100}
                max={300}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-20 sm:w-24 accent-[#FF3B1F]"
                title="Scale character"
              />
            </div>

          </div>

        </div>

        {/* Main Grid: Left Stage (Anatomical Metrics) + Right Character Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Stage: Large character view with metric lines (stacked above on mobile <860px) */}
          <div className="lg:col-span-6 bg-neutral-950 border border-white/15 p-5 sm:p-8 relative flex flex-col justify-between min-h-[380px] sm:min-h-[440px] overflow-hidden select-none w-full">
            
            {/* Top guide labels */}
            <div className="flex items-center justify-between text-[10px] font-mono-tech text-neutral-400 border-b border-white/10 pb-3 z-10">
              <span>METRICS: {currentFont.label.toUpperCase()}</span>
              <span>SCALE: {zoom}px</span>
            </div>

            {/* Stage Center with Metric Guides */}
            <div className="relative h-[240px] sm:h-[280px] my-4 flex items-center justify-center overflow-hidden">
              
              {/* Cap Height Guide */}
              <div className="absolute left-0 right-0 top-[20%] border-t border-dashed border-[#FF3B1F]/40 flex justify-between px-2 text-[9px] font-mono-tech text-[#FF3B1F]/70">
                <span>Cap Height</span>
                <span>{currentFont.metrics.capHeight}</span>
              </div>

              {/* X-Height Guide */}
              <div className="absolute left-0 right-0 top-[40%] border-t border-dashed border-cyan-400/40 flex justify-between px-2 text-[9px] font-mono-tech text-cyan-400/70">
                <span>x-Height</span>
                <span>{currentFont.metrics.xHeight}</span>
              </div>

              {/* Baseline Guide */}
              <div className="absolute left-0 right-0 top-[76%] border-t border-white/50 flex justify-between px-2 text-[9px] font-mono-tech text-neutral-300">
                <span>Baseline (0)</span>
                <span>0.00</span>
              </div>

              {/* Descender Guide */}
              <div className="absolute left-0 right-0 top-[94%] border-t border-dashed border-yellow-400/40 flex justify-between px-2 text-[9px] font-mono-tech text-yellow-400/70">
                <span>Descender</span>
                <span>{currentFont.metrics.descender}</span>
              </div>

              {/* Huge Glyph Character */}
              <div
                style={{
                  fontFamily: currentFont.googleFamily,
                  fontWeight: weight,
                  fontStyle: isItalic ? 'italic' : 'normal',
                  fontSize: `clamp(100px, ${zoom}px, 60vw)`,
                  color: mode === 'solid' ? '#FFFFFF' : 'transparent',
                  WebkitTextStroke: mode === 'outline' ? '1.5px #FFFFFF' : undefined,
                  lineHeight: 1,
                }}
                className="z-10 transition-all drop-shadow-sm"
              >
                {selectedChar}
              </div>

            </div>

            {/* Unicode Meta Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono-tech z-10">
              <div className="flex items-center gap-3">
                <span className="text-white font-bold text-[16px]">
                  {selectedChar}
                </span>
                <span className="text-neutral-400">
                  {unicodeHex}
                </span>
                <span className="text-neutral-500 hidden sm:inline">
                  {htmlEntity}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyUnicode}
                  className="min-h-[38px] px-3 py-1.5 border border-white/20 hover:border-white text-neutral-300 hover:text-white transition-colors text-[10px] flex items-center justify-center"
                >
                  Copy Hex
                </button>
                <button
                  onClick={handleCopyCharacter}
                  className="min-h-[38px] px-3.5 py-1.5 bg-white text-black hover:bg-[#FF3B1F] hover:text-white font-bold transition-colors text-[10px] flex items-center gap-1 justify-center"
                >
                  {copiedChar ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedChar ? 'Copied' : 'Copy Glyph'}</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Matrix: Category tabs & grid */}
          <div className="lg:col-span-6 space-y-4 w-full">
            
            {/* Category tabs: horizontally scrollable on mobile */}
            <div className="overflow-x-auto pb-2 -mx-6 sm:mx-0 px-6 sm:px-0 flex gap-1.5 border-b border-white/15 scrollbar-none text-[11px] font-mono-tech">
              {(['uppercase', 'lowercase', 'numerals', 'punctuation', 'extended'] as GlyphTab[]).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`min-h-[40px] px-3.5 py-2 capitalize transition-colors shrink-0 whitespace-nowrap flex items-center ${
                    activeTab === tab
                      ? 'border-b-2 border-[#FF3B1F] text-white font-bold bg-white/5'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {tab} ({GLYPH_SETS[tab].length})
                </button>
              ))}
            </div>

            {/* Character grid: 5 cols on mobile, scales up to 10 on desktop */}
            <div className="grid grid-cols-5 min-[480px]:grid-cols-6 sm:grid-cols-8 md:grid-cols-9 lg:grid-cols-10 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {currentGlyphList.map((char, i) => {
                const isSelected = char === selectedChar;
                return (
                  <button
                    key={`${char}-${i}`}
                    onClick={() => setSelectedChar(char)}
                    style={{
                      fontFamily: currentFont.googleFamily,
                      fontWeight: weight,
                      fontStyle: isItalic ? 'italic' : 'normal'
                    }}
                    className={`aspect-square min-h-[44px] min-w-[44px] flex items-center justify-center text-[18px] sm:text-[20px] border transition-all ${
                      isSelected
                        ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold scale-105 z-10'
                        : 'border-white/10 hover:border-white/40 hover:bg-white/10 text-neutral-200'
                    }`}
                    aria-label={`Select glyph ${char}`}
                  >
                    {char}
                  </button>
                );
              })}
            </div>

            {/* Quick info footer */}
            <div className="p-4 bg-neutral-900 border border-white/10 text-[12px] font-mono-tech flex items-center justify-between text-neutral-400">
              <span>Charset: Latin Extended &amp; Modern OpenType</span>
              <span className="text-white font-semibold">{currentFont.info.glyphCount} Total Glyphs</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
