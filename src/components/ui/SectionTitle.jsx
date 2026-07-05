export default function SectionTitle({
  eyebrow,
  title,
  description,
}) {
  return (
    <div className="max-w-3xl">

      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-blue">
          {eyebrow}
        </p>
      )}

      <h2 className="text-5xl font-black leading-none md:text-7xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 text-lg leading-8 text-neutral-600">
          {description}
        </p>
      )}

    </div>
  );
}