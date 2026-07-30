import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AURA Store — Tu tienda merece vender todos los días',
  description:
    'Demo de tienda online premium: diseño moderno, pagos integrados, WhatsApp, SEO y seguridad. Así de bien puede quedar tu e-commerce.',
  icons: {
    icon: '/branding/exitocoach-logo.png',
  },
  openGraph: {
    title: 'AURA Store — Tu tienda merece vender todos los días',
    description:
      'Demo de tienda online premium: diseño moderno, pagos integrados, WhatsApp, SEO y seguridad.',
    type: 'website',
    locale: 'es_PE',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="bg-white font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
