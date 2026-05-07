import { useRef } from 'react';
import Section from '../components/Section';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

const About = () => {
  const containerRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const still = isMobile || reduceMotion;
  const imageY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -70]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [still ? 1 : 0.92, 1]);

  return (
    <Section id="about" className="bg-beige-light overflow-hidden">
      <div ref={containerRef} className="relative grid lg:grid-cols-2 gap-16 lg:gap-32 items-center">
        <motion.div style={{ scale: imageScale }} className="relative group">
          <div className="absolute -inset-4 md:-inset-6 border border-tan/20 translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 -z-10 md:group-hover:translate-x-3 md:group-hover:translate-y-3 transition-transform duration-500" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[4/5] overflow-hidden md:shadow-2xl"
          >
            <motion.img
              style={{ y: imageY }}
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=76&w=900&fm=webp&auto=format&fit=crop"
              srcSet="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=72&w=640&fm=webp&auto=format&fit=crop 640w, https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=76&w=900&fm=webp&auto=format&fit=crop 900w, https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1400&fm=webp&auto=format&fit=crop 1400w"
              sizes="(min-width: 1024px) 42vw, 100vw"
              alt="Cafe Atmosphere"
              loading="lazy"
              decoding="async"
              className="w-full h-full md:h-[112%] object-cover md:grayscale md:hover:grayscale-0 transition-[filter,transform] duration-700"
            />
          </motion.div>
          <div className="absolute bottom-8 -right-4 lg:-right-10 bg-espresso p-6 lg:p-8 hidden md:block">
            <span className="font-heading text-4xl text-tan leading-none">25+</span>
            <p className="font-sans text-[9px] uppercase tracking-[0.3em] text-white/50 mt-2">Years of Excellence</p>
          </div>
        </motion.div>

        <div className="space-y-10 md:space-y-12">
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <span className="font-sans text-tan text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] block font-bold">Our Heritage</span>
            <h2 className="text-5xl md:text-7xl text-espresso leading-[0.9] text-balance">
              Where Modern <br /> Meets <span className="italic font-body lowercase tracking-normal text-tan">Tradition</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="space-y-7 md:space-y-8"
          >
            <p className="font-body text-espresso/80 text-lg md:text-xl leading-relaxed italic text-balance">
              "Founded in the heart of the city, Luxe Cafe was born from a simple desire: to create a space where the art of coffee roasting meets contemporary elegance."
            </p>
            <p className="font-body text-espresso/60 text-base leading-relaxed text-balance">
              Our beans are sourced directly from sustainable farms across three continents, then roasted in small batches to preserve their unique character. Whether you're here for a quiet morning brew or a lively afternoon catch-up, we provide the perfect backdrop for your daily rituals.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="grid sm:grid-cols-2 gap-8 md:gap-12 pt-10 md:pt-12 border-t border-tan/20"
          >
            <div className="space-y-3">
              <h4 className="font-heading text-2xl text-espresso">Artisan Roasts</h4>
              <p className="font-sans text-[10px] uppercase tracking-[0.18em] md:tracking-[0.2em] text-espresso/50">Hand-selected beans from Ethiopia & Brazil</p>
            </div>
            <div className="space-y-3">
              <h4 className="font-heading text-2xl text-espresso">Urban Oasis</h4>
              <p className="font-sans text-[10px] uppercase tracking-[0.18em] md:tracking-[0.2em] text-espresso/50">Curated industrial-chic atmosphere</p>
            </div>
          </motion.div>

          <motion.button
            whileHover={{ x: 10 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-5 md:gap-6 text-tan font-sans text-[10px] uppercase tracking-[0.28em] md:tracking-[0.4em] font-bold pt-4 md:pt-8 group transition-transform duration-300 min-h-12"
          >
            Explore Our Story
            <span className="w-12 md:w-16 h-[1px] bg-tan group-hover:w-20 md:group-hover:w-24 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
          </motion.button>
        </div>
      </div>
    </Section>
  );
};

export default About;
