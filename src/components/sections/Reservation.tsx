import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { WhatsApp } from '../shared/Icons';
import type { BusinessConfig } from '../../types';

const WA_PHONE = '5547984094842';

function accentDark(hex: string) {
  const r = Math.max(0, parseInt(hex.slice(1,3), 16) - 50);
  const g = Math.max(0, parseInt(hex.slice(3,5), 16) - 50);
  const b = Math.max(0, parseInt(hex.slice(5,7), 16) - 50);
  return `#${r.toString(16).padStart(2,'0')}${g.toString(16).padStart(2,'0')}${b.toString(16).padStart(2,'0')}`;
}

function formatDate(dateStr: string) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function Reservation({ cfg }: { cfg: BusinessConfig }) {
  const [formData, setFormData] = useState({ name: '', date: '', party: '2', phone: '' });
  const [showToast, setShowToast] = useState(false);
  const [ref, revealed] = useScrollReveal();

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.phone) return;

    const msg = `Olá! Gostaria de fazer uma reserva no Bella Napoli 🍝

📅 Data: ${formatDate(formData.date)}
👥 Pessoas: ${formData.party}
👤 Nome: ${formData.name}
📱 Telefone: ${formData.phone}`;

    window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');

    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
    setFormData({ name: '', date: '', party: '2', phone: '' });
  };

  return (
    <section id="reservation" className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${cfg.accentColor}, ${accentDark(cfg.accentColor)})` }} />
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px)`, backgroundSize: '30px 30px' }} />

      <div className="relative max-w-3xl mx-auto px-6 text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Pronto para Nos Visitar?
          </h2>
          <p className="text-white/80 text-base md:text-lg mb-10 max-w-lg mx-auto">
            Reserve sua mesa e experimente o sabor de Nápoles hoje à noite.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              placeholder="Seu Nome"
              value={formData.name}
              onChange={handleChange('name')}
              required
              className="w-full px-5 py-3.5 rounded-xl text-sm outline-none transition-shadow focus:ring-2 focus:ring-white/50 text-white"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}
            />
            <div className="flex gap-3">
              <input
                type="date"
                value={formData.date}
                onChange={handleChange('date')}
                required
                className="flex-1 px-5 py-3.5 rounded-xl text-sm outline-none transition-shadow focus:ring-2 focus:ring-white/50 text-white [color-scheme:dark]"
                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}
              />
              <select
                value={formData.party}
                onChange={handleChange('party')}
                className="w-28 px-4 py-3.5 rounded-xl text-sm outline-none transition-shadow focus:ring-2 focus:ring-white/50 text-white"
                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}
              >
                {[1,2,3,4,5,6,7,8].map(n => (
                  <option key={n} value={n} className="text-black">{n} {n === 1 ? 'Convidado' : 'Convidados'}</option>
                ))}
              </select>
            </div>
            <input
              type="tel"
              placeholder="Telefone"
              value={formData.phone}
              onChange={handleChange('phone')}
              required
              className="w-full px-5 py-3.5 rounded-xl text-sm outline-none transition-shadow focus:ring-2 focus:ring-white/50 text-white"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.2)' }}
            />
            <motion.button
              type="submit"
              className="w-full px-6 py-3.5 rounded-xl text-sm font-bold text-white"
              style={{ background: '#25D366' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <WhatsApp size={16} /> Reservar via WhatsApp
            </motion.button>
          </form>

          <p className="text-white/50 text-xs mt-6">
            Ou ligue para <a href={`tel:${cfg.phone}`} className="text-white/80 no-underline hover:text-white">{cfg.phone}</a>
          </p>
        </motion.div>
      </div>

      {/* Toast */}
      <motion.div
        className="fixed bottom-8 right-8 z-50 px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-lg"
        style={{ background: '#16a34a' }}
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={showToast ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
         ✓ Mesa Reservada!
      </motion.div>
    </section>
  );
}
