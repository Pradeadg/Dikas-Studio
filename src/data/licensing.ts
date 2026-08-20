import { LicenseTier } from '../types';

export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: 'personal',
    name: 'Personal',
    audience: 'Student, Designer, Hobbyist',
    users: '1 User / Workstation',
    priceIdrMultiplier: 1.0,
    priceUsdMultiplier: 1.0,
    description: 'Ideal for student portfolios, personal artwork, study, and non-commercial passion projects.',
    allowedUses: [
      'Personal website & online portfolio',
      'Non-commercial personal projects',
      'Student presentations and academic submissions',
      'Social media personal accounts (non-monetized)',
      'Free software and font updates'
    ],
    disallowedUses: [
      'Client paid commissions',
      'Commercial logos and trademarks',
      'Physical merchandise for sale',
      'App / game embedding or broadcasting'
    ]
  },
  {
    id: 'commercial',
    name: 'Commercial',
    audience: 'Freelancers, Design Studios, Small Businesses',
    users: 'Up to 3 Users / Workstations',
    priceIdrMultiplier: 1.88,
    priceUsdMultiplier: 1.88,
    description: 'The standard choice for commercial client work, company branding, digital marketing, and web publishing.',
    allowedUses: [
      'Client projects & commercial branding',
      'Logo design & visual identity systems',
      'Website embedding (up to 100,000 monthly pageviews)',
      'Social media advertising & digital marketing campaigns',
      'Print collateral (books, brochures, packaging up to 25,000 units)',
      'Priority foundry email support'
    ],
    disallowedUses: [
      'Resale within website templates or Canva/generator apps',
      'Native iOS/Android app core file embedding',
      'National TV / Film streaming broadcast'
    ]
  },
  {
    id: 'extended',
    name: 'Extended / Enterprise',
    audience: 'Agencies, Global Brands, Software Publishers',
    users: 'Unlimited Users across organization',
    priceIdrMultiplier: 4.8,
    priceUsdMultiplier: 4.8,
    description: 'Comprehensive license for large companies, app embedding, unlimited print runs, and physical retail merchandise.',
    allowedUses: [
      'Unlimited company workstations & worldwide agency use',
      'Unlimited print run packaging, apparel, and merchandise for resale',
      'Mobile app & desktop software file embedding (iOS, Android, Unity)',
      'Broadcast television, cinema, Netflix/streaming titles',
      'Unlimited website monthly pageviews',
      'Direct custom modification rights & dedicated type designer assistance'
    ],
    disallowedUses: [
      'Redistributing or selling raw font binary files (OTF/TTF) as standalone font products'
    ]
  }
];

export const FOUNDRY_BUNDLE = {
  name: 'Complete Studio Font Bundle (All 5 Typefaces)',
  discountPercent: 40,
  description: 'Includes all 5 flagship typefaces (Amorenchia, Rothen, de Floras, Almine, Brotherland), all 13 styles, OTF + TTF + WOFF + WOFF2 formats, and free lifetime updates.',
  regularPriceIdr: 595000,
  discountPriceIdr: 349000,
  regularPriceUsd: 91,
  discountPriceUsd: 55
};

export const FAQS = [
  {
    q: 'What font formats do I get with my purchase?',
    a: 'Every license includes OpenType (.OTF), TrueType (.TTF), and Web Open Font Format (.WOFF & .WOFF2). All files are optimized for sharp desktop rendering and fast web font loading.'
  },
  {
    q: 'How does the direct foundry licensing work?',
    a: 'Purchasing directly from Dikas Studio means 100% of your support goes straight to the independent Indonesian type designers behind the craft, without 50% marketplace cuts. You get instant access, permanent download links, and direct support.'
  },
  {
    q: 'Can I test the fonts in my Adobe / Figma designs before buying?',
    a: 'Yes! You can download our free Test Font packages (watermarked/subset character sets) directly from each font drawer to try in your layout before purchasing the commercial license.'
  },
  {
    q: 'Do you offer student discounts or custom type commissions?',
    a: 'Yes! We support typography students and design educators with 50% academic discounts. We also accept custom bespoke font lettering, wordmark refinement, and exclusive retail font commissions.'
  }
];
