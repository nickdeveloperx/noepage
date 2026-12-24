import React from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";
import { ArrowRight, FileText } from "lucide-react";
import { useQuote } from "../context/QuoteContext";

const Hero = () => {
  const { openQuote } = useQuote();

  return (
    <div
      id="hero"
      className="flex flex-col items-center gap-6 py-20 px-4 sm:px-12 lg:px-24 xl:px-40 text-center w-full overflow-hidden text-gray-700 dark:text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
        viewport={{ once: true }}
        className="inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full"
      >
        <img className="w-20" src={assets.group_profile} alt="" />
        <p className="text-xs font-medium">
          Agencia digital integral para empresas
        </p>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-23.75 max-w-5xl"
      >
        Transformamos ideas en{" "}
        <span className="bg-linear-to-r from-[#5044E5] to-[#4d8cea] bg-clip-text text-transparent">
          experiencias digitales{" "}
        </span>
        que impulsan negocios.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        viewport={{ once: true }}
        className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75 max-w-[80%] sm:max-w-lg pb-3"
      >
        Diseñamos, desarrollamos y conectamos soluciones digitales para empresas
        que buscan crecer, automatizar procesos y destacar en el entorno
        digital.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        viewport={{ once: true }}
        className="flex flex-wrap justify-center items-center gap-3"
      >
        <a
          href="#services"
          className="text-sm flex items-center gap-2 bg-primary text-white px-7 py-3 rounded-full cursor-pointer hover:scale-103 transition-all"
        >
          Explorar servicios <ArrowRight className="w-4 h-4" />
        </a>
        <button
          onClick={() => openQuote()}
          className="text-sm flex items-center gap-2 px-7 py-3 rounded-full border border-gray-300 dark:border-gray-600 cursor-pointer hover:border-primary hover:text-primary transition-all"
        >
          Solicitar propuesta <FileText className="w-4 h-4" />
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        viewport={{ once: true }}
        className="relative"
      >
        <img className="w-full max-w-6xl" src={assets.hero_img} alt="" />
        <img
          className="absolute -top-40 -right-40 sm:-top-100 sm:-right-70 -z-1 dark:hidden"
          src={assets.bgImage1}
          alt=""
        />
      </motion.div>
    </div>
  );
};

export default Hero;
