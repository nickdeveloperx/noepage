import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import Title from "./Title";
import { faqData, faqCategories } from "../data/faq";

const FaqItem = ({ item, isOpen, onToggle }) => {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg shadow-gray-100 dark:shadow-white/5 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer hover:text-primary transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-sm sm:text-base">{item.question}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-primary"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm text-gray-500 dark:text-white/75 leading-relaxed">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Faq = () => {
  const [category, setCategory] = useState("General");
  const [openIndex, setOpenIndex] = useState(null);

  const visible = faqData.filter((f) => f.category === category);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      id="faq"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Preguntas frecuentes"
        desc="Respuestas a las dudas más comunes sobre nuestros servicios y forma de trabajo."
      />

      <div className="flex flex-wrap justify-center gap-2">
        {faqCategories.map((c) => (
          <button
            key={c}
            onClick={() => {
              setCategory(c);
              setOpenIndex(null);
            }}
            className={`text-sm px-4 py-2 rounded-full border transition-all duration-200 cursor-pointer ${
              category === c
                ? "bg-primary text-white border-primary"
                : "border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="w-full max-w-2xl flex flex-col gap-3">
        {visible.map((item, index) => (
          <FaqItem
            key={item.question}
            item={item}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Faq;
