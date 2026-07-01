import Header from "@/components/Header";
import { BOOKING_URL } from "@/lib/constants";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Users, Maximize, ArrowRight, Bed, Wifi, Tv, ChefHat, DoorOpen, Lock, Sparkles, Phone, Car } from "lucide-react";
import { Link } from "react-router-dom";
import superiorSuite from "@/assets/superior-suite-new.webp";
import executiveSuite from "@/assets/executive-suite-new.webp";
import kingSuite from "@/assets/king-suite-new.webp";
import penthouseSuite from "@/assets/presidential-suite-new.webp";
import suitesHero from "@/assets/suites-hero-2.webp";
import SEO from "@/components/SEO";
const Suites = () => {
  const rooms = [{
    id: "superior-suite",
    name: "The One-Bedroom Executive Residence",
    subtitle: "One Bedroom",
    size: "645 sq ft",
    sizeMetric: "60 m\u00B2",
    guests: "2 Guests",
    beds: "1 King Bed",
    image: superiorSuite,
    tagline: "Absolute focus. Zero distraction.",
    description: "Designed specifically for solo corporate travellers, digital nomads, and independent wanderers seeking a seamless, high-performance baseline in Accra. This meticulously arranged layout incorporates a quiet, dedicated workspace with high-speed internet alongside a streamlined kitchen. It provides everything required to maintain your professional goals and personal wellness entirely without compromise.",
    features: ["Quiet dedicated workspace", "High-speed internet", "Streamlined kitchen", "King bed", "Private balcony", "Living & dining area"]
  }, {
    id: "executive-suite",
    name: "The One-Bedroom Executive Residence",
    subtitle: "One Bedroom — Executive",
    size: "979 sq ft",
    sizeMetric: "91 m\u00B2",
    guests: "2 Guests",
    beds: "1 King Bed",
    image: executiveSuite,
    tagline: "Absolute focus. Zero distraction.",
    description: "Designed specifically for solo corporate travellers, digital nomads, and independent wanderers seeking a seamless, high-performance baseline in Accra. This meticulously arranged layout incorporates a quiet, dedicated workspace with high-speed internet alongside a streamlined kitchen. It provides everything required to maintain your professional goals and personal wellness entirely without compromise.",
    features: ["Quiet dedicated workspace", "High-speed internet", "Full kitchen", "Floor-to-ceiling windows", "Private balcony", "Living & dining area"]
  }, {
    id: "king-suite",
    name: "The Two-Bedroom Executive Residence",
    subtitle: "Two Bedroom",
    size: "1,410 sq ft",
    sizeMetric: "131 m\u00B2",
    guests: "4 Guests",
    beds: "2 King Beds",
    image: kingSuite,
    tagline: "Space to scale. Room to breathe.",
    description: "Tailored perfectly for corporate project teams, relocating expats, or vacationing families demanding a true residential footprint in the capital. This expansive floor plan features two entirely independent en-suite master wings separated by a grand central living forum and a chef-ready kitchen. This smart geometry allows for effortless transitions between personal privacy and collective functionality within a securely managed, gated community.",
    features: ["Two independent en-suite master wings", "Grand central living forum", "Chef-ready kitchen", "High-speed internet", "Private balcony", "Designed for families & teams"]
  }, {
    id: "penthouse-suite",
    name: "The Three-Bedroom Penthouse",
    subtitle: "Three Bedroom",
    size: "3,272 sq ft",
    sizeMetric: "304 m\u00B2",
    guests: "6 Guests",
    beds: "3 King Beds",
    image: penthouseSuite,
    tagline: "The crown jewel of The Vynyard.",
    description: "An exclusive, top-tier luxury sanctuary offering unrivalled spatial dimensions and premium design finishes. Built specifically for high-profile executives, diplomats, or families, the penthouse features expansive floor-to-ceiling windows that perfectly capture the ultimate panoramic duality of the property: the vibrant, texturised rooftops of Cantonments below, contrasted against the calm, sweeping horizon of the Atlantic Ocean in the distance.",
    features: ["Panoramic Atlantic Ocean views", "Premium design finishes", "Expansive floor-to-ceiling windows", "Full chef-ready kitchen", "Private study", "Butler service"]
  }];
  return <div className="min-h-screen">
      <SEO
        title="Residences | The Vynyard, Accra"
        description="Explore fully serviced one- and two-bedroom residences at The Vynyard, Accra, blending residential luxury with total autonomy."
        path="/suites"
      />
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center">
          {/* Background Image */}
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat grayscale" style={{
          backgroundImage: `url(${suitesHero})`
        }} />
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />
          
          {/* Content */}
          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
            <p className="editorial-subtitle text-white/80 text-xs tracking-[0.3em] mb-6">
              Residences
            </p>
            <h1 className="editorial-title text-white text-4xl md:text-5xl lg:text-6xl mb-6">
              Your Private <span className="text-accent">Cantonments Footprint.</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
              Expertly engineered for spatial autonomy, our 29 premium apartments provide the ultimate 
              layout for uncompromised independent living.
            </p>
          </div>
        </section>

        {/* Residences List */}
        <section className="py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="space-y-24 md:space-y-32">
              {rooms.map((room, index) => <div key={room.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Image - Shows first on mobile */}
                  <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <Link to={`/suites/${room.id}`} className="block img-zoom rounded-sm overflow-hidden">
                      <img src={room.image} alt={room.name} className="w-full aspect-[4/3] object-cover" />
                    </Link>
                  </div>

                  {/* Content */}
                  <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                    <div>
                      <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-2">
                        {room.subtitle}
                      </p>
                      <p className="text-accent text-sm italic mb-4">&ldquo;{room.tagline}&rdquo;</p>
                      <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
                        {room.name}
                      </h2>
                      <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                        {room.description}
                      </p>
                    </div>

                    {/* Room Stats */}
                    <div className="flex flex-wrap gap-6 py-4 border-y border-border">
                      <div className="flex items-center gap-2">
                        <Maximize className="w-4 h-4 text-accent" />
                        <span className="text-foreground text-sm font-medium">{room.size}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-accent" />
                        <span className="text-foreground text-sm font-medium">{room.guests}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 text-accent" />
                        <span className="text-foreground text-sm font-medium">{room.beds}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                      {room.features.map((feature, idx) => <span key={idx} className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-sm">
                          {feature}
                        </span>)}
                    </div>

                    {/* CTA */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-4">
                      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                        <Button variant="gold" size="lg" className="w-full sm:w-auto tracking-wider uppercase text-xs px-8 py-6">
                          Book This Residence
                        </Button>
                      </a>
                      <Link to={`/suites/${room.id}`} className="w-full sm:w-auto">
                        <Button variant="goldOutline" size="lg" className="w-full sm:w-auto tracking-wider uppercase text-xs px-8 py-6 group text-muted-foreground">
                          View Details
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>
        </section>

        {/* Residence Features */}
        <section className="py-20 md:py-24 bg-secondary text-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-4">
                Frictionless Services
              </p>
              <h2 className="editorial-title text-white text-3xl md:text-4xl mb-4">
                All Residences Include
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[{
              title: "High-Speed WiFi",
              desc: "Stay connected",
              icon: Wifi
            }, {
              title: "Smart TV",
              desc: "Entertainment on demand",
              icon: Tv
            }, {
              title: "Full Kitchen",
              desc: "Cook at your leisure",
              icon: ChefHat
            }, {
              title: "Private Balcony",
              desc: "Fresh air & views",
              icon: DoorOpen
            }, {
              title: "In-Suite Safe",
              desc: "Secure storage",
              icon: Lock
            }, {
              title: "Weekly Housekeeping",
              desc: "Immaculate environment",
              icon: Sparkles
            }, {
              title: "24-Hour Guest Service",
              desc: "On-demand assistance",
              icon: Phone
            }, {
              title: "Secure Parking",
              desc: "Underground & gated",
              icon: Car
            }].map((amenity, idx) => {
              const IconComponent = amenity.icon;
              return <div key={idx} className="py-4">
                    <IconComponent className="w-6 h-6 text-accent mx-auto mb-3" />
                    <h3 className="text-white font-medium mb-1">{amenity.title}</h3>
                    <p className="text-white/50 text-sm font-light">{amenity.desc}</p>
                  </div>;
            })}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
              Need Help <span className="text-accent">Choosing?</span>
            </h2>
            <p className="text-muted-foreground text-lg font-light max-w-xl mx-auto mb-8">
              Our team is here to help you find the perfect residence for your stay. 
              Get in touch and we'll take care of the details.
            </p>
            <Link to="/contact">
              <Button variant="goldOutline" size="lg" className="tracking-wider uppercase text-xs px-10 py-6 text-muted-foreground">
                Contact Us
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default Suites;
