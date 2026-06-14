import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader } from '../shared/SectionHeader';
import { Star, ChevronLeft, ChevronRight } from '../shared/Icons';
import type { BusinessConfig } from '../../types';

export function Testimonials({ cfg }: { cfg: BusinessConfig }) {
  const [current, setCurrent] = useState(0);
  const total = cfg.testimonials.length;

  const next = useCallback(() => setCurrent(c => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent(c => (c - 1 + total) % total), [total]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="testimonials" className="py-20 md:py-28 overflow-hidden" style={{ background: 'var(--bg-card)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader overline="Depoimentos" title="O Que Dizem Sobre Nós" subtitle="Não acredite apenas na nossa palavra — ouça nossos clientes." />

        <div className="relative max-w-3xl mx-auto">
          {/* Carousel */}
          <div className="overflow-hidden rounded-3xl" style={{ border: '1px solid var(--border)' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const }}
                className="p-8 md:p-12"
                style={{ background: 'var(--bg-card)' }}
              >
                {(() => {
                  const t = cfg.testimonials[current];
                  return (
                    <>
                      <div className="flex gap-1 mb-4">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={18} className={s <= t.rating ? 'text-amber-500' : ''} filled={s <= t.rating} />
                        ))}
                      </div>
                      <p className="text-lg md:text-xl leading-relaxed italic mb-6" style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>
                        "{t.text}"
                      </p>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: 'var(--accent)' }}>
                          {t.avatar}
                        </div>
                        <div>
                          <p className="font-semibold text-sm" style={{ color: 'var(--ink)' }}>{t.name}</p>
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: `${cfg.accentColor}10`, color: 'var(--accent)' }}>{t.source}</span>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              className="p-2 rounded-full"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--ink)' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </motion.button>
            <div className="flex gap-2">
              {cfg.testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    background: i === current ? 'var(--accent)' : 'var(--border)',
                  }}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
            <motion.button
              onClick={next}
              className="p-2 rounded-full"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--ink)' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Próximo"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
