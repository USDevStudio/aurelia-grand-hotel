export type Currency = {
  code: string
  symbol: string
  /** rate relative to USD */
  rate: number
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rate: 1 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'GBP', symbol: '£', rate: 0.79 },
  { code: 'AED', symbol: 'د.إ', rate: 3.67 },
  { code: 'CHF', symbol: 'CHF ', rate: 0.88 },
]

export type Language = {
  code: string
  label: string
}

export const LANGUAGES: Language[] = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'it', label: 'Italiano' },
  { code: 'ar', label: 'العربية' },
]

type Dict = Record<string, string>

export const TRANSLATIONS: Record<string, Dict> = {
  en: {
    'nav.about': 'The Hotel',
    'nav.rooms': 'Suites',
    'nav.dining': 'Dining',
    'nav.wellness': 'Pool & Spa',
    'nav.beach': 'Beach',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact',
    'nav.book': 'Reserve',
    'hero.eyebrow': 'Aurelia Grand · Five Star Sanctuary',
    'hero.title': 'Experience Luxury Beyond Imagination',
    'hero.subtitle':
      'A cinematic beachfront sanctuary where every moment is composed like a masterpiece.',
    'hero.explore': 'Explore the Hotel',
    'hero.book': 'Reserve Your Stay',
    'hero.scroll': 'Scroll to discover',
    'book.checkin': 'Check In',
    'book.checkout': 'Check Out',
    'book.guests': 'Guests',
    'book.availability': 'Check Availability',
  },
  fr: {
    'nav.about': "L'Hôtel",
    'nav.rooms': 'Suites',
    'nav.dining': 'Gastronomie',
    'nav.wellness': 'Piscine & Spa',
    'nav.beach': 'Plage',
    'nav.gallery': 'Galerie',
    'nav.contact': 'Contact',
    'nav.book': 'Réserver',
    'hero.eyebrow': 'Aurelia Grand · Sanctuaire Cinq Étoiles',
    'hero.title': "Vivez un Luxe Au-delà de l'Imagination",
    'hero.subtitle':
      'Un sanctuaire cinématographique en bord de mer où chaque instant est composé comme un chef-d’œuvre.',
    'hero.explore': "Découvrir l'Hôtel",
    'hero.book': 'Réservez Votre Séjour',
    'hero.scroll': 'Faites défiler',
    'book.checkin': 'Arrivée',
    'book.checkout': 'Départ',
    'book.guests': 'Invités',
    'book.availability': 'Vérifier la Disponibilité',
  },
  es: {
    'nav.about': 'El Hotel',
    'nav.rooms': 'Suites',
    'nav.dining': 'Gastronomía',
    'nav.wellness': 'Piscina y Spa',
    'nav.beach': 'Playa',
    'nav.gallery': 'Galería',
    'nav.contact': 'Contacto',
    'nav.book': 'Reservar',
    'hero.eyebrow': 'Aurelia Grand · Santuario Cinco Estrellas',
    'hero.title': 'Viva un Lujo Más Allá de la Imaginación',
    'hero.subtitle':
      'Un santuario cinematográfico frente al mar donde cada momento se compone como una obra maestra.',
    'hero.explore': 'Explorar el Hotel',
    'hero.book': 'Reserve su Estancia',
    'hero.scroll': 'Desliza para descubrir',
    'book.checkin': 'Entrada',
    'book.checkout': 'Salida',
    'book.guests': 'Huéspedes',
    'book.availability': 'Ver Disponibilidad',
  },
  it: {
    'nav.about': "L'Hotel",
    'nav.rooms': 'Suite',
    'nav.dining': 'Ristorazione',
    'nav.wellness': 'Piscina e Spa',
    'nav.beach': 'Spiaggia',
    'nav.gallery': 'Galleria',
    'nav.contact': 'Contatti',
    'nav.book': 'Prenota',
    'hero.eyebrow': 'Aurelia Grand · Santuario Cinque Stelle',
    'hero.title': "Vivi un Lusso Oltre l'Immaginazione",
    'hero.subtitle':
      'Un santuario cinematografico sul mare dove ogni momento è composto come un capolavoro.',
    'hero.explore': "Esplora l'Hotel",
    'hero.book': 'Prenota il Tuo Soggiorno',
    'hero.scroll': 'Scorri per scoprire',
    'book.checkin': 'Check In',
    'book.checkout': 'Check Out',
    'book.guests': 'Ospiti',
    'book.availability': 'Verifica Disponibilità',
  },
  ar: {
    'nav.about': 'الفندق',
    'nav.rooms': 'الأجنحة',
    'nav.dining': 'المطاعم',
    'nav.wellness': 'المسبح والسبا',
    'nav.beach': 'الشاطئ',
    'nav.gallery': 'المعرض',
    'nav.contact': 'اتصل بنا',
    'nav.book': 'احجز',
    'hero.eyebrow': 'أوريليا جراند · ملاذ خمس نجوم',
    'hero.title': 'اختبر فخامة تفوق الخيال',
    'hero.subtitle': 'ملاذ سينمائي على شاطئ البحر حيث تُصاغ كل لحظة كتحفة فنية.',
    'hero.explore': 'اكتشف الفندق',
    'hero.book': 'احجز إقامتك',
    'hero.scroll': 'مرّر للاكتشاف',
    'book.checkin': 'تسجيل الوصول',
    'book.checkout': 'تسجيل المغادرة',
    'book.guests': 'الضيوف',
    'book.availability': 'تحقق من التوفر',
  },
}

