import { useState } from "react";
import { Heart, Eye, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductWithCategory } from "@shared/schema";
import { useCart } from "@/contexts/cart-context";
import { useUI } from "@/contexts/ui-context";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: ProductWithCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addToCart } = useCart();
  const { setIsProductModalOpen, setSelectedProductId } = useUI();
  const { toast } = useToast();

  const discountPercentage = product.originalPrice 
    ? Math.round((1 - parseFloat(product.price) / parseFloat(product.originalPrice)) * 100)
    : 0;

  const handleAddToCart = () => {
    addToCart(product.id);
  };

  const handleQuickView = () => {
    setSelectedProductId(product.id);
    setIsProductModalOpen(true);
  };

  const handleToggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    toast({
      title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
      description: `${product.name} ${isWishlisted ? "removed from" : "added to"} your wishlist`,
    });
  };

  const renderStars = () => {
    const rating = parseFloat(product.rating || "0");
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-3 h-3 fill-yellow-400/50 text-yellow-400" />);
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-3 h-3 text-gray-300" />);
    }

    return stars;
  };

  return (
    <Card className="group cursor-pointer transition-all duration-200 hover:scale-105 hover:shadow-lg" data-testid={`card-product-${product.id}`}>
      <div className="relative">
        <img
          src={product.imageUrl || "https://via.placeholder.com/400x300"}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-lg"
          data-testid={`img-product-${product.id}`}
        />
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full hover:bg-white ${
            isWishlisted ? "text-red-500" : "text-muted-foreground"
          }`}
          onClick={handleToggleWishlist}
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
        </Button>
        {discountPercentage > 0 && (
          <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
            {discountPercentage}% OFF
          </Badge>
        )}
        {product.featured && (
          <Badge className="absolute top-2 left-2 bg-green-500 text-white">
            NEW
          </Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-card-foreground mb-2 line-clamp-2" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <div className="flex items-center mb-2">
          <div className="flex mr-2">
            {renderStars()}
          </div>
          <span className="text-sm text-muted-foreground" data-testid={`text-product-rating-${product.id}`}>
            {product.rating} ({product.reviewCount})
          </span>
        </div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through" data-testid={`text-product-original-price-${product.id}`}>
                ${product.originalPrice}
              </span>
            )}
          </div>
          <span className={`text-xs ${product.inStock ? "text-green-600" : "text-red-600"}`} data-testid={`text-product-stock-${product.id}`}>
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
        <div className="flex gap-2">
          <Button
            className="flex-1"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            Add to Cart
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleQuickView}
            data-testid={`button-quick-view-${product.id}`}
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
