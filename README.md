# AURA Store — Demo de E-commerce Premium

Landing page de **demostración** (no es una tienda funcional) creada para
mostrarle a empresas peruanas el nivel de calidad de un e-commerce premium,
inspirado en marcas como Nike, Apple, Zara y Adidas. Página en español,
de una sola sección (single page), sin backend.

## Secciones

- Barra de anuncio superior (envío gratis / descuento) con botón de cerrar
- Navbar fijo con efecto blur al hacer scroll y menú móvil
- Hero con imagen grande, dos CTAs y tarjetas flotantes
- Barra de confianza (entrega rápida, compra segura, devolución fácil, soporte 24/7)
- 8 tarjetas de beneficios con íconos e interacción al pasar el mouse
- Catálogo de 8 productos de ejemplo con precio, badge y botón "Comprar"
- Banner promocional animado ("Hasta 40% de descuento")
- 3 testimonios con foto circular y calificación en estrellas
- Proceso de compra en 3 pasos con línea conectora
- Estadísticas con contadores animados al entrar en pantalla
- Ubicación con **Google Maps incorporado** (iframe público)
- Newsletter
- FAQ en acordeón
- Footer con selos de pago, redes sociales y garantías
- Botón flotante de WhatsApp (pulsante) y botón "Volver arriba"

## Tecnologías

Next.js 16 (App Router) · TypeScript · Tailwind CSS · Framer Motion ·
Lucide Icons — sin librería de i18n (página en un solo idioma).

## Personalizando

- WhatsApp: cambia el número `51999999999` en `WhatsAppButton.tsx` y `Hero.tsx`.
- Ubicación/mapa: cambia la query del iframe en `Location.tsx`.
- Productos, testimonios, beneficios y FAQ: editables directamente en cada
  componente dentro de `src/components/`.

## Rodando localmente

```bash
npm install
npm run dev
```

Accede a `http://localhost:3000`.

## Deploy

Proyecto listo para desplegar directamente en Vercel (detecta Next.js
automáticamente, sin configuración adicional).

---

Hecho por [ExitoCoach](https://exitocoach.com)
