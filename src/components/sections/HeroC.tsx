import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Utensils, ArrowRight } from '../shared/Icons';
import type { BusinessConfig } from '../../types';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export function HeroC({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0" style={{ background: 'var(--bg)' }} />

      {/* Decorative geometric element */}
      <motion.div
        className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-[100px] pointer-events-none opacity-5"
        style={{ background: 'var(--accent)', transform: 'rotate(25deg)' }}
        initial={{ x: 200, opacity: 0 }}
        animate={{ x: 0, opacity: 0.05 }}
        transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] as const }}
      />

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left content */}
          <motion.div className="flex-1" variants={stagger} initial="hidden" animate="visible">
            {/* Badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
              style={{ background: `${cfg.accentColor}12`, color: 'var(--accent)' }}>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Aberto Agora — {cfg.hours[0].hours}
            </motion.div>

            {/* Heading */}
            <motion.h1 variants={fadeUp} style={{ fontFamily: 'var(--font-display)' }}>
              <span className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] block" style={{ color: 'var(--ink)' }}>
                {cfg.name.split(' ')[0]}
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl font-bold mt-1" style={{ color: 'var(--accent)' }}>
                {cfg.name.split(' ').slice(1).join(' ')}
              </span>
              <span className="block text-lg sm:text-xl font-normal mt-4" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-body)' }}>
                {cfg.tagline}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p variants={fadeUp} className="mt-6 text-base md:text-lg max-w-xl leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {cfg.description}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-10">
              <motion.a
                href="#reservation"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white no-underline btn-shimmer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Utensils size={18} /> Reserve uma Mesa
              </motion.a>
              <motion.a
                href="#menu"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold no-underline"
                style={{ color: 'var(--ink)', border: '1.5px solid var(--border)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Ver Cardápio <ArrowRight size={16} />
              </motion.a>
            </motion.div>

            {/* Trust signals */}
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 mt-10 text-sm" style={{ color: 'var(--ink-muted)' }}>
              <span className="flex items-center gap-1.5"><MapPin size={14} /> Little Italy, NY</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> Aberto hoje {cfg.hours[0].hours}</span>
              <span className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => <Star key={i} size={12} className="text-amber-500" filled />)}
                <span className="font-semibold ml-1" style={{ color: 'var(--ink)' }}>{cfg.rating}</span>
                <span>({cfg.reviewCount}+ avaliações)</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Right: decorative visual */}
          <motion.div
            className="flex-1 w-full relative"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] as const }}
          >
            {/* Main image with frame */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-[32px] opacity-20" style={{ background: 'var(--accent)' }} />
              <img
                src={cfg.heroImageWide}
                alt={cfg.name}
                className="relative w-full rounded-2xl object-cover shadow-2xl"
                style={{ aspectRatio: '4/5', maxHeight: '600px' }}
              />

              {/* Floating stat card */}
              <motion.div
                className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-white rounded-2xl p-5 shadow-xl"
                style={{ background: 'var(--bg-card)' }}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-xs font-semibold tracking-wider uppercase mb-1" style={{ color: 'var(--accent)' }}>Especial do Dia</p>
                <p className="font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>Tagliatelle al Ragu</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>Massa artesanal</p>
                <p className="font-bold text-sm mt-1" style={{ color: 'var(--accent)' }}>$26</p>
              </motion.div>

              {/* Rating pill */}
              <motion.div
                className="absolute -top-3 -right-3 bg-white rounded-2xl px-4 py-2.5 shadow-lg flex items-center gap-2"
                style={{ background: 'var(--bg-card)' }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <Star size={18} className="text-amber-500" filled />
                <span className="font-bold text-sm" style={{ color: 'var(--ink)' }}>{cfg.rating}</span>
                <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>/ 5</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none" style={{
        background: 'linear-gradient(to top, var(--bg), transparent)',
      }} />
    </section>
  );
}
