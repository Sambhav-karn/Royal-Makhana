import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { Sprout, Ban, Leaf, Hand, Layers, Truck, MapPin, Globe } from 'lucide-react';
import { usps } from '@/data/site';

const iconMap = {
  Sprout, Ban, Leaf, Hand, Layers, Truck, MapPin, Globe,
};

export default function USPSection() {
  const { ref, inView } = useInView(0.1);

  return (
    <section ref={ref} className="relative section-pad" style={{ background: 'linear-gradient(180deg,#0A0A0A 0%,#07241B 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">Why Royal Makhana</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            The <span className="gold-text">Royal</span> Standard
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {usps.map((u, i) => {
            const Icon = iconMap[u.icon];
            return (
              <motion.div
                key={u.title}
                className="glass-card rounded-2xl p-6 text-center hover:border-royal-gold/50 transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] group"
                style={{ willChange: 'transform' }}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: 'linear-gradient(135deg,rgba(201,162,75,0.2),rgba(11,61,46,0.4))', border: '1px solid rgba(201,162,75,0.3)' }}>
                  {Icon && <Icon size={22} className="text-royal-gold-light" />}
                </div>
                <h3 className="font-display text-lg text-royal-ivory mb-1.5">{u.title}</h3>
                <p className="text-royal-champagne/65 text-xs font-sans">{u.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
