import { useState, useCallback } from 'react';
import SplashScreen from '@/components/SplashScreen';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import USPSection from '@/components/USPSection';
import About from '@/components/About';
import Products from '@/components/Products';
import WhyChoose from '@/components/WhyChoose';
import FarmerNetwork from '@/components/FarmerNetwork';
import QualityProcess from '@/components/QualityProcess';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useLenis } from '@/hooks/useLenis';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  useLenis();

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  function navigateTo(href) {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <SplashScreen onComplete={handleSplashComplete} />
      {splashDone && (
        <>
          <Navbar />
          <Hero onNavigate={navigateTo} />
          <USPSection />
          <About />
          <Products />
          <WhyChoose />
          <FarmerNetwork />
          <QualityProcess />
          <Gallery />
          <Testimonials />
          <FAQ />
          <Contact />
          <Footer />
        </>
      )}
    </>
  );
}
