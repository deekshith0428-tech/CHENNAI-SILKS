import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const images = [
  {
    src: 'https://images.pexels.com/photos/8887255/pexels-photo-8887255.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Two women browsing sarees in traditional Indian clothing boutique',
    caption: 'Customers Shopping',
  },
  {
    src: 'https://images.pexels.com/photos/31428829/pexels-photo-31428829.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'South Indian bride in traditional saree with gold jewelry',
    caption: 'Bridal Photography',
  },
  {
    src: 'https://images.pexels.com/photos/8886954/pexels-photo-8886954.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Women browsing traditional dresses in luxury saree showroom interior',
    caption: 'Our Showroom',
  },
  {
    src: 'https://images.pexels.com/photos/28382914/pexels-photo-28382914.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Traditional artisan weaving silk on handloom',
    caption: 'Silk Weaving',
  },
  {
    src: 'https://images.pexels.com/photos/7676347/pexels-photo-7676347.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Luxurious blue and gold silk fabric close-up texture',
    caption: 'Silk Close-up',
  },
  {
    src: 'https://images.pexels.com/photos/7920189/pexels-photo-7920189.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Two Indian women in vibrant colorful sarees at festival',
    caption: 'Festival Collection',
  },
  {
    src: 'https://images.pexels.com/photos/8886949/pexels-photo-8886949.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Premium traditional Indian ethnic wear display on racks in store',
    caption: 'Premium Shelves',
  },
  {
    src: 'https://images.pexels.com/photos/8886956/pexels-photo-8886956.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Woman examining premium red and gold silk fabric in luxury boutique',
    caption: 'Luxury Experience',
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-cream-50">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold-700 font-poppins text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Gallery
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Moments in <span className="text-gold-gradient">Silk</span>
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            A glimpse into our world of timeless weaves, bridal grandeur and treasured celebrations.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              onClick={() => setLightbox(i)}
              className="group relative rounded-2xl overflow-hidden soft-shadow cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-48 md:h-64 object-cover object-top group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors duration-500 flex flex-col items-center justify-center gap-2">
                <ZoomIn size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 drop-shadow-lg" />
                <span className="text-white font-poppins text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500 tracking-wider uppercase">
                  {img.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-5"
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full glass-dark flex items-center justify-center text-white hover:bg-gold-700 transition-colors z-10"
            >
              <X size={24} />
            </button>
            <div className="flex flex-col items-center gap-3" onClick={(e) => e.stopPropagation()}>
              <motion.img
                key={lightbox}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                className="max-w-full max-h-[80vh] rounded-2xl object-contain"
              />
              <p className="font-poppins text-xs text-gold-400 tracking-[0.25em] uppercase">
                {images[lightbox].caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
