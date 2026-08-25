import React from 'react';
import { motion } from 'motion/react';

export const PhotoPlate = ({ 
  src, 
  alt = "Visual plate", 
  caption, 
  aspectRatio, 
  className = '', 
  ...props 
}) => {
  return (
    <motion.div 
      className={`photo-plate ${className}`} 
      style={aspectRatio ? { aspectRatio } : undefined}
      {...props}
    >
      <img 
        src={src} 
        alt={alt} 
        className="photo-plate-img" 
        loading="lazy" 
      />
      {caption && (
        <div className="photo-plate-caption">
          <span>{caption}</span>
        </div>
      )}
    </motion.div>
  );
};
