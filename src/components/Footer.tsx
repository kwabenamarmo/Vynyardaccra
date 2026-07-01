import { Instagram, Mail, Phone, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.svg";
import ScrollReveal, { ScrollRevealChild } from "./ScrollReveal";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: "About Us", href: "/story" },
    { name: "Residences", href: "/suites" },
    { name: "Facilities & Venues", href: "/experiences" },
    { name: "Corporate Housing", href: "/corporate-housing" },
    { name: "Blog", href: "/blog" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="bg-secondary text-white">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <ScrollReveal stagger staggerDelay={0.1}>
          <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <ScrollRevealChild className="lg:col-span-2">
              <div className="flex items-center mb-3">
                <img src={logo} alt="The Vynyard, Accra" className="h-7 w-auto" />
              </div>
              <p className="text-white/40 text-xs tracking-[0.2em] mb-6">
                The Vynyard, Accra.
              </p>
              <p className="text-white/60 text-sm leading-relaxed max-w-sm font-light">
                Residential Luxury. Total Autonomy. A limited collection of 29 masterfully 
                composed executive residences in Accra's most prestigious diplomatic neighbourhood.
              </p>
            </ScrollRevealChild>

            {/* Navigation */}
            <ScrollRevealChild>
              <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-6">
                Explore
              </p>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-white/70 hover:text-primary transition-colors text-sm link-underline inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </ScrollRevealChild>

            {/* Contact */}
            <ScrollRevealChild>
              <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-6">
                Contact
              </p>
              <div className="space-y-4">
                <div className="text-white/70 text-sm mb-4">
                  <p className="text-white/90 font-medium mb-1">Fifth Circular Road</p>
                  <p>Cantonments, Accra</p>
                  <p>Ghana</p>
                </div>
                <a 
                  href="mailto:info@belfastafrica.com" 
                  className="flex items-center gap-3 text-white/70 hover:text-accent transition-colors text-sm group"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="link-underline">info@belfastafrica.com</span>
                </a>
                <a 
                  href="tel:+233242437090" 
                  className="flex items-center gap-3 text-white/70 hover:text-accent transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>+233 24 243 7090</span>
                </a>
                <a 
                  href="tel:+233308249522" 
                  className="flex items-center gap-3 text-white/70 hover:text-accent transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>+233 30 824 9522 (Reservations)</span>
                </a>
                <a 
                  href="https://instagram.com/thevynyardaccra" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/70 hover:text-primary transition-colors text-sm group"
                >
                  <Instagram className="w-4 h-4 flex-shrink-0" />
                  <span>@thevynyardaccra</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </ScrollRevealChild>
          </div>
        </ScrollReveal>

        {/* Bottom */}
        <div className="border-t border-white/10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-xs">
              &copy; {currentYear} The Vynyard, Accra
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
