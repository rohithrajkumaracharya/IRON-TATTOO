import phoenixImg from '../assets/images/hero_phoenix_tattoo_1798717078863.jpg';
import compassImg from '../assets/images/hero_compass_tattoo_1798717080724.jpg';
import portraitImg from '../assets/images/hero_portrait_tattoo_1798717079248.jpg';
import snakeSkullImg from '../assets/images/hero_snake_skull_1798717080378.jpg';
import ravenFloralImg from '../assets/images/hero_raven_floral_1798717080402.jpg';
import studioSessionImg from '../assets/images/studio_session_editorial_1798717081074.jpg';
import type { GalleryCategory, TattooArtwork } from '../utils/booking';

export const STUDIO = {
  firstName: 'Iron',
  secondName: 'Raven',
  shortName: 'Iron Raven',
  fullName: 'Iron Raven Tattoo Studio',
  uppercaseName: 'IRON RAVEN',
  city: 'Pune',
  neighborhood: 'Koregaon Park',
  neighborhoodCity: 'Koregaon Park, Pune',
  address:
    'No. 14, Lane 6, North Main Rd, Liberty Phase 2, Koregaon Park, Pune, Maharashtra 411001.',
  mapsQuery:
    'No. 14, Lane 6, North Main Rd, Liberty Phase 2, Koregaon Park, Pune, Maharashtra 411001',
  phoneDisplay: '+91 98200 00419',
  whatsappNumber: '919820000419',
  instagramHandle: '@ironraventattoostudio',
  instagramUrl: 'https://www.instagram.com/ironraventattoostudio/',
  hours: 'Tuesday – Sunday · 11:00 AM – 8:00 PM',
  rating: '5.0',
  reviewCountLabel: 'Based on 1K+ Google reviews',
  sessionStorageIntroKey: 'iron-raven-intro-seen',
  localStorageEnquiriesKey: 'iron-raven-enquiries',
} as const;

export const STUDIO_FEATURE_IMAGE = {
  src: studioSessionImg,
  alt: 'A custom tattoo session inside Iron Raven Tattoo Studio in Koregaon Park, Pune',
};

export interface IntroGreeting {
  text: string;
  lang: string;
  className?: string;
}

export const INTRO_GREETINGS: IntroGreeting[] = [
  { text: 'Hello', lang: 'en' },
  { text: 'नमस्ते', lang: 'hi', className: 'lang-devanagari' },
  { text: 'नमस्कार', lang: 'mr', className: 'lang-devanagari' },
  { text: 'નમસ્તે', lang: 'gu', className: 'lang-gujarati' },
  { text: 'வணக்கம்', lang: 'ta', className: 'lang-tamil' },
  { text: 'నమస్కారం', lang: 'te', className: 'lang-telugu' },
];

export const HERO_FRAMES = [
  { id: 'hero-1', src: compassImg, alt: 'Compass and anchor forearm tattoo', position: 'object-center' },
  { id: 'hero-2', src: snakeSkullImg, alt: 'Skull and coiled serpent forearm tattoo', position: 'object-center' },
  { id: 'hero-3', src: portraitImg, alt: 'Lion and warrior black and grey portrait tattoo', position: 'object-top' },
  { id: 'hero-4', src: phoenixImg, alt: 'Crimson phoenix full sleeve tattoo', position: 'object-[45%_35%]' },
  { id: 'hero-5', src: ravenFloralImg, alt: 'Raven and dark rose branch tattoo', position: 'object-center' },
] as const;

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Realism',
  'Blackwork',
  'Color',
  'Neo-Traditional',
];

export const PORTFOLIO_ARTWORKS: TattooArtwork[] = [
  {
    id: 'phoenix-sleeve',
    title: 'Crimson Phoenix Sleeve',
    alt: 'Red and black phoenix full sleeve tattoo',
    category: 'Color',
    placement: 'Full Sleeve',
    sessions: '3 sessions',
    src: phoenixImg,
    imageClassName: 'object-[45%_30%]',
  },
  {
    id: 'compass-anchor',
    title: 'Maritime Compass & Anchor',
    alt: 'Compass and anchor black and grey forearm tattoo',
    category: 'Realism',
    placement: 'Forearm',
    sessions: '1 session',
    src: compassImg,
    imageClassName: 'object-center',
  },
  {
    id: 'lion-warrior',
    title: 'Lion & Stoic Warrior',
    alt: 'Lion and warrior black and grey portrait tattoo',
    category: 'Realism',
    placement: 'Upper Arm',
    sessions: '2 sessions',
    src: portraitImg,
    imageClassName: 'object-[50%_28%]',
  },
  {
    id: 'raven-roses',
    title: 'Raven & Thorny Roses',
    alt: 'Dark raven perched on crimson rose branch tattoo',
    category: 'Neo-Traditional',
    placement: 'Shoulder & Arm',
    sessions: '2 sessions',
    src: ravenFloralImg,
    imageClassName: 'object-center',
  },
  {
    id: 'serpent-skull',
    title: 'Serpent & Botanical Skull',
    alt: 'Skull and coiled snake blackwork forearm tattoo',
    category: 'Blackwork',
    placement: 'Forearm',
    sessions: '2 sessions',
    src: snakeSkullImg,
    imageClassName: 'object-center',
  },
  {
    id: 'phoenix-feathers',
    title: 'Phoenix Wing Detail',
    alt: 'Close-up crimson phoenix feather shading tattoo',
    category: 'Color',
    placement: 'Upper Arm',
    sessions: 'Detail study',
    src: phoenixImg,
    imageClassName: 'object-[32%_68%] scale-[1.85]',
  },
  {
    id: 'compass-detail',
    title: 'Rope & Anchor Linework',
    alt: 'Close-up stippled anchor and rope forearm tattoo',
    category: 'Blackwork',
    placement: 'Lower Forearm',
    sessions: 'Detail study',
    src: compassImg,
    imageClassName: 'object-[54%_82%] scale-[1.9] contrast-125',
  },
  {
    id: 'warrior-gaze',
    title: 'Studio Session Craft',
    alt: 'Tattoo artist working on fine botanical forearm linework under warm studio light',
    category: 'Realism',
    placement: 'Forearm',
    sessions: 'In progress',
    src: studioSessionImg,
    imageClassName: 'object-[48%_60%] scale-[1.35]',
  },
  {
    id: 'rose-branch',
    title: 'Crimson Blossom Study',
    alt: 'Close-up fine-line muted red rose branch tattoo',
    category: 'Neo-Traditional',
    placement: 'Upper Arm',
    sessions: 'Detail study',
    src: ravenFloralImg,
    imageClassName: 'object-[64%_76%] scale-[1.95]',
  },
  {
    id: 'viper-fangs',
    title: 'Coiled Viper & Ferns',
    alt: 'Close-up dark serpent head and botanical fern tattoo',
    category: 'Blackwork',
    placement: 'Inner Forearm',
    sessions: 'Detail study',
    src: snakeSkullImg,
    imageClassName: 'object-[36%_70%] scale-[1.95] grayscale contrast-125',
  },
];

