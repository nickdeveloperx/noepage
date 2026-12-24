import React from "react";
import Title from "./Title";
import { processSteps } from "../data/process";
import { motion } from "motion/react";

const Process = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="proceso"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Nuestro proceso"
        desc="Una metodología clara y transparente para llevar tu proyecto de la idea a los resultados."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 w-full max-w-5xl">
        {processSteps.map((item, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            key={item.step}
            className="p-6 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-xl shadow-gray-100 dark:shadow-white/5 hover:scale-103 transition-all duration-400"
          >
            <span className="text-primary font-bold text-2xl">{item.step}</span>
            <h3 className="font-bold mt-3">{item.title}</h3>
            <p className="text-sm opacity-60 mt-2 leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Process;
