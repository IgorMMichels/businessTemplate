import { motion } from 'framer-motion';
import { ChefHat, Leaf, Zap, Star } from 'lucide-react';
import { ScrollReveal } from '../shared/ScrollReveal';
import { staggerContainer, fadeUp } from '../../lib/motion-variants';
import type { BusinessConfig } from '../../types';

const iconMap: Record<string, React.FC<{ size?: number }>> = { 'chef-hat': ChefHat, leaf: Leaf, zap: Zap, star: Star };

export function Features({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section className="py-16 bg-brand-primary">
      <ScrollReveal className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {cfg.features.map((f, i) => {
            const Icon = iconMap[f.icon] || Star;
            return (
              <motion.div
                key={i}
                variants={fadeUp}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4 text-white"
                >
                  <Icon size={24} />
                </motion.div>
                <h3 className="font-semibold text-white text-lg">{f.title}</h3>
                <p className="text-white/70 text-sm mt-1">{f.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </ScrollReveal>
    </section>
  );
}
