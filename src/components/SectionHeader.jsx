import Reveal from './Reveal';

export default function SectionHeader({
  eyebrow,
  headingLines = [],
  subtitle,
  dark = false,
  className = '',
}) {
  return (
    <Reveal className={`mb-10 md:mb-14 ${className}`}>
      <div className="mb-4 flex items-center gap-3">
        <span className="h-[2px] w-8 bg-[#7A5DC9]" aria-hidden="true" />
        <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#7A5DC9]">
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-[2.6rem] font-bold uppercase leading-[0.94] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[4.8rem] ${
          dark ? 'text-white' : 'text-[#171717]'
        }`}
      >
        {headingLines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </h2>

      {subtitle && (
        <p
          className={`mt-5 max-w-xl text-sm leading-relaxed sm:text-base ${
            dark ? 'text-[#A8A29B]' : 'text-[#77716B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
