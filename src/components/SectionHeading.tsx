type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

// En-tête commun aux quatre sections pour garder un rythme visuel identique.
export default function SectionHeading({eyebrow, title, description}: Props) {
  return (
    <div className="mb-10 max-w-3xl">
      <span className="inline-flex items-center rounded-full border border-brand/30 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>
      )}
    </div>
  );
}
