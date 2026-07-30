'use client';

import { motion } from 'framer-motion';
import { MapPin, Clock, Phone } from 'lucide-react';

export default function Location() {
  return (
    <section className="relative bg-gray-50 py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="mx-auto max-w-xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand">
            Ubicación
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Ven a conocer nuestra tienda
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-3xl shadow-card"
          >
            <iframe
              src="https://www.google.com/maps?q=Av.+Larco+345+Miraflores+Lima+Peru&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 360 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de la tienda"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col justify-center gap-6 rounded-3xl bg-white p-8 shadow-card"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <MapPin size={20} className="text-brand" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink/45">Dirección</p>
                <p className="mt-1 text-base text-ink">Av. Larco 345, Miraflores, Lima, Perú</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <Clock size={20} className="text-brand" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink/45">Horario</p>
                <p className="mt-1 text-base text-ink">Lunes a sábado, 10am – 8pm</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand/10">
                <Phone size={20} className="text-brand" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-ink/45">Teléfono</p>
                <p className="mt-1 text-base text-ink">+51 999 999 999</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
