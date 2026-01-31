import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import {
  Palette,
  Layout,
  Lightbulb,
  ClipboardCheck,
  ArrowRight,
  Star,
  ChevronRight,
  Instagram,
  Phone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const iconMap = {
  Palette: Palette,
  Layout: Layout,
  Lightbulb: Lightbulb,
  ClipboardCheck: ClipboardCheck,
};

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" },
};

const HomePage = () => {
  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, portfolioRes, testimonialsRes] = await Promise.all([
          axios.get(`${API}/services`),
          axios.get(`${API}/portfolio`),
          axios.get(`${API}/testimonials`),
        ]);
        setServices(servicesRes.data);
        setPortfolio(portfolioRes.data.slice(0, 4));
        setTestimonials(testimonialsRes.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://customer-assets.emergentagent.com/job_27ee2029-9dbd-4b15-b05c-e14c66f7b594/artifacts/ajyl1qoh_mimid3.jpeg"
            alt="Interior Design by Mimi Deco"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F9F8F6] via-[#F9F8F6]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4"
              data-testid="hero-subtitle"
            >
              Décoration & Aménagement
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-serif text-5xl md:text-7xl text-[#1A1A1A] leading-tight mb-6"
              data-testid="hero-title"
            >
              L'Art de Vivre
              <br />
              <span className="text-[#C06C55]">Réinventé</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-[#1A1A1A]/70 leading-relaxed mb-8 max-w-lg"
              data-testid="hero-description"
            >
              Transformez vos espaces en sanctuaires d'élégance et de confort.
              Design sur mesure pour tout le Maroc.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#C06C55] text-white px-8 py-4 rounded-full font-medium hover:bg-[#A65A44] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#C06C55]/20"
                data-testid="hero-cta-primary"
              >
                Devis Gratuit
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 bg-transparent border border-[#1A1A1A]/20 text-[#1A1A1A] px-8 py-4 rounded-full font-medium hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
                data-testid="hero-cta-secondary"
              >
                Voir nos Réalisations
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-sm text-[#1A1A1A]/50">Défiler</span>
          <div className="w-px h-12 bg-gradient-to-b from-[#C06C55] to-transparent" />
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-4 md:px-8 bg-white" data-testid="services-section">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
              Nos Services
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
              Ce Que Nous Offrons
            </h2>
            <p className="text-[#1A1A1A]/60 max-w-2xl mx-auto">
              Des solutions complètes pour transformer votre intérieur selon vos envies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Palette;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="service-card group bg-[#F9F8F6] p-8 rounded-2xl border border-transparent hover:border-[#C06C55]/20"
                  data-testid={`service-card-${index}`}
                >
                  <div className="w-14 h-14 rounded-full bg-[#C06C55]/10 flex items-center justify-center mb-6 group-hover:bg-[#C06C55] transition-colors duration-300">
                    <IconComponent className="w-6 h-6 text-[#C06C55] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1A1A1A] mb-3">
                    {service.title}
                  </h3>
                  <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.div {...fadeUp} className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-[#C06C55] font-medium hover:gap-4 transition-all duration-300"
              data-testid="services-view-all"
            >
              Découvrir tous nos services
              <ChevronRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-24 px-4 md:px-8" data-testid="portfolio-preview-section">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
                Portfolio
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A]">
                Nos Réalisations
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-[#1A1A1A]/70 hover:text-[#C06C55] font-medium transition-colors"
              data-testid="portfolio-view-all"
            >
              Voir tout
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {portfolio.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className={`img-hover-zoom relative rounded-2xl overflow-hidden group ${
                  index === 0 ? "md:row-span-2" : ""
                }`}
                data-testid={`portfolio-item-${index}`}
              >
                <img
                  src={project.image_url}
                  alt={project.title}
                  className={`w-full object-cover ${
                    index === 0 ? "h-full min-h-[400px]" : "h-64"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-[#C06C55] text-sm font-medium">
                    {project.category}
                  </span>
                  <h3 className="font-serif text-xl text-white mt-1">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 md:px-8 bg-[#1B4D3E]" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
              Témoignages
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Ce Que Disent Nos Clients
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="testimonial-card bg-white/10 backdrop-blur-sm p-8 rounded-2xl"
                data-testid={`testimonial-${index}`}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-[#C06C55] fill-[#C06C55]"
                    />
                  ))}
                </div>
                <p className="text-white/90 leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-medium text-white">{testimonial.name}</p>
                  <p className="text-white/60 text-sm">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 md:px-8" data-testid="cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp}>
            <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
              Prêt à Transformer Votre Espace ?
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-6">
              Commençons Votre Projet
            </h2>
            <p className="text-[#1A1A1A]/60 text-lg mb-8 max-w-2xl mx-auto">
              Contactez-nous pour une consultation gratuite et découvrez comment 
              nous pouvons transformer votre intérieur.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#C06C55] text-white px-8 py-4 rounded-full font-medium hover:bg-[#A65A44] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#C06C55]/20"
                data-testid="cta-contact-button"
              >
                Demander un Devis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:+212661450055"
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-[#1A1A1A]/20 text-[#1A1A1A] px-8 py-4 rounded-full font-medium hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
                data-testid="cta-phone-button"
              >
                <Phone className="w-5 h-5" />
                06 61 45 00 55
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
