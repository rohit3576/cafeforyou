import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Steam from '../components/Steam';
import { useMediaQuery } from '../hooks/useMediaQuery';

const HERO_SRCSET = [
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=70&w=640&fm=webp&auto=format&fit=crop 640w',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=72&w=900&fm=webp&auto=format&fit=crop 900w',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1800&fm=webp&auto=format&fit=crop 1800w',
].join(', ');

const Hero = () => {
  const { scrollY } = useScroll();
  const isMobile = useMediaQuery('(max-width: 767px)');
  const reduceMotion = useReducedMotion();
  const keepStill = isMobile || reduceMotion;
  const bgY = useTransform(scrollY, [0, 500], [0, keepStill ? 0 : 120]);
  const bgScale = useTransform(scrollY, [0, 500], [1, keepStill ? 1 : 1.06]);
  const heroImage = keepStill
    ? 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=72&w=900&fm=webp&auto=format&fit=crop'
    : 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1800&fm=webp&auto=format&fit=crop';

  return (
    <section id="home" className="hero-section relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-espresso">
      <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0 z-0 hero-bg-layer">
        <div className="absolute inset-0 cinematic-overlay z-10" />
        <img
          src={heroImage}
          srcSet={HERO_SRCSET}
          sizes="100vw"
          alt="Luxury Cafe Interior"
          className={`hero-media w-full h-full object-cover ${keepStill ? '' : 'animate-slow-zoom'}`}
          fetchPriority="high"
          decoding="async"
        />
      </motion.div>

      <div className="relative z-20 text-center px-5 sm:px-6 max-w-5xl pt-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: isMobile ? 0.6 : 1.1, ease: 'easeOut' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: isMobile ? 0.55 : 0.9, delay: isMobile ? 0.12 : 0.35 }}
            className="flex flex-col items-center"
          >
            <span className="font-sans text-tan text-[10px] md:text-xs uppercase tracking-[0.32em] md:tracking-[0.6em] mb-6 md:mb-8 block font-bold">
              Est. 1998 - Artisan Roasters
            </span>

            <div className="relative">
              {!keepStill && <Steam />}
              <h1 className="text-[clamp(3.7rem,18vw,6.4rem)] md:text-8xl lg:text-9xl text-white mb-8 md:mb-10 leading-[0.88] tracking-normal md:tracking-tight text-balance">
                Crafted Coffee <br />
                <span className="text-tan italic font-body lowercase tracking-normal">Experience</span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: isMobile ? 0.28 : 0.8, duration: isMobile ? 0.5 : 0.9 }}
              className="font-body text-beige-light text-base sm:text-lg md:text-2xl max-w-2xl mx-auto mb-10 md:mb-16 leading-relaxed italic text-balance"
            >
              "A symphony of aroma and atmosphere, where every cup tells a story of heritage and passion."
            </motion.p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="premium-button bg-tan text-espresso border-tan group w-full sm:w-auto"
              >
                <span className="relative z-10">Explore Menu</span>
                <div className="premium-button-fill bg-white" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="premium-button border-white/30 text-white hover:border-white group w-full sm:w-auto"
              >
                <span className="relative z-10">Reserve Table</span>
                <div className="premium-button-fill bg-white" />
                <style dangerouslySetInnerHTML={{ __html: `.group:hover span { color: #1a0f0a; }` }} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
