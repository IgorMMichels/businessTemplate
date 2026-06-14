import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, Menu, X, CalendarDays } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Início', href: '#hero' },
  { label: 'Cardápio', href: '#menu' },
  { label: 'Nossa História', href: '#about' },
  { label: 'Localização', href: '#location' },
  { label: 'Contato', href: '#reservation' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-zinc-100 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
            scrolled ? 'bg-brand-primary' : 'bg-white/20'
          }`}>
            <UtensilsCrossed size={18} className="text-white" />
          </div>
          <span className={`font-display font-bold text-xl transition-colors ${
            scrolled ? 'text-zinc-900' : 'text-white'
          }`}>
            La Napoli
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium relative after:absolute after:bottom-[-2px] after:left-0 after:h-0.5 after:w-0 after:bg-brand-primary after:transition-all after:duration-300 hover:after:w-full ${
                scrolled ? 'text-zinc-600 hover:text-zinc-900' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#reservation"
            className="hidden md:inline-flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/90 text-white text-sm font-semibold rounded-full px-6 h-10 transition-all duration-300 hover:shadow-lg hover:shadow-brand-primary/30"
          >
            <CalendarDays size={16} />
            Reservar Mesa
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? 'text-zinc-700 hover:bg-zinc-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Abrir menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 top-16 md:top-20 z-40 bg-white"
          >
            <div className="flex flex-col p-6 gap-4 pt-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-lg font-medium text-zinc-700 hover:text-brand-primary py-3 border-b border-zinc-100 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#reservation"
                onClick={() => setMobileOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 bg-brand-primary text-white font-semibold rounded-full px-6 py-3.5"
              >
                <CalendarDays size={18} />
                Reservar Mesa
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
