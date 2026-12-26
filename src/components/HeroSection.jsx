import { ArrowRight, ChevronsRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { heroStats, siteMeta, socialLinks } from '../data/portfolioData';
import { GeometricHeroGraphic, SocialIcon } from './IconMap';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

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
      {/* Giant faint hollow watermark behind hero matching reference video */}
      <div
        className="pointer-events-none absolute top-4 left-1/2 z-0 -translate-x-1/2 overflow-hidden whitespace-nowrap sm:top-6"
        aria-hidden="true"
      >
        <span className="text-watermark font-display text-[28vw] font-bold uppercase leading-none tracking-[-0.05em] sm:text-[22vw] lg:text-[17rem]">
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
              className="font-display text-[3.35rem] font-bold uppercase leading-[0.92] tracking-[-0.04em] text-[#171717] sm:text-7xl lg:text-[5.8rem]"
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

            <motion.p
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#77716B] sm:text-base"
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
                href={siteMeta.resumeUrl}
                className="btn-press shadow-hard-black-sm inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-[#292929] bg-[#FFFFFF] px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#171717] hover:bg-[#F3EBDD] sm:w-auto"
              >
                RESUME
                <Download className="h-3.5 w-3.5" strokeWidth={2.2} />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, '#contact')}
                className="inline-flex w-full items-center justify-center gap-2 border-[1.5px] border-transparent px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#7A5DC9] sm:w-auto sm:justify-start"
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
              <span className="ml-2 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#77716B]">
                [REPLACE SOCIAL LINKS]
              </span>
            </motion.div>
          </div>

          {/* Right tilted editorial profile card matching reference square sticker */}
          <motion.div
            className="flex justify-center lg:col-span-5 lg:justify-end"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, rotate: 4 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="shadow-hard-black-lg group relative w-full max-w-[300px] border-[1.5px] border-[#292929] bg-[#FFFFFF] transition-transform duration-300 ease-out hover:rotate-0 sm:max-w-[340px]">
              <div className="relative aspect-square overflow-hidden border-b-[1.5px] border-[#292929] bg-[#F3EBDD]">
                {siteMeta.profileImage ? (
                  <img
                    src={siteMeta.profileImage}
                    alt={siteMeta.profileImageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <GeometricHeroGraphic />
                    <div className="absolute right-3 bottom-3 border border-[#292929] bg-[#FFFFFF] px-2.5 py-1 font-display text-[9px] font-bold uppercase tracking-[0.18em] text-[#171717]">
                      PHOTO PLACEHOLDER
                    </div>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between bg-[#FFFFFF] px-4 py-3">
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#171717]">
                  {siteMeta.fullName}
                </span>
                <span className="inline-block h-2.5 w-2.5 bg-[#7A5DC9]" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Signature full-width horizontal bordered stats strip matching reference video */}
      <div className="border-t border-[#292929] bg-[#F3EBDD]/60">
        <div className="mx-auto grid max-w-6xl divide-y divide-[#292929] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {heroStats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex items-baseline gap-3 px-5 py-4 sm:px-6 sm:py-5 lg:px-7 ${
                idx >= 2 ? 'sm:border-t sm:border-[#292929] lg:border-t-0' : ''
              }`}
            >
              <span className="font-display text-2xl font-bold tracking-[-0.03em] text-[#171717] tabular-nums sm:text-3xl">
                {stat.value}
              </span>
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#77716B]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Centered SCROLL micro-indicator matching reference */}
      <div className="flex flex-col items-center border-t border-[#292929]/20 bg-[#F9F3E7] py-6">
        <span className="font-display text-[10px] font-bold uppercase tracking-[0.28em] text-[#77716B]">
          SCROLL
        </span>
        <span className="mt-2 block h-8 w-[1px] bg-[#292929]/45" aria-hidden="true" />
      </div>
    </section>
  );
}
