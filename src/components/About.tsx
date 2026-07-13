import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Package, Crown, Tag, Award } from 'lucide-react';

const highlights = [
  { value: 1000, suffix: '+', label: 'Designs', icon: Package },
  { value: 100, suffix: '%', label: 'Bridal Specialists', icon: Crown },
  { value: 50, suffix: 'Yrs', label: 'Years of Trust', icon: Tag },
  { value: 10, suffix: 'K+', label: 'Happy Customers', icon: Award },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const inc = value / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += inc;
            if (current >= value) {
              setCount(value);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-cream-50 to-cream-100">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image — traditional Indian clothing boutique with colorful silk display */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden luxury-shadow">
              <img
                src="https://images.pexels.com/photos/35741386/pexels-photo-35741386.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Colorful traditional Indian silk sarees and ethnic wear displayed in Chennai Silk House boutique"
                loading="lazy"
                className="w-full h-[500px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gold-900/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 md:-right-6 glass rounded-2xl p-5 soft-shadow">
              <p className="font-playfair text-3xl font-bold text-gold-gradient">50+</p>
              <p className="font-poppins text-xs text-gray-600 tracking-wider uppercase">Years of Trust</p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold-700 font-poppins text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              About Us
            </p>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-800 mb-6">
              The <span className="text-gold-gradient">Chennai Silk House</span> Story
            </h2>
            <p className="font-poppins text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
              Serving customers with premium silk sarees, bridal collections and traditional wear. Offering authentic quality, timeless elegance and exceptional customer service.
            </p>
            <p className="font-poppins text-gray-500 leading-relaxed mb-8 text-sm">
              From the looms of Kanchipuram to the hands of discerning customers, every saree at Chennai Silk House carries a legacy of craftsmanship. We take pride in being a trusted name for generations, bringing you the finest silks with a personal touch.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="glass rounded-2xl p-4 flex items-center gap-3 soft-shadow"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-100 to-gold-200 flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-gold-700" />
                    </div>
                    <div>
                      <p className="font-playfair text-xl font-bold text-gray-800">
                        <Counter value={h.value} suffix={h.suffix} />
                      </p>
                      <p className="font-poppins text-[11px] text-gray-500 leading-tight">{h.label}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
