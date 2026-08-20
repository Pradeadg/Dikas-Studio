import React, { useState } from 'react';
import { Currency, CartItem } from './types';
import { FONTS } from './data/fonts';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { TypeLab } from './components/TypeLab';
import { GlyphInspector } from './components/GlyphInspector';
import { SpecimenShowcase } from './components/SpecimenShowcase';
import { LicensingSection } from './components/LicensingSection';
import { AboutFoundry } from './components/AboutFoundry';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export default function App() {
  const [currency, setCurrency] = useState<Currency>('IDR');
  const [selectedFontId, setSelectedFontId] = useState<string>('amorenchia');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [hasBundle, setHasBundle] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(prev => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleSelectFontAndJump = (fontId: string) => {
    setSelectedFontId(fontId);
    const labEl = document.getElementById('lab');
    if (labEl) {
      labEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddToCart = (fontId: string, tierId: string) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.fontId === fontId && item.tierId === tierId);
      if (existing) {
        return prev.map(item =>
          item.fontId === fontId && item.tierId === tierId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { fontId, tierId, quantity: 1 }];
    });
    const font = FONTS.find(f => f.id === fontId);
    showToast(`Added ${font?.label || 'Font'} to your cart`);
  };

  const handleAddBundleToCart = () => {
    setHasBundle(true);
    setIsCartOpen(true);
    showToast('Added Complete Foundry Super Bundle to cart!');
  };

  const handleRemoveItem = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
    showToast('Item removed from cart');
  };

  const handleRemoveBundle = () => {
    setHasBundle(false);
    showToast('Super bundle removed from cart');
  };

  const handleClearCart = () => {
    setCartItems([]);
    setHasBundle(false);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0) + (hasBundle ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] font-ui flex flex-col selection:bg-[#FF3B1F] selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        currency={currency}
        onCurrencyChange={setCurrency}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onJumpToLab={() => {
          const lab = document.getElementById('lab');
          lab?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection onSelectFont={handleSelectFontAndJump} />

        {/* Font Catalog */}
        <CatalogSection
          currency={currency}
          onSelectForLab={handleSelectFontAndJump}
          onAddToCart={handleAddToCart}
          onShowToast={showToast}
        />

        {/* Interactive Type Lab Tester */}
        <TypeLab
          selectedFontId={selectedFontId}
          onSelectFont={setSelectedFontId}
          currency={currency}
          onAddToCart={handleAddToCart}
          onShowToast={showToast}
        />

        {/* Glyph Matrix & Vector Metrics Stage */}
        <GlyphInspector
          selectedFontId={selectedFontId}
          onSelectFont={setSelectedFontId}
          onShowToast={showToast}
        />

        {/* In-Situ Specimen Gallery */}
        <SpecimenShowcase
          onSelectForLab={handleSelectFontAndJump}
          onShowToast={showToast}
        />

        {/* Transparent Licensing & Bundle */}
        <LicensingSection
          currency={currency}
          onAddToCart={handleAddToCart}
          onAddBundleToCart={handleAddBundleToCart}
          onShowToast={showToast}
        />

        {/* About Foundry & Bespoke Commission */}
        <AboutFoundry onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-over Cart & License Checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        hasBundle={hasBundle}
        currency={currency}
        onRemoveItem={handleRemoveItem}
        onRemoveBundle={handleRemoveBundle}
        onClearCart={handleClearCart}
        onShowToast={showToast}
      />

      {/* Toast Feedback */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

    </div>
  );
}
