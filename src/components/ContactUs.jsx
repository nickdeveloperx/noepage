import React, { useState } from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";
import { motion } from "motion/react";
import { Mail, MapPin, Phone, Loader as Loader2 } from "lucide-react";
import { supabase } from "../lib/supabase";
import { siteConfig } from "../config/siteConfig";

const ContactUs = () => {
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);

    const name = (formData.get("name") || "").toString().trim();
    const email = (formData.get("email") || "").toString().trim();
    const message = (formData.get("message") || "").toString().trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Revisa tu nombre y correo electrónico.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase.from("contact_messages").insert({
        type: "contact",
        name,
        email,
        message: message || null,
      });
      if (error) throw error;
      toast.success("¡Mensaje enviado! Te responderemos muy pronto.");
      form.reset();
    } catch {
      toast.error(
        "No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Hablemos de tu proyecto"
        desc="Cuéntanos qué necesitas y te enviaremos una propuesta clara, sin compromiso."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm opacity-75"
      >
        <span className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-primary" /> {siteConfig.contact.email}
        </span>
        <span className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-primary" /> {siteConfig.contact.phone}
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-primary" /> {siteConfig.contact.location}
        </span>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        onSubmit={onSubmit}
        className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
      >
        <div>
          <p className="mb-2 text-sm font-medium">Tu nombre</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.person_icon} alt="" />
            <input
              required
              className="w-full p-3 text-sm outline-none bg-transparent text-gray-800 dark:text-white placeholder-gray-400"
              type="text"
              placeholder="Enter your name"
              name="name"
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Correo electrónico</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.email_icon} alt="" />
            <input
              required
              className="w-full p-3 text-sm outline-none bg-transparent text-gray-800 dark:text-white placeholder-gray-400"
              type="text"
              placeholder="Enter your email"
              name="email"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Mensaje</p>
          <textarea
            required
            className=" w-full p-3 text-sm outline-none bg-transparent text-gray-800 dark:text-white placeholder-gray-400 rounded-lg border border-gray-300  dark:border-gray-600"
            rows={8}
            placeholder="Enter your message"
            name="message"
          />
        </div>

        <button
          className="w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all disabled:opacity-50 disabled:hover:scale-100"
          type="submit"
          disabled={submitting}
        >
          {submitting ? (
            <>
              Enviando <Loader2 className="w-4 h-4 animate-spin" />
            </>
          ) : (
            <>
              Enviar mensaje <img className="w-4" src={assets.arrow_icon} alt="" />
            </>
          )}
        </button>
      </motion.form>
    </motion.div>
  );
};

export default ContactUs;
