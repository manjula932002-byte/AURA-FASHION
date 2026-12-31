require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await Promise.all([
      User.deleteMany({}),
      Category.deleteMany({}),
      Product.deleteMany({}),
    ]);

    const admin = await User.create({
      name: 'Aura Admin',
      email: 'admin@aurafashion.com',
      password: 'Admin@123',
      phone: '+91 9876543210',
      role: 'admin',
    });

    const customer = await User.create({
      name: 'Aarav Mehta',
      email: 'customer@aurafashion.com',
      password: 'Customer@123',
      phone: '+91 9876501234',
      role: 'customer',
    });

    const categories = await Category.insertMany([
      {
        name: 'Evening Wear',
        slug: 'evening-wear',
        description: 'Tailored silhouettes and silk couture for evening occasions.',
      },
      {
        name: 'Outerwear',
        slug: 'outerwear',
        description: 'Cashmere coats, trench coats, and structured blazers.',
      },
      {
        name: 'Essentials',
        slug: 'essentials',
        description: 'Refined everyday wardrobe staples in organic cotton and linen.',
      },
      {
        name: 'Accessories',
        slug: 'accessories',
        description: 'Leather goods, silk scarves, and minimalist jewellery.',
      },
    ]);

    const [eveningCat, outerCat, essentialsCat, accessoriesCat] = categories;

    await Product.insertMany([
      {
        name: 'Champagne Silk Midi Dress',
        slug: 'champagne-silk-midi-dress',
        description:
          'Cut from 100% mulberry silk with a bias drape, delicate cowl neckline, and fluid midi hem. Designed for effortless evening elegance.',
        price: 12999,
        discountPrice: 9999,
        category: eveningCat._id,
        department: 'women',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80',
            alt: 'Champagne Silk Midi Dress',
          },
        ],
        sizes: ['XS', 'S', 'M', 'L'],
        colours: ['Champagne', 'Black', 'Ivory'],
        stock: 18,
        ratingsAverage: 4.9,
        ratingsCount: 24,
        isFeatured: true,
        isNewArrival: true,
        isBestSeller: true,
      },
      {
        name: 'Tailored Cashmere Trench Coat',
        slug: 'tailored-cashmere-trench-coat',
        description:
          'Double-breasted camel cashmere blend trench coat featuring horn buttons, structured lapels, and a removable waist belt.',
        price: 24999,
        discountPrice: 21499,
        category: outerCat._id,
        department: 'women',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80',
            alt: 'Tailored Cashmere Trench Coat',
          },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        colours: ['Beige', 'Camel', 'Black'],
        stock: 12,
        ratingsAverage: 4.8,
        ratingsCount: 19,
        isFeatured: true,
        isTrending: true,
        isBestSeller: true,
      },
      {
        name: 'Obsidian Wool Double-Breasted Blazer',
        slug: 'obsidian-wool-double-breasted-blazer',
        description:
          'Italian virgin wool blazer with sharp peak lapels, satin lining, and a modern tailored fit for formal and smart-casual styling.',
        price: 16999,
        discountPrice: 14499,
        category: outerCat._id,
        department: 'men',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
            alt: 'Obsidian Wool Double-Breasted Blazer',
          },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        colours: ['Black', 'Charcoal'],
        stock: 20,
        ratingsAverage: 4.7,
        ratingsCount: 15,
        isFeatured: true,
        isTrending: true,
      },
      {
        name: 'Ivory Linen Relaxed Shirt',
        slug: 'ivory-linen-relaxed-shirt',
        description:
          'Breathable European flax linen shirt with mother-of-pearl buttons and a relaxed resort collar.',
        price: 5499,
        discountPrice: 4499,
        category: essentialsCat._id,
        department: 'men',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
            alt: 'Ivory Linen Relaxed Shirt',
          },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        colours: ['Ivory', 'Beige', 'White'],
        stock: 35,
        ratingsAverage: 4.6,
        ratingsCount: 31,
        isNewArrival: true,
        isBestSeller: true,
      },
      {
        name: 'Junior Heritage Knit Cardigan',
        slug: 'junior-heritage-knit-cardigan',
        description:
          'Soft organic cotton-cashmere knit cardigan for kids, finished with gold-tone buttons and ribbed cuffs.',
        price: 4299,
        discountPrice: 3699,
        category: essentialsCat._id,
        department: 'kids',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=80',
            alt: 'Junior Heritage Knit Cardigan',
          },
        ],
        sizes: ['4Y', '6Y', '8Y', '10Y'],
        colours: ['Cream', 'Beige'],
        stock: 22,
        ratingsAverage: 4.8,
        ratingsCount: 11,
        isNewArrival: true,
        isFeatured: true,
      },
      {
        name: 'Aurelia Leather Structured Tote',
        slug: 'aurelia-leather-structured-tote',
        description:
          'Full-grain calfskin leather tote with brushed soft-gold hardware, suede interior, and detachable shoulder strap.',
        price: 18999,
        discountPrice: null,
        category: accessoriesCat._id,
        department: 'women',
        images: [
          {
            url: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
            alt: 'Aurelia Leather Structured Tote',
          },
        ],
        sizes: ['One Size'],
        colours: ['Tan', 'Black', 'Cream'],
        stock: 14,
        ratingsAverage: 4.9,
        ratingsCount: 28,
        isTrending: true,
        isBestSeller: true,
      },
    ]);

    console.log('Seeded Admin:', admin.email, '| Password: Admin@123');
    console.log('Seeded Customer:', customer.email, '| Password: Customer@123');
    console.log('Database seeded successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedData();
