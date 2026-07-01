import { Button } from "@/components/ui/button";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const LocationSection = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <ScrollReveal className="text-center mb-16 md:mb-20">
          <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-4">
            Steps From Everything That Matters
          </p>
          <h2 className="editorial-title text-white text-3xl md:text-4xl lg:text-5xl mb-6">
            Our <span className="text-primary">Neighbourhood</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <ScrollReveal stagger staggerDelay={0.12}>
            <ScrollRevealChild>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6 font-light">
                Perfectly positioned on Fifth Circular Road in the heart of Cantonments—Accra's most 
                secure, leafy, and prestigious diplomatic neighbourhood—The Vynyard offers an exceptional 
                residential duality. Originally established as a planned colonial military quarter, the 
                district has seamlessly evolved into the capital's most resilient real estate hub, 
                housing international embassies, global organisations, and affluent private estates.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-8 font-light">
                Stepping outside our gates places you just minutes from Kotoka International Airport, 
                international schools, and the central business nodes of Airport City and Osu. At The 
                Vynyard, you remain perfectly connected to the city's commercial and culinary pulse, 
                while safely tucked away in an oasis of absolute privacy and peace.
              </p>
            </ScrollRevealChild>

            <ScrollRevealChild>
              <div className="w-16 h-[2px] bg-primary mb-8" />
            </ScrollRevealChild>

            {/* Address */}
            <ScrollRevealChild>
              <div className="flex items-start gap-4 mb-8">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white/90 font-medium mb-1">Fifth Circular Road, Cantonments, Accra</p>
                  <p className="text-white/50 text-sm">GL-040-2898 • Post Code: GL040</p>
                </div>
              </div>
            </ScrollRevealChild>

            <ScrollRevealChild>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/events">
                  <Button 
                    variant="goldOutline"
                    size="lg" 
                    className="tracking-wider uppercase text-xs px-8 py-6"
                  >
                    Discover More
                  </Button>
                </Link>
                <a 
                  href="https://www.google.com/maps/place/Bel+Air+Crest+Hotel+%26+Suites/@5.5751498,-0.1650306,17z/data=!3m1!4b1!4m9!3m8!1s0xfdf9abc5be47ee5:0x53d45eef458bef24!5m2!4m1!1i2!8m2!3d5.5751498!4d-0.1650306!16s%2Fg%2F11fqv3b1qr?entry=ttu&g_ep=EgoyMDI2MDExMy4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button 
                    variant="outline"
                    size="lg" 
                    className="border-white/20 bg-transparent text-white hover:bg-white hover:text-secondary tracking-wider uppercase text-xs px-8 py-6"
                  >
                    Get Directions
                    <ArrowUpRight className="w-4 h-4 ml-2" />
                  </Button>
                </a>
              </div>
            </ScrollRevealChild>
          </ScrollReveal>

          {/* Map Embed */}
          <ScrollReveal direction="right">
            <div className="rounded-sm overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.945002718553!2d-0.16503060000000003!3d5.575149800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9abc5be47ee5%3A0x53d45eef458bef24!2sBel%20Air%20Crest%20Hotel%20%26%20Suites!5e0!3m2!1sen!2sgh!4v1768995824776!5m2!1sen!2sgh"
                width="100%"
                height="400"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="The Vynyard Location"
                className="w-full h-[400px] md:h-[500px]"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
