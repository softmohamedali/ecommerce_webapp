import { 
  type Category, 
  type Product, 
  type CartItem, 
  type Order, 
  type User,
  type InsertCategory, 
  type InsertProduct, 
  type InsertCartItem, 
  type InsertOrder, 
  type UpsertUser,
  type CartItemWithProduct, 
  type ProductWithCategory,
  categories,
  products,
  cartItems,
  orders,
  users
} from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;

  // Products
  getProducts(filters?: { categoryId?: string; search?: string; featured?: boolean }): Promise<ProductWithCategory[]>;
  getProduct(id: string): Promise<ProductWithCategory | undefined>;
  getProductsByCategory(categoryId: string): Promise<ProductWithCategory[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Cart
  getCartItems(sessionId: string): Promise<CartItemWithProduct[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;

  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private orders: Map<string, Order>;
  private users: Map<string, User>;

  constructor() {
    this.categories = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    this.users = new Map();
    this.seedData();
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id!);
    const user: User = {
      ...userData,
      id: userData.id!,
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      createdAt: existingUser?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  private seedData() {
    // Seed categories
    const categoriesData: InsertCategory[] = [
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

    categoriesData.forEach(cat => {
      const category: Category = {
        ...cat,
        id: randomUUID(),
        productCount: 0,
        description: cat.description || null,
        imageUrl: cat.imageUrl || null,
      };
      this.categories.set(category.id, category);
    });

    // Seed products
    const categoryIds = Array.from(this.categories.values());
    const productsData: InsertProduct[] = [
      {
        name: "Premium Wireless Headphones",
        description: "Experience premium audio quality with these wireless headphones featuring noise cancellation, 30-hour battery life, and comfortable over-ear design. Perfect for music lovers and professionals.",
        price: "79.99",
        originalPrice: "94.99",
        categoryId: categoryIds[0].id,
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
        categoryId: categoryIds[1].id,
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
        categoryId: categoryIds[0].id,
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
        categoryId: categoryIds[2].id,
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
        categoryId: categoryIds[3].id,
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
        categoryId: categoryIds[2].id,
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

    productsData.forEach(prod => {
      const product: Product = {
        ...prod,
        id: randomUUID(),
        createdAt: new Date(),
        description: prod.description || null,
        originalPrice: prod.originalPrice || null,
        imageUrl: prod.imageUrl || null,
        categoryId: prod.categoryId || null,
        images: prod.images || null,
        inStock: prod.inStock ?? true,
        stockQuantity: prod.stockQuantity ?? 0,
        rating: prod.rating || null,
        reviewCount: prod.reviewCount ?? 0,
        tags: prod.tags || null,
        featured: prod.featured ?? false,
      };
      this.products.set(product.id, product);
    });

    // Update category product counts
    this.categories.forEach(category => {
      const count = Array.from(this.products.values()).filter(p => p.categoryId === category.id).length;
      this.categories.set(category.id, { ...category, productCount: count });
    });
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    return Array.from(this.categories.values()).find(cat => cat.slug === slug);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { 
      ...insertCategory, 
      id, 
      productCount: 0,
      description: insertCategory.description || null,
      imageUrl: insertCategory.imageUrl || null,
    };
    this.categories.set(id, category);
    return category;
  }

  async getProducts(filters?: { categoryId?: string; search?: string; featured?: boolean }): Promise<ProductWithCategory[]> {
    let products = Array.from(this.products.values());

    if (filters?.categoryId) {
      products = products.filter(p => p.categoryId === filters.categoryId);
    }

    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      products = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.description?.toLowerCase().includes(searchTerm) ||
        p.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    if (filters?.featured !== undefined) {
      products = products.filter(p => p.featured === filters.featured);
    }

    return products.map(product => ({
      ...product,
      category: product.categoryId ? this.categories.get(product.categoryId) || null : null,
    }));
  }

  async getProduct(id: string): Promise<ProductWithCategory | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;

    return {
      ...product,
      category: product.categoryId ? this.categories.get(product.categoryId) || null : null,
    };
  }

  async getProductsByCategory(categoryId: string): Promise<ProductWithCategory[]> {
    return this.getProducts({ categoryId });
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id, 
      createdAt: new Date(),
      description: insertProduct.description || null,
      originalPrice: insertProduct.originalPrice || null,
      imageUrl: insertProduct.imageUrl || null,
      categoryId: insertProduct.categoryId || null,
      images: insertProduct.images || null,
      inStock: insertProduct.inStock ?? true,
      stockQuantity: insertProduct.stockQuantity ?? 0,
      rating: insertProduct.rating || null,
      reviewCount: insertProduct.reviewCount ?? 0,
      tags: insertProduct.tags || null,
      featured: insertProduct.featured ?? false,
    };
    this.products.set(id, product);
    return product;
  }

  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    
    return items.map(item => {
      const product = this.products.get(item.productId);
      if (!product) throw new Error(`Product not found: ${item.productId}`);
      
      return {
        ...item,
        product,
      };
    });
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.sessionId === insertCartItem.sessionId && 
               item.productId === insertCartItem.productId &&
               item.selectedVariant === insertCartItem.selectedVariant
    );

    if (existingItem) {
      // Update quantity
      const updatedItem = { ...existingItem, quantity: existingItem.quantity + (insertCartItem.quantity ?? 1) };
      this.cartItems.set(existingItem.id, updatedItem);
      return updatedItem;
    } else {
      // Create new item
      const id = randomUUID();
      const cartItem: CartItem = { 
        ...insertCartItem, 
        id, 
        createdAt: new Date(),
        quantity: insertCartItem.quantity ?? 1,
        selectedVariant: insertCartItem.selectedVariant || null,
      };
      this.cartItems.set(id, cartItem);
      return cartItem;
    }
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem> {
    const item = this.cartItems.get(id);
    if (!item) throw new Error(`Cart item not found: ${id}`);

    const updatedItem = { ...item, quantity };
    this.cartItems.set(id, updatedItem);
    return updatedItem;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const items = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    items.forEach(item => this.cartItems.delete(item.id));
    return true;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id, 
      createdAt: new Date(),
      status: insertOrder.status || null,
    };
    this.orders.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async getCategoryBySlug(slug: string): Promise<Category | undefined> {
    const [category] = await db.select().from(categories).where(eq(categories.slug, slug));
    return category;
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const [category] = await db
      .insert(categories)
      .values(insertCategory)
      .returning();
    return category;
  }

  // Products
  async getProducts(filters?: { categoryId?: string; search?: string; featured?: boolean }): Promise<ProductWithCategory[]> {
    const baseQuery = db.select({
      id: products.id,
      name: products.name,
      description: products.description,
      price: products.price,
      originalPrice: products.originalPrice,
      categoryId: products.categoryId,
      imageUrl: products.imageUrl,
      images: products.images,
      inStock: products.inStock,
      stockQuantity: products.stockQuantity,
      rating: products.rating,
      reviewCount: products.reviewCount,
      tags: products.tags,
      featured: products.featured,
      createdAt: products.createdAt,
      category: categories,
    }).from(products).leftJoin(categories, eq(products.categoryId, categories.id));

    let result;
    if (filters?.categoryId && filters?.featured !== undefined) {
      result = await baseQuery.where(sql`${products.categoryId} = ${filters.categoryId} AND ${products.featured} = ${filters.featured}`);
    } else if (filters?.categoryId) {
      result = await baseQuery.where(eq(products.categoryId, filters.categoryId));
    } else if (filters?.featured !== undefined) {
      result = await baseQuery.where(eq(products.featured, filters.featured));
    } else {
      result = await baseQuery;
    }
    
    // Filter by search term in JavaScript since we need to check multiple fields
    let filteredResult = result;
    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredResult = result.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.description?.toLowerCase().includes(searchTerm) ||
        item.tags?.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    return filteredResult.map(item => ({
      id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      originalPrice: item.originalPrice,
      categoryId: item.categoryId,
      imageUrl: item.imageUrl,
      images: item.images,
      inStock: item.inStock,
      stockQuantity: item.stockQuantity,
      rating: item.rating,
      reviewCount: item.reviewCount,
      tags: item.tags,
      featured: item.featured,
      createdAt: item.createdAt,
      category: item.category,
    }));
  }

  async getProduct(id: string): Promise<ProductWithCategory | undefined> {
    const [result] = await db.select({
      id: products.id,
      name: products.name,
      description: products.description,
      price: products.price,
      originalPrice: products.originalPrice,
      categoryId: products.categoryId,
      imageUrl: products.imageUrl,
      images: products.images,
      inStock: products.inStock,
      stockQuantity: products.stockQuantity,
      rating: products.rating,
      reviewCount: products.reviewCount,
      tags: products.tags,
      featured: products.featured,
      createdAt: products.createdAt,
      category: categories,
    }).from(products)
      .leftJoin(categories, eq(products.categoryId, categories.id))
      .where(eq(products.id, id));

    if (!result) return undefined;

    return {
      id: result.id,
      name: result.name,
      description: result.description,
      price: result.price,
      originalPrice: result.originalPrice,
      categoryId: result.categoryId,
      imageUrl: result.imageUrl,
      images: result.images,
      inStock: result.inStock,
      stockQuantity: result.stockQuantity,
      rating: result.rating,
      reviewCount: result.reviewCount,
      tags: result.tags,
      featured: result.featured,
      createdAt: result.createdAt,
      category: result.category,
    };
  }

  async getProductsByCategory(categoryId: string): Promise<ProductWithCategory[]> {
    return this.getProducts({ categoryId });
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  // Cart operations
  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const result = await db.select({
      id: cartItems.id,
      sessionId: cartItems.sessionId,
      productId: cartItems.productId,
      quantity: cartItems.quantity,
      selectedVariant: cartItems.selectedVariant,
      createdAt: cartItems.createdAt,
      product: products,
    }).from(cartItems)
      .innerJoin(products, eq(cartItems.productId, products.id))
      .where(eq(cartItems.sessionId, sessionId));

    return result.map(item => ({
      id: item.id,
      sessionId: item.sessionId,
      productId: item.productId,
      quantity: item.quantity,
      selectedVariant: item.selectedVariant,
      createdAt: item.createdAt,
      product: item.product,
    }));
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItems = await db.select().from(cartItems)
      .where(sql`${cartItems.sessionId} = ${insertCartItem.sessionId} AND ${cartItems.productId} = ${insertCartItem.productId}`);

    const existingItem = existingItems.find((item: any) => item.selectedVariant === (insertCartItem.selectedVariant || null));

    if (existingItem) {
      // Update quantity
      const [updatedItem] = await db
        .update(cartItems)
        .set({ quantity: existingItem.quantity + (insertCartItem.quantity ?? 1) })
        .where(eq(cartItems.id, existingItem.id))
        .returning();
      return updatedItem;
    } else {
      // Create new item
      const [cartItem] = await db
        .insert(cartItems)
        .values(insertCartItem)
        .returning();
      return cartItem;
    }
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem> {
    const [cartItem] = await db
      .update(cartItems)
      .set({ quantity })
      .where(eq(cartItems.id, id))
      .returning();
    return cartItem;
  }

  async removeFromCart(id: string): Promise<boolean> {
    const result = await db.delete(cartItems).where(eq(cartItems.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const result = await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
    return (result.rowCount ?? 0) >= 0;
  }

  // Orders
  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const [order] = await db
      .insert(orders)
      .values(insertOrder)
      .returning();
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }
}

export const storage = new DatabaseStorage();
