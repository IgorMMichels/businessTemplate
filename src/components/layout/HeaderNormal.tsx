import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, XClose } from '../shared/Icons';

const navLinks = [
  { label: 'Cardápio', href: '#menu' },
  { label: 'História', href: '#about' },
  { label: 'Galeria', href: '#gallery' },
  { label: 'Avaliações', href: '#testimonials' },
  { label: 'Localização', href: '#location' },
];

export function HeaderNormal({ businessName }: { businessName: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        className="fixed top-0 left-0 right-0 z-50 py-3 border-b"
        style={{
          background: 'color-mix(in oklab, var(--bg) 85%, transparent)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.a
            href="#"
            className="text-xl md:text-2xl font-bold tracking-tight no-underline"
            style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}
            whileHover={{ scale: 1.02 }}
          >
            {businessName}
          </motion.a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium no-underline relative group"
                style={{ color: 'var(--ink)' }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                  style={{ background: 'var(--accent)' }}
                />
              </a>
            ))}
            <motion.a
              href="#reservation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white no-underline btn-shimmer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Reserve a Table
            </motion.a>
          </div>

          {/* Mobile */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg"
            style={{ color: 'var(--ink)' }}
            aria-label="Cardápio"
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60]"
            style={{ background: 'rgba(0,0,0,0.4)' }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 h-full w-72 max-w-[80vw]"
              style={{ background: 'var(--bg-card)', boxShadow: '-4px 0 24px rgba(0,0,0,0.1)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'var(--border)' }}>
                <span className="font-bold text-lg" style={{ fontFamily: 'var(--font-display)' }}>Menu</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:opacity-60" style={{ color: 'var(--ink)' }}>
                  <XClose size={24} />
                </button>
              </div>
              <div className="flex flex-col p-6 gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 px-4 rounded-xl text-base font-medium no-underline transition-colors hover:opacity-60"
                    style={{ color: 'var(--ink)' }}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                  <a
                    href="#reservation"
                    onClick={() => setMobileOpen(false)}
                    className="block text-center w-full px-5 py-3 rounded-full text-sm font-semibold text-white no-underline"
                    style={{ background: 'var(--accent)' }}
                  >
                    Reserve a Table
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
