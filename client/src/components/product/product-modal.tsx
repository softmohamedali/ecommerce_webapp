import { useState } from "react";
import { X, Star, Heart, Truck, RotateCcw, Shield, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { useQuery } from "@tanstack/react-query";
import { ProductWithCategory } from "@shared/schema";
import { useCart } from "@/contexts/cart-context";
import { useUI } from "@/contexts/ui-context";
import { useToast } from "@/hooks/use-toast";

export function ProductModal() {
  const [selectedColor, setSelectedColor] = useState("black");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const { addToCart } = useCart();
  const { isProductModalOpen, setIsProductModalOpen, selectedProductId } = useUI();
  const { toast } = useToast();

  const { data: product, isLoading } = useQuery<ProductWithCategory>({
    queryKey: ["/api/products", selectedProductId],
    enabled: !!selectedProductId,
  });

  const handleAddToCart = () => {
    if (product) {
      addToCart(product.id, quantity, selectedColor);
      setIsProductModalOpen(false);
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

  const discountPercentage = product?.originalPrice 
    ? Math.round((1 - parseFloat(product.price) / parseFloat(product.originalPrice)) * 100)
    : 0;

  return (
    <Dialog open={isProductModalOpen} onOpenChange={setIsProductModalOpen}>
      <DialogContent className="max-w-4xl w-full h-[90vh] p-0" data-testid="modal-product">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          </div>
        ) : product ? (
          <div className="flex h-full">
            {/* Product Image */}
            <div className="flex-1 bg-muted/30 relative">
              <img
                src={product.imageUrl || "https://via.placeholder.com/800x800"}
                alt={product.name}
                className="w-full h-full object-cover"
                data-testid="img-product-modal"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full"
                onClick={() => setIsProductModalOpen(false)}
                data-testid="button-close-modal"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Product Details */}
            <div className="w-full lg:w-96 p-6 overflow-y-auto">
              <div className="mb-4">
                <h1 className="text-2xl font-bold mb-2" data-testid="text-modal-product-name">{product.name}</h1>
                <div className="flex items-center mb-4">
                  <div className="flex mr-2">
                    {renderStars()}
                  </div>
                  <span className="text-sm text-muted-foreground" data-testid="text-modal-product-rating">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="text-3xl font-bold text-primary" data-testid="text-modal-product-price">
                    ${product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through" data-testid="text-modal-product-original-price">
                      ${product.originalPrice}
                    </span>
                  )}
                  {discountPercentage > 0 && (
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      {discountPercentage}% OFF
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Description</h3>
                <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-modal-product-description">
                  {product.description}
                </p>
              </div>
              
              <div className="mb-6">
                <h3 className="font-semibold mb-3">Options</h3>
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
                      <span className="font-medium" data-testid="text-modal-quantity">{quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(quantity + 1)}
                        data-testid="button-increase-quantity"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  data-testid="button-modal-add-to-cart"
                >
                  Add to Cart - ${(parseFloat(product.price) * quantity).toFixed(2)}
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleAddToWishlist}
                  data-testid="button-modal-wishlist"
                >
                  <Heart className={`mr-2 h-4 w-4 ${isWishlisted ? "fill-current text-red-500" : ""}`} />
                  {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                </Button>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <Truck className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span>Free shipping on orders over $50</span>
                  </div>
                  <div className="flex items-center">
                    <RotateCcw className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span>30-day return policy</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="mr-2 h-4 w-4 text-muted-foreground" />
                    <span>2-year warranty included</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p>Product not found</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
