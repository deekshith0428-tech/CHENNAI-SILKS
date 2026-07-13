import { motion } from 'framer-motion';
import { ShoppingBag, MapPin, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background — Indian woman in golden saree, cinematic */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/33465761/pexels-photo-33465761.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Indian woman in golden silk saree"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream-50/75 via-cream-50/40 to-cream-50/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream-50/60 via-transparent to-cream-50/60" />
      </div>

      {/* Decorative gold accents */}
      <div className="absolute top-24 left-10 w-32 h-32 rounded-full bg-gold-300/20 blur-3xl" />
      <div className="absolute bottom-24 right-10 w-40 h-40 rounded-full bg-gold-400/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 text-center pt-20 pb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gold-700 font-poppins text-sm md:text-base tracking-[0.3em] uppercase mb-6 font-medium"
        >
          Since Generations
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-800 leading-tight mb-6"
        >
          Tradition Woven
          <br />
          with <span className="shimmer-text">Elegance</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-poppins text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Discover Premium Kanchipuram Silks, Bridal Collections & Designer Sarees Since Generations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#collections"
            className="group flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 to-gold-700 text-white font-poppins text-sm font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            <ShoppingBag size={18} />
            Shop Collection
          </a>
          <a
            href="#contact"
            className="group flex items-center gap-2 px-8 py-4 rounded-full glass border border-gold-300 text-gold-700 font-poppins text-sm font-semibold hover:bg-gold-100 hover:scale-105 transition-all"
          >
            <MapPin size={18} />
            Visit Showroom
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="flex flex-col items-center gap-1 text-gold-700"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase font-poppins">Scroll</span>
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
