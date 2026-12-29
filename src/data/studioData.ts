export const STUDIO = {
  name: 'The Cadd Copy',
  descriptor: 'Interior Designer & CAD Printing Center',
  tagline: 'Architectural & Civil CAD Plotting · Interior Design · Teynampet, Chennai',
  phoneDisplay: '044 2433 6023',
  phoneHref: 'tel:04424336023',
  hours: 'Open · Closes 10 PM',
  addressShort: 'New No. 43, Elango Salai, Subbarayan Nagar, Teynampet',
  addressFull:
    'Shop No. New No. 43, Elango Salai, Subbarayan Nagar, Teynampet, Chennai, Tamil Nadu 600018',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shop+No.+New+No.+43,+Elango+Salai,+Subbarayan+Nagar,+Teynampet,+Chennai,+Tamil+Nadu+600018',
  rating: 4.4,
  reviewCount: 11,
} as const;

export type InquiryRequirement =
  | 'Civil Construction Drawing Prints (A0/A1/A2)'
  | 'CAD Plotting & Blueprinting'
  | 'Interior Design Consultation'
  | 'Bulk Commercial Printing';

export const INQUIRY_REQUIREMENTS: InquiryRequirement[] = [
  'Civil Construction Drawing Prints (A0/A1/A2)',
  'CAD Plotting & Blueprinting',
  'Interior Design Consultation',
  'Bulk Commercial Printing',
];

export type PaperSizeOption = 'A0' | 'A1' | 'A2' | 'A3' | 'Mixed Set' | 'Consultation';

export interface SheetSpec {
  code: 'A0' | 'A1' | 'A2' | 'A3';
  dimensionsMm: string;
  typicalUse: string;
  ratioW: number;
  ratioH: number;
}

export const ISO_SHEET_SPECS: SheetSpec[] = [
  {
    code: 'A0',
    dimensionsMm: '841 × 1189 mm',
    typicalUse: 'Master site layouts & municipal submissions',
    ratioW: 84,
    ratioH: 119,
  },
  {
    code: 'A1',
    dimensionsMm: '594 × 841 mm',
    typicalUse: 'Structural plans & elevation sheets',
    ratioW: 59,
    ratioH: 84,
  },
  {
    code: 'A2',
    dimensionsMm: '420 × 594 mm',
    typicalUse: 'Working drawings & interior detail sets',
    ratioW: 42,
    ratioH: 59,
  },
  {
    code: 'A3',
    dimensionsMm: '297 × 420 mm',
    typicalUse: 'Check prints & client presentation binders',
    ratioW: 30,
    ratioH: 42,
  },
];

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  meta: string;
  mapsToRequirement: InquiryRequirement;
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Civil & Construction Drawing Prints',
    description:
      'High-accuracy large-format plotting and printing for civil engineering blueprints, structural layouts, and site plans.',
    meta: 'A0 · A1 · A2 · A3 Large Format',
    mapsToRequirement: 'Civil Construction Drawing Prints (A0/A1/A2)',
    ctaLabel: 'Request Drawing Print',
  },
  {
    index: '02',
    title: 'Architectural & Interior Design',
    description:
      'Space planning, CAD drafting, and interior design services tailored for residential and commercial projects in Chennai.',
    meta: 'Residential & Commercial Projects',
    mapsToRequirement: 'Interior Design Consultation',
    ctaLabel: 'Book Consultation',
  },
  {
    index: '03',
    title: 'Rapid Turnaround & Economical Rates',
    description:
      'Fast service engineered for tight construction deadlines with highly competitive, budget-friendly printing rates.',
    meta: 'Open Daily · Until 10 PM',
    mapsToRequirement: 'Bulk Commercial Printing',
    ctaLabel: 'Estimate Bulk Job',
  },
];

export interface PhotoSlotSpec {
  id: string;
  slotCode: string;
  label: string;
  caption: string;
  aspectClass: string;
  recommendedRatio: string;
  spanClass: string;
}

export const CLIENT_WORK_SLOTS: PhotoSlotSpec[] = [
  {
    id: 'slot-01',
    slotCode: 'Frame 01',
    label: 'Completed Interior Space',
    caption: 'Drop in a finished residential or commercial interior photograph from the studio.',
    aspectClass: 'aspect-[16/9]',
    recommendedRatio: '16:9 Landscape',
    spanClass: 'lg:col-span-7',
  },
  {
    id: 'slot-02',
    slotCode: 'Frame 02',
    label: 'Large-Format CAD Plot',
    caption: 'Drop in a photograph of a fresh A0 or A1 CAD plot output on the drafting table.',
    aspectClass: 'aspect-[4/3]',
    recommendedRatio: '4:3 Landscape',
    spanClass: 'lg:col-span-5',
  },
  {
    id: 'slot-03',
    slotCode: 'Frame 03',
    label: 'Civil Blueprint Sample',
    caption: 'Drop in a close-up photo showing line weight clarity on structural or site drawings.',
    aspectClass: 'aspect-[4/3]',
    recommendedRatio: '4:3 Landscape',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'slot-04',
    slotCode: 'Frame 04',
    label: 'Rolled Drawing Sets',
    caption: 'Drop in a studio photograph of prepared bulk construction drawing sets ready for pickup.',
    aspectClass: 'aspect-[4/3]',
    recommendedRatio: '4:3 Landscape',
    spanClass: 'lg:col-span-4',
  },
  {
    id: 'slot-05',
    slotCode: 'Frame 05',
    label: 'Interior Drafting & Layout',
    caption: 'Drop in a space planning layout or executed interior elevation detail photograph.',
    aspectClass: 'aspect-[4/3]',
    recommendedRatio: '4:3 Landscape',
    spanClass: 'lg:col-span-4',
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  badge?: string;
  rating: number;
  timeAgo: string;
  quote?: string;
}

export const WRITTEN_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'raja sekar',
    badge: 'Local Guide',
    rating: 5,
    timeAgo: '5 years ago',
    quote: 'Cadd copy center good services for civil construction drawings prints',
  },
  {
    id: 'rev-2',
    author: 'DINESH MA',
    badge: 'Local Guide',
    rating: 5,
    timeAgo: '6 years ago',
    quote: 'Quick service and Printing rate is very very cheap compared to others.',
  },
  {
    id: 'rev-3',
    author: 'M.K Prabhu',
    rating: 5,
    timeAgo: '10 months ago',
    quote: 'Quick service and Printing rate is very very cheap compared to others. Shop',
  },
];

export const RATING_ONLY_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-4',
    author: 'kapil poovannan',
    badge: 'Local Guide',
    rating: 5,
    timeAgo: '2 years ago',
  },
  {
    id: 'rev-5',
    author: 'Sudheendra NK',
    badge: 'Local Guide',
    rating: 5,
    timeAgo: '4 years ago',
  },
];
