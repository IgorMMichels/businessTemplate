import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { UtensilsCrossed } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/layout/WhatsAppButton';
import { ScrollToTop } from './components/layout/ScrollToTop';

import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Menu } from './components/sections/Menu';
import { About } from './components/sections/About';
import { Gallery } from './components/sections/Gallery';
import { Testimonials } from './components/sections/Testimonials';
import { Location } from './components/sections/Location';
import { Reservation } from './components/sections/Reservation';

import { businessConfig } from './data/content';

function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem('lanapoli-loaded');
    if (seen) { setShow(false); return; }
    const timer = setTimeout(() => {
      setShow(false);
      sessionStorage.setItem('lanapoli-loaded', 'true');
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-primary"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-4">
              <UtensilsCrossed size={32} className="text-white" />
            </div>
            <span className="font-display text-white text-2xl font-bold">La Napoli</span>
            <motion.div
              className="mt-6 w-32 h-1 rounded-full bg-white/30 overflow-hidden"
            >
              <motion.div
                className="h-full bg-white rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <>
      <LoadingScreen />
      <Navbar />
      <main>
        <Hero cfg={businessConfig} />
        <Features cfg={businessConfig} />
        <Menu cfg={businessConfig} />
        <About cfg={businessConfig} />
        <Gallery cfg={businessConfig} />
        <Testimonials cfg={businessConfig} />
        <Location cfg={businessConfig} />
        <Reservation />
      </main>
      <Footer cfg={businessConfig} />
      <WhatsAppButton />
      <ScrollToTop />
    </>
  );
}
