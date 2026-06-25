import React, { useMemo, ReactNode } from 'react';
import { motion } from 'motion/react';
import '../ScrollReveal.css';

interface ScrollRevealProps {
  children: ReactNode;
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
}

const ScrollReveal = ({
  children,
  enableBlur = true,
  baseOpacity = 0.1,
  blurStrength = 4,
  containerClassName = '',
  textClassName = '',
  as = 'h2',
}: ScrollRevealProps) => {
  const elementVariants = {
    hidden: { 
      opacity: baseOpacity, 
      filter: enableBlur ? `blur(${blurStrength}px)` : 'none',
      y: 12
    },
    visible: { 
      opacity: 1, 
      filter: 'blur(0px)',
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1.0] // elegant easeOutCubic
      }
    },
  };

  const MotionComponent = (motion as any)[as] || motion.h2;

  return (
    <div className="will-change-transform">
      <MotionComponent
        variants={elementVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-15%" }}
        className={`scroll-reveal select-none ${containerClassName} ${textClassName}`}
      >
        {children}
      </MotionComponent>
    </div>
  );
};

export default ScrollReveal;
