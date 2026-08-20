import { FontItem } from '../types';

export const FONTS: FontItem[] = [
  {
    id: 'amorenchia',
    num: '01',
    label: 'Amorenchia',
    tag: 'SERIF',
    category: 'SERIF',
    fontClass: 'font-amorenchia',
    googleFamily: "'Cormorant Garamond', Georgia, serif",
    priceIdr: 149000,
    priceUsd: 24,
    priceFormattedIdr: 'Rp 149.000',
    priceFormattedUsd: '$24',
    use: 'High-end, wedding, editorial, perfume packaging',
    description: 'A timeless, high-contrast transitional serif with razor-sharp serifs, elegant teardrop terminals, and bespoke ligature systems designed for luxurious identity systems.',
    designer: 'Andika Setiawan',
    year: 2024,
    weights: [
      { v: 300, l: 'Light' },
      { v: 400, l: 'Regular' },
      { v: 500, l: 'Medium' },
      { v: 600, l: 'Semibold' },
      { v: 700, l: 'Bold' }
    ],
    hasItalic: true,
    features: [
      { id: 'liga', label: 'Standard Ligatures', css: '"liga" 1', description: 'Replaces standard colliding letter pairs (fi, fl, ffi, ffl).' },
      { id: 'dlig', label: 'Discretionary Lig.', css: '"dlig" 1', description: 'Ornate decorative ligatures (st, ct, sp, Th, Qu).' },
      { id: 'onum', label: 'Old-style Figures', css: '"onum" 1', description: 'Numerals with varied ascenders & descenders for running text.' },
      { id: 'smcp', label: 'Small Capitals', css: '"smcp" 1', description: 'Real optical small caps tuned to lowercase x-height.' }
    ],
    sample: 'L’élégance intemporelle des caractères d’exception.',
    specimenQuote: 'Every stroke is carved with architectural poise, marrying Parisian classicism with modern digital precision.',
    metrics: {
      capHeight: 718,
      xHeight: 526,
      baseline: 0,
      descender: -245
    },
    info: {
      credits: 'Designed by Andika Setiawan at Dikas Studio, Bogor. 5 optical weights with matching true italics.',
      languages: 'Latin, Latin Extended, Western & Central European, Vietnamese. 248 glyphs per style.',
      glyphCount: 248,
      formats: 'OTF, TTF, WOFF, WOFF2 — Desktop + Web font files included.'
    }
  },
  {
    id: 'rothen',
    num: '02',
    label: 'Rothen',
    tag: 'SERIF / SWASH',
    category: 'SERIF / SWASH',
    fontClass: 'font-rothen',
    googleFamily: "'Playfair Display', Georgia, serif",
    priceIdr: 129000,
    priceUsd: 19,
    priceFormattedIdr: 'Rp 129.000',
    priceFormattedUsd: '$19',
    use: 'Expressive branding, wine labels, editorial mastheads',
    description: 'An expressive, high-impact display serif infused with dramatic swashes, flamboyant ball terminals, and intense vertical stress that demands attention.',
    designer: 'Andika Setiawan',
    year: 2023,
    weights: [
      { v: 400, l: 'Regular' },
      { v: 500, l: 'Medium' },
      { v: 600, l: 'Semibold' },
      { v: 700, l: 'Bold' },
      { v: 900, l: 'Black' }
    ],
    hasItalic: true,
    features: [
      { id: 'swsh', label: 'Swash Alternates', css: '"swsh" 1', description: 'Dramatic entry and exit swashes on capitals and descenders.' },
      { id: 'liga', label: 'Ligatures', css: '"liga" 1', description: 'Interlocking ligature joins.' },
      { id: 'onum', label: 'Old-style Figures', css: '"onum" 1', description: 'Proportional vintage numeral styles.' }
    ],
    sample: 'Expressive by nature, sculpted for the bold.',
    specimenQuote: 'Crafted for cinematic headlines and artisanal wineries where typography must sing aloud.',
    metrics: {
      capHeight: 742,
      xHeight: 538,
      baseline: 0,
      descender: -250
    },
    info: {
      credits: 'Designed by Andika Setiawan, Dikas Studio, 2023. High-contrast display serif with swash alternate set.',
      languages: 'Latin, Latin Extended, 90+ Latin-based languages. 210 glyphs per weight.',
      glyphCount: 210,
      formats: 'OTF, TTF, WOFF, WOFF2 (Desktop & Web Ready).'
    }
  },
  {
    id: 'defloras',
    num: '03',
    label: 'de Floras',
    tag: 'SCRIPT',
    category: 'SCRIPT',
    fontClass: 'font-defloras',
    googleFamily: "'Mrs Saint Delafield', cursive",
    priceIdr: 99000,
    priceUsd: 15,
    priceFormattedIdr: 'Rp 99.000',
    priceFormattedUsd: '$15',
    use: 'Luxury wedding suites, boutique branding, greeting cards',
    description: 'An organic, fluid calligraphy script with delicate hair-thin ascending flourishes and natural ink-drawn character that feels intimately handwritten.',
    designer: 'Muthia Fajrijannah',
    year: 2022,
    weights: [
      { v: 400, l: 'Regular' }
    ],
    hasItalic: false,
    features: [
      { id: 'liga', label: 'Script Ligatures', css: '"liga" 1', description: 'Smooth cursive connector curves.' },
      { id: 'calt', label: 'Contextual Alternates', css: '"calt" 1', description: 'Automatic end-of-word swash variations.' }
    ],
    sample: 'Written by hand with wild botanical grace.',
    specimenQuote: 'Inspired by 18th-century botanical letters and love notes inked by candlelight.',
    metrics: {
      capHeight: 810,
      xHeight: 380,
      baseline: 0,
      descender: -320
    },
    info: {
      credits: 'Designed by Muthia Fajrijannah, Dikas Studio, 2022. Master-grade connecting calligraphy script.',
      languages: 'Standard Latin, Western European. 165 glyphs.',
      glyphCount: 165,
      formats: 'OTF, TTF, WOFF, WOFF2.'
    }
  },
  {
    id: 'almine',
    num: '04',
    label: 'Almine',
    tag: 'DISPLAY',
    category: 'DISPLAY',
    fontClass: 'font-almine',
    googleFamily: "'Abril Fatface', Impact, serif",
    priceIdr: 119000,
    priceUsd: 18,
    priceFormattedIdr: 'Rp 119.000',
    priceFormattedUsd: '$18',
    use: 'Poster headlines, brutalist editorial, streetwear logotypes',
    description: 'An ultra-heavy, uncompromising Didone fat face with hairline serifs contrasted against colossal black stems. Massive optical weight with fearless charisma.',
    designer: 'Andika Setiawan',
    year: 2021,
    weights: [
      { v: 400, l: 'Regular' }
    ],
    hasItalic: false,
    features: [
      { id: 'liga', label: 'Display Ligatures', css: '"liga" 1', description: 'Tightly-kerned headline ligatures.' }
    ],
    sample: 'Big, heavy, and unapologetically bold.',
    specimenQuote: 'A contemporary homage to Victorian display posters, optimized for colossal scale and maximum visual gravity.',
    metrics: {
      capHeight: 730,
      xHeight: 560,
      baseline: 0,
      descender: -220
    },
    info: {
      credits: 'Designed by Andika Setiawan, Dikas Studio, 2021. Single-weight ultra-heavy display face, pure optical punch.',
      languages: 'Latin, Latin Extended, Central European. 182 glyphs.',
      glyphCount: 182,
      formats: 'OTF, TTF, WOFF, WOFF2.'
    }
  },
  {
    id: 'brotherland',
    num: '05',
    label: 'Brotherland',
    tag: 'RETRO / WESTERN',
    category: 'RETRO / WESTERN',
    fontClass: 'font-brotherland',
    googleFamily: "'Rye', serif",
    priceIdr: 99000,
    priceUsd: 15,
    priceFormattedIdr: 'Rp 99.000',
    priceFormattedUsd: '$15',
    use: 'Vintage packaging, coffee tins, distillery badges, craft labels',
    description: 'A rugged, artisanal slab serif inspired by early 1900s American letterpress wood type and vintage western mercantile signage. Full of rustic grit and nostalgic warmth.',
    designer: 'Muthia Fajrijannah',
    year: 2020,
    weights: [
      { v: 400, l: 'Regular' }
    ],
    hasItalic: false,
    features: [
      { id: 'liga', label: 'Vintage Ligatures', css: '"liga" 1', description: 'Decorative wood-type letter pairings.' }
    ],
    sample: 'Artisanal roasted batches from heritage origins.',
    specimenQuote: 'Evoking the rich timber scents of antique print shops, vintage railway luggage labels, and heritage leather workshops.',
    metrics: {
      capHeight: 760,
      xHeight: 540,
      baseline: 0,
      descender: -230
    },
    info: {
      credits: 'Designed by Muthia Fajrijannah, Dikas Studio, 2020. Inspired by authentic letterpress specimen sheets.',
      languages: 'Latin, Western European. 145 glyphs.',
      glyphCount: 145,
      formats: 'OTF, TTF, WOFF, WOFF2.'
    }
  }
];

