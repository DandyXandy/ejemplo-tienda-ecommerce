import SiteHeader from '@/components/SiteHeader';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Benefits from '@/components/Benefits';
import Products from '@/components/Products';
import PromoBanner from '@/components/PromoBanner';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import Stats from '@/components/Stats';
import Location from '@/components/Location';
import Newsletter from '@/components/Newsletter';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BackToTop from '@/components/BackToTop';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustBar />
        <Benefits />
        <Products />
        <PromoBanner />
        <Testimonials />
        <Process />
        <Stats />
        <Location />
        <Newsletter />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
