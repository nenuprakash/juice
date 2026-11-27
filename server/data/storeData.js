export const JUICES = [
  {
    id: 'emerald-canopy',
    name: 'Emerald Canopy',
    category: 'greens',
    categoryLabel: 'Detox Greens',
    tag: 'Bestseller',
    price: 8.5,
    calories: 95,
    vitC: '140%',
    sugar: '6g',
    color: '#2A7B4F',
    image: '/images/juice-green.jpg',
    ingredients: ['Organic Kale', 'Crisp Green Apple', 'English Cucumber', 'Celery', 'Fresh Mint', 'Lemon'],
    description: 'Crisp, deeply alkalizing green elixir balanced with tart orchard green apple and cooling garden mint.'
  },
  {
    id: 'blood-orange-zing',
    name: 'Blood Orange Zing',
    category: 'citrus',
    categoryLabel: 'Citrus Boost',
    tag: 'Immunity Pick',
    price: 8.5,
    calories: 115,
    vitC: '240%',
    sugar: '11g',
    color: '#FF6B2C',
    image: '/images/juice-citrus.jpg',
    ingredients: ['Blood Orange', 'Heirloom Carrot', 'Peruvian Ginger', 'Turmeric Root', 'Cayenne Pinch'],
    description: 'Bright Sicilian blood orange meets warming Peruvian ginger and raw turmeric root for a brisk morning lift.'
  },
  {
    id: 'ruby-hibiscus',
    name: 'Ruby Hibiscus',
    category: 'berry',
    categoryLabel: 'Berry Glow',
    tag: 'Antioxidant Rich',
    price: 9.0,
    calories: 120,
    vitC: '185%',
    sugar: '12g',
    color: '#B8294B',
    image: '/images/juice-berry.jpg',
    ingredients: ['Pomegranate', 'Wild Raspberry', 'Steeped Hibiscus', 'Acai Berry', 'Red Beet'],
    description: 'Velvety ruby pomegranate and tart wild raspberries steeped with organic hibiscus petals for skin radiance.'
  },
  {
    id: 'golden-tropic',
    name: 'Golden Tropic',
    category: 'tropical',
    categoryLabel: 'Tropical',
    tag: 'Zero Jitters',
    price: 8.75,
    calories: 130,
    vitC: '210%',
    sugar: '14g',
    color: '#F4A922',
    image: '/images/juice-tropical.jpg',
    ingredients: ['Sugarloaf Pineapple', 'Alphonso Mango', 'Yuzu Citrus', 'Raw Turmeric', 'Coconut Water'],
    description: 'Sun-ripened Alphonso mango and sweet pineapple brightened with aromatic Japanese yuzu and raw turmeric.'
  },
  {
    id: 'daily-reset-pack',
    name: 'The Daily Reset (4-Pack)',
    category: 'bundles',
    categoryLabel: 'Cleanse Pack',
    tag: 'Save 12%',
    price: 31.0,
    calories: 115,
    vitC: '190%',
    sugar: '10g',
    color: '#13251B',
    image: '/images/hero-juice.jpg',
    ingredients: ['Emerald Canopy', 'Blood Orange Zing', 'Ruby Hibiscus', 'Golden Tropic'],
    description: 'One-day curated tasting flight featuring all four signature cold-pressed bottles from dawn to dusk.'
  },
  {
    id: 'orchard-vitality-pack',
    name: 'Orchard Vitality (6-Pack)',
    category: 'bundles',
    categoryLabel: 'Cleanse Pack',
    tag: 'Most Popular Pack',
    price: 44.0,
    calories: 110,
    vitC: '195%',
    sugar: '10g',
    color: '#1E3A2B',
    image: '/images/hero-juice.jpg',
    ingredients: ['2x Emerald Canopy', '2x Blood Orange Zing', '1x Ruby Hibiscus', '1x Golden Tropic'],
    description: 'Six chilled 250ml glass bottles designed to fuel your whole workweek with raw enzymes and zero added sugar.'
  }
];

