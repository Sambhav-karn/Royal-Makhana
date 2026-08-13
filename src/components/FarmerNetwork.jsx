import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { farmerTimeline } from '@/data/site';
import { ArrowDown } from 'lucide-react';

export default function FarmerNetwork() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="farmer-network" ref={ref} className="relative section-pad overflow-hidden" style={{ background: 'linear-gradient(180deg,#0A0A0A 0%,#07241B 50%,#0A0A0A 100%)' }}>
      {/* BG image */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url(https://images.pexels.com/photos/19224053/pexels-photo-19224053.jpeg?auto=compress&cs=tinysrgb&h=650&w=940)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center,transparent 0%,#0A0A0A 90%)' }} />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">Farmer Network</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            From <span className="gold-text">Farm</span> to You
          </h2>
          <p className="text-royal-champagne/65 mt-4 max-w-2xl mx-auto font-sans font-light">
            Every seed travels a transparent journey — hand-harvested, hand-picked, and delivered fresh.
          </p>
        </motion.div>

        {/* timeline */}
        <div className="relative">
          {/* center line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px hidden md:block" style={{ background: 'linear-gradient(180deg,transparent,#C9A24B 10%,#C9A24B 90%,transparent)' }} />

          <div className="flex flex-col gap-6 md:gap-2">
            {farmerTimeline.map((t, i) => {
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={t.step}
                  className={`relative flex items-center gap-6 md:gap-0 ${left ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  initial={{ opacity: 0, x: left ? -40 : 40 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                >
                  {/* node */}
                  <div className="absolute left-1/2 -translate-x-1/2 hidden md:block z-10">
                    <div className="w-4 h-4 rounded-full" style={{ background: 'linear-gradient(135deg,#E6C97A,#9A7A2E)', boxShadow: '0 0 20px rgba(201,162,75,0.6)' }} />
                  </div>

                  {/* card */}
                  <div className="md:w-1/2 md:px-10">
                    <div className="glass-card rounded-2xl p-5 group hover:border-royal-gold/50 transition-all duration-500">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: 'linear-gradient(135deg,#C9A24B,#9A7A2E)', color: '#0B3D2E' }}>
                          {i + 1}
                        </span>
                        <h3 className="font-display text-xl text-royal-ivory">{t.step}</h3>
                      </div>
                      <p className="text-royal-champagne/65 text-sm font-sans pl-11">{t.desc}</p>
                    </div>
                  </div>

                  {/* spacer */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* mobile arrow */}
                  {i < farmerTimeline.length - 1 && (
                    <div className="md:hidden flex justify-center">
                      <ArrowDown size={18} className="text-royal-gold/50" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
