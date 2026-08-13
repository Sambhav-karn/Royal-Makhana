import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { whyChoose } from '@/data/site';
import { Users, Zap, ShieldCheck, Award, BadgeIndianRupee, Package, Rocket, Ship, ClipboardCheck } from 'lucide-react';

const iconMap = {
  Users, Zap, ShieldCheck, Award, BadgeIndianRupee, Package, Rocket, Ship, ClipboardCheck,
};

export default function WhyChoose() {
  const { ref, inView } = useInView(0.1);

  return (
    <section id="why" ref={ref} className="relative section-pad" style={{ background: '#0A0A0A' }}>
      {/* BG accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full" style={{ background: 'radial-gradient(circle,rgba(11,61,46,0.25) 0%,transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">Why Choose Us</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            The <span className="gold-text">Difference</span> Is Clear
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoose.map((w, i) => {
            const Icon = iconMap[w.icon];
            return (
              <motion.div
                key={w.title}
                className="group glass-card rounded-2xl p-6 flex gap-4 hover:border-royal-gold/50 transition-all duration-400 hover:-translate-y-1.5"
                style={{ willChange: 'transform' }}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.07 }}
              >
                <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3" style={{ background: 'linear-gradient(135deg,#1B6B4F,#0B3D2E)', border: '1px solid rgba(201,162,75,0.25)' }}>
                  {Icon && <Icon size={20} className="text-royal-gold-light" />}
                </div>
                <div>
                  <h3 className="font-display text-xl text-royal-ivory mb-1.5">{w.title}</h3>
                  <p className="text-royal-champagne/65 text-sm font-sans">{w.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
