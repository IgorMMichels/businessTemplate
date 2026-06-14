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

export function HeroA({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full-bleed background */}
      <div className="absolute inset-0">
        <img
          src={cfg.heroImageWide}
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.45)' }}
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)',
        }} />
      </div>

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 w-full z-10">
        <motion.div
          className="max-w-2xl"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 bg-white/10 backdrop-blur-sm text-white border border-white/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Aberto Agora — {cfg.hours[0].hours}
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={fadeUp} style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] block text-white">
              {cfg.name}
            </span>
            <span className="block text-xl sm:text-2xl md:text-3xl font-normal mt-4 text-white/70" style={{ fontFamily: 'var(--font-body)' }}>
              {cfg.tagline}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p variants={fadeUp} className="mt-6 text-base md:text-lg max-w-xl leading-relaxed text-white/60">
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
              style={{ color: '#fff', border: '1.5px solid rgba(255,255,255,0.3)' }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.6)' }}
              whileTap={{ scale: 0.97 }}
            >
              Ver Cardápio <ArrowRight size={16} />
            </motion.a>
          </motion.div>

          {/* Trust signals */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-6 mt-12 text-white/50 text-sm">
            <span className="flex items-center gap-1.5"><MapPin size={14} /> Little Italy, NY</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> Aberto hoje {cfg.hours[0].hours}</span>
            <span className="flex items-center gap-1">
              {[1,2,3,4,5].map(i => <Star key={i} size={12} className="text-amber-400" filled />)}
              <span className="text-white font-semibold ml-1">{cfg.rating}</span>
              <span className="text-white/40">({cfg.reviewCount}+ avaliações)</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{
        background: 'linear-gradient(to top, var(--bg), transparent)',
      }} />
    </section>
  );
}
