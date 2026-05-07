import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ children, className = '', id }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={`relative section-padding ${className}`}
    >
      {children}
    </motion.section>
  );
};

export default Section;
