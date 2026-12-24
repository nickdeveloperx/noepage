import React from "react";
import Title from "./Title";
import { motion } from "motion/react";
import { siteConfig } from "../config/siteConfig";

/*
  Sección compatible con contenido de Canva.
  Los enlaces de inserción se configuran en src/config/siteConfig.js
  (bloque siteConfig.canva.items). Los bloques sin enlace no se muestran.
*/

const CanvaSection = () => {
  const items = siteConfig.canva.items.filter((item) => item.embedUrl);

  if (!siteConfig.canva.enabled || items.length === 0) return null;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="galeria"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title title={siteConfig.canva.heading} desc={siteConfig.canva.subheading} />

      <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
        {items.map((item, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            key={item.id}
            className="rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5 overflow-hidden"
          >
            <div className="relative w-full pt-[56.25%]">
              <iframe
                src={item.embedUrl}
                title={item.title}
                loading="lazy"
                allow="fullscreen"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            <div className="p-5">
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm opacity-60 mt-1">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CanvaSection;
