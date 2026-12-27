import { ArrowUpRight, FileText } from 'lucide-react';
import {
  certificates,
  certificatesIntro,
} from '../data/portfolioData';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function CertificatesSection() {
  return (
    <section
      id="certificates"
      className="border-b border-[#292929] bg-[#F3EBDD]/55 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          eyebrow={certificatesIntro.eyebrow}
          headingLines={certificatesIntro.headingLines}
          subtitle={certificatesIntro.subtitle}
        />

        {/* Certifications & Participation (uniform 3-column grid) */}
        <div>
          <Reveal>
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-[#292929]/25 pb-3">
              <div className="flex items-center gap-3">
                <FileText
                  className="h-4 w-4 text-[#7A5DC9]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#171717] sm:text-sm">
                  Certifications &amp; Participation
                </h3>
              </div>
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#1f2937]">
                {String(certificates.length).padStart(2, '0')} CREDENTIALS
              </span>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {certificates.map((cert, idx) => {
              const displayIndex = cert.index || String(idx + 1).padStart(2, '0');
              return (
                <Reveal key={cert.id} delay={Math.min(idx * 0.04, 0.2)}>
                  <article className="shadow-hard-black-sm card-lift card-lift-black flex h-full flex-col justify-between border-[1.5px] border-[#292929] bg-[#FFFFFF] p-5 transition-colors hover:border-[#7A5DC9]">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#292929]/15 pb-2.5">
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A5DC9]">
                          #{displayIndex}
                        </span>
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.16em] text-[#1f2937]">
                          {cert.date}
                        </span>
                      </div>

                      <h4 className="font-display text-base font-bold leading-snug text-[#171717]">
                        {cert.title}
                      </h4>

                      <p className="mt-1.5 text-xs font-medium text-[#1f2937]">
                        {cert.issuer}
                      </p>

                      {cert.description && (
                        <p className="mt-2.5 text-xs leading-relaxed text-[#1f2937]">
                          {cert.description}
                        </p>
                      )}

                      {cert.credentialId && (
                        <p className="mt-2.5 font-display text-[10px] font-bold uppercase tracking-[0.12em] text-[#1f2937]">
                          ID: {cert.credentialId}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 border-t border-[#292929]/15 pt-3">
                      <a
                        href={cert.file}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-display text-[11px] font-bold uppercase tracking-[0.15em] text-[#171717] transition-colors hover:text-[#7A5DC9]"
                      >
                        View Certificate
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </a>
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
