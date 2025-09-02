import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, CreditCard, CheckCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/cart-context";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { InsertOrder } from "@shared/schema";

interface CheckoutForm {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  zipCode: string;
  shippingMethod: string;
}

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutForm>({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    shippingMethod: "standard",
  });

  const { cartItems, cartTotal, clearCart } = useCart();
  const { toast } = useToast();

  const subtotal = cartTotal;
  const shipping = form.shippingMethod === "express" ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  // Redirect if cart is empty
  if (cartItems.length === 0 && step < 3) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-muted-foreground mb-8">
            Add some items to your cart before proceeding to checkout.
          </p>
          <Link href="/products">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleProceedToPayment = () => {
    if (!form.firstName || !form.lastName || !form.email || !form.address || !form.city || !form.zipCode) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    try {
      const sessionId = localStorage.getItem("sessionId") || "";
      
      const orderData: InsertOrder = {
        sessionId,
        customerEmail: form.email,
        customerName: `${form.firstName} ${form.lastName}`,
        shippingAddress: `${form.address}, ${form.city} ${form.zipCode}`,
        totalAmount: total.toString(),
        status: "confirmed",
      };

      const order = await api.post<{ id: string }>("/api/orders", orderData);
      setOrderId(order.id);
      clearCart();
      setStep(3);
      
      toast({
        title: "Order placed successfully!",
        description: `Your order #${order.id} has been confirmed`,
      });
    } catch (error) {
      toast({
        title: "Error placing order",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBackToShopping = () => {
    setLocation("/products");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-checkout-title">Checkout</h1>
          {step < 3 && (
            <p className="text-muted-foreground">
              Complete your purchase in {step === 1 ? "2" : "1"} more step{step === 1 ? "s" : ""}
            </p>
          )}
        </div>
        {step < 3 && (
          <Link href="/cart">
            <Button variant="outline" data-testid="button-back-to-cart">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Cart
            </Button>
          </Link>
        )}
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}>
            1
          </div>
          <span className={`ml-2 font-medium ${step >= 1 ? "text-foreground" : "text-muted-foreground"}`}>
            Shipping
          </span>
        </div>
        <div className="flex-1 h-px bg-border mx-4 max-w-24"></div>
        <div className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 2 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}>
            2
          </div>
          <span className={`ml-2 font-medium ${step >= 2 ? "text-foreground" : "text-muted-foreground"}`}>
            Payment
          </span>
        </div>
        <div className="flex-1 h-px bg-border mx-4 max-w-24"></div>
        <div className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
            step >= 3 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
          }`}>
            3
          </div>
          <span className={`ml-2 font-medium ${step >= 3 ? "text-foreground" : "text-muted-foreground"}`}>
            Confirmation
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      value={form.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      data-testid="input-checkout-first-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      value={form.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      data-testid="input-checkout-last-name"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      data-testid="input-checkout-email"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address *</Label>
                    <Input
                      id="address"
                      value={form.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      data-testid="input-checkout-address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      value={form.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      data-testid="input-checkout-city"
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code *</Label>
                    <Input
                      id="zipCode"
                      value={form.zipCode}
                      onChange={(e) => handleInputChange("zipCode", e.target.value)}
                      data-testid="input-checkout-zip"
                    />
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Shipping Method</h4>
                  <RadioGroup
                    value={form.shippingMethod}
                    onValueChange={(value) => handleInputChange("shippingMethod", value)}
                  >
                    <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
                      <RadioGroupItem value="standard" id="standard" />
                      <div className="flex-1">
                        <Label htmlFor="standard" className="font-medium cursor-pointer">
                          Standard Shipping
                        </Label>
                        <div className="text-sm text-muted-foreground">5-7 business days</div>
                      </div>
                      <div className="font-medium">Free</div>
                    </div>
                    <div className="flex items-center space-x-2 p-3 border border-input rounded-lg">
                      <RadioGroupItem value="express" id="express" />
                      <div className="flex-1">
                        <Label htmlFor="express" className="font-medium cursor-pointer">
                          Express Shipping
                        </Label>
                        <div className="text-sm text-muted-foreground">2-3 business days</div>
                      </div>
                      <div className="font-medium">$9.99</div>
                    </div>
                  </RadioGroup>
                </div>
                
                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleProceedToPayment}
                  data-testid="button-checkout-continue"
                >
                  Continue to Payment
                </Button>
              </CardContent>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Payment Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted/30 border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard className="h-5 w-5 text-muted-foreground" />
                    <span className="font-medium">Mock Payment</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    This is a demo checkout. No real payment will be processed.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      data-testid="input-card-number"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiryDate">Expiry Date</Label>
                      <Input
                        id="expiryDate"
                        placeholder="MM/YY"
                        data-testid="input-expiry"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        data-testid="input-cvv"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setStep(1)}
                    data-testid="button-back-to-shipping"
                  >
                    Back to Shipping
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1"
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    data-testid="button-place-order"
                  >
                    {isProcessing ? "Processing..." : `Place Order - $${total.toFixed(2)}`}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {step === 3 && (
            <Card>
              <CardContent className="text-center py-12">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                <h2 className="text-2xl font-semibold text-green-600 mb-4" data-testid="text-order-success">
                  Order Confirmed!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Thank you for your purchase. Your order has been successfully placed.
                </p>
                {orderId && (
                  <div className="bg-muted/30 border border-border rounded-lg p-4 mb-6">
                    <p className="font-medium">
                      Order ID: <span className="text-primary" data-testid="text-final-order-id">{orderId}</span>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      You will receive a confirmation email shortly.
                    </p>
                  </div>
                )}
                <Button
                  size="lg"
                  onClick={handleBackToShopping}
                  data-testid="button-continue-shopping-checkout"
                >
                  Continue Shopping
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Order Summary */}
        {step < 3 && (
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <img
                        src={item.product.imageUrl || "https://via.placeholder.com/60x60"}
                        alt={item.product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                        data-testid={`img-checkout-summary-${item.id}`}
                      />
                      <div className="flex-1">
                        <div className="font-medium text-sm" data-testid={`text-checkout-summary-name-${item.id}`}>
                          {item.product.name}
                        </div>
                        <div className="text-xs text-muted-foreground" data-testid={`text-checkout-summary-qty-${item.id}`}>
                          Qty: {item.quantity}
                        </div>
                      </div>
                      <div className="font-medium text-sm" data-testid={`text-checkout-summary-price-${item.id}`}>
                        ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2 text-sm border-t border-border pt-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span data-testid="text-checkout-summary-subtotal">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span data-testid="text-checkout-summary-shipping">
                      {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span data-testid="text-checkout-summary-tax">${tax.toFixed(2)}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-semibold text-base">
                    <span>Total</span>
                    <span data-testid="text-checkout-summary-total">${total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
