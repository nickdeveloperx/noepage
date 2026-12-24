import React from "react";
import assets from "../assets/assets";
import { servicesData } from "../data/services";
import Title from "./Title";
import ServiceCard from "./ServiceCard";
import { motion } from "motion/react";

const Services = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.2 }}
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <img
        className="absolute -top-110 -left-70 -z-1 dark:hidden"
        src={assets.bgImage2}
        alt=""
      />

      <Title
        title="Soluciones digitales integrales"
        desc="Desarrollo, marketing, branding, automatización e inteligencia artificial para empresas que buscan crecer."
      />
      <div className="flex flex-col md:grid grid-cols-2">
        {servicesData.map((service, index) => {
          return <ServiceCard key={index} service={service} index={index} />;
        })}
      </div>
    </motion.div>
  );
};

export default Services;
