import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { ArrowRight, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PortfolioPage = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [filter, setFilter] = useState("Tous");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await axios.get(`${API}/portfolio`);
        setPortfolio(response.data);
      } catch (error) {
        console.error("Error fetching portfolio:", error);
      }
    };
    fetchPortfolio();
  }, []);

  const categories = ["Tous", ...new Set(portfolio.map((p) => p.category))];

  const filteredPortfolio =
    filter === "Tous"
      ? portfolio
      : portfolio.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="portfolio-page">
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
              Portfolio
            </p>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] leading-tight mb-6">
              Nos
              <br />
              <span className="text-[#C06C55]">Réalisations</span>
            </h1>
            <p className="text-lg text-[#1A1A1A]/70 leading-relaxed">
              Découvrez une sélection de nos projets de décoration et 
              d'aménagement intérieur réalisés pour nos clients à travers le Maroc.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-4 md:px-8 pb-8" data-testid="portfolio-filters">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category
                    ? "bg-[#C06C55] text-white"
                    : "bg-white text-[#1A1A1A]/70 hover:bg-[#C06C55]/10"
                }`}
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid - Bento Style */}
      <section className="px-4 md:px-8 pb-24" data-testid="portfolio-grid">
        <div className="max-w-7xl mx-auto">
          <motion.div layout className="bento-grid">
            <AnimatePresence>
              {filteredPortfolio.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setSelectedProject(project)}
                  className={`bento-item img-hover-zoom relative rounded-2xl overflow-hidden cursor-pointer group ${
                    index === 0 ? "min-h-[400px] md:min-h-[500px]" : "min-h-[200px] md:min-h-[240px]"
                  }`}
                  data-testid={`portfolio-project-${index}`}
                >
                  <img
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-[#1A1A1A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-block px-3 py-1 bg-[#C06C55] text-white text-xs rounded-full mb-2">
                      {project.category}
                    </span>
                    <h3 className="font-serif text-xl text-white">
                      {project.title}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
            data-testid="project-modal"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedProject.image_url}
                  alt={selectedProject.title}
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  data-testid="close-modal"
                >
                  <X className="w-5 h-5 text-[#1A1A1A]" />
                </button>
              </div>
              <div className="p-8">
                <span className="inline-block px-4 py-1 bg-[#C06C55]/10 text-[#C06C55] text-sm rounded-full mb-4">
                  {selectedProject.category}
                </span>
                <h2 className="font-serif text-3xl text-[#1A1A1A] mb-4">
                  {selectedProject.title}
                </h2>
                <p className="text-[#1A1A1A]/60 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-[#C06C55] text-white px-6 py-3 rounded-full font-medium hover:bg-[#A65A44] transition-colors"
                  data-testid="modal-contact-button"
                >
                  Un projet similaire ?
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA */}
      <section className="py-24 px-4 md:px-8 bg-[#1B4D3E]" data-testid="portfolio-cta">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
              Votre Projet Nous Inspire
            </h2>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Chaque espace est unique. Partagez votre vision avec nous et 
              créons ensemble un intérieur qui vous ressemble.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#C06C55] text-white px-8 py-4 rounded-full font-medium hover:bg-[#A65A44] transition-all duration-300 hover:scale-105"
              data-testid="portfolio-cta-button"
            >
              Discutons de Votre Projet
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PortfolioPage;
