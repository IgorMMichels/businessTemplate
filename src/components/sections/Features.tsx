import { motion } from 'framer-motion';
import { SectionHeader } from '../shared/SectionHeader';
import { Flame, Leaf, Heart, Clock as ClockIcon } from '../shared/Icons';
import { useTilt } from '../../hooks/useTilt';
import type { BusinessConfig, FeatureEntry } from '../../types';

const iconMap: Record<string, React.FC> = { flame: Flame, leaf: Leaf, heart: Heart, clock: ClockIcon };

function FeatureCard({ feat, index }: { feat: FeatureEntry; index: number }) {
  const tiltRef = useTilt(4);
  const Icon = iconMap[feat.icon] || Flame;

  return (
    <motion.div
      ref={tiltRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] as const }}
      className="rounded-2xl p-7 h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
    >
      <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-white" style={{ background: 'var(--accent)' }}>
        <Icon />
      </div>
      <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>{feat.title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{feat.desc}</p>
    </motion.div>
  );
}

export function Features({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section className="py-20 md:py-28" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader overline="Por Que Nós" title="A Diferença Bella Napoli" subtitle="Quatro gerações de paixão, servidas em cada prato." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cfg.features.map((feat, i) => (
            <FeatureCard key={i} feat={feat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
