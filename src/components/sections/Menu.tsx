import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeader } from '../shared/SectionHeader';
import { ScrollReveal } from '../shared/ScrollReveal';
import { staggerContainer, fadeUp } from '../../lib/motion-variants';
import type { BusinessConfig, MenuItem } from '../../types';

function MenuCard({ item }: { item: MenuItem }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${y * -8}deg) rotateY(${x * 8}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <motion.div
      variants={fadeUp}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group rounded-2xl overflow-hidden bg-white border border-zinc-100 shadow-sm hover:shadow-xl transition-shadow duration-300"
      style={{ transition: 'transform 0.1s ease-out' }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.badge && (
          <span className="absolute top-3 left-3 bg-white/90 text-zinc-800 text-xs font-medium rounded-full px-2.5 py-1">
            {item.badge}
          </span>
        )}
        {item.isNew && (
          <span className="absolute top-3 right-3 bg-brand-primary text-white text-[10px] font-bold rounded-full px-2.5 py-1 uppercase tracking-wider">
            Novo
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-zinc-900 text-lg">{item.name}</h3>
        <p className="text-sm text-zinc-500 line-clamp-2 mt-1">{item.desc}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-brand-primary font-bold text-xl">{item.price}</span>
          <button
            className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center hover:bg-brand-primary/90 transition-colors"
            aria-label="Adicionar"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Menu({ cfg }: { cfg: BusinessConfig }) {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all'
    ? cfg.menuItems
    : cfg.menuItems.filter((item) => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-zinc-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader
          overline="Cardápio"
          title="Feito com Amor e Tradição"
          subtitle="Cada prato conta uma história italiana"
        />

        {/* Filter Tabs */}
        <ScrollReveal className="flex justify-center mb-12">
          <div className="inline-flex gap-1 bg-zinc-100 rounded-full p-1">
            {cfg.menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeTab === cat.id
                    ? 'bg-brand-primary text-white shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="wait">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <ScrollReveal className="text-center mt-12">
          <a
            href="#reservation"
            className="inline-flex items-center gap-2 border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white font-semibold rounded-full px-10 h-12 transition-all duration-300"
          >
            Ver Cardápio Completo
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
