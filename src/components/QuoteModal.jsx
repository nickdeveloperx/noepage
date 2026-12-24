import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import toast from "react-hot-toast";
import { X, ChevronRight, ChevronLeft, Check, Send } from "lucide-react";
import { servicesData } from "../data/services";
import { supabase } from "../lib/supabase";
import { siteConfig } from "../config/siteConfig";

const budgets = [
  "Menos de $20,000 MXN",
  "$20,000 – $50,000 MXN",
  "$50,000 – $100,000 MXN",
  "$100,000 – $250,000 MXN",
  "Más de $250,000 MXN",
  "Aún no lo defino",
];

const timelines = [
  "Lo antes posible",
  "En el próximo mes",
  "En los próximos 3 meses",
  "Solo estoy explorando opciones",
];

const QuoteModal = ({ open, onClose, initialService }) => {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    services: initialService ? [initialService] : [],
    budget: "",
    timeline: "",
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const totalSteps = 4;

  const toggleService = (title) => {
    setForm((prev) => {
      const selected = prev.services.includes(title)
        ? prev.services.filter((s) => s !== title)
        : [...prev.services, title];
      return { ...prev, services: selected };
    });
  };

  const canContinue =
    (step === 1 && form.services.length > 0) ||
    (step === 2 && form.budget) ||
    (step === 3 &&
      form.name.trim() &&
      form.email.trim() &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email));

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const { error } = await supabase.from("quote_requests").insert({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || null,
        company: form.company.trim() || null,
        services: form.services,
        budget: form.budget,
        timeline: form.timeline || null,
        message: form.message.trim() || null,
      });
      if (error) throw error;
      toast.success(
        "Solicitud enviada. Te contactaremos en menos de 24 horas hábiles.",
      );
      setStep(4);
    } catch (err) {
      toast.error(
        "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const close = () => {
    onClose();
    setStep(1);
    setForm((prev) => ({ ...prev, services: [], budget: "", timeline: "" }));
  };

  const inputClass =
    "w-full p-3 text-sm outline-none bg-transparent text-gray-800 dark:text-white placeholder-gray-400 rounded-lg border border-gray-300 dark:border-gray-600 focus:border-primary transition-colors";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "ease-out" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl bg-white dark:bg-gray-900 shadow-2xl p-6 sm:p-8 text-gray-800 dark:text-white"
          >
            <button
              onClick={close}
              aria-label="Cerrar cotizador"
              className="absolute right-4 top-4 p-1.5 rounded-full border border-gray-300 dark:border-gray-600 hover:text-primary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {step < 4 ? (
              <>
                <h3 className="text-2xl font-medium">Solicitar propuesta</h3>
                <p className="text-sm mt-1 text-gray-500 dark:text-white/75">
                  Cuéntanos sobre tu proyecto y recibe una propuesta a la
                  medida.
                </p>

                {/* Indicador de pasos */}
                <div className="flex items-center gap-2 mt-6">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                        step >= s ? "bg-primary" : "bg-gray-200 dark:bg-gray-700"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs mt-2 opacity-60">
                  Paso {step} de 3 —{" "}
                  {step === 1
                    ? "Servicios de interés"
                    : step === 2
                      ? "Presupuesto y plazo"
                      : "Tus datos"}
                </p>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="mt-6"
                  >
                    {step === 1 && (
                      <div className="flex flex-wrap gap-2">
                        {servicesData.map((service) => {
                          const selected = form.services.includes(
                            service.title,
                          );
                          return (
                            <button
                              type="button"
                              key={service.slug}
                              onClick={() => toggleService(service.title)}
                              className={`text-sm px-4 py-2.5 rounded-full border transition-all duration-200 ${
                                selected
                                  ? "bg-primary text-white border-primary"
                                  : "border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary"
                              }`}
                            >
                              {service.title}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-6">
                        <div>
                          <p className="mb-2 text-sm font-medium">
                            Presupuesto estimado
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {budgets.map((b) => (
                              <button
                                type="button"
                                key={b}
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, budget: b }))
                                }
                                className={`text-sm px-4 py-2.5 rounded-full border transition-all duration-200 ${
                                  form.budget === b
                                    ? "bg-primary text-white border-primary"
                                    : "border-gray-300 dark:border-gray-600 hover:border-primary hover:text-primary"
                                }`}
                              >
                                {b}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="mb-2 text-sm font-medium">
                            ¿Cuándo te gustaría iniciarlo?
                          </p>
                          <select
                            value={form.timeline}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                timeline: e.target.value,
                              }))
                            }
                            className={`${inputClass} cursor-pointer dark:bg-gray-900`}
                          >
                            <option value="">Selecciona una opción</option>
                            {timelines.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-4">
                        <div>
                          <p className="mb-2 text-sm font-medium">
                            Nombre completo *
                          </p>
                          <input
                            className={inputClass}
                            type="text"
                            value={form.name}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                name: e.target.value,
                              }))
                            }
                            placeholder="Enter your name"
                          />
                        </div>
                        <div>
                          <p className="mb-2 text-sm font-medium">
                            Correo electrónico *
                          </p>
                          <input
                            className={inputClass}
                            type="email"
                            value={form.email}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }))
                            }
                            placeholder="tucorreo@empresa.com"
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <p className="mb-2 text-sm font-medium">
                              Teléfono / WhatsApp
                            </p>
                            <input
                              className={inputClass}
                              type="tel"
                              value={form.phone}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  phone: e.target.value,
                                }))
                              }
                              placeholder="+52 ..."
                            />
                          </div>
                          <div>
                            <p className="mb-2 text-sm font-medium">Empresa</p>
                            <input
                              className={inputClass}
                              type="text"
                              value={form.company}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  company: e.target.value,
                                }))
                              }
                              placeholder="Nombre de tu empresa"
                            />
                          </div>
                        </div>
                        <div>
                          <p className="mb-2 text-sm font-medium">
                            Cuéntanos sobre tu proyecto
                          </p>
                          <textarea
                            className={inputClass}
                            rows={4}
                            value={form.message}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                message: e.target.value,
                              }))
                            }
                            placeholder="Objetivos, funcionalidades que necesitas, referencias..."
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Resumen + navegación */}
                <div className="mt-8 flex items-center justify-between gap-4">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="flex items-center gap-1 text-sm px-5 py-2.5 rounded-full border border-gray-300 dark:border-gray-600 cursor-pointer hover:text-primary hover:border-primary transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" /> Atrás
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      disabled={!canContinue}
                      onClick={() => setStep(step + 1)}
                      className={`flex items-center gap-1 text-sm px-6 py-2.5 rounded-full bg-primary text-white transition-all ${
                        canContinue
                          ? "cursor-pointer hover:scale-103"
                          : "opacity-40 cursor-not-allowed"
                      }`}
                    >
                      Continuar <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canContinue || submitting}
                      onClick={handleSubmit}
                      className={`flex items-center gap-2 text-sm px-6 py-2.5 rounded-full bg-primary text-white transition-all ${
                        canContinue && !submitting
                          ? "cursor-pointer hover:scale-103"
                          : "opacity-40 cursor-not-allowed"
                      }`}
                    >
                      {submitting ? "Enviando..." : "Enviar solicitud"}
                      <Send className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center text-center gap-4 py-8">
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-medium">¡Solicitud enviada!</h3>
                <p className="text-sm text-gray-500 dark:text-white/75 max-w-sm">
                  Gracias, {form.name.split(" ")[0] || "por escribirnos"}. Hemos
                  recibido tu solicitud y te contactaremos en menos de 24 horas
                  hábiles al correo {form.email}.
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-2 text-sm px-6 py-2.5 rounded-full bg-primary text-white cursor-pointer hover:scale-103 transition-all"
                >
                  Volver al sitio
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default QuoteModal;
