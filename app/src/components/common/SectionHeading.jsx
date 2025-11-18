export const SectionHeading = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={align === 'center' ? 'text-center' : 'text-left'}>
    {eyebrow && <p className="uppercase tracking-[0.3em] text-xs text-brand-red">{eyebrow}</p>}
    <h2 className="mt-2 text-3xl font-semibold text-brand-black">{title}</h2>
    {description && <p className="mt-3 max-w-2xl text-base text-brand-black/70">{description}</p>}
  </div>
);
