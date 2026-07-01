import Header from "@/components/Header";
import { BOOKING_URL } from "@/lib/constants";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Wifi, 
  Car, 
  Dumbbell, 
  Waves, 
  Users, 
  Clock,
  Plane,
  Sparkles,
  Shirt,
  UserCheck
} from "lucide-react";
import { Link } from "react-router-dom";

const Amenities = () => {
  const services = [
    {
      icon: Plane,
      title: "Airport Transfers",
      description: "From the moment you land, we make sure your journey is seamless. Just 10 minutes from Kotoka International Airport, your The Vynyard experience begins with a smooth ride."
    },
    {
      icon: Car,
      title: "Chauffeur Service",
      description: "Think of our chauffeurs as more than drivers. They're trusted guides—vetted, professional, and ready to show you Accra at its best, in comfort and style."
    },
    {
      icon: UserCheck,
      title: "Butler & Concierge",
      description: "Your butler takes care of the little things you shouldn't have to think about. Our concierge anticipates what you might want before you even ask. A last-minute city tour? Dinner reservations? Done."
    },
    {
      icon: Waves,
      title: "Outdoor Pool",
      description: "Cool down in our outdoor pool, whether it's a refreshing swim or a lazy afternoon under the cabanas with a cocktail in hand."
    },
    {
      icon: Dumbbell,
      title: "24/7 Fitness Center",
      description: "Stay strong and centered in our 24/7 fitness center, fully equipped for everything from your usual routine to a new challenge. Personal trainers available."
    },
    {
      icon: Shirt,
      title: "Laundry Service",
      description: "Professional laundry and dry cleaning services available. All you have to do is ask, we'll take care of the rest."
    },
    {
      icon: Wifi,
      title: "High-Speed WiFi",
      description: "Complimentary high-speed internet throughout the property for work and leisure."
    },
    {
      icon: Car,
      title: "Secure Parking",
      description: "Secure on-site parking is available for our guests at no additional cost."
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-secondary">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-3xl">
              <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-6">
                Amenities & Services
              </p>
              <h1 className="editorial-title text-white text-4xl md:text-5xl lg:text-6xl mb-8">
                Everything You Need,
                <br />
                <span className="text-primary">Nothing You Don't</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed">
                From airport transfers to butler service, we've thought of every detail 
                so you don't have to.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <Card key={index} className="border-border/50 hover:shadow-elegant transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg font-serif">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed font-light">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-24 bg-secondary">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="editorial-title text-white text-3xl md:text-4xl mb-6">
              Experience Luxury <span className="text-primary">Redefined</span>
            </h2>
            <p className="text-white/60 text-lg font-light max-w-xl mx-auto mb-10">
              Reserve your stay and discover why The Vynyard sets the standard 
              for luxury hospitality in Accra.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="gold" size="lg" className="w-full sm:w-auto tracking-wider uppercase text-xs px-10 py-6">
                  Book Now
                </Button>
              </a>
              <Link to="/contact" className="w-full sm:w-auto">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto border-white/20 text-white hover:bg-white hover:text-secondary tracking-wider uppercase text-xs px-10 py-6"
                >
                  Contact Us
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

export default Amenities;
