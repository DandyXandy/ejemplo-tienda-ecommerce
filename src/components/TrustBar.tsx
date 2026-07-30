'use client';

import { motion } from 'framer-motion';
import { Truck, ShieldCheck, RotateCcw, Headset } from 'lucide-react';

const items = [
  { icon: Truck, label: 'Entrega rápida' },
  { icon: ShieldCheck, label: 'Compra 100% segura' },
  { icon: RotateCcw, label: 'Devolución fácil' },
  { icon: Headset, label: 'Soporte 24/7' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-ink/5 bg-white py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 sm:grid-cols-4 lg:px-10">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex items-center justify-center gap-2.5 text-center sm:justify-start"
          >
            <item.icon size={20} className="flex-shrink-0 text-brand" />
            <span className="text-xs font-semibold text-ink/70 sm:text-sm">{item.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
