import React from 'react';
import { Coffee, Instagram, Facebook, Twitter, MapPin, Clock, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-matte text-beige-light pt-32 pb-12 border-t border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-tan/5 blur-[120px] rounded-full -mt-48" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-24 mb-24">
          {/* Brand Info */}
          <div className="space-y-10">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-10 h-10 bg-tan/10 rounded-full flex items-center justify-center group-hover:bg-tan transition-colors duration-500">
                <Coffee className="text-tan group-hover:text-espresso transition-colors duration-500" size={20} />
              </div>
              <span className="font-heading text-2xl tracking-[0.3em]">LUXE CAFÉ</span>
            </motion.div>
            <p className="font-body text-beige-light/40 text-base leading-relaxed italic text-balance">
              "Crafting premium coffee experiences since 1998. Join us for a journey through the world's finest roasts in a cinematic atmosphere."
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Instagram size={18} />, href: "#" },
                { icon: <Facebook size={18} />, href: "#" },
                { icon: <Twitter size={18} />, href: "#" }
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href} 
                  whileHover={{ y: -5, backgroundColor: '#c5a059', color: '#1a0f0a', borderColor: '#c5a059' }}
                  className="w-11 h-11 border border-white/10 flex items-center justify-center transition-all duration-500"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-10">
            <h4 className="font-heading text-tan text-[10px] uppercase tracking-[0.5em] font-bold">Explore</h4>
            <ul className="space-y-5 font-sans text-[10px] uppercase tracking-[0.3em] text-beige-light/40">
              {['Our Story', 'The Menu', 'Gallery', 'Reservations'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="hover:text-tan hover:translate-x-2 transition-all duration-500 inline-block">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-10">
            <h4 className="font-heading text-tan text-[10px] uppercase tracking-[0.5em] font-bold">Contact</h4>
            <ul className="space-y-8">
              <li className="flex gap-5 group">
                <MapPin size={18} className="text-tan shrink-0 group-hover:scale-110 transition-transform duration-500" />
                <span className="font-body text-sm text-beige-light/50 group-hover:text-beige-light transition-colors duration-500 leading-relaxed">123 Artisan Street, <br />Coffee District, NY 10001</span>
              </li>
              <li className="flex gap-5 group">
                <Phone size={18} className="text-tan shrink-0 group-hover:scale-110 transition-transform duration-500" />
                <span className="font-body text-sm text-beige-light/50 group-hover:text-beige-light transition-colors duration-500">+1 (234) 567-890</span>
              </li>
              <li className="flex gap-5 group">
                <Clock size={18} className="text-tan shrink-0 group-hover:scale-110 transition-transform duration-500" />
                <span className="font-body text-sm text-beige-light/50 group-hover:text-beige-light transition-colors duration-500">Mon-Sun: 08:00 - 22:00</span>
              </li>
            </ul>
          </div>

          {/* Instagram Feed Preview */}
          <div className="space-y-10">
            <h4 className="font-heading text-tan text-[10px] uppercase tracking-[0.5em] font-bold">@LuxeCafe</h4>
            <div className="grid grid-cols-3 gap-3">
              {[
                "1509042239860-f550ce710b93",
                "1511920170033-f8396924c348",
                "1514432324607-a09d9b4aefdd",
                "1525648199074-cee30ba79a4a",
                "1497935586351-b67a49e012bf",
                "1442512595331-e89e73853f31"
              ].map((id, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ scale: 0.95 }}
                  className="aspect-square bg-white/5 overflow-hidden group cursor-pointer"
                >
                  <img 
                    src={`https://images.unsplash.com/photo-${id}?q=80&w=200&auto=format&fit=crop`} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
                    alt="instagram" 
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-sans text-[9px] uppercase tracking-[0.4em] text-beige-light/20">
            &copy; 2026 LUXE CAFÉ. Crafted with passion by artisan roasters.
          </p>
          <div className="flex gap-10 font-sans text-[9px] uppercase tracking-[0.4em] text-beige-light/20">
            <a href="#" className="hover:text-tan transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-tan transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
