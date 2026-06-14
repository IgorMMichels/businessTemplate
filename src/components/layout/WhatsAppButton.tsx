import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const PHONE = '5511999998888';
const WA_LINK = `https://wa.me/${PHONE}`;

export function WhatsAppButton() {
  return (
    <div className="fixed bottom-8 right-8 z-[70] w-14 h-14">
      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none"
        initial={{ scale: 1, opacity: 0.35 }}
        animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Button */}
      <motion.a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-full h-full rounded-full bg-[#25D366] text-white shadow-lg cursor-pointer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1, boxShadow: '0 8px 30px rgba(37, 211, 102, 0.5)' }}
        whileTap={{ scale: 0.92 }}
        aria-label="Fale conosco pelo WhatsApp"
      >
        <MessageCircle size={24} />
      </motion.a>
    </div>
  );
}
