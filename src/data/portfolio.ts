export type WorkCategory = 'brand' | 'social' | 'poster';

export interface ArtboardImage {
  src: string;
  width: number;
  height: number;
  code: string;
  label: string;
}

export interface CaseStudyItem {
  id: 'athena' | 'vectr' | 'coralis' | 'trackr' | 'terrakin' | 'nginep';
  kicker: string;
  title: string;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  cover: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  gallery: ArtboardImage[];
}

export interface SocialMediaAsset {
  type: 'image' | 'video';
  src: string;
  fileLabel: string;
  title: string;
  alt: string;
  meta: string;
  ratio: string;
  width: number;
  height: number;
}

export interface SocialBrandItem {
  id: 'moodcha' | 'maki-maki' | 'amber' | 'roast-and-rune';
  kicker: string;
  title: string;
  categoryLabel: string;
  summary: string;
  folder: string;
  phonePreview: SocialMediaAsset;
  posts: SocialMediaAsset[];
}

export interface PosterItem {
  id: string;
  src: string;
  title: string;
  alt: string;
  meta: string;
  category: 'promo' | 'cinematic';
  categoryLabel: string;
  width: number;
  height: number;
}

export interface SelectedProjectSlide {
  id: string;
  title: string;
  category: string;
  status: string;
  coverSrc: string;
  coverType: 'image' | 'video';
  width: number;
  height: number;
  alt: string;
  actionType: 'case-study' | 'social';
  targetId: string;
}

export interface WorkCatalogCard {
  id: string;
  sequence: string;
  title: string;
  category: WorkCategory;
  categoryLabel: string;
  statusLabel: string;
  summary: string;
  mediaType: 'image' | 'video';
  src: string;
  alt: string;
  width: number;
  height: number;
  actionType: 'case-study' | 'social' | 'poster';
  targetId: string;
  posterIndex?: number;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  contactServiceValue: string;
}

export const WHATSAPP_NUMBER = '6285111602001';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const OWNER_PROFILE = {
  brandName: 'Nookspace',
  domain: 'www.nookspace.my.id',
  ownerName: 'Mustofa Affani',
  roleHeadline: 'Graphic & Brand Designer.',
  subHeadline: 'Designing brand identities, social media systems, and campaign visuals with intention.',
  bio: 'Hi, I am Mustofa Affani, a multidisciplinary Graphic & Brand Identity Designer based in Indonesia. Over the past four years working within creative design agencies including Wuapic Visual and Nookspace Studio, I have partnered with startups, growing enterprises, and diverse brands to translate business goals into clear, memorable, and impactful visuals.',
  portrait: {
    src: '/assets/about/PP.webp',
    alt: 'Mustofa Affani portrait photograph',
    width: 1920,
    height: 2428
  },
  studioFeatured: {
    src: '/assets/about/PP.webp',
    alt: 'Mustofa Affani',
    width: 1920,
    height: 2428
  },
  experience: [
    { organization: 'Freelance', period: '2022–Present', role: 'Graphic Designer' },
    { organization: 'Wuapic Visual', period: '2023–2026', role: 'Graphic Designer' },
    { organization: 'Nookspace Studio', period: '2024–Present', role: 'Graphic Designer' }
  ],
  tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'Canva', 'CapCut'],
  channels: {
    email: 'nookspacestd@gmail.com',
    instagramHandle: '@mustofa_affani',
    instagramUrl: 'https://instagram.com/mustofa_affani',
    behanceLabel: 'behance.net/nookspacestudio',
    behanceUrl: 'https://www.behance.net/nookspacestudio'
  }
};

export const HERO_PILLARS = [
  { code: '#01', title: 'Brand & Visual Identity' },
  { code: '#02', title: 'Social Media Systems' },
  { code: '#03', title: 'Poster & Packaging Design' }
];

export const MARQUEE_ITEMS = [
  'Brand Identity',
  'Social Media Design',
  'Poster Design',
  'Packaging Design',
  'Visual Systems'
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Brand Identity',
    description: 'Logos, color systems, typography, visual guidelines, and brand mockups built for lasting recognition.',
    contactServiceValue: 'Brand Identity'
  },
  {
    number: '02',
    title: 'Social Media Design',
    description: 'Instagram 3x3 feed concepts, launch carousels, promo templates, and short-form motion previews.',
    contactServiceValue: 'Social Media Design'
  },
  {
    number: '03',
    title: 'Poster & Promotional Design',
    description: 'Cinematic tournament posters, event key visuals, and retail or F&B campaign layouts.',
    contactServiceValue: 'Poster & Promotional Design'
  },
  {
    number: '04',
    title: 'Packaging Design',
    description: 'Product boxes, dielines, retail labels, and tactile collateral tailored to physical shelf presence.',
    contactServiceValue: 'Combined Brand + Social Media Package'
  }
];

