import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone, ChevronDown } from 'lucide-react';

// Indian-origin images — Bihar paddy fields, lotus ponds, farmers
const heroImages = [
  '/assets/images/Hero1.png',
  '/assets/images/Hero3.png',
  '/assets/images/Hero2.png',
  'https://images.pexels.com/photos/35776179/pexels-photo-35776179.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600',
];
const words1 = ["Get", "Ready! 🚀", "Something", "BIG", "is", "coming."];
const words2 = ["Our", "brand", "is", "launching", "very", "soon!"];

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 15,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  },
};


export default function Hero({ onNavigate }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % heroImages.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Slides — opacity-only cross-fade, no JS-driven transform */}
      {heroImages.map((src, i) => (
        <div
          key={i}
          className="hero-slide absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${src})`,
            opacity: i === idx ? 1 : 0,
            transition: 'opacity 1.4s ease-in-out',
          }}
        />
      ))}

      {/* overlays */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg,rgba(7,36,27,0.65) 0%,rgba(7,36,27,0.45) 50%,rgba(7,36,27,0.92) 100%)',
        }}
      />
      <div className="absolute inset-0 grain opacity-30" />

      {/* floating glass cards — pure-CSS animation, zero JS */}
      <div className="float-card hidden md:block absolute top-32 right-10 lg:right-20 glass-card rounded-2xl p-5 w-64">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#C9A24B,#9A7A2E)' }}
          >
            <span className="text-royal-green-deep font-bold text-lg">✓</span>
          </div>
          <div>
            <p className="text-royal-ivory font-medium text-sm">No Middlemen</p>
            <p className="text-royal-champagne/70 text-xs">Direct from farmers</p>
          </div>
        </div>
      </div>

      <div className="float-card-slow hidden md:block absolute bottom-40 left-10 lg:left-20 glass-card rounded-2xl p-5 w-64">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg,#1B6B4F,#0B3D2E)' }}
          >
            <span className="text-royal-gold-light font-bold text-lg">★</span>
          </div>
          <div>
            <p className="text-royal-ivory font-medium text-sm">Premium Grade</p>
            <p className="text-royal-champagne/70 text-xs">Handpicked quality</p>
          </div>
        </div>
      </div>

      {/* content — one-time entrance animations only */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.p
          className="text-white font-bold text-xs md:text-xl tracking-widest2 uppercase mb-5"
        >
          {words1.map((word, index) => (
            <motion.span
              key={index}
              className="inline-block mr-2"
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              transition={{
                duration: 1,
                delay: index * 0.25,
                repeat: Infinity,
                repeatDelay: 1.5,
              }}
            >
              {word}
            </motion.span>
          ))}

          <br />

          {words2.map((word, index) => (
            <motion.span
              key={index}
              className="inline-block mr-2"
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              transition={{
                duration: 1,
                delay: (index + words1.length) * 0.25,
                repeat: Infinity,
                repeatDelay: 1.5,
              }}
            >
              {word}
            </motion.span>
          ))}
        </motion.p>
        <motion.p
          className="text-royal-champagne text-xs md:text-sm tracking-widest2 uppercase mb-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          Farm Fresh • Direct from Farmers • Premium Quality
        </motion.p>

        <motion.h1
          className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-royal-ivory leading-[1.05] max-w-5xl text-balance"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Premium Makhana
          <br />
          <span className="gold-text">Direct From Farmers</span>
        </motion.h1>

        <motion.p
          className="mt-6 text-royal-champagne/85 text-lg md:text-xl font-sans font-light max-w-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
        >
          No Middlemen. Only Pure Quality.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.95 }}
        >
          <button onClick={() => onNavigate('#products')} className="btn-gold">
            Explore Products <ArrowRight size={18} />
          </button>
          <button onClick={() => onNavigate('#contact')} className="btn-outline">
            <Phone size={16} /> Contact Us
          </button>
        </motion.div>
      </div>

      {/* scroll indicator — CSS keyframes via Tailwind animate-bounce */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-royal-champagne/60 text-xs tracking-widest2 uppercase">Scroll</span>
        <ChevronDown size={20} className="text-royal-gold" />
      </div>
    </section>
  );
}
