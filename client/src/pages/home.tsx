import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { useQuery } from "@tanstack/react-query";
import { Category, ProductWithCategory } from "@shared/schema";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: products = [] } = useQuery<ProductWithCategory[]>({
    queryKey: ["/api/products"],
    select: (data) => {
      let filtered = data;
      
      if (activeFilter !== "all") {
        const category = categories.find(cat => cat.slug === activeFilter);
        if (category) {
          filtered = data.filter(product => product.categoryId === category.id);
        }
      }
      
      // Sort products
      switch (sortBy) {
        case "price-low":
          return [...filtered].sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        case "price-high":
          return [...filtered].sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        case "name":
          return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        case "rating":
          return [...filtered].sort((a, b) => parseFloat(b.rating || "0") - parseFloat(a.rating || "0"));
        default:
          return filtered;
      }
    },
  });

  const featuredProducts = products.filter(product => product.featured).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="text-hero-title">
                Discover Amazing Products
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-primary-foreground/90" data-testid="text-hero-subtitle">
                Shop the latest trends with unbeatable prices and fast shipping
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-100" data-testid="button-shop-now">
                    Shop Now
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" data-testid="button-learn-more">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Shopping hero"
                className="rounded-xl shadow-2xl"
                data-testid="img-hero"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-categories-title">
              Shop by Category
            </h2>
            <p className="text-muted-foreground text-lg" data-testid="text-categories-subtitle">
              Find exactly what you're looking for
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group cursor-pointer"
                data-testid={`card-category-${category.slug}`}
              >
                <div className="bg-card rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-all duration-200 group-hover:scale-105">
                  <img
                    src={category.imageUrl || "https://via.placeholder.com/300x200"}
                    alt={category.name}
                    className="w-full h-32 object-cover rounded-lg mb-4"
                    data-testid={`img-category-${category.slug}`}
                  />
                  <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors" data-testid={`text-category-name-${category.slug}`}>
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid={`text-category-count-${category.slug}`}>
                    {category.productCount}+ products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="text-featured-title">
                Featured Products
              </h2>
              <p className="text-muted-foreground text-lg" data-testid="text-featured-subtitle">
                Hand-picked favorites just for you
              </p>
            </div>
            <Link href="/products">
              <Button variant="outline" className="hidden md:flex items-center" data-testid="button-view-all">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          
          {/* Product Filters */}
          <div className="flex flex-wrap gap-4 mb-8">
            <Button
              variant={activeFilter === "all" ? "default" : "outline"}
              onClick={() => setActiveFilter("all")}
              data-testid="button-filter-all"
            >
              All
            </Button>
            {categories.slice(0, 4).map((category) => (
              <Button
                key={category.id}
                variant={activeFilter === category.slug ? "default" : "outline"}
                onClick={() => setActiveFilter(category.slug)}
                data-testid={`button-filter-${category.slug}`}
              >
                {category.name}
              </Button>
            ))}
            
            <div className="flex items-center ml-auto">
              <label className="text-sm text-muted-foreground mr-2">Sort by:</label>
              <select
                className="bg-muted border border-input rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                data-testid="select-sort"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name A-Z</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
          
          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {/* Load More Button */}
          <div className="text-center mt-12">
            <Link href="/products">
              <Button variant="outline" size="lg" data-testid="button-load-more">
                Load More Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
