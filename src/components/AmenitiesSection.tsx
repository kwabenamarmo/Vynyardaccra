import { Button } from "@/components/ui/button";

const AmenitiesSection = () => {
  return (
    <section className="py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-8 uppercase leading-tight">
            Satisfy Your Soul
          </h2>
          
          <div className="w-16 h-0.5 bg-accent mx-auto mb-8"></div>
          
          <h3 className="text-xl lg:text-2xl text-muted-foreground font-light mb-8 tracking-wide">
            Pool & Restaurant
          </h3>
          
          <p className="text-lg text-foreground/80 leading-relaxed mb-12 font-light max-w-3xl mx-auto">
            The pool and amenities at The Vynyard is a sophisticated, luxury experience. 
            Dive into elegance with world-class facilities designed for both business and leisure travelers.
          </p>
          
          <Button 
            variant="luxury" 
            size="lg" 
            className="uppercase tracking-wider px-8 py-3"
          >
            Reserve Amenities Access
          </Button>
        </div>

        {/* Two Column Layout with Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Image */}
          <div className="relative">
            <img
              src="/src/assets/gym.jpg"
              alt="The Vynyard luxury fitness center and wellness area"
              className="w-full h-[500px] object-cover rounded-lg shadow-elegant"
            />
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/src/assets/pool.jpg"
              alt="Guests enjoying the infinity pool and luxury amenities"
              className="w-full h-[500px] object-cover rounded-lg shadow-elegant"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;