export const SAMPLE_TEXT_PRESETS = [
  { label: 'Pangram (EN)', text: 'The quick brown fox jumps over the lazy dog while picking exquisite quartz.' },
  { label: 'Indonesian (ID)', text: 'Keindahan tipografi nusantara berpadu dengan ketelitian desain modern abad ke-21.' },
  { label: 'Editorial Lead', text: 'Typographic craftsmanship demands patient hours, balancing negative counters and bezier tension.' },
  { label: 'Luxury Headline', text: 'HAUTE COUTURE & BOTANICAL PARFUMERIE DE PARIS' },
  { label: 'Numbers & Symbols', text: '0123456789 • Rp 149.000 / $24.00 • (100% Cotton) #2024 [OTF/WOFF2]' },
  { label: 'Alphabet Uppercase', text: 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z' },
  { label: 'Alphabet Lowercase', text: 'a b c d e f g h i j k l m n o p q r s t u v w x y z' }
];

export const GLYPH_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),
  lowercase: 'abcdefghijklmnopqrstuvwxyz'.split(''),
  numerals: '0123456789'.split(''),
  punctuation: ['&', '?', '!', '@', '#', '$', '€', '£', '%', '*', '(', ')', '[', ']', '{', '}', '/', '\\', '—', '–', '-', '+', '=', '<', '>', ':', ';', '"', '\'', '“', '”', '‘', '’', '.', ',', '•'],
  extended: ['À', 'Á', 'Â', 'Ã', 'Ä', 'Å', 'Æ', 'Ç', 'È', 'É', 'Ê', 'Ë', 'Ì', 'Í', 'Î', 'Ï', 'Ñ', 'Ò', 'Ó', 'Ô', 'Õ', 'Ö', 'Ø', 'Ù', 'Ú', 'Û', 'Ü', 'Ý', 'ß', 'à', 'á', 'â', 'ã', 'ä', 'å', 'æ', 'ç', 'è', 'é', 'ê', 'ë', 'ì', 'í', 'î', 'ï', 'ñ', 'ò', 'ó', 'ô', 'õ', 'ö', 'ø', 'ù', 'ú', 'û', 'ü', 'ý', 'ÿ']
};
