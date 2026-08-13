import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { galleryImages } from '@/data/site';
import { useInView } from '@/hooks/useInView';

export default function Gallery() {
  const { ref, inView } = useInView(0.05);
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" ref={ref} className="relative section-pad" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            A <span className="gold-text">Visual</span> Journey
          </h2>
        </motion.div>

        {/* masonry */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              className="relative break-inside-avoid rounded-xl overflow-hidden cursor-pointer group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              onClick={() => setActive(i)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4" style={{ background: 'linear-gradient(180deg,transparent 50%,rgba(7,36,27,0.95) 100%)' }}>
                <span className="text-royal-gold-light text-xs uppercase tracking-wider">{img.tag}</span>
                <p className="text-royal-ivory text-sm font-medium">{img.alt}</p>
              </div>
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full glass-card flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn size={15} className="text-royal-ivory" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(10px)' }}
          >
            <button onClick={() => setActive(null)} className="absolute top-5 right-5 w-11 h-11 rounded-full glass-card flex items-center justify-center text-royal-ivory hover:text-royal-gold">
              <X size={22} />
            </button>
            <motion.img
              src={galleryImages[active].src}
              alt={galleryImages[active].alt}
              className="max-w-full max-h-[85vh] rounded-xl object-contain"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
