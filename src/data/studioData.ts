export type PortfolioCategory =
  | 'All'
  | 'Exterior Elevation'
  | 'Living & Staircase'
  | 'Modular Kitchen'
  | 'Wardrobes';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  image: string;
  alt: string;
  caption: string;
  materialHighlight: string;
  siteLocation: string;
  executionStage: string;
  focalCrop: string;
}

export interface StudioPrincipal {
  name: string;
  role: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappUrl: string;
}

export const STUDIO_PRINCIPALS: StudioPrincipal[] = [
  {
    name: 'Tanu Jain',
    role: 'Principal Architect & Design Lead',
    phoneDisplay: '+91 98122 91504',
    phoneRaw: '+919812291504',
    whatsappUrl: 'https://wa.me/919812291504',
  },
  {
    name: 'Vinit Jain',
    role: 'Principal — Civil Execution & Turnkey Projects',
    phoneDisplay: '+91 78140 86802',
    phoneRaw: '+917814086802',
    whatsappUrl: 'https://wa.me/917814086802',
  },
];

export const HERO_WHATSAPP_URL =
  'https://wa.me/919812291504?text=' +
  encodeURIComponent(
    'Hello Tanu & Vinit (Frame & Finish), I visited your studio website and would like to discuss a residential architecture/construction project.'
  );

export const TRUST_METRICS = [
  {
    index: '01',
    title: 'End-to-End Accountability',
    detail: 'Civil Structure, Architectural Drawings, and Turnkey Interiors unified under one contract.',
  },
  {
    index: '02',
    title: '100% Vastu-Compliant Planning',
    detail: 'Harmonious spatial layouts tailored to plot orientation, daylight, and family rituals.',
  },
  {
    index: '03',
    title: 'Branded Material Transparency',
    detail: 'Open Bill of Quantities (BOQ) specifying steel, cement, hardware, and sanitary grades.',
  },
  {
    index: '04',
    title: 'On-Site Engineering Supervision',
    detail: 'Direct principal oversight from structural piling and curing to final paint handover.',
  },
];

