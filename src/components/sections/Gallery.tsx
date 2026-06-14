import { motion } from 'framer-motion';
import { ScrollReveal } from '../shared/ScrollReveal';
import { SectionHeader } from '../shared/SectionHeader';
import { Instagram, Search } from '../shared/Icons';
import type { BusinessConfig } from '../../types';

export function Gallery({ cfg }: { cfg: BusinessConfig }) {
  return (
    <section id="gallery" className="py-20 md:py-28" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader overline="Galeria" title="Um Gosto do Nosso Mundo" subtitle="As imagens, sabores e momentos que definem a Bella Napoli." />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4" style={{ gridAutoRows: '180px' }}>
          {cfg.galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                gridRow: img.span ? 'span 2' : 'span 1',
                minHeight: img.span ? '372px' : '180px',
              }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }}
              >
                <span
                  className="text-white text-sm font-medium px-4 py-2 rounded-full flex items-center gap-2"
                  style={{ background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)' }}
                >
                  <Search size={14} /> View
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-10">
            <a
              href={cfg.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium no-underline transition-opacity hover:opacity-70"
              style={{ color: 'var(--ink-muted)' }}
            >
              <Instagram size={18} /> Follow us @bellanapoli
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
