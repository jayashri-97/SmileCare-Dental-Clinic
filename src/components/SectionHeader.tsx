interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: 'center' | 'left';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-teal-50/90 px-3.5 py-1 text-xs font-semibold tracking-wider text-teal-700 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
        {description}
      </p>
    </div>
  );
}
