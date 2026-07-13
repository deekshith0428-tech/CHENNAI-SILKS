import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Navigation } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-cream-50">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-gold-700 font-poppins text-sm tracking-[0.3em] uppercase mb-4 font-medium">
            Visit Us
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Come <span className="text-gold-gradient">Experience</span> Luxury
          </h2>
          <p className="font-poppins text-gray-500 max-w-xl mx-auto text-sm md:text-base">
            Step into our showroom and let our consultants guide you through our exquisite collections.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-6"
        >
          {/* Contact Card */}
          <div className="glass rounded-3xl p-8 md:p-10 luxury-shadow">
            <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>

            {/* Address */}
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gold-100 to-gold-200 flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-gold-700" />
              </div>
              <div>
                <p className="font-poppins text-xs text-gold-600 tracking-wider uppercase mb-1">Address</p>
                <p className="font-poppins text-sm text-gray-700 leading-relaxed">
                  Bongul Bazar Road,<br />
                  Kurnool,<br />
                  Andhra Pradesh
                </p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Radhakrishna+Talkies+Line+Nehru+Road+Kurnool+Andhra+Pradesh+518001"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl glass border border-gold-300 text-gold-700 font-poppins text-sm font-semibold hover:bg-gold-100 hover:scale-[1.02] transition-all"
              >
                <Navigation size={18} />
                Google Maps Directions
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-3xl overflow-hidden luxury-shadow min-h-[400px]">
            <iframe
              title="Chennai Silk House Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1141.1900445883605!2d78.04949156568506!3d15.830798655720248!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5e763920416a3%3A0x7ae8bbc5563d8b37!2sChennai%20Silk%20House!5e0!3m2!1sen!2sin!4v1783958915658!5m2!1sen!2sin"
              className="w-full h-full min-h-[400px] border-0"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
