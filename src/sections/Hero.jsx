import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Steam from '../components/Steam';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-espresso">
      {/* Background Visual */}
      <motion.div style={{ y: y1, scale }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 cinematic-overlay z-10" />
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Café Interior"
          className="w-full h-full object-cover animate-slow-zoom"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex flex-col items-center"
          >
            <span className="font-sans text-tan text-[10px] md:text-xs uppercase tracking-[0.6em] mb-8 block font-bold">
              Est. 1998 — Artisan Roasters
            </span>
            
            <div className="relative">
              <Steam />
              <h1 className="text-6xl md:text-8xl lg:text-9xl text-white mb-10 leading-[0.9] tracking-tight text-balance">
                Crafted Coffee <br />
                <span className="text-tan italic font-body lowercase tracking-normal">Experience</span>
              </h1>
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1, duration: 1 }}
              className="font-body text-beige-light text-lg md:text-2xl max-w-2xl mx-auto mb-16 leading-relaxed italic text-balance"
            >
              "A symphony of aroma and atmosphere, where every cup tells a story of heritage and passion."
            </motion.p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="premium-button bg-tan text-espresso border-tan group"
              >
                <span className="relative z-10">Explore Menu</span>
                <div className="premium-button-fill bg-white" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="premium-button border-white/30 text-white hover:border-white group"
              >
                <span className="relative z-10">Reserve Table</span>
                <div className="premium-button-fill bg-white" />
                <style dangerouslySetInnerHTML={{ __html: `.group:hover span { color: #1a0f0a; }` }} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
      <div>
        
      </div>

      
    </section>
  );
};

export default Hero;
