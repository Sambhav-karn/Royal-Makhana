import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '@/data/site';
import { useInView } from '@/hooks/useInView';

export default function FAQ() {
  const { ref, inView } = useInView(0.1);
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" ref={ref} className="relative section-pad" style={{ background: '#0A0A0A' }}>
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">FAQ</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            Questions <span className="gold-text">Answered</span>
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              className="glass-card rounded-2xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-display text-lg md:text-xl text-royal-ivory">{f.q}</span>
                <span className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300" style={{ background: open === i ? 'linear-gradient(135deg,#E6C97A,#C9A24B)' : 'rgba(255,255,255,0.05)' }}>
                  {open === i ? <Minus size={16} className="text-royal-green-deep" /> : <Plus size={16} className="text-royal-gold" />}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-5 pb-5 text-royal-champagne/70 font-sans font-light leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
