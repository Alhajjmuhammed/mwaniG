export default function PageHeader({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <header className="px-5 pt-8 pb-4">
      <p className="eyebrow text-tide-deep mb-1">{eyebrow}</p>
      <h1 className="font-display text-3xl font-semibold text-seagrass leading-tight">
        {title}
      </h1>
      {sub && <p className="mt-1.5 text-sm text-ink/60">{sub}</p>}
    </header>
  );
}
