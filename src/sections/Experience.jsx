import Section from '../components/Section';
import { motion } from 'framer-motion';
import { Wifi, Music, Coffee, Briefcase } from 'lucide-react';

const experiences = [
  {
    icon: <Wifi className="text-tan" size={28} />,
    title: "High-Speed WiFi",
    desc: "Seamless connectivity for your creative flow and digital nomad needs."
  },
  {
    icon: <Music className="text-tan" size={28} />,
    title: "Live Vinyl Sessions",
    desc: "Curated jazz and soul played on authentic vinyl every evening."
  },
  {
    icon: <Coffee className="text-tan" size={28} />,
    title: "Signature Brews",
    desc: "Exclusive seasonal blends you won't find anywhere else."
  },
  {
    icon: <Briefcase className="text-tan" size={28} />,
    title: "Cozy Workspace",
    desc: "Dedicated quiet zones designed for deep focus and productivity."
  }
];

const Experience = () => {
  return (
    <Section id="experience" className="bg-beige overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.99 }}
              className="relative p-8 sm:p-10 lg:p-12 bg-cream/60 border border-tan/10 group hover:bg-cream md:hover:shadow-[0_18px_42px_-22px_rgba(26,15,10,0.24)] transition-[background-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-tan scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left" />
              
              <div className="w-16 h-16 bg-espresso flex items-center justify-center rounded-sm mb-8 md:mb-10 group-hover:bg-tan transition-colors duration-300">
                <motion.div
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.3 }}
                  className="group-hover:text-espresso transition-colors duration-300"
                >
                  {exp.icon}
                </motion.div>
              </div>

              <h3 className="text-2xl font-heading text-espresso mb-6 tracking-widest">{exp.title}</h3>
              <p className="font-body text-espresso/60 text-base leading-relaxed italic text-balance">
                {exp.desc}
              </p>

              <div className="mt-8 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-tan border-b border-tan pb-1">Learn More</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
