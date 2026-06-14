import { motion } from 'framer-motion';
import { CalendarDays, ArrowRight, MapPin, Clock, Phone } from 'lucide-react';
import { staggerContainer, fadeUp, floatAnim } from '../../lib/motion-variants';
import type { BusinessConfig } from '../../types';

export function Hero({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section id="hero" className="relative min-h-screen overflow-hidden bg-zinc-50">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-50/30 to-transparent pointer-events-none" />
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-primary/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 md:pt-36 pb-16 min-h-screen grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="z-10"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-1.5 text-sm text-brand-primary font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-dot" />
            Aberto Agora · ⭐ {cfg.rating} no Google
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fadeUp} className="font-display text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-zinc-900">
            O Verdadeiro Sabor de{' '}
            <span className="text-brand-primary">Nápoles</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p variants={fadeUp} className="text-lg text-zinc-500 max-w-md leading-relaxed mt-6">
            {cfg.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-8">
            <a
              href="#reservation"
              className="inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/90 text-white font-semibold rounded-full h-12 px-8 transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/30 hover:scale-[1.03]"
            >
              <CalendarDays size={18} />
              Reservar Mesa
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 border-2 border-zinc-300 hover:border-brand-primary text-zinc-700 hover:text-brand-primary font-semibold rounded-full h-12 px-8 transition-all duration-300 group"
            >
              Ver Cardápio
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          {/* Trust Signals */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-6 mt-10 text-sm text-zinc-500">
            <span className="flex items-center gap-1.5">
              <MapPin size={16} className="text-brand-primary" /> Centro, São Paulo
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={16} className="text-brand-primary" /> Seg–Dom: 12h–23h
            </span>
            <a href={`tel:${cfg.phone}`} className="flex items-center gap-1.5 hover:text-brand-primary transition-colors">
              <Phone size={16} className="text-brand-primary" /> {cfg.phone}
            </a>
          </motion.div>
        </motion.div>

        {/* Right Column - Image */}
        <div className="relative lg:h-[600px] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="relative w-full max-w-lg aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={cfg.heroImageWide}
              alt="Restaurante La Napoli"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </motion.div>

          {/* Floating Card - Prato do Dia */}
          <motion.div
            variants={floatAnim}
            initial="hidden"
            animate="animate"
            className="absolute bottom-8 -left-4 md:-left-8 bg-white rounded-2xl shadow-2xl p-4 md:p-5 max-w-[200px]"
          >
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Prato do Dia</p>
            <p className="font-semibold text-zinc-900 mt-1">Pizza Margherita</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-brand-primary font-bold text-lg">R$ 45,90</span>
              <span className="text-xs bg-amber-100 text-amber-700 rounded-full px-2 py-0.5 font-medium">⭐ Chef's Choice</span>
            </div>
          </motion.div>

          {/* Floating Badge - Rating */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, type: 'spring', stiffness: 200 }}
            className="absolute top-8 -right-2 bg-white rounded-full shadow-lg px-4 py-2 flex items-center gap-2"
          >
            <span className="text-sm">⭐⭐⭐⭐⭐</span>
            <span className="font-bold text-zinc-900">{cfg.rating}</span>
            <span className="text-xs text-zinc-400">Google</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-400 text-xs"
      >
        <span>Role para ver mais</span>
        <motion.svg
          width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </motion.svg>
      </motion.div>
    </section>
  );
}
