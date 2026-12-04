/* ==========================================================================
   BYENS DESIGNS — CENTRALIZED DATA MANIFEST
   Update SITE_CONFIG placeholders and flip useLiveLookbookImages to true
   once compressed .webp images are placed in assets/lookbook/.
   ========================================================================== */

export const SITE_CONFIG = {
  brandName: 'Byens Designs',
  whatsappNumber: '2348129557351',
  whatsappDisplay: '+234 812 955 7351',
  studioAddress: 'Dong, Jos South',
  cityLocation: 'Plateau State, Nigeria',
  email: 'hello@byensdesigns.com',
  instagramHandle: '@byensdesigns',
  instagramUrl: 'https://instagram.com/byensdesigns',

  /**
   * ASSET SWAP SWITCH:
   * All 10 Lookbook entries now reference live compressed .webp photography.
   */
  useLiveLookbookImages: true
};

export const LOOKBOOK_ITEMS = [
  {
    id: 'BD-TR01',
    title: 'Osisi Espresso Corseted Lace Gown',
    category: 'Traditional / Bespoke',
    serviceKey: 'Traditional / Bespoke',
    image: 'assets/lookbook/trad-01.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦68,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–3 weeks',
    fabricNotes: 'Deep espresso sequined cord lace with structured satin corset bodice, hand-beaded contour piping, and cold-shoulder straps.',
    alt: 'Byens Designs Osisi Espresso Corseted Lace Gown with gold gele'
  },
  {
    id: 'BD-BR01',
    title: 'Sienna Satin One-Shoulder Reception Gown',
    category: 'Bridal',
    serviceKey: 'Bridal',
    image: 'assets/lookbook/bridal-01.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦70,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '4–8 weeks',
    fabricNotes: 'Bronze-chocolate duchess satin reception and bridal party gown with asymmetrical shoulder bow tie, sculpted waistband, and ruched side drape.',
    alt: 'Byens Designs Sienna Satin One-Shoulder Reception Gown in bronze chocolate'
  },
  {
    id: 'BD-CP01',
    title: 'Emerald Lattice Conference Two-Piece',
    category: 'Corporate',
    serviceKey: 'Corporate',
    image: 'assets/lookbook/corp-01.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦55,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '7–10 days',
    fabricNotes: 'Forest-green geometric print tailored blouse and pencil midi skirt featuring hand-woven architectural lattice-cut sleeves and hemline.',
    alt: 'Byens Designs Emerald Lattice Conference Two-Piece tailored suit set'
  },
  {
    id: 'BD-TR02',
    title: 'Wuye Chocolate Sequined Lace Gown',
    category: 'Traditional / Bespoke',
    serviceKey: 'Traditional / Bespoke',
    image: 'assets/lookbook/trad-02.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦65,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–3 weeks',
    fabricNotes: 'Floor-length chocolate sequined lace ensemble with sweetheart satin corset, beaded bodice trim, and sheer flared bell sleeves.',
    alt: 'Byens Designs Wuye Chocolate Sequined Lace Gown with sheer bell sleeves'
  },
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
    startingPrice: '₦45,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–4 days',
    fabricNotes: 'Deep forest-green asymmetric wrap blouse with kimono sleeves and statement crystal clasp, paired with a fluid marigold floor-length flared skirt.',
    alt: 'Byens Designs Ifunanya emerald asymmetric wrap blouse and marigold flared maxi skirt'
  },
  {
    id: 'BD-TR03',
    title: 'Crimson Flame Adire Column Gown',
    category: 'Traditional / Bespoke',
    serviceKey: 'Traditional / Bespoke',
    image: 'assets/lookbook/trad-03.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦52,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–3 weeks',
    fabricNotes: 'Hand-dyed crimson, coral, and obsidian silk-cotton Adire column silhouette with structured puff sleeves, beaded cuff fringe, and sweetheart neckline.',
    alt: 'Byens Designs Crimson Flame Adire Column Gown with burgundy gele'
  },
  {
    id: 'BD-RT02',
    title: 'Blush Button-Front Tiered Maxi Dress',
    category: 'Ready-to-Wear',
    serviceKey: 'Ready-to-Wear',
    image: 'assets/lookbook/rtw-02.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦40,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–4 days',
    fabricNotes: 'Breathable blush cotton-poplin maxi dress featuring a sculpted sweetheart bodice, fabric-covered button placket, ruffled cap sleeves, and tiered skirt.',
    alt: 'Byens Designs Blush Button-Front Tiered Maxi Dress'
  },
  {
    id: 'BD-TR04',
    title: 'Amina Turquoise Ankara & Lace Ipele Set',
    category: 'Traditional / Bespoke',
    serviceKey: 'Traditional / Bespoke',
    image: 'assets/lookbook/trad-04.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦58,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–3 weeks',
    fabricNotes: 'Turquoise and gold medallion Ankara floor-length gown tailored with dramatic flared sleeves and paired with a pearl-beaded ivory lace shoulder ipele.',
    alt: 'Byens Designs Amina Turquoise Ankara gown with pearl-studded ivory lace ipele'
  },
  {
    id: 'BD-RT03',
    title: 'Savanna Botanical Contrast-Trim Kimono',
    category: 'Ready-to-Wear',
    serviceKey: 'Ready-to-Wear',
    image: 'assets/lookbook/rtw-03.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦35,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–4 days',
    fabricNotes: 'Earth-brown and monochrome botanical print fluid kimono jacket finished with solid cocoa lapels and wide contrast sleeve bands.',
    alt: 'Byens Designs Savanna Botanical Contrast-Trim Kimono jacket'
  },
  {
    id: 'BD-RT04',
    title: 'Koko Geometric Ruffle-Strap Corset Dress',
    category: 'Ready-to-Wear',
    serviceKey: 'Ready-to-Wear',
    image: 'assets/lookbook/rtw-04.webp',
    ready: true,
    width: 750,
    height: 1000,
    dimensions: '750 × 1000 px (3:4)',
    startingPrice: '₦42,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–4 days',
    fabricNotes: 'Espresso and ivory graphic geometric print bustier dress featuring panel-boned cups, gathered ruffle shoulder straps, and a matching choker band.',
    alt: 'Byens Designs Koko Geometric Ruffle-Strap Corset Dress'
  }
];

