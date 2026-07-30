'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    text: 'Compré unas zapatillas y llegaron en dos días. La atención por WhatsApp fue rapidísima. Ya volví a comprar dos veces más.',
    name: 'María Fernanda Quispe',
    role: 'Cliente frecuente',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
  },
  {
    text: 'La tienda se ve súper profesional, da confianza comprar. El proceso de pago fue simple y rápido.',
    name: 'Jorge Luis Ramírez',
    role: 'Cliente verificado',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
  },
  {
    text: 'Pedí un regalo de último momento y llegó a tiempo. La calidad superó lo que esperaba por las fotos.',
    name: 'Andrea Sofía Mendoza',
    role: 'Cliente frecuente',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
  },
];

export default function Testimonials() {
  return (
    <section className="relative bg-gray-50 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand">
            Testimonios
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Lo que dicen nuestros clientes
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-white p-7 shadow-card"
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, star) => (
                  <Star key={star} size={14} className="fill-brand text-brand" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink/70">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3 border-t border-ink/5 pt-4">
                <div
                  className="h-11 w-11 flex-shrink-0 rounded-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${t.image}')` }}
                />
                <div>
                  <p className="text-sm font-bold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
