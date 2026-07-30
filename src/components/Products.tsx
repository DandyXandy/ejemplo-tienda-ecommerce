'use client';

import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const products = [
  { name: 'Zapatillas Runner Pro', price: 'S/ 349', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop', badge: 'MÁS VENDIDO' },
  { name: 'Chaqueta Urban Tech', price: 'S/ 289', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop', badge: null },
  { name: 'Mochila Explorer', price: 'S/ 199', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop', badge: 'NUEVO' },
  { name: 'Reloj Smart Fit', price: 'S/ 459', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop', badge: null },
  { name: 'Auriculares Wireless Max', price: 'S/ 329', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop', badge: '-20%' },
  { name: 'Polo Essential', price: 'S/ 89', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', badge: null },
  { name: 'Gorra Street Icon', price: 'S/ 69', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop', badge: null },
  { name: 'Lentes Sol UV Shield', price: 'S/ 129', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop', badge: 'NUEVO' },
];

export default function Products() {
  return (
    <section id="productos" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand">
            Colección
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Productos destacados
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/55">
            Una muestra de cómo tus productos pueden lucir en una tienda de alto nivel.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-card transition-shadow hover:shadow-glow"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${product.image}')` }}
                />
                {product.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-coral-gradient px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-sm font-bold text-ink">{product.name}</h3>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-extrabold text-brand-gradient">
                    {product.price}
                  </span>
                  <button className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-brand">
                    <ShoppingBag size={14} />
                    Comprar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
