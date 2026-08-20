import React, { useState } from 'react';
import { FAQS } from '../data/licensing';
import { MapPin, Mail, Sparkles, ChevronDown, ChevronUp, Send, Check } from 'lucide-react';

interface AboutFoundryProps {
  onShowToast: (msg: string) => void;
}

export const AboutFoundry: React.FC<AboutFoundryProps> = ({ onShowToast }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(prev => (prev === index ? null : index));
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) {
      onShowToast('Please provide your name and email address.');
      return;
    }
    setSubmittedInquiry(true);
    onShowToast('Commission inquiry submitted successfully!');
    setTimeout(() => {
      setSubmittedInquiry(false);
      setInquiryName('');
      setInquiryEmail('');
      setInquiryMessage('');
    }, 4000);
  };

  return (
    <section id="about" className="py-20 border-b border-[#0A0A0A]/12 bg-[#FFFFFF]">
      <div className="max-w-[1180px] mx-auto px-6 sm:px-8">
        
        {/* Top Story & Manifesto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#0A0A0A]/12">
          
          <div className="lg:col-span-5 space-y-4">
            <div className="text-[11px] font-mono-tech text-[#8C8C8C] uppercase tracking-wider">
              06 / Foundry Story &amp; Heritage
            </div>
            <h2 className="font-amorenchia text-[40px] sm:text-[52px] leading-[0.96] text-[#0A0A0A] font-normal">
              Handcrafted in Bogor,<br />
              <span className="italic">designed for the world.</span>
            </h2>
            <div className="inline-flex items-center gap-2 text-[12px] font-mono-tech text-[#8C8C8C] pt-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF3B1F]" />
              <span>Bogor, West Java, Indonesia • Est. 2020</span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[14px] sm:text-[15px] font-ui text-[#4A4A4A] leading-relaxed">
            <p>
              <strong className="text-[#0A0A0A] font-semibold">Dikas Studio</strong> is an independent digital type foundry established by <em>Andika Setiawan</em> and <em>Muthia Fajrijannah</em> in the lush city of Bogor, Indonesia. We specialize in expressive display serifs, artisanal scripts, and high-contrast letterforms designed to give brands their own unmistakable voice.
            </p>
            <p>
              Every curve in our library is drawn by hand, meticulously spaced with optical kerning tables, and packed with functional OpenType alternates. We believe great typography should be accessible directly from the craftspeople who draw it — free of complex licensing traps and middleman markups.
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 text-[12px] font-mono-tech border-t border-[#0A0A0A]/10 text-[#0A0A0A]">
              <div>
                <span className="block text-[#8C8C8C] text-[10px] uppercase">Founders</span>
                <strong>Andika &amp; Muthia</strong>
              </div>
              <div>
                <span className="block text-[#8C8C8C] text-[10px] uppercase">Craft</span>
                <strong>Retail &amp; Bespoke Type</strong>
              </div>
              <div>
                <span className="block text-[#8C8C8C] text-[10px] uppercase">Formats</span>
                <strong>OTF, TTF, WOFF2</strong>
              </div>
            </div>
          </div>

        </div>

        {/* FAQs & Bespoke Commission Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16">
          
          {/* FAQ Accordion */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="font-ui font-extrabold text-[20px] uppercase tracking-tight text-[#0A0A0A] mb-6">
              Frequently Asked Questions
            </h3>

            <div className="space-y-3">
              {FAQS.map((faq, i) => {
                const isOpen = openFaqIndex === i;
                return (
                  <div
                    key={i}
                    className="border border-[#0A0A0A]/15 bg-neutral-50 transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(i)}
                      className="w-full min-h-[48px] p-4 sm:p-5 flex items-center justify-between text-left font-ui font-semibold text-[14px] sm:text-[15px] text-[#0A0A0A]"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#FF3B1F] shrink-0 ml-2" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#8C8C8C] shrink-0 ml-2" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-5 sm:px-5 text-[13px] font-ui text-[#5A5A5A] leading-relaxed border-t border-[#0A0A0A]/10 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom Commission Box */}
          <div className="lg:col-span-5 bg-neutral-900 text-white p-6 sm:p-8 border border-[#0A0A0A]">
            <div className="text-[10px] font-mono-tech text-[#FF3B1F] uppercase tracking-wider mb-2">
              Bespoke Inquiries
            </div>
            <h3 className="font-ui font-bold text-[20px] tracking-tight uppercase mb-2">
              Custom Type &amp; Wordmark Commissions
            </h3>
            <p className="text-[13px] font-ui text-neutral-300 mb-6 leading-relaxed">
              Need custom modifications, exclusive brand weights, corporate licensing, or bespoke logotype lettering? Reach out directly.
            </p>

            {submittedInquiry ? (
              <div className="p-6 bg-white/10 border border-green-500/40 text-center space-y-2">
                <Check className="w-6 h-6 text-green-400 mx-auto" />
                <div className="font-bold text-[14px] text-white">Inquiry Received</div>
                <p className="text-[12px] text-neutral-300">
                  Terima kasih! Tim Dikas Studio akan membalas pesan Anda dalam 24 jam kerja.
                </p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4 text-[12px] font-mono-tech">
                <div>
                  <label className="block text-[10px] uppercase text-neutral-400 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="e.g. Maya Pratama"
                    className="w-full bg-neutral-950 border border-white/20 p-2.5 text-white focus:outline-none focus:border-[#FF3B1F]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-neutral-400 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-neutral-950 border border-white/20 p-2.5 text-white focus:outline-none focus:border-[#FF3B1F]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-neutral-400 mb-1">
                    Project Scope / Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={inquiryMessage}
                    onChange={(e) => setInquiryMessage(e.target.value)}
                    placeholder="Describe your bespoke font or wordmark project..."
                    className="w-full bg-neutral-950 border border-white/20 p-2.5 text-white focus:outline-none focus:border-[#FF3B1F] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#FF3B1F] text-white hover:bg-white hover:text-black transition-colors font-bold uppercase tracking-wider text-[12px] flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Commission Inquiry</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
