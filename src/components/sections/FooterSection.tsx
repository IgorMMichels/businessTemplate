import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Globe, MapPin, ArrowRight } from '../shared/Icons';
import type { BusinessConfig } from '../../types';

const quickLinks = [
  { label: 'Cardápio', href: '#menu' },
  { label: 'Nossa História', href: '#about' },
  { label: 'Galeria', href: '#gallery' },
  { label: 'Avaliações', href: '#testimonials' },
  { label: 'Localização', href: '#location' },
  { label: 'Reservas', href: '#reservation' },
];

export function FooterSection({ cfg }: { cfg: BusinessConfig }) {
  const [email, setEmail] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setEmail('');
  };

  return (
    <footer style={{ background: '#0f0f0f', color: '#e0e0e0' }}>
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)', color: '#fff' }}>{cfg.name}</h3>
            <p className="text-sm leading-relaxed opacity-70">{cfg.shortDesc}</p>
            <div className="flex gap-3 mt-6">
              {[
                { icon: Instagram, href: cfg.socialLinks.instagram },
                { icon: Facebook, href: cfg.socialLinks.facebook },
                { icon: Globe, href: cfg.socialLinks.tripadvisor },
                { icon: MapPin, href: cfg.socialLinks.google },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-white/15"
                  style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#fff' }}>Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-sm no-underline transition-opacity hover:opacity-70 opacity-80">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#fff' }}>Horários</h4>
            <ul className="space-y-3">
              {cfg.hours.map((h, i) => (
                <li key={i} className="text-sm">
                  <span className="opacity-60">{h.day}</span><br />
                  <span className="opacity-80">{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-4" style={{ color: '#fff' }}>Fique por Dentro</h4>
            <p className="text-sm opacity-60 mb-4">Receba ofertas especiais e novidades do cardápio.</p>
            <form onSubmit={handleNewsletter} className="flex gap-2">
              <input
                type="email"
                placeholder="Seu email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl text-sm outline-none text-white"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
                required
              />
              <motion.button
                type="submit"
                className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
                style={{ background: 'var(--accent)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ArrowRight size={16} />
              </motion.button>
            </form>
            {showToast && (
              <p className="text-green-400 text-xs mt-2">✓ Inscrito!</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs opacity-50">© {new Date().getFullYear()} {cfg.name}. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-xs opacity-50">
            <a href="#" className="no-underline hover:opacity-80" style={{ color: 'inherit' }}>Política de Privacidade</a>
            <a href="#" className="no-underline hover:opacity-80" style={{ color: 'inherit' }}>Termos de Serviço</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
