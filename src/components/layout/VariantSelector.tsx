import { motion } from 'framer-motion';
import type { HeroVariant } from '../../types';

interface VariantSelectorProps {
  heroVariant: HeroVariant;
  onHeroChange: (v: HeroVariant) => void;
}

const variants: HeroVariant[] = ['A', 'B', 'C'];

export function VariantSelector({ heroVariant, onHeroChange }: VariantSelectorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.4, ease: 'easeOut' }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[70]"
    >
      <div className="flex items-center gap-0.5 rounded-full border bg-background/70 px-1.5 py-1 shadow-xs backdrop-blur-md">
        {variants.map(v => {
          const isActive = heroVariant === v;
          return (
            <button
              key={v}
              onClick={() => onHeroChange(v)}
              className={`rounded-full px-3 py-1 text-xs font-medium tracking-tight transition-all duration-200 ${
                isActive
                  ? 'bg-foreground/10 text-foreground'
                  : 'text-foreground/40 hover:text-foreground/70'
              }`}
            >
              {v}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
