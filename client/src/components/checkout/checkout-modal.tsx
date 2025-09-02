import { useState } from "react";
import { X, CreditCard, Truck, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/cart-context";
import { useUI } from "@/contexts/ui-context";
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

export function CheckoutModal() {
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
  const { isCheckoutModalOpen, setIsCheckoutModalOpen } = useUI();
  const { toast } = useToast();

  const subtotal = cartTotal;
  const shipping = form.shippingMethod === "express" ? 9.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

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
      // Get session ID from cart context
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

  const handleClose = () => {
    setIsCheckoutModalOpen(false);
    if (step === 3) {
      // Reset to step 1 for next time
      setStep(1);
      setOrderId(null);
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        city: "",
        zipCode: "",
        shippingMethod: "standard",
      });
    }
  };

  return (
    <Dialog open={isCheckoutModalOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl w-full h-[90vh] p-0" data-testid="modal-checkout">
        <div className="flex h-full">
          {/* Checkout Form */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Checkout</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleClose}
                data-testid="button-close-checkout"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            
            {/* Progress Steps */}
            <div className="flex items-center mb-8">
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
              <div className="flex-1 h-px bg-border mx-4"></div>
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
              <div className="flex-1 h-px bg-border mx-4"></div>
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
            
            {/* Step Content */}
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">Shipping Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={form.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={form.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      data-testid="input-last-name"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      data-testid="input-email"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={form.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      data-testid="input-address"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={form.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      data-testid="input-city"
                    />
                  </div>
                  <div>
                    <Label htmlFor="zipCode">ZIP Code</Label>
                    <Input
                      id="zipCode"
                      value={form.zipCode}
                      onChange={(e) => handleInputChange("zipCode", e.target.value)}
                      data-testid="input-zip-code"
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
                  className="w-full"
                  onClick={handleProceedToPayment}
                  data-testid="button-proceed-to-payment"
                >
                  Continue to Payment
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">Payment Information</h3>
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
                        data-testid="input-expiry-date"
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
                    onClick={() => setStep(1)}
                    data-testid="button-back-to-shipping"
                  >
                    Back to Shipping
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    data-testid="button-place-order"
                  >
                    {isProcessing ? "Processing..." : `Place Order - $${total.toFixed(2)}`}
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 text-center">
                <div className="flex justify-center">
                  <CheckCircle className="h-16 w-16 text-green-500" />
                </div>
                <h3 className="text-2xl font-semibold text-green-600">Order Confirmed!</h3>
                <p className="text-muted-foreground">
                  Thank you for your purchase. Your order has been successfully placed.
                </p>
                {orderId && (
                  <div className="bg-muted/30 border border-border rounded-lg p-4">
                    <p className="font-medium">Order ID: <span className="text-primary" data-testid="text-order-id">{orderId}</span></p>
                    <p className="text-sm text-muted-foreground mt-1">
                      You will receive a confirmation email shortly.
                    </p>
                  </div>
                )}
                <Button
                  className="w-full"
                  onClick={handleClose}
                  data-testid="button-continue-shopping-final"
                >
                  Continue Shopping
                </Button>
              </div>
            )}
          </div>
          
          {/* Order Summary */}
          <div className="w-full lg:w-96 bg-muted/30 p-6">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-3">
                  <img
                    src={item.product.imageUrl || "https://via.placeholder.com/60x60"}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-lg object-cover"
                    data-testid={`img-checkout-item-${item.id}`}
                  />
                  <div className="flex-1">
                    <div className="font-medium text-sm" data-testid={`text-checkout-item-name-${item.id}`}>
                      {item.product.name}
                    </div>
                    <div className="text-xs text-muted-foreground" data-testid={`text-checkout-item-quantity-${item.id}`}>
                      Qty: {item.quantity}
                    </div>
                  </div>
                  <div className="font-medium text-sm" data-testid={`text-checkout-item-price-${item.id}`}>
                    ${(parseFloat(item.product.price) * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 text-sm border-t border-border pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span data-testid="text-checkout-subtotal">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span data-testid="text-checkout-shipping">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span data-testid="text-checkout-tax">${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-base">
                <span>Total</span>
                <span data-testid="text-checkout-total">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
