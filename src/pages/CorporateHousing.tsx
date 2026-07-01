import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Users, Building2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import corporateHero from "@/assets/corporate-stay-hero.webp";
import SEO from "@/components/SEO";


const CorporateHousing = () => {
  const forms = [
    {
      title: "Meetings Only",
      description:
        "Book our state-of-the-art meeting and boardroom facilities for your corporate gatherings, presentations, and executive sessions.",
      icon: Calendar,
      url: "https://forms.gle/GADmgqmAZUDRPREz9",
    },
    {
      title: "Group Accommodation",
      description:
        "Reserve multiple residences for your team, delegation, or group stay with tailored corporate rates and seamless coordination.",
      icon: Users,
      url: "https://forms.gle/L9NcciDmLxPyx2D26",
    },
    {
      title: "Meetings with Accommodation",
      description:
        "Combine premium meeting facilities with extended-stay residential accommodation for a fully integrated corporate experience.",
      icon: Building2,
      url: "https://forms.gle/m9pfqkYUnUU9nBqo8",
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Corporate Housing | The Vynyard, Accra"
        description="Extended-stay and corporate housing solutions at The Vynyard, Accra — fully serviced residences for professionals and teams."
        path="/corporate-housing"
      />
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden bg-secondary">
          <img
            src={corporateHero}
            alt="Corporate residence lounge"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-40"
          />
          <div className="absolute inset-0 bg-secondary/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/60 via-secondary/40 to-secondary" />
          <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
            <p className="editorial-subtitle text-white/50 text-xs tracking-[0.3em] mb-6">
              Corporate Partners
            </p>
            <h1 className="editorial-title text-white text-4xl md:text-5xl lg:text-6xl mb-8">
              Corporate Housing &
              <br />
              <span className="text-primary">Extended Stays</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Optimise your company's extended-stay travel budgets without
              sacrificing the premium standards your team deserves.
            </p>
          </div>
        </section>


        {/* Description */}
        <section className="py-20 md:py-28 bg-background">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
                Seamless Business{" "}
                <span className="text-gradient-gold">Continuity</span>
              </h2>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-light mb-12">
                By transitioning from a traditional, staff-heavy hotel model to a
                specialised, self-contained residential ecosystem, The Vynyard
                eliminates the high operational overheads associated with
                full-service luxury hotels. We pass these efficiencies directly to
                our partners through highly competitive weekly, monthly, and
                annual corporate tiers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
                <div className="bg-card border border-border/50 rounded-sm p-6">
                  <h3 className="text-foreground font-medium text-sm mb-2">
                    Streamlined Corporate Billing
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Simplified account management with centralised B2B
                    invoicing, direct wire capabilities, and transparent
                    corporate accounting tailored to international compliance
                    standards.
                  </p>
                </div>
                <div className="bg-card border border-border/50 rounded-sm p-6">
                  <h3 className="text-foreground font-medium text-sm mb-2">
                    Flexible Extension Options
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Dynamic tenancy management that adapts to shifting project
                    timelines, contract extensions, and fluid corporate
                    schedules without punitive overheads.
                  </p>
                </div>
                <div className="bg-card border border-border/50 rounded-sm p-6">
                  <h3 className="text-foreground font-medium text-sm mb-2">
                    Dedicated Account Coordination
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    A singular, professional point of contact within our
                    cluster management team to handle allocations, preferences,
                    and seamless arrivals before your executives touch down.
                  </p>
                </div>
                <div className="bg-card border border-border/50 rounded-sm p-6">
                  <h3 className="text-foreground font-medium text-sm mb-2">
                    Business Continuity Infrastructure
                  </h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Uninterrupted operations driven by high-speed dedicated
                    internet, automatic power generator redundancy, backup water
                    systems, and 24/7 guarded security parameters.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Forms */}
        <section className="py-20 md:py-28 bg-muted/30">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <p className="editorial-subtitle text-muted-foreground text-xs tracking-[0.3em] mb-4">
                Get Started
              </p>
              <h2 className="editorial-title text-foreground text-3xl md:text-4xl mb-6">
                Submit Your{" "}
                <span className="text-gradient-gold">Enquiry</span>
              </h2>
              <p className="text-muted-foreground text-base md:text-lg font-light max-w-xl mx-auto">
                Select the form that best matches your corporate needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {forms.map((form, idx) => (
                <ScrollReveal key={idx} direction="up" delay={idx * 0.15}>
                  <div className="bg-card border border-border/50 rounded-sm p-8 h-full flex flex-col">
                    <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-6">
                      <form.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-foreground font-medium text-lg mb-3">
                      {form.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-8 flex-1">
                      {form.description}
                    </p>
                    <a
                      href={form.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button
                        variant="gold"
                        className="w-full tracking-wider uppercase text-xs py-5 group"
                      >
                        Open Form
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </a>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-24 bg-secondary text-white">
          <div className="container mx-auto px-6 lg:px-12 text-center">
            <h2 className="editorial-title text-white text-3xl md:text-4xl mb-6">
              Need a Custom Corporate Package?
            </h2>
            <p className="text-white/70 text-lg font-light max-w-xl mx-auto mb-10">
              Our corporate relations team is available to tailor a solution for
              your organisation.
            </p>
            <a href="/contact">
              <Button
                variant="gold"
                size="lg"
                className="tracking-wider uppercase text-xs px-10 py-6"
              >
                Contact Corporate Relations
              </Button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CorporateHousing;
