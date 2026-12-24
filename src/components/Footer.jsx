import React, { useState } from "react";
import assets from "../assets/assets";
import toast from "react-hot-toast";
import { motion } from "motion/react";
import { Loader as Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { siteConfig } from "../config/siteConfig";

const Footer = ({ theme }) => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Ingresa un correo electrónico válido.");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        type: "newsletter",
        email: email.trim(),
      });
      if (error) throw error;
      toast.success("¡Suscripción confirmada! Recibirás nuestras novedades.");
      setEmail("");
    } catch {
      toast.error("No pudimos registrar tu suscripción. Inténtalo de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-slate-50 dark:bg-gray-900 pt-10 sm:pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40"
    >
      {/* footer top */}
      <div className="flex justify-between lg:items-center max-lg:flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-5 text-sm text-gray-700 dark:text-gray-400"
        >
          <img
            className="w-32 sm:w-44"
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            alt=""
          />
          <p className="max-w-md">
            {siteConfig.description}
          </p>

          <ul className="flex flex-wrap gap-8">
            <li>
              <a className="hover:text-primary" href="#hero">
                Inicio
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#services">
                Servicios
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#our-work">
                Portafolio
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#faq">
                Preguntas frecuentes
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#contact-us">
                Contacto
              </a>
            </li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-400"
        >
          <h3 className="font-semibold">Suscríbete a nuestro boletín</h3>
          <p className="text-sm mt-2 mb-6">
            Novedades, artículos y recursos sobre tecnología y negocio, cada
            semana en tu correo.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 text-sm">
            <input
              className="w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500"
              type="email"
              placeholder="Ingresa tu correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-primary text-white rounded px-6 cursor-pointer hover:scale-103 transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Suscribirme"}
            </button>
          </form>
        </motion.div>
      </div>
      <hr className="border-gray-300 dark:border-gray-600 my-6" />

      {/* footer bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap"
      >
        <p>
          Copyright 2026 © {siteConfig.name} — Todos los derechos reservados.
        </p>
        <div className="flex items-center justify-between gap-4">
          <img src={assets.facebook_icon} alt="" />
          <img src={assets.twitter_icon} alt="" />
          <img src={assets.instagram_icon} alt="" />
          <img src={assets.linkedin_icon} alt="" />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Footer;