export const MOOD_PROFILES = [
  {
    key: 'focus',
    title: 'Morning Focus',
    subtitle: 'Clean energy without the coffee crash',
    icon: 'zap',
    juiceId: 'blood-orange-zing',
    headline: 'Clean Focus Without the Coffee Crash',
    benefit: 'Natural vitamin C, gingerol, and potassium elevate alertness while keeping blood sugar steady.',
    timing: 'Best enjoyed chilled at 8:00 AM'
  },
  {
    key: 'detox',
    title: 'Deep Alkalize',
    subtitle: 'Chlorophyll-rich leafy green reset',
    icon: 'leaf',
    juiceId: 'emerald-canopy',
    headline: 'Chlorophyll-Rich Cellular Reset',
    benefit: '1.8 kg of organic kale, cucumber, and celery hydrate and gently alkalize after heavy meals.',
    timing: 'Best enjoyed before lunch or post-yoga'
  },
  {
    key: 'glow',
    title: 'Antioxidant Glow',
    subtitle: 'Polyphenols for skin & recovery',
    icon: 'sparkles',
    juiceId: 'ruby-hibiscus',
    headline: 'Polyphenol Boost for Skin & Recovery',
    benefit: 'Pomegranate punicalagins and wild raspberries fight oxidative stress and support collagen.',
    timing: 'Best enjoyed mid-afternoon'
  },
  {
    key: 'immunity',
    title: 'Golden Immunity',
    subtitle: 'Anti-inflammatory turmeric & citrus',
    icon: 'sun',
    juiceId: 'golden-tropic',
    headline: 'Golden Anti-Inflammatory Defense',
    benefit: 'Bromelain from pineapple pairs with raw curcumin from turmeric root for resilient daily immunity.',
    timing: 'Best enjoyed post-workout or at brunch'
  }
];

export const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    name: 'Ananya Mehta',
    role: 'Verified 6-Pack Subscriber',
    initials: 'AM',
    tone: 'forest',
    rating: 5,
    quote: "Emerald Canopy completely replaced my afternoon espresso. It's crisp, lightly sweet from green apple, and never grassy."
  },
  {
    id: 'rev-2',
    name: 'Lucas Rivera',
    role: 'Marathon Runner',
    initials: 'LR',
    tone: 'citrus',
    rating: 5,
    quote: 'You can taste the difference from day one. Blood Orange Zing has a real ginger kick that wakes you up right out of the fridge.'
  },
  {
    id: 'rev-3',
    name: 'Sophia Kim',
    role: 'Verified Buyer',
    initials: 'SK',
    tone: 'berry',
    rating: 5,
    quote: 'Love the glass bottle return credit! The packaging arrives ice-cold at 7 AM sharp and Ruby Hibiscus tastes like summer.'
  },
  {
    id: 'rev-4',
    name: 'Dev Nair',
    role: 'Nutrition Coach',
    initials: 'DN',
    tone: 'gold',
    rating: 5,
    quote: 'Golden Tropic is liquid sunshine. Knowing there is zero added sugar and zero pasteurization makes it a staple for our family.'
  },
  {
    id: 'rev-5',
    name: 'Elena Cruz',
    role: 'Studio Designer',
    initials: 'EC',
    tone: 'forest',
    rating: 5,
    quote: 'Did the 4-bottle Daily Reset and felt lighter, hydrated, and super clear-headed all week. Will definitely reorder.'
  },
  {
    id: 'rev-6',
    name: 'Marcus Thorne',
    role: 'Verified 6-Pack Subscriber',
    initials: 'MT',
    tone: 'citrus',
    rating: 5,
    quote: 'The custom 6-pack builder makes ordering effortless. My favorite combo is 3 Emerald Canopy and 3 Blood Orange Zing.'
  }
];

export const PROMO_CODES = {
  FRESH15: 0.15,
  ORCHARD10: 0.10
};

export const FREE_SHIPPING_THRESHOLD = 45.0;
export const SHIPPING_FEE = 5.0;
