import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { X } from 'lucide-react';
import { navLinks, siteMeta, socialLinks } from '../data/portfolioData';
import { SocialIcon } from './IconMap';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#292929] bg-[#F9F3E7]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8 lg:px-10">
          {/* Personal Initials Logo with signature short purple bar underneath */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="group relative inline-flex flex-col items-start focus:outline-none"
            aria-label={`${siteMeta.copyrightName} — Back to top`}
          >
            <span className="font-display text-xl font-bold leading-none tracking-[0.02em] text-[#171717]">
              {siteMeta.initials}
            </span>
            <span
              className="mt-1 block h-[2px] w-full bg-[#7A5DC9] transition-all duration-200 group-hover:bg-[#171717]"
              aria-hidden="true"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-4 md:flex lg:gap-7"
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`group relative py-1 font-display text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-[#7A5DC9]'
                      : 'text-[#171717] hover:text-[#7A5DC9]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#7A5DC9] transition-transform duration-200 ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Minimal 3-bar Hamburger Button matching reference */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 flex-col items-end justify-center gap-[5px] text-[#171717] transition-colors hover:text-[#7A5DC9] md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="block h-[2px] w-6 bg-current" />
            <span className="block h-[2px] w-6 bg-current" />
            <span className="block h-[2px] w-4 bg-current" />
          </button>
        </div>

        {/* Hairline scroll-depth progress bar across navbar edge */}
        <motion.div
          className="h-[2px] origin-left bg-[#7A5DC9]"
          style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
          aria-hidden="true"
        />
      </header>

      {/* Full-screen dark mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] px-6 py-6 text-[#F9F3E7]"
            initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#292929] pb-4">
              <div className="inline-flex flex-col items-start">
                <span className="font-display text-xl font-bold leading-none tracking-[0.02em] text-white">
                  {siteMeta.initials}
                </span>
                <span className="mt-1 block h-[2px] w-full bg-[#7A5DC9]" />
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-[#292929] text-white transition-colors hover:border-[#7A5DC9] hover:text-[#7A5DC9]"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Links */}
            <nav className="my-auto flex flex-col" aria-label="Mobile links">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.045, duration: 0.3 }}
                  className="group flex items-baseline gap-4 border-b border-[#292929] py-4"
                >
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-[#7A5DC9]">
                    {link.number}
                  </span>
                  <span className="font-display text-3xl font-bold uppercase tracking-[0.015em] text-[#F9F3E7] transition-colors group-hover:text-[#7A5DC9] sm:text-4xl">
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Drawer Footer */}
            <div className="flex items-center justify-between border-t border-[#292929] pt-5">
              <div className="flex items-center gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target={s.key === 'email' ? undefined : '_blank'}
                    rel={s.key === 'email' ? undefined : 'noreferrer'}
                    className="flex h-10 w-10 items-center justify-center border border-[#292929] text-white transition-colors hover:border-[#7A5DC9] hover:text-[#7A5DC9]"
                    aria-label={s.label}
                  >
                    <SocialIcon name={s.key} className="h-4 w-4" />
                  </a>
                ))}
              </div>
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4CFC7]">
                {siteMeta.role}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
