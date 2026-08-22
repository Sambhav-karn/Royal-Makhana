import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { navLinks } from '@/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(window.location.pathname);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollTo(href) {
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActive(href);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onRouteChange = () => setActive(window.location.pathname);
    window.addEventListener('popstate', onRouteChange);
    return () => window.removeEventListener('popstate', onRouteChange);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(7,36,27,0.96)'
            : 'linear-gradient(180deg,rgba(0,0,0,0.55) 0%,transparent 100%)',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,162,75,0.15)' : 'none',
          boxShadow: scrolled ? '0 4px 40px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <div className="max-w-8xl mx-auto px-6 md:px-12 flex items-center justify-between h-18 py-3">
          {/* logo */}
          <button onClick={() => scrollTo('/')} className="flex items-center gap-3 group">
            <img
              src="/assets/images/Royal_Makhana_Logo.png"
              alt="Royal Makhana"
              className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-110"
              style={{ filter: 'drop-shadow(0 0 10px rgba(201,162,75,0.5))' }}
            />
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-lg text-royal-ivory tracking-widest">Royal</span>
              <span className="font-display text-lg gold-text tracking-widest">Makhana</span>
            </div>
          </button>

          {/* desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-sans font-medium tracking-wide transition-all duration-300 relative"
                style={{ color: active === link.href ? '#E6C97A' : 'rgba(248,244,234,0.75)' }}
              >
                {link.label}
                {active === link.href && (
                  <span
                    className="absolute -bottom-0.5 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg,#C9A24B,#E6C97A)' }}
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919522300022"
              className="hidden md:flex items-center gap-2 btn-gold text-sm py-2.5 px-5"
            >
              <Phone size={15} />
              Call Now
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-royal-ivory"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col pt-20 px-6 gap-2"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            style={{ background: 'rgba(7,36,27,0.98)', backdropFilter: 'blur(20px)' }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="py-4 text-left font-display text-2xl text-royal-ivory border-b border-royal-gold/10 hover:text-royal-gold transition-colors"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {link.label}
              </motion.button>
            ))}
            <a href="tel:+919876543210" className="btn-gold mt-6 self-start">
              <Phone size={15} /> Call Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
