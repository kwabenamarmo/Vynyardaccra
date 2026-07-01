import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import superiorSuite from "@/assets/suite-superior-real.jpg";
import executiveSuite from "@/assets/belaire-crest-executive.jpeg";
import kingSuite from "@/assets/belaire-crest-king.jpg";
import penthouseLiving from "@/assets/penthouse-living.jpg";

const RoomsCarousel = () => {
  const rooms = [
    {
      id: 1,
      name: "Superior Suite",
      size: "645 sq ft",
      guests: "2 Guests",
      image: superiorSuite,
      link: "/suites/superior-suite"
    },
    {
      id: 2,
      name: "Executive Suite", 
      size: "979 sq ft",
      guests: "2 Guests",
      image: executiveSuite,
      link: "/suites/executive-suite"
    },
    {
      id: 3,
      name: "King Suite",
      size: "1,410 sq ft",
      guests: "4 Guests",
      image: kingSuite,
      link: "/suites/king-suite"
    },
    {
      id: 4,
      name: "Presidential Penthouse",
      size: "3,272 sq ft",
      guests: "6 Guests",
      image: penthouseLiving,
      link: "/suites/penthouse-suite"
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-muted/50">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16">
          <div>
            <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
              Stay in Style
            </p>
            <h2 className="editorial-title text-foreground text-3xl md:text-4xl lg:text-5xl mb-4">
              Our <span className="text-accent">Suites</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg font-light max-w-lg">
              Spacious, light-filled suites designed to feel like home. Whether you're here 
              for a night, a week, or longer.
            </p>
          </div>
          <Link to="/suites" className="mt-6 md:mt-0">
            <Button 
              variant="ghost"
              className="text-foreground hover:text-accent group p-0 h-auto font-medium tracking-wider uppercase text-xs"
            >
              View All
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {rooms.map((room) => (
            <Link 
              key={room.id} 
              to={room.link}
              className="group block"
            >
              <div className="img-zoom aspect-[3/4] rounded-sm overflow-hidden mb-4">
                <img 
                  src={room.image} 
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-medium text-foreground group-hover:text-accent transition-colors">
                  {room.name}
                </h3>
                <p className="text-muted-foreground text-sm font-light">
                  {room.size} · {room.guests}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsCarousel;