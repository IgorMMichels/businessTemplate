import { motion } from 'framer-motion';
import { ScrollReveal } from '../shared/ScrollReveal';
import { ArrowRight } from '../shared/Icons';
import { useCountUp } from '../../hooks/useCountUp';
import type { BusinessConfig } from '../../types';

export function About({ cfg }: { cfg: BusinessConfig }) {
  const [ref1, count1, started1] = useCountUp(cfg.stats[0].value);
  const [ref2, count2, started2] = useCountUp(cfg.stats[1].value);
  const [ref3, count3, started3] = useCountUp(cfg.stats[2].value);

  return (
    <section id="about" className="py-20 md:py-28" style={{ background: 'var(--bg-card)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
          {/* Left: stacked images */}
          <ScrollReveal direction="left" className="flex-1">
            <div className="relative">
              <motion.img
                src={cfg.galleryImages[1].src}
                alt="Preparando pizza"
                className="w-full rounded-3xl object-cover shadow-lg"
                style={{ aspectRatio: '4/3', minHeight: '300px' }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute -bottom-6 -right-6 w-44 h-44 rounded-3xl overflow-hidden shadow-lg border-4 hidden md:block" style={{ borderColor: 'var(--bg-card)' }}>
                <img src={cfg.galleryImages[2].src} alt="Massa" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl -z-10 opacity-20" style={{ background: 'var(--accent)' }} />
            </div>
          </ScrollReveal>

          {/* Right: story */}
          <ScrollReveal direction="right" className="flex-1">
            <div>
              <p className="text-sm font-medium tracking-[0.2em] uppercase mb-3" style={{ color: 'var(--accent)' }}>Nossa História</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>
                Onde Tradição Encontra Paixão
              </h2>
              <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                <p>A Bella Napoli nasceu de um sonho simples — trazer o calor e o sabor de Nápoles para o nosso bairro. Nossa fundadora, Nonna Rosa, trouxe as receitas de sua avó através do Atlântico em uma mala de couro gasta pelo tempo.</p>
                <p>Cada prato conta uma história. Os tomates são San Marzano, importados do solo vulcânico do Monte Vesúvio. A mussarela é feita à mão diariamente. A massa? Preparada fresca toda manhã antes do sol nascer sobre a Mulberry Street.</p>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mt-10 pt-8" style={{ borderTop: '1px solid var(--border)' }}>
                <div ref={ref1}>
                  <div className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
                    {started1 ? count1 : 0}{cfg.stats[0].suffix}
                  </div>
                  <div className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{cfg.stats[0].label}</div>
                </div>
                <div ref={ref2}>
                  <div className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
                    {started2 ? count2 : 0}{cfg.stats[1].suffix}
                  </div>
                  <div className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{cfg.stats[1].label}</div>
                </div>
                <div ref={ref3}>
                  <div className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>
                    {started3 ? count3 : 0}{cfg.stats[2].suffix}
                  </div>
                  <div className="text-sm mt-1" style={{ color: 'var(--ink-muted)' }}>{cfg.stats[2].label}</div>
                </div>
              </div>

              <motion.a
                href="#reservation"
                className="inline-flex items-center gap-2 mt-10 px-6 py-3 rounded-full text-sm font-semibold text-white no-underline"
                style={{ background: 'var(--accent)' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Conheça a Equipe <ArrowRight size={16} />
              </motion.a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
