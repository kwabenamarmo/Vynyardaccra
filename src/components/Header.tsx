import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.svg";
import { BOOKING_URL } from "@/lib/constants";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detect if the element behind the header has a dark background — only on route change
  useEffect(() => {
    const detectBackground = () => {
      if (isScrolled) return;

      const sampleX = window.innerWidth / 2;
      const sampleY = 40;
      const header = document.querySelector("header");
      if (!header) return;

      const prev = header.style.display;
      header.style.display = "none";
      const el = document.elementFromPoint(sampleX, sampleY);
      header.style.display = prev;

      if (!el) {
        setIsDarkBg(true);
        return;
      }

      // Check if the element's section contains media (img, video, iframe) — assume dark
      const section = el.closest("section");
      if (section?.querySelector("img, video, iframe")) {
        setIsDarkBg(true);
        return;
      }

      // Walk up to find a solid background color
      let current: Element | null = el;
      while (current && current !== document.documentElement) {
        const style = window.getComputedStyle(current);
        const bg = style.backgroundColor;
        const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (match) {
          const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
          if (alpha > 0.1) {
            const luminance = (0.299 * Number(match[1]) + 0.587 * Number(match[2]) + 0.114 * Number(match[3])) / 255;
            setIsDarkBg(luminance < 0.5);
            return;
          }
        }
        if (style.backgroundImage && style.backgroundImage !== "none") {
          setIsDarkBg(true);
          return;
        }
        current = current.parentElement;
      }
      // No solid bg found — likely media background
      setIsDarkBg(true);
    };

    // Run once after paint
    requestAnimationFrame(() => detectBackground());
  }, [location.pathname, isScrolled]);

  const textColor = isScrolled
    ? "text-foreground"
    : isDarkBg
      ? "text-white"
      : "text-foreground";



  const navItems = [
    { name: "About Us", href: "/story" },
    { name: "Residences", href: "/suites" },
    { name: "Facilities", href: "/experiences" },
    { name: "Corporate Housing", href: "/corporate-housing" },
    { name: "The Cluster Collection", href: "/#cluster-collection" },
    { name: "Contact Us", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href.startsWith("/#")) {
      return location.pathname === "/" && location.hash === href.slice(1);
    }
    return location.pathname === href;
  };

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      if (location.pathname === "/") {
        const id = href.slice(2);
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          navigate(href, { replace: true });
        }
      } else {
        navigate(href);
      }
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "glass-morphism py-3"
          : "bg-gradient-to-b from-secondary/60 via-secondary/30 to-transparent py-5"
      }`}
    >
      <nav className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 lg:gap-8">
          {/* Left: Mobile Menu Button (mobile) / Logo (desktop) */}
          <div className="flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 -ml-2 ${textColor} hover:text-amber-400 transition-colors`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            <Link 
              to="/" 
              className="hidden lg:flex items-center group"
              aria-label="The Vynyard, Accra — Home"
            >
              <img 
                src={logo} 
                alt="The Vynyard, Accra" 
                className={`h-5 sm:h-6 w-auto transition-all duration-500 ${
                  !isScrolled && isDarkBg ? "brightness-0 invert" : ""
                }`}
              />
            </Link>
          </div>

          {/* Center: Logo (mobile) / Navigation (desktop) */}
          <div className="flex items-center justify-center">
            <Link 
              to="/" 
              className="lg:hidden flex items-center group"
              aria-label="The Vynyard, Accra — Home"
            >
              <img 
                src={logo} 
                alt="The Vynyard, Accra" 
                className={`h-5 sm:h-6 w-auto transition-all duration-500 ${
                  !isScrolled && isDarkBg ? "brightness-0 invert" : ""
                }`}
              />
            </Link>

            {/* Desktop Navigation - Center */}
            <div className="hidden lg:flex items-center gap-x-6 xl:gap-x-10">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`${
                      active ? "text-amber-400" : textColor
                    } hover:text-amber-400 transition-colors duration-300 text-[13px] font-medium tracking-wider uppercase link-underline whitespace-nowrap`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Right: Book Button */}
          <div className="flex items-center justify-end">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              <Button 
                variant="gold"
                size="sm"
                className="text-xs tracking-wider uppercase px-5 py-2 font-medium"
              >
                Book
              </Button>
            </a>
          </div>
        </div>


        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 bg-secondary z-[100] animate-fade-in">
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center justify-between px-6 py-5">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 -ml-2 text-white hover:text-amber-400 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center" aria-label="The Vynyard, Accra — Home">
                  <img 
                    src={logo} 
                    alt="The Vynyard, Accra" 
                    className="h-5 w-auto brightness-0 invert"
                  />
                </Link>
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button 
                    variant="gold"
                    size="sm"
                    className="text-xs tracking-wider uppercase px-5 py-2 font-medium"
                  >
                    Book
                  </Button>
                </a>
              </div>
              
              {/* Mobile Nav Links */}
              <div className="flex-1 flex flex-col justify-center items-center space-y-8 px-6">
                {navItems.map((item, index) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`${active ? "text-amber-400" : "text-white"} text-2xl font-serif tracking-wide hover:text-amber-400 transition-colors opacity-0 animate-slide-up`}
                      style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </div>
              
              {/* Mobile Footer */}
              <div className="px-6 py-8 text-center">
                <p className="text-white/40 text-xs tracking-wider">
                  Cantonments, Accra, Ghana
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;