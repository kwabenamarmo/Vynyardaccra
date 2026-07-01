import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Tv, MapPin, Users, Utensils, Wifi, Coffee } from "lucide-react";
import eventsRooftop from "@/assets/events-rooftop.jpg";
import skyGarden from "@/assets/sky-garden.jpg";
import penthouseSuite from "@/assets/suite-penthouse.jpg";
import skygardenDining from "@/assets/skygarden-dining.webp";
import SEO from "@/components/SEO";
const Events = () => {
  const venues = [{
    name: "The Amazon Garden & Tsunami Bar",
    image: skyGarden,
    description: "This immersive rooftop venue is designed as a deep sensory escape. Every corner serves as a living gallery displaying handpicked artwork by local African artists. Beneath a musical pulse of down-tempo Tribal and Afro-House beats, the atmosphere feels intensely alive, yet deeply exclusive—perfect for high-level corporate gatherings and intimate celebrations.",
    ideal: ["Cocktail Receptions", "Private Dinners", "Corporate Events"]
  }, {
    name: "Outdoor Pool with Cabanas",
    image: eventsRooftop,
    description: "A quiet, low-density oasis within our secure central grounds. Premium lounging decks and clean contemporary lines provide a serene poolside escape for daytime events, cocktail gatherings, or private celebrations with relaxed elegance.",
    ideal: ["Daytime Events", "Cocktail Gatherings", "Private Celebrations"]
  }, {
    name: "The Three-Bedroom Penthouse",
    image: penthouseSuite,
    description: "An exclusive, top-tier luxury sanctuary offering unrivalled spatial dimensions and premium design finishes. Expansive floor-to-ceiling windows capture panoramic city and ocean views, creating the perfect backdrop for high-level meetings or exclusive gatherings.",
    ideal: ["Board Meetings", "Executive Retreats", "VIP Gatherings"]
  }];
  const services = [{
    icon: Tv,
    title: "Audio & Visual",
    desc: "State-of-the-art technology"
  }, {
    icon: Wifi,
    title: "High-Speed WiFi",
    desc: "Seamless connectivity"
  }, {
    icon: Users,
    title: "Dedicated Concierge",
    desc: "Personalized service"
  }, {
    icon: Coffee,
    title: "Catering Options",
    desc: "Full-service dining"
  }];
  const meetingCapabilities = ["State-of-the-art audio/visual equipment", "High-speed WiFi throughout", "Dedicated concierge support", "Full-service catering options"];
  return <div className="min-h-screen">
      <SEO
        title="Events & Venues | The Vynyard, Accra"
        description="Meeting rooms, event spaces, and private penthouse venues for corporate and social gatherings at The Vynyard, Accra."
        path="/events"
      />
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <img src={skygardenDining} alt="The Amazon Garden venue" className="w-full h-full object-cover grayscale" />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/50" />
          </div>
          <div className="relative z-10 container mx-auto px-6 lg:px-12 py-20">
            <div className="max-w-2xl">
              <p className="editorial-subtitle text-white/60 text-xs tracking-[0.3em] mb-6">
                Meetings & Events
              </p>
              <h1 className="editorial-title text-white text-4xl md:text-5xl lg:text-6xl mb-8 leading-[1.1]">
                Moments That
                <br />
                <span className="text-accent">Matter</span>
              </h1>
              <p className="text-white/80 text-base md:text-lg font-light leading-relaxed mb-10">
                The Vynyard is built for moments that matter—whether it's business or celebration. 
                Our venues give leaders space to think clearly and connect without distraction, 
                backed by premium technology and a team that handles the details.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button variant="gold" size="lg" className="tracking-wider uppercase text-xs px-8 py-6">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Intro Text */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed">
                The same care goes into private occasions—birthdays, anniversaries, or dinners 
                with people who matter most. From cocktails on the terrace at sunset to a 
                candlelit meal above the city, every event feels personal, polished, and unforgettable.
              </p>
            </div>
          </div>
        </section>

        {/* Meeting Capabilities */}
        <section className="py-12 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {services.map((service, idx) => <div key={idx} className="flex flex-col items-center">
                  <service.icon className="w-8 h-8 text-accent mb-3" />
                  <h3 className="text-foreground font-medium text-sm mb-1">{service.title}</h3>
                  <p className="text-muted-foreground text-xs">{service.desc}</p>
                </div>)}
            </div>
          </div>
        </section>

        {/* Venues */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="mb-16">
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                Our Spaces
              </p>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl lg:text-5xl">
                Meeting & Event <span className="text-accent">Venues</span>
              </h2>
            </div>

            <div className="space-y-20">
              {venues.map((venue, index) => <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <h3 className="editorial-title text-foreground text-2xl md:text-3xl mb-6">
                      {venue.name}
                    </h3>
                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light mb-8">
                      {venue.description}
                    </p>
                    
                    <div className="mb-8">
                      <p className="text-xs tracking-wider uppercase text-muted-foreground mb-3">
                        Ideal For
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {venue.ideal.map((item, idx) => <span key={idx} className="text-xs text-muted-foreground bg-muted px-3 py-1.5 rounded-sm">
                            {item}
                          </span>)}
                      </div>
                    </div>

                    <a href="https://forms.gle/m9pfqkYUnUU9nBqo8" target="_blank" rel="noopener noreferrer">
                      <Button variant="goldOutline" size="lg" className="tracking-wider uppercase text-xs px-8 py-6 group text-muted-foreground">
                        Inquire About This Space
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </a>
                  </div>

                  {/* Image */}
                  <div className={`img-zoom rounded-sm overflow-hidden ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                    <img src={venue.image} alt={venue.name} className="w-full aspect-[4/3] object-cover" />
                  </div>
                </div>)}
            </div>
          </div>
        </section>

        {/* Corporate Housing CTA */}
        <section className="py-20 md:py-24 bg-secondary text-white">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-4">
                Corporate Partners
              </p>
              <h2 className="editorial-title text-white text-3xl md:text-4xl mb-6">
                Corporate Housing & Extended Stays
              </h2>
              <p className="text-white/60 text-base md:text-lg font-light max-w-xl mx-auto">
                Optimise your company's extended-stay travel budgets without sacrificing the premium 
                standards your team deserves.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="p-6 border border-white/10 rounded-sm">
                <h3 className="text-white font-medium mb-2">Streamlined Corporate Billing</h3>
                <p className="text-white/50 text-sm font-light">Centralised B2B invoicing, direct wire capabilities, and transparent corporate accounting tailored to international compliance standards.</p>
              </div>
              <div className="p-6 border border-white/10 rounded-sm">
                <h3 className="text-white font-medium mb-2">Flexible Extension Options</h3>
                <p className="text-white/50 text-sm font-light">Dynamic tenancy management that adapts to shifting project timelines and fluid corporate schedules without punitive overheads.</p>
              </div>
              <div className="p-6 border border-white/10 rounded-sm">
                <h3 className="text-white font-medium mb-2">Dedicated Account Coordination</h3>
                <p className="text-white/50 text-sm font-light">A singular professional point of contact to handle allocations, preferences, and seamless arrivals before your executives touch down.</p>
              </div>
              <div className="p-6 border border-white/10 rounded-sm">
                <h3 className="text-white font-medium mb-2">Business Continuity</h3>
                <p className="text-white/50 text-sm font-light">Uninterrupted operations with dedicated internet, automatic generator redundancy, backup water, and 24/7 guarded security parameters.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bespoke Section */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-2xl mx-auto text-center">
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                Bespoke
              </p>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
                Have Something <span className="text-accent">Special</span> in Mind?
              </h2>
              <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed mb-10">
                Have an idea and can't quite put it together? We love a creative challenge. 
                Tell us your vision and we'll help bring it to life.
              </p>
              <Link to="/contact">
                <Button variant="gold" size="lg" className="tracking-wider uppercase text-xs px-10 py-6">
                  Let's Talk
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>;
};
export default Events;
