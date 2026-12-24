import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ShoppingBag,
  Globe,
  LayoutDashboard,
  Megaphone,
  PenTool,
  Workflow,
  Sparkles,
  Share2,
  Compass,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { useQuote } from "../context/QuoteContext";

const icons = {
  "shopping-bag": ShoppingBag,
  globe: Globe,
  "layout-dashboard": LayoutDashboard,
  megaphone: Megaphone,
  "pen-tool": PenTool,
  workflow: Workflow,
  sparkles: Sparkles,
  "share-2": Share2,
  compass: Compass,
};

const ServiceCard = ({ service, index }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { openQuote } = useQuote();
  const divRef = useRef(null);

  const Icon = icons[service.icon];

  const handleMouseMove = (e) => {
    const bounds = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      viewport={{ once: true }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onMouseMove={handleMouseMove}
      ref={divRef}
      className="relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-2xl shadow-gray-100 dark:shadow-white/10"
    >
      <div
        className={`pointer-events-none blur-2xl rounded-full bg-linear-to-r from-blue-500 via-indigo-500 to-purple-500 w-75  h-75 absolute z-0 transition-opacity duration-500 mix-blend-lighten ${visible ? "opacity-70" : "opacity-0"}}`}
        style={{ top: position.y - 150, left: position.x - 150 }}
      />
      <div className="p-8 rounded-[10px] bg-white dark:bg-gray-900 z-10 relative">
        <div className="flex items-center gap-10">
          <div className="bg-gray-100 dark:bg-gray-700 rounded-full">
            <div className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2 flex items-center justify-center text-primary">
              <Icon className="w-10 h-10" strokeWidth={1.5} />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-bold">{service.title}</h3>
            <p className="text-sm mt-2">{service.description}</p>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <p className="text-sm opacity-60 mt-4 leading-relaxed">
                {service.extended}
              </p>
              <button
                type="button"
                onClick={() => openQuote(service.title)}
                className="mt-4 text-sm flex items-center gap-1.5 text-primary cursor-pointer hover:gap-2.5 transition-all"
              >
                Solicitar propuesta de este servicio{" "}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="mt-4 flex items-center gap-1.5 text-xs opacity-60 hover:opacity-100 cursor-pointer transition-all"
        >
          {expanded ? "Ver menos" : "Ver más detalles"}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronDown className="w-3.5 h-3.5" />
          </motion.span>
        </button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
