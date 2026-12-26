import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { projects } from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-b border-[#292929] bg-[#F9F3E7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow="PROJECTS"
          headingLines={["WHAT I'VE", 'SHIPPED.']}
        />

        <div className="space-y-9 sm:space-y-11">
          {projects.map((project, idx) => {
            const isPurple = project.shadow === 'purple';
            return (
              <Reveal key={project.index} delay={idx * 0.08}>
                <article
                  className={`card-lift group grid overflow-hidden border-[1.5px] border-[#292929] bg-[#FFFFFF] lg:grid-cols-12 ${
                    isPurple
                      ? 'shadow-hard-purple card-lift-purple'
                      : 'shadow-hard-black card-lift-black'
                  }`}
                >
                  {/* Project image panel */}
                  <div className="relative flex items-center justify-center overflow-hidden border-b-[1.5px] border-[#292929] bg-[#F3EBDD] p-3 pt-11 sm:p-4 sm:pt-11 lg:col-span-5 lg:min-h-[280px] lg:border-r-[1.5px] lg:border-b-0">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="h-auto max-h-full w-full border border-[#292929]/20 object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full min-h-[200px] w-full flex-col items-center justify-center p-6 text-center">
                        <div className="mb-3 flex h-12 w-12 items-center justify-center border-[1.5px] border-[#292929] bg-[#FFFFFF] text-[#7A5DC9]">
                          <ImageIcon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#171717]">
                          PROJECT IMAGE {project.index}
                        </span>
                        <span className="mt-1 text-xs text-[#1f2937]">
                          Add screenshot in src/data/portfolioData.js
                        </span>
                      </div>
                    )}

                    {/* Index badge on top-left corner */}
                    <span className="absolute top-3 left-3 z-10 border border-[#292929] bg-[#111111] px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.18em] text-[#F9F3E7]">
                      {project.index}
                    </span>
                  </div>

                  {/* Card editorial content */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div className="flex items-start gap-4">
                        <span
                          className="font-display text-4xl font-bold leading-none tracking-[0em] text-[#DCD6CB] select-none sm:text-5xl"
                          aria-hidden="true"
                        >
                          {project.index}
                        </span>
                        <h3 className="font-display text-xl font-bold leading-tight text-[#171717] sm:text-2xl">
                          {project.title}
                        </h3>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[#1f2937]">
                        {project.description}
                      </p>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div>
                          <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A5DC9]">
                            PROBLEM
                          </span>
                          <p className="mt-1 text-xs leading-relaxed text-[#1f2937] sm:text-sm">
                            {project.problem}
                          </p>
                        </div>
                        <div>
                          <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A5DC9]">
                            SOLUTION
                          </span>
                          <p className="mt-1 text-xs leading-relaxed text-[#1f2937] sm:text-sm">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#292929] bg-[#F9F3E7] px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#171717]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links row matching reference card footer */}
                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-[#292929]/15 pt-4">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#7A5DC9]"
                        >
                          <span
                            className="neural-pulse inline-block h-2 w-2 rounded-full bg-[#7A5DC9]"
                            aria-hidden="true"
                          />
                          LIVE DEMO
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                        </a>
                      ) : (
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#1f2937]">
                          {project.status}
                        </span>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#7A5DC9]"
                      >
                        GITHUB
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
