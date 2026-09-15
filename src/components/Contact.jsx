import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, MapPin, CheckCircle2, FileText, Handshake } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

export default function Contact() {
  const { ref, inView } = useInView(0.1);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    business: '',
    grade: 'Not Sure / Multiple Grades',
    partnership: 'Wholesale Purchase',
    requirement: '',
    quantity: '',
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
      setForm({ name: '', phone: '', email: '', business: '', grade: 'Not Sure / Multiple Grades', partnership: 'Wholesale Purchase', quantity: '', message: '' });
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
            className="lg:col-span-3 bg-white rounded-3xl p-7 md:p-9 shadow-2xl"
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
              <form onSubmit={onSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Contact Name" placeholder="Your Full Name" value={form.name} onChange={(v) => update('name', v)} required />
                  <Field label="Phone Number" placeholder="e.g. +91 98765 43210" value={form.phone} onChange={(v) => update('phone', v)} type="tel" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Business Email" placeholder="e.g. buyer@company.com" value={form.email} onChange={(v) => update('email', v)} type="email" required />
                  <Field label="Company Name" placeholder="Your Registered Business Name" value={form.business} onChange={(v) => update('business', v)} required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <SelectField label="Preferred Grade" value={form.grade} onChange={(v) => update('grade', v)} options={['Not Sure / Multiple Grades', '4 Suta', '5 Suta', '6 Suta', '7 Suta']} />
                  <SelectField label="Partnership Type" value={form.partnership} onChange={(v) => update('partnership', v)} options={['Wholesale Purchase', 'Export Order', 'Retail Supply', 'Hotel / Hospitality', 'Private Label']} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <SelectField label="Requirement" value={form.requirement} onChange={(v) => update('requirement', v)} options={['For Domestic', 'For Export']} />
                </div>
                <div>
                  <label className="text-[#171b18] text-base font-bold mb-3 block">Estimated Quantity Required (Monthly/One-time) <span aria-hidden="true">*</span></label>
                  <input
                    value={form.quantity}
                    onChange={(e) => update('quantity', e.target.value)}
                    required
                    className="form-field"
                    placeholder="e.g. 500 KG, 2 Tons, etc."
                  />
                </div>
                <div>
                  <label className="text-[#171b18] text-base font-bold mb-3 block">Inquiry Details / Custom Requirements</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    rows={5}
                    className="form-field resize-none"
                    placeholder="Please describe your sourcing requirements, packaging preferences, and any specific target pricing or certifications needed..."
                  />
                </div>
                <button type="submit" className="w-full rounded-2xl bg-[#16351d] px-5 py-4 text-lg font-bold text-white shadow-[5px_5px_0_#07140a] transition-transform hover:-translate-y-0.5 active:translate-y-0">
                  <Handshake size={19} className="inline-block mr-3 align-[-3px]" />
                  Submit Wholesale Inquiry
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
            <ContactCard icon={<MapPin size={20} />} title="Location" value="Gurubazar - Barari, Katihar, Bihar 854104, India, India" href="https://www.google.com/maps/place/25%C2%B030'07.3%22N+87%C2%B022'37.0%22E/@25.5020371,87.3743709,824m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d25.5020371!4d87.3769458?hl=en&entry=ttu&g_ep=EgoyMDI2MDkwOS4wIKXMDSoASAFQAw%3D%3D" />
            <ContactCard icon={<MapPin size={20} />} title="Register Office" value="P No. 60, Peeragarhi Village, New Delhi-110087, India" href="https://maps.app.goo.gl/Ls8xWACBEnEkTJX57" />
            <ContactCard icon={<FileText size={20} />} title="GSTIN" value="07DNTPR2323N1ZA" href="#" />
            <ContactCard icon={<FileText size={20} />} title="FSSAI" value="13326006000529" href="#" /> 
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, placeholder, value, onChange, type = 'text', required }) {
  return (
    <div>
      <label className="text-[#171b18] text-base font-bold mb-3 block">{label} {required && <span aria-hidden="true">*</span>}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="form-field"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-[#171b18] text-base font-bold mb-3 block">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="form-field appearance-auto">
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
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
