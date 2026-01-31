import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Heart,
  Eye,
  Sparkles,
  Users,
  ArrowRight,
  Award,
  Clock,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.8, ease: "easeOut" },
};

const AboutPage = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description:
        "Chaque projet est une nouvelle opportunité de créer quelque chose d'exceptionnel.",
    },
    {
      icon: Eye,
      title: "Vision",
      description:
        "Nous voyons le potentiel de chaque espace et le transformons en réalité.",
    },
    {
      icon: Sparkles,
      title: "Créativité",
      description:
        "Des solutions uniques et innovantes pour des intérieurs qui vous ressemblent.",
    },
    {
      icon: Users,
      title: "Écoute",
      description:
        "Votre satisfaction est notre priorité. Nous prenons le temps de comprendre vos besoins.",
    },
  ];

  const stats = [
    { value: "100+", label: "Projets Réalisés" },
    { value: "100%", label: "Clients Satisfaits" },
    { value: "5+", label: "Années d'Expérience" },
    { value: "Maroc", label: "Tout le Pays" },
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="about-page">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
                À Propos
              </p>
              <h1 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] leading-tight mb-6">
                L'Art de
                <br />
                <span className="text-[#C06C55]">Transformer</span>
              </h1>
              <p className="text-lg text-[#1A1A1A]/70 leading-relaxed mb-8">
                Mimi Deco est née d'une passion pour le beau et le fonctionnel. 
                Nous créons des espaces qui racontent votre histoire, mêlant 
                élégance contemporaine et touches marocaines subtiles.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#C06C55] text-white px-8 py-4 rounded-full font-medium hover:bg-[#A65A44] transition-all duration-300 hover:scale-105"
                  data-testid="about-cta-button"
                >
                  Contactez-nous
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 border border-[#1A1A1A]/20 text-[#1A1A1A] px-8 py-4 rounded-full font-medium hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
                  data-testid="about-portfolio-button"
                >
                  Voir nos Travaux
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800"
                alt="Mimi Deco Interior"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-white p-6 rounded-2xl shadow-xl">
                <p className="font-script text-3xl text-[#C06C55] mb-1">Mimi</p>
                <p className="font-serif text-xl text-[#1A1A1A]">Deco</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 md:px-8" data-testid="stats-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
                data-testid={`stat-${index}`}
              >
                <p className="font-serif text-4xl md:text-5xl text-[#C06C55] mb-2">
                  {stat.value}
                </p>
                <p className="text-[#1A1A1A]/60 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-4 md:px-8 bg-white" data-testid="story-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeUp} className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800"
                alt="Notre Histoire"
                className="rounded-3xl"
              />
            </motion.div>

            <motion.div {...fadeUp} className="order-1 lg:order-2">
              <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
                Notre Histoire
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-6">
                Une Passion Devenue Métier
              </h2>
              <div className="space-y-4 text-[#1A1A1A]/70 leading-relaxed">
                <p>
                  Fondée à Casablanca, Mimi Deco est le fruit d'une passion 
                  pour l'art de vivre et le design d'intérieur. Notre mission : 
                  créer des espaces uniques qui reflètent la personnalité de 
                  chaque client.
                </p>
                <p>
                  Nous croyons que chaque maison mérite d'être un sanctuaire, 
                  un lieu où l'on se sent véritablement chez soi. C'est pourquoi 
                  nous apportons une attention particulière à chaque détail, 
                  combinant esthétique moderne et confort absolu.
                </p>
                <p>
                  Aujourd'hui, nous intervenons dans tout le Maroc, transformant 
                  les espaces de vie de nos clients en véritables œuvres d'art.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-4 md:px-8" data-testid="values-section">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
              Nos Valeurs
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-4">
              Ce Qui Nous Anime
            </h2>
            <p className="text-[#1A1A1A]/60 max-w-2xl mx-auto">
              Des principes fondamentaux qui guident chacun de nos projets
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="text-center"
                data-testid={`value-${index}`}
              >
                <div className="w-16 h-16 rounded-full bg-[#C06C55]/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-7 h-7 text-[#C06C55]" />
                </div>
                <h3 className="font-serif text-xl text-[#1A1A1A] mb-3">
                  {value.title}
                </h3>
                <p className="text-[#1A1A1A]/60 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-4 md:px-8 bg-[#1B4D3E]" data-testid="why-us-section">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp} className="text-center mb-16">
            <p className="text-[#C06C55] font-medium tracking-widest uppercase text-sm mb-4">
              Pourquoi Nous
            </p>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">
              Ce Qui Nous Différencie
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl"
              data-testid="differentiator-1"
            >
              <Award className="w-10 h-10 text-[#C06C55] mb-4" />
              <h3 className="font-serif text-xl text-white mb-3">
                Expertise Locale
              </h3>
              <p className="text-white/70 leading-relaxed">
                Une connaissance approfondie du marché marocain et des tendances 
                locales pour des intérieurs qui vous ressemblent.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl"
              data-testid="differentiator-2"
            >
              <Clock className="w-10 h-10 text-[#C06C55] mb-4" />
              <h3 className="font-serif text-xl text-white mb-3">
                Service Personnalisé
              </h3>
              <p className="text-white/70 leading-relaxed">
                Un accompagnement sur mesure, de la première consultation 
                jusqu'à la réalisation finale de votre projet.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl"
              data-testid="differentiator-3"
            >
              <MapPin className="w-10 h-10 text-[#C06C55] mb-4" />
              <h3 className="font-serif text-xl text-white mb-3">
                Partout au Maroc
              </h3>
              <p className="text-white/70 leading-relaxed">
                Nous intervenons dans toutes les villes du Maroc pour 
                transformer votre espace, où que vous soyez.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 md:px-8" data-testid="about-cta-section">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div {...fadeUp}>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-6">
              Prêt à Collaborer ?
            </h2>
            <p className="text-[#1A1A1A]/60 text-lg mb-8 max-w-2xl mx-auto">
              Chaque projet commence par une conversation. Partagez vos idées 
              avec nous et créons ensemble l'intérieur de vos rêves.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C06C55] text-white px-8 py-4 rounded-full font-medium hover:bg-[#A65A44] transition-all duration-300 hover:scale-105 shadow-lg shadow-[#C06C55]/20"
              data-testid="final-cta-button"
            >
              Démarrer Mon Projet
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
