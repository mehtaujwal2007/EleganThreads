import React, { useState, useEffect } from 'react';
import { Crown, Eye, Mail, ChevronDown } from 'lucide-react';
import { stats } from '../mock';

const Hero = () => {
  const [counters, setCounters] = useState({ years: 0, projects: 0, clients: 0 });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const timer = setInterval(() => {
      setCounters((prev) => ({
        years: Math.min(prev.years + Math.ceil(15 / steps), 15),
        projects: Math.min(prev.projects + Math.ceil(250 / steps), 250),
        clients: Math.min(prev.clients + Math.ceil(120 / steps), 120),
      }));
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden pt-24">
      {/* Animated background elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#d4af37] rounded-full opacity-5 blur-3xl animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#d4af37] rounded-full opacity-3 blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-6 py-20 text-center relative z-10">
        <div className="mb-12">
          {/* Logo with rotating elements */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37] flex items-center justify-center mx-auto mb-8 relative shadow-2xl shadow-[#d4af37]/50 animate-pulse">
            <div className="absolute inset-0 rounded-full animate-spin" style={{ animationDuration: '40s' }}>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#d4af37] rounded-full"></div>
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-[#d4af37] rounded-full"></div>
              <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#d4af37] rounded-full"></div>
              <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#d4af37] rounded-full"></div>
            </div>
            <Crown className="w-16 h-16 text-black relative z-10" />
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-playfair font-bold text-[#d4af37] mb-6">
            <span className="block animate-fade-in">Elegant</span>
            <span className="block bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37] bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
              Threads
            </span>
          </h1>

          <div className="relative inline-block mb-8">
            <p className="text-2xl md:text-3xl text-[#b8b8b8] inline-block">
              Premium Embroidery & <span className="text-[#d4af37] font-semibold">Jacquard</span> Designer
            </p>
            <div className="absolute -bottom-2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
          </div>

          <p className="text-xl text-[#b8b8b8] max-w-4xl mx-auto mb-12 leading-relaxed">
            Crafting luxury textile designs with <span className="text-[#d4af37]">precision</span>,
            <span className="text-[#d4af37]"> creativity</span>, and <span className="text-[#d4af37]">timeless elegance</span>.
            Experience the art of embroidery and jacquard weaving redefined through innovative techniques.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-20">
          <a
            href="#portfolio"
            className="group relative px-10 py-5 bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37] text-black font-bold rounded-full text-lg overflow-hidden hover:shadow-2xl hover:shadow-[#d4af37]/50 transition-all duration-500 hover:scale-105"
          >
            <span className="relative z-10 flex items-center">
              <Eye className="mr-3" size={24} />
              <span>Explore Designs</span>
            </span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
          </a>

          <a
            href="#contact"
            className="group relative px-10 py-5 border-2 border-[#d4af37] text-[#d4af37] font-bold rounded-full text-lg overflow-hidden hover:bg-[#d4af37] hover:text-black transition-all duration-500 hover:shadow-2xl hover:shadow-[#d4af37]/50 hover:scale-105"
          >
            <span className="relative z-10 flex items-center">
              <Mail className="mr-3" size={24} />
              <span>Start Project</span>
            </span>
          </a>
        </div>

        {/* Stats Counter */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center group hover:scale-110 transition-transform duration-500">
            <div className="text-5xl font-bold text-[#d4af37] mb-2">
              {counters.years}+
            </div>
            <p className="text-[#b8b8b8] group-hover:text-white transition-colors duration-300">
              Years Experience
            </p>
          </div>
          <div className="text-center group hover:scale-110 transition-transform duration-500">
            <div className="text-5xl font-bold text-[#d4af37] mb-2">
              {counters.projects}+
            </div>
            <p className="text-[#b8b8b8] group-hover:text-white transition-colors duration-300">
              Projects Completed
            </p>
          </div>
          <div className="text-center group hover:scale-110 transition-transform duration-500">
            <div className="text-5xl font-bold text-[#d4af37] mb-2">
              {counters.clients}+
            </div>
            <p className="text-[#b8b8b8] group-hover:text-white transition-colors duration-300">
              Happy Clients
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-[#d4af37] hover:text-[#f5e6a4] transition-colors duration-300">
          <ChevronDown size={48} />
        </a>
      </div>
    </section>
  );
};

export default Hero;