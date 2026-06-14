import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeUp, fadeIn, slideInLeft, slideInRight, scaleIn } from '../../lib/motion-variants';
import type { Variants } from 'framer-motion';

const variantMap: Record<string, Variants> = { fadeUp, fadeIn, slideInLeft, slideInRight, scaleIn };

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: keyof typeof variantMap;
}

export function ScrollReveal({ children, className = '', delay = 0, variant = 'fadeUp' }: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={variantMap[variant]}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
