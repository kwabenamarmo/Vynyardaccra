import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import indexSuites from "@/assets/index-suites.webp";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const SuitesSection = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="img-zoom rounded-sm overflow-hidden">
              <img
                src={indexSuites}
                alt="The Vynyard residences"
                loading="lazy"
                className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover"
              />
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal stagger staggerDelay={0.12} className="lg:pl-8">
            <ScrollRevealChild>
              <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-6">
                Residences
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <h2 className="editorial-title text-white text-3xl md:text-4xl lg:text-5xl mb-8 leading-[1.15]">
                Your Private
                <br />
                <span className="text-primary">Cantonments Footprint.</span>
              </h2>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="w-16 h-[2px] bg-primary mb-10" />
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10 font-light">
                Expertly engineered for spatial autonomy, our 29 premium apartments provide the ultimate 
                layout for uncompromised independent living. Each residence is structurally zoned into 
                distinct areas for relaxation, remote productivity, and dining. Featuring fully equipped 
                culinary spaces with high-end integrated appliances and complete cookware sets, these 
                micro-estates grant you absolute control over your daily routine in total privacy.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <Link to="/suites">
                <Button 
                  variant="gold"
                  size="lg" 
                  className="tracking-wider uppercase text-xs px-8 py-6 group"
                >
                  View All Residences
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </ScrollRevealChild>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default SuitesSection;
