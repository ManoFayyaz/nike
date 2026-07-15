import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 1,
    name: "Air Max 270",
    brand: "Nike",
    price: 150,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop&crop=center", // Red Nike shoe
    category: "Running",
    description: "The Nike Air Max 270 features a massive Max Air unit for comfort and style.",
    colors: ["Black", "White", "Red"],
    sizes: [7, 8, 9, 10, 11],
    rating: 4.5,
    reviews: 234,
    isNew: true
  },
  {
    id: 2,
    name: "Air Force 1 '07",
    brand: "Nike",
    price: 110,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop&crop=center", // White Air Force
    category: "Lifestyle",
    description: "The classic Air Force 1 returns with iconic style and premium leather.",
    colors: ["White", "Black"],
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.8,
    reviews: 1890,
    isNew: false
  },
  {
    id: 3,
    name: "Dunk Low",
    brand: "Nike",
    price: 120,
    originalPrice: 150,
    image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop&crop=center", // Green Dunk
    category: "Skateboarding",
    description: "The Dunk Low combines classic basketball style with modern comfort.",
    colors: ["Green", "White", "Purple"],
    sizes: [8, 9, 10, 11],
    rating: 4.6,
    reviews: 567,
    isSale: true
  },
  {
    id: 4,
    name: "Air Jordan 1 Mid",
    brand: "Jordan",
    price: 160,
    image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400&h=400&fit=crop&crop=center", // Jordan shoe
    category: "Basketball",
    description: "The Air Jordan 1 Mid delivers timeless style with premium materials.",
    colors: ["Red", "White", "Black"],
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.7,
    reviews: 1200,
    isNew: true
  },
  {
    id: 5,
    name: "React Infinity Run",
    brand: "Nike",
    price: 140,
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop&crop=center", // Running shoe
    category: "Running",
    description: "Engineered for comfort and stability with Nike React foam.",
    colors: ["Blue", "Pink", "White"],
    sizes: [7, 8, 9, 10],
    rating: 4.3,
    reviews: 345,
    isNew: false
  },
  {
    id: 6,
    name: "Air Zoom Pegasus 39",
    brand: "Nike",
    price: 130,
    originalPrice: 160,
    image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop&crop=center", // Nike running
    category: "Running",
    description: "Responsive cushioning and a breathable upper for daily runs.",
    colors: ["Black", "White", "Grey"],
    sizes: [8, 9, 10, 11, 12],
    rating: 4.4,
    reviews: 789,
    isSale: true
  },
  {
    id: 7,
    name: "Court Vision Low",
    brand: "Nike",
    price: 85,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop&crop=center", // Sneaker
    category: "Lifestyle",
    description: "Retro basketball style meets modern comfort in the Court Vision.",
    colors: ["White", "Black", "Red"],
    sizes: [7, 8, 9, 10],
    rating: 4.2,
    reviews: 456
  },
  {
    id: 8,
    name: "Air Max 90",
    brand: "Nike",
    price: 130,
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop&crop=center", // Air Max
    category: "Lifestyle",
    description: "Iconic '90s style with visible Air cushioning for all-day comfort.",
    colors: ["Red", "Blue", "Black"],
    sizes: [7, 8, 9, 10, 11],
    rating: 4.6,
    reviews: 2100
  },
  {
    id: 9,
    name: "Blazer Mid '77",
    brand: "Nike",
    price: 100,
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&h=400&fit=crop&crop=center", // Nike Blazer
    category: "Skateboarding",
    description: "Vintage basketball style with a retro-inspired design.",
    colors: ["White", "Black", "Orange"],
    sizes: [8, 9, 10, 11],
    rating: 4.3,
    reviews: 890,
    isNew: true
  },
  {
    id: 10,
    name: "Air VaporMax 2022",
    brand: "Nike",
    price: 190,
    image: "https://images.unsplash.com/photo-1549298916-f52d724204b4?w=400&h=400&fit=crop&crop=center", // Colorful Nike
    category: "Running",
    description: "Full-length VaporMax Air unit for unmatched comfort and style.",
    colors: ["Blue", "Silver", "Black"],
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.7,
    reviews: 567,
    isNew: true
  }
];