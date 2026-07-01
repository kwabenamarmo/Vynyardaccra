import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal, { ScrollRevealChild } from "@/components/ScrollReveal";
import heroImg from "@/assets/Homepage-Hero-img.webp";

const Hero = () => {
  return (
    <section className="w-full">
      {/* Hero Image Background */}
      <div className="relative w-full overflow-hidden aspect-video min-h-[50vh] md:min-h-screen md:h-screen">
        <img
          src={heroImg}
          alt="The Vynyard, Accra"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-transparent to-secondary/40" />

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 text-center opacity-0 animate-fade-in"
          style={{ animationDelay: "1s", animationFillMode: "forwards" }}
        >
          <ChevronDown className="w-6 h-6 md:w-8 md:h-8 text-white/60 mx-auto animate-bounce" />
        </div>
      </div>

      {/* Content Section - Below Video */}
      <div className="py-16 md:py-28 lg:py-32 bg-primary-foreground">
        <div className="container mx-auto px-6 lg:px-12">
          <ScrollReveal stagger staggerDelay={0.15}>
            <div className="max-w-4xl mx-auto text-center">
              <ScrollRevealChild>
                <h1 className="editorial-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-4 md:mb-6 text-secondary">
                  Residential Luxury.
                  <br />
                  <span className="text-primary">Total Autonomy.</span>
                </h1>
              </ScrollRevealChild>

              <ScrollRevealChild>
                <div className="w-16 md:w-20 h-[2px] bg-primary mx-auto mb-6 md:mb-8" />
              </ScrollRevealChild>

              <ScrollRevealChild>
                <p className="text-base md:text-lg lg:text-xl font-light leading-relaxed mb-10 md:mb-14 max-w-2xl mx-auto text-secondary">
                  A limited collection of 29 masterfully composed, low-density executive residences 
                  and premium vacation rentals. Engineered for the modern executive, the global citizen, 
                  and the independent traveller.
                </p>
              </ScrollRevealChild>

              <ScrollRevealChild>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link to="/contact" className="w-full sm:w-auto">
                    <Button
                      variant="gold"
                      size="lg"
                      className="w-full sm:w-auto px-8 md:px-12 py-6 md:py-7 text-sm md:text-base"
                    >
                      Book Your Stay
                    </Button>
                  </Link>
                  <Link to="/suites" className="w-full sm:w-auto">
                    <Button
                      variant="goldOutline"
                      size="lg"
                      className="w-full sm:w-auto px-8 md:px-12 py-6 md:py-7 text-sm md:text-base text-muted-foreground"
                    >
                      Explore Residences
                    </Button>
                  </Link>
                </div>
              </ScrollRevealChild>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Hero;
