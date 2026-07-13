import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-3">
      
      <motion.a
        href="tel:+918500000000"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: show ? 1 : 0, opacity: show ? 1 : 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Call"
      >
        <Phone size={22} className="text-white" />
      </motion.a>
    </div>
  );
}
