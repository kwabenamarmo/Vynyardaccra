import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import momentsCalmImg from "@/assets/moments-calm.webp";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const ExperienceSection = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <ScrollReveal stagger staggerDelay={0.12} className="lg:pr-8">
            <ScrollRevealChild>
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-6">
                Facilities & Venues
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl lg:text-5xl mb-8 leading-[1.15]">
                Absolute Privacy.
                <br />
                <span className="text-gradient-gold">On-Demand Anchor.</span>
              </h2>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="w-16 h-[2px] bg-primary mb-10" />
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 font-light">
                While we champion your absolute privacy and residential independence, your lifestyle 
                remains completely anchored. The Vynyard balances secluded private living with an array 
                of premium, highly specialised venues and frictionless residential services designed to 
                mirror the dynamic energy of the capital.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 font-light">
                From the Amazon Garden & Tsunami Bar to our state-of-the-art gym and quiet central pool, 
                every space is designed for you to engage entirely on your own terms.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <Link to="/experiences">
                <Button variant="goldOutline" size="lg" className="tracking-wider uppercase text-xs px-8 py-6 text-muted-foreground">
                  Explore Venues
                </Button>
              </Link>
            </ScrollRevealChild>
          </ScrollReveal>

          {/* Image */}
          <ScrollReveal direction="right">
            <div className="img-zoom rounded-sm overflow-hidden">
              <img src={momentsCalmImg} alt="The Vynyard experiences" className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
