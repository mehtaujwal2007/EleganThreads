import React, { useState } from 'react';
import { Award, History, IndianRupee } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-[#d4af37] mb-8">
            <span className="relative inline-block">
              About Sunil Dabhi
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37]"></div>
            </span>
          </h2>
          <p className="text-xl text-[#b8b8b8] max-w-3xl mx-auto">
            Master designer with over <span className="text-[#d4af37] font-semibold">15 years</span> of expertise in luxury embroidery and jacquard design
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div className="relative group">
            <div className="rounded-3xl overflow-hidden shadow-2xl relative">
              <div className="p-2 rounded-3xl bg-gradient-to-br from-[#d4af37]/20 via-transparent to-[#d4af37]/10">
                <div className="image-zoom-container">
                  <div className="w-full h-[500px] bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-2xl flex items-center justify-center image-zoom">
                    <div className="text-center">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-[#d4af37]/50">
                        <svg className="w-16 h-16 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-[#d4af37] text-2xl font-playfair font-bold mb-2">Sunil Dabhi</p>
                      <p className="text-[#b8b8b8] text-lg">Master Designer</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] rounded-full flex items-center justify-center animate-float shadow-2xl shadow-[#d4af37]/50">
                <Award className="w-10 h-10 text-black" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] rounded-full flex items-center justify-center animate-float shadow-2xl shadow-[#d4af37]/50" style={{ animationDelay: '2s' }}>
                <svg className="w-8 h-8 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <h3 className="text-4xl font-playfair font-semibold text-[#d4af37]">
              Master of Textile Arts
            </h3>

            <p className="text-[#b8b8b8] text-lg leading-relaxed">
              With a passion for textile artistry that spans over 15 years, Sunil Dabhi has established himself as a leading figure in luxury embroidery and jacquard design. His work combines traditional Indian techniques with contemporary aesthetics, creating timeless pieces that tell stories through threads.
            </p>

            <div className="space-y-6">
              <div className="cinematic-card flex items-start space-x-4 p-5 rounded-xl bg-black/40 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-all duration-500">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#d4af37]/50">
                  <Award className="w-7 h-7 text-black" />
                </div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-white text-lg mb-2">Award-Winning Designs</h4>
                  <p className="text-[#b8b8b8]">Recognized internationally for innovative textile patterns and craftsmanship excellence</p>
                </div>
              </div>

              <div className="cinematic-card flex items-start space-x-4 p-5 rounded-xl bg-black/40 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-all duration-500">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#d4af37]/50">
                  <History className="w-7 h-7 text-black" />
                </div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-white text-lg mb-2">Heritage Techniques</h4>
                  <p className="text-[#b8b8b8]">Preserving ancient Indian embroidery methods while innovating for modern applications</p>
                </div>
              </div>

              <div className="cinematic-card flex items-start space-x-4 p-5 rounded-xl bg-black/40 backdrop-blur-md border border-[#d4af37]/20 hover:border-[#d4af37]/50 transition-all duration-500">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f5e6a4] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#d4af37]/50">
                  <IndianRupee className="w-7 h-7 text-black" />
                </div>
                <div className="relative z-10">
                  <h4 className="font-semibold text-white text-lg mb-2">Indian Pricing</h4>
                  <p className="text-[#b8b8b8]">Competitive pricing in Indian Rupees with transparent costing for local clients</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <a href="#contact" className="inline-flex items-center text-[#d4af37] hover:text-[#f5e6a4] transition-colors duration-300 group text-lg font-semibold">
                <span className="mr-3">Collaborate with Sunil</span>
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;