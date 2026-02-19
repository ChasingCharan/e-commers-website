const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    name: 'Luxe Velvet Sofa', description: 'Timeless 3-seater sofa wrapped in premium velvet fabric with gold-tipped legs. Perfect centerpiece for any living room.',
    price: 1299, originalPrice: 1599, category: 'Living Room', subcategory: 'Sofas', brand: 'Artisan Home',
    thumbnail: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
    images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'],
    stock: 15, material: 'Velvet, Solid Wood', dimensions: { width: 220, height: 85, depth: 95, unit: 'cm' },
    colors: [{ name: 'Emerald Green', hex: '#2D6A4F' }, { name: 'Blush Pink', hex: '#F4ACB7' }, { name: 'Midnight Blue', hex: '#1B263B' }],
    tags: ['sofa', 'velvet', 'luxury', 'living room'], rating: 4.8, numReviews: 124, isFeatured: true, isNewArrival: false, discount: 18,
    sku: 'LVS-001',
  },
  {
    name: 'Scandinavian Oak Dining Table', description: 'Minimalist 6-seater dining table crafted from solid oak. Clean lines and natural grain make it a stunning centrepiece.',
    price: 899, originalPrice: 1099, category: 'Dining Room', subcategory: 'Tables', brand: 'Nordic Craft',
    thumbnail: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600',
    images: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800'],
    stock: 8, material: 'Solid Oak', dimensions: { width: 180, height: 75, depth: 90, unit: 'cm' },
    colors: [{ name: 'Natural Oak', hex: '#C19A6B' }, { name: 'Walnut', hex: '#5C4033' }],
    tags: ['dining table', 'oak', 'scandinavian', 'minimalist'], rating: 4.9, numReviews: 87, isFeatured: true, isNewArrival: false, discount: 18,
    sku: 'SDT-002',
  },
  {
    name: 'Marble & Brass Coffee Table', description: 'Sophisticated round coffee table with authentic Carrara marble top and hand-polished brass legs.',
    price: 649, originalPrice: null, category: 'Living Room', subcategory: 'Tables', brand: 'Casa Milano',
    thumbnail: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
    images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800'],
    stock: 20, material: 'Marble, Brass', dimensions: { width: 90, height: 45, depth: 90, unit: 'cm' },
    colors: [{ name: 'White Marble', hex: '#F5F5F0' }],
    tags: ['coffee table', 'marble', 'brass', 'luxury'], rating: 4.7, numReviews: 62, isFeatured: true, isNewArrival: true, discount: 0,
    sku: 'MBC-003',
  },
  {
    name: 'Rattan Pendant Light', description: 'Handwoven natural rattan pendant light. Casts beautiful warm shadows and adds organic texture to any room.',
    price: 189, originalPrice: 249, category: 'Lighting', subcategory: 'Pendant Lights', brand: 'Boho Studio',
    thumbnail: 'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600',
    images: ['https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=800'],
    stock: 35, material: 'Rattan, Iron', dimensions: { width: 50, height: 60, depth: 50, unit: 'cm' },
    colors: [{ name: 'Natural', hex: '#C8A96E' }, { name: 'Black', hex: '#1A1A1A' }],
    tags: ['pendant light', 'rattan', 'boho', 'lighting'], rating: 4.6, numReviews: 98, isFeatured: false, isNewArrival: true, discount: 24,
    sku: 'RPL-004',
  },
  {
    name: 'Platform Bed Frame — King', description: 'Low-profile platform bed with upholstered linen headboard. No box spring needed. Available in multiple fabrics.',
    price: 1099, originalPrice: 1349, category: 'Bedroom', subcategory: 'Beds', brand: 'Serenity Sleep',
    thumbnail: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600',
    images: ['https://images.unsplash.com/photo-1505693314120-0d443867891c?w=800'],
    stock: 12, material: 'Linen, Solid Pine', dimensions: { width: 183, height: 100, depth: 210, unit: 'cm' },
    colors: [{ name: 'Cream Linen', hex: '#F5F0E8' }, { name: 'Charcoal', hex: '#36454F' }, { name: 'Sage', hex: '#9CAF88' }],
    tags: ['bed frame', 'platform bed', 'linen', 'bedroom'], rating: 4.9, numReviews: 156, isFeatured: true, isNewArrival: false, discount: 18,
    sku: 'PBK-005',
  },
  {
    name: 'Concrete Planter Set (3pc)', description: 'Set of three handmade concrete planters in varying sizes. Minimalist design complements any interior greenery.',
    price: 89, originalPrice: null, category: 'Decor', subcategory: 'Planters', brand: 'Raw Form',
    thumbnail: 'https://images.unsplash.com/photo-1463320726281-696a485928c7?w=600',
    images: ['https://images.unsplash.com/photo-1463320726281-696a485928c7?w=800'],
    stock: 50, material: 'Concrete', dimensions: { width: 15, height: 20, depth: 15, unit: 'cm' },
    colors: [{ name: 'Grey Concrete', hex: '#9B9B9B' }, { name: 'Terracotta', hex: '#C47C5A' }],
    tags: ['planter', 'concrete', 'minimalist', 'decor'], rating: 4.5, numReviews: 43, isFeatured: false, isNewArrival: true, discount: 0,
    sku: 'CPS-006',
  },
  {
    name: 'Ergonomic Lounge Chair', description: 'Mid-century modern lounge chair with matching ottoman. Molded plywood shell with premium fabric upholstery.',
    price: 799, originalPrice: 999, category: 'Living Room', subcategory: 'Chairs', brand: 'Eames Studio',
    thumbnail: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600',
    images: ['https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800'],
    stock: 18, material: 'Molded Plywood, Wool', dimensions: { width: 80, height: 95, depth: 85, unit: 'cm' },
    colors: [{ name: 'Caramel Brown', hex: '#C8956C' }, { name: 'Black', hex: '#1A1A1A' }],
    tags: ['lounge chair', 'mid-century', 'ergonomic', 'ottoman'], rating: 4.8, numReviews: 78, isFeatured: true, isNewArrival: false, discount: 20,
    sku: 'ELC-007',
  },
  {
    name: 'Abstract Wall Art Print', description: 'Oversized framed abstract art print. Museum-quality giclée on archival paper with solid oak frame.',
    price: 299, originalPrice: 379, category: 'Decor', subcategory: 'Wall Art', brand: 'Gallery Co.',
    thumbnail: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600',
    images: ['https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800'],
    stock: 30, material: 'Paper, Oak Frame', dimensions: { width: 90, height: 120, depth: 3, unit: 'cm' },
    colors: [{ name: 'Warm Tones', hex: '#E8C99A' }, { name: 'Cool Blues', hex: '#6B8CAE' }],
    tags: ['wall art', 'print', 'abstract', 'decor'], rating: 4.6, numReviews: 51, isFeatured: false, isNewArrival: true, discount: 21,
    sku: 'AWA-008',
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    await Product.deleteMany();
    await User.deleteMany();
    console.log('Cleared existing data...');

    // Create admin user
    const admin = await User.create({
      name: 'Admin User', email: 'admin@interior.com', password: 'admin123', role: 'admin',
    });

    // Create test user
    await User.create({
      name: 'John Doe', email: 'john@example.com', password: 'user123', role: 'user',
    });

    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products and 2 users`);
    console.log('Admin: admin@interior.com / admin123');
    console.log('User: john@example.com / user123');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedDB();
