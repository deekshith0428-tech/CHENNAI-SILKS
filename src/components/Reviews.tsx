import { Star } from 'lucide-react';

const reviews = [
  { name: 'Priya Sharma', text: 'Absolutely stunning collection! Found the perfect bridal saree for my wedding. The quality is unmatched.', rating: 5 },
  { name: 'Lakshmi Nair', text: 'Best silk showroom in the region. Authentic Kanchipuram silks at reasonable prices. Highly recommend!', rating: 5 },
  { name: 'Anjali Reddy', text: 'The staff is so helpful and knowledgeable. They helped me pick the perfect saree for my daughter wedding.', rating: 5 },
  { name: 'Deepika Iyer', text: 'Beautiful designs and premium quality. The soft silk collection is simply elegant and comfortable.', rating: 5 },
  { name: 'Sneha Patel', text: 'Visited for bridal shopping and was amazed by the variety. The lehengas are gorgeous and well-crafted.', rating: 5 },
  { name: 'Kavya Krishnan', text: 'Trusted brand for generations. My grandmother, mother and now I shop here. Always premium quality.', rating: 5 },
  { name: 'Meera Joshi', text: 'The men traditional wear section is fantastic. Got a beautiful sherwani for my son wedding.', rating: 5 },
  { name: 'Rohini Rao', text: 'Affordable luxury at its best. The cotton sarees are perfect for daily wear and so elegant.', rating: 5 },
];

function ReviewCard({ r }: { r: (typeof reviews)[0] }) {
  return (
    <div className="flex-shrink-0 w-[320px] mx-3 p-6 rounded-3xl glass card-glow card-glow-hover transition-all duration-500">
      <div className="flex items-center gap-1 mb-3">
        {Array.from({ length: r.rating }).map((_, i) => (
          <Star key={i} size={16} className="fill-gold-500 text-gold-500" />
        ))}
      </div>
      <p className="font-poppins text-sm text-gray-600 leading-relaxed mb-4 italic">"{r.text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 flex items-center justify-center text-white font-playfair font-bold">
          {r.name[0]}
        </div>
        <div>
          <p className="font-poppins text-sm font-semibold text-gray-800">{r.name}</p>
          <p className="font-poppins text-[10px] text-gold-600 tracking-wider uppercase">Verified Customer</p>
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const row = [...reviews, ...reviews];
  return (
    <section id="reviews" className="py-24 md:py-32 bg-gradient-to-b from-cream-100 to-cream-50 overflow-hidden">
      <div className="text-center mb-16 px-5">
        <p className="text-gold-700 font-poppins text-sm tracking-[0.3em] uppercase mb-4 font-medium">
          Customer Love
        </p>
        <h2 className="font-playfair text-3xl md:text-5xl font-bold text-gray-800 mb-4">
          What Our <span className="text-gold-gradient">Customers Say</span>
        </h2>
        <div className="flex items-center justify-center gap-2 mt-4">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={20} className="fill-gold-500 text-gold-500" />
            ))}
          </div>
          <span className="font-poppins text-sm text-gray-600 font-medium">4.9 / 5 from 2,000+ reviews</span>
        </div>
      </div>

      {/* Marquee - never stops */}
      <div className="relative">
        <div className="flex marquee-track" style={{ width: 'max-content' }}>
          <div className="flex animate-marquee" style={{ width: 'max-content' }}>
            {row.map((r, i) => (
              <ReviewCard key={i} r={r} />
            ))}
          </div>
        </div>
        {/* Fade edges */}
        <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-cream-100 to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-cream-50 to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}
