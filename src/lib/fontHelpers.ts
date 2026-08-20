import { FontItem, Currency } from '../types';

export function formatPrice(amountIdr: number, amountUsd: number, currency: Currency): string {
  if (currency === 'IDR') {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(amountIdr);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amountUsd);
}

export function generateCssSnippet(
  font: FontItem,
  weight: number,
  isItalic: boolean,
  size: number,
  leading: number,
  spacing: number,
  activeFeatures: string[]
): string {
  const fontFeatureSettings = activeFeatures.length > 0
    ? activeFeatures.map(f => `"${f}" 1`).join(', ')
    : 'normal';

  return `/* Typography Specimen — ${font.label} */
.headline-style {
  font-family: "${font.label}", ${font.googleFamily};
  font-weight: ${weight};
  font-style: ${isItalic ? 'italic' : 'normal'};
  font-size: ${size}px;
  line-height: ${leading};
  letter-spacing: ${(spacing / 100).toFixed(2)}em;
  font-feature-settings: ${fontFeatureSettings};
}`;
}

export function downloadSpecimenKit(font: FontItem, tierName: string = 'Trial / Specimen') {
  const content = `=====================================================
DIKAS STUDIO — TYPE FOUNDRY SPECIMEN KIT
Bogor, West Java, Indonesia
Website: https://dikasstudio.com
=====================================================

TYPEFACE: ${font.label.toUpperCase()} (${font.category})
DESIGNER: ${font.designer} (${font.year})
LICENSE TIER: ${tierName}
TOTAL GLYPHS: ${font.info.glyphCount}
INCLUDED STYLES: ${font.weights.map(w => w.l).join(', ')}${font.hasItalic ? ' + Matching Italics' : ''}

-----------------------------------------------------
OPENTYPE FEATURES
-----------------------------------------------------
${font.features.map(f => `• ${f.label} (${f.id}): ${f.description}`).join('\n')}

-----------------------------------------------------
CHARACTER SET COVERAGE
-----------------------------------------------------
• Basic Latin (A-Z, a-z, 0-9)
• Punctuation & Standard Currency Symbols
• Extended Latin Accents (Western & Central European)
• Tabular & Oldstyle Numeral Sets

-----------------------------------------------------
SAMPLE SPECIMEN PHRASES
-----------------------------------------------------
1. ${font.sample}
2. ${font.specimenQuote}
3. The quick brown fox jumps over the lazy dog.
4. PACKAGING • BRANDING • EDITORIAL • LUXURY GOODS

-----------------------------------------------------
CSS QUICK INTEGRATION
-----------------------------------------------------
font-family: '${font.label}', serif;
font-feature-settings: "liga" 1;

-----------------------------------------------------
FOUNDRY CONTACT & SUPPORT
-----------------------------------------------------
For bespoke custom wordmarks, enterprise extensions or questions:
Email: support@dikasstudio.com
Bogor, Indonesia

Thank you for supporting independent type craft!
© ${new Date().getFullYear()} Dikas Studio. All rights reserved.
`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `DikasStudio_${font.label}_Specimen_Kit.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