export const BRAND_CASE_STUDIES: Record<CaseStudyItem['id'], CaseStudyItem> = {
  athena: {
    id: 'athena',
    kicker: '01 / Perfume Brand',
    title: 'Athena',
    categoryLabel: 'Brand Identity',
    summary:
      'Crafting a timeless and regal visual identity for Athena Parfume. Drawing inspiration from Greek mythology, the design features a neoclassical profile of Athena crowned in her helmet, framed within a clean geometric crest to exude elegance, heritage, and sophistication. Paired with a strong, modern uppercase logotype to give the brand a luxurious shelf-presence.',
    deliverables: ['Logo & Monogram', 'Bottle & Box Packaging', 'Signage & Collateral'],
    cover: {
      src: '/assets/brand/athena/Coverwork.webp',
      alt: 'Athena perfume brand identity visual with gold bottle',
      width: 1920,
      height: 1344
    },
    gallery: [
      { src: '/assets/brand/athena/cover.webp', width: 1920, height: 1080, code: 'MAIN COVER', label: 'Athena Perfume Brand Overview' },
      { src: '/assets/brand/athena/Artboard%201.webp', width: 1920, height: 1344, code: 'ARTBOARD 01', label: 'Athena Brand Story & Lockup' },
      { src: '/assets/brand/athena/Artboard%202.webp', width: 1920, height: 1344, code: 'ARTBOARD 02', label: 'Athena Gold Crest Emblem & Wordmark' },
      { src: '/assets/brand/athena/Artboard%203.webp', width: 1920, height: 1344, code: 'ARTBOARD 03', label: 'Athena Gold Perfume Bottle Showcase' },
      { src: '/assets/brand/athena/Artboard%205.webp', width: 1920, height: 1344, code: 'ARTBOARD 05', label: 'Classical Athena Helmeted Statue Artwork' },
      { src: '/assets/brand/athena/Artboard%206.webp', width: 1920, height: 531, code: 'ARTBOARD 06', label: 'Athena Classical Triptych Banner' },
      { src: '/assets/brand/athena/Artboard%207.webp', width: 1920, height: 790, code: 'ARTBOARD 07', label: 'Athena Fragrance Notes & Botanical Ingredients' },
      { src: '/assets/brand/athena/Artboard%208.webp', width: 1920, height: 224, code: 'ARTBOARD 08', label: 'Athena Repeating Crest Pattern Strip' },
      { src: '/assets/brand/athena/Artboard%209.webp', width: 1920, height: 1271, code: 'ARTBOARD 09', label: 'Athena Box Packaging Dieline on Brocade' },
      { src: '/assets/brand/athena/Artboard%2010.webp', width: 1920, height: 1113, code: 'ARTBOARD 10', label: 'Athena Perfume Box 3D Packaging Mockup' },
      { src: '/assets/brand/athena/Artboard%2011.webp', width: 1920, height: 1113, code: 'ARTBOARD 11', label: 'Athena Bottle on Marble & Crest Swatch' },
      { src: '/assets/brand/athena/Artboard%2012.webp', width: 1920, height: 1104, code: 'ARTBOARD 12', label: 'Athena Exterior Lightbox & Storefront Signage' },
      { src: '/assets/brand/athena/Artboard%2013.webp', width: 1920, height: 1104, code: 'ARTBOARD 13', label: 'Athena Gold Engraved Wristband & Brand Lockup' },
      { src: '/assets/brand/athena/Artboard%2014.webp', width: 1920, height: 607, code: 'ARTBOARD 14', label: 'Athena Wide Brand Banner' },
      { src: '/assets/brand/athena/Artboard%2015.webp', width: 1920, height: 224, code: 'ARTBOARD 15', label: 'Athena Closing Tagline Banner' }
    ]
  },
  vectr: {
    id: 'vectr',
    kicker: '02 / Tech & Wearable',
    title: 'VECTR',
    categoryLabel: 'Brand Identity',
    summary:
      'VECTR is a local hardware startup designing next-generation digital watches. Unlike conventional smartwatches cluttered with notification distractions or classic 1980s retro-style digital watches, VECTR combines modern architectural aesthetics with Memory-in-Pixel (MIP) display technology offering up to 30 days of battery life. Crafted with lightweight titanium and sapphire crystal, the timepiece is engineered for both everyday wear and outdoor activities.',
    deliverables: ['Logotype & Symbol', 'Smartwatch UI Mockup', 'Stationery & Guidelines'],
    cover: {
      src: '/assets/brand/vectr/COVERWORK.webp',
      alt: 'VECTR smartwatch brand visual identity and mockup',
      width: 1920,
      height: 1280
    },
    gallery: [
      { src: '/assets/brand/vectr/Artboard%201.webp', width: 1920, height: 1080, code: 'ARTBOARD 01', label: 'VECTR Brand Identity Opening Title Spread' },
      { src: '/assets/brand/vectr/Artboard%202.webp', width: 1920, height: 1080, code: 'ARTBOARD 02', label: 'Primary VECTR Logo Lockup on Dark Green' },
      { src: '/assets/brand/vectr/Artboard%203.webp', width: 1920, height: 1080, code: 'ARTBOARD 03', label: 'Brand Positioning, Philosophy & Logomark Architecture' },
      { src: '/assets/brand/vectr/Artboard%204.webp', width: 1920, height: 1080, code: 'ARTBOARD 04', label: 'Smartwatch Hardware Close-Up & Brand Statement' },
      { src: '/assets/brand/vectr/Artboard%205.webp', width: 1920, height: 1080, code: 'ARTBOARD 05', label: 'VECTR Logo Construction Grid' },
      { src: '/assets/brand/vectr/Artboard%206.webp', width: 1920, height: 1080, code: 'ARTBOARD 06', label: 'VECTR Color Palette System' },
      { src: '/assets/brand/vectr/Artboard%207.webp', width: 1920, height: 1080, code: 'ARTBOARD 07', label: 'VECTR Logo on Brand Gradient' },
      { src: '/assets/brand/vectr/Artboard%208.webp', width: 1920, height: 1080, code: 'ARTBOARD 08', label: 'VECTR Business Card Stationery Mockup' },
      { src: '/assets/brand/vectr/Artboard%209.webp', width: 1920, height: 1080, code: 'ARTBOARD 09', label: 'Smartwatch Wrist Display & Social Profile Card' },
      { src: '/assets/brand/vectr/Artboard%2010.webp', width: 1920, height: 1080, code: 'ARTBOARD 10', label: 'MIP Watch Face & Standalone 12-Ray Mark' },
      { src: '/assets/brand/vectr/Artboard%2011.webp', width: 1920, height: 1080, code: 'ARTBOARD 11', label: 'VECTR T-Shirt Apparel Merch Mockup' },
      { src: '/assets/brand/vectr/Artboard%2012.webp', width: 1920, height: 1080, code: 'ARTBOARD 12', label: 'Closing VECTR 12-Ray Emblem Spread' }
    ]
  },
  coralis: {
    id: 'coralis',
    kicker: '03 / Streetwear Clothing',
    title: 'Coralis',
    categoryLabel: 'Brand Identity',
    summary:
      'CORALIS is a contemporary clothing and streetwear brand built on bold self-expression and fluid movement. Blending organic, coral-inspired graphics with sharp, structured apparel design and a fearless crimson-magenta palette, CORALIS creates statement pieces crafted for confident individuals who refuse to blend into the crowd.',
    deliverables: ['Streetwear Mark', 'Apparel Graphics', 'Neon Signage & Keychain'],
    cover: {
      src: '/assets/brand/coralis/COVERMARK.webp',
      alt: 'Coralis streetwear neon signage and apparel showcase',
      width: 1920,
      height: 1344
    },
    gallery: [
      { src: '/assets/brand/coralis/Artboard%201.webp', width: 1920, height: 1344, code: 'ARTBOARD 01', label: 'Oversized Cream T-Shirt Back-Print & White Lockup' },
      { src: '/assets/brand/coralis/Artboard%202.webp', width: 1920, height: 1344, code: 'ARTBOARD 02', label: 'CORALIS Logo Color Variations on Crimson, Charcoal & White' },
      { src: '/assets/brand/coralis/Artboard%203.webp', width: 1920, height: 1344, code: 'ARTBOARD 03', label: 'CORALIS Logo Grid & Clear-Space Guidelines' },
      { src: '/assets/brand/coralis/Artboard%204.webp', width: 1920, height: 1344, code: 'ARTBOARD 04', label: 'Brand Mark Anatomy, Stacked Wordmark & Checker Motif' },
      { src: '/assets/brand/coralis/Artboard%205.webp', width: 1920, height: 360, code: 'ARTBOARD 05', label: 'Organic Coral Graphic Divider Strip' },
      { src: '/assets/brand/coralis/Artboard%206.webp', width: 1920, height: 1344, code: 'ARTBOARD 06', label: 'Six-Panel Brand Applications Grid' },
      { src: '/assets/brand/coralis/Artboard%207.webp', width: 1920, height: 672, code: 'ARTBOARD 07', label: 'Color-Blocked Crimson and White Hoodie Banner' },
      { src: '/assets/brand/coralis/Artboard%208.webp', width: 1920, height: 1344, code: 'ARTBOARD 08', label: 'White T-Shirt & Colorblock Cap Mockup' },
      { src: '/assets/brand/coralis/Artboard%209.webp', width: 1920, height: 1344, code: 'ARTBOARD 09', label: 'Drawstring Bag, Branded Socks & Coral Emblem Split' },
      { src: '/assets/brand/coralis/Artboard%2010.webp', width: 1920, height: 1344, code: 'ARTBOARD 10', label: 'Patterned Wrapping Paper & Logo Sticker Mockup' },
      { src: '/assets/brand/coralis/Artboard%2011.webp', width: 1920, height: 1344, code: 'ARTBOARD 11', label: 'Illuminated Exterior Storefront Lightbox Signage' },
      { src: '/assets/brand/coralis/Artboard%2012.webp', width: 1920, height: 1344, code: 'ARTBOARD 12', label: 'Patterned Leather Keychain Strap Mockups' },
      { src: '/assets/brand/coralis/Artboard%2013.webp', width: 1920, height: 1344, code: 'ARTBOARD 13', label: 'Branded Smartwatch Face & Crimson Casing Mockup' },
      { src: '/assets/brand/coralis/Artboard%2014.webp', width: 1920, height: 1344, code: 'ARTBOARD 14', label: 'Shipping Box & Coral-Patterned Packaging Tape Mockup' },
      { src: '/assets/brand/coralis/Artboard%2015.webp', width: 1920, height: 1344, code: 'ARTBOARD 15', label: 'Closing Triple CORALIS Lockup Spread' }
    ]
  },
  trackr: {
    id: 'trackr',
    kicker: '04 / Running & Fitness',
    title: 'Trackr',
    categoryLabel: 'Brand Identity',
    summary:
      'Trackr® - Built for momentum. Designed around the core ethos "Track every stride, own every mile," this visual identity captures speed, endurance, and athletic precision. The custom slanted logotype features a sharp, aerodynamic leading edge on the "t" to symbolize continuous forward motion crafted for high legibility across running apparel, wearable tech, and digital platforms.',
    deliverables: ['Sport Logo Mark', 'App Icon & UI Preview', 'Tumbler & Campaign'],
    cover: {
      src: '/assets/brand/trackr/cover.webp',
      alt: 'Trackr running brand campaign visual and merchandise',
      width: 1400,
      height: 1338
    },
    gallery: [
      { src: '/assets/brand/trackr/Artboard%201.webp', width: 1400, height: 1338, code: 'ARTBOARD 01', label: 'Trackr Runner Hero & Brand Introduction' },
      { src: '/assets/brand/trackr/Artboard%202.webp', width: 1400, height: 1000, code: 'ARTBOARD 02', label: 'Trackr Wordmark Construction Grid' },
      { src: '/assets/brand/trackr/Artboard%203.webp', width: 1400, height: 705, code: 'ARTBOARD 03', label: 'Trackr Color Palette System' },
      { src: '/assets/brand/trackr/Artboard%204.webp', width: 1400, height: 702, code: 'ARTBOARD 04', label: 'Trackr Typography System Specimen' },
      { src: '/assets/brand/trackr/Artboard%205.webp', width: 1400, height: 1001, code: 'ARTBOARD 05', label: 'Monogram Icon Grid & App Icon Color Variants' },
      { src: '/assets/brand/trackr/Artboard%206.webp', width: 1400, height: 641, code: 'ARTBOARD 06', label: 'Primary Trackr Wordmark Banner on Olive Brown' },
      { src: '/assets/brand/trackr/Artboard%207.webp', width: 1400, height: 760, code: 'ARTBOARD 07', label: 'iOS App Icon & Smartphone Home Screen Mockup' },
      { src: '/assets/brand/trackr/Artboard%208.webp', width: 1400, height: 760, code: 'ARTBOARD 08', label: 'Runner Campaign & Elevation Route Graphic' },
      { src: '/assets/brand/trackr/Artboard%209.webp', width: 1400, height: 760, code: 'ARTBOARD 09', label: 'Brand Values & Hurdler Editorial Spread' },
      { src: '/assets/brand/trackr/Artboard%2010.webp', width: 1400, height: 760, code: 'ARTBOARD 10', label: 'Trackr Pace & Stride Campaign Split' },
      { src: '/assets/brand/trackr/Artboard%2011.webp', width: 1400, height: 760, code: 'ARTBOARD 11', label: 'GPS Run Telemetry Summary Card UI' },
      { src: '/assets/brand/trackr/Artboard%2012.webp', width: 1400, height: 760, code: 'ARTBOARD 12', label: 'Cream T-Shirt & Canvas Tote Bag Merch Mockup' },
      { src: '/assets/brand/trackr/Artboard%2013.webp', width: 1400, height: 760, code: 'ARTBOARD 13', label: 'Matte Olive Insulated Tumbler Bottle Mockup' },
      { src: '/assets/brand/trackr/Artboard%2014.webp', width: 1400, height: 760, code: 'ARTBOARD 14', label: 'Embroidered Bucket Hats & Closing Trackr Wordmark Spread' }
    ]
  },
  terrakin: {
    id: 'terrakin',
    kicker: '05 / Specialty Coffee & Hospitality',
    title: 'Terrakin',
    categoryLabel: 'Brand Identity',
    summary:
      'Terra Kin is a specialty coffee sanctuary built at the intersection of regenerative stewardship and intentional hospitality. Deriving its identity from Terra (earth) and Kin (family), the brand represents a generational pact to honor the soil while nurturing the communities gathered around it. From direct-trade beans to eco-conscious brewing methods, Terra Kin transforms the daily coffee ritual into an active expression of care for the planet and the people who share it.',
    deliverables: ['Logo & Wordmark', 'Visual Guidelines', 'Signage & Collateral'],
    cover: {
      src: '/assets/brand/terrakin/cover.webp',
      alt: 'Terrakin specialty coffee brand identity lightbox signage',
      width: 1920,
      height: 1440
    },
    gallery: [
      { src: '/assets/brand/terrakin/Artboard%201.webp', width: 1920, height: 1344, code: 'ARTBOARD 01', label: 'Terrakin Hero Identity & Botanical Backdrop' },
      { src: '/assets/brand/terrakin/Artboard%202.webp', width: 1920, height: 783, code: 'ARTBOARD 02', label: 'Terrakin Brand Description & Brand Purpose' },
      { src: '/assets/brand/terrakin/Artboard%203.webp', width: 1920, height: 1329, code: 'ARTBOARD 03', label: 'Terrakin Brand Visual Spread 03' },
      { src: '/assets/brand/terrakin/Artboard%204.webp', width: 1920, height: 1329, code: 'ARTBOARD 04', label: 'Terrakin Brand Visual Spread 04' },
      { src: '/assets/brand/terrakin/Artboard%205.webp', width: 1920, height: 729, code: 'ARTBOARD 05', label: 'Terrakin Brand Visual Banner 05' },
      { src: '/assets/brand/terrakin/Artboard%206.webp', width: 1920, height: 1347, code: 'ARTBOARD 06', label: 'Terrakin Brand Application Spread 06' },
      { src: '/assets/brand/terrakin/Artboard%207.webp', width: 1920, height: 1347, code: 'ARTBOARD 07', label: 'Terrakin Brand Application Spread 07' },
      { src: '/assets/brand/terrakin/Artboard%208.webp', width: 1920, height: 1347, code: 'ARTBOARD 08', label: 'Terrakin Brand Application Spread 08' },
      { src: '/assets/brand/terrakin/Artboard%209.webp', width: 1920, height: 1347, code: 'ARTBOARD 09', label: 'Terrakin Brand Application Spread 09' },
      { src: '/assets/brand/terrakin/Artboard%2010.webp', width: 1920, height: 1347, code: 'ARTBOARD 10', label: 'Terrakin Brand Application Spread 10' },
      { src: '/assets/brand/terrakin/Artboard%2011.webp', width: 1920, height: 1347, code: 'ARTBOARD 11', label: 'Terrakin Closing Brand Spread 11' }
    ]
  },
  nginep: {
    id: 'nginep',
    kicker: '06 / Glamping & Cafe',
    title: 'Nginep',
    categoryLabel: 'Brand Identity',
    summary:
      'NGINEP is an integrated hospitality destination that combines the luxury of outdoor living with the warmth of an artisan culinary space. Built around the philosophy of "Escape, Unwind, and Connect," NGINEP offers a serene retreat from urban life for travelers, families, and communities seeking raw natural beauty paired with modern comforts.',
    deliverables: ['Logo & Emblem', 'Visual Guidelines', 'Hospitality Collateral'],
    cover: {
      src: '/assets/brand/nginep/cover.webp',
      alt: 'Nginep glamping and cafe brand identity emblem',
      width: 1920,
      height: 1249
    },
    gallery: [
      { src: '/assets/brand/nginep/1.webp', width: 1920, height: 1344, code: 'SLIDE 01', label: 'Nginep Glamping & Cafe Hero Emblem' },
      { src: '/assets/brand/nginep/2.webp', width: 1920, height: 773, code: 'SLIDE 02', label: 'Nginep About Us & Philosophy' },
      { src: '/assets/brand/nginep/3.webp', width: 1920, height: 1103, code: 'SLIDE 03', label: 'Nginep Brand Presentation 03' },
      { src: '/assets/brand/nginep/4.webp', width: 1920, height: 1103, code: 'SLIDE 04', label: 'Nginep Brand Presentation 04' },
      { src: '/assets/brand/nginep/5.webp', width: 1920, height: 1344, code: 'SLIDE 05', label: 'Nginep Brand Presentation 05' },
      { src: '/assets/brand/nginep/6.webp', width: 1920, height: 1344, code: 'SLIDE 06', label: 'Nginep Brand Presentation 06' },
      { src: '/assets/brand/nginep/7.webp', width: 1920, height: 1103, code: 'SLIDE 07', label: 'Nginep Brand Presentation 07' },
      { src: '/assets/brand/nginep/8.webp', width: 1920, height: 296, code: 'SLIDE 08', label: 'Nginep Wide Identity Strip 08' },
      { src: '/assets/brand/nginep/9.webp', width: 1920, height: 983, code: 'SLIDE 09', label: 'Nginep Brand Presentation 09' },
      { src: '/assets/brand/nginep/10.webp', width: 1920, height: 1348, code: 'SLIDE 10', label: 'Nginep Brand Presentation 10' },
      { src: '/assets/brand/nginep/11.webp', width: 1920, height: 1348, code: 'SLIDE 11', label: 'Nginep Brand Presentation 11' },
      { src: '/assets/brand/nginep/12.webp', width: 1920, height: 1249, code: 'SLIDE 12', label: 'Nginep Closing Brand Presentation 12' }
    ]
  }
};

