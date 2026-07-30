'use client';

import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="relative overflow-hidden bg-brand-gradient py-20">
      <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white"
        >
          <Mail size={22} className="text-brand" />
        </motion.div>
        <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
          Recibe ofertas exclusivas
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-white/80">
          Suscríbete y sé el primero en enterarte de descuentos y lanzamientos.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            required
            placeholder="Tu correo electrónico"
            className="w-full rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand shadow-card transition-transform hover:scale-105"
          >
            Suscribirme
          </button>
        </form>
      </div>
    </section>
  );
}
