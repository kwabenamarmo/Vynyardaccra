import { Card, CardContent } from "@/components/ui/card";
import { 
  Waves, 
  Dumbbell, 
  Coffee, 
  Car, 
  Shield, 
  Wifi, 
  Users, 
  Utensils,
  Phone,
  Sparkles
} from "lucide-react";

const Facilities = () => {
  const facilities = [
    {
      icon: Coffee,
      title: "The Amazon Garden & Tsunami Bar",
      description: "An immersive rooftop sensory escape featuring handpicked African artwork, down-tempo Tribal and Afro-House beats, private cubicles, and bespoke cocktails.",
    },
    {
      icon: Waves,
      title: "The Pool",
      description: "A quiet, low-density oasis within secure central grounds for active lap swimming or peaceful unwinding, framed by premium lounging decks.",
    },
    {
      icon: Dumbbell,
      title: "The State-of-the-Art Gym",
      description: "Fully air-conditioned fitness centre with premium cardio and strength-training equipment, curated for the wellness-focused global traveller.",
    },
    {
      icon: Phone,
      title: "24-Hour Guest Service",
      description: "Dedicated guest relations team ready to coordinate arrivals and manage logistics without ever intruding on your personal space.",
    },
    {
      icon: Utensils,
      title: "Gourmet Independence",
      description: "Every residence features a full-sized, high-specification kitchen with integrated appliances and premium dinnerware for cooking on your own schedule.",
    },
    {
      icon: Sparkles,
      title: "Frictionless Housekeeping",
      description: "Weekly housekeeping and fresh linen rotations handled efficiently and discreetly—an immaculate environment without daily staff disruptions.",
    },
    {
      icon: Shield,
      title: "Continuity & Advanced Security",
      description: "High-speed Wi-Fi with backup generators, secure underground parking, and internal 24/7 professional security safeguarding the gated enclave.",
    },
    {
      icon: Car,
      title: "Secure Parking",
      description: "Secure underground parking available within the gated community for residents and guests.",
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Complimentary ultra-fast internet throughout the entire estate, fully backed by automated backup generators.",
    },
    {
      icon: Users,
      title: "Concierge Service",
      description: "Personalised assistance for reservations, tours, local guidance, and pre-arrival customisation of your residence.",
    },
  ];

  return (
    <section id="facilities" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
            Facilities & Venues
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
            Absolute Privacy. <span className="text-gradient-gold">On-Demand Anchor.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The Vynyard balances secluded private living with premium, highly specialised venues 
            and frictionless residential services designed to mirror the dynamic energy of the capital.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {facilities.map((facility, index) => (
            <Card 
              key={facility.title}
              className="group hover-lift border-0 shadow-elegant bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-6 text-center">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                  <facility.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                
                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {facility.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {facility.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="glass-morphism rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Diplomatic Quarter Location
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Perfectly positioned on Fifth Circular Road in the heart of Cantonments—Accra's most 
              secure, leafy, and prestigious diplomatic neighbourhood. Originally established as a 
              planned colonial military quarter, the district has seamlessly evolved into the capital's 
              most resilient real estate hub, housing international embassies, global organisations, 
              and affluent private estates.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-primary mb-2">5 min</div>
                <div className="text-sm text-muted-foreground">To Embassy District</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-2">15 min</div>
                <div className="text-sm text-muted-foreground">To Kotoka International Airport</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary mb-2">10 min</div>
                <div className="text-sm text-muted-foreground">To Airport City & Osu</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Facilities;
