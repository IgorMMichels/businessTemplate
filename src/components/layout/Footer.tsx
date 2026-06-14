import { useState } from 'react';
import { UtensilsCrossed, Camera, MessageCircle, Play, ArrowRight, Check } from 'lucide-react';
import { ScrollReveal } from '../shared/ScrollReveal';
import { motion } from 'framer-motion';
import type { BusinessConfig } from '../../types';

export function Footer({ cfg }: { cfg: BusinessConfig }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => { setSubscribed(false); setEmail(''); }, 3000);
  };

  const today = new Date().getDay();
  const todayLabel = today >= 1 && today <= 5 ? 'Seg–Sex' : 'Sáb–Dom';

  return (
    <footer className="bg-zinc-950 text-white">
      {/* Top */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <ScrollReveal>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 rounded-lg bg-brand-primary flex items-center justify-center">
              <UtensilsCrossed size={18} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl">{cfg.name}</span>
          </div>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
            {cfg.tagline}
          </p>
          <div className="flex gap-3 mt-6">
            {[
              { icon: Camera, href: cfg.socialLinks.instagram, label: 'Instagram' },
              { icon: MessageCircle, href: cfg.socialLinks.facebook, label: 'Facebook' },
              { icon: Play, href: '#', label: 'YouTube' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-brand-primary transition-colors duration-200 group"
                aria-label={s.label}
              >
                <s.icon size={16} className="text-zinc-400 group-hover:text-white transition-colors" />
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Quick Links */}
        <ScrollReveal delay={0.1}>
          <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-4">Links Rápidos</h3>
          <div className="flex flex-col gap-2.5">
            {['Início', 'Cardápio', 'Nossa História', 'Galeria', 'Reservas', 'Contato'].map((link, i) => (
              <a
                key={i}
                href={`#${link.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`}
                className="text-zinc-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-200 flex items-center gap-1.5 group"
              >
                <ArrowRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                {link}
              </a>
            ))}
          </div>
        </ScrollReveal>

        {/* Hours */}
        <ScrollReveal delay={0.2}>
          <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-4">Horários</h3>
          <div className="space-y-2.5">
            {cfg.hours.map((h) => (
              <div key={h.day} className="flex justify-between text-sm">
                <span className={`${h.day === todayLabel ? 'text-brand-primary font-medium' : 'text-zinc-400'}`}>
                  {h.day}
                </span>
                <span className={`${h.day === todayLabel ? 'text-brand-primary' : 'text-zinc-300'}`}>{h.hours}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Newsletter */}
        <ScrollReveal delay={0.3}>
          <h3 className="text-xs uppercase tracking-widest text-zinc-500 mb-4">Fique por Dentro</h3>
          <p className="text-zinc-400 text-sm mb-4">Receba nossas novidades e promoções especiais.</p>
          <form onSubmit={handleSubscribe} className="flex rounded-xl overflow-hidden">
            <input
              type="email"
              placeholder="Seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 h-11 bg-zinc-800 border-none px-4 text-sm text-white placeholder:text-zinc-500 outline-none"
            />
            <motion.button
              type="submit"
              className="h-11 px-5 bg-brand-primary text-white font-semibold text-sm flex items-center gap-1"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {subscribed ? <Check size={16} /> : 'Assinar'}
            </motion.button>
          </form>
          {subscribed && (
            <p className="text-green-400 text-xs mt-2">✅ Inscrito com sucesso!</p>
          )}
        </ScrollReveal>
      </div>

      {/* Separator */}
      <div className="border-t border-zinc-800" />

      {/* Bottom bar */}
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
        <p>© {new Date().getFullYear()} {cfg.name}. Todos os direitos reservados.</p>
        <div className="flex items-center gap-3">
          <a href="#" className="hover:text-zinc-300 transition-colors">Política de Privacidade</a>
          <span>·</span>
          <a href="#" className="hover:text-zinc-300 transition-colors">Termos de Uso</a>
          <span>·</span>
          <span>Feito com ❤️</span>
        </div>
      </div>
    </footer>
  );
}