export const SOCIAL_BRANDS: Record<SocialBrandItem['id'], SocialBrandItem> = {
  moodcha: {
    id: 'moodcha',
    kicker: '01 / Matcha & F&B',
    title: 'Moodcha',
    categoryLabel: 'Social Media',
    summary: '',
    folder: '/assets/social/moodcha',
    phonePreview: {
      type: 'video',
      src: '/assets/social/moodcha/cover.mp4',
      fileLabel: 'cover.mp4',
      title: 'Moodcha - Phone Screen Preview',
      alt: 'Phone screen motion preview of Moodcha Instagram feed',
      meta: '/assets/social/moodcha/cover.mp4 (1440 x 1920 px, 3:4 MP4)',
      ratio: '3/4',
      width: 1440,
      height: 1920
    },
    posts: [
      { type: 'image', src: '/assets/social/moodcha/Artboard%201.webp', fileLabel: 'Artboard 1.webp', title: 'Moodcha - Feed Post 01 (Artboard 1)', alt: 'Moodcha Instagram post 1 (Artboard 1)', meta: '/assets/social/moodcha/Artboard 1.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'video', src: '/assets/social/moodcha/Artboard%202.mp4', fileLabel: 'Artboard 2.mp4', title: 'Moodcha - Feed Post 02 (Artboard 2)', alt: 'Moodcha Instagram motion post 2 (Artboard 2)', meta: '/assets/social/moodcha/Artboard 2.mp4 (1440 x 1920 px, 3:4 MP4)', ratio: '3/4', width: 1440, height: 1920 },
      { type: 'image', src: '/assets/social/moodcha/Artboard%203.webp', fileLabel: 'Artboard 3.webp', title: 'Moodcha - Feed Post 03 (Artboard 3)', alt: 'Moodcha Instagram post 3 (Artboard 3)', meta: '/assets/social/moodcha/Artboard 3.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/moodcha/Artboard%204.webp', fileLabel: 'Artboard 4.webp', title: 'Moodcha - Feed Post 04 (Artboard 4)', alt: 'Moodcha Instagram post 4 (Artboard 4)', meta: '/assets/social/moodcha/Artboard 4.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/moodcha/Artboard%205.webp', fileLabel: 'Artboard 5.webp', title: 'Moodcha - Feed Post 05 (Artboard 5)', alt: 'Moodcha Instagram post 5 (Artboard 5)', meta: '/assets/social/moodcha/Artboard 5.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/moodcha/Artboard%206.webp', fileLabel: 'Artboard 6.webp', title: 'Moodcha - Feed Post 06 (Artboard 6)', alt: 'Moodcha Instagram post 6 (Artboard 6)', meta: '/assets/social/moodcha/Artboard 6.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/moodcha/Artboard%207.webp', fileLabel: 'Artboard 7.webp', title: 'Moodcha - Feed Post 07 (Artboard 7)', alt: 'Moodcha Instagram post 7 (Artboard 7)', meta: '/assets/social/moodcha/Artboard 7.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'video', src: '/assets/social/moodcha/Artboard%208.mp4', fileLabel: 'Artboard 8.mp4', title: 'Moodcha - Feed Post 08 (Artboard 8)', alt: 'Moodcha Instagram motion post 8 (Artboard 8)', meta: '/assets/social/moodcha/Artboard 8.mp4 (1440 x 1920 px, 3:4 MP4)', ratio: '3/4', width: 1440, height: 1920 },
      { type: 'image', src: '/assets/social/moodcha/Artboard%209.webp', fileLabel: 'Artboard 9.webp', title: 'Moodcha - Feed Post 09 (Artboard 9)', alt: 'Moodcha Instagram post 9 (Artboard 9)', meta: '/assets/social/moodcha/Artboard 9.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 }
    ]
  },
  'maki-maki': {
    id: 'maki-maki',
    kicker: '02 / Japanese Food',
    title: 'Maki-Maki',
    categoryLabel: 'Social Media',
    summary: '',
    folder: '/assets/social/maki-maki',
    phonePreview: {
      type: 'video',
      src: '/assets/social/maki-maki/COVER.mp4',
      fileLabel: 'COVER.mp4',
      title: 'Maki-Maki - Phone Screen Preview',
      alt: 'Phone screen motion preview of Maki-Maki Instagram feed',
      meta: '/assets/social/maki-maki/COVER.mp4 (1440 x 1920 px, 3:4 MP4)',
      ratio: '3/4',
      width: 1440,
      height: 1920
    },
    posts: [
      { type: 'image', src: '/assets/social/maki-maki/Artboard%201.webp', fileLabel: 'Artboard 1.webp', title: 'Maki-Maki - Feed Post 01 (Artboard 1)', alt: 'Maki-Maki Instagram post 1 (Artboard 1)', meta: '/assets/social/maki-maki/Artboard 1.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'video', src: '/assets/social/maki-maki/Artboard%202.mp4', fileLabel: 'Artboard 2.mp4', title: 'Maki-Maki - Feed Post 02 (Artboard 2)', alt: 'Maki-Maki Instagram motion post 2 (Artboard 2)', meta: '/assets/social/maki-maki/Artboard 2.mp4 (1440 x 1920 px, 3:4 MP4)', ratio: '3/4', width: 1440, height: 1920 },
      { type: 'image', src: '/assets/social/maki-maki/Artboard%203.webp', fileLabel: 'Artboard 3.webp', title: 'Maki-Maki - Feed Post 03 (Artboard 3)', alt: 'Maki-Maki Instagram post 3 (Artboard 3)', meta: '/assets/social/maki-maki/Artboard 3.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/maki-maki/Artboard%204.webp', fileLabel: 'Artboard 4.webp', title: 'Maki-Maki - Feed Post 04 (Artboard 4)', alt: 'Maki-Maki Instagram post 4 (Artboard 4)', meta: '/assets/social/maki-maki/Artboard 4.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/maki-maki/Artboard%205.webp', fileLabel: 'Artboard 5.webp', title: 'Maki-Maki - Feed Post 05 (Artboard 5)', alt: 'Maki-Maki Instagram post 5 (Artboard 5)', meta: '/assets/social/maki-maki/Artboard 5.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/maki-maki/Artboard%206.webp', fileLabel: 'Artboard 6.webp', title: 'Maki-Maki - Feed Post 06 (Artboard 6)', alt: 'Maki-Maki Instagram post 6 (Artboard 6)', meta: '/assets/social/maki-maki/Artboard 6.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/maki-maki/Artboard%207.webp', fileLabel: 'Artboard 7.webp', title: 'Maki-Maki - Feed Post 07 (Artboard 7)', alt: 'Maki-Maki Instagram post 7 (Artboard 7)', meta: '/assets/social/maki-maki/Artboard 7.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'video', src: '/assets/social/maki-maki/Artboard%208.mp4', fileLabel: 'Artboard 8.mp4', title: 'Maki-Maki - Feed Post 08 (Artboard 8)', alt: 'Maki-Maki Instagram motion post 8 (Artboard 8)', meta: '/assets/social/maki-maki/Artboard 8.mp4 (1440 x 1920 px, 3:4 MP4)', ratio: '3/4', width: 1440, height: 1920 },
      { type: 'image', src: '/assets/social/maki-maki/Artboard%209.webp', fileLabel: 'Artboard 9.webp', title: 'Maki-Maki - Feed Post 09 (Artboard 9)', alt: 'Maki-Maki Instagram post 9 (Artboard 9)', meta: '/assets/social/maki-maki/Artboard 9.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 }
    ]
  },
  amber: {
    id: 'amber',
    kicker: '03 / Fragrance',
    title: 'Amber',
    categoryLabel: 'Social Media',
    summary: '',
    folder: '/assets/social/amber',
    phonePreview: {
      type: 'video',
      src: '/assets/social/amber/Cover.mp4',
      fileLabel: 'Cover.mp4',
      title: 'Amber - Phone Screen Preview',
      alt: 'Phone screen motion preview of Amber Instagram feed',
      meta: '/assets/social/amber/Cover.mp4 (1440 x 1920 px, 3:4 MP4)',
      ratio: '3/4',
      width: 1440,
      height: 1920
    },
    posts: [
      { type: 'image', src: '/assets/social/amber/FEED%201.webp', fileLabel: 'FEED 1.webp', title: 'Amber - Feed Post 01 (FEED 1)', alt: 'Amber Instagram post 1 (FEED 1)', meta: '/assets/social/amber/FEED 1.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'video', src: '/assets/social/amber/FEED%202.mp4', fileLabel: 'FEED 2.mp4', title: 'Amber - Feed Post 02 (FEED 2)', alt: 'Amber Instagram motion post 2 (FEED 2)', meta: '/assets/social/amber/FEED 2.mp4 (1440 x 1920 px, 3:4 MP4)', ratio: '3/4', width: 1440, height: 1920 },
      { type: 'image', src: '/assets/social/amber/FEED%203.webp', fileLabel: 'FEED 3.webp', title: 'Amber - Feed Post 03 (FEED 3)', alt: 'Amber Instagram post 3 (FEED 3)', meta: '/assets/social/amber/FEED 3.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/amber/FEED%204.webp', fileLabel: 'FEED 4.webp', title: 'Amber - Feed Post 04 (FEED 4)', alt: 'Amber Instagram post 4 (FEED 4)', meta: '/assets/social/amber/FEED 4.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/amber/FEED%205.webp', fileLabel: 'FEED 5.webp', title: 'Amber - Feed Post 05 (FEED 5)', alt: 'Amber Instagram post 5 (FEED 5)', meta: '/assets/social/amber/FEED 5.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/amber/FEED%206.webp', fileLabel: 'FEED 6.webp', title: 'Amber - Feed Post 06 (FEED 6)', alt: 'Amber Instagram post 6 (FEED 6)', meta: '/assets/social/amber/FEED 6.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/amber/FEED%207.webp', fileLabel: 'FEED 7.webp', title: 'Amber - Feed Post 07 (FEED 7)', alt: 'Amber Instagram post 7 (FEED 7)', meta: '/assets/social/amber/FEED 7.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'video', src: '/assets/social/amber/feed%208.mp4', fileLabel: 'feed 8.mp4', title: 'Amber - Feed Post 08 (feed 8)', alt: 'Amber Instagram motion post 8 (feed 8)', meta: '/assets/social/amber/feed 8.mp4 (1440 x 1920 px, 3:4 MP4)', ratio: '3/4', width: 1440, height: 1920 },
      { type: 'image', src: '/assets/social/amber/FEED%209.webp', fileLabel: 'FEED 9.webp', title: 'Amber - Feed Post 09 (FEED 9)', alt: 'Amber Instagram post 9 (FEED 9)', meta: '/assets/social/amber/FEED 9.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 }
    ]
  },
  'roast-and-rune': {
    id: 'roast-and-rune',
    kicker: '04 / Coffee Brand & Cafe',
    title: 'Roast & Rune',
    categoryLabel: 'Social Media',
    summary: '',
    folder: '/assets/social/roast-and-rune',
    phonePreview: {
      type: 'image',
      src: '/assets/social/roast-and-rune/COVER.webp',
      fileLabel: 'COVER.webp',
      title: 'Roast & Rune - Phone Screen Preview',
      alt: 'Phone screen preview of Roast & Rune Instagram feed',
      meta: '/assets/social/roast-and-rune/COVER.webp (1080 x 1440 ratio / 3:4)',
      ratio: '3/4',
      width: 1920,
      height: 2560
    },
    posts: [
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%201.webp', fileLabel: 'FEED 1.webp', title: 'Roast & Rune - Feed Post 01 (FEED 1)', alt: 'Roast & Rune Instagram post 1 (FEED 1)', meta: '/assets/social/roast-and-rune/FEED 1.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%202.webp', fileLabel: 'FEED 2.webp', title: 'Roast & Rune - Feed Post 02 (FEED 2)', alt: 'Roast & Rune Instagram post 2 (FEED 2)', meta: '/assets/social/roast-and-rune/FEED 2.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%203.webp', fileLabel: 'FEED 3.webp', title: 'Roast & Rune - Feed Post 03 (FEED 3)', alt: 'Roast & Rune Instagram post 3 (FEED 3)', meta: '/assets/social/roast-and-rune/FEED 3.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%204.webp', fileLabel: 'FEED 4.webp', title: 'Roast & Rune - Feed Post 04 (FEED 4)', alt: 'Roast & Rune Instagram post 4 (FEED 4)', meta: '/assets/social/roast-and-rune/FEED 4.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%205.webp', fileLabel: 'FEED 5.webp', title: 'Roast & Rune - Feed Post 05 (FEED 5)', alt: 'Roast & Rune Instagram post 5 (FEED 5)', meta: '/assets/social/roast-and-rune/FEED 5.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%206.webp', fileLabel: 'FEED 6.webp', title: 'Roast & Rune - Feed Post 06 (FEED 6)', alt: 'Roast & Rune Instagram post 6 (FEED 6)', meta: '/assets/social/roast-and-rune/FEED 6.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%207.webp', fileLabel: 'FEED 7.webp', title: 'Roast & Rune - Feed Post 07 (FEED 7)', alt: 'Roast & Rune Instagram post 7 (FEED 7)', meta: '/assets/social/roast-and-rune/FEED 7.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%208.webp', fileLabel: 'FEED 8.webp', title: 'Roast & Rune - Feed Post 08 (FEED 8)', alt: 'Roast & Rune Instagram post 8 (FEED 8)', meta: '/assets/social/roast-and-rune/FEED 8.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 },
      { type: 'image', src: '/assets/social/roast-and-rune/FEED%209.webp', fileLabel: 'FEED 9.webp', title: 'Roast & Rune - Feed Post 09 (FEED 9)', alt: 'Roast & Rune Instagram post 9 (FEED 9)', meta: '/assets/social/roast-and-rune/FEED 9.webp (1080 x 1440 ratio / 3:4)', ratio: '3/4', width: 1920, height: 2560 }
    ]
  }
};

export const POSTERS: PosterItem[] = [
  { id: 'poster-1', src: '/assets/posters/Asset%201.webp', title: 'Roast & Rune - Payday Sale', alt: 'Roast & Rune Payday Sale promotional poster', meta: '/assets/posters/Asset 1.webp (1920 x 2559 px)', category: 'promo', categoryLabel: 'Promo & F&B', width: 1920, height: 2559 },
  { id: 'poster-2', src: '/assets/posters/Asset%202.webp', title: 'Roast & Rune - Signature Americano', alt: 'Roast & Rune Signature Americano promotional poster', meta: '/assets/posters/Asset 2.webp (1920 x 2559 px)', category: 'promo', categoryLabel: 'Promo & F&B', width: 1920, height: 2559 },
  { id: 'poster-3', src: '/assets/posters/Asset%203.webp', title: 'Puncak Gaming - Tickets or Treat', alt: 'Puncak Gaming Tickets or Treat Halloween event poster', meta: '/assets/posters/Asset 3.webp (1463 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1463, height: 1802 },
  { id: 'poster-4', src: '/assets/posters/Asset%204.webp', title: 'Puncak Gaming - Haunted Rooftop', alt: 'Puncak Gaming Haunted Rooftop Halloween event poster', meta: '/assets/posters/Asset 4.webp (1463 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1463, height: 1802 },
  { id: 'poster-5', src: '/assets/posters/Asset%205.webp', title: 'Puncak Gaming - What Will You Do?', alt: 'Puncak Gaming What Will You Do Halloween event poster', meta: '/assets/posters/Asset 5.webp (1462 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1462, height: 1802 },
  { id: 'poster-6', src: '/assets/posters/Asset%206.webp', title: 'Puncak Gaming - Haunted Nights', alt: 'Puncak Gaming Haunted Nights Halloween event poster', meta: '/assets/posters/Asset 6.webp (1463 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1463, height: 1802 },
  { id: 'poster-7', src: '/assets/posters/Asset%207.webp', title: 'Puncak Gaming - Movie Time', alt: 'Puncak Gaming Movie Time VIP room event poster', meta: '/assets/posters/Asset 7.webp (1463 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1463, height: 1802 },
  { id: 'poster-8', src: '/assets/posters/Asset%208.webp', title: 'Puncak Gaming - Youth Pass Promo', alt: 'Puncak Gaming Youth Pass student promo poster', meta: '/assets/posters/Asset 8.webp (1275 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1275, height: 1802 },
  { id: 'poster-9', src: '/assets/posters/Asset%209.webp', title: 'Puncak Gaming - List Games PS4', alt: 'Puncak Gaming PS4 Regular and Summit game list poster', meta: '/assets/posters/Asset 9.webp (1274 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1274, height: 1802 },
  { id: 'poster-10', src: '/assets/posters/Asset%2010.webp', title: 'Puncak Gaming - VIP & VVIP Rates', alt: 'Puncak Gaming VIP and VVIP pricing poster', meta: '/assets/posters/Asset 10.webp (1352 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1352, height: 1802 },
  { id: 'poster-11', src: '/assets/posters/Asset%2011.webp', title: 'Puncak Gaming - COMCUP Tekken 8', alt: 'Puncak Gaming COMCUP Tekken 8 tournament poster', meta: '/assets/posters/Asset 11.webp (1463 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1463, height: 1802 },
  { id: 'poster-12', src: '/assets/posters/Asset%2012.webp', title: 'Puncak Gaming - Holiday Ke Puncak', alt: 'Puncak Gaming Holiday Ke Puncak school holiday poster', meta: '/assets/posters/Asset 12.webp (1463 x 1802 px)', category: 'cinematic', categoryLabel: 'Cinematic & Event', width: 1463, height: 1802 }
];

export const SELECTED_PROJECTS: SelectedProjectSlide[] = [
  {
    id: 'athena',
    title: 'Athena',
    category: 'Perfume Brand Identity',
    status: 'Case Study',
    coverSrc: '/assets/brand/athena/cover.webp',
    coverType: 'image',
    width: 1920,
    height: 1080,
    alt: 'Athena perfume brand identity visual',
    actionType: 'case-study',
    targetId: 'athena'
  },
  {
    id: 'vectr',
    title: 'VECTR',
    category: 'Tech & Wearable Identity',
    status: 'Case Study',
    coverSrc: '/assets/brand/vectr/Cover.webp',
    coverType: 'image',
    width: 1920,
    height: 1080,
    alt: 'VECTR smartwatch brand visual identity',
    actionType: 'case-study',
    targetId: 'vectr'
  },
  {
    id: 'coralis',
    title: 'Coralis',
    category: 'Streetwear Clothing Identity',
    status: 'Case Study',
    coverSrc: '/assets/brand/coralis/Cover.webp',
    coverType: 'image',
    width: 1920,
    height: 2400,
    alt: 'Coralis streetwear visual identity showcase',
    actionType: 'case-study',
    targetId: 'coralis'
  },
  {
    id: 'trackr',
    title: 'Trackr',
    category: 'Running & Fitness Identity',
    status: 'Case Study',
    coverSrc: '/assets/brand/trackr/cover.webp',
    coverType: 'image',
    width: 1400,
    height: 1338,
    alt: 'Trackr athletic brand campaign visual',
    actionType: 'case-study',
    targetId: 'trackr'
  },
  {
    id: 'moodcha',
    title: 'Moodcha',
    category: 'Social Media 3x3 & Motion',
    status: 'Feed + Motion',
    coverSrc: '/assets/social/moodcha/cover.mp4',
    coverType: 'video',
    width: 1440,
    height: 1920,
    alt: 'Moodcha Instagram 3x3 motion preview',
    actionType: 'social',
    targetId: 'moodcha'
  },
  {
    id: 'maki-maki',
    title: 'Maki-Maki',
    category: 'Social Media 3x3 & Motion',
    status: 'Feed + Motion',
    coverSrc: '/assets/social/maki-maki/COVER.mp4',
    coverType: 'video',
    width: 1440,
    height: 1920,
    alt: 'Maki-Maki Instagram 3x3 motion preview',
    actionType: 'social',
    targetId: 'maki-maki'
  }
];

export const WORK_CATALOG: WorkCatalogCard[] = [
  ...(['athena', 'vectr', 'coralis', 'trackr', 'terrakin', 'nginep'] as CaseStudyItem['id'][]).map((id, idx) => {
    const item = BRAND_CASE_STUDIES[id];
    return {
      id: item.id,
      sequence: String(idx + 1).padStart(2, '0'),
      title: item.title,
      category: 'brand' as const,
      categoryLabel: 'Brand Identity',
      statusLabel: 'Case Study',
      summary: item.summary,
      mediaType: 'image' as const,
      src: item.cover.src,
      alt: item.cover.alt,
      width: item.cover.width,
      height: item.cover.height,
      actionType: 'case-study' as const,
      targetId: item.id
    };
  }),
  ...(['moodcha', 'maki-maki', 'amber', 'roast-and-rune'] as SocialBrandItem['id'][]).map((id, idx) => {
    const brand = SOCIAL_BRANDS[id];
    return {
      id: brand.id,
      sequence: String(idx + 7).padStart(2, '0'),
      title: brand.title,
      category: 'social' as const,
      categoryLabel: 'Social Media',
      statusLabel: brand.phonePreview.type === 'video' ? '3x3 + MP4' : '3x3 Feed',
      summary: brand.summary,
      mediaType: brand.phonePreview.type,
      src: brand.phonePreview.src,
      alt: brand.phonePreview.alt,
      width: brand.phonePreview.width,
      height: brand.phonePreview.height,
      actionType: 'social' as const,
      targetId: brand.id
    };
  }),
  ...POSTERS.map((poster, idx) => ({
    id: poster.id,
    sequence: String(idx + 11).padStart(2, '0'),
    title: poster.title,
    category: 'poster' as const,
    categoryLabel: 'Poster Design',
    statusLabel: poster.categoryLabel,
    summary: '',
    mediaType: 'image' as const,
    src: poster.src,
    alt: poster.alt,
    width: poster.width,
    height: poster.height,
    actionType: 'poster' as const,
    targetId: poster.id,
    posterIndex: idx
  }))
];
