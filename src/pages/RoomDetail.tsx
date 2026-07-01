import { useParams, Link } from "react-router-dom";
import { BOOKING_URL } from "@/lib/constants";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Maximize, 
  Bed, 
  Wifi,
  Tv,
  Wind,
  Utensils,
  Bath,
  Phone,
  Shield,
  ChevronLeft,
  ArrowRight
} from "lucide-react";
import superiorSuite from "@/assets/superior-suite-new.webp";
import superiorSuiteLiving from "@/assets/superior-suite-living.jpg";
import superiorSuiteDining from "@/assets/superior-suite-dining.webp";
import superiorSuiteOverview from "@/assets/superior-suite-overview.webp";
import superiorSuiteKitchen from "@/assets/superior-suite-kitchen.webp";
import superiorSuiteBathroom from "@/assets/superior-suite-bathroom.webp";
import executiveSuite from "@/assets/executive-suite-new.webp";
import executiveSuiteLiving from "@/assets/executive-suite-living.webp";
import executiveSuiteDining from "@/assets/executive-suite-dining.webp";
import executiveSuiteBathroom from "@/assets/executive-suite-bathroom.webp";
import executiveSuiteKitchen from "@/assets/executive-suite-kitchen.webp";
import executiveSuiteOverview from "@/assets/executive-suite-overview.webp";
import kingSuite from "@/assets/king-suite-bedroom.webp";
import penthouseSuite from "@/assets/presidential-suite-new.webp";
import penthouseDining from "@/assets/penthouse-dining.png";
import penthouseLounge from "@/assets/penthouse-lounge.png";
import penthouseWc from "@/assets/penthouse-wc.png";
import penthouseTvLounge from "@/assets/penthouse-tv-lounge.png";
import penthouseBathroom from "@/assets/penthouse-bathroom.png";
import penthouseOverview from "@/assets/penthouse-overview.png";
import suiteBedroom from "@/assets/suite-bedroom.jpg";
import suiteBathroom from "@/assets/suite-bathroom.jpg";
import suiteLiving from "@/assets/suite-living.jpg";
import suiteDining from "@/assets/suite-dining.jpg";
import suiteKitchen from "@/assets/suite-kitchen.jpg";
import singleLiving from "@/assets/single-living.webp";
import singleBedroom from "@/assets/single-bedroom.webp";
import singleBathroom from "@/assets/single-bathroom.webp";
import singleDining from "@/assets/single-dining.webp";
import executiveExtraBathroom from "@/assets/executive-extra-bathroom.jpg";
import executiveExtraBedroom from "@/assets/executive-extra-bedroom.jpg";
import kingLiving1 from "@/assets/king-living1.webp";
import kingLiving2 from "@/assets/king-living2.webp";
import kingBedroom from "@/assets/king-bedroom.webp";
import kingBathroom from "@/assets/king-bathroom.webp";
import kingDining from "@/assets/king-dining.webp";

