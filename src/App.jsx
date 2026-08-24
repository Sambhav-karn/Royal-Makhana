import { useState, useCallback, useEffect } from 'react';
import SplashScreen from '@/components/SplashScreen';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import USPSection from '@/components/USPSection';
import About from '@/components/About';
import Certificates from '@/components/Certificates';
import Products from '@/components/Products';
import WhyChoose from '@/components/WhyChoose';
import FarmerNetwork from '@/components/FarmerNetwork';
import QualityProcess from '@/components/QualityProcess';
import Gallery from '@/components/Gallery';
import VideoGallery from '@/components/VideoGallery';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { useLenis } from '@/hooks/useLenis';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [path, setPath] = useState(window.location.pathname);
  useLenis();

  useEffect(() => {
    const onRouteChange = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onRouteChange);
    return () => window.removeEventListener('popstate', onRouteChange);
  }, []);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  function navigateTo(href) {
    const route = href === '#home' ? '/' : href.replace(/^#/, '/');
    window.history.pushState({}, '', route);
    setPath(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const page = {
    '/products': <Products />,
    '/quality-farmer-network': <>
      <QualityProcess />
      <WhyChoose />
      <FarmerNetwork />
      
    </>,
    '/gallery-testimonials-faq': <>
      <Gallery />
      <VideoGallery />
      <Testimonials />
      <FAQ />
    </>,
    '/why-choose': <>
      <QualityProcess />
      <FarmerNetwork />
      <WhyChoose />
    </>,
    '/farmer-network': <>
      <QualityProcess />
      <FarmerNetwork />
      <WhyChoose />
    </>,
    '/quality': <>
      <QualityProcess />
      <FarmerNetwork />
      <WhyChoose />
    </>,
    '/gallery': <>
      <Gallery />
      <VideoGallery />
      <Testimonials />
      <FAQ />
    </>,
    '/testimonials': <>
      <Gallery />
      <VideoGallery />
      <Testimonials />
      <FAQ />
    </>,
    '/faq': <>
      <Gallery />
      <VideoGallery />
      <Testimonials />
      <FAQ />
    </>,
    '/contact': <Contact />,
  }[path];

  return (
    <>
      <SplashScreen onComplete={handleSplashComplete} />
      {splashDone && (
        <>
          <Navbar />
          {path === '/' || path === '/about' || !page ? (
            <>
              <Hero onNavigate={navigateTo} />
              <USPSection />
              <About />
              <Certificates />
            </>
          ) : page}
          <Footer />
        </>
      )}
    </>
  );
}
