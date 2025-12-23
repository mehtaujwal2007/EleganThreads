import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { portfolioItems } from '../mock';

const Portfolio3D = () => {
  const [rotation, setRotation] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all');
  const [filteredItems, setFilteredItems] = useState(portfolioItems);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredItems(portfolioItems);
    } else {
      setFilteredItems(portfolioItems.filter(item => item.category === filter));
    }
  }, [filter]);

  const itemCount = filteredItems.length;
  const angleStep = 360 / itemCount;
  const radius = 400;

  const rotateLeft = () => {
    setRotation(rotation + angleStep);
  };

  const rotateRight = () => {
    setRotation(rotation - angleStep);
  };

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-playfair font-bold text-[#d4af37] mb-8">
            <span className="relative inline-block">
              Our Portfolio
              <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-[#d4af37] via-[#f5e6a4] to-[#d4af37]"></div>
            </span>
          </h2>
          <p className="text-xl text-[#b8b8b8] max-w-3xl mx-auto">
            A showcase of premium embroidery and jacquard creations that define luxury
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex rounded-full bg-black/40 backdrop-blur-md p-1 border border-[#d4af37]/20">
            {['all', 'embroidery', 'jacquard', 'bridal'].map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 capitalize ${
                  filter === category
                    ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/50'
                    : 'text-[#f0f0f0] hover:text-[#d4af37]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Ring Carousel */}
        <div className="relative" style={{ height: '600px', perspective: '1500px' }}>
          <div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              transformStyle: 'preserve-3d',
              transform: `rotateY(${rotation}deg)`,
              transition: 'transform 0.8s cubic-bezier(0.23, 1, 0.32, 1)',
            }}
          >
            {filteredItems.map((item, index) => {
              const angle = angleStep * index;
              const x = Math.sin((angle * Math.PI) / 180) * radius;
              const z = Math.cos((angle * Math.PI) / 180) * radius;

              return (
                <div
                  key={item.id}
                  className="absolute portfolio-card-3d"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${-angle}deg)`,
                    width: '280px',
                    height: '380px',
                  }}
                >
                  <div
                    className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl cursor-pointer group"
                    onClick={() => setSelectedItem(item)}
                    style={{
                      background: 'rgba(20, 20, 20, 0.6)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(212, 175, 55, 0.3)',
                      transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <h3 className="text-xl font-playfair font-semibold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[#d4af37] text-sm mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {item.description}
                      </p>
                      <span className="inline-block px-4 py-2 bg-[#d4af37] text-black rounded-full text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {item.price}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4 w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-0 group-hover:scale-100">
                      <Search className="w-5 h-5 text-black" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={rotateLeft}
            className="absolute left-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-black/60 backdrop-blur-md border border-[#d4af37]/30 rounded-full flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-[#d4af37]/50 z-10"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={rotateRight}
            className="absolute right-8 top-1/2 -translate-y-1/2 w-16 h-16 bg-black/60 backdrop-blur-md border border-[#d4af37]/30 rounded-full flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-black transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-[#d4af37]/50 z-10"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>

        {/* Instructions */}
        <div className="text-center mt-16">
          <p className="text-[#b8b8b8] text-sm mb-2">Use arrows to rotate • Click cards to view details</p>
        </div>
      </div>

      {/* Modal for Selected Item */}
      {selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="max-w-4xl w-full bg-black/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-[#d4af37]/30 shadow-2xl shadow-[#d4af37]/20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96 md:h-auto">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="inline-block px-4 py-1 bg-[#d4af37]/20 text-[#d4af37] rounded-full text-xs font-medium mb-4 w-fit capitalize">
                  {selectedItem.category}
                </span>
                <h3 className="text-4xl font-playfair font-bold text-white mb-4">
                  {selectedItem.title}
                </h3>
                <p className="text-[#b8b8b8] text-lg mb-6 leading-relaxed">
                  {selectedItem.description}
                </p>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-3xl font-bold text-[#d4af37]">
                    {selectedItem.price}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="w-full py-4 bg-[#d4af37] text-black font-bold rounded-full hover:bg-[#f5e6a4] transition-all duration-300 hover:shadow-lg hover:shadow-[#d4af37]/50"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio3D;