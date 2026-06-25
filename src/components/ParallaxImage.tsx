import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  speed?: number; // negative moves opposite to scroll, positive moves with scroll
  aspectRatio?: string; // e.g. 'aspect-[4/3]' or empty if custom height is used
  children?: React.ReactNode;
}

const ParallaxImage: React.FC<ParallaxImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  speed = -12, // subtle defaults
  aspectRatio = 'aspect-[4/3]',
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    // Use GSAP context for safe cleanup
    const ctx = gsap.context(() => {
      // Calculate translate percentage based on speed
      // -10 speed = shifts from y: -5% to y: 5%
      const yDelta = speed;

      gsap.fromTo(
        img,
        { 
          yPercent: -yDelta,
          scale: 1.15, // extra padding so we never see whitespace
        },
        {
          yPercent: yDelta,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, container);

    return () => {
      ctx.revert();
    };
  }, [speed, src]); // re-run if speed or src changes to update trigger if needed

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${aspectRatio} ${containerClassName}`}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`absolute inset-0 w-full h-full object-cover transition-all will-change-transform ${className}`}
      />
      {children}
    </div>
  );
};

export default ParallaxImage;
