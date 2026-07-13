import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[200] bg-cream-50 flex flex-col items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-5"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center shadow-lg">
              <span className="font-playfair text-white text-2xl font-bold">C</span>
            </div>
            <div className="text-center">
              <p className="font-playfair text-xl font-bold text-gold-700">Chennai Silk House</p>
              <p className="font-poppins text-[10px] tracking-[0.3em] uppercase text-gold-600 mt-1">Premium Silks</p>
            </div>
            <div className="loader-ring w-7 h-7 mt-2" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
