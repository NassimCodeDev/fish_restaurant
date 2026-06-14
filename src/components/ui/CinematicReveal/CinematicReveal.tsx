'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export interface CinematicRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  variant?: 'fade' | 'blur' | 'scale' | 'mask' | 'slide';
  className?: string;
  fullWidth?: boolean;
}

export const CinematicReveal: React.FC<CinematicRevealProps> = ({
  children,
  delay = 0,
  duration = 1,
  direction = 'up',
  variant = 'fade',
  className = '',
  fullWidth = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-8% 0px' });

  // Directional offsets — tighter for precision
  const yOffset = direction === 'up' ? 40 : direction === 'down' ? -40 : 0;
  const xOffset = direction === 'left' ? 40 : direction === 'right' ? -40 : 0;

  const variants = {
    fade: {
      hidden: { opacity: 0, y: yOffset, x: xOffset },
      visible: { opacity: 1, y: 0, x: 0 },
    },
    blur: {
      hidden: { opacity: 0, y: yOffset * 0.5, filter: 'blur(10px)' },
      visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.94 },
      visible: { opacity: 1, scale: 1 },
    },
    mask: {
      hidden: { clipPath: 'inset(100% 0 0 0)', y: 15 },
      visible: { clipPath: 'inset(0% 0 0 0)', y: 0 },
    },
    slide: {
      hidden: { opacity: 0, x: xOffset || 60 },
      visible: { opacity: 1, x: 0 },
    },
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{ width: fullWidth ? '100%' : 'auto' }}
    >
      <motion.div
        variants={variants[variant]}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={{
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ height: '100%' }}
      >
        {children}
      </motion.div>
    </div>
  );
};
