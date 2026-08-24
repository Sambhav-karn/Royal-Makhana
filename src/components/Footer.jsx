import { Instagram, Facebook, Twitter, Youtube, Linkedin } from 'lucide-react';

function navigateTo(href) {
  window.history.pushState({}, '', href);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative" style={{ background: '#030F0A', borderTop: '1px solid rgba(201,162,75,0.15)' }}>
      {/* top bar with gradient */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg,transparent,#C9A24B,transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/images/Royal_Makhana_Logo.png" alt="Royal Makhana" className="w-10 h-10 object-contain" style={{ filter: 'drop-shadow(0 0 10px rgba(201,162,75,0.5))' }} />
              <div className="flex flex-col leading-none">
                <span className="font-display text-base text-royal-ivory tracking-widest">Royal</span>
                <span className="font-display text-base gold-text tracking-widest">Makhana</span>
              </div>
            </div>
            <p className="text-royal-champagne/60 text-sm font-sans leading-relaxed mb-4">
              Farm Fresh • Direct from Farmers • Premium Quality
            </p>
            <div className="flex gap-3">
              {[
                { icon: <Instagram size={16} />, href: 'https://www.instagram.com/royalmakhana_/' },
                { icon: <Facebook size={16} />, href: 'https://www.facebook.com/profile.php?id=61593587764777' },
                // { icon: <Twitter size={16} />, href: '#' },
                { icon: <Youtube size={16} />, href: '#' },
                { icon: <Linkedin size={16} />, href: '#' },
              ].map(({ icon, href }, i) => (
                <a key={i} href={href} target="_blank" className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-royal-champagne/60 hover:text-royal-gold hover:border-royal-gold/50 transition-all duration-300">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* quick links */}
          <div>
            <h4 className="font-display text-lg text-royal-ivory mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Our Products', href: '/products' },
                { label: 'Quality & Farmer Network', href: '/quality-farmer-network' },
                { label: 'Gallery, Testimonials & FAQ', href: '/gallery-testimonials-faq' },
                { label: 'Contact', href: '/contact' },
              ].map((l) => (
                <li key={l.label}>
                  <button onClick={() => navigateTo(l.href)} className="text-royal-champagne/60 text-sm hover:text-royal-gold transition-colors duration-300 text-left">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* products */}
          <div>
            <h4 className="font-display text-lg text-royal-ivory mb-4">Products</h4>
            <ul className="space-y-2">
              {['Handpicked 3 Suta', 'Handpicked 4 Suta', 'Handpicked 5 Suta', 'Handpicked 6 Suta', 'Normal 4 Suta', 'Normal 5 Suta', 'Bulk Export Grades'].map((p) => (
                <li key={p}>
                  <button onClick={() => navigateTo('/products')} className="text-royal-champagne/60 text-sm hover:text-royal-gold transition-colors duration-300 text-left">
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h4 className="font-display text-lg text-royal-ivory mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-royal-champagne/60">
              <p>📍 GX75+R3P, Bhimnagar - Bathnaha Rd, Bhimnagar, Bihar 854338, India</p>
              <p>📍 P No. 60, Peeragarhi Village, New Delhi-110087, India</p>
              <p>📞 <a href="tel:+919522300022" className="hover:text-royal-gold transition-colors">+91 95223 00022</a></p>
              <p>📧 <a href="mailto:rsg@royal-makhana.com" className="hover:text-royal-gold transition-colors">rsg@royal-makhana.com</a></p>
              <p className="mt-4 text-royal-champagne/45 text-xs">
                Pan India delivery available. Export inquiries welcome.
              </p>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(201,162,75,0.1)' }}>
          <p className="text-royal-champagne/40 text-xs">
            © {year} Royal Makhana. All rights reserved.
          </p>
          <div className="flex gap-5">
            <button className="text-royal-champagne/40 text-xs hover:text-royal-gold transition-colors">Privacy Policy</button>
            <button className="text-royal-champagne/40 text-xs hover:text-royal-gold transition-colors">Terms & Conditions</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
