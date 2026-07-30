'use client';

import { useState } from 'react';
import { X, Truck } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 'auto' }}
          exit={{ height: 0 }}
          transition={{ duration: 0.3 }}
          className="relative z-[60] overflow-hidden bg-ink"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-6 py-2.5 text-center">
            <Truck size={14} className="text-brand-light" />
            <p className="text-xs font-medium text-white sm:text-sm">
              Envío gratis en compras superiores a S/ 150 · Hasta{' '}
              <span className="font-bold text-coral-light">40% OFF</span> esta semana
            </p>
          </div>
          <button
            onClick={() => setVisible(false)}
            aria-label="Cerrar aviso"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
