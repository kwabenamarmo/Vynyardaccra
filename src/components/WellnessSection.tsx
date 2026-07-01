import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import wellnessImage from "@/assets/wellness-index.webp";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const WellnessSection = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <ScrollReveal stagger staggerDelay={0.12} className="order-2 lg:order-1 lg:pr-8">
            <ScrollRevealChild>
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-6">
                Wellness & Fitness
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl lg:text-5xl mb-8 leading-[1.15]">
                Strength Meets
                <br />
                <span className="text-gradient-gold">Stillness</span>
              </h2>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="w-16 h-[2px] bg-primary mb-10" />
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 font-light">
                Maintain your peak physical baseline without leaving the estate. Our high-performance 
                fitness centre is fully air-conditioned and stocked with premium cardio and 
                strength-training equipment. Specially curated for the global traveller who prioritises 
                wellness, it allows you to hit your health goals entirely on your own timeline.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 font-light">
                Located within our secure central grounds, the outdoor swimming pool is a quiet, 
                low-density oasis designed for active lap swimming or peaceful afternoon unwinding. 
                It provides a crisp, refreshing architectural escape from the tropical heat of the city, 
                framed by clean contemporary lines and premium lounging decks.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <Link to="/experiences">
                <Button variant="goldOutline" size="lg" className="tracking-wider uppercase text-xs px-8 py-6 text-muted-foreground">
                  Explore Wellness
                </Button>
              </Link>
            </ScrollRevealChild>
          </ScrollReveal>

          {/* Image */}
          <ScrollReveal direction="right" className="order-1 lg:order-2">
            <div className="img-zoom rounded-sm overflow-hidden">
              <img src={wellnessImage} alt="Fitness and wellness at The Vynyard" className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover" loading="lazy" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default WellnessSection;
