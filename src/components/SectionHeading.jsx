export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`} data-reveal>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-gold">{eyebrow}</p>}
      <h2 className="text-3xl font-black tracking-tight text-chocolate sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-sm leading-7 text-chocolate/70 sm:text-base">{description}</p>}
    </div>
  );
}
