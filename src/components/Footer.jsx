import { motion } from 'framer-motion';
import { Clock, Coffee, Facebook, Instagram, MapPin, Phone, Twitter } from 'lucide-react';

const instagramIds = [
  '1509042239860-f550ce710b93',
  '1511920170033-f8396924c348',
  '1514432324607-a09d9b4aefdd',
  '1525648199074-cee30ba79a4a',
  '1497935586351-b67a49e012bf',
  '1442512595331-e89e73853f31',
];

const Footer = () => {
  return (
    <footer className="bg-matte text-beige-light pt-20 md:pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[520px] h-[260px] bg-tan/5 rounded-full -mt-40 hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-20 md:mb-24">
          <div className="space-y-8 md:space-y-10">
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-10 h-10 bg-tan/10 rounded-full flex items-center justify-center group-hover:bg-tan transition-colors duration-300">
                <Coffee className="text-tan group-hover:text-espresso transition-colors duration-300" size={20} />
              </div>
              <span className="font-heading text-2xl tracking-[0.3em]">LUXE CAFE</span>
            </motion.div>
            <p className="font-body text-beige-light/45 text-base leading-relaxed italic text-balance">
              "Crafting premium coffee experiences since 1998. Join us for a journey through the world's finest roasts in a cinematic atmosphere."
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Instagram size={18} />, href: '#' },
                { icon: <Facebook size={18} />, href: '#' },
                { icon: <Twitter size={18} />, href: '#' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -4, backgroundColor: '#c5a059', color: '#1a0f0a', borderColor: '#c5a059' }}
                  whileTap={{ scale: 0.96 }}
                  className="w-11 h-11 border border-white/10 flex items-center justify-center transition-colors duration-300"
                  aria-label={`Social link ${i + 1}`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div className="space-y-8 md:space-y-10">
            <h4 className="font-heading text-tan text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold">Explore</h4>
            <ul className="space-y-5 font-sans text-[10px] uppercase tracking-[0.24em] md:tracking-[0.3em] text-beige-light/45">
              {[
                { label: 'Our Story', href: '#about' },
                { label: 'The Menu', href: '#menu' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Reservations', href: '#reservations' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-tan hover:translate-x-2 transition-transform duration-300 inline-block">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8 md:space-y-10">
            <h4 className="font-heading text-tan text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold">Contact</h4>
            <ul className="space-y-7 md:space-y-8">
              <li className="flex gap-5 group">
                <MapPin size={18} className="text-tan shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-body text-sm text-beige-light/55 group-hover:text-beige-light transition-colors duration-300 leading-relaxed">123 Artisan Street, <br />Coffee District, NY 10001</span>
              </li>
              <li className="flex gap-5 group">
                <Phone size={18} className="text-tan shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-body text-sm text-beige-light/55 group-hover:text-beige-light transition-colors duration-300">+1 (234) 567-890</span>
              </li>
              <li className="flex gap-5 group">
                <Clock size={18} className="text-tan shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="font-body text-sm text-beige-light/55 group-hover:text-beige-light transition-colors duration-300">Mon-Sun: 08:00 - 22:00</span>
              </li>
            </ul>
          </div>

          <div className="space-y-8 md:space-y-10">
            <h4 className="font-heading text-tan text-[10px] uppercase tracking-[0.4em] md:tracking-[0.5em] font-bold">@LuxeCafe</h4>
            <div className="grid grid-cols-3 gap-3">
              {instagramIds.map((id, i) => (
                <motion.div
                  key={id}
                  whileHover={{ scale: 0.97 }}
                  className="aspect-square bg-white/5 overflow-hidden group cursor-pointer"
                >
                  <img
                    src={`https://images.unsplash.com/photo-${id}?q=72&w=220&fm=webp&auto=format&fit=crop`}
                    className="w-full h-full object-cover md:grayscale md:group-hover:grayscale-0 transition-[filter,transform] duration-500 scale-105 md:group-hover:scale-100"
                    alt={`Cafe social preview ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-10 md:pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-sans text-[9px] uppercase tracking-[0.28em] md:tracking-[0.4em] text-beige-light/25 text-center md:text-left">
            &copy; 2026 LUXE CAFE. Crafted with passion by artisan roasters.
          </p>
          <div className="flex gap-6 md:gap-10 font-sans text-[9px] uppercase tracking-[0.28em] md:tracking-[0.4em] text-beige-light/25">
            <a href="#" className="hover:text-tan transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-tan transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
