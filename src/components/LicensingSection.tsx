import React, { useState } from 'react';
import { FONTS } from '../data/fonts';
import { LICENSE_TIERS, FOUNDRY_BUNDLE } from '../data/licensing';
import { Currency, LicenseTier } from '../types';
import { formatPrice } from '../lib/fontHelpers';
import { Check, ArrowRight, ShieldCheck, Zap, Sparkles, HelpCircle, Layers } from 'lucide-react';

interface LicensingSectionProps {
  currency: Currency;
  onAddToCart: (fontId: string, tierId: string) => void;
  onAddBundleToCart: () => void;
  onShowToast: (msg: string) => void;
}

export const LicensingSection: React.FC<LicensingSectionProps> = ({
  currency,
  onAddToCart,
  onAddBundleToCart,
  onShowToast,
}) => {
  // Calculator state
  const [calcSelectedFontId, setCalcSelectedFontId] = useState<string>('amorenchia');
  const [calcSelectedTierId, setCalcSelectedTierId] = useState<string>('commercial');

  const selectedFont = FONTS.find(f => f.id === calcSelectedFontId) || FONTS[0];
  const selectedTier = LICENSE_TIERS.find(t => t.id === calcSelectedTierId) || LICENSE_TIERS[1];

  const calculatedPriceIdr = Math.round(selectedFont.priceIdr * selectedTier.priceIdrMultiplier);
  const calculatedPriceUsd = Math.round(selectedFont.priceUsd * selectedTier.priceUsdMultiplier);
  const formattedCalculatedPrice = formatPrice(calculatedPriceIdr, calculatedPriceUsd, currency);

  const handleCalcAddToCart = () => {
    onAddToCart(selectedFont.id, selectedTier.id);
    onShowToast(`Added ${selectedFont.label} (${selectedTier.name} License) to cart!`);
  };

  return (
    <section id="licensing" className="py-20 border-b border-[#0A0A0A]/12 bg-[#FFFFFF]">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 mb-12 border-b border-[#0A0A0A]/12">
          <div>
            <div className="text-[11px] font-mono-tech text-[#8C8C8C] uppercase tracking-wider mb-2">
              05 / Fair &amp; Transparent Licensing
            </div>
            <h2 className="font-ui font-extrabold text-[24px] sm:text-[32px] tracking-tight uppercase text-[#0A0A0A]">
              Licensing &amp; Foundry Direct
            </h2>
          </div>
          <p className="font-mono-tech text-[12px] text-[#8C8C8C] max-w-sm">
            Beli langsung dari foundry kami di Bogor — tanpa potongan marketplace 50%, bebas biaya langganan bulanan, dan lisensi sekali bayar selamanya.
          </p>
        </div>

        {/* 3-Tier Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {LICENSE_TIERS.map(tier => {
            const isCommercial = tier.id === 'commercial';
            // Base preview price using Amorenchia as anchor
            const baseIdr = Math.round(149000 * tier.priceIdrMultiplier);
            const baseUsd = Math.round(24 * tier.priceUsdMultiplier);

            return (
              <div
                key={tier.id}
                className={`p-6 sm:p-8 border transition-all flex flex-col justify-between relative ${
                  isCommercial
                    ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white shadow-lg'
                    : 'border-[#0A0A0A]/15 bg-white text-[#0A0A0A] hover:border-[#0A0A0A]'
                }`}
              >
                {isCommercial && (
                  <div className="absolute -top-3 right-6 bg-[#FF3B1F] text-white text-[10px] font-mono-tech uppercase font-bold px-2.5 py-0.5 tracking-wider">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono-tech mb-4">
                    <span className="uppercase tracking-wider font-semibold opacity-70">
                      {tier.name}
                    </span>
                    <span className={`px-2 py-0.5 text-[10px] ${isCommercial ? 'bg-white/10 text-white' : 'bg-neutral-100 text-[#5A5A5A]'}`}>
                      {tier.users}
                    </span>
                  </div>

                  <div className="text-[28px] sm:text-[34px] font-bold font-ui leading-tight mb-2">
                    {formatPrice(baseIdr, baseUsd, currency)}
                    <span className="text-[12px] font-mono-tech font-normal opacity-60 ml-1">
                      / font
                    </span>
                  </div>

                  <p className={`text-[13px] font-ui leading-relaxed mb-6 ${isCommercial ? 'text-neutral-300' : 'text-[#5A5A5A]'}`}>
                    {tier.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-current/15 text-[12px] font-ui">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider opacity-60 mb-2">
                      Included Permissions:
                    </div>
                    {tier.allowedUses.map((use, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF3B1F] shrink-0 mt-0.5" />
                        <span className="leading-snug">{use}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-current/15">
                  <button
                    onClick={() => {
                      setCalcSelectedTierId(tier.id);
                      onAddToCart('amorenchia', tier.id);
                      onShowToast(`Added Amorenchia (${tier.name} License) to cart`);
                    }}
                    className={`w-full min-h-[44px] py-3.5 text-[12px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
                      isCommercial
                        ? 'bg-[#FF3B1F] text-white hover:bg-white hover:text-black'
                        : 'bg-[#0A0A0A] text-white hover:bg-[#FF3B1F]'
                    }`}
                  >
                    <span>License {tier.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Complete Foundry Super Bundle Card */}
        <div className="bg-neutral-900 text-white p-6 sm:p-10 lg:p-12 border border-[#0A0A0A] mb-16 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FF3B1F] text-white text-[11px] font-mono-tech font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Foundry Super Bundle — Save {FOUNDRY_BUNDLE.discountPercent}%</span>
              </div>
              <h3 className="font-ui font-extrabold text-[24px] sm:text-[32px] lg:text-[36px] tracking-tight uppercase leading-tight">
                {FOUNDRY_BUNDLE.name}
              </h3>
              <p className="text-[13px] sm:text-[15px] text-neutral-300 font-ui max-w-2xl leading-relaxed">
                {FOUNDRY_BUNDLE.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {FONTS.map(f => (
                  <span key={f.id} className="text-[11px] font-mono-tech bg-white/10 px-2.5 py-1 border border-white/10">
                    {f.label} ({f.weights.length} styles)
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-neutral-950 p-6 border border-white/15 flex flex-col justify-between space-y-4 text-center sm:text-left">
              <div>
                <div className="text-[11px] font-mono-tech text-neutral-400 line-through">
                  Regular: {formatPrice(FOUNDRY_BUNDLE.regularPriceIdr, FOUNDRY_BUNDLE.regularPriceUsd, currency)}
                </div>
                <div className="text-[28px] sm:text-[36px] font-bold text-white font-ui">
                  {formatPrice(FOUNDRY_BUNDLE.discountPriceIdr, FOUNDRY_BUNDLE.discountPriceUsd, currency)}
                </div>
                <p className="text-[11px] font-mono-tech text-[#FF3B1F] font-semibold mt-1">
                  Complete Studio Commercial License
                </p>
              </div>

              <button
                onClick={onAddBundleToCart}
                className="w-full min-h-[44px] py-3.5 bg-[#FF3B1F] text-white hover:bg-white hover:text-black transition-colors text-[12px] font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Get Complete Bundle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Interactive Custom License Calculator */}
        <div className="border border-[#0A0A0A]/15 p-5 sm:p-8 lg:p-10 bg-neutral-50">
          <div className="pb-6 mb-6 border-b border-[#0A0A0A]/10">
            <h4 className="font-ui font-bold text-[18px] uppercase tracking-tight text-[#0A0A0A]">
              Interactive License Quote Calculator
            </h4>
            <p className="text-[12px] font-mono-tech text-[#8C8C8C] mt-1">
              Pilih rupa huruf dan tingkat lisensi untuk menghitung total biaya secara instan.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
            
            {/* Font selector */}
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#8C8C8C] mb-2 font-semibold">
                1. Select Typeface
              </label>
              <select
                value={calcSelectedFontId}
                onChange={(e) => setCalcSelectedFontId(e.target.value)}
                className="w-full min-h-[44px] bg-white border border-[#0A0A0A]/20 p-3 text-[13px] font-ui font-semibold focus:outline-none cursor-pointer"
              >
                {FONTS.map(f => (
                  <option key={f.id} value={f.id}>
                    {f.num} {f.label} — {f.category} ({formatPrice(f.priceIdr, f.priceUsd, currency)})
                  </option>
                ))}
              </select>
            </div>

            {/* Tier selector */}
            <div>
              <label className="block text-[11px] font-mono-tech uppercase text-[#8C8C8C] mb-2 font-semibold">
                2. Select License Tier
              </label>
              <select
                value={calcSelectedTierId}
                onChange={(e) => setCalcSelectedTierId(e.target.value)}
                className="w-full min-h-[44px] bg-white border border-[#0A0A0A]/20 p-3 text-[13px] font-ui font-semibold focus:outline-none cursor-pointer"
              >
                {LICENSE_TIERS.map(t => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.users})
                  </option>
                ))}
              </select>
            </div>

            {/* Calculated price & button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-3.5 sm:p-4 border border-[#0A0A0A]/15 min-h-[44px]">
              <div>
                <div className="text-[10px] font-mono-tech text-[#8C8C8C] uppercase">
                  Total Quote:
                </div>
                <div className="text-[20px] sm:text-[22px] font-bold text-[#0A0A0A] font-ui">
                  {formattedCalculatedPrice}
                </div>
              </div>
              <button
                onClick={handleCalcAddToCart}
                className="w-full sm:w-auto px-6 py-3 min-h-[44px] bg-[#0A0A0A] text-white hover:bg-[#FF3B1F] transition-colors text-[12px] font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Add to Cart</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
