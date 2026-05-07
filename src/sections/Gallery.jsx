import React from 'react';
import Section from '../components/Section';
import { motion } from 'framer-motion';

const images = [
  { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop", size: "tall" },
  { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1974&auto=format&fit=crop", size: "square" },
  { src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1974&auto=format&fit=crop", size: "tall" },
  { src: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop", size: "square" },
  { src: "https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?q=80&w=2070&auto=format&fit=crop", size: "tall" },
  { src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop", size: "square" },
];

const Gallery = () => {
  return (
    <Section id="gallery" className="bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-sans text-tan text-[10px] uppercase tracking-[0.6em] block mb-6 font-bold"
          >
            Visual Story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl text-espresso tracking-tight"
          >
            The Ambience
          </motion.h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative group overflow-hidden break-inside-avoid shadow-2xl"
            >
              <div className="absolute inset-0 bg-espresso/60 opacity-0 group-hover:opacity-100 transition-all duration-700 z-10 flex items-center justify-center p-12 text-center">
                <div className="space-y-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                  <span className="font-sans text-white text-[10px] uppercase tracking-[0.4em] border-b border-tan pb-2 block">Luxe Experience</span>
                  <p className="font-body text-white/70 text-sm italic">"Capturing the essence of artisan craft and urban elegance."</p>
                </div>
              </div>
              
              <motion.img
                src={img.src}
                alt={`Café scene ${index + 1}`}
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-24 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="font-sans text-[10px] uppercase tracking-[0.4em] text-espresso border-b border-espresso pb-2 hover:text-tan hover:border-tan transition-all duration-500"
          >
            Follow our journey @luxecafe
          </motion.button>
        </motion.div>
      </div>
    </Section>
  );
};

export default Gallery;
