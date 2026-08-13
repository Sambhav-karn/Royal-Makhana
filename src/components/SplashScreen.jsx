import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* Lightweight CSS-only particles — no JS per-frame updates */
const PARTICLES = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  left: 8 + i * 11.5,
  size: 5 + (i % 4) * 3,
  dur: 6 + (i % 3) * 2,
  delay: i * 0.4,
}));

export default function SplashScreen({ onComplete }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setShow(false);
      setTimeout(onComplete, 700);
    }, 4000);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse at center, #0B3D2E 0%, #07241B 40%, #030F0A 100%)',
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* grain */}
          <div className="absolute inset-0 grain opacity-50 pointer-events-none" />

          {/* ambient glow — static, no animation */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: 600,
              height: 600,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(201,162,75,0.1) 0%, transparent 70%)',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%,-50%)',
            }}
          />

          {/* rotating rays — single element, GPU-composited */}
          <div
            className="absolute inset-0 pointer-events-none animate-rayspin"
            style={{
              background:
                'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(201,162,75,0.035) 20deg, transparent 40deg, rgba(201,162,75,0.035) 60deg, transparent 80deg, rgba(201,162,75,0.035) 100deg, transparent 120deg, rgba(201,162,75,0.035) 140deg, transparent 160deg, rgba(201,162,75,0.035) 180deg, transparent 200deg, rgba(201,162,75,0.035) 220deg, transparent 240deg, rgba(201,162,75,0.035) 260deg, transparent 280deg, rgba(201,162,75,0.035) 300deg, transparent 320deg, rgba(201,162,75,0.035) 340deg, transparent 360deg)',
              willChange: 'transform',
            }}
          />

          {/* CSS-only floating particles */}
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: `${p.left}%`,
                bottom: -20,
                width: p.size,
                height: p.size,
                background: 'radial-gradient(circle, #E6C97A 0%, #9A7A2E 100%)',
                boxShadow: `0 0 ${p.size * 2}px rgba(201,162,75,0.5)`,
                animation: `splashRise ${p.dur}s ${p.delay}s ease-out infinite`,
                willChange: 'transform, opacity',
              }}
            />
          ))}

          {/* logo + text */}
          <div className="relative z-10 flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.5, opacity: 0, filter: 'blur(16px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src="/assets/images/Royal_Makhana_Logo.png"
                alt="Royal Makhana"
                className="w-28 h-28 md:w-36 md:h-36 object-contain"
                style={{ filter: 'drop-shadow(0 0 28px rgba(201,162,75,0.7))' }}
              />
            </motion.div>

            <motion.div
              className="flex flex-col items-center gap-1 text-center"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="font-display text-5xl md:text-7xl text-royal-ivory"
                style={{ letterSpacing: '0.25em' }}
              >
                Royal
              </h1>
              <h1
                className="font-display text-5xl md:text-7xl gold-text"
                style={{ letterSpacing: '0.25em' }}
              >
                Makhana
              </h1>
            </motion.div>

            <motion.p
              className="text-royal-champagne/80 text-xs md:text-sm tracking-widest2 font-sans uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.5 }}
            >
              Farm Fresh &nbsp;•&nbsp; Direct from Farmers &nbsp;•&nbsp; Premium Quality
            </motion.p>

            {/* loading bar */}
            <motion.div
              className="mt-6 relative overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              style={{
                width: 180,
                height: 2,
                background: 'rgba(201,162,75,0.18)',
                borderRadius: 2,
              }}
            >
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{
                  background: 'linear-gradient(90deg, #9A7A2E, #E6C97A, #9A7A2E)',
                  borderRadius: 2,
                }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.8, delay: 2 }}
              />
            </motion.div>
          </div>

          {/* keyframe for particles injected once as a style tag */}
          <style>{`
            @keyframes splashRise {
              0%   { opacity: 0; transform: translateY(0); }
              10%  { opacity: 1; }
              85%  { opacity: 0.6; }
              100% { opacity: 0; transform: translateY(-100vh); }
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
