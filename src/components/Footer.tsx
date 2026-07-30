import Image from 'next/image';
import { Instagram, Facebook, Linkedin, ShieldCheck, Truck, BadgeCheck } from 'lucide-react';

const socials = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const paymentBrands = ['Visa', 'Mastercard', 'American Express', 'Yape', 'Plin'];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink/10 bg-ink text-white" id="contacto">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-wrap items-center justify-center gap-4 border-b border-white/10 pb-10">
          <div className="flex items-center gap-2 text-xs text-white/60">
            <ShieldCheck size={16} className="text-brand-light" /> Compra 100% segura
          </div>
          <div className="flex items-center gap-2 text-xs text-white/60">
            <Truck size={16} className="text-brand-light" /> Entrega rápida garantizada
          </div>
          <div className="flex items-center gap-2 text-xs text-white/60">
            <BadgeCheck size={16} className="text-brand-light" /> Garantía de satisfacción
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {paymentBrands.map((brand) => (
              <span
                key={brand}
                className="rounded-md border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-white/60"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-gradient text-sm font-extrabold text-white">
                A
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">AURA</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Demo de tienda online premium, creada para mostrar el nivel de calidad que tu
              marca merece.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-all hover:-translate-y-0.5 hover:bg-brand hover:text-white"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-light">
              Explorar
            </p>
            <ul className="space-y-3 text-sm text-white/55">
              <li><a href="#inicio" className="hover:text-white">Inicio</a></li>
              <li><a href="#productos" className="hover:text-white">Productos</a></li>
              <li><a href="#sobre" className="hover:text-white">Sobre</a></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-light">
              Contacto
            </p>
            <ul className="space-y-3 text-sm text-white/55">
              <li>hola@auratienda.pe</li>
              <li>+51 999 999 999</li>
              <li>Lun a Sáb, 10am – 8pm</li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-light">
              Legal
            </p>
            <ul className="space-y-3 text-sm text-white/55">
              <li><a href="#" className="hover:text-white">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-white">Términos de Uso</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 border-t border-white/10 pt-10 text-center">
          <p className="text-xs text-white/40">
            © {year} AURA Store. Todos los derechos reservados. Página de demostración —
            no es una tienda funcional.
          </p>
          <a
            href="https://exitocoach.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-xs text-white/40 transition-opacity hover:opacity-80"
          >
            <span>Hecho por</span>
            <span className="relative h-7 w-7 overflow-hidden rounded-full bg-black">
              <Image
                src="/branding/exitocoach-logo.png"
                alt="ExitoCoach"
                fill
                className="scale-[1.9] object-cover object-top"
              />
            </span>
            <span className="font-semibold text-white/70">ExitoCoach</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
