import React, { useState, useEffect } from 'react';
import Section from '../components/Section';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    text: "The atmosphere here is unlike any other. It's my daily sanctuary for coffee and contemplation. Every visit feels like a new discovery of flavors.",
    author: "Eleanor Vance",
    role: "Architect"
  },
  {
    text: "Exquisite roasts and even better service. The Gold Latte is a true masterpiece of flavors, perfectly balanced and beautifully presented.",
    author: "Julian Thorne",
    role: "Food Critic"
  },
  {
    text: "A perfect blend of industrial aesthetic and warm hospitality. Best workspace in the city with the most inspiring atmosphere I've found.",
    author: "Sarah Jenkins",
    role: "Digital Nomad"
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Section id="testimonials" className="bg-espresso text-beige-light overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.02] pointer-events-none select-none">
        <span className="font-heading text-[30vw] leading-none whitespace-nowrap">LUXE CAFÉ</span>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <Quote className="text-tan mx-auto mb-16 opacity-30" size={64} strokeWidth={1} />
        </motion.div>
        
        <div className="relative min-h-[400px] md:min-h-[300px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center space-y-12"
            >
              <p className="text-2xl md:text-4xl font-body italic leading-[1.4] text-balance px-4 md:px-12">
                "{reviews[current].text}"
              </p>
              
              <div className="space-y-4">
                <motion.div 
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="w-12 h-[1px] bg-tan mx-auto"
                />
                <div className="space-y-1">
                  <h4 className="font-heading text-2xl text-tan tracking-[0.3em]">{reviews[current].author}</h4>
                  <p className="font-sans text-[10px] uppercase tracking-[0.5em] text-white/30">{reviews[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-4 mt-16">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="group py-4"
            >
              <div className={`h-[2px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                current === i ? 'w-12 bg-tan' : 'w-6 bg-white/10 group-hover:bg-white/30'
              }`} />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;