export const SERVICES = [
  {
    index: '01',
    title: 'Turnkey Residential Construction',
    subtitle: 'Grey Structure to Key Handover',
    description:
      'Complete civil execution engineered for Uttarakhand soil and seismic zones, covering deep structural piling, M25/M30 RCC framing, brickwork, terrace waterproofing, concealed MEP rough-ins, and weatherproof exterior finishes.',
    deliverables: [
      'Deep structural foundation & seismic-grade RCC frame',
      'Polymer-modified waterproofing & concealed MEP conduits',
      'Exterior elevation cladding, soffits & MS metalwork',
    ],
  },
  {
    index: '02',
    title: 'Architectural & Vastu Space Planning',
    subtitle: '2D Layouts, Structural Drawings & 3D Elevations',
    description:
      'Bespoke residential planning aligned with Vastu principles and local Haridwar/Uttarakhand development bylaws—ensuring cross-ventilation, zero wasted corridor space, and timeless contemporary proportions.',
    deliverables: [
      'Vastu-aligned floor plans & furniture layout zoning',
      'Detailed structural, electrical & plumbing working drawings',
      'Photorealistic 3D contemporary front elevation modeling',
    ],
  },
  {
    index: '03',
    title: 'Bespoke Modular & Interior Execution',
    subtitle: 'Factory-Finish Cabinetry & Custom Architectural Details',
    description:
      'Precision-crafted interiors executed by our dedicated carpentry, metal fabrication, and tiling teams—featuring handleless matte modular kitchens, floor-to-ceiling wardrobes, and cantilevered architectural staircases.',
    deliverables: [
      'HDHMR/BWR matte handleless modular kitchens & quartz counters',
      'Floor-to-ceiling wardrobes with anodized profile handles',
      'Floating monolithic staircases, false ceilings & vitrified tiling',
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'panchayanpur-facade-primary',
    title: 'Contemporary G+1 + Pergola & Mumty Facade',
    category: 'Exterior Elevation',
    image: '/assets/aistudio/4451056f-ebee-41dc-8e99-0e84aefc98ad_033adb06.jpg',
    alt: 'Contemporary G+1 residence with terrace pergola and mumty for water tank and solar in Panchayanpur, Haridwar featuring dual-tone grey and white facade, cantilevered balconies, wood-finish soffits, and MS vertical railings',
    caption:
      'G+1 residence topped with a double-height terrace pergola and mumty for overhead water tank & solar panels—finished in charcoal grey and crisp white with timber soffits and MS railings.',
    materialHighlight: 'Weatherproof texture plaster · WPC timber soffits · Powder-coated MS railings',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Exterior Finishing & Elevation Cladding',
    focalCrop: 'object-[50%_18%]',
  },
  {
    id: 'panchayanpur-staircase',
    title: 'Cantilevered Floating Staircase',
    category: 'Living & Staircase',
    image: '/assets/aistudio/1000401867_c41e9bdc.jpg',
    alt: 'Minimalist white monolithic cantilevered floating staircase with vertical bronze-brown steel balusters in Panchayanpur',
    caption:
      'Monolithic white cantilevered RCC treads anchored deep into the structural spine, paired with slender bronze-brown vertical steel balusters.',
    materialHighlight: 'Structural cantilevered RCC · Satin bronze MS balusters · Flush skirting',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Staircase Balustrade & Wall Primer Stage',
    focalCrop: 'object-[50%_28%]',
  },
  {
    id: 'panchayanpur-kitchen-front',
    title: 'Matte Grey Handleless Modular Kitchen',
    category: 'Modular Kitchen',
    image: '/assets/aistudio/0454583e-3f1f-47b0-bd65-ea9b5390050a_69ad95ab.jpg',
    alt: 'Handleless matte grey modular kitchen with fluted vertical backsplash tiles and light quartz countertop in Panchayanpur',
    caption:
      'Clean G-profile handleless matte grey cabinetry paired with tactile fluted vertical ceramic backsplash tiles and a seamless light quartz worktop.',
    materialHighlight: 'BWR marine ply & acrylic matte · Fluted ceramic dado · White engineered quartz',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Cabinet Alignment & Chimney Integration',
    focalCrop: 'object-[50%_26%]',
  },
  {
    id: 'panchayanpur-wardrobes',
    title: 'Full-Height Floor-to-Ceiling Wardrobes',
    category: 'Wardrobes',
    image: '/assets/aistudio/15bd86e1-eaf2-45a0-93cd-13b1827463ba_43e21969.jpg',
    alt: 'Floor-to-ceiling matte off-white wardrobes with full-height black vertical profile handles in Panchayanpur',
    caption:
      'Floor-to-ceiling matte off-white laminate shutters eliminating dust lofts, accented with long anodized matte-black vertical profile handles.',
    materialHighlight: 'HDHMR core · Anti-fingerprint matte laminate · Soft-close concealed hinges',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Pre-Handover Hardware & Peel-Film Inspection',
    focalCrop: 'object-[50%_24%]',
  },
  {
    id: 'panchayanpur-kitchen-island',
    title: 'Peninsula Prep Counter & Utility Zone',
    category: 'Modular Kitchen',
    image: '/assets/aistudio/7ddb4711-e932-46bc-b9b0-cae933e6b63c_6c912e0d.jpg',
    alt: 'Angled view of matte grey modular kitchen showing undermount sink, quartz peninsula, and open display shelving',
    caption:
      'Ergonomic L-shaped workflow with an integrated breakfast peninsula, undermount stainless sink, and open tall storage niche.',
    materialHighlight: 'Undermount SS 304 sink · Soft-close tandem drawers · Recessed appliance points',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Plumbing Rough-In & Countertop Sealing',
    focalCrop: 'object-[50%_26%]',
  },
  {
    id: 'panchayanpur-kitchen-wide',
    title: 'Daylit Kitchen Elevation & Drawer Bank',
    category: 'Modular Kitchen',
    image: '/assets/aistudio/59f45830-7e59-4dc2-b1c3-bf78f87bf843_83253e81.jpg',
    alt: 'Diagonal wide view of handleless grey kitchen cabinetry with deep base drawers and natural window light',
    caption:
      'Deep heavy-duty tandem base drawers below a full-width fluted tile backsplash, anchored next to a natural daylight ventilation window.',
    materialHighlight: 'G-profile black aluminum rails · Moisture-sealed carcasses · Fluted tile dado',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Shutter Calibration & Hardware Fitment',
    focalCrop: 'object-[50%_24%]',
  },
  {
    id: 'panchayanpur-facade-detail',
    title: 'Terrace Pergola, Mumty & Gate Assembly',
    category: 'Exterior Elevation',
    image: '/assets/aistudio/13331f0c-1f40-49a2-b7d2-fb5eecea536e_daed32f3.jpg',
    alt: 'Active exterior painting and wood-finish main gate installation at the G+1 plus terrace pergola and mumty Panchayanpur residence',
    caption:
      'On-site finishing of the G+1 facade, terrace pergola & mumty utility block (water tank & solar ready), custom timber-tone MS gate, and stone-clad planter wall.',
    materialHighlight: 'Custom MS + timber-tone main gate · Exterior acrylic emulsion · Granite driveway ramp',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Active Exterior Paint & Gate Alignment',
    focalCrop: 'object-[50%_22%]',
  },
  {
    id: 'panchayanpur-wood-alcove',
    title: 'Warm Wood-Veneer Alcove & Base Console',
    category: 'Wardrobes',
    image: '/assets/aistudio/1000401864_bf84906e.jpg',
    alt: 'Custom warm wood-grain panelled alcove above crisp off-white lower storage cabinets',
    caption:
      'Custom-panelled vertical wood-grain alcove paired with flush off-white base cabinetry, edge-banded for clean shadow lines.',
    materialHighlight: '2mm PVC edge banding · Warm teak laminate panelling · Concealed LED wiring point',
    siteLocation: 'Panchayanpur, Haridwar',
    executionStage: 'Joinery & Edge-Banding Execution',
    focalCrop: 'object-[50%_22%]',
  },
];

export const SITE_STANDARDS = [
  {
    category: 'Structure & Concrete',
    spec: 'Fe-550D TMT reinforcement steel, M25/M30 grade concrete, anti-termite soil treatment, and systematic 14-day curing schedules.',
  },
  {
    category: 'Waterproofing & Plumbing',
    spec: 'Two-coat crystalline/elastomeric terrace & sunken-slab waterproofing with pressure-tested CPVC & SWR drainage lines.',
  },
  {
    category: 'Cabinetry & Hardware',
    spec: '18mm BWR grade marine ply & HDHMR boards with zero-bubble laminate pressing, 2mm edge banding, and soft-close channels.',
  },
  {
    category: 'Open BOQ & Site Logs',
    spec: 'Every brand, batch, and measurement is locked in your itemized Bill of Quantities—backed by GPS-verified site progress photos.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Site Visit & Plot Analysis',
    summary:
      'On-ground evaluation of plot dimensions, soil bearing condition, solar orientation, Vastu alignment, and local Haridwar/Uttarakhand bylaws.',
  },
  {
    step: '02',
    title: 'Concept & 3D Visualization',
    summary:
      'Iterative 2D Vastu floor plans followed by contemporary 3D front elevation renders and interior mood boards before a single brick is laid.',
  },
  {
    step: '03',
    title: 'Transparent BOQ & Material Locking',
    summary:
      'Clear item-by-item Bill of Quantities locking cement, steel, tile, sanitary, and cabinetry specifications—no hidden variations mid-project.',
  },
  {
    step: '04',
    title: 'Supervised Civil & Interior Execution',
    summary:
      'Dedicated site engineering oversight with regular photo and video progress logs sent directly to you, even if you reside out of station.',
  },
  {
    step: '05',
    title: 'Quality Check & Key Handover',
    summary:
      'Multi-point plumbing pressure test, electrical load check, cabinetry alignment sign-off, and complete handover of as-built drawings.',
  },
];

export const SERVICE_NEED_OPTIONS = [
  'Turnkey House Construction',
  'Architectural & 3D Design',
  'Full Home Interiors',
  'Renovation',
] as const;

export type ServiceNeed = (typeof SERVICE_NEED_OPTIONS)[number];

export const LOCATION_OPTIONS = [
  'Haridwar',
  'Panchayanpur',
  'Roorkee',
  'Rishikesh',
  'Dehradun',
  'NCR (Design Consultation)',
  'Other',
] as const;

export const FLOOR_OPTIONS = ['G', 'G+1', 'G+2', 'Duplex'] as const;

export const TIMELINE_OPTIONS = [
  'Immediately',
  'Within 1–3 Months',
  'Just Exploring',
] as const;
