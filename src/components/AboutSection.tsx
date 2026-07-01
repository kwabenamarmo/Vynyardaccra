import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import homeAbout from "@/assets/home-about.webp";
import TimeWeatherWidget from "./TimeWeatherWidget";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const AboutSection = () => {
  return (
    <section className="bg-card">
      {/* Time & Weather Widget */}
      <TimeWeatherWidget />
      
      {/* About Content */}
      <div className="py-24 md:py-32 lg:py-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <ScrollReveal direction="left" className="order-2 lg:order-1">
              <div className="img-zoom rounded-sm overflow-hidden">
                <img
                  src={homeAbout}
                  alt="The Vynyard, Accra pool and courtyard"
                  className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>

            {/* Text Content */}
            <ScrollReveal stagger staggerDelay={0.12} className="order-1 lg:order-2 lg:pl-8">
              <ScrollRevealChild>
                <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-6">
                  About Us
                </p>
              </ScrollRevealChild>
              
              <ScrollRevealChild>
                <h2 className="editorial-title text-foreground text-3xl md:text-4xl lg:text-5xl mb-8 leading-[1.15]">
                  Residential Luxury,
                  <br />
                  <span className="text-gradient-gold">Total Autonomy</span>
                </h2>
              </ScrollRevealChild>
              
              <ScrollRevealChild>
                <div className="w-16 h-[2px] bg-primary mb-10" />
              </ScrollRevealChild>
              
              <ScrollRevealChild>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 font-light">
                  Welcome to The Vynyard, Accra—a limited collection of 29 masterfully composed, 
                  low-density executive residences and premium vacation rentals. Engineered for the 
                  modern executive, the global citizen, and the independent traveller, The Vynyard 
                  delivers the expansive space of a high-end private home paired with the frictionless 
                  security of a luxury development.
                </p>
              </ScrollRevealChild>
              
              <ScrollRevealChild>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 font-light">
                  Inspired by the world's leading international corporate housing standards, we have 
                  intentionally removed the rigid schedules, unnecessary noise, and intrusive staff 
                  interventions of traditional hotels. At The Vynyard, you don't check into a hotel 
                  room—you step directly into an elegant, autonomous sanctuary that honours your 
                  individual pace and allows you to navigate the capital with ultimate spatial independence.
                </p>
              </ScrollRevealChild>
              
              <ScrollRevealChild>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6 font-light">
                  Our identity is a direct reflection of our architecture and philosophy: "Vyn" evokes 
                  organic growth, sophisticated design textures, and modern connectivity, while "Yard" 
                  honours the West African tradition of a secure, communal enclave.
                </p>
              </ScrollRevealChild>

              <ScrollRevealChild>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 font-light">
                  Perfectly positioned on Fifth Circular Road in the heart of Cantonments—Accra's most 
                  secure, leafy, and prestigious diplomatic neighbourhood—The Vynyard offers an exceptional 
                  residential duality. Stepping outside our gates places you just minutes from Kotoka 
                  International Airport, international schools, and the central business nodes of Airport 
                  City and Osu.
                </p>
              </ScrollRevealChild>
              
              <ScrollRevealChild>
                <Link to="/story">
                  <Button 
                    variant="gold"
                    size="lg" 
                    className="tracking-wider uppercase text-xs px-8 py-6"
                  >
                    Our Story
                  </Button>
                </Link>
              </ScrollRevealChild>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
