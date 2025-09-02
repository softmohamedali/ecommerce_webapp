import { X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "./cart-item";
import { useCart } from "@/contexts/cart-context";
import { useUI } from "@/contexts/ui-context";

export function CartSidebar() {
  const { cartItems, cartTotal, cartCount } = useCart();
  const { isCartOpen, setIsCartOpen, setIsCheckoutModalOpen } = useUI();

  const subtotal = cartTotal;
  const shipping = cartTotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutModalOpen(true);
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full max-w-md p-0" data-testid="cart-sidebar">
        <div className="flex h-full flex-col">
          {/* Cart Header */}
          <SheetHeader className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <SheetTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Shopping Cart ({cartCount})
              </SheetTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsCartOpen(false)}
                data-testid="button-close-cart"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </SheetHeader>
          
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-4">Add some products to get started</p>
                <Button onClick={() => setIsCartOpen(false)} data-testid="button-continue-shopping">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
              ))
            )}
          </div>
          
          {/* Cart Summary */}
          {cartItems.length > 0 && (
            <div className="border-t border-border p-4 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span data-testid="text-cart-subtotal">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span data-testid="text-cart-shipping">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span data-testid="text-cart-tax">${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span data-testid="text-cart-total">${total.toFixed(2)}</span>
                </div>
              </div>
              
              <Button
                className="w-full"
                onClick={handleProceedToCheckout}
                data-testid="button-proceed-to-checkout"
              >
                Proceed to Checkout
              </Button>
              
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsCartOpen(false)}
                data-testid="button-continue-shopping-summary"
              >
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
