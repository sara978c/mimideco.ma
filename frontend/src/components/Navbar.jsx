import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram, Phone } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "À Propos", path: "/a-propos" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-5xl z-50 px-4 md:px-6 py-3 flex justify-between items-center rounded-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg"
          : "bg-white/70 backdrop-blur-lg"
      }`}
      data-testid="navbar"
    >
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2"
        data-testid="navbar-logo"
      >
        <span className="font-script text-2xl text-[#C06C55]">Mimi</span>
        <span className="font-serif text-xl text-[#1A1A1A]">Deco</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-sm font-medium transition-colors duration-300 hover:text-[#C06C55] ${
              location.pathname === link.path
                ? "text-[#C06C55]"
                : "text-[#1A1A1A]/70"
            }`}
            data-testid={`nav-link-${link.name.toLowerCase().replace(/\s/g, "-")}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Social + CTA */}
      <div className="hidden md:flex items-center gap-4">
        <a
          href="https://www.instagram.com/mimi_deco"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full hover:bg-[#C06C55]/10 transition-colors"
          data-testid="instagram-link"
        >
          <Instagram className="w-5 h-5 text-[#1A1A1A]" />
        </a>
        <Link
          to="/contact"
          className="bg-[#C06C55] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#A65A44] transition-all duration-300 hover:scale-105"
          data-testid="nav-cta-button"
        >
          Devis Gratuit
        </Link>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2 z-50 relative"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="mobile-menu-button"
        aria-label="Menu"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-[#1A1A1A]" />
        ) : (
          <Menu className="w-6 h-6 text-[#1A1A1A]" />
        )}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 mt-4 bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl p-6 md:hidden"
            data-testid="mobile-menu"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-medium py-2 transition-colors ${
                    location.pathname === link.path
                      ? "text-[#C06C55]"
                      : "text-[#1A1A1A]/70"
                  }`}
                  data-testid={`mobile-nav-link-${link.name.toLowerCase().replace(/\s/g, "-")}`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center gap-4 pt-4 border-t border-[#E5E0D8]">
                <a
                  href="https://www.instagram.com/mimi_deco"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#1A1A1A]/70"
                >
                  <Instagram className="w-5 h-5" />
                  <span>@mimi_deco</span>
                </a>
              </div>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="bg-[#C06C55] text-white px-6 py-3 rounded-full text-center font-medium hover:bg-[#A65A44] transition-colors"
                data-testid="mobile-cta-button"
              >
                Demander un Devis
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
