import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Utensils,
  Waves,
  Dumbbell,
  Wifi,
  ArrowRight,
  Wine,
  Sun,
  TreePine,
  Sparkles,
  Shield,
  Phone,
  Clock,
  Car
} from "lucide-react";
import rooftopBar from "@/assets/sky-garden.webp";
import sharedVenues from "@/assets/pool-shared.webp";
import fitnessCenter from "@/assets/gym.webp";
import inSuiteComforts from "@/assets/in-suite-comforts.webp";
import SEO from "@/components/SEO";


const Experiences = () => {
  const experiences = [
    {
      id: "dining",
      title: "The Amazon Garden & Tsunami Bar",
      subtitle: "The Shared Venues",
      description: "This immersive rooftop venue is designed as a deep sensory escape—a place to completely disconnect from the city. Every corner of the garden serves as a living gallery, displaying handpicked artwork by local African artists, inviting you to explore their stories and creative journeys. Beneath a musical pulse of down-tempo Tribal and Afro-House beats mixed with a subtle, layered jungle soundscape, the atmosphere feels intensely alive, yet deeply exclusive.",
      details: [
        "The Private Cubicles: Lit in dim, warm amber tones and flickering candlelight, these intimate, secluded booths are designed for high-net-worth guests, diplomats, and couples who demand absolute privacy.",
        "The Tsunami Bar: The high-energy focal point of the rooftop, featuring an innovative open-alcohol buffet concept and bespoke cocktails alongside the theatrical 'Tsunami Ritual'.",
        "The Culinary & Connoisseur Journey: A sophisticated tasting menu inspired by rich, authentic West African ingredients, paired with an elite selection of world-class wines and hand-rolled premium cigars."
      ],
      image: rooftopBar,
      icon: Utensils
    },
    {
      id: "pool",
      title: "The Pool",
      subtitle: "The Shared Venues",
      description: "Located within our secure central grounds, the outdoor swimming pool is a quiet, low-density oasis designed for active lap swimming or peaceful afternoon unwinding. It provides a crisp, refreshing architectural escape from the tropical heat of the city, framed by clean contemporary lines and premium lounging decks.",
      details: [
        "Quiet, low-density oasis for lap swimming or unwinding",
        "Premium lounging decks with clean contemporary lines",
        "Crisp, refreshing escape from the tropical heat",
        "Located within secure central grounds"
      ],
      image: sharedVenues,
      icon: Waves
    },
    {
      id: "wellness",
      title: "The State-of-the-Art Gym",
      subtitle: "The Shared Venues",
      description: "Maintain your peak physical baseline without leaving the estate. Our high-performance fitness centre is fully air-conditioned and stocked with premium cardio and strength-training equipment. Specially curated for the global traveller who prioritises wellness, it allows you to hit your health goals entirely on your own timeline.",
      details: [
        "Fully air-conditioned high-performance fitness centre",
        "Premium cardio and strength-training equipment",
        "Available entirely on your own timeline",
        "Specially curated for the wellness-focused global traveller"
      ],
      image: fitnessCenter,
      icon: Dumbbell
    }
  ];

  const frictionlessServices = [
    { icon: Phone, title: "24-Hour Guest Service", desc: "Our dedicated guest relations team stands ready to seamlessly coordinate arrivals, manage logistics, and provide assistance whenever called upon—delivering high-end support without ever intruding on your personal space." },
    { icon: Utensils, title: "Gourmet Independence", desc: "Every residence features a full-sized, high-specification kitchen equipped with an integrated oven, hob, microwave, refrigerator, and premium dinnerware. Cook entirely on your own schedule, host private corporate dinners, or manage your exact dietary preferences without the constraints of traditional hotel dining hours." },
    { icon: Sparkles, title: "Frictionless Housekeeping", desc: "We respect your schedule, your workflow, and your privacy. Housekeeping services and fresh linen rotations are handled efficiently and discreetly on a structured weekly schedule. This professional approach delivers an immaculate environment without the continuous disruption of daily staff interventions." },
    { icon: Shield, title: "Continuity & Advanced Security", desc: "Engineered specifically for uninterrupted international business continuity. Enjoy high-speed Wi-Fi across the entire estate, fully backed by automated backup generators. Your complete peace of mind is guaranteed via secure underground parking and internal 24/7 professional security parameters safeguarding the gated enclave." }
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Facilities & Experiences | The Vynyard, Accra"
        description="Explore The Vynyard's pool, state-of-the-art gym, rooftop garden bar, and shared venues designed for residential luxury in Accra."
        path="/experiences"
      />
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
          <img 
            src={sharedVenues} 
            alt="The Vynyard facilities and venues"
            className="w-full h-full object-cover grayscale"
          />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/80 to-secondary/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 via-transparent to-secondary/30" />
          </div>
          <div className="relative z-10 container mx-auto px-6 lg:px-12 py-20">
            <div className="max-w-2xl">
              <p className="editorial-subtitle text-white/60 text-xs tracking-[0.3em] mb-6">
                Facilities & Venues
              </p>
              <h1 className="editorial-title text-white text-4xl md:text-5xl lg:text-6xl mb-8 leading-[1.1]">
                Absolute Privacy.
                <br />
                <span className="text-accent">On-Demand Anchor.</span>
              </h1>
              <p className="text-white/80 text-base md:text-lg font-light leading-relaxed mb-10">
                While we champion your absolute privacy and residential independence, your lifestyle 
                remains completely anchored. The Vynyard balances secluded private living with an array 
                of premium, highly specialised venues and frictionless residential services designed 
                to mirror the dynamic energy of the capital.
              </p>
            </div>
          </div>
        </section>

        {/* Venues List */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="space-y-24 md:space-y-32">
              {experiences.map((experience, index) => {
                const isReversed = index % 2 === 1;
                return (
                  <div
                    key={experience.id}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
                  >
                    {/* Content */}
                    <div className={`order-1 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <experience.icon className="w-6 h-6 text-accent" />
                        <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em]">
                          {experience.subtitle}
                        </p>
                      </div>
                      <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
                        {experience.title}
                      </h2>
                      <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light mb-8">
                        {experience.description}
                      </p>
                      
                      {/* Details */}
                      <div className="space-y-3 mb-6">
                        {experience.details.map((detail, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0 mt-2" />
                            <span className="text-muted-foreground text-sm">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Image */}
                    <div className={`order-2 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                      <div className="img-zoom relative w-full aspect-[4/3] overflow-hidden rounded-sm">
                        <img
                          src={experience.image}
                          alt={experience.title}
                          className="absolute inset-0 w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Frictionless Services */}
        <section className="py-20 md:py-24 bg-secondary text-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-4">
                The Frictionless Services
              </p>
              <h2 className="editorial-title text-white text-3xl md:text-4xl mb-6">
                Seamless Living, <span className="text-accent">Zero Intrusion</span>
              </h2>
              <p className="text-white/60 text-base md:text-lg font-light max-w-xl mx-auto">
                Engineered to support your lifestyle without ever disrupting it.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {frictionlessServices.map((service, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm mb-1">{service.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional notes */}
            <div className="mt-12 text-center space-y-2">
              <p className="text-white/40 text-xs">
                Digital Connection: Instantly request extra linen swaps, schedule your weekly housekeeping slots, or coordinate external laundry handovers via our direct message portal.
              </p>
              <p className="text-white/40 text-xs">
                Pre-Arrival Customisation: Coordinate with our team prior to landing to have your kitchen custom-stocked with essential provisions.
              </p>
            </div>
          </div>
        </section>

        {/* In-Suite Services */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                  At Your Service
                </p>
                <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
                  Residential <span className="text-accent">Independence</span>
                </h2>
                <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light mb-8">
                  Every residence features a full-sized, high-specification kitchen equipped with an 
                  integrated oven, hob, microwave, refrigerator, and premium dinnerware. Cook entirely 
                  on your own schedule, host private corporate dinners, or manage your exact dietary 
                  preferences without the constraints of traditional hotel dining hours.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: Utensils, title: "Gourmet Independence", desc: "Full kitchen, any hour" },
                    { icon: Sparkles, title: "Weekly Housekeeping", desc: "Discreet & efficient" },
                    { icon: Wifi, title: "High-Speed WiFi", desc: "Seamless connectivity" },
                    { icon: Clock, title: "24-Hour Guest Service", desc: "On your terms" }
                  ].map((service, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-accent/10 rounded-sm flex items-center justify-center flex-shrink-0">
                        <service.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-foreground font-medium text-sm mb-0.5">{service.title}</h3>
                        <p className="text-muted-foreground text-xs">{service.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="img-zoom rounded-sm overflow-hidden">
                <img 
                  src={inSuiteComforts} 
                  alt="In-suite services"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 md:py-24 bg-secondary text-white">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="editorial-title text-white text-3xl md:text-4xl mb-6">
              Ready to Experience More?
            </h2>
            <p className="text-white/70 text-lg font-light max-w-xl mx-auto mb-8">
              Our guest relations team is available around the clock to arrange any experience 
              or answer your questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="w-full sm:w-auto">
                <Button 
                  variant="gold"
                  size="lg"
                  className="w-full sm:w-auto tracking-wider uppercase text-xs px-10 py-6"
                >
                  Contact Concierge
                </Button>
              </Link>
              <Link to="/suites" className="w-full sm:w-auto">
                <Button 
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-white/30 bg-white/5 hover:bg-white/10 text-white hover:text-white tracking-wider uppercase text-xs px-10 py-6 group"
                >
                  View Residences
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Experiences;
