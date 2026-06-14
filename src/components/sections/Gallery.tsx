import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';
import { SectionHeader } from '../shared/SectionHeader';
import { ScrollReveal } from '../shared/ScrollReveal';
import { staggerContainer, scaleIn } from '../../lib/motion-variants';
import type { BusinessConfig } from '../../types';

export function Gallery({ cfg }: { cfg: BusinessConfig }) {
  const [selected, setSelected] = useState<number | null>(null);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => { if (e.key === 'Escape') setSelected(null); },
    []
  );

  useEffect(() => {
    if (selected !== null) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected, handleKeyDown]);

  return (
    <section id="gallery" className="py-24 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          overline="Galeria"
          title="Momentos Especiais"
          subtitle="Uma experiência para todos os sentidos"
        />

        <ScrollReveal>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]"
          >
            {cfg.galleryImages.map((img, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                onClick={() => setSelected(i)}
                className={`relative overflow-hidden rounded-2xl cursor-pointer group ${img.span || 'col-span-1'}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center">
                    <Camera size={28} className="mx-auto" />
                    <span className="text-sm mt-1 block">Ver foto</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </ScrollReveal>

        {/* Instagram CTA */}
        <ScrollReveal className="text-center mt-12">
          <p className="text-zinc-600">Siga nosso Instagram para mais momentos</p>
          <a
            href={cfg.socialLinks.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-primary font-semibold hover:text-brand-primary/80 transition-colors mt-2"
          >
            <Camera size={20} />
            @lanapoli
          </a>
        </ScrollReveal>

        {/* Lightbox */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white p-2"
                aria-label="Fechar"
              >
                <X size={28} />
              </button>
              <motion.img
                key={selected}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                src={cfg.galleryImages[selected].src}
                alt={cfg.galleryImages[selected].alt}
                className="max-w-full max-h-[85vh] rounded-2xl object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
