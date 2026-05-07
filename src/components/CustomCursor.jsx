import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const hasFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  
  const mouseX = useSpring(0, { stiffness: 400, damping: 35 });
  const mouseY = useSpring(0, { stiffness: 400, damping: 35 });

  useEffect(() => {
    if (!hasFinePointer) return undefined;
    let frame = 0;

    const handleMouseMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.getAttribute('role') === 'button';
      
      setIsHovered(isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [hasFinePointer, mouseX, mouseY]);

  if (!hasFinePointer) return null;

  return (
    <>
      <motion.div
        className="custom-cursor"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? 'rgba(197, 160, 89, 0.2)' : 'transparent',
        }}
      />
      <motion.div
        className="custom-cursor-dot"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
};

export default CustomCursor;
