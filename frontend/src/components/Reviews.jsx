import React from 'react';
import { Star } from 'lucide-react';
import { reviews } from '../mock';

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-[#d4af37] mb-8">
            <span className="relative inline-block">
              Client Reviews
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37]"></div>
            </span>
          </h2>
          <p className="text-xl text-[#b8b8b8] max-w-3xl mx-auto">
            Trusted by India's leading fashion houses and designers for exceptional craftsmanship
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className="cinematic-card group"
              style={{
                animation: 'fadeIn 0.8s ease-out forwards',
                animationDelay: `${index * 0.15}s`,
                opacity: 0,
              }}
            >
              <div className="relative h-full rounded-3xl p-8 bg-black/40 backdrop-blur-md border border-[#d4af37]/20 overflow-hidden hover:border-[#d4af37]/60 transition-all duration-700">
                {/* Profile Section */}
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center mr-5 shadow-lg shadow-[#d4af37]/50 group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xl mb-1 group-hover:text-[#d4af37] transition-colors duration-300">
                      {review.name}
                    </h4>
                    <p className="text-sm text-[#d4af37]">{review.role}</p>
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-[#b8b8b8] italic text-lg mb-6 leading-relaxed group-hover:text-white transition-colors duration-500 relative z-10">
                  "{review.review}"
                </p>

                {/* Rating */}
                <div className="flex text-[#d4af37] text-xl mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-current"
                      style={{
                        animation: 'fadeIn 0.5s ease-out forwards',
                        animationDelay: `${i * 0.1}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Project Info */}
                <div className="pt-6 border-t border-[#d4af37]/20 relative z-10">
                  <p className="text-sm text-[#b8b8b8] group-hover:text-white transition-colors duration-300">
                    Project: <span className="text-[#d4af37]">{review.project}</span>
                  </p>
                </div>

                {/* Decorative quote */}
                <div className="absolute top-4 right-4 text-[#d4af37]/10 text-8xl font-playfair font-bold group-hover:text-[#d4af37]/20 transition-colors duration-700">
                  "
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Reviews;