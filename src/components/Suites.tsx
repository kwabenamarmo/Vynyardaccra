import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Bed, Maximize, Users, Wifi, Car, Coffee } from "lucide-react";
import superiorSuite from "@/assets/suite-superior.jpg";
import penthouseSuite from "@/assets/suite-penthouse.jpg";

const Suites = () => {
  const suites = [
    {
      name: "Superior Suite",
      type: "One Bedroom",
      size: "60 m²",
      units: "20 Suites",
      image: superiorSuite,
      features: ["1 Queen Bed", "City View", "Kitchenette", "Work Desk"],
      amenities: [
        { icon: Bed, label: "Queen Bed" },
        { icon: Maximize, label: "60 m²" },
        { icon: Users, label: "2 Guests" },
        { icon: Wifi, label: "Free WiFi" },
      ],
      price: "From $180/night",
    },
    {
      name: "Executive Suite", 
      type: "One Bedroom",
      size: "75 m²",
      units: "15 Suites",
      image: superiorSuite,
      features: ["1 King Bed", "Garden View", "Living Area", "Premium Amenities"],
      amenities: [
        { icon: Bed, label: "King Bed" },
        { icon: Maximize, label: "75 m²" },
        { icon: Users, label: "2 Guests" },
        { icon: Coffee, label: "Premium Coffee" },
      ],
      price: "From $220/night",
    },
    {
      name: "Penthouse Suite",
      type: "Two Bedroom",
      size: "120 m²",
      units: "8 Suites",
      image: penthouseSuite,
      features: ["2 King Beds", "Panoramic Views", "Full Kitchen", "Private Terrace"],
      amenities: [
        { icon: Bed, label: "2 King Beds" },
        { icon: Maximize, label: "120 m²" },
        { icon: Users, label: "4 Guests" },
        { icon: Car, label: "Valet Parking" },
      ],
      price: "From $450/night",
    },
  ];

  return (
    <section id="suites" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-serif font-bold text-foreground mb-6">
            Our <span className="text-gradient-gold">Suites</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our collection of meticulously designed suites, each offering 
            unparalleled comfort and sophisticated amenities in the heart of Accra.
          </p>
        </div>

        {/* Suites Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {suites.map((suite, index) => (
            <Card 
              key={suite.name} 
              className="overflow-hidden hover-lift border-0 shadow-elegant group"
            >
              {/* Suite Image */}
              <div className="relative overflow-hidden">
                <img
                  src={suite.image}
                  alt={`${suite.name} - Luxury hotel accommodation`}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {suite.price}
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="glass-morphism rounded-lg px-3 py-2">
                    <p className="text-sm text-background/80">{suite.units}</p>
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Suite Details */}
                <div className="mb-4">
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
                    {suite.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <span className="text-sm">{suite.type}</span>
                    <span className="text-sm">•</span>
                    <span className="text-sm font-medium text-primary">{suite.size}</span>
                  </div>
                </div>

                {/* Amenities */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {suite.amenities.map((amenity, amenityIndex) => (
                    <div key={amenityIndex} className="flex items-center space-x-2">
                      <amenity.icon className="w-4 h-4 text-primary" />
                      <span className="text-sm text-muted-foreground">{amenity.label}</span>
                    </div>
                  ))}
                </div>

                {/* Features */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {suite.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                >
                  View Suite Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Button variant="luxury" size="lg" className="px-8">
            See All Suites & Rates
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Suites;