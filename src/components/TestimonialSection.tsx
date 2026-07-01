import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import experienceLobby from "@/assets/experience-lobby.webp";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const TestimonialSection = () => {
  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <img
              src={experienceLobby}
              alt="The Vynyard luxury lobby interior"
              className="w-full h-[500px] object-cover rounded-lg shadow-elegant"
              loading="lazy"
            />
          </ScrollReveal>

          {/* Content - Quote */}
          <ScrollReveal stagger staggerDelay={0.12}>
            <ScrollRevealChild>
              <blockquote className="text-xl lg:text-2xl font-serif leading-relaxed text-foreground mb-8">
                "As we envisioned The Vynyard, we continuously returned to the idea of how exceptional 
                design creates lasting memories. We crafted every space to frame precious moments and 
                allow extraordinary experiences to unfold."
              </blockquote>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="mb-8">
                <p className="text-foreground font-medium mb-1">- Chief Design Officer</p>
                <p className="text-muted-foreground text-sm">The Vynyard, Accra</p>
              </div>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <Link to="/story">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="uppercase tracking-wider px-8 py-3"
                >
                  read more
                </Button>
              </Link>
            </ScrollRevealChild>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
