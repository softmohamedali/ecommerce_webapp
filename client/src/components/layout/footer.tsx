import { Link } from "wouter";
import { ShoppingCart, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail("");
    }
  };

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <ShoppingCart className="h-4 w-4 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-bold">ModernShop</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Your trusted destination for premium products at unbeatable prices. 
              Quality guaranteed with fast, reliable shipping.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-facebook">
                <i className="fab fa-facebook"></i>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-twitter">
                <i className="fab fa-twitter"></i>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram">
                <i className="fab fa-instagram"></i>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-linkedin">
                <i className="fab fa-linkedin"></i>
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">About Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">Contact</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-blog">Blog</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-careers">Careers</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-press">Press</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-help">Help Center</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-returns">Returns</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-shipping">Shipping Info</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-size-guide">Size Guide</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-track-order">Track Order</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Subscribe to get updates on new products and exclusive offers.
            </p>
            <form onSubmit={handleNewsletterSubscribe} className="flex">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-r-none"
                data-testid="input-newsletter"
              />
              <Button type="submit" className="rounded-l-none" data-testid="button-newsletter">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
        
        <hr className="border-border my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <div>© 2024 ModernShop. All rights reserved.</div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">Terms of Service</Link>
            <Link href="#" className="hover:text-foreground transition-colors" data-testid="link-cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
