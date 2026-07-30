'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const items = [
  {
    question: '¿Cuánto demora la entrega?',
    answer: 'Los envíos dentro de Lima demoran entre 24 y 48 horas. Para otras ciudades del Perú, de 3 a 5 días hábiles.',
  },
  {
    question: '¿Qué métodos de pago aceptan?',
    answer: 'Tarjetas de crédito y débito, billeteras digitales (Yape, Plin) y transferencia bancaria.',
  },
  {
    question: '¿Puedo devolver un producto?',
    answer: 'Sí, tienes hasta 7 días desde la recepción para solicitar el cambio o la devolución, siempre que el producto esté sin uso.',
  },
  {
    question: '¿Hacen envíos a todo el Perú?',
    answer: 'Sí, llegamos a las principales ciudades del país a través de couriers aliados.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-2xl px-6 lg:px-10">
        <div className="text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand">
            Preguntas Frecuentes
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Resuelve tus dudas
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="overflow-hidden rounded-2xl bg-gray-50">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-ink">{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 text-brand"
                  >
                    <Plus size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-relaxed text-ink/60">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
