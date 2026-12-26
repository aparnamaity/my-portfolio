import { ArrowUpRight, Award } from 'lucide-react';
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

        {/* Minimal Cards for Hackathons, Milestones & Recognition */}
        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          {achievementCards.map((item, idx) => (
            <Reveal key={item.title + idx} delay={idx * 0.08}>
              <article
                className={`card-lift flex h-full flex-col justify-between border-[1.5px] border-[#292929] bg-[#FFFFFF] p-6 ${
                  idx === 1
                    ? 'shadow-hard-purple card-lift-purple'
                    : 'shadow-hard-black card-lift-black'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="border border-[#7A5DC9] bg-[#F3EBDD]/70 px-2.5 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.18em] text-[#7A5DC9]">
                      {item.kind}
                    </span>
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#77716B]">
                      {item.date}
                    </span>
                  </div>

                  <div className="mb-3 flex items-start gap-2.5">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5DC9]"
                      strokeWidth={2}
                    />
                    <h3 className="font-display text-base font-bold leading-snug text-[#171717] sm:text-lg">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs font-medium text-[#171717]/80">
                    {item.issuer}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#77716B] sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#292929]/15 pt-3.5">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#7A5DC9]"
                    >
                      VIEW DETAILS
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </a>
                  ) : (
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#77716B]">
                      [LINK PLACEHOLDER]
                    </span>
                  )}
                </div>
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
                DEVELOPER &amp; CODING PROFILES
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              {codingProfiles.map((profile) => (
                <a
                  key={profile.label}
                  href={profile.href}
                  className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#77716B] transition-colors hover:text-[#7A5DC9]"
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
