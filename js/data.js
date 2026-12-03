/* ==========================================================================
   BYENS DESIGNS — CENTRALIZED DATA MANIFEST
   Update SITE_CONFIG placeholders and flip useLiveLookbookImages to true
   once compressed .webp images are placed in assets/lookbook/.
   ========================================================================== */

export const SITE_CONFIG = {
  brandName: 'Byens Designs',
  whatsappNumber: '234XXXXXXXXXX', // Replace with digits only, e.g. '2348012345678'
  studioAddress: '[STUDIO_ADDRESS]',
  cityLocation: '[CITY, NIGERIA]',
  email: 'hello@byensdesigns.com',
  instagramHandle: '@byensdesigns',
  instagramUrl: 'https://instagram.com/byensdesigns',

  /**
   * ASSET SWAP SWITCH:
   * Keep false during placeholder testing for zero 404 console errors.
   * Set to true as soon as your 12 .webp images are saved in assets/lookbook/.
   * Individual items can also override this with `ready: true`.
   */
  useLiveLookbookImages: false
};

export const LOOKBOOK_ITEMS = [
  // === TRADITIONAL / BESPOKE (3) ===
  {
    id: 'BD-TR01',
    title: 'Adanna Sculpted Iro & Buba',
    category: 'Traditional / Bespoke',
    serviceKey: 'Traditional / Bespoke',
    image: 'assets/lookbook/trad-01.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–3 weeks',
    fabricNotes: 'Hand-loomed Aso-Oke bodice with internal steel-boned corset structure, architectural shoulder pleat, and silk crepe wrap.',
    alt: 'Byens Designs Adanna Sculpted Iro and Buba in structured traditional weave'
  },
  {
    id: 'BD-TR02',
    title: 'Zainab Asymmetric Boubou',
    category: 'Traditional / Bespoke',
    serviceKey: 'Traditional / Bespoke',
    image: 'assets/lookbook/trad-02.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–3 weeks',
    fabricNotes: 'Fluid Mikado silk and hand-beaded collar embroidery engineered for regal drape without bulk.',
    alt: 'Byens Designs Zainab Asymmetric Boubou with beaded neckline'
  },
  {
    id: 'BD-TR03',
    title: 'Kemi Corseted George Ensemble',
    category: 'Traditional / Bespoke',
    serviceKey: 'Traditional / Bespoke',
    image: 'assets/lookbook/trad-03.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–3 weeks',
    fabricNotes: 'Velvet-trimmed Intricately beaded George wrapper paired with a sculpted off-shoulder bustier and detachable peplum.',
    alt: 'Byens Designs Kemi Corseted George Ensemble'
  },

  // === CORPORATE (3) ===
  {
    id: 'BD-CP01',
    title: 'Zuri Architectural Blazer Set',
    category: 'Corporate',
    serviceKey: 'Corporate',
    image: 'assets/lookbook/corp-01.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '7–10 days',
    fabricNotes: 'Tropical-weight virgin wool blend, full horsehair chest canvas, razor peak lapels, and high-waisted wide-leg trousers.',
    alt: 'Byens Designs Zuri Architectural Blazer Set tailored suit'
  },
  {
    id: 'BD-CP02',
    title: 'Sola Double-Breasted Midi Coatdress',
    category: 'Corporate',
    serviceKey: 'Corporate',
    image: 'assets/lookbook/corp-02.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '7–10 days',
    fabricNotes: 'Structured Italian gabardine with horn buttons, concealed princess-seam pockets, and precision waist nip.',
    alt: 'Byens Designs Sola Double-Breasted Midi Coatdress'
  },
  {
    id: 'BD-CP03',
    title: 'Nadia Column Pencil & Cape Blouse',
    category: 'Corporate',
    serviceKey: 'Corporate',
    image: 'assets/lookbook/corp-03.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '7–10 days',
    fabricNotes: 'Breathable stretch suiting skirt paired with a crisp cotton-poplin capelet blouse and French seams.',
    alt: 'Byens Designs Nadia Column Pencil Skirt and Cape Blouse'
  },

  // === BRIDAL (3) ===
  {
    id: 'BD-BR01',
    title: 'Eleanor Draped Satin Reception Gown',
    category: 'Bridal',
    serviceKey: 'Bridal',
    image: 'assets/lookbook/bridal-01.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '4–8 weeks',
    fabricNotes: 'Double-faced duchess satin with bias-cut hip draping, internal couture corset, and cathedral-length detachable train.',
    alt: 'Byens Designs Eleanor Draped Satin Reception Gown'
  },
  {
    id: 'BD-BR02',
    title: 'Tomiwa Beaded Chantilly Civil Suit',
    category: 'Bridal',
    serviceKey: 'Bridal',
    image: 'assets/lookbook/bridal-02.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '4–8 weeks',
    fabricNotes: 'Ivory crepe-tailored bridal jacket layered over a hand-appliquéd French Chantilly lace column dress.',
    alt: 'Byens Designs Tomiwa Beaded Chantilly Civil Suit'
  },
  {
    id: 'BD-BR03',
    title: 'Ifeoma Velvet Traditional Bridal Gown',
    category: 'Bridal',
    serviceKey: 'Bridal',
    image: 'assets/lookbook/bridal-03.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '4–8 weeks',
    fabricNotes: 'Silk velvet and hand-strung crystal lattice work with sculpted basque waist and custom veil coordination.',
    alt: 'Byens Designs Ifeoma Velvet Traditional Bridal Gown'
  },

  // === READY-TO-WEAR (3) ===
  {
    id: 'BD-RT01',
    title: 'Ifunanya Emerald Wrap & Marigold Maxi Set',
    category: 'Ready-to-Wear',
    serviceKey: 'Ready-to-Wear',
    image: 'assets/lookbook/rtw-01.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–4 days',
    fabricNotes: 'Deep forest-green asymmetric wrap blouse with kimono sleeves and statement crystal clasp, paired with a fluid marigold floor-length flared skirt.',
    alt: 'Byens Designs Ifunanya emerald asymmetric wrap blouse and marigold flared maxi skirt'
  },
  {
    id: 'BD-RT02',
    title: 'Lola Cropped Trench & Culotte Set',
    category: 'Ready-to-Wear',
    serviceKey: 'Ready-to-Wear',
    image: 'assets/lookbook/rtw-02.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–4 days',
    fabricNotes: 'Crisp cotton-twill cropped storm-flap jacket paired with tailored box-pleat culottes.',
    alt: 'Byens Designs Lola Cropped Trench and Culotte Set'
  },
  {
    id: 'BD-RT03',
    title: 'Dara Linen Wrap Kaftan',
    category: 'Ready-to-Wear',
    serviceKey: 'Ready-to-Wear',
    image: 'assets/lookbook/rtw-03.webp',
    width: 900,
    height: 1200,
    dimensions: '900 × 1200 px (3:4)',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–4 days',
    fabricNotes: 'Heavyweight Belgian linen with contrasting topstitching, belted waist channel, and split kimono sleeves.',
    alt: 'Byens Designs Dara Linen Wrap Kaftan'
  }
];

