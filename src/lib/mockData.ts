import { Product } from '../types';

export const BRANDS = [
  { id: 'iphone', name: 'iPhone', nameAr: 'آيفون', logo: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=300' },
  { id: 'samsung', name: 'Samsung', nameAr: 'سامسونج', logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=300' }
];

export const MODELS = {
  iphone: [
    { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', nameAr: 'آيفون ١٦ برو ماكس' },
    { id: 'iphone-16-pro', name: 'iPhone 16 Pro', nameAr: 'آيفون ١٦ برو' },
    { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', nameAr: 'آيفون ١٥ برو ماكس' },
    { id: 'iphone-15-pro', name: 'iPhone 15 Pro', nameAr: 'آيفون ١٥ برو' },
    { id: 'iphone-14-pro-max', name: 'iPhone 14 Pro Max', nameAr: 'آيفون ١٤ برو ماكس' }
  ],
  samsung: [
    { id: 'galaxy-s25-ultra', name: 'Galaxy S25 Ultra', nameAr: 'جالاكسي اس ٢٥ ألترا' },
    { id: 'galaxy-s24-ultra', name: 'Galaxy S24 Ultra', nameAr: 'جالاكسي اس ٢٤ ألترا' },
    { id: 'galaxy-s23-ultra', name: 'Galaxy S23 Ultra', nameAr: 'جالاكسي اس ٢٣ ألترا' }
  ]
};

export const CATEGORIES = [
  { id: 'cases', name: 'Premium Cases', nameAr: 'أغطية فاخرة' },
  { id: 'screen-protectors', name: 'Screen Protectors', nameAr: 'حمايات شاشة' },
  { id: 'chargers', name: 'Chargers & Power', nameAr: 'شواحن وطاقة' },
  { id: 'wallets', name: 'MagSafe & Wallets', nameAr: 'محافظ مغناطيسية' },
  { id: 'camera-rings', name: 'Camera Protectors', nameAr: 'حماية الكاميرا' }
];

export const mockProducts: Product[] = [
  // iPhone 16 Pro Max Products
  {
    id: 'ip16pm-monarch-case',
    name: 'Monarch Pro Aramid Fiber Case',
    nameAr: 'غطاء مونارك برو من ألياف الأراميد',
    brand: 'iphone',
    model: 'iphone-16-pro-max',
    category: 'Premium Cases',
    price: 89.99,
    originalPrice: 99.99,
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=600',
      'https://images.unsplash.com/photo-1580870013141-3b13c51004b5?q=80&w=600'
    ],
    colors: ['Carbon Fiber Black', 'Crimson Red', 'Titanium Silver'],
    material: 'Aramid Fiber & TPU',
    weight: '35g',
    warranty: 'Lifetime Warranty',
    rating: 4.9,
    reviewCount: 142,
    stock: 25,
    isFeatured: true,
    isNew: true,
    tags: ['Magsafe', 'Drop Proof', 'Aramid']
  },
  {
    id: 'ip16pm-sapphire-glass',
    name: 'Ultra Shield Sapphire Screen Protector',
    nameAr: 'حامي الشاشة من زجاج الياقوت ألترا شيلد',
    brand: 'iphone',
    model: 'iphone-16-pro-max',
    category: 'Screen Protectors',
    price: 39.99,
    images: [
      'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=600'
    ],
    colors: ['Clear'],
    material: 'Synthetic Sapphire Glass (9H)',
    weight: '8g',
    warranty: '2 Years',
    rating: 4.8,
    reviewCount: 96,
    stock: 120,
    isNew: true,
    tags: ['Scratch Proof', 'Easy Install']
  },
  {
    id: 'ip16pm-leather-wallet',
    name: 'MagSafe Premium Horween Leather Wallet',
    nameAr: 'محفظة هوروين الجلدية الفاخرة مع ماج سيف',
    brand: 'iphone',
    model: 'iphone-16-pro-max',
    category: 'Wallets',
    price: 59.99,
    originalPrice: 69.99,
    images: [
      'https://images.unsplash.com/photo-1627124484419-301557996357?q=80&w=600',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600'
    ],
    colors: ['Chestnut Brown', 'Obsidian Black', 'Forest Green'],
    material: 'Horween Leather',
    weight: '25g',
    warranty: '1 Year',
    rating: 4.7,
    reviewCount: 84,
    stock: 15,
    isFeatured: true,
    tags: ['MagSafe', 'Leather', 'Sleek']
  },

  // iPhone 16 Pro Products
  {
    id: 'ip16p-crystal-clear',
    name: 'Crystal Clear MagSafe Armor Case',
    nameAr: 'غطاء الحماية الكريستالي الشفاف مع ماج سيف',
    brand: 'iphone',
    model: 'iphone-16-pro',
    category: 'Premium Cases',
    price: 34.99,
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?q=80&w=600'
    ],
    colors: ['Crystal Clear', 'Smoke Gray'],
    material: 'Polycarbonate & TPU',
    weight: '26g',
    warranty: '1 Year',
    rating: 4.5,
    reviewCount: 110,
    stock: 50,
    isNew: false,
    tags: ['Anti-Yellowing', 'MagSafe']
  },

  // iPhone 15 Pro Max Products
  {
    id: 'ip15pm-titanium-case',
    name: 'Rugged Titanium-Alloy Case',
    nameAr: 'غطاء حماية هجين من سبائك التيتانيوم القوية',
    brand: 'iphone',
    model: 'iphone-15-pro-max',
    category: 'Premium Cases',
    price: 79.99,
    originalPrice: 89.99,
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=600'
    ],
    colors: ['Titanium Gray', 'Space Black'],
    material: 'Titanium Alloy & Rubberized TPU',
    weight: '42g',
    warranty: '5 Years',
    rating: 4.9,
    reviewCount: 312,
    stock: 8,
    isFeatured: true,
    tags: ['Heavy Duty', 'Metal Frame']
  },
  {
    id: 'ip15pm-camera-rings',
    name: 'Titanium Camera Lens Protector Rings',
    nameAr: 'حلقات حماية عدسة الكاميرا من التيتانيوم',
    brand: 'iphone',
    model: 'iphone-15-pro-max',
    category: 'Camera Protectors',
    price: 19.99,
    images: [
      'https://images.unsplash.com/photo-1609334761848-77b3d1994040?q=80&w=600'
    ],
    colors: ['Natural Titanium', 'Blue Titanium', 'Black Titanium'],
    material: 'Titanium & Sapphire Glass',
    weight: '3g',
    warranty: '6 Months',
    rating: 4.6,
    reviewCount: 204,
    stock: 200,
    tags: ['Lens Guard', 'HD Clear']
  },

  // Samsung Galaxy S25 Ultra Products
  {
    id: 's25u-aramid-slim',
    name: 'Cyber Slim Aramid Fiber Shield',
    nameAr: 'غطاء سايبر النحيف من ألياف الأراميد',
    brand: 'samsung',
    model: 'galaxy-s25-ultra',
    category: 'Premium Cases',
    price: 64.99,
    originalPrice: 74.99,
    images: [
      'https://images.unsplash.com/photo-1610945415295-d9bde1125811?q=80&w=600',
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=600'
    ],
    colors: ['Matte Black', 'Kevlar weave', 'Cyber Orange'],
    material: '600D Aramid Fiber',
    weight: '14g',
    warranty: '3 Years',
    rating: 4.9,
    reviewCount: 56,
    stock: 45,
    isFeatured: true,
    isNew: true,
    tags: ['Ultra Thin', 'Wireless Charging Compatible']
  },
  {
    id: 's25u-liquid-silicone',
    name: 'Premium Liquid Silicone Velvet Case',
    nameAr: 'غطاء سيليكون سائل مخملي فاخر',
    brand: 'samsung',
    model: 'galaxy-s25-ultra',
    category: 'Premium Cases',
    price: 29.99,
    images: [
      'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=600'
    ],
    colors: ['Midnight Blue', 'Olive Green', 'Lavender', 'Charcoal'],
    material: 'Liquid Silicone & Microfiber lining',
    weight: '22g',
    warranty: '1 Year',
    rating: 4.7,
    reviewCount: 38,
    stock: 90,
    isNew: true,
    tags: ['Soft Touch', 'Microfiber']
  },

  // Samsung Galaxy S24 Ultra Products
  {
    id: 's24u-rugged-armor',
    name: 'Vanguard Military Grade Armor Case',
    nameAr: 'غطاء فانجارد المدرع للحماية العسكرية',
    brand: 'samsung',
    model: 'galaxy-s24-ultra',
    category: 'Premium Cases',
    price: 49.99,
    originalPrice: 59.99,
    images: [
      'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?q=80&w=600'
    ],
    colors: ['Military Green', 'Stealth Black', 'Desert Tan'],
    material: 'Polycarbonate & Shockproof TPE',
    weight: '48g',
    warranty: '10 Years',
    rating: 4.8,
    reviewCount: 420,
    stock: 4,
    isFeatured: true,
    tags: ['Drop Tested', 'Kickstand']
  },
  {
    id: 's24u-anti-reflective',
    name: 'Anti-Reflective Matte Glass Screen Protector',
    nameAr: 'حامي شاشة زجاجي مطفي مضاد للانعكاسات',
    brand: 'samsung',
    model: 'galaxy-s24-ultra',
    category: 'Screen Protectors',
    price: 24.99,
    images: [
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?q=80&w=600'
    ],
    colors: ['Clear Matte'],
    material: 'Double-Tempered AG Glass',
    weight: '7g',
    warranty: '1 Year',
    rating: 4.4,
    reviewCount: 189,
    stock: 80,
    tags: ['Anti-Glare', 'Fingerprint Resistant']
  },

  // Samsung Galaxy S23 Ultra Products
  {
    id: 's23u-clear-hybrid',
    name: 'Ringke Fusion-X Hybrid Case',
    nameAr: 'غطاء رينكي فيوجن-اكس الهجين',
    brand: 'samsung',
    model: 'galaxy-s23-ultra',
    category: 'Premium Cases',
    price: 24.99,
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600'
    ],
    colors: ['Camo Black', 'Black Border', 'Dark Green'],
    material: 'Acrylic Back & Flexible TPU bumper',
    weight: '32g',
    warranty: '1 Year',
    rating: 4.6,
    reviewCount: 512,
    stock: 60,
    tags: ['Hybrid Design', 'Lanyard Hole']
  },

  // General Chargers & Power
  {
    id: 'gen-65w-gan-charger',
    name: 'GaN 65W Triple-Port Charging Brick',
    nameAr: 'شاحن GaN بقوة ٦٥ واط مع ثلاثة منافذ',
    brand: 'iphone', // Compatible with both, listed under iPhone but tag specifies universal
    model: 'iphone-16-pro-max', // Fallback model
    category: 'Chargers & Power',
    price: 49.99,
    originalPrice: 59.99,
    images: [
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=600'
    ],
    colors: ['Space Gray', 'Polar White'],
    material: 'Gallium Nitride (GaN)',
    weight: '110g',
    warranty: '2 Years',
    rating: 4.9,
    reviewCount: 388,
    stock: 75,
    isFeatured: true,
    isNew: false,
    tags: ['Fast Charging', 'Universal', 'GaN Tech']
  },
  {
    id: 'gen-magsafe-bank',
    name: 'MagSafe Slim 10000mAh Power Bank',
    nameAr: 'شاحن سفري مغناطيسي نحيف بسعة ١٠٠٠٠ ملي أمبير',
    brand: 'iphone',
    model: 'iphone-16-pro',
    category: 'Chargers & Power',
    price: 44.99,
    images: [
      'https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?q=80&w=600'
    ],
    colors: ['Deep Black', 'Midnight Blue', 'Metallic Silver'],
    material: 'Aluminum Alloy & Soft Silicone Pad',
    weight: '180g',
    warranty: '1 Year',
    rating: 4.7,
    reviewCount: 154,
    stock: 35,
    tags: ['MagSafe', 'Wireless Battery', 'USB-C']
  }
];

export const getProducts = () => mockProducts;

export const getFeaturedProducts = () => mockProducts.filter(p => p.isFeatured);

export const getNewProducts = () => mockProducts.filter(p => p.isNew);

export const getProductsByBrand = (brand: 'samsung' | 'iphone') => 
  mockProducts.filter(p => p.brand === brand);

export const getProductsByModel = (model: string) => 
  mockProducts.filter(p => p.model === model);

export const getProductsByCategory = (category: string) => 
  mockProducts.filter(p => p.category === category);
