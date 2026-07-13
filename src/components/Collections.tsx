import { motion } from 'framer-motion';
import { Crown, Gem, Sparkles, Layers, Flower2, Scissors, UserCheck } from 'lucide-react';

const categories = [
  {
    title: 'Kanchipuram Silk Sarees',
    desc: 'Authentic handwoven silks from the temple town, crafted by master weavers with intricate zari work.',
    icon: Crown,
    img: 'https://images.pexels.com/photos/10317106/pexels-photo-10317106.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Close-up of authentic Kanchipuram silk saree with intricate traditional zari pattern',
  },
  {
    title: 'Bridal Sarees',
    desc: 'Exquisite bridal couture with rich zari borders and heirloom work for your most precious day.',
    icon: Gem,
    img: 'https://images.pexels.com/photos/37597721/pexels-photo-37597721.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Stunning Indian bride wearing premium traditional bridal saree',
  },
  {
    title: 'Fancy Sarees',
    desc: 'Contemporary designer sarees in vibrant colors and modern motifs for every celebration.',
    icon: Sparkles,
    img: 'https://images.pexels.com/photos/35399683/pexels-photo-35399683.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Elegant Indian woman in colorful fancy designer saree',
  },
  {
    title: 'Soft Silk',
    desc: 'Lightweight, lustrous soft silks in delicate weaves for effortless everyday elegance.',
    icon: Layers,
    img: 'https://images.pexels.com/photos/35108811/pexels-photo-35108811.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Elegant woman wearing luxurious pink soft silk saree with gold jewelry',
  },
  {
    title: 'Cotton Sarees',
    desc: 'Breathable handloom cottons in classic and contemporary motifs, comfortable all day.',
    icon: Flower2,
    img: 'https://images.pexels.com/photos/28706361/pexels-photo-28706361.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Indian woman in traditional cotton saree with elegant jewelry',
  },
  {
    title: 'Dress Materials',
    desc: 'Premium unstitched fabrics in rich textures — for designs as unique as you are.',
    icon: Scissors,
    img: 'https://images.pexels.com/photos/34375574/pexels-photo-34375574.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Colorful premium dress material fabric rolls in textile shop',
  },
  {
    title: 'Lehengas',
    desc: 'Opulent lehengas with hand embroidery, mirror work and sequins for bridal grandeur.',
    icon: Gem,
    img: 'https://images.pexels.com/photos/28604241/pexels-photo-28604241.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Indian bride in traditional red bridal lehenga choli outdoors',
  },
  {
    title: "Men's Traditional Wear",
    desc: 'Sherwanis, kurtas and silk dhotis crafted for the distinguished gentleman.',
    icon: UserCheck,
    img: 'https://images.pexels.com/photos/37070397/pexels-photo-37070397.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Traditional Indian groom in red turban and white sherwani',
  },
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 md:py-32 bg-cream-50">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold-700 font-poppins text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Our Collections
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Curated <span className="text-gold-gradient">Collections</span>
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            Each piece is a celebration of heritage, woven with passion and curated for the connoisseur in you.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.1 }}
                className="group relative rounded-3xl overflow-hidden bg-white soft-shadow card-glow-hover transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute top-4 left-4 w-10 h-10 rounded-full glass flex items-center justify-center">
                    <Icon size={18} className="text-gold-700" />
                  </div>
                </div>
                {/* Content */}
                <div className="p-5">
                  <h3 className="font-playfair text-lg font-bold text-gray-800 mb-2 group-hover:text-gold-700 transition-colors">
                    {cat.title}
                  </h3>
                  <p className="font-poppins text-xs text-gray-500 leading-relaxed">{cat.desc}</p>
                </div>
                {/* Gold bottom border on hover */}
                <div className="h-1 w-0 group-hover:w-full bg-gradient-to-r from-gold-500 to-gold-700 transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
