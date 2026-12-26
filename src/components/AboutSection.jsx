import { Image as ImageIcon } from 'lucide-react';
import { aboutContent, siteMeta } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#292929] bg-[#F9F3E7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow={aboutContent.eyebrow}
          headingLines={aboutContent.headingLines}
        />

        <div className="grid gap-12 md:gap-16 lg:grid-cols-12 lg:gap-24">
          {/* Editorial narrative */}
          <div className="space-y-6 lg:col-span-6">
            <Reveal>
              <p className="font-display text-lg font-semibold leading-snug text-[#7A5DC9] sm:text-xl">
                {aboutContent.lead}
              </p>
            </Reveal>

            {aboutContent.paragraphs.map((text, idx) => (
              <Reveal key={idx} delay={0.08 * (idx + 1)}>
                <p className="text-sm leading-relaxed text-[#1f2937] sm:text-base">
                  {text}
                </p>
              </Reveal>
            ))}

            {/* Quick Education Snapshot */}
            <Reveal delay={0.18}>
              <div className="border-[1.5px] border-[#292929] bg-[#F3EBDD] p-4 sm:p-5">
                <div className="grid gap-4 sm:grid-cols-3">
                  {aboutContent.educationSummary.map((item) => (
                    <div key={item.label}>
                      <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A5DC9]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#171717] sm:text-sm">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Pull quote with vertical purple accent bar matching reference */}
            <Reveal delay={0.22}>
              <blockquote className="border-l-[3px] border-[#7A5DC9] pl-4 sm:pl-5">
                <p className="font-display text-base font-bold italic leading-snug text-[#171717] sm:text-lg">
                  &ldquo;{aboutContent.quote}&rdquo;
                </p>
              </blockquote>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="text-sm leading-relaxed text-[#1f2937] sm:text-base">
                {aboutContent.closing}
              </p>
            </Reveal>
          </div>

          {/* Signature staggered 2-photo editorial frames matching reference video */}
          <div className="bg-dot-grid grid grid-cols-2 items-start gap-5 p-2 sm:gap-7 sm:p-3 lg:col-span-6 lg:pt-2">
            {siteMeta.aboutImages.map((img, idx) => (
              <Reveal
                key={img.label}
                delay={0.12 + idx * 0.1}
                className={idx === 1 ? 'mt-8 sm:mt-14' : ''}
              >
                <div className="shadow-hard-black card-lift card-lift-black group overflow-hidden border-[1.5px] border-[#292929] bg-[#FFFFFF]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#F3EBDD]">
                    {img.src ? (
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center border border-[#292929] bg-[#FFFFFF] text-[#7A5DC9]">
                          <ImageIcon className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#171717]">
                          {img.label}
                        </span>
                        <span className="mt-1 text-[10px] text-[#1f2937]">
                          {img.hint}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
