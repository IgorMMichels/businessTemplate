import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '../shared/ScrollReveal';
import { SectionHeader } from '../shared/SectionHeader';
import { Heart, ExternalLink } from '../shared/Icons';
import { useTilt } from '../../hooks/useTilt';
import type { BusinessConfig, MenuItem } from '../../types';

function MenuItemCard({ item, index }: { item: MenuItem; index: number }) {
  const tiltRef = useTilt(4);

  return (
    <motion.div
      ref={tiltRef}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 0.1, 0.25, 1] as const }}
      className="rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
    >
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full aspect-square object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
        {item.badge && (
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: 'var(--accent)' }}>
            {item.badge}
          </span>
        )}
        <button className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-white/90" aria-label="Salvar">
          <Heart size={16} />
        </button>
      </div>
      <div className="p-5">
        <h3 className="font-bold text-base" style={{ color: 'var(--ink)' }}>{item.name}</h3>
        <p className="text-sm mt-1.5 leading-relaxed" style={{ color: 'var(--ink-muted)' }}>{item.desc}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold" style={{ color: 'var(--accent)' }}>{item.price}</span>
          <motion.button
            className="px-4 py-1.5 rounded-full text-xs font-semibold text-white"
            style={{ background: 'var(--accent)' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Adicionar
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export function Menu({ cfg }: { cfg: BusinessConfig }) {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all' ? cfg.menuItems : cfg.menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-20 md:py-28" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader overline="Nosso Cardápio" title="Da Nossa Cozinha à Sua Mesa" subtitle="Cada prato conta uma história — feito à mão, enraizado na tradição." />

        {/* Tabs */}
        <ScrollReveal>
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {cfg.menuCategories.map(cat => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className="px-5 py-2.5 rounded-full text-sm font-medium transition-all"
                style={{
                  background: activeTab === cat.id ? 'var(--accent)' : 'transparent',
                  color: activeTab === cat.id ? '#fff' : 'var(--ink)',
                  border: `1.5px solid ${activeTab === cat.id ? 'var(--accent)' : 'var(--border)'}`,
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((item, i) => (
              <MenuItemCard key={item.id} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <p className="text-center py-12" style={{ color: 'var(--ink-muted)' }}>No items in this category yet.</p>
        )}

        <ScrollReveal>
          <div className="text-center mt-12">
            <motion.a
              href="#reservation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white no-underline"
              style={{ background: 'var(--accent)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Full Menu <ExternalLink size={14} />
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
