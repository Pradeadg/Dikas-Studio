import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, ArrowUpRight, Sparkles, ChevronDown, Binary, Menu, X } from 'lucide-react';
import { Currency } from '../types';

interface NavbarProps {
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  cartCount: number;
  onOpenCart: () => void;
  onJumpToLab: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currency,
  onCurrencyChange,
  cartCount,
  onOpenCart,
  onJumpToLab,
}) => {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toolsRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (toolsRef.current && !toolsRef.current.contains(event.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#0A0A0A]/12 transition-all">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between min-h-[72px]">
        
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group shrink-0">
          <div className="w-8 h-8 bg-[#0A0A0A] text-white flex items-center justify-center font-bold text-sm tracking-tight group-hover:bg-[#FF3B1F] transition-colors">
            DS
          </div>
          <div className="leading-tight">
            <span className="font-ui font-extrabold text-[15px] tracking-[-0.02em] text-[#0A0A0A] whitespace-nowrap">
              DIKAS STUDIO
            </span>
            <span className="text-[#8C8C8C] text-[13px] font-medium ml-2 hidden sm:inline whitespace-nowrap">
              — Type Foundry
            </span>
          </div>
        </a>

        {/* Center Nav Links (Desktop >= 1024px) */}
        <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#0A0A0A]">
          <a href="#catalog" className="hover:text-[#FF3B1F] transition-colors py-1 whitespace-nowrap">
            Catalog
          </a>

          {/* Tools Dropdown (Combines Type Lab & Glyphs) */}
          <div className="relative" ref={toolsRef}>
            <button
              onClick={() => setToolsOpen(!toolsOpen)}
              onMouseEnter={() => setToolsOpen(true)}
              className={`hover:text-[#FF3B1F] transition-colors py-1 flex items-center gap-1.5 whitespace-nowrap ${
                toolsOpen ? 'text-[#FF3B1F]' : ''
              }`}
              aria-expanded={toolsOpen}
            >
              <span>Tools</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${toolsOpen ? 'rotate-180 text-[#FF3B1F]' : 'text-[#8C8C8C]'}`} />
            </button>

            {toolsOpen && (
              <div
                onMouseLeave={() => setToolsOpen(false)}
                className="absolute top-full left-0 mt-2 w-48 bg-white border border-[#0A0A0A]/12 shadow-[0_8px_24px_rgba(0,0,0,0.08)] py-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
              >
                <a
                  href="#lab"
                  onClick={() => setToolsOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-[12px] font-medium hover:bg-neutral-50 hover:text-[#FF3B1F] transition-colors text-[#0A0A0A]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#FF3B1F]" />
                  <span>Type Lab</span>
                </a>
                <a
                  href="#inspector"
                  onClick={() => setToolsOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-[12px] font-medium hover:bg-neutral-50 hover:text-[#FF3B1F] transition-colors text-[#0A0A0A]"
                >
                  <Binary className="w-3.5 h-3.5 text-[#8C8C8C]" />
                  <span>Glyphs</span>
                </a>
              </div>
            )}
          </div>

          <a href="#specimens" className="hover:text-[#FF3B1F] transition-colors py-1 whitespace-nowrap">
            Specimens
          </a>
          <a href="#licensing" className="hover:text-[#FF3B1F] transition-colors py-1 whitespace-nowrap">
            Licensing
          </a>
          <a href="#about" className="hover:text-[#FF3B1F] transition-colors py-1 whitespace-nowrap">
            About
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0">
          
          {/* Flag-Based Currency Switcher (Desktop Only lg+) */}
          <div className="hidden lg:inline-flex items-center border border-[#0A0A0A]/15 p-0.5 text-[13px] bg-neutral-50 rounded-sm">
            <button
              onClick={() => onCurrencyChange('IDR')}
              className={`min-w-[38px] min-h-[38px] px-2 py-1 text-[16px] leading-none transition-all flex items-center justify-center ${
                currency === 'IDR'
                  ? 'bg-[#0A0A0A] shadow-sm'
                  : 'opacity-40 hover:opacity-100'
              }`}
              title="Indonesian Rupiah (IDR)"
              aria-label="Switch to IDR currency"
            >
              <span role="img" aria-label="Indonesia flag">🇮🇩</span>
            </button>
            <button
              onClick={() => onCurrencyChange('USD')}
              className={`min-w-[38px] min-h-[38px] px-2 py-1 text-[16px] leading-none transition-all flex items-center justify-center ${
                currency === 'USD'
                  ? 'bg-[#0A0A0A] shadow-sm'
                  : 'opacity-40 hover:opacity-100'
              }`}
              title="US Dollar (USD)"
              aria-label="Switch to USD currency"
            >
              <span role="img" aria-label="United States flag">🇺🇸</span>
            </button>
          </div>

          {/* Test in Type Lab CTA (Desktop Only lg+) */}
          <button
            onClick={onJumpToLab}
            className="hidden lg:inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider px-3.5 py-2.5 border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-all whitespace-nowrap min-h-[40px]"
          >
            <span>Test Fonts</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Cart / Bag Button (Desktop Only lg+) */}
          <button
            onClick={onOpenCart}
            className="hidden lg:flex relative items-center justify-center w-10 h-10 min-w-[40px] min-h-[40px] border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors shrink-0"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#FF3B1F] text-white text-[10px] font-bold rounded-full flex items-center justify-center font-mono-tech animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile / Tablet Menu Button (< 1024px) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden relative flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-colors shrink-0 bg-white"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            {/* Cart indicator badge on burger if cart has items */}
            {cartCount > 0 && !mobileMenuOpen && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF3B1F] text-white text-[9px] font-bold rounded-full flex items-center justify-center font-mono-tech">
                {cartCount}
              </span>
            )}
          </button>

        </div>

      </div>

      {/* Mobile / Tablet Dropdown Menu (< 1024px) - Right-aligned text with Cart below About */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#0A0A0A]/12 bg-white shadow-xl animate-fadeIn">
          
          {/* Top Utility Bar: Currency Selector (Right Aligned) */}
          <div className="px-5 py-2.5 flex items-center justify-between border-b border-[#0A0A0A]/10 bg-neutral-50/70 min-h-[48px]">
            <span className="text-[11px] font-mono-tech uppercase text-[#8C8C8C] tracking-wider font-semibold">
              Currency
            </span>
            {/* Flag Toggle Pills */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onCurrencyChange('IDR')}
                className={`w-10 h-8 text-[15px] flex items-center justify-center rounded-sm transition-all ${
                  currency === 'IDR'
                    ? 'bg-[#0A0A0A] text-white shadow-sm font-bold'
                    : 'bg-white border border-[#0A0A0A]/20 hover:border-[#0A0A0A]'
                }`}
                title="Rupiah (IDR)"
                aria-label="Set currency to IDR"
              >
                <span>🇮🇩</span>
              </button>
              <button
                onClick={() => onCurrencyChange('USD')}
                className={`w-10 h-8 text-[15px] flex items-center justify-center rounded-sm transition-all ${
                  currency === 'USD'
                    ? 'bg-[#0A0A0A] text-white shadow-sm font-bold'
                    : 'bg-white border border-[#0A0A0A]/20 hover:border-[#0A0A0A]'
                }`}
                title="US Dollar (USD)"
                aria-label="Set currency to USD"
              >
                <span>🇺🇸</span>
              </button>
            </div>
          </div>

          {/* Primary Nav List (Left-aligned text) */}
          <nav className="flex flex-col py-1">
            {/* Catalog */}
            <a
              href="#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[48px] px-5 py-3.5 text-[16px] font-medium text-[#0A0A0A] hover:text-[#FF3B1F] hover:bg-neutral-50/70 transition-colors border-b border-[#0A0A0A]/8 text-left"
            >
              <span>Catalog</span>
            </a>

            {/* Type Lab (Left aligned with icon and 12px indent) */}
            <a
              href="#lab"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 min-h-[48px] pl-8 pr-5 py-3.5 text-[16px] font-medium text-[#0A0A0A] hover:text-[#FF3B1F] hover:bg-neutral-50/70 transition-colors border-b border-[#0A0A0A]/8 text-left"
            >
              <Sparkles className="w-4 h-4 text-[#FF3B1F] shrink-0" />
              <span>Type Lab</span>
            </a>

            {/* Glyphs (Left aligned with icon and 12px indent) */}
            <a
              href="#inspector"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2.5 min-h-[48px] pl-8 pr-5 py-3.5 text-[16px] font-medium text-[#0A0A0A] hover:text-[#FF3B1F] hover:bg-neutral-50/70 transition-colors border-b border-[#0A0A0A]/8 text-left"
            >
              <Binary className="w-4 h-4 text-[#8C8C8C] shrink-0" />
              <span>Glyphs</span>
            </a>

            {/* Specimens */}
            <a
              href="#specimens"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[48px] px-5 py-3.5 text-[16px] font-medium text-[#0A0A0A] hover:text-[#FF3B1F] hover:bg-neutral-50/70 transition-colors border-b border-[#0A0A0A]/8 text-left"
            >
              <span>Specimens</span>
            </a>

            {/* Licensing */}
            <a
              href="#licensing"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[48px] px-5 py-3.5 text-[16px] font-medium text-[#0A0A0A] hover:text-[#FF3B1F] hover:bg-neutral-50/70 transition-colors border-b border-[#0A0A0A]/8 text-left"
            >
              <span>Licensing</span>
            </a>

            {/* About */}
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center min-h-[48px] px-5 py-3.5 text-[16px] font-medium text-[#0A0A0A] hover:text-[#FF3B1F] hover:bg-neutral-50/70 transition-colors border-b border-[#0A0A0A]/8 text-left"
            >
              <span>About</span>
            </a>
          </nav>

          {/* Clickable Cart Section Below About */}
          <div className="p-4 border-t border-[#0A0A0A]/12 bg-neutral-50/60">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full min-h-[50px] px-4 py-3 bg-white border-2 border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white text-[#0A0A0A] rounded-sm transition-all flex items-center justify-between shadow-sm active:scale-[0.99] group cursor-pointer"
              aria-label="View Shopping Cart"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#0A0A0A]/5 group-hover:bg-white/10 flex items-center justify-center transition-colors">
                  <ShoppingBag className="w-4 h-4 text-[#FF3B1F]" />
                </div>
                <div className="text-left">
                  <div className="text-[13px] font-bold uppercase tracking-wider font-ui leading-tight">
                    Shopping Cart
                  </div>
                  <div className="text-[11px] font-mono-tech text-[#737373] group-hover:text-neutral-300">
                    {cartCount === 0 ? 'Empty (0 items)' : `${cartCount} ${cartCount === 1 ? 'item' : 'items'} in cart`}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {cartCount > 0 && (
                  <span className="px-2 py-0.5 bg-[#FF3B1F] text-white text-[11px] font-mono-tech font-bold rounded-full">
                    {cartCount}
                  </span>
                )}
                <span className="text-[12px] font-bold uppercase tracking-wider group-hover:translate-x-0.5 transition-transform">
                  Open →
                </span>
              </div>
            </button>
          </div>

        </div>
      )}
    </header>
  );
};

