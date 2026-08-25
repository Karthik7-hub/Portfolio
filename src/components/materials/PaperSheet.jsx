import React from 'react';
import { motion } from 'motion/react';

export const PaperSheet = ({ 
  children, 
  variant = 'charcoal', // 'charcoal' | 'bone'
  className = '', 
  hoverEffect = false,
  ...props 
}) => {
  const baseClass = variant === 'bone' ? 'paper-sheet-bone' : 'paper-sheet';
  
  return (
    <motion.div
      className={`${baseClass} ${className}`}
      whileHover={hoverEffect ? { y: -3, transition: { type: 'spring', stiffness: 300, damping: 20 } } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
};
