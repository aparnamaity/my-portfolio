import { useEffect, useState } from 'react';
import { ArrowRight, ChevronsRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { contactContent, heroStats, siteMeta, socialLinks } from '../data/portfolioData';
import { SocialIcon } from './IconMap';
import NeuralCanvas from './NeuralCanvas';
import NeuralLabCard from './NeuralLabCard';

const STATUS_LINES = [
  'B.Tech CSE (AIML) · Kolkata',
  'Python · FastAPI · Full-Stack',
  'Exploring Neural Networks & ML',
  'Building Practical Software',
];

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const id = window.setInterval(() => {
      setLineIdx((prev) => (prev + 1) % STATUS_LINES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  const handleScrollTo = (e, selector) => {
    e.preventDefault();
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-x-clip border-b border-[#292929] bg-[#F9F3E7]"
    >
      {/* Interactive neural constellation canvas reacting to cursor */}
      <NeuralCanvas />

      {/* Giant faint hollow watermark behind hero matching reference video */}
      <div
        className="pointer-events-none absolute top-4 left-1/2 z-0 -translate-x-1/2 overflow-hidden whitespace-nowrap sm:top-6"
        aria-hidden="true"
      >
        <span className="text-watermark font-display text-[28vw] font-bold uppercase leading-none tracking-[0.02em] sm:text-[22vw] lg:text-[17rem]">
          {siteMeta.watermarkText}
        </span>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16 lg:px-10 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              className="mb-5 flex items-center gap-3"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              <span className="h-[2px] w-8 bg-[#7A5DC9]" aria-hidden="true" />
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#7A5DC9]">
                {siteMeta.role}
              </span>
            </motion.div>

            <motion.h1
              className="font-display text-[3.1rem] font-bold uppercase leading-[1.03] tracking-[0.02em] text-[#171717] sm:text-7xl lg:text-[5.5rem]"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="block">{siteMeta.firstName}</span>
              <span className="block">
                {siteMeta.lastName}
                <span className="text-[#7A5DC9]">.</span>
              </span>
            </motion.h1>

            {/* Live AI/ML terminal status line */}
            <motion.div
              className="mt-5 inline-flex items-center gap-2 border-[1.5px] border-[#292929] bg-[#FFFFFF] px-3.5 py-2 shadow-[3px_3px_0px_#7A5DC9]"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
            >
              <span className="font-display text-[11px] font-bold text-[#7A5DC9]">
                &gt;_
              </span>
              <span
                key={lineIdx}
                className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#171717] sm:text-xs"
              >
                {STATUS_LINES[lineIdx]}
              </span>
              <span
                className="neural-pulse inline-block h-3.5 w-1.5 bg-[#7A5DC9]"
                aria-hidden="true"
              />
            </motion.div>

            <motion.p
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#1f2937] sm:text-base"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28 }}
            >
              {siteMeta.heroIntro}
            </motion.p>

            {/* Stacked full-width CTAs on mobile (matching reference), horizontal bar on desktop */}
            <motion.div
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36 }}
            >
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, '#projects')}
                className="btn-press shadow-hard-black-sm inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-[#292929] bg-[#7A5DC9] px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-white hover:bg-[#5E43AA] sm:w-auto"
              >
                VIEW PROJECTS
                <ChevronsRight className="h-4 w-4" strokeWidth={2.2} />
              </a>

              <a
                href={`mailto:${contactContent.email}`}
                className="btn-press shadow-hard-black-sm inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-[#292929] bg-[#FFFFFF] px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#171717] hover:bg-[#F3EBDD] sm:w-auto"
              >
                CONTACT ME
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="mt-7 flex items-center gap-3"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.44 }}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target={social.key === 'email' ? undefined : '_blank'}
                  rel={social.key === 'email' ? undefined : 'noreferrer'}
                  aria-label={social.label}
                  className="btn-press flex h-10 w-10 items-center justify-center border-[1.5px] border-[#292929] bg-[#FFFFFF] text-[#171717] hover:border-[#7A5DC9] hover:bg-[#7A5DC9] hover:text-white"
                >
                  <SocialIcon name={social.key} className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right tilted interactive AI/ML Neural Lab card */}
          <motion.div
            className="flex justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, rotate: 3 }}
            animate={{ opacity: 1, scale: 1, rotate: 2.5 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <NeuralLabCard />
          </motion.div>
        </div>
      </div>

      {/* Signature full-width horizontal bordered focus strip */}
      <div className="border-t border-[#292929] bg-[#F3EBDD]/60">
        <div className="mx-auto grid max-w-6xl divide-y divide-[#292929] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {heroStats.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 px-5 py-4 sm:px-6 sm:py-5 lg:px-7 ${
                idx >= 2 ? 'sm:border-t sm:border-[#292929] lg:border-t-0' : ''
              }`}
            >
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A5DC9]">
                {item.value}
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-[0.06em] text-[#171717]">
                {item.label}
              </span>
              {item.subtitle && (
                <span className="text-xs text-[#1f2937]">{item.subtitle}</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Centered SCROLL micro-indicator matching reference */}
      <div className="flex flex-col items-center border-t border-[#292929]/20 bg-[#F9F3E7] py-6">
        <span className="font-display text-[10px] font-bold uppercase tracking-[0.28em] text-[#1f2937]">
          SCROLL
        </span>
        <span className="mt-2 block h-8 w-[1px] bg-[#292929]/45" aria-hidden="true" />
      </div>
    </section>
  );
}
