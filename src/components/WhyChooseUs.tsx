import { motion } from 'framer-motion';
import { Award, BadgeCheck, Crown, Gem, HeartHandshake, Sparkles } from 'lucide-react';

const features = [
  { title: 'Premium Quality Fabrics', desc: 'Only the finest silks and materials, sourced from trusted weavers.', icon: Award },
  { title: 'Authentic Silk Collection', desc: 'Certified pure silk with government-approved silk marks.', icon: BadgeCheck },
  { title: 'Bridal Specialists', desc: 'Dedicated bridal consultants for your once-in-a-lifetime day.', icon: Crown },
  { title: 'Affordable Luxury', desc: 'Luxury that respects your budget without compromising quality.', icon: Gem },
  { title: 'Trusted by Thousands', desc: 'A legacy of trust built over generations of happy customers.', icon: HeartHandshake },
  { title: 'Latest Designs', desc: 'Fresh collections updated regularly with the latest trends.', icon: Sparkles },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-cream-100 to-cream-50 relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-gold-200/30 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gold-300/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold-700 font-poppins text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Why Choose Us
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            The <span className="text-gold-gradient">Chennai Silk House</span> Promise
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            Six pillars that make us the most trusted name in premium silks.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                className="group glass rounded-3xl p-8 soft-shadow hover:luxury-shadow transition-all duration-500 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-100 to-gold-200 flex items-center justify-center group-hover:from-gold-500 group-hover:to-gold-700 transition-all duration-500">
                    <Icon size={24} className="text-gold-700 group-hover:text-white transition-colors duration-500" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-gray-800 mb-2 group-hover:text-gold-700 transition-colors">
                      {f.title}
                    </h3>
                    <p className="font-poppins text-sm text-gray-500 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
