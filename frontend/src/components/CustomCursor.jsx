import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const cursorX = useSpring(0, { damping: 20, stiffness: 200 });
  const cursorY = useSpring(0, { damping: 20, stiffness: 200 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        (target.closest && (target.closest('button') || target.closest('a'))) ||
        (target.classList && target.classList.contains('hover-scale'));

      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          translateX: cursorX,
          translateY: cursorY,
          pointerEvents: 'none',
          zIndex: 9999,
          x: '-50%',
          y: '-50%'
        }}
        animate={{
          scale: isHovering ? 2.5 : 1,
          backgroundColor: isHovering ? 'rgba(0, 242, 255, 0.15)' : 'rgba(0, 242, 255, 0.3)',
        }}
        className="w-8 h-8 rounded-full border border-primary/30 backdrop-blur-[2px]"
      />
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          translateX: cursorX,
          translateY: cursorY,
          pointerEvents: 'none',
          zIndex: 9999,
          x: '-50%',
          y: '-50%'
        }}
        animate={{
          scale: isHovering ? 0.5 : 1,
        }}
        className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_10px_#00f2ff]"
      />
    </>
  );
};

export default CustomCursor;
