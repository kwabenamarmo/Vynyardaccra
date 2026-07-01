import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, HeartPulse, PartyPopper } from "lucide-react";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const ClusterSection = () => {
  return (
    <section id="cluster-collection" className="py-24 md:py-32 bg-secondary text-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <ScrollReveal stagger staggerDelay={0.12} className="lg:pr-8">
            <ScrollRevealChild>
              <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-6">
                The Cluster Collection
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <h2 className="editorial-title text-white text-3xl md:text-4xl lg:text-5xl mb-8 leading-[1.15]">
                One Collection.
                <br />
                <span className="text-primary">Infinite Experiences.</span>
              </h2>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="w-16 h-[2px] bg-primary mb-10" />
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-white/70 text-base md:text-lg leading-relaxed mb-6 font-light">
                While The Vynyard, Accra, is dedicated to absolute residential quiet and independent 
                living, your stay grants you seamless, preferred access to our elite sister properties 
                across the capital.
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <HeartPulse className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm mb-1">Wellness & Corporate Meetings at Kwarleyz Residence</h3>
                    <p className="text-white/50 text-xs leading-relaxed">
                      Located just minutes away in the upscale Airport Residential Area, Kwarleyz Residence 
                      serves as your extended wellness and business hub. Shift your mindset with premium spa 
                      therapies, a dedicated wellness lounge, and advanced holistic health facilities. For 
                      your professional needs, access fully equipped, state-of-the-art boardroom and corporate 
                      meeting facilities, offering the perfect, sophisticated backdrop for high-stakes 
                      presentations and executive collaborations.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <PartyPopper className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm mb-1">Nightlife & Rhythmic Energy at Number One Oxford Street</h3>
                    <p className="text-white/50 text-xs leading-relaxed">
                      When it is time to experience the electric heartbeat of Accra's world-famous social 
                      scene, Number One Oxford Street in Osu is your destination. Positioned at the definitive 
                      epicentre of the capital's luxury party sector and nightlife, this iconic property offers 
                      trendsetting lounges, premium dining, and high-energy evening venues. Experience the 
                      glamorous, fast-paced side of the city's renaissance before returning home to the absolute 
                      silence and safety of your sanctuary at The Vynyard.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <Link to="/contact">
                <Button 
                  variant="gold"
                  size="lg" 
                  className="tracking-wider uppercase text-xs px-8 py-6 group"
                >
                  Enquire about the collection
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </ScrollRevealChild>
          </ScrollReveal>

          {/* Right side info cards */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <a
                href="https://kwarleyzresidence.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-8 hover:border-primary/60 hover:bg-white/10 transition-all duration-300"
              >
                <h3 className="text-white text-xl font-medium mb-4">Kwarleyz Residence</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  Holistic Serenity & Executive Focus. Premium spa therapies, wellness lounge, 
                  advanced holistic health facilities, and state-of-the-art boardroom facilities.
                </p>
                <p className="text-white/40 text-xs">Airport Residential Area, Accra</p>
                <div className="mt-6 flex items-center justify-center gap-2 px-4 py-3 border border-accent/50 bg-accent/10 text-white rounded-sm text-sm font-medium tracking-wider uppercase transition-all duration-300 group-hover:bg-accent/20 group-hover:border-accent">
                  <span>Visit Hotel</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
              
              <a
                href="https://1oxfordstreetaccra.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm p-8 hover:border-primary/60 hover:bg-white/10 transition-all duration-300"
              >
                <h3 className="text-white text-xl font-medium mb-4">Number One Oxford Street</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  Vibrant Luxury & Capital Culture. Trendsetting lounges, premium dining, and 
                  high-energy evening venues at the epicentre of Accra's nightlife.
                </p>
                <p className="text-white/40 text-xs">Oxford Street, Osu, Accra</p>
                <div className="mt-6 flex items-center justify-center gap-2 px-4 py-3 border border-accent/50 bg-accent/10 text-white rounded-sm text-sm font-medium tracking-wider uppercase transition-all duration-300 group-hover:bg-accent/20 group-hover:border-accent">
                  <span>Visit Hotel</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ClusterSection;
