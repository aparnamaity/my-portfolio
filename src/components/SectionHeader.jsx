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
        <span className="flex items-center" aria-hidden="true">
          <span className="h-[2px] w-7 bg-[#7A5DC9]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#7A5DC9]" />
        </span>
        <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#7A5DC9]">
          {eyebrow}
        </span>
      </div>

      <h2
        className={`font-display text-[2.45rem] font-bold uppercase leading-[1.05] tracking-[0.015em] sm:text-6xl md:text-7xl lg:text-[4.65rem] ${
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
            dark ? 'text-[#D4CFC7]' : 'text-[#1f2937]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
