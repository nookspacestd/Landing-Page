(() => {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  // Owner WhatsApp number in international format without '+'
  const WHATSAPP_NUMBER = '6285111602001';

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CASE_STUDIES = {
    athena: {
      kicker: '01 / Perfume Brand',
      title: 'Athena',
      summary:
        'Crafting a timeless and regal visual identity for Athena Parfume. Drawing inspiration from Greek mythology, the design features a neoclassical profile of Athena crowned in her helmet, framed within a clean geometric crest to exude elegance, heritage, and sophistication. Paired with a strong, modern uppercase logotype to give the brand a luxurious shelf-presence.',
      deliverables: ['Logo & Monogram', 'Bottle & Box Packaging', 'Signage & Collateral'],
      toneClass: 'slot-tone-athena',
      layout: 'seamless',
      gallery: [
        {
          src: 'assets/brand/athena/cover.jpg',
          ratio: '8001/4501',
          width: 8001,
          height: 4501,
          code: 'MAIN COVER',
          label: 'Athena Perfume Brand Overview',
          meta: 'assets/brand/athena/cover.jpg (8001 x 4501 px)',
          lead: true
        },
        {
          src: 'assets/brand/athena/Artboard%201.jpg',
          ratio: '4000/2800',
          width: 4000,
          height: 2800,
          code: 'ARTBOARD 01',
          label: 'Athena Brand Story & Lockup',
          meta: 'assets/brand/athena/Artboard 1.jpg (4000 x 2800 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%202.jpg',
          ratio: '4000/2800',
          width: 4000,
          height: 2800,
          code: 'ARTBOARD 02',
          label: 'Athena Gold Crest Emblem & Wordmark',
          meta: 'assets/brand/athena/Artboard 2.jpg (4000 x 2800 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%203.jpg',
          ratio: '4000/2800',
          width: 4000,
          height: 2800,
          code: 'ARTBOARD 03',
          label: 'Athena Gold Perfume Bottle Showcase',
          meta: 'assets/brand/athena/Artboard 3.jpg (4000 x 2800 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%205.jpg',
          ratio: '4000/2801',
          width: 4000,
          height: 2801,
          code: 'ARTBOARD 05',
          label: 'Classical Athena Helmeted Statue Artwork',
          meta: 'assets/brand/athena/Artboard 5.jpg (4000 x 2801 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%206.jpg',
          ratio: '4000/1107',
          width: 4000,
          height: 1107,
          code: 'ARTBOARD 06',
          label: 'Athena Classical Triptych Banner',
          meta: 'assets/brand/athena/Artboard 6.jpg (4000 x 1107 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%207.jpg',
          ratio: '4000/1646',
          width: 4000,
          height: 1646,
          code: 'ARTBOARD 07',
          label: 'Athena Fragrance Notes & Botanical Ingredients',
          meta: 'assets/brand/athena/Artboard 7.jpg (4000 x 1646 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%208.jpg',
          ratio: '4000/466',
          width: 4000,
          height: 466,
          code: 'ARTBOARD 08',
          label: 'Athena Repeating Crest Pattern Strip',
          meta: 'assets/brand/athena/Artboard 8.jpg (4000 x 466 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%209.jpg',
          ratio: '4000/2647',
          width: 4000,
          height: 2647,
          code: 'ARTBOARD 09',
          label: 'Athena Box Packaging Dieline on Brocade',
          meta: 'assets/brand/athena/Artboard 9.jpg (4000 x 2647 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%2010.jpg',
          ratio: '4000/2318',
          width: 4000,
          height: 2318,
          code: 'ARTBOARD 10',
          label: 'Athena Perfume Box 3D Packaging Mockup',
          meta: 'assets/brand/athena/Artboard 10.jpg (4000 x 2318 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%2011.jpg',
          ratio: '4000/2319',
          width: 4000,
          height: 2319,
          code: 'ARTBOARD 11',
          label: 'Athena Bottle on Marble & Crest Swatch',
          meta: 'assets/brand/athena/Artboard 11.jpg (4000 x 2319 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%2012.jpg',
          ratio: '4000/2300',
          width: 4000,
          height: 2300,
          code: 'ARTBOARD 12',
          label: 'Athena Exterior Lightbox & Storefront Signage',
          meta: 'assets/brand/athena/Artboard 12.jpg (4000 x 2300 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%2013.jpg',
          ratio: '4000/2300',
          width: 4000,
          height: 2300,
          code: 'ARTBOARD 13',
          label: 'Athena Gold Engraved Wristband & Brand Lockup',
          meta: 'assets/brand/athena/Artboard 13.jpg (4000 x 2300 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%2014.jpg',
          ratio: '4000/1265',
          width: 4000,
          height: 1265,
          code: 'ARTBOARD 14',
          label: 'Athena Wide Brand Banner',
          meta: 'assets/brand/athena/Artboard 14.jpg (4000 x 1265 px)',
          lead: false
        },
        {
          src: 'assets/brand/athena/Artboard%2015.jpg',
          ratio: '4000/466',
          width: 4000,
          height: 466,
          code: 'ARTBOARD 15',
          label: 'Athena Closing Tagline Banner',
          meta: 'assets/brand/athena/Artboard 15.jpg (4000 x 466 px)',
          lead: false
        }
      ]
    },
    vectr: {
      kicker: '02 / Tech & Wearable',
      title: 'VECTR',
      summary:
        'VECTR is a local hardware startup designing next-generation digital watches. Unlike conventional smartwatches cluttered with notification distractions or classic 1980s retro-style digital watches, VECTR combines modern architectural aesthetics with Memory-in-Pixel (MIP) display technology offering up to 30 days of battery life. Crafted with lightweight titanium and sapphire crystal, the timepiece is engineered for both everyday wear and outdoor activities.',
      deliverables: ['Logotype & Symbol', 'Smartwatch UI Mockup', 'Stationery & Guidelines'],
      toneClass: 'slot-tone-vectr',
      layout: 'seamless',
      gallery: [
        {
          src: 'assets/brand/vectr/Artboard%201.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 01',
          label: 'VECTR Brand Identity Opening Title Spread',
          meta: 'assets/brand/vectr/Artboard 1.jpg (8000 x 4500 px)',
          lead: true
        },
        {
          src: 'assets/brand/vectr/Artboard%202.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 02',
          label: 'Primary VECTR Logo Lockup on Dark Green',
          meta: 'assets/brand/vectr/Artboard 2.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%203.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 03',
          label: 'Brand Positioning, Philosophy & Logomark Architecture',
          meta: 'assets/brand/vectr/Artboard 3.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%204.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 04',
          label: 'Smartwatch Hardware Close-Up & Brand Statement',
          meta: 'assets/brand/vectr/Artboard 4.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%205.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 05',
          label: 'VECTR Logo Construction Grid',
          meta: 'assets/brand/vectr/Artboard 5.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%206.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 06',
          label: 'VECTR Color Palette System',
          meta: 'assets/brand/vectr/Artboard 6.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%207.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 07',
          label: 'VECTR Logo on Brand Gradient',
          meta: 'assets/brand/vectr/Artboard 7.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%208.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 08',
          label: 'VECTR Business Card Stationery Mockup',
          meta: 'assets/brand/vectr/Artboard 8.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%209.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 09',
          label: 'Smartwatch Wrist Display & Social Profile Card',
          meta: 'assets/brand/vectr/Artboard 9.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%2010.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 10',
          label: 'MIP Watch Face & Standalone 12-Ray Mark',
          meta: 'assets/brand/vectr/Artboard 10.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%2011.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 11',
          label: 'VECTR T-Shirt Apparel Merch Mockup',
          meta: 'assets/brand/vectr/Artboard 11.jpg (8000 x 4500 px)',
          lead: false
        },
        {
          src: 'assets/brand/vectr/Artboard%2012.jpg',
          ratio: '8000/4500',
          width: 8000,
          height: 4500,
          code: 'ARTBOARD 12',
          label: 'Closing VECTR 12-Ray Emblem Spread',
          meta: 'assets/brand/vectr/Artboard 12.jpg (8000 x 4500 px)',
          lead: false
        }
      ]
    },
    coralis: {
      kicker: '03 / Streetwear Clothing',
      title: 'Coralis',
      summary:
        'CORALIS is a contemporary clothing and streetwear brand built on bold self-expression and fluid movement. Blending organic, coral-inspired graphics with sharp, structured apparel design and a fearless crimson-magenta palette, CORALIS creates statement pieces crafted for confident individuals who refuse to blend into the crowd.',
      deliverables: ['Streetwear Mark', 'Apparel Graphics', 'Neon Signage & Keychain'],
      toneClass: 'slot-tone-coralis',
      layout: 'seamless',
      gallery: [
        {
          src: 'assets/brand/coralis/Artboard%201.jpg',
          ratio: '2000/1400',
          width: 2000,
          height: 1400,
          code: 'ARTBOARD 01',
          label: 'Oversized Cream T-Shirt Back-Print & White Lockup',
          meta: 'assets/brand/coralis/Artboard 1.jpg (2000 x 1400 px)',
          lead: true
        },
        {
          src: 'assets/brand/coralis/Artboard%202.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 02',
          label: 'CORALIS Logo Color Variations on Crimson, Charcoal & White',
          meta: 'assets/brand/coralis/Artboard 2.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%203.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 03',
          label: 'CORALIS Logo Grid & Clear-Space Guidelines',
          meta: 'assets/brand/coralis/Artboard 3.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%204.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 04',
          label: 'Brand Mark Anatomy, Stacked Wordmark & Checker Motif',
          meta: 'assets/brand/coralis/Artboard 4.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%205.jpg',
          ratio: '8334/1563',
          width: 8334,
          height: 1563,
          code: 'ARTBOARD 05',
          label: 'Organic Coral Graphic Divider Strip',
          meta: 'assets/brand/coralis/Artboard 5.jpg (8334 x 1563 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%206.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 06',
          label: 'Six-Panel Brand Applications Grid',
          meta: 'assets/brand/coralis/Artboard 6.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%207.jpg',
          ratio: '8334/2917',
          width: 8334,
          height: 2917,
          code: 'ARTBOARD 07',
          label: 'Color-Blocked Crimson and White Hoodie Banner',
          meta: 'assets/brand/coralis/Artboard 7.jpg (8334 x 2917 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%208.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 08',
          label: 'White T-Shirt & Colorblock Cap Mockup',
          meta: 'assets/brand/coralis/Artboard 8.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%209.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 09',
          label: 'Drawstring Bag, Branded Socks & Coral Emblem Split',
          meta: 'assets/brand/coralis/Artboard 9.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%2010.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 10',
          label: 'Patterned Wrapping Paper & Logo Sticker Mockup',
          meta: 'assets/brand/coralis/Artboard 10.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%2011.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 11',
          label: 'Illuminated Exterior Storefront Lightbox Signage',
          meta: 'assets/brand/coralis/Artboard 11.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%2012.jpg',
          ratio: '8334/5834',
          width: 8334,
          height: 5834,
          code: 'ARTBOARD 12',
          label: 'Patterned Leather Keychain Strap Mockups',
          meta: 'assets/brand/coralis/Artboard 12.jpg (8334 x 5834 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%2013.jpg',
          ratio: '8334/5835',
          width: 8334,
          height: 5835,
          code: 'ARTBOARD 13',
          label: 'Branded Smartwatch Face & Crimson Casing Mockup',
          meta: 'assets/brand/coralis/Artboard 13.jpg (8334 x 5835 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%2014.jpg',
          ratio: '8334/5835',
          width: 8334,
          height: 5835,
          code: 'ARTBOARD 14',
          label: 'Shipping Box & Coral-Patterned Packaging Tape Mockup',
          meta: 'assets/brand/coralis/Artboard 14.jpg (8334 x 5835 px)',
          lead: false
        },
        {
          src: 'assets/brand/coralis/Artboard%2015.jpg',
          ratio: '8334/5835',
          width: 8334,
          height: 5835,
          code: 'ARTBOARD 15',
          label: 'Closing Triple CORALIS Lockup Spread',
          meta: 'assets/brand/coralis/Artboard 15.jpg (8334 x 5835 px)',
          lead: false
        }
      ]
    },
    trackr: {
      kicker: '04 / Running & Fitness',
      title: 'Trackr',
      summary:
        'Trackr® - Built for momentum. Designed around the core ethos "Track every stride, own every mile," this visual identity captures speed, endurance, and athletic precision. The custom slanted logotype features a sharp, aerodynamic leading edge on the "t" to symbolize continuous forward motion crafted for high legibility across running apparel, wearable tech, and digital platforms.',
      deliverables: ['Sport Logo Mark', 'App Icon & UI Preview', 'Tumbler & Campaign'],
      toneClass: 'slot-tone-trackr',
      layout: 'seamless',
      gallery: [
        {
          src: 'assets/brand/trackr/Artboard%201.jpg',
          ratio: '1400/1338',
          width: 1400,
          height: 1338,
          code: 'ARTBOARD 01',
          label: 'Trackr Runner Hero & Brand Introduction',
          meta: 'assets/brand/trackr/Artboard 1.jpg (1400 x 1338 px)',
          lead: true
        },
        {
          src: 'assets/brand/trackr/Artboard%202.jpg',
          ratio: '1400/1000',
          width: 1400,
          height: 1000,
          code: 'ARTBOARD 02',
          label: 'Trackr Wordmark Construction Grid',
          meta: 'assets/brand/trackr/Artboard 2.jpg (1400 x 1000 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%203.jpg',
          ratio: '1400/705',
          width: 1400,
          height: 705,
          code: 'ARTBOARD 03',
          label: 'Trackr Color Palette System',
          meta: 'assets/brand/trackr/Artboard 3.jpg (1400 x 705 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%204.jpg',
          ratio: '1400/702',
          width: 1400,
          height: 702,
          code: 'ARTBOARD 04',
          label: 'Trackr Typography System Specimen',
          meta: 'assets/brand/trackr/Artboard 4.jpg (1400 x 702 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%205.jpg',
          ratio: '1400/1001',
          width: 1400,
          height: 1001,
          code: 'ARTBOARD 05',
          label: 'Monogram Icon Grid & App Icon Color Variants',
          meta: 'assets/brand/trackr/Artboard 5.jpg (1400 x 1001 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%206.jpg',
          ratio: '1400/641',
          width: 1400,
          height: 641,
          code: 'ARTBOARD 06',
          label: 'Primary Trackr Wordmark Banner on Olive Brown',
          meta: 'assets/brand/trackr/Artboard 6.jpg (1400 x 641 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%207.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 07',
          label: 'iOS App Icon & Smartphone Home Screen Mockup',
          meta: 'assets/brand/trackr/Artboard 7.jpg (1400 x 760 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%208.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 08',
          label: 'Runner Campaign & Elevation Route Graphic',
          meta: 'assets/brand/trackr/Artboard 8.jpg (1400 x 760 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%209.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 09',
          label: 'Brand Values & Hurdler Editorial Spread',
          meta: 'assets/brand/trackr/Artboard 9.jpg (1400 x 760 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%2010.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 10',
          label: 'Trackr Pace & Stride Campaign Split',
          meta: 'assets/brand/trackr/Artboard 10.jpg (1400 x 760 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%2011.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 11',
          label: 'GPS Run Telemetry Summary Card UI',
          meta: 'assets/brand/trackr/Artboard 11.jpg (1400 x 760 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%2012.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 12',
          label: 'Cream T-Shirt & Canvas Tote Bag Merch Mockup',
          meta: 'assets/brand/trackr/Artboard 12.jpg (1400 x 760 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%2013.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 13',
          label: 'Matte Olive Insulated Tumbler Bottle Mockup',
          meta: 'assets/brand/trackr/Artboard 13.jpg (1400 x 760 px)',
          lead: false
        },
        {
          src: 'assets/brand/trackr/Artboard%2014.jpg',
          ratio: '1400/760',
          width: 1400,
          height: 760,
          code: 'ARTBOARD 14',
          label: 'Embroidered Bucket Hats & Closing Trackr Wordmark Spread',
          meta: 'assets/brand/trackr/Artboard 14.jpg (1400 x 760 px)',
          lead: false
        }
      ]
    }
  };

  const SOCIAL_BRANDS = {
    moodcha: {
      kicker: '01 / Matcha & F&B',
      title: 'Moodcha',
      // Campaign summary intentionally empty until final copy is provided by owner
      summary: '',
      toneClass: 'slot-tone-moodcha',
      folder: 'assets/social/moodcha',
      phonePreview: {
        type: 'video',
        src: 'assets/social/moodcha/cover.mp4',
        fileLabel: 'cover.mp4',
        title: 'Moodcha - Phone Screen Preview',
        alt: 'Phone screen motion preview of Moodcha Instagram feed',
        meta: 'assets/social/moodcha/cover.mp4 (1440 x 1920 px, 3:4 MP4)',
        ratio: '3/4',
        width: 1440,
        height: 1920
      },
      posts: [
        {
          type: 'image',
          src: 'assets/social/moodcha/Artboard%201.jpg',
          fileLabel: 'Artboard 1.jpg',
          title: 'Moodcha - Feed Post 01 (Artboard 1)',
          alt: 'Moodcha Instagram post 1 (Artboard 1)',
          meta: 'assets/social/moodcha/Artboard 1.jpg (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'video',
          src: 'assets/social/moodcha/Artboard%202.mp4',
          fileLabel: 'Artboard 2.mp4',
          title: 'Moodcha - Feed Post 02 (Artboard 2)',
          alt: 'Moodcha Instagram motion post 2 (Artboard 2)',
          meta: 'assets/social/moodcha/Artboard 2.mp4 (1440 x 1920 px, 3:4 MP4)',
          ratio: '3/4',
          width: 1440,
          height: 1920
        },
        {
          type: 'image',
          src: 'assets/social/moodcha/Artboard%203.jpg',
          fileLabel: 'Artboard 3.jpg',
          title: 'Moodcha - Feed Post 03 (Artboard 3)',
          alt: 'Moodcha Instagram post 3 (Artboard 3)',
          meta: 'assets/social/moodcha/Artboard 3.jpg (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/moodcha/Artboard%204.jpg',
          fileLabel: 'Artboard 4.jpg',
          title: 'Moodcha - Feed Post 04 (Artboard 4)',
          alt: 'Moodcha Instagram post 4 (Artboard 4)',
          meta: 'assets/social/moodcha/Artboard 4.jpg (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/moodcha/Artboard%205.jpg',
          fileLabel: 'Artboard 5.jpg',
          title: 'Moodcha - Feed Post 05 (Artboard 5)',
          alt: 'Moodcha Instagram post 5 (Artboard 5)',
          meta: 'assets/social/moodcha/Artboard 5.jpg (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/moodcha/Artboard%206.jpg',
          fileLabel: 'Artboard 6.jpg',
          title: 'Moodcha - Feed Post 06 (Artboard 6)',
          alt: 'Moodcha Instagram post 6 (Artboard 6)',
          meta: 'assets/social/moodcha/Artboard 6.jpg (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/moodcha/Artboard%207.jpg',
          fileLabel: 'Artboard 7.jpg',
          title: 'Moodcha - Feed Post 07 (Artboard 7)',
          alt: 'Moodcha Instagram post 7 (Artboard 7)',
          meta: 'assets/social/moodcha/Artboard 7.jpg (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'video',
          src: 'assets/social/moodcha/Artboard%208.mp4',
          fileLabel: 'Artboard 8.mp4',
          title: 'Moodcha - Feed Post 08 (Artboard 8)',
          alt: 'Moodcha Instagram motion post 8 (Artboard 8)',
          meta: 'assets/social/moodcha/Artboard 8.mp4 (1440 x 1920 px, 3:4 MP4)',
          ratio: '3/4',
          width: 1440,
          height: 1920
        },
        {
          type: 'image',
          src: 'assets/social/moodcha/Artboard%209.jpg',
          fileLabel: 'Artboard 9.jpg',
          title: 'Moodcha - Feed Post 09 (Artboard 9)',
          alt: 'Moodcha Instagram post 9 (Artboard 9)',
          meta: 'assets/social/moodcha/Artboard 9.jpg (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        }
      ]
    },
    'maki-maki': {
      kicker: '02 / Japanese Food',
      title: 'Maki-Maki',
      // Campaign summary intentionally empty until final copy is provided by owner
      summary: '',
      toneClass: 'slot-tone-maki-maki',
      folder: 'assets/social/maki-maki',
      phonePreview: {
        type: 'video',
        src: 'assets/social/maki-maki/COVER.mp4',
        fileLabel: 'COVER.mp4',
        title: 'Maki-Maki - Phone Screen Preview',
        alt: 'Phone screen motion preview of Maki-Maki Instagram feed',
        meta: 'assets/social/maki-maki/COVER.mp4 (1440 x 1920 px, 3:4 MP4)',
        ratio: '3/4',
        width: 1440,
        height: 1920
      },
      posts: [
        {
          type: 'image',
          src: 'assets/social/maki-maki/Artboard%201.png',
          fileLabel: 'Artboard 1.png',
          title: 'Maki-Maki - Feed Post 01 (Artboard 1)',
          alt: 'Maki-Maki Instagram post 1 (Artboard 1)',
          meta: 'assets/social/maki-maki/Artboard 1.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'video',
          src: 'assets/social/maki-maki/Artboard%202.mp4',
          fileLabel: 'Artboard 2.mp4',
          title: 'Maki-Maki - Feed Post 02 (Artboard 2)',
          alt: 'Maki-Maki Instagram motion post 2 (Artboard 2)',
          meta: 'assets/social/maki-maki/Artboard 2.mp4 (1440 x 1920 px, 3:4 MP4)',
          ratio: '3/4',
          width: 1440,
          height: 1920
        },
        {
          type: 'image',
          src: 'assets/social/maki-maki/Artboard%203.png',
          fileLabel: 'Artboard 3.png',
          title: 'Maki-Maki - Feed Post 03 (Artboard 3)',
          alt: 'Maki-Maki Instagram post 3 (Artboard 3)',
          meta: 'assets/social/maki-maki/Artboard 3.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/maki-maki/Artboard%204.png',
          fileLabel: 'Artboard 4.png',
          title: 'Maki-Maki - Feed Post 04 (Artboard 4)',
          alt: 'Maki-Maki Instagram post 4 (Artboard 4)',
          meta: 'assets/social/maki-maki/Artboard 4.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/maki-maki/Artboard%205.png',
          fileLabel: 'Artboard 5.png',
          title: 'Maki-Maki - Feed Post 05 (Artboard 5)',
          alt: 'Maki-Maki Instagram post 5 (Artboard 5)',
          meta: 'assets/social/maki-maki/Artboard 5.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/maki-maki/Artboard%206.png',
          fileLabel: 'Artboard 6.png',
          title: 'Maki-Maki - Feed Post 06 (Artboard 6)',
          alt: 'Maki-Maki Instagram post 6 (Artboard 6)',
          meta: 'assets/social/maki-maki/Artboard 6.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/maki-maki/Artboard%207.png',
          fileLabel: 'Artboard 7.png',
          title: 'Maki-Maki - Feed Post 07 (Artboard 7)',
          alt: 'Maki-Maki Instagram post 7 (Artboard 7)',
          meta: 'assets/social/maki-maki/Artboard 7.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'video',
          src: 'assets/social/maki-maki/Artboard%208.mp4',
          fileLabel: 'Artboard 8.mp4',
          title: 'Maki-Maki - Feed Post 08 (Artboard 8)',
          alt: 'Maki-Maki Instagram motion post 8 (Artboard 8)',
          meta: 'assets/social/maki-maki/Artboard 8.mp4 (1440 x 1920 px, 3:4 MP4)',
          ratio: '3/4',
          width: 1440,
          height: 1920
        },
        {
          type: 'image',
          src: 'assets/social/maki-maki/Artboard%209.png',
          fileLabel: 'Artboard 9.png',
          title: 'Maki-Maki - Feed Post 09 (Artboard 9)',
          alt: 'Maki-Maki Instagram post 9 (Artboard 9)',
          meta: 'assets/social/maki-maki/Artboard 9.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        }
      ]
    },
    amber: {
      kicker: '03 / Fragrance',
      title: 'Amber',
      // Campaign summary intentionally empty until final copy is provided by owner
      summary: '',
      toneClass: 'slot-tone-amber',
      folder: 'assets/social/amber',
      phonePreview: {
        type: 'video',
        src: 'assets/social/amber/Cover.mp4',
        fileLabel: 'Cover.mp4',
        title: 'Amber - Phone Screen Preview',
        alt: 'Phone screen motion preview of Amber Instagram feed',
        meta: 'assets/social/amber/Cover.mp4 (1440 x 1920 px, 3:4 MP4)',
        ratio: '3/4',
        width: 1440,
        height: 1920
      },
      posts: [
        {
          type: 'image',
          src: 'assets/social/amber/FEED%201.png',
          fileLabel: 'FEED 1.png',
          title: 'Amber - Feed Post 01 (FEED 1)',
          alt: 'Amber Instagram post 1 (FEED 1)',
          meta: 'assets/social/amber/FEED 1.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'video',
          src: 'assets/social/amber/FEED%202.mp4',
          fileLabel: 'FEED 2.mp4',
          title: 'Amber - Feed Post 02 (FEED 2)',
          alt: 'Amber Instagram motion post 2 (FEED 2)',
          meta: 'assets/social/amber/FEED 2.mp4 (1440 x 1920 px, 3:4 MP4)',
          ratio: '3/4',
          width: 1440,
          height: 1920
        },
        {
          type: 'image',
          src: 'assets/social/amber/FEED%203.png',
          fileLabel: 'FEED 3.png',
          title: 'Amber - Feed Post 03 (FEED 3)',
          alt: 'Amber Instagram post 3 (FEED 3)',
          meta: 'assets/social/amber/FEED 3.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/amber/FEED%204.png',
          fileLabel: 'FEED 4.png',
          title: 'Amber - Feed Post 04 (FEED 4)',
          alt: 'Amber Instagram post 4 (FEED 4)',
          meta: 'assets/social/amber/FEED 4.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/amber/FEED%205.png',
          fileLabel: 'FEED 5.png',
          title: 'Amber - Feed Post 05 (FEED 5)',
          alt: 'Amber Instagram post 5 (FEED 5)',
          meta: 'assets/social/amber/FEED 5.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/amber/FEED%206.png',
          fileLabel: 'FEED 6.png',
          title: 'Amber - Feed Post 06 (FEED 6)',
          alt: 'Amber Instagram post 6 (FEED 6)',
          meta: 'assets/social/amber/FEED 6.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/amber/FEED%207.png',
          fileLabel: 'FEED 7.png',
          title: 'Amber - Feed Post 07 (FEED 7)',
          alt: 'Amber Instagram post 7 (FEED 7)',
          meta: 'assets/social/amber/FEED 7.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'video',
          src: 'assets/social/amber/feed%208.mp4',
          fileLabel: 'feed 8.mp4',
          title: 'Amber - Feed Post 08 (feed 8)',
          alt: 'Amber Instagram motion post 8 (feed 8)',
          meta: 'assets/social/amber/feed 8.mp4 (1440 x 1920 px, 3:4 MP4)',
          ratio: '3/4',
          width: 1440,
          height: 1920
        },
        {
          type: 'image',
          src: 'assets/social/amber/FEED%209.png',
          fileLabel: 'FEED 9.png',
          title: 'Amber - Feed Post 09 (FEED 9)',
          alt: 'Amber Instagram post 9 (FEED 9)',
          meta: 'assets/social/amber/FEED 9.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        }
      ]
    },
    'roast-and-rune': {
      kicker: '04 / Coffee Brand & Cafe',
      title: 'Roast & Rune',
      // Campaign summary intentionally empty until final copy is provided by owner
      summary: '',
      toneClass: 'slot-tone-roast-and-rune',
      folder: 'assets/social/roast-and-rune',
      phonePreview: {
        type: 'image',
        src: 'assets/social/roast-and-rune/COVER.png',
        fileLabel: 'COVER.png',
        title: 'Roast & Rune - Phone Screen Preview',
        alt: 'Phone screen preview of Roast & Rune Instagram feed',
        meta: 'assets/social/roast-and-rune/COVER.png (1080 x 1440 ratio / 3:4)',
        ratio: '3/4',
        width: 1080,
        height: 1440
      },
      posts: [
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%201.png',
          fileLabel: 'FEED 1.png',
          title: 'Roast & Rune - Feed Post 01 (FEED 1)',
          alt: 'Roast & Rune Instagram post 1 (FEED 1)',
          meta: 'assets/social/roast-and-rune/FEED 1.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%202.png',
          fileLabel: 'FEED 2.png',
          title: 'Roast & Rune - Feed Post 02 (FEED 2)',
          alt: 'Roast & Rune Instagram post 2 (FEED 2)',
          meta: 'assets/social/roast-and-rune/FEED 2.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%203.png',
          fileLabel: 'FEED 3.png',
          title: 'Roast & Rune - Feed Post 03 (FEED 3)',
          alt: 'Roast & Rune Instagram post 3 (FEED 3)',
          meta: 'assets/social/roast-and-rune/FEED 3.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%204.png',
          fileLabel: 'FEED 4.png',
          title: 'Roast & Rune - Feed Post 04 (FEED 4)',
          alt: 'Roast & Rune Instagram post 4 (FEED 4)',
          meta: 'assets/social/roast-and-rune/FEED 4.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%205.png',
          fileLabel: 'FEED 5.png',
          title: 'Roast & Rune - Feed Post 05 (FEED 5)',
          alt: 'Roast & Rune Instagram post 5 (FEED 5)',
          meta: 'assets/social/roast-and-rune/FEED 5.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%206.png',
          fileLabel: 'FEED 6.png',
          title: 'Roast & Rune - Feed Post 06 (FEED 6)',
          alt: 'Roast & Rune Instagram post 6 (FEED 6)',
          meta: 'assets/social/roast-and-rune/FEED 6.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%207.png',
          fileLabel: 'FEED 7.png',
          title: 'Roast & Rune - Feed Post 07 (FEED 7)',
          alt: 'Roast & Rune Instagram post 7 (FEED 7)',
          meta: 'assets/social/roast-and-rune/FEED 7.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%208.png',
          fileLabel: 'FEED 8.png',
          title: 'Roast & Rune - Feed Post 08 (FEED 8)',
          alt: 'Roast & Rune Instagram post 8 (FEED 8)',
          meta: 'assets/social/roast-and-rune/FEED 8.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        },
        {
          type: 'image',
          src: 'assets/social/roast-and-rune/FEED%209.png',
          fileLabel: 'FEED 9.png',
          title: 'Roast & Rune - Feed Post 09 (FEED 9)',
          alt: 'Roast & Rune Instagram post 9 (FEED 9)',
          meta: 'assets/social/roast-and-rune/FEED 9.png (1080 x 1440 ratio / 3:4)',
          ratio: '3/4',
          width: 1080,
          height: 1440
        }
      ]
    }
  };

  const POSTERS = [
    { src: 'assets/posters/Asset%201.jpg', title: 'Roast & Rune - Payday Sale Promo', alt: 'Roast & Rune Payday Sale promotional poster', meta: 'assets/posters/Asset 1.jpg (2618 x 3489 px)', ratio: '3/4', width: 2618, height: 3489 },
    { src: 'assets/posters/Asset%202.jpg', title: 'Roast & Rune - Signature Americano Promo', alt: 'Roast & Rune Signature Americano promotional poster', meta: 'assets/posters/Asset 2.jpg (2618 x 3489 px)', ratio: '3/4', width: 2618, height: 3489 },
    { src: 'assets/posters/Asset%203.jpg', title: 'Puncak Gaming - Tickets or Treat', alt: 'Puncak Gaming Tickets or Treat Halloween event poster', meta: 'assets/posters/Asset 3.jpg (1463 x 1802 px)', ratio: '4/5', width: 1463, height: 1802 },
    { src: 'assets/posters/Asset%204.jpg', title: 'Puncak Gaming - Haunted Rooftop', alt: 'Puncak Gaming Haunted Rooftop Halloween event poster', meta: 'assets/posters/Asset 4.jpg (1463 x 1802 px)', ratio: '4/5', width: 1463, height: 1802 },
    { src: 'assets/posters/Asset%205.jpg', title: 'Puncak Gaming - What Will You Do?', alt: 'Puncak Gaming What Will You Do Halloween event poster', meta: 'assets/posters/Asset 5.jpg (1462 x 1802 px)', ratio: '4/5', width: 1462, height: 1802 },
    { src: 'assets/posters/Asset%206.jpg', title: 'Puncak Gaming - Haunted Nights', alt: 'Puncak Gaming Haunted Nights Halloween event poster', meta: 'assets/posters/Asset 6.jpg (1463 x 1802 px)', ratio: '4/5', width: 1463, height: 1802 },
    { src: 'assets/posters/Asset%207.jpg', title: 'Puncak Gaming - Movie Time', alt: 'Puncak Gaming Movie Time VIP room event poster', meta: 'assets/posters/Asset 7.jpg (1463 x 1802 px)', ratio: '4/5', width: 1463, height: 1802 },
    { src: 'assets/posters/Asset%208.jpg', title: 'Puncak Gaming - Youth Pass Promo', alt: 'Puncak Gaming Youth Pass student promo poster', meta: 'assets/posters/Asset 8.jpg (1275 x 1802 px)', ratio: '3/4', width: 1275, height: 1802 },
    { src: 'assets/posters/Asset%209.jpg', title: 'Puncak Gaming - List Games PS4', alt: 'Puncak Gaming PS4 Regular and Summit game list poster', meta: 'assets/posters/Asset 9.jpg (1274 x 1802 px)', ratio: '3/4', width: 1274, height: 1802 },
    { src: 'assets/posters/Asset%2010.jpg', title: 'Puncak Gaming - VIP & VVIP Rates', alt: 'Puncak Gaming VIP and VVIP pricing poster', meta: 'assets/posters/Asset 10.jpg (1352 x 1802 px)', ratio: '3/4', width: 1352, height: 1802 },
    { src: 'assets/posters/Asset%2011.jpg', title: 'Puncak Gaming - COMCUP Tekken 8', alt: 'Puncak Gaming COMCUP Tekken 8 tournament poster', meta: 'assets/posters/Asset 11.jpg (1463 x 1802 px)', ratio: '4/5', width: 1463, height: 1802 },
    { src: 'assets/posters/Asset%2012.jpg', title: 'Puncak Gaming - Holiday Ke Puncak', alt: 'Puncak Gaming Holiday Ke Puncak school holiday poster', meta: 'assets/posters/Asset 12.jpg (1463 x 1802 px)', ratio: '4/5', width: 1463, height: 1802 }
  ];

  // Hydrate all .media-slot elements so missing export media fall back to clean guides
  function hydrateMediaSlots(scope = document) {
    const slots = scope.querySelectorAll('.media-slot');
    slots.forEach((slot) => {
      const video = slot.querySelector('video:not([hidden])');
      const img = slot.querySelector('img:not([hidden])');

      if (video && video.getAttribute('src')) {
        slot.classList.remove('is-loaded', 'is-placeholder');

        const markVideoLoaded = () => {
          slot.classList.add('is-loaded');
          slot.classList.remove('is-placeholder');
        };

        const markVideoError = () => {
          slot.classList.remove('is-loaded');
          slot.classList.add('is-placeholder');
        };

        video.onloadeddata = markVideoLoaded;
        video.oncanplay = markVideoLoaded;
        video.onerror = markVideoError;

        if (video.readyState >= 2) {
          markVideoLoaded();
        }
        return;
      }

      if (!img || !img.getAttribute('src')) {
        slot.classList.remove('is-loaded');
        slot.classList.add('is-placeholder');
        return;
      }

      slot.classList.remove('is-loaded', 'is-placeholder');

      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          slot.classList.add('is-loaded');
          slot.classList.remove('is-placeholder');
        } else {
          slot.classList.remove('is-loaded');
          slot.classList.add('is-placeholder');
        }
      };

      const markError = () => {
        slot.classList.remove('is-loaded');
        slot.classList.add('is-placeholder');
      };

      img.onload = markLoaded;
      img.onerror = markError;

      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markError();
        }
      }
    });
  }

  // Mobile navigation toggle
  function initNavigation() {
    const toggleBtn = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    const label = document.getElementById('nav-toggle-label');
    if (!toggleBtn || !nav || !label) return;

    const closeNav = () => {
      nav.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      label.textContent = 'Menu';
    };

    const openNav = () => {
      nav.classList.add('is-open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      label.textContent = 'Close';
    };

    toggleBtn.addEventListener('click', () => {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      if (expanded) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        nav.classList.contains('is-open') &&
        !nav.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        closeNav();
      }
    });
  }

  // Highlight active navigation link based on currently visible section
  function initNavScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('#primary-nav .nav-list a[href^="#"]'));
    if (!navLinks.length) return;

    const sections = navLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        return el ? { id, el, link } : null;
      })
      .filter(Boolean);

    if (!sections.length) return;

    let activeId = null;
    const setActiveSection = (nextId) => {
      if (!nextId || nextId === activeId) return;
      activeId = nextId;
      sections.forEach(({ id, link }) => {
        const isCurrent = id === nextId;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const syncFromScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollTop < 80) {
        setActiveSection(sections[0].id);
        return;
      }
      if (window.innerHeight + scrollTop >= docHeight - 40) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const marker = window.innerHeight * 0.32;
      let currentId = sections[0].id;
      sections.forEach(({ id, el }) => {
        if (el.getBoundingClientRect().top <= marker) {
          currentId = id;
        }
      });
      setActiveSection(currentId);
    };

    if ('IntersectionObserver' in window) {
      const visibleRatios = new Map();
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          const scrollTop = window.scrollY || window.pageYOffset || 0;
          if (scrollTop < 80) {
            setActiveSection(sections[0].id);
            return;
          }
          if (window.innerHeight + scrollTop >= document.documentElement.scrollHeight - 40) {
            setActiveSection(sections[sections.length - 1].id);
            return;
          }

          let bestId = null;
          let bestRatio = 0;
          sections.forEach(({ id }) => {
            const ratio = visibleRatios.get(id) || 0;
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          });
          if (bestId) {
            setActiveSection(bestId);
          } else {
            syncFromScroll();
          }
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.4] }
      );

      sections.forEach(({ el }) => observer.observe(el));
    }

    let scrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
          syncFromScroll();
          scrollTicking = false;
        });
      },
      { passive: true }
    );

    syncFromScroll();
  }

  // Shared focus-trap helper for accessible modals
  function trapModalFocus(modal, event) {
    if (event.key !== 'Tab') return;
    const focusables = modal.querySelectorAll(
      'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), video[controls]:not([hidden]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  const modalCloseTimers = new WeakMap();
  const modalTextTimers = new WeakMap();

  function triggerModalTextAnimation(modal) {
    if (!modal) return;
    const prevTimer = modalTextTimers.get(modal);
    if (prevTimer) {
      clearTimeout(prevTimer);
      modalTextTimers.delete(modal);
    }

    modal.classList.remove('is-text-animating');
    if (prefersReducedMotion()) return;

    requestAnimationFrame(() => {
      if (modal.hidden) return;
      modal.classList.add('is-text-animating');
      const timerId = window.setTimeout(() => {
        modal.classList.remove('is-text-animating');
        modalTextTimers.delete(modal);
      }, 230);
      modalTextTimers.set(modal, timerId);
    });
  }

  function openModalDialog(modal, modalPanel, focusTarget, onOpen) {
    const pendingTimer = modalCloseTimers.get(modal);
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      modalCloseTimers.delete(modal);
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalPanel) modalPanel.scrollTop = 0;

    if (prefersReducedMotion()) {
      modal.classList.add('is-open');
    } else {
      modal.classList.remove('is-open');
      requestAnimationFrame(() => {
        if (!modal.hidden) modal.classList.add('is-open');
      });
    }

    triggerModalTextAnimation(modal);
    if (typeof onOpen === 'function') onOpen();
    if (focusTarget) focusTarget.focus();
  }

  function closeModalDialog(modal, onComplete) {
    if (modal.hidden) return;
    const pendingTimer = modalCloseTimers.get(modal);
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      modalCloseTimers.delete(modal);
    }
    const textTimer = modalTextTimers.get(modal);
    if (textTimer) {
      clearTimeout(textTimer);
      modalTextTimers.delete(modal);
    }

    modal.classList.remove('is-open', 'is-text-animating');

    const finish = () => {
      modalCloseTimers.delete(modal);
      modal.hidden = true;
      document.body.style.overflow = '';
      if (typeof onComplete === 'function') onComplete();
    };

    if (prefersReducedMotion()) {
      finish();
    } else {
      const timerId = window.setTimeout(finish, 200);
      modalCloseTimers.set(modal, timerId);
    }
  }

  // Modal 1: Brand Identity Case Study Drawer
  function initCaseStudyModal() {
    const modal = document.getElementById('case-study-modal');
    const modalPanel = modal ? modal.querySelector('.modal-panel') : null;
    const closeBtn = document.getElementById('close-case-modal');
    const kickerEl = document.getElementById('modal-project-kicker');
    const titleEl = document.getElementById('modal-project-title');
    const summaryEl = document.getElementById('modal-project-summary');
    const deliverablesEl = document.getElementById('modal-project-deliverables');
    const galleryEl = document.getElementById('modal-project-gallery');
    if (!modal || !closeBtn) return;

    let lastTrigger = null;

    const closeModal = () => {
      const triggerToRestore = lastTrigger;
      lastTrigger = null;
      closeModalDialog(modal, () => {
        if (triggerToRestore && triggerToRestore.isConnected) {
          triggerToRestore.focus();
        }
      });
    };

    const openModal = (projectKey, triggerEl) => {
      const project = CASE_STUDIES[projectKey];
      if (!project) return;
      lastTrigger = triggerEl;

      kickerEl.textContent = project.kicker;
      titleEl.textContent = project.title;
      const hasSummary = Boolean(project.summary && project.summary.trim());
      summaryEl.textContent = hasSummary ? project.summary : '';
      summaryEl.hidden = !hasSummary;

      deliverablesEl.replaceChildren();
      project.deliverables.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        deliverablesEl.appendChild(li);
      });

      galleryEl.classList.toggle('modal-gallery-seamless', project.layout === 'seamless');
      galleryEl.replaceChildren();
      project.gallery.forEach((slotData, index) => {
        const slot = document.createElement('div');
        slot.className = `media-slot ${project.toneClass}${slotData.lead ? ' modal-gallery-lead' : ''}`;
        slot.setAttribute('data-ratio', slotData.ratio);
        if (slotData.width && slotData.height) {
          slot.style.aspectRatio = `${slotData.width} / ${slotData.height}`;
        }

        const img = document.createElement('img');
        img.src = slotData.src;
        img.alt = `${project.title} - ${slotData.label}`;
        img.width = slotData.width;
        img.height = slotData.height;
        if (index >= 2) {
          img.loading = 'lazy';
        }

        const guide = document.createElement('div');
        guide.className = 'slot-guide';
        guide.setAttribute('aria-hidden', 'true');

        const code = document.createElement('span');
        code.className = 'slot-code';
        code.textContent = slotData.code;

        const name = document.createElement('strong');
        name.className = 'slot-name';
        name.textContent = slotData.label;

        const meta = document.createElement('span');
        meta.className = 'slot-meta';
        meta.textContent = slotData.meta;

        guide.append(code, name, meta);
        slot.append(img, guide);
        galleryEl.appendChild(slot);
      });

      hydrateMediaSlots(galleryEl);
      openModalDialog(modal, modalPanel, closeBtn);
    };

    document.querySelectorAll('[data-case-study]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.getAttribute('data-case-study'), btn);
      });
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    modal.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeModal();
      } else {
        trapModalFocus(modal, event);
      }
    });
  }

  // Modal 2: Lightbox controller shared by Social Media and Poster Wall
  function createLightboxController() {
    const modal = document.getElementById('lightbox-modal');
    const modalPanel = modal ? modal.querySelector('.modal-panel') : null;
    const stageEl = modal ? modal.querySelector('.lightbox-stage') : null;
    const closeBtn = document.getElementById('close-lightbox-modal');
    const titleEl = document.getElementById('lightbox-title');
    const metaEl = document.getElementById('lightbox-meta');
    const slotEl = document.getElementById('lightbox-slot');
    const imgEl = document.getElementById('lightbox-img');
    const videoEl = document.getElementById('lightbox-video');
    const slotNameEl = document.getElementById('lightbox-slot-name');
    const slotMetaEl = document.getElementById('lightbox-slot-meta');
    const counterEl = document.getElementById('lightbox-counter');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    let items = [];
    let currentIndex = 0;
    let lastTrigger = null;
    const visibilityListeners = [];

    const notifyVisibility = () => {
      const openState = !modal.hidden;
      visibilityListeners.forEach((fn) => fn(openState));
    };

    const stopLightboxVideo = () => {
      if (!videoEl) return;
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
      videoEl.hidden = true;
    };

    const renderItem = () => {
      const current = items[currentIndex];
      if (!current) return;

      titleEl.textContent = current.title;
      metaEl.textContent = current.meta;
      slotEl.setAttribute('data-ratio', current.ratio || '1/1');
      slotEl.style.aspectRatio = current.width && current.height ? `${current.width} / ${current.height}` : '';
      slotNameEl.textContent = current.title;
      slotMetaEl.textContent = current.meta;
      counterEl.textContent = `${currentIndex + 1} / ${items.length}`;

      if (current.type === 'video' && videoEl) {
        imgEl.hidden = true;
        imgEl.removeAttribute('src');

        videoEl.hidden = false;
        videoEl.muted = true;
        videoEl.defaultMuted = true;
        videoEl.controls = true;
        videoEl.playsInline = true;
        videoEl.loop = true;
        videoEl.src = current.src;
        videoEl.width = current.width || 1080;
        videoEl.height = current.height || 1440;
        videoEl.setAttribute('aria-label', current.alt || current.title);
        videoEl.load();

        if (!prefersReducedMotion()) {
          videoEl.play().catch(() => {});
        }
      } else {
        stopLightboxVideo();
        imgEl.hidden = false;
        imgEl.src = current.src;
        imgEl.alt = current.alt || current.title;
        imgEl.width = current.width || 1080;
        imgEl.height = current.height || 1080;
      }

      prevBtn.disabled = items.length <= 1;
      nextBtn.disabled = items.length <= 1;
      hydrateMediaSlots(modal);
    };

    const close = () => {
      stopLightboxVideo();
      const triggerToRestore = lastTrigger;
      lastTrigger = null;
      closeModalDialog(modal, () => {
        notifyVisibility();
        if (triggerToRestore && triggerToRestore.isConnected) {
          triggerToRestore.focus();
        }
      });
    };

    const open = (galleryItems, startIndex, triggerEl) => {
      if (!galleryItems.length) return;
      items = galleryItems;
      currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
      lastTrigger = triggerEl;
      renderItem();
      openModalDialog(modal, modalPanel, closeBtn, notifyVisibility);
    };

    const step = (delta) => {
      if (items.length <= 1) return;
      currentIndex = (currentIndex + delta + items.length) % items.length;
      renderItem();
      triggerModalTextAnimation(modal);
    };

    if (stageEl) {
      let touchStartX = 0;
      let touchStartY = 0;
      let touchStartTime = 0;
      let trackingSwipe = false;

      stageEl.addEventListener(
        'touchstart',
        (event) => {
          if (items.length <= 1 || event.touches.length !== 1) {
            trackingSwipe = false;
            return;
          }
          const touch = event.touches[0];
          touchStartX = touch.clientX;
          touchStartY = touch.clientY;
          touchStartTime = Date.now();
          trackingSwipe = true;
        },
        { passive: true }
      );

      stageEl.addEventListener(
        'touchend',
        (event) => {
          if (!trackingSwipe || event.changedTouches.length !== 1) return;
          trackingSwipe = false;
          const touch = event.changedTouches[0];
          const dx = touch.clientX - touchStartX;
          const dy = touch.clientY - touchStartY;
          const elapsed = Date.now() - touchStartTime;

          if (elapsed < 600 && Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            step(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));
    modal.addEventListener('click', (event) => {
      if (event.target === modal) close();
    });
    modal.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        close();
      } else if (event.key === 'ArrowLeft' && document.activeElement !== videoEl) {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight' && document.activeElement !== videoEl) {
        event.preventDefault();
        step(1);
      } else {
        trapModalFocus(modal, event);
      }
    });

    return {
      open,
      isOpen: () => !modal.hidden && modal.classList.contains('is-open'),
      onVisibilityChange: (fn) => {
        if (typeof fn === 'function') visibilityListeners.push(fn);
      }
    };
  }

  // Chapter 02: Social Media Brand-Feed Switcher
  function initSocialSwitcher(lightbox) {
    const tabs = Array.from(document.querySelectorAll('.social-tab'));
    const panel = document.getElementById('social-panel');
    const panelMeta = panel ? panel.querySelector('.social-panel-meta') : null;
    const kickerEl = document.getElementById('social-brand-kicker');
    const titleEl = document.getElementById('social-brand-title');
    const summaryEl = document.getElementById('social-brand-summary');
    const liveStatus = document.getElementById('social-live-status');
    const phoneTrigger = document.getElementById('social-phone-trigger');
    const phoneImg = document.getElementById('social-phone-img');
    const phoneVideo = document.getElementById('social-phone-video');
    const phoneBadge = document.getElementById('social-phone-badge');
    const phoneLabel = document.getElementById('social-phone-label');
    const phoneMeta = document.getElementById('social-phone-meta');
    const motionToggleBtn = document.getElementById('social-motion-toggle');
    const feedGrid = document.getElementById('social-feed-grid');
    if (!tabs.length || !panel || !feedGrid) return;

    let activeBrandKey = 'moodcha';
    let motionPaused = prefersReducedMotion();
    let isSocialVisible = true;
    let feedSwitchTimer = null;

    const triggerFeedTransition = () => {
      if (prefersReducedMotion()) {
        panel.classList.remove('is-switching');
        return;
      }
      if (feedSwitchTimer) {
        clearTimeout(feedSwitchTimer);
        feedSwitchTimer = null;
      }
      panel.classList.remove('is-switching');
      requestAnimationFrame(() => {
        panel.classList.add('is-switching');
        feedSwitchTimer = window.setTimeout(() => {
          panel.classList.remove('is-switching');
          feedSwitchTimer = null;
        }, 210);
      });
    };

    const getBrandPhoneMedia = (brand) => {
      if (brand.phonePreview) {
        return brand.phonePreview;
      }
      return {
        type: 'image',
        src: `${brand.folder}/phone-preview.jpg`,
        fileLabel: 'phone-preview.jpg',
        title: `${brand.title} - Phone Screen Preview`,
        alt: `Phone screen preview of ${brand.title} Instagram feed`,
        meta: `${brand.folder}/phone-preview.jpg (900 x 1600 px)`,
        ratio: '9/16',
        width: 900,
        height: 1600
      };
    };

    const getBrandPosts = (brand) => {
      if (Array.isArray(brand.posts) && brand.posts.length) {
        return brand.posts;
      }
      const list = [];
      for (let i = 1; i <= 9; i += 1) {
        list.push({
          type: 'image',
          src: `${brand.folder}/post-${i}.jpg`,
          fileLabel: `post-${i}.jpg`,
          title: `${brand.title} - Feed Post 0${i}`,
          alt: `${brand.title} Instagram post ${i}`,
          meta: `${brand.folder}/post-${i}.jpg (1080 x 1080 px)`,
          ratio: '1/1',
          width: 1080,
          height: 1080
        });
      }
      return list;
    };

    const buildBrandLightboxList = (brandKey) => {
      const brand = SOCIAL_BRANDS[brandKey];
      return [getBrandPhoneMedia(brand), ...getBrandPosts(brand)];
    };

    const updateMotionToggleUi = (hasMotion) => {
      if (!motionToggleBtn) return;
      motionToggleBtn.hidden = !hasMotion;
      motionToggleBtn.setAttribute('aria-pressed', String(motionPaused));
      motionToggleBtn.textContent = motionPaused ? 'Play motion' : 'Pause motion';
    };

    const syncMotionPreviews = () => {
      const activeVideos = Array.from(panel.querySelectorAll('video:not([hidden])'));
      updateMotionToggleUi(activeVideos.length > 0);
      const shouldPlay = !motionPaused && isSocialVisible && !lightbox.isOpen();

      activeVideos.forEach((video) => {
        video.muted = true;
        video.defaultMuted = true;
        if (shouldPlay) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    };

    if ('IntersectionObserver' in window) {
      const visibilityObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === panel) {
              isSocialVisible = entry.isIntersecting;
              syncMotionPreviews();
            }
          });
        },
        { threshold: 0.1 }
      );
      visibilityObserver.observe(panel);
    }

    lightbox.onVisibilityChange(() => {
      syncMotionPreviews();
    });

    if (motionToggleBtn) {
      motionToggleBtn.addEventListener('click', () => {
        motionPaused = !motionPaused;
        syncMotionPreviews();
      });
    }

    const selectBrand = (brandKey, focusTab = false, announce = true) => {
      const brand = SOCIAL_BRANDS[brandKey];
      if (!brand) return;
      activeBrandKey = brandKey;

      tabs.forEach((tab) => {
        const isCurrent = tab.getAttribute('data-brand') === brandKey;
        tab.classList.toggle('is-active', isCurrent);
        tab.setAttribute('aria-selected', String(isCurrent));
        tab.setAttribute('tabindex', isCurrent ? '0' : '-1');
        if (isCurrent) {
          panel.setAttribute('aria-labelledby', tab.id);
          if (focusTab) tab.focus();
        }
      });

      kickerEl.textContent = brand.kicker;
      titleEl.textContent = brand.title;
      const hasSummary = Boolean(brand.summary && brand.summary.trim());
      summaryEl.textContent = hasSummary ? brand.summary : '';
      summaryEl.hidden = !hasSummary;
      if (panelMeta) {
        panelMeta.classList.toggle('has-summary', hasSummary);
      }
      if (announce && liveStatus) {
        liveStatus.textContent = `Showing Instagram feed for ${brand.title}.`;
      }

      const phoneData = getBrandPhoneMedia(brand);
      const phoneSlot = phoneTrigger.querySelector('.media-slot');
      phoneSlot.className = `media-slot ${brand.toneClass}`;
      phoneSlot.setAttribute('data-ratio', phoneData.ratio || '9/16');

      if (phoneData.type === 'video' && phoneVideo) {
        phoneImg.hidden = true;
        phoneImg.removeAttribute('src');

        phoneVideo.hidden = false;
        phoneVideo.muted = true;
        phoneVideo.defaultMuted = true;
        phoneVideo.loop = true;
        phoneVideo.playsInline = true;
        phoneVideo.src = phoneData.src;
        phoneVideo.width = phoneData.width || 1440;
        phoneVideo.height = phoneData.height || 1920;
        phoneVideo.setAttribute('aria-label', phoneData.alt);
        phoneVideo.load();
        if (phoneBadge) phoneBadge.hidden = false;
      } else {
        if (phoneVideo) {
          phoneVideo.pause();
          phoneVideo.removeAttribute('src');
          phoneVideo.load();
          phoneVideo.hidden = true;
        }
        if (phoneBadge) phoneBadge.hidden = true;

        phoneImg.hidden = false;
        phoneImg.src = phoneData.src;
        phoneImg.alt = phoneData.alt;
        phoneImg.width = phoneData.width || 900;
        phoneImg.height = phoneData.height || 1600;
      }

      phoneLabel.textContent = `${brand.title} IG View`;
      const phoneRatioLabel = phoneData.ratio ? phoneData.ratio.replace('/', ':') : '9:16';
      phoneMeta.textContent = `${brand.folder}/${phoneData.fileLabel} · ${phoneRatioLabel}`;
      phoneTrigger.setAttribute('aria-label', `Enlarge ${brand.title} phone preview`);

      const posts = getBrandPosts(brand);
      feedGrid.querySelectorAll('video').forEach((oldVideo) => {
        oldVideo.pause();
        oldVideo.removeAttribute('src');
        oldVideo.load();
      });
      feedGrid.replaceChildren();
      posts.forEach((postData, index) => {
        const postNumber = index + 1;
        const tileBtn = document.createElement('button');
        tileBtn.type = 'button';
        tileBtn.className = 'feed-tile';
        tileBtn.dataset.lightboxIndex = String(postNumber);
        tileBtn.setAttribute('aria-label', `Open ${postData.title}`);

        const slot = document.createElement('div');
        slot.className = `media-slot ${brand.toneClass}`;
        slot.setAttribute('data-ratio', postData.ratio || '1/1');

        if (postData.type === 'video') {
          const video = document.createElement('video');
          video.src = postData.src;
          video.width = postData.width || 1440;
          video.height = postData.height || 1920;
          video.muted = true;
          video.defaultMuted = true;
          video.loop = true;
          video.playsInline = true;
          video.preload = 'metadata';
          video.setAttribute('aria-label', postData.alt);

          const badge = document.createElement('span');
          badge.className = 'media-badge';
          badge.setAttribute('aria-hidden', 'true');
          badge.textContent = 'MP4';

          slot.append(video, badge);
        } else {
          const img = document.createElement('img');
          img.src = postData.src;
          img.alt = postData.alt;
          img.width = postData.width || 1080;
          img.height = postData.height || 1080;
          img.loading = 'lazy';
          slot.appendChild(img);
        }

        const guide = document.createElement('div');
        guide.className = 'slot-guide slot-guide-compact';
        guide.setAttribute('aria-hidden', 'true');

        const code = document.createElement('span');
        code.className = 'slot-code';
        code.textContent = `POST 0${postNumber}`;

        const meta = document.createElement('span');
        meta.className = 'slot-meta';
        meta.textContent = postData.fileLabel;

        guide.append(code, meta);
        slot.appendChild(guide);
        tileBtn.appendChild(slot);

        tileBtn.addEventListener('click', () => {
          lightbox.open(buildBrandLightboxList(activeBrandKey), postNumber, tileBtn);
        });

        feedGrid.appendChild(tileBtn);
      });

      hydrateMediaSlots(panel);
      syncMotionPreviews();
      if (announce) {
        triggerFeedTransition();
      }
    };

    phoneTrigger.addEventListener('click', () => {
      lightbox.open(buildBrandLightboxList(activeBrandKey), 0, phoneTrigger);
    });

    selectBrand('moodcha', false, false);

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        selectBrand(tab.getAttribute('data-brand'));
      });

      tab.addEventListener('keydown', (event) => {
        let nextIdx = null;
        if (event.key === 'ArrowRight') {
          nextIdx = (index + 1) % tabs.length;
        } else if (event.key === 'ArrowLeft') {
          nextIdx = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === 'Home') {
          nextIdx = 0;
        } else if (event.key === 'End') {
          nextIdx = tabs.length - 1;
        }
        if (nextIdx !== null) {
          event.preventDefault();
          selectBrand(tabs[nextIdx].getAttribute('data-brand'), true);
        }
      });
    });
  }

  // Chapter 03: Poster Filter & Lightbox Triggers
  function initPosterWall(lightbox) {
    const posterGrid = document.getElementById('poster-grid');
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const posterItems = Array.from(document.querySelectorAll('.poster-item'));
    const countStatus = document.getElementById('poster-count-status');
    const emptyBox = document.getElementById('poster-empty');
    const resetBtn = document.getElementById('reset-poster-filter');
    if (!filterButtons.length || !posterItems.length) return;

    let filterAnimTimer = null;

    const triggerFilterTransition = () => {
      if (!posterGrid) return;
      if (prefersReducedMotion()) {
        posterGrid.classList.remove('is-filtering');
        return;
      }
      if (filterAnimTimer) {
        clearTimeout(filterAnimTimer);
        filterAnimTimer = null;
      }
      posterGrid.classList.remove('is-filtering');
      requestAnimationFrame(() => {
        posterGrid.classList.add('is-filtering');
        filterAnimTimer = window.setTimeout(() => {
          posterGrid.classList.remove('is-filtering');
          filterAnimTimer = null;
        }, 210);
      });
    };

    const applyFilter = (filter, animate = true) => {
      let visibleCount = 0;

      filterButtons.forEach((btn) => {
        const active = btn.getAttribute('data-filter') === filter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      posterItems.forEach((item) => {
        const cat = item.getAttribute('data-category');
        const matches = filter === 'all' || cat === filter;
        item.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (countStatus) {
        countStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'poster' : 'posters'}`;
      }
      if (emptyBox) {
        emptyBox.hidden = visibleCount > 0;
      }
      if (animate) {
        triggerFilterTransition();
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-filter'), true);
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => applyFilter('all', true));
    }

    posterItems.forEach((item) => {
      item.addEventListener('click', () => {
        const visibleButtons = posterItems.filter((el) => !el.hidden);
        const visibleData = visibleButtons.map((el) => POSTERS[Number(el.getAttribute('data-poster-index'))]);
        const startIdx = visibleButtons.indexOf(item);
        lightbox.open(visibleData, startIdx, item);
      });
    });
  }

  // Section 05: Contact Brief Form Validation & Copy Helper
  function initBriefForm() {
    const form = document.getElementById('brief-form');
    const nameInput = document.getElementById('client-name');
    const emailInput = document.getElementById('client-email');
    const serviceSelect = document.getElementById('project-service');
    const notesInput = document.getElementById('project-notes');
    const submitBtn = document.getElementById('brief-submit-btn');
    const loadingStatus = document.getElementById('form-loading-status');
    const resultBox = document.getElementById('brief-result');
    const summaryText = document.getElementById('brief-summary-text');
    const copyBtn = document.getElementById('copy-brief-btn');
    const whatsappLink = document.getElementById('whatsapp-brief-link');
    const resetBtn = document.getElementById('reset-brief-btn');
    const copyFeedback = document.getElementById('copy-feedback');
    if (!form) return;

    const errorEls = {
      name: document.getElementById('error-name'),
      email: document.getElementById('error-email'),
      notes: document.getElementById('error-notes')
    };

    const setFieldError = (input, key, message) => {
      errorEls[key].textContent = message;
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    let copyFeedbackTimer = null;
    let copyBtnResetTimer = null;

    const resetCopyButtonState = () => {
      if (copyBtnResetTimer) {
        clearTimeout(copyBtnResetTimer);
        copyBtnResetTimer = null;
      }
      copyBtn.classList.remove('is-copied');
      copyBtn.textContent = 'Copy Brief Summary';
    };

    const setCopyFeedback = (message, isError = false) => {
      if (copyFeedbackTimer) {
        clearTimeout(copyFeedbackTimer);
        copyFeedbackTimer = null;
      }
      copyFeedback.classList.remove('is-animating');
      copyFeedback.textContent = message;
      copyFeedback.classList.toggle('is-error', isError);
      if (message && !prefersReducedMotion()) {
        requestAnimationFrame(() => {
          copyFeedback.classList.add('is-animating');
          copyFeedbackTimer = window.setTimeout(() => {
            copyFeedback.classList.remove('is-animating');
            copyFeedbackTimer = null;
          }, 200);
        });
      }
    };

    const fallbackCopyText = (text) => {
      const temp = document.createElement('textarea');
      temp.value = text;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.top = '-9999px';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.focus();
      temp.select();
      temp.setSelectionRange(0, text.length);

      let copied = false;
      try {
        copied = document.execCommand('copy') === true;
      } catch {
        copied = false;
      }
      temp.remove();
      copyBtn.focus();
      return copied;
    };

    const validate = () => {
      let firstInvalid = null;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const notesVal = notesInput.value.trim();

      if (!nameVal) {
        setFieldError(nameInput, 'name', 'Please enter your name or brand name.');
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, 'name', '');
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailPattern.test(emailVal)) {
        setFieldError(emailInput, 'email', 'Please enter a valid email address.');
        firstInvalid = firstInvalid || emailInput;
      } else {
        setFieldError(emailInput, 'email', '');
      }

      if (notesVal.length < 8) {
        setFieldError(notesInput, 'notes', 'Please write a project summary of at least 8 characters.');
        firstInvalid = firstInvalid || notesInput;
      } else {
        setFieldError(notesInput, 'notes', '');
      }

      if (firstInvalid) {
        loadingStatus.textContent = 'Please check the highlighted form fields.';
        firstInvalid.focus();
        return false;
      }
      loadingStatus.textContent = '';
      return true;
    };

    [
      [nameInput, 'name'],
      [emailInput, 'email'],
      [notesInput, 'notes']
    ].forEach(([inputEl, key]) => {
      inputEl.addEventListener('input', () => {
        if (inputEl.getAttribute('aria-invalid') === 'true') {
          setFieldError(inputEl, key, '');
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validate()) return;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const serviceVal = serviceSelect.value;
      const notesVal = notesInput.value.trim();

      const formatted = [
        'Hello Mustofa, I would like to discuss a project.',
        '',
        `Name / Brand: ${nameVal}`,
        `Email: ${emailVal}`,
        `Service Type: ${serviceVal}`,
        'Project Brief:',
        notesVal
      ].join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatted)}`;

      summaryText.textContent = formatted;
      if (whatsappLink) {
        whatsappLink.href = waUrl;
      }

      form.hidden = true;
      resultBox.hidden = false;
      setCopyFeedback('', false);
      loadingStatus.textContent = '';
      submitBtn.disabled = false;

      if (whatsappLink) {
        whatsappLink.focus();
      } else {
        copyBtn.focus();
      }

      // Open synchronously inside the submit user gesture so desktop and mobile browsers allow it
      const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (!popup) {
        setCopyFeedback('Browser blocked the new tab. Tap "Open WhatsApp Draft" or copy the summary below.', true);
      }
    });

    copyBtn.addEventListener('click', async () => {
      const text = summaryText.textContent;
      let copied = false;

      if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        copied = fallbackCopyText(text);
      }

      if (copied) {
        resetCopyButtonState();
        copyBtn.classList.add('is-copied');
        copyBtn.textContent = 'Copied';
        copyBtnResetTimer = window.setTimeout(() => {
          resetCopyButtonState();
        }, 2200);
        setCopyFeedback('Brief summary copied to clipboard.', false);
      } else {
        resetCopyButtonState();
        setCopyFeedback('Automatic copy failed. Select and copy the summary text above manually.', true);
      }
    });

    resetBtn.addEventListener('click', () => {
      form.reset();
      setFieldError(nameInput, 'name', '');
      setFieldError(emailInput, 'email', '');
      setFieldError(notesInput, 'notes', '');
      loadingStatus.textContent = '';
      resetCopyButtonState();
      setCopyFeedback('', false);
      resultBox.hidden = true;
      form.hidden = false;
      nameInput.focus();
    });
  }

  // Reveal sections smoothly while respecting reduced motion
  function initScrollReveal() {
    const sections = document.querySelectorAll('.reveal');
    if (!sections.length) return;

    const reduced = prefersReducedMotion();
    if (reduced || !('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  document.addEventListener('DOMContentLoaded', () => {
    hydrateMediaSlots(document);
    initNavigation();
    initNavScrollSpy();
    initCaseStudyModal();
    const lightbox = createLightboxController();
    initSocialSwitcher(lightbox);
    initPosterWall(lightbox);
    initBriefForm();
    initScrollReveal();
  });
})();
