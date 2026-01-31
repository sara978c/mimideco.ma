import { Link } from "react-router-dom";
import { Instagram, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white py-16 px-4 md:px-8" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-script text-3xl text-[#C06C55]">Mimi</span>
              <span className="font-serif text-2xl text-white">Deco</span>
            </div>
            <p className="text-white/60 leading-relaxed mb-6 max-w-md">
              Transformons vos espaces en lieux de vie uniques. Décoration et 
              aménagement intérieur sur mesure au Maroc.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/mimi_deco"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-[#C06C55] transition-colors"
                data-testid="footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-white/60 hover:text-[#C06C55] transition-colors"
                  data-testid="footer-link-accueil"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-white/60 hover:text-[#C06C55] transition-colors"
                  data-testid="footer-link-services"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="text-white/60 hover:text-[#C06C55] transition-colors"
                  data-testid="footer-link-portfolio"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="/a-propos"
                  className="text-white/60 hover:text-[#C06C55] transition-colors"
                  data-testid="footer-link-apropos"
                >
                  À Propos
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/60 hover:text-[#C06C55] transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-white/60">
                <Phone className="w-5 h-5 text-[#C06C55]" />
                <a
                  href="tel:+212661450055"
                  className="hover:text-[#C06C55] transition-colors"
                  data-testid="footer-phone"
                >
                  06 61 45 00 55
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/60">
                <Mail className="w-5 h-5 text-[#C06C55]" />
                <a
                  href="mailto:mimidecocasablanca@gmail.com"
                  className="hover:text-[#C06C55] transition-colors text-sm"
                  data-testid="footer-email"
                >
                  mimidecocasablanca@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="w-5 h-5 text-[#C06C55] flex-shrink-0" />
                <span>Casablanca, Maroc<br />Service dans tout le Maroc</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Mimi Deco. Tous droits réservés.
          </p>
          <p className="text-white/40 text-sm">
            Décoration & Aménagement Intérieur
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
