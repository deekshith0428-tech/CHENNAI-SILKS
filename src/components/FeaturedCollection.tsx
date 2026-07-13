import { motion } from 'framer-motion';

const items = [
  {
    img: 'https://images.pexels.com/photos/10317106/pexels-photo-10317106.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Royal Kanchipuram',
    tag: 'Kanchipuram Silk',
    span: 'row-span-2',
    alt: 'Authentic Kanchipuram silk saree with traditional zari weave close-up',
  },
  {
    img: 'https://images.pexels.com/photos/15181108/pexels-photo-15181108.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Bridal Couture',
    tag: 'Bridal',
    span: '',
    alt: 'Indian woman in traditional bridal saree dress',
  },
  {
    img: 'https://images.pexels.com/photos/35399683/pexels-photo-35399683.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Fancy Drape',
    tag: 'Designer',
    span: '',
    alt: 'Elegant Indian woman in colorful fancy designer saree',
  },
  {
    img: 'https://images.pexels.com/photos/36114639/pexels-photo-36114639.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Soft Silk Glow',
    tag: 'Soft Silk',
    span: 'row-span-2',
    alt: 'Portrait of elegant woman in green silk saree with gold jewelry',
  },
  {
    img: 'https://images.pexels.com/photos/27575174/pexels-photo-27575174.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Handloom Cotton',
    tag: 'Cotton',
    span: '',
    alt: 'Indian woman in traditional handloom saree with gold jewelry',
  },
  {
    img: 'https://images.pexels.com/photos/12634085/pexels-photo-12634085.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Festive Lehenga',
    tag: 'Lehenga',
    span: '',
    alt: 'Woman in red and white bridal lehenga dress',
  },
  {
    img: 'https://images.pexels.com/photos/36248986/pexels-photo-36248986.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Sherwani Royale',
    tag: "Men's Wear",
    span: '',
    alt: 'Elegant Indian groom in traditional sherwani and turban',
  },
];

export default function FeaturedCollection() {
  return (
    <section id="bridal" className="py-24 md:py-32 bg-cream-50">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold-700 font-poppins text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Featured Collection
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Signature <span className="text-gold-gradient">Pieces</span>
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            A handpicked selection of our most coveted drapes and ensembles.
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[200px] md:auto-rows-[250px] gap-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              className={`group relative rounded-2xl overflow-hidden soft-shadow cursor-pointer ${item.span}`}
            >
              <img
                src={item.img}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="inline-block px-3 py-1 rounded-full bg-gold-500/90 text-white text-[10px] font-poppins font-medium tracking-wider uppercase mb-2">
                  {item.tag}
                </span>
                <h3 className="font-playfair text-base md:text-lg font-bold text-white">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
