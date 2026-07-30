'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-white pb-20 pt-40 lg:pt-48">
      <div className="bg-glow absolute inset-0" />
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-violet/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:gap-10 lg:px-10">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-2 text-xs font-bold uppercase tracking-wide text-brand"
          >
            E-commerce de nueva generación
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Tu tienda merece{' '}
            <span className="text-brand-gradient">vender todos los días.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-7 max-w-lg text-lg leading-relaxed text-ink/60"
          >
            Diseño premium, pagos integrados y una experiencia de compra que convierte
            visitantes en clientes — todo en una tienda tan rápida y confiable como las
            grandes marcas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-8 py-4 text-sm font-bold text-white shadow-button transition-transform hover:scale-105"
            >
              Quiero mi tienda
              <ArrowRight size={16} />
            </a>
            <a
              href="https://wa.me/51999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/10 px-8 py-4 text-sm font-bold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <MessageCircle size={16} />
              Hablar por WhatsApp
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="overflow-hidden rounded-[2rem] shadow-card">
            <div
              className="h-[460px] w-full bg-cover bg-center sm:h-[520px]"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop')",
              }}
            />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="glass absolute -bottom-6 -left-6 rounded-2xl px-5 py-4 shadow-card"
          >
            <p className="text-2xl font-extrabold text-brand-gradient">+300</p>
            <p className="text-xs font-medium text-ink/60">Clientes felices</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="glass absolute -right-4 -top-4 rounded-2xl px-4 py-3 shadow-card"
          >
            <p className="text-sm font-bold text-ink">⭐ 4.9/5</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
