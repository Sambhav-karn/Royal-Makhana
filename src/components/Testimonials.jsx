import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials } from '@/data/site';
import { useInView } from '@/hooks/useInView';

export default function Testimonials() {
  const { ref, inView } = useInView(0.1);
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  function prev() {
    setCurrent((c) => (c - 1 + total) % total);
  }
  function next() {
    setCurrent((c) => (c + 1) % total);
  }

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: 'linear-gradient(180deg,#07241B 0%,#0A0A0A 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px]" style={{ background: 'radial-gradient(ellipse at center top,rgba(201,162,75,0.06),transparent 70%)' }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            Trusted by <span className="gold-text">Industry Leaders</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative overflow-hidden">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${current * 100}%)` }}>
              {testimonials.map((t) => (
                <div key={t.name} className="min-w-full px-4">
                  <div className="max-w-3xl mx-auto glass-card rounded-3xl p-8 md:p-12 text-center" style={{ border: '1px solid rgba(201,162,75,0.2)' }}>
                    <div className="flex justify-center gap-1 mb-6">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} size={18} className="fill-royal-gold text-royal-gold" />
                      ))}
                    </div>
                    <blockquote className="font-display text-xl md:text-2xl text-royal-ivory font-light leading-relaxed mb-8">
                      "{t.review}"
                    </blockquote>
                    <div className="flex items-center justify-center gap-4">
                      <img src={t.photo} alt={t.name} className="w-14 h-14 rounded-full object-cover" style={{ border: '2px solid rgba(201,162,75,0.5)' }} />
                      <div className="text-left">
                        <p className="font-medium text-royal-ivory">{t.name}</p>
                        <p className="text-royal-gold text-sm">{t.company}</p>
                        <p className="text-royal-champagne/55 text-xs">{t.city}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-5 mt-8">
            <button onClick={prev} className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-royal-ivory hover:text-royal-gold hover:border-royal-gold/50 transition-all">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? 28 : 8,
                    height: 8,
                    background: i === current ? 'linear-gradient(90deg,#E6C97A,#C9A24B)' : 'rgba(201,162,75,0.3)',
                  }}
                />
              ))}
            </div>
            <button onClick={next} className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-royal-ivory hover:text-royal-gold hover:border-royal-gold/50 transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
