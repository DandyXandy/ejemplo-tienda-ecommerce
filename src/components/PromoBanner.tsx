'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="relative overflow-hidden bg-coral-gradient py-14">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle,white_1px,transparent_1px)] [background-size:24px_24px]" />
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 text-center">
        <motion.div
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
        >
          <Sparkles size={32} className="text-white" />
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-extrabold uppercase tracking-tight text-white sm:text-5xl"
        >
          Hasta 40% de descuento
        </motion.h2>
        <p className="text-sm font-medium text-white/90 sm:text-base">
          Por tiempo limitado en toda la colección de temporada.
        </p>
      </div>
    </section>
  );
}
