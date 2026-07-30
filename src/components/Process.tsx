'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, PackageCheck, Home } from 'lucide-react';

const steps = [
  { icon: ShoppingCart, title: 'Elige tus productos', description: 'Explora el catálogo y agrega lo que más te guste.' },
  { icon: PackageCheck, title: 'Finaliza tu pedido', description: 'Paga de forma segura en pocos clics.' },
  { icon: Home, title: 'Recíbelo en casa', description: 'Sigue tu envío hasta que llegue a tu puerta.' },
];

export default function Process() {
  return (
    <section className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand">
            Cómo funciona
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Comprar nunca fue tan simple
          </h2>
        </div>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-ink/15 to-transparent sm:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient shadow-button">
                <step.icon size={26} className="text-white" strokeWidth={1.75} />
              </div>
              <span className="mt-4 text-xs font-bold uppercase tracking-widest text-brand">
                Paso {i + 1}
              </span>
              <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-ink/55">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
