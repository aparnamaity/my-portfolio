import { useState } from 'react';
import { intelligenceFocus, skillCategories } from '../data/portfolioData';
import { CategoryIcon } from './IconMap';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

const layerNotes = {
  'PYTHON & APIS': 'Core backend stack — FastAPI, Pydantic v2, async REST APIs, and clean Python services.',
  'FULL-STACK WEB': 'End-to-end delivery with React, Vite, Tailwind CSS, JavaScript, and installable PWAs.',
  'SQL & DATABASES': 'Relational schema design and persistence with SQLAlchemy and SQLite.',
  'AI / ML TRACK': 'Active B.Tech CSE (AIML) track exploring machine learning foundations and competitions.',
};

export default function SkillsSection() {
  const [activeLayer, setActiveLayer] = useState(0);
  const current = intelligenceFocus[activeLayer] || intelligenceFocus[0];
  const currentNote =
    current?.description ||
    layerNotes[current?.label] ||
    '';

  return (
    <section
      id="skills"
      className="border-b border-[#292929] bg-[#F3EBDD]/55 bg-dot-grid py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Part 1: Interactive Intelligence Stack focus tiles */}
        <SectionHeader
          eyebrow="AI EXPERTISE"
          headingLines={['INTELLIGENCE', 'STACK.']}
          subtitle="Select any layer below to inspect the core focus areas behind my engineering and AI/ML track."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6">
          {intelligenceFocus.map((item, idx) => {
            const isSelected = idx === activeLayer;
            return (
              <Reveal key={item.label} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  aria-pressed={isSelected}
                  className={`card-lift relative flex h-full w-full cursor-pointer flex-col items-center justify-center border-[1.5px] bg-[#FFFFFF] px-4 py-6 text-center transition-colors ${
                    isSelected
                      ? 'shadow-hard-purple-sm border-[#7A5DC9]'
                      : 'shadow-hard-black-sm card-lift-black border-[#292929] hover:border-[#7A5DC9]'
                  }`}
                >
                  <span
                    className={`absolute top-2 left-2.5 font-display text-[9px] font-bold uppercase tracking-[0.16em] ${
                      isSelected ? 'text-[#7A5DC9]' : 'text-[#1f2937]'
                    }`}
                  >
                    L{String(idx + 1).padStart(2, '0')}
                  </span>
                  <div
                    className={`mb-3 flex h-10 w-10 items-center justify-center border transition-colors ${
                      isSelected
                        ? 'border-[#7A5DC9] bg-[#7A5DC9] text-white'
                        : 'border-[#292929]/20 bg-[#F9F3E7] text-[#7A5DC9]'
                    }`}
                  >
                    <CategoryIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]">
                    {item.label}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Sleek single-line interactive layer inspector readout */}
        {current && (
          <Reveal delay={0.1} className="mt-6">
            <div className="flex flex-col gap-2 border-[1.5px] border-[#292929] bg-[#111111] px-5 py-4 text-[#F9F3E7] sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 bg-[#7A5DC9] px-2.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  L{String(activeLayer + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-xs font-bold uppercase tracking-[0.16em] text-white">
                  {current.label}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#E5E0D8] sm:text-right sm:text-sm">
                {currentNote}
              </p>
            </div>
          </Reveal>
        )}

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
