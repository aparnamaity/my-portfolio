import { educationEntries, journeyEntries } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-[#292929] bg-[#F3EBDD]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="JOURNEY"
          headingLines={['EXPERIENCE.']}
        />

        {/* Vertical Timeline Rail matching reference video */}
        <div className="relative pl-7 sm:pl-10">
          {/* Continuous vertical line */}
          <div
            className="absolute top-2 bottom-4 left-[7px] w-[1.5px] bg-[#7A5DC9]/45 sm:left-[9px]"
            aria-hidden="true"
          />

          <div className="space-y-10 sm:space-y-12">
            {journeyEntries.map((entry, idx) => {
              const isPurple = entry.shadow === 'purple';
              return (
                <Reveal key={entry.title + idx} delay={idx * 0.08} className="relative">
                  {/* Ring node on timeline rail */}
                  <span
                    className="absolute top-[3px] -left-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#7A5DC9] bg-[#F9F3E7] sm:-left-10 sm:h-5 sm:w-5"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7A5DC9] sm:h-2 sm:w-2" />
                  </span>

                  {/* Purple date label above card */}
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A5DC9]">
                      {entry.date}
                    </span>
                    <span className="border border-[#292929]/30 bg-[#FFFFFF] px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.16em] text-[#1f2937]">
                      {entry.type}
                    </span>
                  </div>

                  {/* Crisp white editorial card with alternating black / purple hard offset shadow */}
                  <article
                    className={`card-lift border-[1.5px] border-[#292929] bg-[#FFFFFF] p-5 sm:p-7 ${
                      isPurple
                        ? 'shadow-hard-purple card-lift-purple'
                        : 'shadow-hard-black card-lift-black'
                    }`}
                  >
                    <h3 className="font-display text-lg font-bold leading-tight text-[#171717] sm:text-xl">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#1f2937] sm:text-sm">
                      {entry.organization}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {entry.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1f2937]"
                        >
                          <span
                            className="mt-[2px] font-display text-sm font-bold text-[#7A5DC9]"
                            aria-hidden="true"
                          >
                            &rarr;
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#292929] bg-[#F9F3E7] px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Education sub-section matching reference video black-header cards */}
        <div className="mt-20 border-t border-[#292929] pt-16 sm:mt-24 sm:pt-20">
          <SectionHeader
            eyebrow="EDUCATION"
            headingLines={['WHERE I', 'LEARNED.']}
          />

          <div className="grid gap-8 md:grid-cols-2">
            {educationEntries.map((edu, idx) => (
              <Reveal key={edu.degree + idx} delay={idx * 0.1}>
                <article className="shadow-hard-black card-lift card-lift-black flex h-full flex-col border-[1.5px] border-[#292929] bg-[#FFFFFF]">
                  {/* Signature solid black top period header bar */}
                  <div className="bg-[#111111] px-6 py-3 text-center">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-white">
                      {edu.period}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-lg font-bold leading-snug text-[#171717] sm:text-xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-2 text-sm text-[#1f2937]">{edu.institution}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {(Array.isArray(edu.highlight)
                        ? edu.highlight
                        : [edu.highlight]
                      ).map((item) => (
                        <div
                          key={item}
                          className="inline-flex w-fit border border-[#7A5DC9] bg-[#F3EBDD]/70 px-3 py-1.5"
                        >
                          <span className="font-display text-xs font-bold text-[#7A5DC9]">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>

                    {edu.coursework.length > 0 && (
                      <div className="mt-6 border-t border-[#292929]/15 pt-5">
                        <p className="mb-3 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#1f2937]">
                          RELEVANT COURSEWORK
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="border border-[#292929]/35 bg-[#F9F3E7] px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[#171717]"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
