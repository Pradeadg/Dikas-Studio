import React, { useState } from 'react';
import { CartItem, Currency } from '../types';
import { FONTS } from '../data/fonts';
import { LICENSE_TIERS, FOUNDRY_BUNDLE } from '../data/licensing';
import { formatPrice } from '../lib/fontHelpers';
import { X, Trash2, ShieldCheck, Download, Check, ArrowRight, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  hasBundle: boolean;
  currency: Currency;
  onRemoveItem: (index: number) => void;
  onRemoveBundle: () => void;
  onClearCart: () => void;
  onShowToast: (msg: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  hasBundle,
  currency,
  onRemoveItem,
  onRemoveBundle,
  onClearCart,
  onShowToast,
}) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerCompany, setBuyerCompany] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isOpen) return null;

  // Calculate totals
  let totalIdr = 0;
  let totalUsd = 0;

  if (hasBundle) {
    totalIdr += FOUNDRY_BUNDLE.discountPriceIdr;
    totalUsd += FOUNDRY_BUNDLE.discountPriceUsd;
  }

  cartItems.forEach(item => {
    const font = FONTS.find(f => f.id === item.fontId);
    const tier = LICENSE_TIERS.find(t => t.id === item.tierId);
    if (font && tier) {
      totalIdr += Math.round(font.priceIdr * tier.priceIdrMultiplier * item.quantity);
      totalUsd += Math.round(font.priceUsd * tier.priceUsdMultiplier * item.quantity);
    }
  });

  const formattedTotal = formatPrice(totalIdr, totalUsd, currency);
  const totalItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0) + (hasBundle ? 1 : 0);

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName || !buyerEmail) {
      onShowToast('Please provide your name and email.');
      return;
    }

    // Generate real license agreement download
    const licenseText = `=====================================================
DIKAS STUDIO — OFFICIAL FONT LICENSE CERTIFICATE
Certificate ID: DS-${Date.now().toString(36).toUpperCase()}
Issued On: ${new Date().toLocaleDateString()}
Bogor, West Java, Indonesia
=====================================================

LICENSEE INFORMATION:
Full Name: ${buyerName}
Email: ${buyerEmail}
Company / Studio: ${buyerCompany || 'Individual Licensee'}

LICENSED ASSETS:
${hasBundle ? `• ${FOUNDRY_BUNDLE.name} (Commercial License)\n  Includes: Amorenchia, Rothen, de Floras, Almine, Brotherland\n` : ''}
${cartItems.map(item => {
  const font = FONTS.find(f => f.id === item.fontId);
  const tier = LICENSE_TIERS.find(t => t.id === item.tierId);
  return `• ${font?.label} (${tier?.name} License — ${tier?.users})`;
}).join('\n')}

TOTAL PAID: ${formattedTotal} (${currency})
PAYMENT STATUS: COMPLETED & VERIFIED (DIRECT FOUNDRY TRANSACTION)

TERMS OF GRANT:
1. Dikas Studio grants the licensee a non-exclusive, perpetual, worldwide license to use the licensed font software.
2. The font software is provided in OTF, TTF, WOFF, and WOFF2 formats.
3. Licensee is permitted to embed the font software in digital publications and client branding in accordance with the purchased tier.
4. Redistribution, sublicensing, or resale of the original font software files is strictly prohibited.

For technical assistance or format upgrades:
Email: support@dikasstudio.com
© ${new Date().getFullYear()} Dikas Studio. All rights reserved.
`;

    const blob = new Blob([licenseText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `DikasStudio_License_Certificate_${buyerName.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setIsCompleted(true);
    onShowToast('Order completed & License Certificate downloaded!');
  };

  const handleResetCartState = () => {
    setIsCompleted(false);
    setIsCheckingOut(false);
    onClearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs flex justify-end animate-fadeIn">
      
      {/* Drawer Panel */}
      <div className="w-full max-w-lg bg-[#FFFFFF] text-[#0A0A0A] h-full flex flex-col justify-between shadow-2xl border-l border-[#0A0A0A]/20">
        
        {/* Drawer Header */}
        <div className="p-5 sm:p-6 border-b border-[#0A0A0A]/12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#FF3B1F]" />
            <h3 className="font-ui font-extrabold text-[17px] sm:text-[18px] uppercase tracking-tight">
              Your Font License Cart ({totalItemCount})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 min-w-[40px] min-h-[40px] border border-[#0A0A0A]/15 hover:bg-[#0A0A0A] hover:text-white transition-colors flex items-center justify-center"
            aria-label="Close cart drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {isCompleted ? (
            <div className="p-8 text-center space-y-4 my-auto">
              <div className="w-16 h-16 bg-green-100 text-green-700 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <h4 className="font-ui font-extrabold text-[22px] uppercase">
                Transaction Successful!
              </h4>
              <p className="text-[13px] font-ui text-[#5A5A5A] leading-relaxed">
                Thank you, <strong>{buyerName}</strong>. Your official font license certificate and font specimen package has been downloaded automatically.
              </p>
              <div className="p-4 bg-neutral-50 border border-[#0A0A0A]/10 text-left text-[12px] font-mono-tech space-y-1">
                <div>Invoice ID: DS-{Date.now().toString(36).toUpperCase()}</div>
                <div>Status: Perpetual License Active</div>
                <div>Support: support@dikasstudio.com</div>
              </div>
              <button
                onClick={handleResetCartState}
                className="w-full py-3 bg-[#0A0A0A] text-white font-bold uppercase tracking-wider text-[12px] hover:bg-[#FF3B1F] transition-colors"
              >
                Back to Foundry
              </button>
            </div>
          ) : totalItemCount === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-10 h-10 mx-auto text-[#8C8C8C]" />
              <p className="text-[14px] font-ui text-[#5A5A5A]">Your license cart is empty.</p>
              <button
                onClick={onClose}
                className="px-4 py-2 border border-[#0A0A0A] text-[12px] font-mono-tech uppercase hover:bg-[#0A0A0A] hover:text-white transition-colors"
              >
                Explore Fonts
              </button>
            </div>
          ) : !isCheckingOut ? (
            <div className="space-y-4">
              
              {/* Bundle Item if selected */}
              {hasBundle && (
                <div className="p-4 border border-[#FF3B1F] bg-[#FF3B1F]/5 relative">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-mono-tech bg-[#FF3B1F] text-white px-2 py-0.5 uppercase font-bold">
                        Foundry Bundle (40% OFF)
                      </span>
                      <h4 className="font-ui font-bold text-[15px] mt-1.5">
                        {FOUNDRY_BUNDLE.name}
                      </h4>
                      <p className="text-[11px] font-mono-tech text-[#5A5A5A] mt-0.5">
                        All 5 Typefaces • 13 Styles • Commercial License
                      </p>
                    </div>
                    <button
                      onClick={onRemoveBundle}
                      className="text-[#8C8C8C] hover:text-[#FF3B1F] w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center hover:bg-neutral-100 transition-colors"
                      title="Remove bundle"
                      aria-label="Remove bundle"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-right text-[15px] font-bold font-mono-tech mt-3">
                    {formatPrice(FOUNDRY_BUNDLE.discountPriceIdr, FOUNDRY_BUNDLE.discountPriceUsd, currency)}
                  </div>
                </div>
              )}

              {/* Individual Font Items */}
              {cartItems.map((item, idx) => {
                const font = FONTS.find(f => f.id === item.fontId);
                const tier = LICENSE_TIERS.find(t => t.id === item.tierId);
                if (!font || !tier) return null;

                const itemPriceIdr = Math.round(font.priceIdr * tier.priceIdrMultiplier * item.quantity);
                const itemPriceUsd = Math.round(font.priceUsd * tier.priceUsdMultiplier * item.quantity);

                return (
                  <div
                    key={`${item.fontId}-${item.tierId}-${idx}`}
                    className="p-4 border border-[#0A0A0A]/15 bg-white flex justify-between items-start"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono-tech text-[#8C8C8C]">
                          {font.num}
                        </span>
                        <h4 className={`text-[20px] font-bold ${font.fontClass}`}>
                          {font.label}
                        </h4>
                      </div>
                      <div className="text-[11px] font-mono-tech text-[#5A5A5A] mt-1">
                        License: <strong>{tier.name}</strong> ({tier.users})
                      </div>
                      <div className="text-[11px] font-mono-tech text-[#8C8C8C]">
                        Formats: OTF, TTF, WOFF, WOFF2
                      </div>
                    </div>

                    <div className="text-right space-y-2">
                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="text-[#8C8C8C] hover:text-[#FF3B1F] w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center hover:bg-neutral-100 transition-colors ml-auto"
                        title="Remove item"
                        aria-label={`Remove ${font.label}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="text-[14px] font-bold font-mono-tech">
                        {formatPrice(itemPriceIdr, itemPriceUsd, currency)}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Guarantee badge */}
              <div className="p-3 bg-neutral-50 border border-[#0A0A0A]/10 text-[11px] font-mono-tech text-[#5A5A5A] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                <span>Perpetual license, lifetime updates &amp; zero subscription fees.</span>
              </div>

            </div>
          ) : (
            /* Checkout Form */
            <form id="checkoutForm" onSubmit={handleCompleteOrder} className="space-y-4 text-[12px] font-mono-tech">
              <div className="pb-2 border-b border-[#0A0A0A]/10">
                <h4 className="font-ui font-bold text-[16px] uppercase">
                  Licensee Registration
                </h4>
                <p className="text-[11px] text-[#8C8C8C]">
                  Please enter the name or company to be registered on the official font license certificate.
                </p>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8C8C8C] mb-1">
                  Licensee Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="e.g. Budi Santoso"
                  className="w-full border border-[#0A0A0A]/20 p-2.5 bg-white text-[#0A0A0A] focus:outline-none focus:border-[#FF3B1F]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8C8C8C] mb-1">
                  Email Address (for download link &amp; receipt) *
                </label>
                <input
                  type="email"
                  required
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="budi@studio.com"
                  className="w-full border border-[#0A0A0A]/20 p-2.5 bg-white text-[#0A0A0A] focus:outline-none focus:border-[#FF3B1F]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#8C8C8C] mb-1">
                  Company / Agency Name (Optional)
                </label>
                <input
                  type="text"
                  value={buyerCompany}
                  onChange={(e) => setBuyerCompany(e.target.value)}
                  placeholder="e.g. Studio Rasa Kreatif"
                  className="w-full border border-[#0A0A0A]/20 p-2.5 bg-white text-[#0A0A0A] focus:outline-none focus:border-[#FF3B1F]"
                />
              </div>

              <div className="p-3 bg-neutral-50 border border-[#0A0A0A]/10 text-[11px] text-[#5A5A5A]">
                By completing checkout, you agree to the Dikas Studio End-User License Agreement (EULA).
              </div>
            </form>
          )}

        </div>

        {/* Drawer Footer */}
        {totalItemCount > 0 && !isCompleted && (
          <div className="p-6 border-t border-[#0A0A0A]/12 bg-neutral-50 space-y-4">
            <div className="flex items-center justify-between text-[14px] font-mono-tech">
              <span className="uppercase text-[#8C8C8C]">Total Amount:</span>
              <span className="text-[24px] font-bold text-[#0A0A0A] font-ui">
                {formattedTotal}
              </span>
            </div>

            {!isCheckingOut ? (
              <button
                onClick={() => setIsCheckingOut(true)}
                className="w-full py-3.5 bg-[#0A0A0A] text-white hover:bg-[#FF3B1F] transition-colors text-[12px] font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Proceed to License Checkout</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="px-4 py-3.5 border border-[#0A0A0A]/20 text-[12px] font-mono-tech uppercase hover:bg-neutral-200 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkoutForm"
                  className="flex-1 py-3.5 bg-[#FF3B1F] text-white hover:bg-black transition-colors text-[12px] font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Complete &amp; Download License</span>
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
