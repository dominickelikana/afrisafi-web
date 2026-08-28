import { Product, Review, TanzaniaRegionDelivery } from '../types';

export const TANZANIA_REGIONS: TanzaniaRegionDelivery[] = [
  { region: 'Dar es Salaam (Kinondoni, Ilala, Temeke, Ubungo, Kigamboni)', feeTzs: 4000, estimatedDays: 'Same-day or Next-day' },
  { region: 'Arusha & Moshi', feeTzs: 6000, estimatedDays: '1-2 Days' },
  { region: 'Dodoma', feeTzs: 6000, estimatedDays: '1-2 Days' },
  { region: 'Mwanza', feeTzs: 7000, estimatedDays: '2 Days' },
  { region: 'Zanzibar (Unguja & Pemba)', feeTzs: 7000, estimatedDays: '1-2 Days' },
  { region: 'Mbeya', feeTzs: 8000, estimatedDays: '2-3 Days' },
  { region: 'Tanga & Morogoro', feeTzs: 5000, estimatedDays: '1-2 Days' },
  { region: 'Other Tanzania Regions (Courier Dropoff)', feeTzs: 9000, estimatedDays: '2-4 Days' },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Zanzibar Lemongrass & Aloe Hand Wash',
    slug: 'zanzibar-lemongrass-aloe-hand-wash',
    tagline: 'Refreshing antibacterial liquid hand soap with pure organic aloe vera juice.',
    description: 'Handcrafted in small batches using steam-distilled Zanzibar lemongrass essential oil and organic aloe vera cultivated in Morogoro. Creates a dense, rich botanical lather that cleanses dirt and germs thoroughly while keeping hands deeply moisturized and pleasantly scented.',
    category: 'hand_soap',
    scent: 'Zanzibar Lemongrass & Citrus',
    ingredients: ['Water (Aqua)', 'Saponified Tanzanian Coconut Oil', 'Organic Aloe Vera Gel', 'Zanzibar Lemongrass Essential Oil', 'Plant Glycerin', 'Eucalyptus Leaf Extract', 'Citric Acid'],
    mainImage: 'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
    ],
    isActive: true,
    rating: 4.9,
    reviewCount: 38,
    featured: true,
    createdAt: '2026-01-15T08:00:00Z',
    variants: [
      { id: 'var-1-1', productId: 'prod-1', volumeMl: 250, priceTzs: 6000, stockQuantity: 45, sku: 'HW-LMG-250ML', isBulkRefill: false },
      { id: 'var-1-2', productId: 'prod-1', volumeMl: 500, priceTzs: 10000, stockQuantity: 60, sku: 'HW-LMG-500ML', isBulkRefill: false },
      { id: 'var-1-3', productId: 'prod-1', volumeMl: 1000, priceTzs: 17000, stockQuantity: 30, sku: 'HW-LMG-1000ML', isBulkRefill: false },
      { id: 'var-1-4', productId: 'prod-1', volumeMl: 5000, priceTzs: 65000, stockQuantity: 15, sku: 'HW-LMG-5L-REFILL', isBulkRefill: true, bulkDiscountPercent: 35 },
    ]
  },
  {
    id: 'prod-2',
    name: 'Kilio Baobab & Hibiscus Nourishing Body Wash',
    slug: 'baobab-hibiscus-nourishing-body-wash',
    tagline: 'Hydrating natural body shower gel infused with cold-pressed Tanzanian baobab oil.',
    description: 'A silky shower gel formulated with wild-harvested baobab oil from Arusha and nutrient-rich hibiscus extract. Rich in vitamins A, D, and E, it gently washes away impurities without stripping skin lipids. Leaves skin feeling velvety soft and delicately perfumed.',
    category: 'body_wash',
    scent: 'Warm Hibiscus & Wild Vanilla',
    ingredients: ['Water', 'Potassium Cocoate (Saponified Coconut Oil)', 'Wild Baobab Seed Oil', 'Hibiscus Sabdariffa Extract', 'Vegetable Glycerin', 'Vanilla Bean Essential Extract', 'Tocopherol (Vitamin E)'],
    mainImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608248597260-24d1a457497d?q=80&w=800&auto=format&fit=crop',
    ],
    isActive: true,
    rating: 4.8,
    reviewCount: 52,
    featured: true,
    createdAt: '2026-01-20T08:00:00Z',
    variants: [
      { id: 'var-2-1', productId: 'prod-2', volumeMl: 250, priceTzs: 8000, stockQuantity: 35, sku: 'BW-BHB-250ML', isBulkRefill: false },
      { id: 'var-2-2', productId: 'prod-2', volumeMl: 500, priceTzs: 14000, stockQuantity: 50, sku: 'BW-BHB-500ML', isBulkRefill: false },
      { id: 'var-2-3', productId: 'prod-2', volumeMl: 1000, priceTzs: 24000, stockQuantity: 25, sku: 'BW-BHB-1000ML', isBulkRefill: false },
      { id: 'var-2-4', productId: 'prod-2', volumeMl: 5000, priceTzs: 95000, stockQuantity: 10, sku: 'BW-BHB-5L-REFILL', isBulkRefill: true, bulkDiscountPercent: 32 },
    ]
  },
  {
    id: 'prod-3',
    name: 'MajiSafi Citrus Degreasing Dishwashing Liquid',
    slug: 'majisafi-citrus-dishwashing-liquid',
    tagline: 'Ultra-concentrated grease cutting liquid soap for dishes, pots and sufurias.',
    description: 'Tough on oily cooking grease and burnt food residues, yet gentle on skin. Formulated with natural lemon and orange peel extracts plus mineral baking soda. Cuts through grease instantly with minimal water needed, saving money for homes and commercial kitchens.',
    category: 'dish_soap',
    scent: 'Fresh Lemon & Sweet Orange',
    ingredients: ['Deionized Water', 'Biodegradable Plant-Derived Surfactants', 'Cold-Pressed Lemon Peel Oil', 'Sweet Orange Extract', 'Sodium Bicarbonate', 'Sea Salt', 'Natural Botanical Preservative'],
    mainImage: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
    ],
    isActive: true,
    rating: 4.9,
    reviewCount: 64,
    featured: true,
    createdAt: '2026-02-01T08:00:00Z',
    variants: [
      { id: 'var-3-1', productId: 'prod-3', volumeMl: 500, priceTzs: 5500, stockQuantity: 80, sku: 'DS-CTR-500ML', isBulkRefill: false },
      { id: 'var-3-2', productId: 'prod-3', volumeMl: 1000, priceTzs: 9500, stockQuantity: 65, sku: 'DS-CTR-1000ML', isBulkRefill: false },
      { id: 'var-3-3', productId: 'prod-3', volumeMl: 5000, priceTzs: 38000, stockQuantity: 28, sku: 'DS-CTR-5L-REFILL', isBulkRefill: true, bulkDiscountPercent: 31 },
    ]
  },
  {
    id: 'prod-4',
    name: 'SafiSafu High-Efficiency Eucalyptus Laundry Soap',
    slug: 'safisafu-eucalyptus-liquid-laundry-soap',
    tagline: 'Deep cleaning liquid detergent for clothes, linens and delicate fabrics.',
    description: 'Specially formulated for both handwashing and automatic washing machines in Tanzanian hard or soft water. Dissolves instantly without chalky residue. Natural eucalyptus oil from Meru highlands fights stubborn odor and fabric grime.',
    category: 'laundry_liquid',
    scent: 'Highland Eucalyptus & Lavender',
    ingredients: ['Water', 'Saponified Coconut Fatty Acid', 'Sodium Citrate', 'Plant Enzymes (Protease, Amylase)', 'Arusha Eucalyptus Essential Oil', 'Lavender Extract', 'Sodium Carbonate'],
    mainImage: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?q=80&w=800&auto=format&fit=crop',
    ],
    isActive: true,
    rating: 4.7,
    reviewCount: 29,
    featured: false,
    createdAt: '2026-02-05T08:00:00Z',
    variants: [
      { id: 'var-4-1', productId: 'prod-4', volumeMl: 1000, priceTzs: 12000, stockQuantity: 40, sku: 'LD-EUC-1000ML', isBulkRefill: false },
      { id: 'var-4-2', productId: 'prod-4', volumeMl: 5000, priceTzs: 48000, stockQuantity: 20, sku: 'LD-EUC-5L-REFILL', isBulkRefill: true, bulkDiscountPercent: 20 },
      { id: 'var-4-3', productId: 'prod-4', volumeMl: 10000, priceTzs: 88000, stockQuantity: 8, sku: 'LD-EUC-10L-BULK', isBulkRefill: true, bulkDiscountPercent: 27 },
    ]
  },
  {
    id: 'prod-5',
    name: 'Pemba Clove & Mint Antibacterial Hand Soap',
    slug: 'pemba-clove-mint-hand-soap',
    tagline: 'Natural antimicrobial liquid hand wash with pure Pemba spice oil.',
    description: 'Enriched with steam-distilled clove oil from Pemba Island, known for centuries for its natural purifying and antiseptic properties. Blended with cooling peppermint essential oil to leave hands feeling refreshed, clean, and energized.',
    category: 'hand_soap',
    scent: 'Pemba Clove Bud & Cool Peppermint',
    ingredients: ['Water', 'Potassium Oleate', 'Pemba Clove Essential Oil', 'Peppermint Essential Oil', 'Glycerin', 'Aloe Vera Juice', 'Tocopherol'],
    mainImage: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?q=80&w=800&auto=format&fit=crop',
    ],
    isActive: true,
    rating: 4.9,
    reviewCount: 41,
    featured: false,
    createdAt: '2026-02-10T08:00:00Z',
    variants: [
      { id: 'var-5-1', productId: 'prod-5', volumeMl: 250, priceTzs: 7000, stockQuantity: 30, sku: 'HW-CLV-250ML', isBulkRefill: false },
      { id: 'var-5-2', productId: 'prod-5', volumeMl: 500, priceTzs: 11500, stockQuantity: 40, sku: 'HW-CLV-500ML', isBulkRefill: false },
      { id: 'var-5-3', productId: 'prod-5', volumeMl: 1000, priceTzs: 19000, stockQuantity: 22, sku: 'HW-CLV-1000ML', isBulkRefill: false },
      { id: 'var-5-4', productId: 'prod-5', volumeMl: 5000, priceTzs: 72000, stockQuantity: 12, sku: 'HW-CLV-5L-REFILL', isBulkRefill: true, bulkDiscountPercent: 37 },
    ]
  },
  {
    id: 'prod-6',
    name: 'Arusha Lavender & Coconut Calming Body Wash',
    slug: 'arusha-lavender-coconut-body-wash',
    tagline: 'Gentle moisturizing shower gel for sensitive skin and evening relaxation.',
    description: 'Formulated with organic virgin coconut oil and calming French lavender grown in Arusha microclimates. Soothes irritated skin, reduces dryness, and turns your daily shower into a serene spa experience.',
    category: 'body_wash',
    scent: 'Serene Lavender & Fresh Coconut',
    ingredients: ['Water', 'Organic Virgin Coconut Oil', 'Lavender Flower Oil', 'Glycerin', 'Chamomile Extract', 'Panthenol (Pro-Vitamin B5)', 'Citric Acid'],
    mainImage: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=800&auto=format&fit=crop',
    ],
    isActive: true,
    rating: 4.8,
    reviewCount: 31,
    featured: false,
    createdAt: '2026-02-12T08:00:00Z',
    variants: [
      { id: 'var-6-1', productId: 'prod-6', volumeMl: 250, priceTzs: 7500, stockQuantity: 25, sku: 'BW-LVD-250ML', isBulkRefill: false },
      { id: 'var-6-2', productId: 'prod-6', volumeMl: 500, priceTzs: 13500, stockQuantity: 38, sku: 'BW-LVD-500ML', isBulkRefill: false },
      { id: 'var-6-3', productId: 'prod-6', volumeMl: 1000, priceTzs: 23000, stockQuantity: 18, sku: 'BW-LVD-1000ML', isBulkRefill: false },
      { id: 'var-6-4', productId: 'prod-6', volumeMl: 5000, priceTzs: 90000, stockQuantity: 8, sku: 'BW-LVD-5L-REFILL', isBulkRefill: true, bulkDiscountPercent: 33 },
    ]
  }
];

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    customerName: 'Amina K.',
    location: 'Mikocheni, Dar es Salaam',
    rating: 5,
    comment: 'The 5L refill is a lifesaver for our home! The lemongrass scent smells like a luxury spa and my hands stay so soft. Delivery to Mikocheni arrived in under 3 hours via M-Pesa checkout.',
    date: '2026-02-18',
    verifiedPurchase: true,
  },
  {
    id: 'rev-2',
    productId: 'prod-3',
    customerName: 'Juma M.',
    location: 'Upanga, Dar es Salaam',
    rating: 5,
    comment: 'We run a café in Upanga and switched to MajiSafi 5L dishwashing refill. Cuts oily grease off frying pans easily and saved us over 40,000 TZS this month compared to supermarket brands!',
    date: '2026-02-20',
    verifiedPurchase: true,
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    customerName: 'Neema S.',
    location: 'Njiro, Arusha',
    rating: 5,
    comment: 'The Baobab & Hibiscus body wash smells heavenly. Arrived in Arusha in 24 hours. The pump bottle quality is excellent.',
    date: '2026-02-22',
    verifiedPurchase: true,
  },
  {
    id: 'rev-4',
    productId: 'prod-4',
    customerName: 'Baraka T.',
    location: 'Ilemela, Mwanza',
    rating: 4,
    comment: 'Great laundry detergent. Works very well in our washing machine and leaves bedsheets smelling like fresh eucalyptus leaves. Highly recommend!',
    date: '2026-02-25',
    verifiedPurchase: true,
  }
];

export function calculatePricePerLitre(priceTzs: number, volumeMl: number): number {
  if (volumeMl <= 0) return 0;
  return Math.round((priceTzs / volumeMl) * 1000);
}

export function formatTzs(amount: number): string {
  return new Intl.NumberFormat('en-TZ', {
    style: 'currency',
    currency: 'TZS',
    maximumFractionDigits: 0,
  }).format(amount).replace('TZS', 'TZS ');
}
