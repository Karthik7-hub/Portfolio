import React from 'react';
import { motion } from 'motion/react';

export const GlassLens = ({ 
  children, 
  className = '', 
  hoverEffect = false,
  ...props 
}) => {
  return (
    <motion.div
      className={`glass-lens ${className}`}
      whileHover={hoverEffect ? { scale: 1.01, transition: { type: 'spring', stiffness: 250, damping: 25 } } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
};
