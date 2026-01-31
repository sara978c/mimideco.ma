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
  CheckCircle,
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

const ServicesPage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get(`${API}/services`);
        setServices(response.data);
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };
    fetchServices();
  }, []);

  const processSteps = [
    {
      number: "01",
      title: "Consultation",
      description: "Nous discutons de vos envies, besoins et budget lors d'un premier échange gratuit.",
    },
    {
      number: "02",
      title: "Conception",
      description: "Nous créons des propositions visuelles et des plans d'aménagement personnalisés.",
    },
    {
      number: "03",
      title: "Validation",
      description: "Ensemble, nous affinons le projet jusqu'à ce qu'il vous corresponde parfaitement.",
    },
    {
      number: "04",
      title: "Réalisation",
      description: "Nous coordonnons et supervisons la mise en œuvre de votre projet.",
    },
  ];

  const benefits = [
    "Consultation initiale gratuite",
    "Devis détaillé et transparent",
    "Suivi personnalisé",
    "Service dans tout le Maroc",
    "Respect des délais",
    "Garantie satisfaction",
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="services-page">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
              Nos Services
            </p>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] leading-tight mb-6">
              Des Solutions
              <br />
              <span className="text-[#C06C55]">Sur Mesure</span>
            </h1>
            <p className="text-lg text-[#1A1A1A]/70 leading-relaxed">
              Découvrez notre gamme complète de services de décoration et 
              d'aménagement intérieur, conçus pour répondre à tous vos besoins.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 md:px-8" data-testid="services-grid">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Palette;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="bg-white p-10 rounded-3xl border border-[#E5E0D8] hover:shadow-xl transition-all duration-300"
                  data-testid={`service-detail-${index}`}
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#C06C55]/10 flex items-center justify-center mb-6">
                    <IconComponent className="w-8 h-8 text-[#C06C55]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-[#1A1A1A]/60 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-[#C06C55] font-medium hover:gap-4 transition-all duration-300"
                  >
                    En savoir plus
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-4 md:px-8 bg-white" data-testid="process-section">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
              Notre Processus
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
              Comment Nous Travaillons
            </h2>
            <p className="text-[#1A1A1A]/60 max-w-2xl mx-auto">
              Un processus simple et transparent pour transformer vos espaces
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative"
                data-testid={`process-step-${index}`}
              >
                <span className="font-serif text-7xl text-[#C06C55]/10 absolute -top-6 left-0">
                  {step.number}
                </span>
                <div className="relative pt-8">
                  <h3 className="font-serif text-xl text-[#1A1A1A] mb-3">
                    {step.title}
                  </h3>
                  <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-[#C06C55]/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-4 md:px-8" data-testid="benefits-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp}>
              <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
                Pourquoi Nous Choisir
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-6">
                Votre Satisfaction,
                <br />
                Notre Priorité
              </h2>
              <p className="text-[#1A1A1A]/60 leading-relaxed mb-8">
                Nous nous engageons à vous offrir un service de qualité 
                exceptionnelle, avec une attention particulière à chaque détail 
                de votre projet.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3"
                    data-testid={`benefit-${index}`}
                  >
                    <CheckCircle className="w-5 h-5 text-[#C06C55] flex-shrink-0" />
                    <span className="text-[#1A1A1A]/70 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800"
                alt="Interior Design Process"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-[#C06C55] text-white p-8 rounded-2xl shadow-xl">
                <p className="font-serif text-4xl mb-1">100%</p>
                <p className="text-white/80 text-sm">Clients Satisfaits</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-8 bg-[#1B4D3E]" data-testid="services-cta">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
              Prêt à Commencer ?
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Contactez-nous dès aujourd'hui pour une consultation gratuite 
              et découvrez comment nous pouvons transformer votre espace.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C06C55] text-white px-8 py-4 rounded-full font-medium hover:bg-[#A65A44] transition-all duration-300 hover:scale-105"
              data-testid="services-cta-button"
            >
              Demander un Devis Gratuit
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
