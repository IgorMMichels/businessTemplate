import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, CalendarDays, Users, Phone, MessageCircle } from 'lucide-react';
import { ScrollReveal } from '../shared/ScrollReveal';

const WA_PHONE = '5511999998888';

function formatDate(dateStr: string) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

export function Reservation() {
  const [formData, setFormData] = useState({ name: '', date: '', party: '2', phone: '' });
  const [showToast, setShowToast] = useState(false);

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.date || !formData.phone) return;

    const msg = `Olá! Gostaria de reservar uma mesa para ${formData.party} pessoas no dia ${formatDate(formData.date)}. Meu nome é ${formData.name}.`;

    window.open(`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');

    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
    setFormData({ name: '', date: '', party: '2', phone: '' });
  };

  return (
    <section id="reservation" className="relative py-20 md:py-28 px-6 overflow-hidden" style={{ background: '#C0392B' }}>
      {/* Subtle texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.05) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(0,0,0,0.1) 0%, transparent 40%)`
      }} />

      <div className="relative max-w-lg mx-auto text-center">
        <ScrollReveal>
          <h2 className="font-display font-black text-5xl md:text-6xl text-white leading-tight">
            Pronto para Nos Visitar?
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-white/80 text-base md:text-lg max-w-sm mx-auto mt-4 mb-10">
            Reserve sua mesa e experimente o sabor de Nápoles hoje à noite.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Name */}
            <div className="relative">
              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
              <input
                type="text"
                placeholder="Seu Nome"
                value={formData.name}
                onChange={handleChange('name')}
                required
                className="w-full h-14 pl-12 pr-5 rounded-2xl text-sm text-white placeholder:text-white/60 outline-none transition-all duration-300 focus:border-white/60"
                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
              />
            </div>

            {/* Date + Guests */}
            <div className="flex gap-3">
              <div className="relative flex-1">
                <CalendarDays size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                <input
                  type="date"
                  value={formData.date}
                  onChange={handleChange('date')}
                  required
                  className="w-full h-14 px-5 rounded-2xl text-sm text-white outline-none transition-all duration-300 focus:border-white/60 [color-scheme:dark]"
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
                />
              </div>
              <div className="relative w-36">
                <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                <select
                  value={formData.party}
                  onChange={handleChange('party')}
                  className="w-full h-14 pl-10 pr-4 rounded-2xl text-sm text-white outline-none appearance-none cursor-pointer transition-all duration-300 focus:border-white/60"
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n} className="text-zinc-900 bg-white">
                      {n} {n === 1 ? 'Convidado' : 'Convidados'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Phone */}
            <div className="relative">
              <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
              <input
                type="tel"
                placeholder="Telefone"
                value={formData.phone}
                onChange={handleChange('phone')}
                required
                className="w-full h-14 pl-12 pr-5 rounded-2xl text-sm text-white placeholder:text-white/60 outline-none transition-all duration-300 focus:border-white/60"
                style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              className="w-full h-14 rounded-2xl flex items-center justify-center gap-3 text-white font-bold text-base transition-all duration-300 mt-2"
              style={{ background: '#25D366' }}
              whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(37, 211, 102, 0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              <MessageCircle size={22} />
              Reservar via WhatsApp
            </motion.button>
          </form>
        </ScrollReveal>

        {/* Phone fallback */}
        <p className="text-white/60 text-sm mt-6">
          Ou ligue para{' '}
          <a href="tel:(11) 99999-8888" className="text-white font-semibold hover:underline">
            (11) 99999-8888
          </a>
        </p>
      </div>

      {/* Toast */}
      <motion.div
        className="fixed bottom-8 right-8 z-50 px-6 py-3 rounded-xl text-sm font-semibold text-white shadow-lg"
        style={{ background: '#16a34a' }}
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={showToast ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
        ✅ Redirecionando para WhatsApp!
      </motion.div>
    </section>
  );
}
