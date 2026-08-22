import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, X, Package, Droplet, Calendar, Box, Layers, Award, Ruler, CheckCircle2 } from 'lucide-react';
import { products } from '@/data/products';
import { useInView } from '@/hooks/useInView';

function TiltCard({ product, onOpen, index, inView }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -10;
    setTilt({ rx: y, ry: x });
  }
  function onLeave() { setTilt({ rx: 0, ry: 0 }); }

  const showHandpickedBadge = product.category === 'Handpicked' && ['5 Suta', '6 Suta', '6+ Suta'].includes(product.grade);
  const diameter = product.size || ({
    '3 Suta': '10mm - 12mm',
    '4 Suta': '13mm - 15mm',
    '5 Suta': '16mm - 19mm',
    '6 Suta': '20mm - 23mm',
    '6+ Suta': '24mm - 28mm',
  }[product.grade] || 'Size varies');

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onOpen}
      className="relative overflow-hidden rounded-[2rem] border border-[#9b9d96] bg-[#fbfcf8] cursor-pointer group shadow-[10px_10px_0_#111614]"
      style={{
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.18s ease-out',
        willChange: 'transform',
      }}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.05 }}
    >
      <div className="grid min-h-[310px] lg:grid-cols-[20%_1fr_36%]">
      <div className="relative min-h-[220px] overflow-hidden border-b border-[#d5d8d1] bg-[#f4f7f1] lg:border-b-0 lg:border-r">
        <img
          src={product.image}
          alt={product.grade}
          loading="lazy"
          className="h-full w-full object-contain p-7 transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-center p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-display text-3xl font-bold text-[#101613] md:text-4xl">{product.grade}</h3>
          {showHandpickedBadge && <span className="rounded-full border border-[#9b8b6b] bg-[#eee5d2] px-3 py-1 text-xs font-bold text-[#273025]">Handpicked</span>}
        </div>
        <p className="mt-3 inline-block w-fit rounded-md bg-[#f0f1ee] px-3 py-1 text-base font-bold text-[#565b57]">Diameter: ~{diameter}</p>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[#626964]">
          {product.grade} makhana is selected for its {product.texture.toLowerCase()} texture and {product.color.toLowerCase()} appearance. Ideal for {product.bestUse.toLowerCase()} with {product.purity} purity and {product.moisture} moisture.
        </p>
      </div>
      <div className="border-t border-[#d5d8d1] p-6 md:p-8 lg:border-l lg:border-t-0">
        <h4 className="text-lg font-extrabold uppercase text-[#d88428]">Ideal B2B Applications</h4>
        <ul className="mt-4 space-y-3">
          {product.applications.map((application) => (
            <li key={application} className="flex items-start gap-2 text-base leading-6 text-[#242925]">
              <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#7cae3d]" fill="currentColor" stroke="#fbfcf8" />
              <span>{application}</span>
            </li>
          ))}
        </ul>
        <button className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#23633f] transition-colors hover:text-[#d88428]">
          View Full Specifications <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </button>
      </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const { ref, inView } = useInView(0.05);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visibleProducts = products.filter((product) => (
    product.category === 'Normal' || ['5 Suta', '6 Suta', '6+ Suta'].includes(product.grade)
  ));
  const filtered = filter === 'All' ? visibleProducts : visibleProducts.filter((p) => p.category === filter);

  return (
    <section id="products" ref={ref} className="relative section-pad" style={{ background: 'linear-gradient(180deg,#F7F4EC 0%,#EEF3ED 100%)' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-[#B87525] text-xs tracking-widest2 uppercase mb-3">Our Products</p>
          <h2 className="font-display text-4xl md:text-5xl text-[#17251C]">
            Premium <span className="gold-text">Makhana</span> Collection
          </h2>
          <p className="text-[#526057] mt-4 max-w-2xl mx-auto font-sans font-light">
            From 3 Suta to 6+ Suta — handpicked and normal grades for every need, retail to export.
          </p>
        </motion.div>

        <div className="flex justify-center gap-3 mb-10">
          {['All', 'Handpicked', 'Normal'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300"
              style={
                filter === f
                  ? { background: 'linear-gradient(120deg,#E6C97A,#C9A24B)', color: '#0B3D2E' }
                  : { background: '#FFFFFF', color: '#23452F', border: '1px solid rgba(35,69,47,0.2)' }
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-8">
          {filtered.map((p, i) => (
            <TiltCard key={p.id} product={p} index={i} inView={inView} onOpen={() => setSelected(p)} />
          ))}
        </div>

        <motion.div
          className="mt-16 overflow-hidden rounded-3xl border border-royal-gold/25 bg-[#102f24] shadow-2xl"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="grid lg:grid-cols-[0.85fr_1.5fr]">
            <div className="relative flex flex-col justify-center overflow-hidden p-7 md:p-10" style={{ background: 'linear-gradient(135deg,#C9A24B,#E6C97A)' }}>
              <div className="absolute -right-10 -bottom-12 text-[#0B3D2E]/10">
                <Ruler size={190} strokeWidth={1} />
              </div>
              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B3D2E] text-[#E6C97A]">
                  <Ruler size={24} />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0B3D2E]">Understanding Makhana Grades</p>
                <h3 className="mt-3 font-display text-3xl text-[#0B3D2E] md:text-4xl">What is <em>Suta</em>?</h3>
                <div className="mt-7 inline-flex items-baseline gap-2 rounded-2xl bg-[#0B3D2E] px-5 py-4 text-white shadow-lg">
                  <span className="font-semibold text-3xl text-[#E6C97A]">1 Suta</span>
                  <span className="text-lg text-white/70">=</span>
                  <span className="text-xl font-bold">3.17 mm</span>
                </div>
              </div>
            </div>
            <div className="p-7 md:p-10">
              <p className="text-sm leading-7 text-royal-ivory/85 md:text-base">
                <strong className="text-royal-gold-light">Suta</strong> is a traditional grading system used in the makhana industry to classify popped makhana according to its size. Higher Suta generally means a larger-sized makhana.
              </p>
              <div className="my-6 h-px bg-royal-gold/20" />
              <h4 className="font-display text-2xl text-royal-ivory">Actual Meaning of Suta</h4>
              <p className="mt-2 text-sm leading-7 text-royal-ivory/80">
                The word “Suta” refers to a traditional size measurement used in the makhana trade, particularly in the Mithila region, Bihar. It is not an internationally standardized unit, so commercial grading may vary slightly depending on the sieve and grading standards used.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[['3 Suta', '≈ 9.5 mm'], ['4 Suta', '≈ 12.7 mm'], ['5 Suta', '≈ 15.9 mm'], ['6 Suta', '≈ 19.0 mm']].map(([grade, size]) => (
                  <div key={grade} className="rounded-xl border border-royal-gold/20 bg-white/5 px-3 py-3 text-center">
                    <p className="text-sm font-semibold text-royal-gold-light">{grade}</p>
                    <p className="mt-1 text-xs text-royal-ivory/75">{size}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="mt-8 overflow-hidden rounded-3xl border border-royal-gold/25 bg-[#102f24] shadow-2xl"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          <div className="border-b border-royal-gold/20 bg-gradient-to-r from-[#174b35] to-[#102f24] px-7 py-6 md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-royal-gold-light">Quality Parameter</p>
            <h3 className="mt-2 font-display text-3xl text-royal-ivory md:text-4xl">What is Moisture Percentage in Makhana?</h3>
          </div>
          <div className="grid gap-8 p-7 md:p-10 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="text-sm leading-7 text-white md:text-base">
                <strong className="text-royal-gold-light">Moisture percentage</strong> means the amount of water present inside makhana, expressed as a percentage of its total weight. Excessive moisture can reduce shelf life and cause softness, loss of crunch, fungal or microbial growth, and spoilage.
              </p>
              <div className="mt-6 rounded-2xl border border-royal-gold/30 bg-[#071f16] p-5 shadow-inner">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-royal-gold-light">Moisture Formula</p>
                <p className="font-display text-xl leading-relaxed text-white md:text-2xl">
                  Moisture % = <span className="text-royal-gold-light">(Weight of water lost during drying</span><br className="hidden md:block" />
                  <span className="text-royal-gold-light">÷ Original sample weight) × 100</span>
                </p>
              </div>
              <p className="mt-4 text-sm leading-6 text-white/90">
                For example, if 100 g becomes 95 g after proper drying, the 5 g weight loss represents <strong className="text-royal-gold-light">5% moisture</strong>.
              </p>
            </div>
            <div>
              <h4 className="font-display text-2xl text-white">How to Achieve Low Moisture?</h4>
              <p className="mt-3 text-sm leading-7 text-white md:text-base">
                Properly dry the makhana after processing, then cool it in a clean, low-humidity environment before packing. Controlled hot-air drying or dehydration removes excess moisture without unnecessarily heating or damaging the product.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {['Controlled drying', 'Clean cooling', 'Moisture-barrier packing'].map((step, index) => (
                  <div key={step} className="rounded-xl border border-royal-gold/20 bg-white/5 px-4 py-4">
                    <span className="font-display text-2xl text-royal-gold-light">0{index + 1}</span>
                    <p className="mt-2 text-sm font-medium text-royal-ivory">{step}</p>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-6 text-white/90">
                The target moisture should be established according to product specifications and validated by testing. Over-drying can also affect texture and yield. Commercial quality control commonly uses a moisture meter or oven-drying method.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {selected && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelected(null)}
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
        >
          <motion.div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.92, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ background: 'linear-gradient(180deg,#0B3D2E,#07241B)', border: '1px solid rgba(201,162,75,0.3)' }}
          >
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass-card flex items-center justify-center text-royal-ivory hover:text-royal-gold transition-colors">
              <X size={20} />
            </button>
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-full min-h-[280px]">
                <img src={selected.image} alt={selected.grade} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg,transparent 60%,rgba(7,36,27,0.9) 100%)' }} />
              </div>
              <div className="p-7 md:p-9">
                <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ background: selected.category === 'Handpicked' ? 'linear-gradient(120deg,#E6C97A,#C9A24B)' : 'rgba(27,107,79,0.9)', color: selected.category === 'Handpicked' ? '#0B3D2E' : '#F8F4EA' }}>
                  {selected.category}
                </span>
                <h3 className="font-display text-4xl text-royal-ivory mt-3">{selected.grade}</h3>
                <p className="text-royal-champagne/70 text-sm mt-1">{selected.size || ({ '3 Suta': '10mm - 12mm', '4 Suta': '13mm - 15mm', '5 Suta': '16mm - 19mm', '6 Suta': '20mm - 23mm', '6+ Suta': '24mm - 28mm' }[selected.grade] || 'Size varies')} • {selected.color}</p>

                <div className="grid grid-cols-2 gap-3 mt-6 text-sm">
                  <Spec icon={<Award size={14} />} label="Purity" value={selected.purity} />
                  <Spec icon={<Droplet size={14} />} label="Moisture" value={selected.moisture} />
                  <Spec icon={<Calendar size={14} />} label="Shelf Life" value={selected.shelfLife} />
                  <Spec icon={<Box size={14} />} label="Packaging" value={selected.packaging} />
                  <Spec icon={<Layers size={14} />} label="Whiteness" value={selected.whiteness} />
                  <Spec icon={<Package size={14} />} label="Crunchiness" value={selected.crunchiness} />
                </div>

                <div className="mt-5">
                  <p className="text-royal-champagne/50 text-xs uppercase tracking-wider mb-2">Available Weights</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.weights.map((w) => (
                      <span key={w} className="text-xs glass-card px-3 py-1.5 rounded-full text-royal-ivory">{w}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-royal-champagne/50 text-xs uppercase tracking-wider mb-2">Applications</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.applications.map((a) => (
                      <span key={a} className="text-xs px-3 py-1.5 rounded-full" style={{ background: 'rgba(201,162,75,0.12)', color: '#E6C97A' }}>{a}</span>
                    ))}
                  </div>
                </div>

                <button className="btn-gold w-full mt-7">
                  Bulk Inquiry <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

function Spec({ icon, label, value }) {
  return (
    <div className="glass-card rounded-xl p-3">
      <div className="flex items-center gap-2 text-royal-gold mb-1">
        {icon}
        <span className="text-xs text-royal-champagne/50 uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-royal-ivory font-medium">{value}</p>
    </div>
  );
}
