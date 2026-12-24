import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl, siteConfig } from "../config/siteConfig";

const WhatsAppButton = () => {
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLabel(true), 3000);
    const hide = setTimeout(() => setShowLabel(false), 10000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hide);
    };
  }, []);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Contactar por WhatsApp: ${siteConfig.contact.whatsapp.message}`}
      className="fixed bottom-6 right-6 z-[9990] flex items-center gap-3"
    >
      <AnimatePresence>
        {showLabel && (
          <motion.span
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className="hidden sm:block text-sm text-white bg-gray-900 dark:bg-gray-700 px-4 py-2.5 rounded-full shadow-xl"
          >
            ¿Hablamos? Escríbenos por WhatsApp
          </motion.span>
        )}
      </AnimatePresence>
      <motion.span
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30"
      >
        <MessageCircle className="w-7 h-7" fill="currentColor" />
      </motion.span>
    </a>
  );
};

export default WhatsAppButton;
