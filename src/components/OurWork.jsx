import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import Title from "./Title";
import { projectData, projectCategories } from "../data/projects";

const ProjectModal = ({ project, onClose }) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "ease-out" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-xl overflow-hidden bg-white dark:bg-gray-900 shadow-2xl text-gray-800 dark:text-white"
          >
            <img
              className="w-full h-56 object-cover"
              src={project.image}
              alt={project.title}
            />
            <button
              onClick={onClose}
              aria-label="Cerrar proyecto"
              className="absolute right-3 top-3 p-1.5 rounded-full bg-white/90 dark:bg-gray-800/90 border border-gray-200 dark:border-gray-600 cursor-pointer hover:text-primary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="p-6">
              <div className="flex items-center gap-3 text-xs opacity-60 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {project.category}
                </span>
                <span>{project.year}</span>
              </div>
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-sm mt-2 text-gray-500 dark:text-white/75">
                {project.description}
              </p>
              <p className="text-sm mt-4">
                <span className="font-medium">Alcance: </span>
                {project.scope}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const OurWork = () => {
  const [category, setCategory] = useState("Todos");
  const [selected, setSelected] = useState(null);

  const visible =
    category === "Todos"
      ? projectData
      : projectData.filter((p) => p.category === category);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="our-work"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Nuestro trabajo"
        desc="Proyectos donde la estrategia, el diseño y la tecnología se unen para mover negocios."
      />

      <div className="flex flex-wrap justify-center gap-2">
        {projectCategories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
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

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        <AnimatePresence mode="popLayout">
          {visible.map((work, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelected(work)}
              className="hover:scale-102 duration-500 transition-all cursor-pointer"
              key={work.title}
            >
              <div className="relative overflow-hidden rounded-xl group">
                <img
                  className="w-full rounded-xl transition-transform duration-500 group-hover:scale-105"
                  src={work.image}
                  alt={work.title}
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 text-xs px-2.5 py-1 rounded-full bg-black/60 text-white backdrop-blur-sm">
                  {work.category}
                </span>
              </div>
              <h3 className="mt-3 mb-2 text-lg font-semibold">{work.title}</h3>
              <p className="text-sm opacity-60 w-5/6">{work.description}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </motion.div>
  );
};

export default OurWork;
