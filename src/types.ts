export type FontCategory = 'SERIF' | 'SERIF / SWASH' | 'SCRIPT' | 'DISPLAY' | 'RETRO / WESTERN';

export interface FontWeight {
  v: number;
  l: string;
}

export interface OpenTypeFeature {
  id: string;
  label: string;
  css: string;
  description: string;
}

export interface FontMetrics {
  capHeight: number;
  xHeight: number;
  baseline: number;
  descender: number;
}

export interface FontItem {
  id: string;
  num: string;
  label: string;
  tag: string;
  category: FontCategory;
  fontClass: string;
  googleFamily: string;
  priceIdr: number;
  priceUsd: number;
  priceFormattedIdr: string;
  priceFormattedUsd: string;
  use: string;
  description: string;
  designer: string;
  year: number;
  weights: FontWeight[];
  hasItalic: boolean;
  features: OpenTypeFeature[];
  sample: string;
  metrics: FontMetrics;
  specimenQuote: string;
  info: {
    credits: string;
    languages: string;
    glyphCount: number;
    formats: string;
  };
}

export interface LicenseTier {
  id: string;
  name: string;
  audience: string;
  users: string;
  priceIdrMultiplier: number;
  priceUsdMultiplier: number;
  description: string;
  allowedUses: string[];
  disallowedUses: string[];
}

export type Currency = 'IDR' | 'USD';

export interface CartItem {
  fontId: string;
  tierId: string;
  quantity: number;
}
