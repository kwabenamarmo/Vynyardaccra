import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import storyHero from "@/assets/story-hero.webp";
import storyPool from "@/assets/story-pool.webp";
import suitePenthouse from "@/assets/suite-penthouse.jpg";
import SEO from "@/components/SEO";

const Story = () => {
  return (
    <div className="min-h-screen">
      <SEO
        title="Our Story | The Vynyard, Accra"
        description="Discover the philosophy behind The Vynyard, Accra — residential luxury and total autonomy in Ghana's diplomatic quarter."
        path="/story"
      />
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={storyHero} alt="The Vynyard poolside with cabanas" className="w-full h-full object-cover grayscale" />
            <div className="absolute inset-0 bg-secondary/70" />
          </div>
          <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
            <h1 className="editorial-title text-5xl lg:text-7xl text-secondary-foreground mb-6">
              Residential <span className="text-gradient-gold">Luxury.</span>
              <br />
              Total <span className="text-gradient-gold">Autonomy.</span>
            </h1>
          </div>
        </section>

        {/* About Us Content */}
        <section className="py-20">
          <div className="container mx-auto px-4 lg:px-8">
            <ScrollReveal>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                <div>
                  <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">About Us</p>
                  <h2 className="editorial-title text-4xl text-foreground mb-6">
                    A Limited Collection of <span className="text-accent">29 Executive Residences</span>
                  </h2>
                  <div className="w-12 h-[2px] bg-primary mb-8" />
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-light">
                    Welcome to The Vynyard, Accra—a limited collection of 29 masterfully composed, 
                    low-density executive residences and premium vacation rentals. Engineered for the 
                    modern executive, the global citizen, and the independent traveller, The Vynyard 
                    delivers the expansive space of a high-end private home paired with the frictionless 
                    security of a luxury development.
                  </p>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-light">
                    Inspired by the world's leading international corporate housing standards, we have 
                    intentionally removed the rigid schedules, unnecessary noise, and intrusive staff 
                    interventions of traditional hotels. At The Vynyard, you don't check into a hotel 
                    room—you step directly into an elegant, autonomous sanctuary that honours your 
                    individual pace and allows you to navigate the capital with ultimate spatial independence.
                  </p>
                  <Link to="/suites">
                    <Button variant="luxury" size="lg">
                      Explore Our Residences
                    </Button>
                  </Link>
                </div>
                <div className="relative img-zoom rounded-lg overflow-hidden">
                  <img 
                    src={storyPool} 
                    alt="The Vynyard exterior architecture"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 img-zoom rounded-lg overflow-hidden">
                  <img 
                    src={suitePenthouse} 
                    alt="The Vynyard pool and deck area"
                    className="w-full h-[400px] lg:h-[500px] object-cover"
                  />
                </div>
                <div className="order-1 lg:order-2">
                  <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">Our Identity</p>
                  <h2 className="editorial-title text-4xl text-foreground mb-6">
                    Cantonments. <span className="text-accent">The Diplomatic Enclave.</span>
                  </h2>
                  <div className="w-12 h-[2px] bg-primary mb-8" />
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed font-light">
                    Our identity is a direct reflection of our architecture and philosophy: "Vyn" 
                    evokes organic growth, sophisticated design textures, and modern connectivity, 
                    while "Yard" honours the West African tradition of a secure, communal enclave.
                  </p>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
                    Perfectly positioned on Fifth Circular Road in the heart of Cantonments—Accra's most 
                    secure, leafy, and prestigious diplomatic neighbourhood—The Vynyard offers an exceptional 
                    residential duality. Originally established as a planned colonial military quarter, 
                    the district has seamlessly evolved into the capital's most resilient real estate hub, 
                    housing international embassies, global organisations, and affluent private estates.
                  </p>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed font-light">
                    Stepping outside our gates places you just minutes from Kotoka International Airport, 
                    international schools, and the central business nodes of Airport City and Osu. At The 
                    Vynyard, you remain perfectly connected to the city's commercial and culinary pulse, 
                    while safely tucked away in an oasis of absolute privacy and peace.
                  </p>
                  <Link to="/contact">
                    <Button variant="elegant" size="lg">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Story;
