import { ScrollReveal } from '../shared/ScrollReveal';
import { useCountUp } from '../../hooks/useCountUp';
import { staggerContainer, fadeUp, floatAnim } from '../../lib/motion-variants';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { BusinessConfig } from '../../types';

const STATS = [
  { target: 10, suffix: '+', label: 'Anos de Experiência' },
  { target: 50, suffix: '+', label: 'Pratos no Cardápio' },
  { target: 10, suffix: 'K+', label: 'Clientes Felizes' },
];

function StatItem({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(target, 2000, suffix);
  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="font-display text-4xl md:text-5xl font-black text-brand-primary">{count}</div>
      <div className="text-sm text-zinc-500">{label}</div>
    </div>
  );
}

export function About({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Image Stack */}
        <ScrollReveal variant="slideInLeft" className="relative aspect-[4/5]">
          <div className="relative h-full">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=750&fit=crop&q=80"
              alt="Interior do La Napoli"
              className="w-full h-full object-cover rounded-2xl"
              loading="lazy"
            />
            {/* Floating stat card */}
            <motion.div
              variants={floatAnim}
              initial="hidden"
              animate="animate"
              className="absolute bottom-12 -left-6 bg-white rounded-2xl shadow-2xl p-5 w-44"
            >
              <span className="text-2xl">🏆</span>
              <div className="font-display font-bold text-2xl text-brand-primary mt-1">{cfg.established} — {new Date().getFullYear()}</div>
              <div className="text-sm text-zinc-500">de história</div>
            </motion.div>
          </div>
        </ScrollReveal>

        {/* Content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <ScrollReveal variant="slideInRight">
            <span className="text-brand-primary text-sm font-semibold tracking-[0.2em] uppercase">Nossa História</span>
          </ScrollReveal>

          <motion.h2 variants={fadeUp} className="font-display text-4xl md:text-5xl font-bold text-zinc-900 leading-tight mt-3">
            Da Nápoles para Sua Mesa
          </motion.h2>

          <motion.p variants={fadeUp} className="text-zinc-600 leading-relaxed mt-6">
            Tudo começou em 2014, quando o Chef Marco trouxe as receitas de sua avó diretamente de Nápoles para o coração de São Paulo. Desde então, o La Napoli se dedica a servir a verdadeira culinária italiana com ingredientes frescos e muito amor.
          </motion.p>
          <motion.p variants={fadeUp} className="text-zinc-600 leading-relaxed mt-4">
            Cada prato é preparado artesanalmente, desde a massa do nosso pão até o molho secreto que leva três gerações de aperfeiçoamento.
          </motion.p>

          {/* Stats */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-x-10 gap-y-4 mt-10 pt-8 border-t border-zinc-100">
            {STATS.map((s) => (
              <StatItem key={s.label} {...s} />
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8">
            <a href="#gallery" className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:underline group">
              Conhecer Nossa Equipe
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
