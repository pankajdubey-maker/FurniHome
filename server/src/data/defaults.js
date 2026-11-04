const img = (id, w = 800, q = 85) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const DEFAULT_CONTENT = {
  bannerImage: img('1600210492486-724fe5c67fb0', 2000, 90),
  heroEyebrow: 'THE ART OF BETTER LIVING',
  heroLine1: 'Make Room for',
  heroLine2: 'Beautiful Living.',
  heroDescription: 'Thoughtfully crafted furniture for homes that tell your story.',
  heroButton1: 'Explore Collection',
  heroButton2: 'Discover More'
};

export const DEFAULT_CATEGORIES = [
  { name: 'Sofas', filter: 'Sofa', description: 'Comfortable pieces made for slow evenings.', image: img('1555041469-a586c61ea9bc') },
  { name: 'Double Beds', filter: 'Bed', description: 'Restful design for your personal retreat.', image: img('1505693416388-ac5ce068fe85') },
  { name: 'Wardrobes', filter: 'Storage', description: 'Beautiful storage with room for everything.', image: img('1595428774223-ef52624120d2') },
  { name: 'Dining', filter: 'Dining', description: 'Gather around pieces made for sharing.', image: img('1617806118233-18e1de247200') },
  { name: 'Accent Chairs', filter: 'Chair', description: 'A little statement, a lot of comfort.', image: img('1567538096630-e0c55bd6374c') },
  { name: 'Coffee Tables', filter: 'Table', description: 'The finishing touch to your living space.', image: img('1499933374294-4584851497cc') }
];

export const DEFAULT_PRODUCTS = [
  { name: 'Luna Comfort Sofa', category: 'Sofa', price: 45999, oldPrice: 59999, rating: 4.8, reviews: 124, badge: 'Bestseller', size: '3-seater · 210 × 90 × 85 cm', material: 'Premium fabric, solid wood frame', description: 'A generously cushioned sofa with a timeless silhouette, designed for relaxed everyday living.', image: img('1555041469-a586c61ea9bc') },
  { name: 'Haven Double Bed', category: 'Bed', price: 37999, oldPrice: 49999, rating: 4.7, reviews: 98, badge: 'Popular', size: 'Double · 190 × 150 cm', material: 'Engineered wood, upholstered headboard', description: 'Bring a calm, hotel-inspired feeling to your bedroom with the Haven double bed.', image: img('1505693416388-ac5ce068fe85') },
  { name: 'Linea Wardrobe', category: 'Storage', price: 28999, oldPrice: 35999, rating: 4.6, reviews: 76, badge: 'New', size: '3-door · 180 × 55 × 210 cm', material: 'Laminated engineered wood', description: 'A clean, practical wardrobe with generous storage and a warm natural finish.', image: img('1595428774223-ef52624120d2') },
  { name: 'Oak Dining Set', category: 'Dining', price: 22999, oldPrice: 29999, rating: 4.8, reviews: 64, badge: 'Featured', size: '4-seater · Table 120 × 75 cm', material: 'Oak-finish tabletop, upholstered chairs', description: 'A welcoming dining set for everyday meals, conversations and celebrations.', image: img('1617806118233-18e1de247200') },
  { name: 'Marlow Accent Chair', category: 'Chair', price: 12999, oldPrice: 16999, rating: 4.5, reviews: 42, badge: '', size: 'Single · 78 × 82 × 86 cm', material: 'Textured upholstery, wood legs', description: 'A sculptural accent chair that makes a reading corner feel complete.', image: img('1567538096630-e0c55bd6374c') },
  { name: 'Terra Coffee Table', category: 'Table', price: 8999, oldPrice: 11999, rating: 4.6, reviews: 35, badge: 'New', size: '110 × 60 × 42 cm', material: 'Wood veneer', description: 'A versatile coffee table with warm tones and room for your everyday essentials.', image: img('1499933374294-4584851497cc') }
];
