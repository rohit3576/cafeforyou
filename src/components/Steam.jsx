import React from 'react';
import { motion } from 'framer-motion';

const Steam = () => {
  return (
    <div className="absolute -top-20 left-1/2 -translate-x-1/2 flex gap-4 pointer-events-none">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 0, scale: 1 }}
          animate={{
            opacity: [0, 0.2, 0],
            y: -100,
            scale: [1, 1.5, 2],
            x: [0, (i - 1) * 20, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.2,
            ease: "easeInOut",
          }}
          className="w-8 h-20 bg-white/20 blur-xl rounded-full"
        />
      ))}
    </div>
  );
};

export default Steam;
