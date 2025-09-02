import { useState } from "react";
import { useRoute, Link } from "wouter";
import { ArrowLeft, Heart, Star, Minus, Plus, Truck, RotateCcw, Shield, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import { ProductWithCategory } from "@shared/schema";
import { useCart } from "@/contexts/cart-context";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const [selectedColor, setSelectedColor] = useState("black");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const { addToCart } = useCart();
  const { toast } = useToast();

  const { data: product, isLoading, error } = useQuery<ProductWithCategory>({
    queryKey: ["/api/products", params?.id],
    enabled: !!params?.id,
  });

  const handleAddToCart = () => {
    if (product) {
      addToCart(product.id, quantity, selectedColor);
      toast({
        title: "Added to cart",
        description: `${product.name} has been added to your cart`,
      });
    }
  };

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: `${product?.name} ${isWishlisted ? "removed from" : "added to"} your wishlist`,
    });
  };

  const renderStars = () => {
    if (!product) return null;
    
    const rating = parseFloat(product.rating || "0");
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />);
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Link href="/products">
            <Button>Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  const discountPercentage = product.originalPrice 
    ? Math.round((1 - parseFloat(product.price) / parseFloat(product.originalPrice)) * 100)
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
        <Link href="/" className="hover:text-foreground" data-testid="link-breadcrumb-home">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-foreground" data-testid="link-breadcrumb-products">Products</Link>
        <span>/</span>
        {product.category && (
          <>
            <Link href={`/products?category=${product.category.slug}`} className="hover:text-foreground" data-testid="link-breadcrumb-category">
              {product.category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-foreground" data-testid="text-breadcrumb-current">{product.name}</span>
      </nav>

      {/* Back Button */}
      <Link href="/products">
        <Button variant="ghost" className="mb-8" data-testid="button-back-to-products">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Products
        </Button>
      </Link>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src={product.imageUrl || "https://via.placeholder.com/800x800"}
              alt={product.name}
              className="w-full h-full object-cover"
              data-testid="img-product-detail"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.slice(0, 4).map((image, index) => (
                <div key={index} className="aspect-square bg-muted rounded-lg overflow-hidden cursor-pointer hover:opacity-80">
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                    data-testid={`img-product-thumbnail-${index}`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-4" data-testid="text-product-detail-name">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="flex mr-2">
                {renderStars()}
              </div>
              <span className="text-sm text-muted-foreground" data-testid="text-product-detail-rating">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-3 mb-6">
              <span className="text-4xl font-bold text-primary" data-testid="text-product-detail-price">
                ${product.price}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-muted-foreground line-through" data-testid="text-product-detail-original-price">
                    ${product.originalPrice}
                  </span>
                  <Badge className="bg-green-100 text-green-800" data-testid="text-product-detail-discount">
                    {discountPercentage}% OFF
                  </Badge>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="mb-6">
              <span className={`text-sm font-medium ${product.inStock ? "text-green-600" : "text-red-600"}`} data-testid="text-product-detail-stock">
                {product.inStock ? `In Stock (${product.stockQuantity} available)` : "Out of Stock"}
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground leading-relaxed" data-testid="text-product-detail-description">
              {product.description}
            </p>
          </div>

          {/* Product Options */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Color</label>
              <div className="flex space-x-2">
                <button
                  className={`w-8 h-8 bg-black rounded-full border-2 ${
                    selectedColor === "black" ? "border-primary" : "border-border"
                  }`}
                  onClick={() => setSelectedColor("black")}
                  data-testid="button-color-black"
                />
                <button
                  className={`w-8 h-8 bg-white rounded-full border-2 ${
                    selectedColor === "white" ? "border-primary" : "border-border"
                  }`}
                  onClick={() => setSelectedColor("white")}
                  data-testid="button-color-white"
                />
                <button
                  className={`w-8 h-8 bg-blue-600 rounded-full border-2 ${
                    selectedColor === "blue" ? "border-primary" : "border-border"
                  }`}
                  onClick={() => setSelectedColor("blue")}
                  data-testid="button-color-blue"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="button-decrease-quantity"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-medium min-w-[2rem] text-center" data-testid="text-quantity">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  disabled={product.stockQuantity ? quantity >= product.stockQuantity : false}
                  data-testid="button-increase-quantity"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              data-testid="button-add-to-cart"
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Add to Cart - ${(parseFloat(product.price) * quantity).toFixed(2)}
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={handleAddToWishlist}
              data-testid="button-add-to-wishlist"
            >
              <Heart className={`mr-2 h-5 w-5 ${isWishlisted ? "fill-current text-red-500" : ""}`} />
              {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            </Button>
          </div>

          <Separator />

          {/* Product Features */}
          <div className="space-y-3">
            <h3 className="font-semibold">Features & Benefits</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <Truck className="mr-3 h-4 w-4 text-muted-foreground" />
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="flex items-center">
                <RotateCcw className="mr-3 h-4 w-4 text-muted-foreground" />
                <span>30-day return policy</span>
              </div>
              <div className="flex items-center">
                <Shield className="mr-3 h-4 w-4 text-muted-foreground" />
                <span>2-year warranty included</span>
              </div>
            </div>
          </div>

          {/* Tags */}
          {product.tags && product.tags.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" data-testid={`badge-tag-${index}`}>
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
