import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import leafImage from '../../assets/331b91e4dc5f72d640fbd0457651f1a50af832db.png';

const quotes = [
  { text: "Self Healing is just like giving panadol to the plant", author: "Nazri Salleh" },
  { text: "The impossible would become possible if you try hard enough", author: "Ain Kaisah" },
  { text: "Relax, chill, plant some berries", author: "Amirul Haz" }
];

export function QuotesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % quotes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center h-full p-6 sm:p-8 lg:p-10 overflow-hidden">
      {/* Leaf background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={leafImage} 
          alt="Tropical leaves pattern" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/65 via-emerald-950/60 to-teal-900/65"></div>
      </div>

      {/* Quotes */}
      <div className="relative z-10 w-full max-w-lg">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <blockquote className="mb-5">
              <p className="text-lg sm:text-xl text-white italic leading-relaxed drop-shadow-lg">
                "{quotes[currentIndex].text}"
              </p>
            </blockquote>
            
            <p className="text-emerald-200 text-sm drop-shadow-md">
              — {quotes[currentIndex].author}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Progress indicators */}
        <div className="flex justify-center gap-2 mt-8 sm:mt-10">
          {quotes.map((_, idx) => (
            <motion.button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'bg-white w-12' : 'bg-white/40 w-6'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}