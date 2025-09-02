import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartItemWithProduct } from "@shared/schema";
import { useCart } from "@/contexts/cart-context";

interface CartItemProps {
  item: CartItemWithProduct;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  const handleUpdateQuantity = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(item.id);
    } else {
      updateQuantity(item.id, newQuantity);
    }
  };

  return (
    <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-border last:border-b-0" data-testid={`cart-item-${item.id}`}>
      <img
        src={item.product.imageUrl || "https://via.placeholder.com/80x80"}
        alt={item.product.name}
        className="w-16 h-16 rounded-lg object-cover"
        data-testid={`img-cart-item-${item.id}`}
      />
      <div className="flex-1">
        <h3 className="font-medium text-card-foreground" data-testid={`text-cart-item-name-${item.id}`}>
          {item.product.name}
        </h3>
        {item.selectedVariant && (
          <p className="text-sm text-muted-foreground" data-testid={`text-cart-item-variant-${item.id}`}>
            {item.selectedVariant}
          </p>
        )}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              className="w-6 h-6"
              onClick={() => handleUpdateQuantity(item.quantity - 1)}
              data-testid={`button-decrease-quantity-${item.id}`}
            >
              <Minus className="h-3 w-3" />
            </Button>
            <span className="text-sm font-medium" data-testid={`text-cart-item-quantity-${item.id}`}>
              {item.quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="w-6 h-6"
              onClick={() => handleUpdateQuantity(item.quantity + 1)}
              data-testid={`button-increase-quantity-${item.id}`}
            >
              <Plus className="h-3 w-3" />
            </Button>
          </div>
          <div className="text-right">
            <div className="font-semibold" data-testid={`text-cart-item-price-${item.id}`}>
              ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-destructive hover:text-destructive/80 p-0 h-auto"
              onClick={() => removeItem(item.id)}
              data-testid={`button-remove-item-${item.id}`}
            >
              <Trash2 className="h-3 w-3 mr-1" />
              Remove
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
