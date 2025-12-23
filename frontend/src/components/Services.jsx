import React from 'react';
import { Feather, Grid3x3, Scissors, Check } from 'lucide-react';
import { services } from '../mock';

const iconMap = {
  'feather-alt': Feather,
  'th-large': Grid3x3,
  'cut': Scissors,
};

const Services = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-[#d4af37] mb-8">
            <span className="relative inline-block">
              Our Services
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37]"></div>
            </span>
          </h2>
          <p className="text-xl text-[#b8b8b8] max-w-3xl mx-auto">
            Premium textile design services with transparent Indian pricing and exceptional quality
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="group relative"
                style={{
                  animation: 'fadeIn 0.8s ease-out forwards',
                  animationDelay: `${index * 0.2}s`,
                  opacity: 0,
                }}
              >
                <div className="relative h-full rounded-3xl p-8 bg-black/40 backdrop-blur-md border border-[#d4af37]/20 overflow-hidden transition-all duration-700 hover:border-[#d4af37]/60 hover:bg-black/60 hover:scale-105 hover:shadow-2xl hover:shadow-[#d4af37]/30">
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                  {/* Icon */}
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center mb-6 mx-auto shadow-lg shadow-[#d4af37]/50 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Icon className="w-10 h-10 text-black" />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-playfair font-semibold text-[#d4af37] mb-4 text-center group-hover:text-[#f5e6a4] transition-colors duration-500">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#b8b8b8] mb-8 text-center text-lg leading-relaxed group-hover:text-white transition-colors duration-500">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-4 mb-10">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center group/item">
                        <div className="w-8 h-8 rounded-full bg-[#d4af37]/20 flex items-center justify-center mr-4 group-hover/item:bg-[#d4af37] transition-all duration-300 group-hover/item:scale-110">
                          <Check className="w-4 h-4 text-[#d4af37] group-hover/item:text-black transition-colors duration-300" />
                        </div>
                        <span className="text-[#b8b8b8] group-hover/item:text-white transition-colors duration-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="text-center relative z-10">
                    {service.price.includes('Custom') ? (
                      <span className="inline-flex items-center px-6 py-3 bg-[#d4af37]/10 text-[#d4af37] rounded-full text-lg font-bold border border-[#d4af37]/30 hover:bg-[#d4af37]/20 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#d4af37]/50">
                        {service.price}
                      </span>
                    ) : (
                      <span className="inline-block px-6 py-3 bg-[#d4af37] text-black rounded-full text-lg font-bold group-hover:bg-[#f5e6a4] transition-all duration-300 group-hover:shadow-lg group-hover:shadow-[#d4af37]/50">
                        {service.price}
                      </span>
                    )}
                  </div>

                  {/* Corner decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-[#d4af37]/20 to-transparent rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(30px);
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

export default Services;