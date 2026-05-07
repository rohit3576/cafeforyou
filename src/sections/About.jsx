import React, { useRef } from 'react';
import Section from '../components/Section';
import { motion, useScroll, useTransform } from 'framer-motion';

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);

  return (
    <Section id="about" className="bg-beige-light overflow-hidden">
      <div ref={containerRef} className="relative grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
        <motion.div style={{ scale }} className="relative group">
          <div className="absolute -inset-6 border border-tan/20 translate-x-6 translate-y-6 -z-10 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-700" />
          <motion.div
            initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[4/5] overflow-hidden shadow-2xl"
          >
            <motion.img
              style={{ y }}
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop"
              alt="Café Atmosphere"
              className="w-full h-[120%] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
          <div className="absolute bottom-10 -right-10 bg-espresso p-8 shadow-2xl hidden md:block">
            <span className="font-heading text-4xl text-tan leading-none">25+</span>
            <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-white/50 mt-2">Years of Excellence</p>
          </div>
        </motion.div>

        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-6"
          >
            <span className="font-sans text-tan text-[10px] uppercase tracking-[0.5em] block font-bold">Our Heritage</span>
            <h2 className="text-5xl md:text-7xl text-espresso leading-[0.9] text-balance">
              Where Modern <br /> Meets <span className="italic font-body lowercase tracking-normal text-tan">Tradition</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="space-y-8"
          >
            <p className="font-body text-espresso/80 text-xl leading-relaxed italic text-balance">
              "Founded in the heart of the city, Luxe Café was born from a simple desire: to create a space where the art of coffee roasting meets contemporary elegance."
            </p>
            <p className="font-body text-espresso/60 text-base leading-relaxed text-balance">
              Our beans are sourced directly from sustainable farms across three continents, then roasted in small batches to preserve their unique character. Whether you're here for a quiet morning brew or a lively afternoon catch-up, we provide the perfect backdrop for your daily rituals.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="grid grid-cols-2 gap-12 pt-12 border-t border-tan/20"
          >
            <div className="space-y-3">
              <h4 className="font-heading text-2xl text-espresso">Artisan Roasts</h4>
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-espresso/50">Hand-selected beans from Ethiopia & Brazil</p>
            </div>
            <div className="space-y-3">
              <h4 className="font-heading text-2xl text-espresso">Urban Oasis</h4>
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-espresso/50">Curated industrial-chic atmosphere</p>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ x: 15 }}
            className="flex items-center gap-6 text-tan font-sans text-[10px] uppercase tracking-[0.4em] font-bold pt-8 group transition-all duration-500"
          >
            Explore Our Story
            <span className="w-16 h-[1px] bg-tan group-hover:w-24 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
          </motion.button>
        </div>
      </div>
    </Section>
  );
};

export default About;
