import { ArrowUpRight, BadgeCheck, Image as ImageIcon } from 'lucide-react';
import { certificates, certificatesIntro } from '../data/portfolioData';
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

        <div className="grid gap-6 md:grid-cols-3 md:gap-7">
          {certificates.map((cert, idx) => {
            const isPurple = cert.shadow === 'purple';
            return (
              <Reveal key={cert.index + cert.title} delay={idx * 0.08}>
                <article
                  className={`card-lift group flex h-full flex-col overflow-hidden border-[1.5px] border-[#292929] bg-[#FFFFFF] ${
                    isPurple
                      ? 'shadow-hard-purple card-lift-purple'
                      : 'shadow-hard-black card-lift-black'
                  }`}
                >
                  {/* Signature solid black top header bar echoing Education cards */}
                  <div className="flex items-center justify-between bg-[#111111] px-5 py-2.5">
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#F9F3E7]">
                      CERT {cert.index}
                    </span>
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#A8A29B]">
                      {cert.date}
                    </span>
                  </div>

                  {/* Certificate image / preview placeholder */}
                  <div className="relative aspect-[16/10] overflow-hidden border-b-[1.5px] border-[#292929] bg-[#F9F3E7]">
                    {cert.image ? (
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate preview`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center">
                        <div className="mb-2.5 flex h-10 w-10 items-center justify-center border-[1.5px] border-[#292929] bg-[#FFFFFF] text-[#7A5DC9]">
                          <ImageIcon className="h-4 w-4" strokeWidth={1.75} />
                        </div>
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#171717]">
                          CERTIFICATE IMAGE {cert.index}
                        </span>
                        <span className="mt-1 text-[10px] text-[#77716B]">
                          Add /public/images/cert-{Number(cert.index)}.jpg
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Certificate details */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start gap-2.5">
                        <BadgeCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#7A5DC9]"
                          strokeWidth={2}
                        />
                        <h3 className="font-display text-base font-bold leading-snug text-[#171717] sm:text-lg">
                          {cert.title}
                        </h3>
                      </div>

                      <p className="mt-2 text-xs font-medium text-[#77716B] sm:text-sm">
                        {cert.issuer}
                      </p>

                      {cert.credentialId && (
                        <p className="mt-2 font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#77716B]">
                          ID: {cert.credentialId}
                        </p>
                      )}

                      {cert.skills.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {cert.skills.map((skill) => (
                            <span
                              key={skill}
                              className="border border-[#292929]/35 bg-[#F9F3E7] px-2.5 py-1 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-[#171717]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 border-t border-[#292929]/15 pt-3.5">
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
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
