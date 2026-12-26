import { ArrowUpRight, Award } from 'lucide-react';
import {
  achievementCards,
  achievementStats,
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
          eyebrow="ACHIEVEMENTS"
          headingLines={['BY THE', 'NUMBERS.']}
        />

        {/* Unified bordered grid box matching reference video */}
        <Reveal>
          <div className="shadow-hard-black grid divide-y divide-[#292929] border-[1.5px] border-[#292929] bg-[#FFFFFF] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {achievementStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`flex flex-col items-center justify-center px-6 py-10 text-center sm:py-12 ${
                  idx >= 2 ? 'sm:border-t sm:border-[#292929] lg:border-t-0' : ''
                }`}
              >
                <span className="font-display text-4xl font-bold tracking-[-0.04em] text-[#171717] tabular-nums sm:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-3 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A5DC9]">
                  {stat.label}
                </span>
                <span className="mt-1.5 text-xs text-[#77716B]">
                  {stat.subtitle}
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Minimal Cards for Hackathons, Certificates & Recognition */}
        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-7">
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
                      VIEW CREDENTIAL
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                    </a>
                  ) : (
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#77716B]">
                      [CREDENTIAL LINK PLACEHOLDER]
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