export const TOP_MARQUEE_ITEMS: TattooArtwork[] = PORTFOLIO_ARTWORKS.slice(0, 6);
export const BOTTOM_MARQUEE_ITEMS: TattooArtwork[] = [
  PORTFOLIO_ARTWORKS[4],
  PORTFOLIO_ARTWORKS[3],
  PORTFOLIO_ARTWORKS[6],
  PORTFOLIO_ARTWORKS[7],
  PORTFOLIO_ARTWORKS[8],
  PORTFOLIO_ARTWORKS[9],
];

export interface ClientReview {
  id: string;
  author: string;
  quote: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    author: 'Tanisha Thakur',
    quote:
      'Absolutely loved my experience here! From the moment I walked in, everyone was so warm, friendly, and welcoming. The artist was incredibly talented, patient, and made sure every little detail was perfect.',
  },
  {
    id: 'rev-2',
    author: 'Prince Ramteke',
    quote:
      "One of the best tattoo experiences I've had! I recently got a 6–7 inch minimal tattoo done at Iron Raven Tattoo, and I must say, I'm extremely happy with the overall experience.",
  },
  {
    id: 'rev-3',
    author: 'Viraj Jangam',
    quote:
      'From the moment I walked in, the vibe was welcoming, super clean, and hygienic. Everything from stencil placement to aftercare guidance was handled with real care.',
  },
];

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    number: '01',
    question: 'How much does a tattoo cost?',
    answer:
      'Tattoo pricing depends on the size, design, placement and level of detail. Share your tattoo idea with us through the consultation drawer or on WhatsApp for a personalised quote.',
  },
  {
    number: '02',
    question: 'Does getting a tattoo hurt?',
    answer:
      'Pain levels vary depending on the placement, size and your individual pain tolerance. Our artists can guide you through what to expect before your session and keep you comfortable throughout.',
  },
  {
    number: '03',
    question: 'How long does a tattoo take to heal?',
    answer:
      'Most tattoos take around 2–4 weeks to heal on the surface, while deeper layers of skin may take longer. Following proper aftercare instructions is essential for healthy healing and maintaining the quality of your tattoo.',
  },
  {
    number: '04',
    question: 'Is getting a tattoo safe and hygienic?',
    answer:
      'Hygiene is an essential part of tattooing. We use single-use sealed needles, hospital-grade sterilisation and fresh barrier film for every client. Feel free to ask our team about safety procedures before your session.',
  },
  {
    number: '05',
    question: 'How do I book a tattoo appointment?',
    answer:
      'Simply use the consultation form or reach out on WhatsApp with your tattoo idea, preferred size and placement. Our team will review your reference and guide you through the next steps.',
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: January 2026',
    paragraphs: [
      `${STUDIO.fullName} collects only the details you voluntarily submit through our consultation request form — including your name, phone number, optional email address, and tattoo or piercing preferences — solely to respond to your enquiry and schedule your appointment.`,
      'Consultation drafts submitted in this browser are stored locally on your device for your convenience. We never sell, rent, or trade your personal information to third parties.',
      'If you wish to update or remove any enquiry details you have shared with the studio, please message us directly using your preferred contact method.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Last updated: January 2026',
    paragraphs: [
      'Clients must be at least 18 years of age with valid government-issued photo identification for all permanent tattoos. For select piercings, clients under 18 must be accompanied by a parent or legal guardian with proof of guardianship.',
      'Final tattoo pricing is confirmed after reviewing the artwork, exact dimensions, and body placement with your artist. Submitting a consultation request shares your preferred date and does not lock a slot until confirmed by the studio.',
      'Please inform your artist before your session about any skin conditions, allergies, medications, or medical considerations. Proper aftercare following the studio’s instructions is essential to preserve the finished piece.',
    ],
  },
} as const;
