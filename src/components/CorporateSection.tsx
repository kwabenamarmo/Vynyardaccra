import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Receipt, CalendarSync, ShieldCheck } from "lucide-react";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const CorporateSection = () => {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <ScrollReveal stagger staggerDelay={0.12}>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <ScrollRevealChild>
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-6">
                Corporate Partners
              </p>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl lg:text-5xl mb-8 leading-[1.15]">
                Corporate Housing &
                <br />
                <span className="text-gradient-gold">Extended Stays</span>
              </h2>
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <div className="w-16 h-[2px] bg-primary mx-auto mb-10" />
            </ScrollRevealChild>
            
            <ScrollRevealChild>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light">
                Optimise your company's extended-stay travel budgets without sacrificing the premium 
                standards your team deserves. By transitioning from a traditional, staff-heavy hotel 
                model to a specialised, self-contained residential ecosystem, The Vynyard eliminates 
                the high operational overheads associated with full-service luxury hotels. We pass 
                these efficiencies directly to our partners through highly competitive weekly, monthly, 
                and annual corporate tiers.
              </p>
            </ScrollRevealChild>
          </div>
          
          <ScrollRevealChild>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <div className="bg-card border border-border/50 rounded-sm p-6">
                <Receipt className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-foreground font-medium text-sm mb-2">Streamlined Corporate Billing</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Simplified account management with centralised B2B invoicing, direct wire capabilities, 
                  and transparent corporate accounting tailored to international compliance standards.
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-sm p-6">
                <CalendarSync className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-foreground font-medium text-sm mb-2">Flexible Extension Options</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Dynamic tenancy management that adapts to shifting project timelines, contract 
                  extensions, and fluid corporate schedules without punitive overheads.
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-sm p-6">
                <Building2 className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-foreground font-medium text-sm mb-2">Dedicated Account Coordination</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  A singular, professional point of contact within our cluster management team to handle 
                  allocations, preferences, and seamless arrivals before your executives touch down.
                </p>
              </div>
              <div className="bg-card border border-border/50 rounded-sm p-6">
                <ShieldCheck className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-foreground font-medium text-sm mb-2">Business Continuity Infrastructure</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Uninterrupted operations driven by high-speed dedicated internet, automatic power generator 
                  redundancy, backup water systems, and 24/7 guarded security parameters.
                </p>
              </div>
            </div>
          </ScrollRevealChild>
          
          <ScrollRevealChild>
            <div className="text-center">
              <Link to="/contact">
                <Button 
                  variant="gold"
                  size="lg" 
                  className="tracking-wider uppercase text-xs px-10 py-6 group"
                >
                  Enquire About Corporate Rates
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </ScrollRevealChild>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CorporateSection;
