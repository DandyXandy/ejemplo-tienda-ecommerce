'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  CreditCard,
  Smartphone,
  Palette,
  Search,
  MessageCircle,
  MapPin,
  Lock,
} from 'lucide-react';

const items = [
  { icon: Zap, title: 'Tienda rápida', description: 'Carga en menos de 2 segundos, sin importar el dispositivo.' },
  { icon: CreditCard, title: 'Pago integrado', description: 'Tarjetas, billeteras digitales y transferencias en un solo checkout.' },
  { icon: Smartphone, title: 'Compatible con celular', description: 'Experiencia perfecta en móvil, tablet y escritorio.' },
  { icon: Palette, title: 'Diseño profesional', description: 'Una identidad visual que transmite confianza desde el primer clic.' },
  { icon: Search, title: 'SEO optimizado', description: 'Estructura pensada para que Google encuentre tu tienda.' },
  { icon: MessageCircle, title: 'Integración con WhatsApp', description: 'Convierte visitas en conversaciones y ventas reales.' },
  { icon: MapPin, title: 'Google Maps', description: 'Tu ubicación física, visible para todos tus clientes.' },
  { icon: Lock, title: 'Seguridad', description: 'Certificado SSL y buenas prácticas en cada transacción.' },
];

export default function Benefits() {
  return (
    <section id="sobre" className="relative bg-gray-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand">
            Por qué elegirnos
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Todo lo que tu tienda necesita, en un solo lugar
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl bg-white p-7 shadow-card transition-shadow hover:shadow-glow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient transition-transform group-hover:scale-110">
                <item.icon size={22} className="text-white" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 text-base font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/55">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
