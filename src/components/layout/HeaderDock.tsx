import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Cardápio', href: '#menu' },
  { label: 'História', href: '#about' },
  { label: 'Galeria', href: '#gallery' },
  { label: 'Avaliações', href: '#testimonials' },
  { label: 'Localização', href: '#location' },
  { label: 'Reservar', href: '#reservation' },
];

export function HeaderDock({ businessName }: { businessName: string }) {
  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const }}
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
    >
      <motion.nav
        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-2xl pointer-events-auto"
        style={{
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(0,0,0,0.06)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
        }}
      >
        {/* Logo pill */}
        <a
          href="#"
          className="px-4 py-2 rounded-xl text-sm font-bold no-underline mr-1"
          style={{ fontFamily: 'var(--font-display)', color: 'var(--accent)' }}
        >
          {businessName.split(' ')[0]}
        </a>

        {/* Nav pills */}
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="relative px-3 py-2 rounded-xl text-xs font-medium no-underline transition-all duration-200 hover:bg-black/5"
            style={{ color: 'var(--ink)' }}
          >
            {link.label}
          </a>
        ))}
      </motion.nav>
    </motion.header>
  );
}
