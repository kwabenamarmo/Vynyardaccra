import { Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const SocialSection = () => {
  return (
    <section className="py-32 bg-gradient-to-b from-background to-secondary/5">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Newsletter Section */}
        <div className="text-center mb-24">
          <Badge variant="outline" className="mb-6 px-6 py-2">
            Stay In Touch
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-serif font-bold text-foreground mb-6 leading-tight">
            Join Our <span className="text-accent">Community</span>
          </h2>
          
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-8"></div>
          
          <p className="text-lg lg:text-xl text-muted-foreground font-light mb-12 tracking-wide max-w-2xl mx-auto">
            Subscribe to receive exclusive offers, luxury updates, and curated experiences delivered to your inbox
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-xl mx-auto mb-8">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 border border-border/50 rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-300 shadow-sm"
            />
            <Button variant="luxury" size="lg" className="px-10 py-4 shadow-lg hover:shadow-xl transition-all duration-300">
              <Mail className="w-5 h-5 mr-2" />
              Subscribe
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>

        {/* Instagram Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 px-6 py-2">
              Follow Our Journey
            </Badge>
            <h3 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-4">
              @thevynyardaccra
            </h3>
            <p className="text-muted-foreground">
              Experience luxury through our lens
            </p>
          </div>

          {/* Instagram Grid - Responsive */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-12">
            {Array.from({ length: 6 }).map((_, index) => (
              <a 
                key={index} 
                href="https://instagram.com/thevynyardaccra" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative aspect-square bg-muted rounded-lg overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Instagram className="w-8 h-8 text-primary/40 group-hover:text-primary group-hover:scale-125 transition-all duration-500" />
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500"></div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <Button 
              variant="elegant" 
              size="lg"
              className="px-8"
              onClick={() => window.open('https://instagram.com/thevynyardaccra', '_blank')}
            >
              <Instagram className="w-5 h-5 mr-2" />
              View on Instagram
            </Button>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="text-center">
          <h4 className="text-lg font-serif font-medium text-foreground mb-6">
            Connect With Us
          </h4>
          <div className="flex justify-center space-x-4">
            <a 
              href="https://instagram.com/thevynyardaccra" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-14 h-14 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center hover:from-primary hover:to-primary/80 hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg group"
            >
              <Instagram className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
            </a>
            <a 
              href="https://facebook.com/thevynyardaccra" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-14 h-14 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center hover:from-primary hover:to-primary/80 hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg group"
            >
              <Facebook className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
            </a>
            <a 
              href="https://twitter.com/thevynyardaccra" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-14 h-14 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center hover:from-primary hover:to-primary/80 hover:text-primary-foreground hover:scale-110 transition-all duration-300 shadow-md hover:shadow-lg group"
            >
              <Twitter className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialSection;