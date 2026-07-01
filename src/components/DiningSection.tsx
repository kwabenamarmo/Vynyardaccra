import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import skyGarden from "@/assets/sky-garden.webp";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const DiningSection = () => {
  return (
    <section className="py-24 md:py-32 bg-muted/50">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="img-zoom rounded-sm overflow-hidden">
              <img
                src={skyGarden}
                alt="The Amazon Garden & Tsunami Bar"
                className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover"
                loading="lazy"
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal stagger staggerDelay={0.12} className="lg:pl-8">
            <ScrollRevealChild>
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-6">
                The Amazon Garden & Tsunami Bar
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl lg:text-5xl mb-8 leading-[1.15]">
                Your Everyday
                <br />
                <span className="text-gradient-gold">Retreat</span>
              </h2>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="w-16 h-[2px] bg-primary mb-10" />
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 font-light">
                This immersive rooftop venue is designed as a deep sensory escape—a place to completely 
                disconnect from the city. Every corner of the garden serves as a living gallery, displaying 
                handpicked artwork by local African artists, inviting you to explore their stories and 
                creative journeys.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 font-light">
                Beneath a musical pulse of down-tempo Tribal and Afro-House beats mixed with a subtle, 
                layered jungle soundscape, the atmosphere feels intensely alive, yet deeply exclusive.
              </p>
            </ScrollRevealChild>

            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 font-light">
                Complete your voyage of discovery with a sophisticated tasting menu inspired by rich, 
                authentic West African ingredients. For the ultimate wind-down, pair your plates with 
                an elite, global selection of world-class wines and hand-rolled premium cigars.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <Link to="/experiences">
                <Button 
                  variant="outline"
                  size="lg" 
                  className="border-foreground/20 hover:bg-foreground hover:text-background text-foreground tracking-wider uppercase text-xs px-8 py-6 font-medium transition-all duration-300"
                >
                  Explore Dining
                </Button>
              </Link>
            </ScrollRevealChild>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default DiningSection;
