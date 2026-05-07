import Section from '../components/Section';
import { motion } from 'framer-motion';
import { menuData } from '../data/menu';

const Menu = () => {
  return (
    <Section id="menu" className="bg-espresso text-beige-light overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[360px] h-[360px] bg-tan/5 rounded-full -mr-48 -mt-48 hidden md:block" />
      <div className="absolute bottom-0 left-0 w-[360px] h-[360px] bg-tan/5 rounded-full -ml-48 -mb-48 hidden md:block" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-sans text-tan text-[10px] uppercase tracking-[0.36em] md:tracking-[0.6em] block mb-6 font-bold"
          >
            The Selection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl text-white tracking-normal md:tracking-tight"
          >
            Curated Menu
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="w-24 h-[1px] bg-tan mx-auto mt-8 md:mt-10"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-32">
          {/* Coffee Selection */}
          <div className="space-y-10 md:space-y-16">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-3xl font-heading text-tan flex items-center gap-4 md:gap-6"
            >
              <span className="text-white/20 text-sm font-sans tracking-[0.4em]">01.</span>
              <span>Coffee Roasts</span>
              <span className="flex-1 h-[1px] bg-white/5" />
            </motion.h3>
            
            <div className="space-y-9 md:space-y-12">
              {menuData.coffee.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="group cursor-pointer"
                >
                  <div className="flex justify-between items-end gap-3 mb-3">
                    <h4 className="font-heading text-xl sm:text-2xl group-hover:text-tan transition-colors duration-300 tracking-wider">{item.name}</h4>
                    <div className="flex-1 border-b border-white/5 mx-4 mb-2 border-dotted group-hover:border-tan/30 transition-colors duration-500" />
                    <span className="font-sans text-tan text-sm font-bold tracking-widest">{item.price}</span>
                  </div>
                  <p className="font-body text-beige-light/45 text-sm sm:text-base italic group-hover:text-beige-light/65 transition-colors duration-300">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Desserts Selection */}
          <div className="space-y-10 md:space-y-16">
            <motion.h3
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-3xl font-heading text-tan flex items-center gap-4 md:gap-6"
            >
              <span className="text-white/20 text-sm font-sans tracking-[0.4em]">02.</span>
              <span>Sweet Delights</span>
              <span className="flex-1 h-[1px] bg-white/5" />
            </motion.h3>
            
            <div className="space-y-9 md:space-y-12">
              {menuData.desserts.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="group cursor-pointer"
                >
                  <div className="flex justify-between items-end gap-3 mb-3">
                    <h4 className="font-heading text-xl sm:text-2xl group-hover:text-tan transition-colors duration-300 tracking-wider">{item.name}</h4>
                    <div className="flex-1 border-b border-white/5 mx-4 mb-2 border-dotted group-hover:border-tan/30 transition-colors duration-500" />
                    <span className="font-sans text-tan text-sm font-bold tracking-widest">{item.price}</span>
                  </div>
                  <p className="font-body text-beige-light/45 text-sm sm:text-base italic group-hover:text-beige-light/65 transition-colors duration-300">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 md:mt-32 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="premium-button bg-transparent text-tan border-tan/30 hover:border-tan group px-8 sm:px-16 w-full sm:w-auto"
          >
            <span className="relative z-10">Download Full Menu (PDF)</span>
            <div className="premium-button-fill" />
            <style dangerouslySetInnerHTML={{ __html: `.group:hover span { color: #1a0f0a; }` }} />
          </motion.button>
        </motion.div>
      </div>
    </Section>
  );
};

export default Menu;
