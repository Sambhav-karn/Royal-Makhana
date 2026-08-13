import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { stats } from '@/data/site';

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    const duration = 2000;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="about" ref={ref} className="relative section-pad" style={{ background: '#07241B' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* images */}
          <motion.div
            className="relative h-[480px] md:h-[560px]"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
          >
            <div
              className="absolute top-0 left-0 w-3/4 h-3/4 rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}
            >
              <img src="/assets/images/Hero3.png" alt="Young Indian farmer harvesting in Bihar" className="w-full h-full object-cover" />
            </div>
            <motion.div
              className="absolute bottom-0 right-0 w-1/2 h-1/2 rounded-2xl overflow-hidden border-4 border-royal-green-deep"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.5)' }}
            >
              <img src="/assets/images/sorting1.png" alt="Indian workers sorting" className="w-full h-full object-cover" />
            </motion.div>
            <motion.div
              className="absolute -bottom-4 left-8 glass-card rounded-2xl px-5 py-4"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              <p className="font-display text-2xl gold-text">100%</p>
              <p className="text-royal-champagne/70 text-xs">Direct Sourcing</p>
            </motion.div>
          </motion.div>

          {/* text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">About Royal Makhana</p>
            <h2 className="font-display text-4xl md:text-5xl text-royal-ivory mb-6 leading-tight">
              Directly Connected <br /> With <span className="gold-text">Farmers</span>
            </h2>
            <p className="text-royal-champagne/90 font-sans font-light leading-relaxed mb-5">
              Royal Makhana is built on a simple promise — there are no middlemen between us and our
              farmers. We source premium makhana directly from farms across the makhana belt, ensuring
              better quality, better pricing, fresh stock, full transparency, and authentic sourcing.
            </p>
            <p className="text-royal-champagne/85 font-sans font-light leading-relaxed mb-8">
              From trusted farmers to rigorous quality control, hygienic processing, and careful
              packaging — every step is overseen to deliver the finest makhana to your doorstep.
            </p>

            {/* stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  className="text-center glass-card rounded-xl p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <p className="font-display text-3xl md:text-4xl gold-text">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="text-royal-champagne/65 text-xs mt-1">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
