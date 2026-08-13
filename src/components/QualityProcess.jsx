import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { qualitySteps } from '@/data/site';

export default function QualityProcess() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="quality" ref={ref} className="relative section-pad overflow-hidden" style={{ background: '#07241B' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">Quality Process</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            Seven Steps to <span className="gold-text">Perfection</span>
          </h2>
        </motion.div>

        {/* horizontal timeline */}
        <div className="relative">
          <div className="absolute left-0 right-0 top-12 h-px hidden lg:block" style={{ background: 'linear-gradient(90deg,transparent,#C9A24B 10%,#C9A24B 90%,transparent)' }} />

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 lg:gap-2">
            {qualitySteps.map((s, i) => (
              <motion.div
                key={s.step}
                className="relative flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="relative w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110" style={{ background: 'linear-gradient(135deg,#0B3D2E,#07241B)', border: '2px solid rgba(201,162,75,0.4)' }}>
                  <span className="font-display text-3xl gold-text">{i + 1}</span>
                  <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: '0 0 30px rgba(201,162,75,0.4)' }} />
                </div>
                <h3 className="font-display text-lg text-royal-ivory mb-1">{s.step}</h3>
                <p className="text-royal-champagne/60 text-xs font-sans px-2">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
