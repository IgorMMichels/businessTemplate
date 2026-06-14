import { motion } from 'framer-motion';
import { Star, MapPin, Clock, ArrowRight } from '../shared/Icons';
import type { BusinessConfig } from '../../types';

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export function HeroB({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* White clean bg */}
      <div className="absolute inset-0" style={{ background: 'var(--bg)' }} />

      {/* Decorative large letter behind */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1] as const }}
      >
        <span
          className="text-[30vw] font-bold leading-none"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--accent)',
            opacity: 0.04,
          }}
        >
          B
        </span>
      </motion.div>

      {/* Floating decorative circle */}
      <motion.div
        className="absolute w-72 h-72 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${cfg.accentColor}08, transparent 70%)` }}
        animate={{
          y: [0, -20, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative max-w-3xl mx-auto px-6 text-center z-10">
        <motion.div variants={stagger} initial="hidden" animate="visible">
          {/* Badge */}
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8"
            style={{ background: `${cfg.accentColor}10`, color: 'var(--accent)' }}>
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Aberto Agora · {cfg.hours[0].hours}
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fadeUp} style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] block" style={{ color: 'var(--ink)' }}>
              {cfg.name.split(' ')[0]}{' '}
              <span style={{ color: 'var(--accent)' }}>{cfg.name.split(' ').slice(1).join(' ')}</span>
            </span>
            <span className="block text-xl sm:text-2xl md:text-3xl font-normal mt-4" style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-body)' }}>
              {cfg.tagline}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p variants={fadeUp} className="mt-6 text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
            {cfg.description}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mt-10">
            <motion.a
              href="#reservation"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-white no-underline btn-shimmer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Reserve uma Mesa <ArrowRight size={16} />
            </motion.a>
            <motion.a
              href="#menu"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-sm font-semibold no-underline"
              style={{ color: 'var(--ink)', border: '1.5px solid var(--border)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Ver Cardápio
            </motion.a>
          </motion.div>

          {/* Trust */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm" style={{ color: 'var(--ink-muted)' }}>
            <span className="flex items-center gap-1.5"><MapPin size={14} /> Little Italy, NY</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> Aberto hoje até 22h</span>
            <span className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={12} className="text-amber-500" filled />)}
              <span className="font-semibold ml-1" style={{ color: 'var(--ink)' }}>{cfg.rating}</span>
              <span>({cfg.reviewCount}+ avaliações)</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
