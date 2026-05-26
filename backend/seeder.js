const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const products = [
  {
    name: 'iPhone 15 Pro',
    description: 'The latest iPhone with A17 Pro chip, titanium design, and pro camera system.',
    price: 999,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500',
    category: 'Electronics',
    brand: 'Apple',
    stock: 50,
    rating: 4.8,
    numReviews: 120,
  },
  {
    name: 'Samsung 4K Smart TV 55"',
    description: 'Crystal clear 4K display with smart features and HDR support.',
    price: 699,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f4834c?w=500',
    category: 'Electronics',
    brand: 'Samsung',
    stock: 30,
    rating: 4.5,
    numReviews: 89,
  },
  {
    name: 'Nike Air Max 270',
    description: 'Iconic Air Max cushioning with a sleek modern design for all-day comfort.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    category: 'Shoes',
    brand: 'Nike',
    stock: 100,
    rating: 4.6,
    numReviews: 200,
  },
  {
    name: 'MacBook Pro 14"',
    description: 'Supercharged by M3 Pro chip. Stunning Liquid Retina XDR display.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    category: 'Electronics',
    brand: 'Apple',
    stock: 20,
    rating: 4.9,
    numReviews: 75,
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling with 30-hour battery life.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    category: 'Electronics',
    brand: 'Sony',
    stock: 45,
    rating: 4.7,
    numReviews: 310,
  },
  {
    name: 'Adidas Ultraboost 23',
    description: 'Responsive Boost midsole returns energy with every step.',
    price: 190,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500',
    category: 'Shoes',
    brand: 'Adidas',
    stock: 80,
    rating: 4.4,
    numReviews: 150,
  },
  {
    name: 'iPad Air M2',
    description: 'Powerful M2 chip in a thin, light design with stunning display.',
    price: 749,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    category: 'Electronics',
    brand: 'Apple',
    stock: 35,
    rating: 4.7,
    numReviews: 95,
  },
  {
    name: 'Levi\'s 501 Original Jeans',
    description: 'The original straight fit jean. An American icon since 1873.',
    price: 89,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
    category: 'Clothing',
    brand: 'Levis',
    stock: 200,
    rating: 4.3,
    numReviews: 430,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Product.deleteMany({});
    console.log('Old products cleared');

    await Product.insertMany(products);
    console.log(`${products.length} products seeded successfully!`);

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();