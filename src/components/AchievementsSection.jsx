import { ArrowUpRight } from 'lucide-react';
import {
  achievementCards,
  achievementsIntro,
  codingProfiles,
} from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-b border-[#292929] bg-[#F9F3E7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow={achievementsIntro.eyebrow}
          headingLines={achievementsIntro.headingLines}
          subtitle={achievementsIntro.subtitle}
        />

        {/* Achievement Cards matching Featured Achievements design */}
        <div className="grid gap-5">
          {achievementCards.map((item, idx) => (
            <Reveal key={item.title + idx} delay={idx * 0.05}>
              <article className="shadow-hard-purple card-lift card-lift-purple flex flex-col justify-between gap-5 border-[1.5px] border-[#292929] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="max-w-3xl">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
                    <span className="bg-[#7A5DC9] px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                      {item.kind}
                    </span>
                    <span className="font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#1f2937]">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-[#171717] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs font-semibold text-[#7A5DC9] sm:text-sm">
                    {item.issuer}
                  </p>

                  {item.description && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#1f2937] sm:text-sm">
                      {item.description}
                    </p>
                  )}
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex shrink-0 items-center justify-center gap-1.5 border-[1.5px] border-[#292929] bg-[#F9F3E7] px-4 py-2.5 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#171717] hover:border-[#7A5DC9] hover:bg-[#7A5DC9] hover:text-white"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Coding / Developer Profiles strip matching reference */}
        <Reveal delay={0.18} className="mt-12">
          <div className="flex flex-col gap-4 border-t border-[#292929]/25 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2.5 w-2.5 bg-[#7A5DC9]" aria-hidden="true" />
              <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#171717]">
                FEATURED POSTS
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              {codingProfiles.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#1f2937] transition-colors hover:text-[#7A5DC9]"
                >
                  {profile.label}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
