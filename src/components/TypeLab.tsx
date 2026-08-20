import React, { useState, useMemo } from 'react';
import { FONTS, SAMPLE_TEXT_PRESETS } from '../data/fonts';
import { FontItem, Currency } from '../types';
import { formatPrice, generateCssSnippet, downloadSpecimenKit } from '../lib/fontHelpers';
import {
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Maximize2,
  Minimize2,
  Download,
  ShoppingBag,
  Code2
} from 'lucide-react';

interface TypeLabProps {
  selectedFontId: string;
  onSelectFont: (id: string) => void;
  currency: Currency;
  onAddToCart: (fontId: string, tierId: string) => void;
  onShowToast: (msg: string) => void;
}

type ThemeMode = 'dark' | 'light' | 'cream' | 'crimson';

export const TypeLab: React.FC<TypeLabProps> = ({
  selectedFontId,
  onSelectFont,
  currency,
  onAddToCart,
  onShowToast,
}) => {
  const currentFont = useMemo(
    () => FONTS.find(f => f.id === selectedFontId) || FONTS[0],
    [selectedFontId]
  );

  // States
  const [weight, setWeight] = useState<number>(() => currentFont.weights[0].v);
  const [isItalic, setIsItalic] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number>(56);
  const [leading, setLeading] = useState<number>(1.15);
  const [spacing, setSpacing] = useState<number>(0);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right' | 'justify'>('left');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [activeFeatures, setActiveFeatures] = useState<string[]>(['liga']);
  const [customText, setCustomText] = useState<string>(currentFont.sample);
  const [showCssBox, setShowCssBox] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [copiedCss, setCopiedCss] = useState<boolean>(false);

  // When font changes, synchronize weights and sample
  const handleFontTabChange = (font: FontItem) => {
    onSelectFont(font.id);
    setWeight(font.weights[0].v);
    setIsItalic(false);
    setActiveFeatures(font.features.length > 0 ? [font.features[0].id] : []);
    setCustomText(font.sample);
  };

  const toggleFeature = (featureId: string) => {
    setActiveFeatures(prev =>
      prev.includes(featureId)
        ? prev.filter(id => id !== featureId)
        : [...prev, featureId]
    );
  };

  const handleReset = () => {
    setWeight(currentFont.weights[0].v);
    setIsItalic(false);
    setFontSize(56);
    setLeading(1.15);
    setSpacing(0);
    setTextAlign('left');
    setActiveFeatures(['liga']);
    setCustomText(currentFont.sample);
    onShowToast('Controls reset to default');
  };

  const cssString = useMemo(
    () => generateCssSnippet(currentFont, weight, isItalic, fontSize, leading, spacing, activeFeatures),
    [currentFont, weight, isItalic, fontSize, leading, spacing, activeFeatures]
  );

  const handleCopyCss = () => {
    navigator.clipboard.writeText(cssString);
    setCopiedCss(true);
    onShowToast('CSS snippet copied to clipboard!');
    setTimeout(() => setCopiedCss(false), 2500);
  };

  // Color theme classes
  const themeClasses: Record<ThemeMode, { bg: string; text: string; border: string; pill: string }> = {
    dark: {
      bg: 'bg-[#0A0A0A]',
      text: 'text-[#FFFFFF]',
      border: 'border-white/15',
      pill: 'bg-white/10 text-white hover:bg-white/20'
    },
    light: {
      bg: 'bg-[#FFFFFF]',
      text: 'text-[#0A0A0A]',
      border: 'border-black/15',
      pill: 'bg-black/5 text-black hover:bg-black/10'
    },
    cream: {
      bg: 'bg-[#F9F6F0]',
      text: 'text-[#1E1B18]',
      border: 'border-[#1E1B18]/15',
      pill: 'bg-[#1E1B18]/10 text-[#1E1B18] hover:bg-[#1E1B18]/20'
    },
    crimson: {
      bg: 'bg-[#FF3B1F]',
      text: 'text-[#FFFFFF]',
      border: 'border-white/20',
      pill: 'bg-black/20 text-white hover:bg-black/30'
    }
  };

  const currentTheme = themeClasses[themeMode];

  // Font feature settings string for inline style
  const fontFeatureSettingsValue = activeFeatures.length > 0
    ? activeFeatures.map(id => `"${id}" 1`).join(', ')
    : 'normal';

  return (
    <section
      id="lab"
      className={`border-b border-[#0A0A0A]/12 py-16 sm:py-24 transition-colors duration-300 ${
        isFullscreen ? 'fixed inset-0 z-50 overflow-y-auto' : ''
      } ${currentTheme.bg} ${currentTheme.text}`}
    >
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        
        {/* Lab Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-8 border-b border-current/15">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-tech uppercase tracking-wider opacity-60 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#FF3B1F]" />
              <span>02 / Interactive Type Laboratory</span>
            </div>
            <h2 className="font-ui font-extrabold text-[24px] sm:text-[32px] tracking-tight uppercase">
              Type Lab &amp; Specimen Tester
            </h2>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Theme picker */}
            <div className="flex items-center border border-current/20 p-0.5 text-[11px] font-mono-tech">
              <button
                onClick={() => setThemeMode('dark')}
                className={`px-2 py-1 ${themeMode === 'dark' ? 'bg-white text-black font-bold' : 'opacity-60'}`}
                title="Ink Dark"
              >
                Ink
              </button>
              <button
                onClick={() => setThemeMode('light')}
                className={`px-2 py-1 ${themeMode === 'light' ? 'bg-black text-white font-bold' : 'opacity-60'}`}
                title="Paper Light"
              >
                Paper
              </button>
              <button
                onClick={() => setThemeMode('cream')}
                className={`px-2 py-1 ${themeMode === 'cream' ? 'bg-[#1E1B18] text-white font-bold' : 'opacity-60'}`}
                title="Editorial Cream"
              >
                Cream
              </button>
              <button
                onClick={() => setThemeMode('crimson')}
                className={`px-2 py-1 ${themeMode === 'crimson' ? 'bg-black text-white font-bold' : 'opacity-60'}`}
                title="Crimson Contrast"
              >
                Accent
              </button>
            </div>

            {/* Reset Button */}
            <button
              onClick={handleReset}
              className="p-2 border border-current/20 hover:border-current transition-colors text-[11px] font-mono-tech flex items-center gap-1 opacity-70 hover:opacity-100"
              title="Reset Controls"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            {/* Fullscreen Toggle */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 border border-current/20 hover:border-current transition-colors text-[11px] font-mono-tech flex items-center gap-1 opacity-70 hover:opacity-100"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Tester'}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Typeface Selection Tabs: Horizontal Swipeable on Mobile */}
        <div className="overflow-x-auto pb-3 mb-6 sm:mb-8 -mx-6 sm:mx-0 px-6 sm:px-0 scrollbar-none flex items-center gap-2">
          {FONTS.map(font => {
            const isActive = font.id === currentFont.id;
            return (
              <button
                key={font.id}
                onClick={() => handleFontTabChange(font)}
                className={`min-h-[42px] px-4 py-2.5 text-[12px] font-mono-tech border transition-all flex items-center gap-2.5 shrink-0 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#FF3B1F] text-white border-[#FF3B1F] font-bold shadow-sm'
                    : 'border-current/20 hover:border-current opacity-70 hover:opacity-100'
                }`}
              >
                <span className="opacity-60 text-[10px]">{font.num}</span>
                <span className="font-semibold">{font.label}</span>
                <span className="text-[9px] uppercase px-1.5 py-0.5 bg-black/20 text-white/90">
                  {font.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Control Bar: Stacks vertically on mobile/tablet (<860px/lg), each control full-width with label above */}
        <div className="border-t border-b border-dashed border-current/20 py-5 sm:py-6 mb-6 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-6 items-end text-[11px] font-mono-tech">
          
          {/* Weight selector */}
          <div className="w-full">
            <label className="block text-[10px] uppercase tracking-wider opacity-60 mb-1.5 font-semibold">
              Weight
            </label>
            <select
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full min-h-[42px] bg-transparent border border-current/25 px-3 py-2 text-[12px] font-mono-tech focus:outline-none cursor-pointer"
            >
              {currentFont.weights.map(w => (
                <option key={w.v} value={w.v} className="bg-neutral-900 text-white">
                  {w.l} ({w.v})
                </option>
              ))}
            </select>
          </div>

          {/* Style Toggle (Italic) */}
          <div className="w-full">
            <label className="block text-[10px] uppercase tracking-wider opacity-60 mb-1.5 font-semibold">
              Style
            </label>
            <div className="flex border border-current/25 min-h-[42px]">
              <button
                onClick={() => setIsItalic(false)}
                className={`flex-1 py-2 text-center transition-colors min-h-[40px] flex items-center justify-center ${
                  !isItalic ? 'bg-current text-neutral-900 font-bold' : 'opacity-60'
                }`}
              >
                Upright
              </button>
              {currentFont.hasItalic && (
                <button
                  onClick={() => setIsItalic(true)}
                  className={`flex-1 py-2 text-center italic transition-colors min-h-[40px] flex items-center justify-center ${
                    isItalic ? 'bg-current text-neutral-900 font-bold' : 'opacity-60'
                  }`}
                >
                  Italic
                </button>
              )}
            </div>
          </div>

          {/* Size Slider - Full width */}
          <div className="w-full">
            <div className="flex justify-between text-[10px] uppercase tracking-wider opacity-60 mb-1.5 font-semibold">
              <span>Size</span>
              <span>{fontSize}px</span>
            </div>
            <div className="min-h-[42px] flex items-center">
              <input
                type="range"
                min={18}
                max={130}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full h-2 accent-[#FF3B1F] cursor-pointer"
              />
            </div>
          </div>

          {/* Leading (Line Height) Slider - Full width */}
          <div className="w-full">
            <div className="flex justify-between text-[10px] uppercase tracking-wider opacity-60 mb-1.5 font-semibold">
              <span>Leading</span>
              <span>{leading.toFixed(2)}</span>
            </div>
            <div className="min-h-[42px] flex items-center">
              <input
                type="range"
                min={80}
                max={200}
                value={Math.round(leading * 100)}
                onChange={(e) => setLeading(Number(e.target.value) / 100)}
                className="w-full h-2 accent-[#FF3B1F] cursor-pointer"
              />
            </div>
          </div>

          {/* Letter Spacing (Tracking) Slider - Full width */}
          <div className="w-full">
            <div className="flex justify-between text-[10px] uppercase tracking-wider opacity-60 mb-1.5 font-semibold">
              <span>Tracking</span>
              <span>{spacing > 0 ? `+${spacing}` : spacing}</span>
            </div>
            <div className="min-h-[42px] flex items-center">
              <input
                type="range"
                min={-30}
                max={60}
                value={spacing}
                onChange={(e) => setSpacing(Number(e.target.value))}
                className="w-full h-2 accent-[#FF3B1F] cursor-pointer"
              />
            </div>
          </div>

          {/* Text Alignment */}
          <div className="w-full">
            <label className="block text-[10px] uppercase tracking-wider opacity-60 mb-1.5 font-semibold">
              Alignment
            </label>
            <div className="flex border border-current/25 min-h-[42px]">
              <button
                onClick={() => setTextAlign('left')}
                className={`flex-1 min-h-[40px] flex items-center justify-center ${textAlign === 'left' ? 'bg-current text-neutral-900' : 'opacity-60'}`}
                title="Align Left"
                aria-label="Align Left"
              >
                <AlignLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setTextAlign('center')}
                className={`flex-1 min-h-[40px] flex items-center justify-center ${textAlign === 'center' ? 'bg-current text-neutral-900' : 'opacity-60'}`}
                title="Align Center"
                aria-label="Align Center"
              >
                <AlignCenter className="w-4 h-4" />
              </button>
              <button
                onClick={() => setTextAlign('right')}
                className={`flex-1 min-h-[40px] flex items-center justify-center ${textAlign === 'right' ? 'bg-current text-neutral-900' : 'opacity-60'}`}
                title="Align Right"
                aria-label="Align Right"
              >
                <AlignRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setTextAlign('justify')}
                className={`flex-1 min-h-[40px] flex items-center justify-center ${textAlign === 'justify' ? 'bg-current text-neutral-900' : 'opacity-60'}`}
                title="Justify"
                aria-label="Justify"
              >
                <AlignJustify className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* OpenType Feature Toggles & Preset Strings with 40px Touch Targets */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          
          {/* OpenType features */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono-tech uppercase tracking-wider opacity-60 mr-1 w-full sm:w-auto">
              OpenType Features:
            </span>
            {currentFont.features.map(f => {
              const active = activeFeatures.includes(f.id);
              return (
                <button
                  key={f.id}
                  onClick={() => toggleFeature(f.id)}
                  className={`min-h-[40px] px-3.5 py-2 text-[11px] font-mono-tech border transition-all flex items-center gap-2 ${
                    active
                      ? 'border-[#FF3B1F] bg-[#FF3B1F]/20 text-white font-bold'
                      : 'border-current/20 opacity-60 hover:opacity-100'
                  }`}
                  title={f.description}
                >
                  <span className={`w-2 h-2 rounded-full ${active ? 'bg-[#FF3B1F]' : 'bg-current opacity-30'}`} />
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          {/* Preset Samples Dropdown */}
          <div className="flex items-center gap-2 text-[11px] font-mono-tech w-full sm:w-auto">
            <span className="opacity-60 uppercase text-[10px] shrink-0">Presets:</span>
            <select
              onChange={(e) => setCustomText(e.target.value)}
              className="w-full sm:w-auto min-h-[40px] bg-transparent border border-current/25 px-3 py-2 text-[11px] focus:outline-none cursor-pointer"
            >
              <option value="" disabled className="bg-neutral-900 text-white">Choose preset...</option>
              {SAMPLE_TEXT_PRESETS.map((p, i) => (
                <option key={i} value={p.text} className="bg-neutral-900 text-white">
                  {p.label}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* Live Editable Text Area with responsive viewport font clamp */}
        <div className="relative min-h-[200px] sm:min-h-[240px] p-4 sm:p-8 md:p-10 border border-current/20 bg-current/5 transition-all overflow-hidden">
          <textarea
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            style={{
              fontFamily: currentFont.googleFamily,
              fontWeight: weight,
              fontStyle: isItalic ? 'italic' : 'normal',
              fontSize: `clamp(24px, ${fontSize}px, min(${fontSize}px, 16vw))`,
              lineHeight: leading,
              letterSpacing: `${spacing / 100}em`,
              textAlign: textAlign,
              fontFeatureSettings: fontFeatureSettingsValue,
            }}
            placeholder="Type anything here to test typography in real-time..."
            className="w-full h-full min-h-[160px] sm:min-h-[200px] bg-transparent resize-y outline-none border-none text-current"
            spellCheck={false}
          />
        </div>

        {/* Live Footer Meta & Quick Action Buttons */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-4 border-t border-dashed border-current/20 text-[11px] font-mono-tech">
          
          {/* Left stats */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 opacity-70">
            <span>
              <strong>{currentFont.label.toUpperCase()}</strong> • {weight}{isItalic ? ' Italic' : ' Upright'}
            </span>
            <span className="hidden sm:inline">|</span>
            <span>{customText.length} chars</span>
            <span>•</span>
            <span>{customText.trim().split(/\s+/).filter(Boolean).length} words</span>
          </div>

          {/* Right Action buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
            
            {/* View/Hide CSS snippet */}
            <button
              onClick={() => setShowCssBox(!showCssBox)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[40px] border border-current/25 hover:border-current transition-colors text-[11px]"
            >
              <Code2 className="w-4 h-4" />
              <span>{showCssBox ? 'Hide CSS' : 'View CSS Snippet'}</span>
            </button>

            {/* Copy CSS */}
            <button
              onClick={handleCopyCss}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[40px] bg-[#FF3B1F] text-white hover:bg-[#FF3B1F]/90 transition-colors font-semibold"
            >
              {copiedCss ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedCss ? 'Copied!' : 'Copy CSS'}</span>
            </button>

            {/* Quick Add to Cart */}
            <button
              onClick={() => onAddToCart(currentFont.id, 'commercial')}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[40px] border border-current hover:bg-current hover:text-neutral-950 transition-colors font-semibold"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>License {currentFont.label} ({formatPrice(currentFont.priceIdr, currentFont.priceUsd, currency)})</span>
            </button>

          </div>

        </div>

        {/* Expandable CSS Box */}
        {showCssBox && (
          <div className="mt-6 p-4 sm:p-6 bg-black/90 text-green-400 font-mono-tech text-[12px] border border-green-500/30 relative">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-green-500/20 text-neutral-400 text-[10px] uppercase">
              <span>Ready-to-use CSS Rule</span>
              <button
                onClick={handleCopyCss}
                className="text-white hover:text-green-400 flex items-center gap-1 font-semibold"
              >
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </button>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {cssString}
            </pre>
          </div>
        )}

      </div>
    </section>
  );
};
