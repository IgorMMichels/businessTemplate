import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

const variants = {
  hidden: (d: { dir: string }) => ({
    opacity: 0,
    x: d.dir === 'left' ? -60 : d.dir === 'right' ? 60 : 0,
    y: d.dir === 'up' ? 40 : 0,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function ScrollReveal({ children, className = '', delay = 0, direction = 'up' }: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      variants={variants}
      custom={{ dir: direction }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
