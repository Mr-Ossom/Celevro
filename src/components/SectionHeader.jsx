/**
 * Reusable section header with label, heading, and optional description.
 * Matches the repeated pattern across SignatureCollection, FragranceNotes,
 * Testimonials, and Newsletter sections.
 */
export default function SectionHeader({
  label,
  title,
  description,
  align = 'left',
  maxDescWidth = 'max-w-md',
  titleSize = 'text-4xl md:text-5xl',
  className = '',
}) {
  const alignClasses = align === 'center' ? 'items-center text-center' : '';

  return (
    <div className={`flex flex-col gap-3 ${alignClasses} ${className}`}>
      <span className="font-sans text-[10px] text-cyan-400 tracking-[0.3em] uppercase font-bold">
        {label}
      </span>
      <h2 className={`font-serif ${titleSize} text-white tracking-wide`}>
        {title}
      </h2>
      {description && (
        <p className={`font-sans text-sm text-gray-400 ${maxDescWidth} leading-relaxed font-light mt-2`}>
          {description}
        </p>
      )}
    </div>
  );
}
