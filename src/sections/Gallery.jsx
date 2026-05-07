import Section from '../components/Section';
import { motion } from 'framer-motion';

const images = [
  { id: '1495474472287-4d71bcdd2085', size: 'tall' },
  { id: '1509042239860-f550ce710b93', size: 'square' },
  { id: '1511920170033-f8396924c348', size: 'tall' },
  { id: '1514432324607-a09d9b4aefdd', size: 'square' },
  { id: '1525648199074-cee30ba79a4a', size: 'tall' },
  { id: '1497935586351-b67a49e012bf', size: 'square' },
];

const imageUrl = (id, width, quality = 76) => (
  `https://images.unsplash.com/photo-${id}?q=${quality}&w=${width}&fm=webp&auto=format&fit=crop`
);

const Gallery = () => {
  return (
    <Section id="gallery" className="bg-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="font-sans text-tan text-[10px] uppercase tracking-[0.36em] md:tracking-[0.6em] block mb-6 font-bold"
          >
            Visual Story
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl text-espresso tracking-normal md:tracking-tight"
          >
            The Ambience
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
          {images.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className={`relative group overflow-hidden ${img.size === 'tall' ? 'aspect-[4/5]' : 'aspect-square'} md:shadow-xl`}
            >
              <div className="absolute inset-0 bg-espresso/60 opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center p-8 text-center">
                <div className="space-y-4 translate-y-3 md:group-hover:translate-y-0 transition-transform duration-300">
                  <span className="font-sans text-white text-[10px] uppercase tracking-[0.32em] border-b border-tan pb-2 block">Luxe Experience</span>
                  <p className="font-body text-white/75 text-sm italic">"Capturing the essence of artisan craft and urban elegance."</p>
                </div>
              </div>

              <img
                src={imageUrl(img.id, 720)}
                srcSet={`${imageUrl(img.id, 420, 72)} 420w, ${imageUrl(img.id, 720)} 720w, ${imageUrl(img.id, 1000, 80)} 1000w`}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                alt={`Cafe scene ${index + 1}`}
                className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 transition-[filter,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:scale-[1.04]"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="font-sans text-[10px] uppercase tracking-[0.28em] md:tracking-[0.4em] text-espresso border-b border-espresso pb-2 hover:text-tan hover:border-tan transition-colors duration-300 min-h-12"
          >
            Follow our journey @luxecafe
          </motion.button>
        </motion.div>
      </div>
    </Section>
  );
};

export default Gallery;
