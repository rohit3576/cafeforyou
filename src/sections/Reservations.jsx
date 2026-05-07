import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';

const Reservations = () => {
  return (
    <Section id="reservations" className="bg-tan relative py-24 md:py-32 overflow-hidden group">
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none md:group-hover:opacity-[0.11] transition-opacity duration-500">
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=72&w=900&fm=webp&auto=format&fit=crop"
          srcSet="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=70&w=640&fm=webp&auto=format&fit=crop 640w, https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=72&w=900&fm=webp&auto=format&fit=crop 900w, https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1400&fm=webp&auto=format&fit=crop 1400w"
          sizes="100vw"
          className="w-full h-full object-cover md:grayscale scale-105 md:group-hover:scale-100 transition-transform duration-[3000ms] linear"
          alt="Cafe interior"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-9 md:space-y-12 text-center lg:text-left"
          >
            <div className="space-y-6">
              <span className="font-sans text-espresso text-[10px] uppercase tracking-[0.36em] md:tracking-[0.6em] block font-bold">Reservations</span>
              <h2 className="text-5xl md:text-8xl text-espresso leading-[0.9] tracking-normal md:tracking-tight text-balance">
                Reserve Your <br />
                <span className="italic font-body lowercase tracking-normal opacity-80">Cozy Evening</span>
              </h2>
              <p className="font-body text-espresso/70 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 italic leading-relaxed text-balance">
                "Secure your sanctuary for a premium coffee experience or an evening of live vinyl sessions in the heart of the city."
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="premium-button bg-espresso text-tan border-espresso w-full sm:w-auto"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Calendar size={16} />
                  Book a Table
                </span>
                <div className="premium-button-fill bg-tan-dark" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="premium-button border-espresso text-espresso hover:bg-espresso hover:text-tan w-full sm:w-auto transition-colors duration-300"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <MessageCircle size={16} />
                  WhatsApp Us
                </span>
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="grid sm:grid-cols-2 gap-8 md:gap-12 bg-espresso/5 p-7 sm:p-10 md:p-16 border border-espresso/10 rounded-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-espresso/40">
                <Phone size={14} />
                <p className="font-sans text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold">Call Us</p>
              </div>
              <p className="font-heading text-2xl text-espresso">+1 (234) 567-890</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-espresso/40">
                <MapPin size={14} />
                <p className="font-sans text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold">Location</p>
              </div>
              <p className="font-heading text-2xl text-espresso">7th Ave, New York</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-espresso/40">
                <Clock size={14} />
                <p className="font-sans text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold">Open Daily</p>
              </div>
              <p className="font-heading text-2xl text-espresso">08:00 - 22:00</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-espresso/40">
                <Calendar size={14} />
                <p className="font-sans text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold">Events</p>
              </div>
              <p className="font-heading text-2xl text-espresso">Live Vinyl Fri-Sun</p>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
};

export default Reservations;
