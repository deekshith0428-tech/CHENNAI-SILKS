import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const collectionLinks = [
  'Kanchipuram Silk',
  'Bridal Sarees',
  'Fancy Sarees',
  'Soft Silk',
  'Lehengas',
  "Men's Wear",
];

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-8 relative overflow-hidden">
      {/* Gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-gold-700/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-500 to-gold-700 flex items-center justify-center">
                <span className="font-playfair text-white text-lg font-bold">C</span>
              </div>
              <div>
                <p className="font-playfair text-lg font-bold text-gold-500">Chennai Silk House</p>
                <p className="text-[10px] tracking-[0.25em] uppercase text-gold-600/80 font-poppins">Premium Silks</p>
              </div>
            </div>
            <p className="font-poppins text-sm text-gray-400 leading-relaxed mb-4">
              Tradition woven with elegance. Premium Kanchipuram silks, bridal collections & designer sarees since generations.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full glass-dark flex items-center justify-center text-gold-500 hover:bg-gold-700 hover:text-white transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair text-lg font-bold text-gold-500 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="font-poppins text-sm text-gray-400 hover:text-gold-500 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-playfair text-lg font-bold text-gold-500 mb-5">Collections</h4>
            <ul className="space-y-3">
              {collectionLinks.map((l) => (
                <li key={l}>
                  <a href="#collections" className="font-poppins text-sm text-gray-400 hover:text-gold-500 transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-playfair text-lg font-bold text-gold-500 mb-5">Visit Us</h4>
            <p className="font-poppins text-sm text-gray-400 leading-relaxed mb-2">
              Bongul Bazar Road,<br />
              Kurnool, Andhra Pradesh
            </p>
            <a href="tel:+918500000000" className="font-poppins text-sm text-gold-500 hover:text-gold-400 transition-colors block mb-1">
              +91 85000 00000
            </a>
            <p className="font-poppins text-sm text-gray-400">Mon - Sun: 10am - 9pm</p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gold-700/40 to-transparent mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-poppins text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Chennai Silk House. All rights reserved.
          </p>
          <p className="font-poppins text-xs text-gray-500">
            Crafted with <span className="text-gold-500">elegance</span> for the discerning.
          </p>
        </div>
      </div>
    </footer>
  );
}
