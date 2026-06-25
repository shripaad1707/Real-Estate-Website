import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface CinematicIntroProps {
  videoSrc: string;
  posterSrc: string;
  onComplete: () => void;
  fadeOut: boolean;
}

export default function CinematicIntro({ videoSrc, posterSrc, onComplete, fadeOut }: CinematicIntroProps) {
  const [ended, setEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (ended) {
      onComplete();
    }
  }, [ended, onComplete]);

  useEffect(() => {
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {
          // In case autoplay is blocked, the user can still see the static poster.
        });
      }
    }
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 bg-[#050505] overflow-hidden select-none pointer-events-none"
      initial={{ opacity: 1 }}
      animate={{ opacity: fadeOut ? 0 : 1 }}
      transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
    >
      <video
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        playsInline
        autoPlay
        preload="auto"
        controls={false}
        loop={false}
        onEnded={() => setEnded(true)}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/95 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 left-0 top-0 bottom-0 w-full md:w-2/5 bg-gradient-to-r from-[#050505]/75 via-[#050505]/30 to-transparent pointer-events-none" />
    </motion.div>
  );
}