export const SERVICES = [
  {
    code: '01',
    title: 'Bespoke Traditional & Occasion Wear',
    serviceKey: 'Traditional / Bespoke',
    description: 'Sculpted iro & buba, corseted aso-ebi silhouettes, boubous, and red-carpet occasion ensembles drafted from scratch.',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–3 weeks',
    featured: true
  },
  {
    code: '02',
    title: 'Corporate & Power Tailoring',
    serviceKey: 'Corporate',
    description: 'Canvassed blazers, sharp coatdresses, tailored trousers, and executive capsule wardrobes engineered for tropical comfort.',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '7–10 days',
    featured: false
  },
  {
    code: '03',
    title: 'Bridal & Group / Aso-Ebi Commissions',
    serviceKey: 'Bridal',
    description: 'Custom white wedding, civil ceremony, traditional engagement couture, and coordinated bridal train or family commissions.',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '4–8 weeks',
    featured: false
  },
  {
    code: '04',
    title: 'Ready-to-Wear Collection',
    serviceKey: 'Ready-to-Wear',
    description: 'Limited-run house staples in standard UK 6–20 sizing with complimentary hem length personalization prior to dispatch.',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '2–4 days',
    featured: false
  },
  {
    code: '05',
    title: 'Precision Alterations & Restyling',
    serviceKey: 'Alterations',
    description: 'Structural waist, bust, shoulder, and hem refinements or complete modern restyling of heirloom and luxury garments.',
    startingPrice: 'From ₦XX,XXX',
    turnaround: '3–5 days',
    featured: false
  }
];

export const TESTIMONIALS = [
  {
    tag: 'Bridal Couture',
    quote: 'My reception dress required zero adjustments on delivery day. The internal corsetry held effortlessly through eight hours of celebration.',
    author: 'Chidinma E.',
    meta: 'Traditional & Reception Bride • Lagos'
  },
  {
    tag: 'Corporate Tailoring',
    quote: 'Finding sharp blazers that fit a fuller bust without pulling at the lapels felt impossible until Byens Designs drafted my personal block.',
    author: 'Funke A.',
    meta: 'Managing Counsel • Abuja'
  },
  {
    tag: 'Diaspora Bespoke',
    quote: 'Using the remote measurement sheet from London was seamless. My aso-ebi arrived ahead of schedule and fit as if I stood in the studio.',
    author: 'Toluwanimi O.',
    meta: 'Remote Commission • United Kingdom'
  }
];

export const FAQS = [
  {
    question: 'What are your deposit and payment terms?',
    answer: 'A 70% non-refundable commission deposit secures your production slot and initiates fabric sourcing or pattern drafting. The remaining 30% balance is due upon final fitting approval or prior to courier dispatch for remote clients.'
  },
  {
    question: 'What is your standard turnaround time, and do you accept express orders?',
    answer: 'Ready-to-Wear pieces ship in 2–4 working days, Corporate tailoring in 7–10 days, Bespoke Traditional in 2–3 weeks, and Bridal commissions in 4–8 weeks. Limited express slots (3–5 days for non-bridal bespoke) are available on inquiry for a 30% rush surcharge.'
  },
  {
    question: 'Can I bring my own fabric, or do you source textiles for me?',
    answer: 'Both options are welcome. You may drop off or courier your own lace, aso-oke, silk, or suiting fabric, or instruct our atelier to source curated luxury textiles and trimmings on your behalf with swatch photos approved before cutting.'
  },
  {
    question: 'What is your alteration guarantee?',
    answer: 'Every bespoke and corporate commission includes complimentary minor fit refinements within 14 days of collection or delivery (assuming measurements have not changed). For remote clients, we verify fit via video consultation before dispatch.'
  },
  {
    question: 'Do you ship nationwide and internationally?',
    answer: 'Yes. We deliver nationwide across Nigeria via vetted express couriers and ship worldwide (UK, US, Canada, Europe, and across Africa) via insured DHL Express with tracking shared immediately upon dispatch.'
  }
];
