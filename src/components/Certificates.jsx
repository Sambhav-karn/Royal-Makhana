import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, FileCheck2, ShieldCheck } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

// Add certificate images to public/assets/images/certificates and update these paths.
const certificates = [
  { name: 'GST Registration', shortName: 'GST', src: '/assets/images/GST.jpg' },
  { name: 'MSME Registration', shortName: 'MSME', src: '/assets/images/MSME.jpg' },
  { name: 'FSSAI License', shortName: 'FSSAI', src: '/assets/images/certificates/fssai-certificate.png' },
//   { name: 'Quality & Compliance', shortName: 'CERTIFIED', src: '/assets/images/certificates/quality-certificate.png' },
];

function CertificateCard({ certificate }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-royal-gold/25 bg-[#123a2a] shadow-xl transition-transform duration-300 hover:-translate-y-1">
      <div className="relative flex aspect-[4/4] items-center justify-center overflow-hidden bg-[#f6f5ed] p-4">
        <img
          src={certificate.src}
          alt={`${certificate.name} certificate`}
          className={`h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 ${imageFailed ? 'hidden' : ''}`}
          onError={() => setImageFailed(true)}
        />
        {imageFailed && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center text-[#1b4933]">
            <FileCheck2 size={42} className="mb-3 text-[#c9a24b]" />
            <span className="font-display text-2xl font-semibold">{certificate.shortName}</span>
            <span className="mt-1 text-xs uppercase tracking-wider text-[#597263]">Application Submitted</span>
          </div>
        )}
      </div>
      <div className="flex items-center gap-3 p-5">
        <ShieldCheck size={20} className="shrink-0 text-royal-gold-light" />
        <h3 className="font-display text-xl text-royal-ivory">{certificate.name}</h3>
      </div>
    </article>
  );
}

export default function Certificates() {
  const { ref, inView } = useInView(0.05);

  return (
    <section ref={ref} className="relative section-pad overflow-hidden" style={{ background: 'linear-gradient(180deg,#07241B 0%,#0A0A0A 100%)' }}>
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mx-auto mb-12 max-w-2xl text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-gold text-royal-green-deep">
            <Award size={25} />
          </div>
          <p className="mb-3 text-xs uppercase tracking-widest2 text-royal-gold">Trust & Compliance</p>
          <h2 className="font-display text-4xl text-royal-ivory md:text-5xl">
            Our <span className="gold-text">Certifications</span>
          </h2>
          <p className="mt-4 font-sans font-light leading-7 text-royal-champagne/75">
            Registered, compliant, and committed to transparent quality across every order.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.name}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <CertificateCard certificate={certificate} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