const RoomDetail = () => {
  const { roomId } = useParams();

  const rooms = {
    "superior-suite": {
      id: "superior-suite",
      name: "The One-Bedroom Executive Residence",
      subtitle: "One Bedroom",
      tagline: "Absolute focus. Zero distraction.",
      size: "645 sq ft",
      sizeMetric: "60 m\u00B2",
      guests: "Max. 2 Guests",
      beds: "1 King Bed",
      image: superiorSuite,
      gallery: [superiorSuite, superiorSuiteKitchen, singleLiving, singleBedroom, singleBathroom],
      description: "Designed specifically for solo corporate travellers, digital nomads, and independent wanderers seeking a seamless, high-performance baseline in Accra. This meticulously arranged layout incorporates a quiet, dedicated workspace with high-speed internet alongside a streamlined kitchen. It provides everything required to maintain your professional goals and personal wellness entirely without compromise.",
      features: [
        "Quiet dedicated workspace with high-speed internet",
        "Streamlined kitchen for independent living",
        "Private balcony with fresh air",
        "Separate living and dining area"
      ],
      amenities: [
        { icon: Wifi, label: "High-Speed WiFi" },
        { icon: Tv, label: "Smart Flat Screen TV" },
        { icon: Utensils, label: "Full Kitchen" },
        { icon: Shield, label: "In-Suite Safe" },
        { icon: Wind, label: "Air Conditioning" },
        { icon: Bath, label: "Premium Toiletries" },
        { icon: Bath, label: "Bathrobe & Slippers" },
        { icon: Phone, label: "Direct Phone Line" }
      ]
    },
    "executive-suite": {
      id: "executive-suite",
      name: "The One-Bedroom Executive Residence",
      subtitle: "One Bedroom — Executive",
      tagline: "Absolute focus. Zero distraction.",
      size: "979 sq ft",
      sizeMetric: "91 m\u00B2",
      guests: "Max. 2 Guests",
      beds: "1 King Bed",
      image: executiveSuite,
      gallery: [executiveSuite, executiveExtraBedroom, executiveSuiteLiving, executiveSuiteDining, executiveSuiteOverview, executiveSuiteKitchen, executiveExtraBathroom, executiveSuiteBathroom],
      description: "Designed specifically for solo corporate travellers, digital nomads, and independent wanderers seeking a seamless, high-performance baseline in Accra. This meticulously arranged layout incorporates a quiet, dedicated workspace with high-speed internet alongside a streamlined kitchen. It provides everything required to maintain your professional goals and personal wellness entirely without compromise.",
      features: [
        "Quiet dedicated workspace with high-speed internet",
        "Generous living area for work or relaxation",
        "Floor-to-ceiling windows",
        "Full kitchen for independent cooking"
      ],
      amenities: [
        { icon: Wifi, label: "High-Speed WiFi" },
        { icon: Tv, label: "Smart Flat Screen TV" },
        { icon: Utensils, label: "Full Kitchen" },
        { icon: Shield, label: "In-Suite Safe" },
        { icon: Wind, label: "Air Conditioning" },
        { icon: Bath, label: "Premium Toiletries" },
        { icon: Bath, label: "Bathrobe & Slippers" },
        { icon: Phone, label: "Direct Phone Line" }
      ]
    },
    "king-suite": {
      id: "king-suite",
      name: "The Two-Bedroom Executive Residence",
      subtitle: "Two Bedroom",
      tagline: "Space to scale. Room to breathe.",
      size: "1,410 sq ft",
      sizeMetric: "131 m\u00B2",
      guests: "Max. 4 Guests",
      beds: "2 King Beds",
      image: kingSuite,
      gallery: [kingLiving2, kingLiving1, kingBedroom, kingBathroom, kingDining],
      description: "Tailored perfectly for corporate project teams, relocating expats, or vacationing families demanding a true residential footprint in the capital. This expansive floor plan features two entirely independent en-suite master wings separated by a grand central living forum and a chef-ready kitchen. This smart geometry allows for effortless transitions between personal privacy and collective functionality within a securely managed, gated community.",
      features: [
        "Two entirely independent en-suite master wings",
        "Grand central living forum",
        "Chef-ready kitchen",
        "Smart geometry for privacy & collective functionality"
      ],
      amenities: [
        { icon: Wifi, label: "High-Speed WiFi" },
        { icon: Tv, label: "Smart Flat Screen TV" },
        { icon: Utensils, label: "Full Kitchen" },
        { icon: Shield, label: "In-Suite Safe" },
        { icon: Wind, label: "Air Conditioning" },
        { icon: Bath, label: "Premium Toiletries" },
        { icon: Bath, label: "Bathrobe & Slippers" },
        { icon: Phone, label: "Direct Phone Line" }
      ]
    },
    "penthouse-suite": {
      id: "penthouse-suite",
      name: "The Three-Bedroom Penthouse",
      subtitle: "Three Bedroom",
      tagline: "The crown jewel of The Vynyard.",
      size: "3,272 sq ft",
      sizeMetric: "304 m\u00B2",
      guests: "Max. 6 Guests",
      beds: "3 King Beds",
      image: penthouseSuite,
      gallery: [penthouseOverview, penthouseTvLounge, penthouseLounge, penthouseDining, penthouseBathroom, penthouseWc],
      description: "An exclusive, top-tier luxury sanctuary offering unrivalled spatial dimensions and premium design finishes. Built specifically for high-profile executives, diplomats, or families, the penthouse features expansive floor-to-ceiling windows that perfectly capture the ultimate panoramic duality of the property: the vibrant, texturised rooftops of Cantonments below, contrasted against the calm, sweeping horizon of the Atlantic Ocean in the distance.",
      features: [
        "Panoramic Atlantic Ocean & city views",
        "Expansive floor-to-ceiling windows",
        "Premium design finishes throughout",
        "Our most exclusive residence"
      ],
      amenities: [
        { icon: Wifi, label: "High-Speed WiFi" },
        { icon: Tv, label: "Smart Flat Screen TV" },
        { icon: Utensils, label: "Full Kitchen" },
        { icon: Shield, label: "In-Suite Safe" },
        { icon: Wind, label: "Air Conditioning" },
        { icon: Bath, label: "Premium Toiletries" },
        { icon: Bath, label: "Bathrobe & Slippers" },
        { icon: Phone, label: "Butler Service" }
      ]
    }
  };

  const room = roomId ? rooms[roomId as keyof typeof rooms] : null;

  // Get other rooms for suggestions
  const otherRooms = Object.values(rooms).filter(r => r.id !== roomId).slice(0, 2);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif mb-4">Residence Not Found</h1>
          <Link to="/suites">
            <Button variant="gold">Back to Residences</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEO
        title={`${room.name} | The Vynyard, Accra`}
        description={`${room.name} — ${room.tagline} ${room.size}, ${room.beds}, ${room.guests}. Book a serviced residence at The Vynyard, Accra.`}
        path={`/suites/${room.id}`}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: room.name,
          description: room.tagline,
          brand: { "@type": "Brand", name: "The Vynyard, Accra" },
        }}
      />
      <Header />
      <main className="pt-20">
        {/* Hero Image */}
        <section className="relative h-[50vh] md:h-[70vh] overflow-hidden">
          <img 
            src={room.image} 
            alt={room.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
            <div className="container mx-auto px-0 lg:px-12">
              <Link 
                to="/suites"
                className="inline-flex items-center text-white/70 hover:text-white text-sm mb-6 transition-colors"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                All Residences
              </Link>
              <p className="editorial-subtitle text-white/60 text-xs tracking-[0.3em] mb-3">
                {room.subtitle}
              </p>
              <p className="text-white/70 text-sm italic mb-2">&ldquo;{room.tagline}&rdquo;</p>
              <h1 className="editorial-title text-white text-4xl md:text-5xl lg:text-6xl">
                {room.name}
              </h1>
            </div>
          </div>
        </section>

        {/* Room Details */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Quick Stats */}
                <div className="flex flex-wrap gap-8 pb-8 border-b border-border">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Maximize className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-medium">{room.size}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Residence Size</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-medium">{room.guests}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Occupancy</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Bed className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-medium">{room.beds}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">Bedding</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h2 className="editorial-title text-foreground text-2xl md:text-3xl mb-6">
                    About This Residence
                  </h2>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                    {room.description}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <h2 className="editorial-title text-foreground text-2xl md:text-3xl mb-6">
                    Residence Features
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {room.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Photo Gallery */}
                {room.gallery.length > 0 && (
                  <div>
                    <h2 className="editorial-title text-foreground text-2xl md:text-3xl mb-6">
                      Gallery
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {room.gallery.map((image, idx) => (
                        <div 
                          key={idx} 
                          className={`img-zoom rounded-sm overflow-hidden ${
                            idx === 0 ? 'col-span-2 row-span-2' : ''
                          }`}
                        >
                          <img 
                            src={image} 
                            alt={`${room.name} - View ${idx + 1}`}
                            className="w-full h-full object-cover"
                            style={{ minHeight: idx === 0 ? '300px' : '150px' }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Amenities */}
                <div>
                  <h2 className="editorial-title text-foreground text-2xl md:text-3xl mb-6">
                    Amenities
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {room.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <amenity.icon className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{amenity.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Booking Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-muted/50 rounded-sm p-8 sticky top-24">
                  <h3 className="editorial-title text-foreground text-xl mb-6">
                    Book This Residence
                  </h3>
                  
                  <div className="space-y-6">
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="w-full">
                      <Button 
                        variant="gold"
                        size="lg" 
                        className="w-full tracking-wider uppercase text-xs py-6"
                      >
                        Book Now
                      </Button>
                    </a>

                    <div className="pt-6 border-t border-border">
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                          <span>Free cancellation up to 48 hours before arrival</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                          <span>Best rate guarantee when booking direct</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0" />
                          <span>24-hour guest service</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Residences */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-3">
                  Explore More
                </p>
                <h2 className="editorial-title text-foreground text-2xl md:text-3xl">
                  Other Residences
                </h2>
              </div>
              <Link to="/suites">
                <Button 
                  variant="ghost"
                  className="text-foreground hover:text-accent group p-0 h-auto font-medium tracking-wider uppercase text-xs"
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {otherRooms.map((otherRoom) => (
                <Link 
                  key={otherRoom.id}
                  to={`/suites/${otherRoom.id}`}
                  className="group block"
                >
                  <div className="img-zoom aspect-[4/3] rounded-sm overflow-hidden mb-4">
                    <img 
                      src={otherRoom.image} 
                      alt={otherRoom.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-muted-foreground text-xs tracking-wider uppercase mb-1">
                    {otherRoom.subtitle}
                  </p>
                  <h3 className="text-foreground text-lg font-medium group-hover:text-accent transition-colors">
                    {otherRoom.name}
                  </h3>
                  <p className="text-muted-foreground text-sm mt-1">
                    {otherRoom.size} &middot; {otherRoom.guests}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RoomDetail;