export type Room = {
  id: string
  name: string
  tagline: string
  image: string
  /** nightly price in USD */
  price: number
  size: string
  guests: string
  features: string[]
  available: number
}

export const ROOMS: Room[] = [
  {
    id: 'royal',
    name: 'Royal Ocean Suite',
    tagline: 'Panoramic sea views & butler service',
    image: '/images/room-royal.png',
    price: 1450,
    size: '95 m²',
    guests: '2 Guests',
    features: ['King Bed', 'Private Terrace', 'Marble Bath', '24h Butler'],
    available: 3,
  },
  {
    id: 'ocean',
    name: 'Overwater Villa',
    tagline: 'Step from your terrace into the sea',
    image: '/images/room-ocean.png',
    price: 2200,
    size: '120 m²',
    guests: '3 Guests',
    features: ['Private Pool', 'Sea Deck', 'Glass Floor', 'Outdoor Bath'],
    available: 2,
  },
  {
    id: 'penthouse',
    name: 'Presidential Penthouse',
    tagline: 'The pinnacle of Aurelia living',
    image: '/images/room-penthouse.png',
    price: 5600,
    size: '320 m²',
    guests: '4 Guests',
    features: ['Private Chef', 'Cinema Room', 'Rooftop Pool', 'Chauffeur'],
    available: 1,
  },
]

export type Review = {
  name: string
  origin: string
  quote: string
  rating: number
}

export const REVIEWS: Review[] = [
  {
    name: 'Isabella Rossi',
    origin: 'Milan, Italy',
    quote:
      'Aurelia redefined what luxury means to me. From the golden-lit arrival to the private beach dinner, every detail was flawless.',
    rating: 5,
  },
  {
    name: 'James Whitmore',
    origin: 'London, UK',
    quote:
      'The Presidential Penthouse felt like a private palace in the sky. The service anticipated needs we did not know we had.',
    rating: 5,
  },
  {
    name: 'Amira Haddad',
    origin: 'Dubai, UAE',
    quote:
      'A Michelin experience by the sea, an infinity pool that melts into the horizon. This is the finest hotel I have ever known.',
    rating: 5,
  },
  {
    name: 'Sofia Laurent',
    origin: 'Paris, France',
    quote:
      'Cinematic, serene and impossibly elegant. The spa alone is worth the journey. We already booked our return.',
    rating: 5,
  },
]

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'What time is check-in and check-out?',
    a: 'Check-in begins at 3:00 PM and check-out is at 12:00 noon. Private early arrival and late departure can be arranged through your dedicated concierge.',
  },
  {
    q: 'Is airport transfer included?',
    a: 'All suites include a complimentary chauffeured transfer in our fleet of private cars. Helicopter and yacht transfers are available on request.',
  },
  {
    q: 'Do you accommodate dietary requirements?',
    a: 'Our Michelin-starred kitchen crafts bespoke menus for every dietary preference, allergy and celebration. Simply notify us before your arrival.',
  },
  {
    q: 'Are children welcome at Aurelia Grand?',
    a: 'Families are warmly welcomed. We offer a dedicated Petit Aurelia club, in-suite childcare and tailored experiences for younger guests.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Reservations may be cancelled up to 14 days before arrival for a full refund. Within 14 days, one night is charged. Bespoke packages may vary.',
  },
]
