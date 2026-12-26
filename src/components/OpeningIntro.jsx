import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteMeta } from '../data/portfolioData';

export default function OpeningIntro({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = prefersReducedMotion ? 900 : 2150;
    const timer = setTimeout(() => {
      onComplete();
    }, duration);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      key="opening-intro"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#111111] px-6 text-center select-none"
      initial={{ opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.35 } }
          : {
              y: '-100%',
              transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
            }
      }
      onClick={onComplete}
      role="dialog"
      aria-label="Opening introduction"
    >
      {/* Subtle geometric corner ticks matching editorial design language */}
      <span
        className="pointer-events-none absolute top-6 left-6 h-5 w-5 border-t border-l border-[#292929] sm:top-10 sm:left-10"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute right-6 bottom-6 h-5 w-5 border-r border-b border-[#292929] sm:right-10 sm:bottom-10"
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center">
        {/* Name */}
        <motion.div
          className="overflow-hidden"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.h1
            className="font-display text-[2.25rem] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F9F3E7] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
            initial={prefersReducedMotion ? { opacity: 0 } : { y: '105%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: '0%' }}
            transition={{
              duration: prefersReducedMotion ? 0.35 : 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {siteMeta.fullName}
            <span className="text-[#7A5DC9]">.</span>
          </motion.h1>
        </motion.div>

        {/* Purple rule */}
        <motion.span
          className="my-5 block h-[2px] w-16 bg-[#7A5DC9] sm:my-6 sm:w-20"
          initial={prefersReducedMotion ? { opacity: 0 } : { scaleX: 0 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { scaleX: 1 }}
          transition={{
            delay: prefersReducedMotion ? 0.1 : 0.42,
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Subtitle */}
        <motion.p
          className="font-display text-xs font-medium uppercase tracking-[0.28em] text-[#F9F3E7]/85 sm:text-sm sm:tracking-[0.34em]"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: prefersReducedMotion ? 0.15 : 0.55,
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {siteMeta.role}
        </motion.p>
      </div>

      {/* Minimal progress bar at bottom */}
      <div className="absolute bottom-10 left-1/2 h-[2px] w-32 -translate-x-1/2 bg-[#292929] sm:bottom-14 sm:w-44">
        <motion.div
          className="h-full origin-left bg-[#7A5DC9]"
          initial={{ scaleX: prefersReducedMotion ? 1 : 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0.5 : 1.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>

      <span className="sr-only">Click anywhere to enter portfolio</span>
    </motion.div>
  );
}
