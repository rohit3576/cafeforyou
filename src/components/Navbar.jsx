import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Menu, X } from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Our Story', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Reservations', href: '#reservations' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 767px)');

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 36);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-[background-color,padding,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isScrolled
          ? `${isMobile ? 'bg-espresso/94' : 'bg-espresso/82 backdrop-blur-md'} py-3 md:py-4 border-b border-white/5`
          : 'bg-transparent py-5 md:py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 flex justify-between items-center">
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 bg-tan/10 rounded-full flex items-center justify-center group-hover:bg-tan/20 transition-colors duration-300">
            <Coffee className="text-tan group-hover:scale-110 transition-transform duration-300" size={22} />
          </div>
          <span className="font-heading text-lg md:text-2xl tracking-[0.22em] md:tracking-[0.3em] text-white">LUXE CAFE</span>
        </motion.a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.06, duration: 0.5 }}
              className="font-sans text-[10px] uppercase tracking-[0.3em] text-beige-light/70 hover:text-tan transition-colors relative group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-tan transition-transform duration-300 origin-left scale-x-0 group-hover:scale-x-100 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.45 }}
            whileHover={{ scale: 1.04, backgroundColor: 'rgba(197, 160, 89, 1)', color: '#1a0f0a' }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-2.5 border border-tan/50 text-tan font-sans text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-300"
          >
            Book Table
          </motion.button>
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden text-white w-11 h-11 flex items-center justify-center rounded-full bg-white/5"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          whileTap={{ scale: 0.94 }}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </motion.button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28 }}
            className="md:hidden fixed inset-x-0 top-[64px] bg-espresso/96 border-b border-white/10"
          >
            <div className="flex flex-col items-center py-9 gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-sans text-xs uppercase tracking-[0.28em] text-beige-light hover:text-tan transition-colors py-2"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.25 }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-4 border border-tan text-tan font-sans text-xs uppercase tracking-[0.28em] font-bold mt-2 min-h-12"
              >
                Book Table
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
