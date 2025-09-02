import { db } from "../server/db";
import { categories, products } from "@shared/schema";

async function seedDatabase() {
  console.log("Seeding database...");

  // Seed categories
  const categoriesData = [
    {
      name: "Electronics",
      slug: "electronics",
      description: "Latest gadgets and electronic devices",
      imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
    {
      name: "Clothing",
      slug: "clothing", 
      description: "Fashion and apparel for all occasions",
      imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
    {
      name: "Home & Garden",
      slug: "home-garden",
      description: "Everything for your home and garden",
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
    {
      name: "Sports",
      slug: "sports",
      description: "Sports equipment and athletic wear",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
    {
      name: "Books",
      slug: "books",
      description: "Books and educational materials",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    },
  ];

  const insertedCategories = await db.insert(categories).values(categoriesData).returning();
  console.log(`Inserted ${insertedCategories.length} categories`);

  // Seed products
  const productsData = [
    {
      name: "Premium Wireless Headphones",
      description: "Experience premium audio quality with these wireless headphones featuring noise cancellation, 30-hour battery life, and comfortable over-ear design. Perfect for music lovers and professionals.",
      price: "79.99",
      originalPrice: "94.99",
      categoryId: insertedCategories[0].id,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"],
      inStock: true,
      stockQuantity: 50,
      rating: "4.5",
      reviewCount: 124,
      tags: ["wireless", "audio", "electronics"],
      featured: true,
    },
    {
      name: "Vintage Leather Handbag",
      description: "Stylish and durable leather handbag crafted from premium materials. Features multiple compartments and a timeless design that complements any outfit.",
      price: "129.99",
      categoryId: insertedCategories[1].id,
      imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"],
      inStock: true,
      stockQuantity: 25,
      rating: "5.0",
      reviewCount: 67,
      tags: ["leather", "handbag", "fashion"],
      featured: true,
    },
    {
      name: "Smart Fitness Watch",
      description: "Advanced fitness tracking with heart rate monitoring, GPS, and 7-day battery life. Track your workouts, sleep, and daily activities with precision.",
      price: "199.99",
      categoryId: insertedCategories[0].id,
      imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      images: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"],
      inStock: true,
      stockQuantity: 35,
      rating: "4.2",
      reviewCount: 89,
      tags: ["smartwatch", "fitness", "electronics"],
      featured: true,
    },
    {
      name: "Ceramic Plant Pot Set",
      description: "Beautiful set of 3 ceramic plant pots in different sizes. Perfect for indoor plants and adds a modern touch to your home decor.",
      price: "45.99",
      categoryId: insertedCategories[2].id,
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      images: ["https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"],
      inStock: true,
      stockQuantity: 100,
      rating: "4.8",
      reviewCount: 156,
      tags: ["ceramic", "planters", "home decor"],
      featured: true,
    },
    {
      name: "Professional Running Shoes",
      description: "High-performance running shoes with advanced cushioning and breathable mesh design. Perfect for long-distance running and daily training.",
      price: "89.99",
      categoryId: insertedCategories[3].id,
      imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"],
      inStock: true,
      stockQuantity: 75,
      rating: "4.6",
      reviewCount: 203,
      tags: ["running", "shoes", "sports"],
      featured: false,
    },
    {
      name: "Modern LED Desk Lamp",
      description: "Adjustable LED desk lamp with touch controls and multiple brightness levels. Energy-efficient and perfect for office or study environments.",
      price: "34.99",
      categoryId: insertedCategories[2].id,
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
      images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"],
      inStock: true,
      stockQuantity: 60,
      rating: "4.3",
      reviewCount: 78,
      tags: ["LED", "lamp", "office"],
      featured: false,
    },
  ];

  const insertedProducts = await db.insert(products).values(productsData).returning();
  console.log(`Inserted ${insertedProducts.length} products`);

  console.log("Database seeded successfully!");
}

seedDatabase().catch(console.error);