import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, MapPin, Send, CheckCircle2, FileText } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

export default function Contact() {
  const { ref, inView } = useInView(0.1);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    business: '',
    requirement: '',
    message: '',
  });

  function update(k, v) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', phone: '', email: '', business: '', requirement: '', message: '' });
    }, 3500);
  }

  return (
    <section id="contact" ref={ref} className="relative section-pad overflow-hidden" style={{ background: 'linear-gradient(180deg,#0A0A0A 0%,#07241B 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle,rgba(201,162,75,0.06),transparent 70%)' }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-royal-gold text-xs tracking-widest2 uppercase mb-3">Contact</p>
          <h2 className="font-display text-4xl md:text-5xl text-royal-ivory">
            Let's <span className="gold-text">Connect</span>
          </h2>
          <p className="text-royal-champagne/65 mt-4 max-w-xl mx-auto font-sans font-light">
            Tell us your requirement and we'll get back within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* form */}
          <motion.div
            className="lg:col-span-3 glass-card rounded-3xl p-7 md:p-9"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 12 }}>
                  <CheckCircle2 size={64} className="text-royal-gold mb-4" />
                </motion.div>
                <h3 className="font-display text-2xl text-royal-ivory mb-2">Thank You!</h3>
                <p className="text-royal-champagne/70">We've received your inquiry and will reach out shortly.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name" value={form.name} onChange={(v) => update('name', v)} required />
                  <Field label="Phone" value={form.phone} onChange={(v) => update('phone', v)} required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email" value={form.email} onChange={(v) => update('email', v)} type="email" />
                  <Field label="Business Name" value={form.business} onChange={(v) => update('business', v)} />
                </div>
                <div>
                  <label className="text-royal-champagne/60 text-xs uppercase tracking-wider mb-2 block">Requirement</label>
                  <select
                    value={form.requirement}
                    onChange={(e) => update('requirement', e.target.value)}
                    required
                    className="w-full bg-transparent border rounded-xl px-4 py-3 text-royal-ivory focus:outline-none focus:border-royal-gold transition-colors"
                    style={{ borderColor: 'rgba(201,162,75,0.25)' }}
                  >
                    <option value="" className="bg-royal-green-deep">Select requirement</option>
                    <option className="bg-royal-green-deep">Bulk Wholesale</option>
                    <option className="bg-royal-green-deep">Export Order</option>
                    <option className="bg-royal-green-deep">Retail Supply</option>
                    <option className="bg-royal-green-deep">Hotel / Hospitality</option>
                    <option className="bg-royal-green-deep">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-royal-champagne/60 text-xs uppercase tracking-wider mb-2 block">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={4}
                    required
                    className="w-full bg-transparent border rounded-xl px-4 py-3 text-royal-ivory placeholder-royal-champagne/30 focus:outline-none focus:border-royal-gold transition-colors resize-none"
                    style={{ borderColor: 'rgba(201,162,75,0.25)' }}
                    placeholder="Tell us about your requirement..."
                  />
                </div>
                <button type="submit" className="btn-gold w-full">
                  Send Inquiry <Send size={16} />
                </button>
              </form>
            )}
          </motion.div>

          {/* contact info */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-4"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ContactCard icon={<MessageCircle size={20} />} title="WhatsApp" value="+91 95223 00022" href="https://wa.me/919522300022" accent />
            <ContactCard icon={<Phone size={20} />} title="Call Now" value="+91 95223 00022" href="tel:+919522300022" />
            <ContactCard icon={<Mail size={20} />} title="Email" value="rsg@royal-makhana.com" href="mailto:rsg@royal-makhana.com" />
            <ContactCard icon={<MapPin size={20} />} title="Location" value="GX75+R3P, Bhimnagar - Bathnaha Rd, Bhimnagar, Bihar 854338, India" href="https://www.google.com/maps/place/Bhimnagar+-+Bathnaha+Rd,+Bihar+854338/@26.5146,86.9576,817m/data=!3m1!1e3!4m6!3m5!1s0x39ef03bb33ece2af:0x1b77c3a1c73c7500!8m2!3d26.5146316!4d86.9562941!16s%2Fg%2F1ptzm0yhy?hl=en&entry=ttu&g_ep=EgoyMDI2MDgxNy4wIKXMDSoASAFQAw%3D%3D" />
            <ContactCard icon={<FileText size={20} />} title="GSTIN" value="07DNTPR2323N1ZA" href="#" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = 'text', required }) {
  return (
    <div>
      <label className="text-royal-champagne/60 text-xs uppercase tracking-wider mb-2 block">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-transparent border rounded-xl px-4 py-3 text-royal-ivory placeholder-royal-champagne/30 focus:outline-none focus:border-royal-gold transition-colors"
        style={{ borderColor: 'rgba(201,162,75,0.25)' }}
      />
    </div>
  );
}

function ContactCard({ icon, title, value, href, accent }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noreferrer"
      className="glass-card rounded-2xl p-5 flex items-center gap-4 group hover:border-royal-gold/50 transition-all duration-500 hover:translate-x-1"
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:scale-110" style={{ background: accent ? 'linear-gradient(135deg,#E6C97A,#C9A24B)' : 'linear-gradient(135deg,#1B6B4F,#0B3D2E)', border: '1px solid rgba(201,162,75,0.25)' }}>
        <span className={accent ? 'text-royal-green-deep' : 'text-royal-gold-light'}>{icon}</span>
      </div>
      <div>
        <p className="text-royal-champagne/50 text-xs uppercase tracking-wider">{title}</p>
        <p className="text-royal-ivory font-medium">{value}</p>
      </div>
    </a>
  );
}