export const SERVICES = [
  {
    code: '01',
    title: 'Bespoke Traditional & Occasion Wear',
    serviceKey: 'Traditional / Bespoke',
    description: 'Sculpted iro & buba, corseted aso-ebi silhouettes, boubous, and red-carpet occasion ensembles drafted from scratch.',
    startingPrice: '₦52,000 – ₦68,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–3 weeks',
    featured: true
  },
  {
    code: '02',
    title: 'Corporate & Power Tailoring',
    serviceKey: 'Corporate',
    description: 'Canvassed blazers, sharp coatdresses, tailored trousers, and executive capsule wardrobes engineered for tropical comfort.',
    startingPrice: '₦45,000 – ₦60,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '7–10 days',
    featured: false
  },
  {
    code: '03',
    title: 'Bridal & Group / Aso-Ebi Commissions',
    serviceKey: 'Bridal',
    description: 'Custom reception gowns, civil ceremony suiting, traditional engagement couture, and coordinated bridal train or family commissions.',
    startingPrice: '₦58,000 – ₦70,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '4–8 weeks',
    featured: false
  },
  {
    code: '04',
    title: 'Ready-to-Wear Collection',
    serviceKey: 'Ready-to-Wear',
    description: 'Limited-run house staples in standard UK 6–20 sizing with complimentary hem length personalization prior to dispatch.',
    startingPrice: '₦35,000 – ₦45,000',
    negotiableRange: '15–30% negotiable',
    turnaround: '2–4 days',
    featured: false
  },
  {
    code: '05',
    title: 'Precision Alterations & Restyling',
    serviceKey: 'Alterations',
    description: 'Structural waist, bust, shoulder, and hem refinements or complete modern restyling of heirloom and luxury garments.',
    startingPrice: '₦35,000 – ₦48,000',
    negotiableRange: '15–30% negotiable',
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
    question: 'What are your pricing ranges, negotiability, and deposit terms?',
    answer: 'Commissions range from ₦35,000 to ₦70,000 depending on silhouette complexity and fabric selection, with a 15–30% negotiable range for BYO fabric, simpler finishing, or multi-piece group bookings. A 70% deposit secures your production slot, with the 30% balance due at final fitting approval or before dispatch.'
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
