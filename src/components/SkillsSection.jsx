import { intelligenceFocus, skillCategories } from '../data/portfolioData';
import { CategoryIcon } from './IconMap';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[#292929] bg-[#F3EBDD]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Part 1: Intelligence Stack focus tiles (exact reference 2-col/3-col grid) */}
        <SectionHeader
          eyebrow="AI EXPERTISE"
          headingLines={['INTELLIGENCE', 'STACK.']}
          subtitle="[Subtitle placeholder — replace with a brief summary of your core AI/ML interests and domains you are learning or building in.]"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {intelligenceFocus.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.05}>
              <div className="shadow-hard-black-sm card-lift card-lift-black flex h-full flex-col items-center justify-center border-[1.5px] border-[#292929] bg-[#FFFFFF] px-4 py-6 text-center transition-colors hover:border-[#7A5DC9]">
                <div className="mb-3 flex h-10 w-10 items-center justify-center border border-[#292929]/20 bg-[#F9F3E7] text-[#7A5DC9]">
                  <CategoryIcon name={item.icon} className="h-5 w-5" />
                </div>
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]">
                  {item.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Part 2: Tool Belt categorized cards (exact reference alternating black/purple shadows) */}
        <div className="mt-20 border-t border-[#292929] pt-16 sm:mt-24 sm:pt-20">
          <SectionHeader
            eyebrow="SKILLS"
            headingLines={['TOOL', 'BELT.']}
          />

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {skillCategories.map((category, idx) => {
              const isPurple = category.shadow === 'purple';
              return (
                <Reveal key={category.title} delay={idx * 0.07}>
                  <article
                    className={`card-lift h-full border-[1.5px] border-[#292929] bg-[#FFFFFF] p-6 sm:p-7 ${
                      isPurple
                        ? 'shadow-hard-purple card-lift-purple'
                        : 'shadow-hard-black card-lift-black'
                    }`}
                  >
                    <div className="mb-5 flex items-center gap-3 border-b border-[#292929]/15 pb-4">
                      <span className="flex h-8 w-8 items-center justify-center bg-[#111111] text-[#F9F3E7]">
                        <CategoryIcon name={category.icon} className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#171717] sm:text-sm">
                        {category.title}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="border border-[#292929]/20 bg-[#F3EBDD] px-3 py-1.5 text-xs font-medium text-[#171717] transition-colors hover:border-[#7A5DC9] hover:text-[#7A5DC9]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
