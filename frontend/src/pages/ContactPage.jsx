import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import {
  Phone,
  Mail,
  MapPin,
  Instagram,
  Send,
  CheckCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    project_type: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (value) => {
    setFormData({ ...formData, project_type: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitted(true);
      toast.success("Votre demande a été envoyée avec succès!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        project_type: "",
        message: "",
      });
    } catch (error) {
      toast.error("Une erreur est survenue. Veuillez réessayer.");
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    {
      icon: Phone,
      label: "Téléphone",
      value: "06 61 45 00 55",
      href: "tel:+212661450055",
    },
    {
      icon: Mail,
      label: "Email",
      value: "mimidecocasablanca@gmail.com",
      href: "mailto:mimidecocasablanca@gmail.com",
    },
    {
      icon: MapPin,
      label: "Localisation",
      value: "Casablanca, Maroc",
      href: null,
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "@mimi_deco",
      href: "https://www.instagram.com/mimi_deco",
    },
  ];

  const projectTypes = [
    "Décoration Salon",
    "Aménagement Chambre",
    "Rénovation Cuisine",
    "Design Salle de Bain",
    "Aménagement Bureau",
    "Projet Complet",
    "Autre",
  ];

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="contact-page">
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
              Contact
            </p>
            <h1 className="font-serif text-5xl md:text-6xl text-[#1A1A1A] leading-tight mb-6">
              Parlons de
              <br />
              <span className="text-[#C06C55]">Votre Projet</span>
            </h1>
            <p className="text-lg text-[#1A1A1A]/70 leading-relaxed">
              Contactez-nous pour une consultation gratuite. Nous sommes là 
              pour transformer votre vision en réalité.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pb-24 px-4 md:px-8" data-testid="contact-form-section">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2"
            >
              <div className="bg-[#1B4D3E] rounded-3xl p-8 md:p-12 text-white h-full">
                <h2 className="font-serif text-2xl mb-8">
                  Informations de Contact
                </h2>

                <div className="space-y-6 mb-12">
                  {contactInfo.map((info, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4"
                      data-testid={`contact-info-${index}`}
                    >
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-5 h-5 text-[#C06C55]" />
                      </div>
                      <div>
                        <p className="text-white/60 text-sm mb-1">
                          {info.label}
                        </p>
                        {info.href ? (
                          <a
                            href={info.href}
                            target={info.href.startsWith("http") ? "_blank" : undefined}
                            rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="text-white hover:text-[#C06C55] transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-white">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-white/10">
                  <p className="text-white/60 text-sm mb-4">
                    Service disponible dans tout le Maroc
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {["Casablanca", "Rabat", "Marrakech", "Tanger", "Fès"].map(
                      (city) => (
                        <span
                          key={city}
                          className="px-3 py-1 bg-white/10 rounded-full text-sm"
                        >
                          {city}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <div className="bg-white rounded-3xl p-12 text-center" data-testid="form-success">
                  <div className="w-20 h-20 rounded-full bg-[#8DA399]/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-[#8DA399]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#1A1A1A] mb-4">
                    Message Envoyé !
                  </h3>
                  <p className="text-[#1A1A1A]/60 mb-8">
                    Merci pour votre demande. Nous vous contacterons dans les 
                    plus brefs délais pour discuter de votre projet.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-[#C06C55] font-medium hover:underline"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-3xl p-8 md:p-12"
                  data-testid="contact-form"
                >
                  <h2 className="font-serif text-2xl text-[#1A1A1A] mb-8">
                    Demande de Devis Gratuit
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[#1A1A1A]/70">
                        Nom complet *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Votre nom"
                        className="rounded-xl border-[#E5E0D8] focus:border-[#C06C55] focus:ring-[#C06C55]"
                        data-testid="input-name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#1A1A1A]/70">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="votre@email.com"
                        className="rounded-xl border-[#E5E0D8] focus:border-[#C06C55] focus:ring-[#C06C55]"
                        data-testid="input-email"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-[#1A1A1A]/70">
                        Téléphone *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="06 XX XX XX XX"
                        className="rounded-xl border-[#E5E0D8] focus:border-[#C06C55] focus:ring-[#C06C55]"
                        data-testid="input-phone"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[#1A1A1A]/70">Type de projet *</Label>
                      <Select
                        value={formData.project_type}
                        onValueChange={handleSelectChange}
                        required
                      >
                        <SelectTrigger
                          className="rounded-xl border-[#E5E0D8]"
                          data-testid="select-project-type"
                        >
                          <SelectValue placeholder="Sélectionnez" />
                        </SelectTrigger>
                        <SelectContent>
                          {projectTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2 mb-8">
                    <Label htmlFor="message" className="text-[#1A1A1A]/70">
                      Décrivez votre projet *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Parlez-nous de votre projet, vos envies, votre budget approximatif..."
                      className="rounded-xl border-[#E5E0D8] focus:border-[#C06C55] focus:ring-[#C06C55] resize-none"
                      data-testid="input-message"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#C06C55] text-white py-4 rounded-full font-medium hover:bg-[#A65A44] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                    data-testid="submit-button"
                  >
                    {loading ? (
                      <>
                        <div className="spinner" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        Envoyer ma Demande
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[#1A1A1A]/40 text-sm mt-4">
                    Nous vous répondrons sous 24 à 48 heures
                  </p>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
