import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  Check,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  contactContent,
  marqueeItems,
  siteMeta,
  socialLinks,
} from '../data/portfolioData';
import { SocialIcon } from './IconMap';
import Reveal from './Reveal';

export default function ContactFooter() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleChange = (e) => {
    setSubmitted(false);
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const repeatedMarquee = [...marqueeItems, ...marqueeItems];

  return (
    <div className="bg-[#111111] text-[#F9F3E7]">
      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#7A5DC9]" aria-hidden="true" />
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#7A5DC9]">
                {contactContent.eyebrow}
              </span>
            </div>

            <h2 className="max-w-2xl font-display text-[2.45rem] font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
              {contactContent.heading}
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#A19B94] sm:text-base">
              {contactContent.subtitle}
            </p>
          </Reveal>

          <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Minimal underline-only contact form matching reference video */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-7">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#A19B94]"
                  >
                    YOUR NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full border-b border-[#333333] bg-transparent pb-3 text-sm text-white placeholder-[#5B5650] transition-colors focus:border-[#7A5DC9] focus:outline-none sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#A19B94]"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full border-b border-[#333333] bg-transparent pb-3 text-sm text-white placeholder-[#5B5650] transition-colors focus:border-[#7A5DC9] focus:outline-none sm:text-base"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#A19B94]"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea..."
                    className="w-full resize-none border-b border-[#333333] bg-transparent pb-3 text-sm text-white placeholder-[#5B5650] transition-colors focus:border-[#7A5DC9] focus:outline-none sm:text-base"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2.5 bg-[#7A5DC9] px-7 py-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[4px_4px_0px_rgba(249,243,231,0.18)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#5E43AA] active:translate-x-0.5 active:translate-y-0.5"
                  >
                    SEND MESSAGE
                    <Send className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>

                  {submitted && (
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#7A5DC9]">
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                      Form preview only — connect email/service later.
                    </span>
                  )}
                </div>
              </form>
            </Reveal>

            {/* Contact info boxes & social icon squares */}
            <Reveal delay={0.14} className="lg:col-span-5">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#292929] bg-[#191919] text-[#F9F3E7]">
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#77716B]">
                      EMAIL
                    </p>
                    <a
                      href={`mailto:${contactContent.email}`}
                      className="mt-1 block text-sm text-white transition-colors hover:text-[#7A5DC9] sm:text-base"
                    >
                      {contactContent.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#292929] bg-[#191919] text-[#F9F3E7]">
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#77716B]">
                      PHONE
                    </p>
                    <p className="mt-1 text-sm text-white sm:text-base">
                      {contactContent.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#292929] bg-[#191919] text-[#F9F3E7]">
                    <MapPin className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#77716B]">
                      LOCATION
                    </p>
                    <p className="mt-1 text-sm text-white sm:text-base">
                      {contactContent.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social square icon buttons matching reference */}
              <div className="mt-10 flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target={social.key === 'email' ? undefined : '_blank'}
                    rel={social.key === 'email' ? undefined : 'noreferrer'}
                    aria-label={social.label}
                    className="flex h-11 w-11 items-center justify-center border border-[#292929] bg-[#141414] text-white transition-colors hover:border-[#7A5DC9] hover:text-[#7A5DC9]"
                  >
                    <SocialIcon name={social.key} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        {/* Signature infinite dark marquee ticker with purple dots */}
        <div
          className="marquee-container overflow-hidden border-y border-[#292929] py-6 sm:py-7"
          aria-hidden="true"
        >
          <div className="marquee-track flex items-center">
            {repeatedMarquee.map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center">
                <span className="font-display text-lg font-bold uppercase tracking-[0.14em] text-[#3F3B37] sm:text-2xl">
                  {item}
                </span>
                <span className="mx-6 inline-block h-2 w-2 rounded-full bg-[#7A5DC9] sm:mx-8" />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:py-9 lg:px-10">
          <p className="text-xs text-[#77716B]">
            &copy; {siteMeta.year}{' '}
            <span className="font-medium text-[#7A5DC9]">
              {siteMeta.copyrightName}
            </span>
            . Crafted with intention.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex cursor-pointer items-center gap-1.5 font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#A19B94] transition-colors hover:text-[#7A5DC9]"
          >
            BACK TO TOP
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
        </div>
      </footer>
    </div>
  );
}
