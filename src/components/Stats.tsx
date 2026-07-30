'use client';

import { motion } from 'framer-motion';
import Counter from './Counter';

const stats = [
  { target: 300, prefix: '+', suffix: '', label: 'Clientes' },
  { target: 98, prefix: '', suffix: '%', label: 'Satisfacción' },
  { target: 24, prefix: '', suffix: 'h', label: 'Soporte' },
  { target: 100, prefix: '', suffix: '%', label: 'Seguro' },
];

export default function Stats() {
  return (
    <section className="relative bg-ink py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 sm:grid-cols-4 lg:px-10">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <p className="text-3xl font-extrabold text-white sm:text-4xl">
              {stat.prefix}
              <Counter target={stat.target} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-widest text-white/50">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
