import { Link } from "wouter";
import { ShoppingBag, ArrowLeft, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CartItem } from "@/components/cart/cart-item";
import { useCart } from "@/contexts/cart-context";
import { useUI } from "@/contexts/ui-context";

export default function Cart() {
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  const { setIsCheckoutModalOpen } = useUI();

  const subtotal = cartTotal;
  const shipping = cartTotal > 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleProceedToCheckout = () => {
    setIsCheckoutModalOpen(true);
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4" data-testid="text-empty-cart-title">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8" data-testid="text-empty-cart-subtitle">
            Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
          </p>
          <Link href="/products">
            <Button size="lg" data-testid="button-start-shopping">
              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-cart-title">Shopping Cart</h1>
          <p className="text-muted-foreground" data-testid="text-cart-item-count">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <Link href="/products">
          <Button variant="outline" data-testid="button-continue-shopping">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Button>
        </Link>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Items in Cart</CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearCart}
                className="text-destructive hover:text-destructive/80"
                data-testid="button-clear-cart"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Clear Cart
              </Button>
            </CardHeader>
            <CardContent className="space-y-0">
              {cartItems.map((item, index) => (
                <div key={item.id}>
                  <CartItem item={item} />
                  {index < cartItems.length - 1 && <Separator />}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal ({cartCount} items)</span>
                  <span data-testid="text-cart-page-subtotal">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span data-testid="text-cart-page-shipping">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping === 0 && cartTotal < 50 && (
                  <div className="text-xs text-muted-foreground">
                    Add ${(50 - cartTotal).toFixed(2)} more for free shipping
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span data-testid="text-cart-page-tax">${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span data-testid="text-cart-page-total">${total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={handleProceedToCheckout}
                data-testid="button-cart-page-checkout"
              >
                Proceed to Checkout
              </Button>

              <div className="text-center text-xs text-muted-foreground">
                Secure checkout powered by industry-leading encryption
              </div>

              {/* Trust Badges */}
              <div className="pt-4 border-t border-border">
                <div className="text-xs text-muted-foreground space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <span>🔒</span>
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <span>🚚</span>
                    <span>Fast Shipping</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2">
                    <span>↩️</span>
                    <span>Easy Returns</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
