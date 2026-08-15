interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${centered ? "text-center" : ""}`}>
      <div className="flex items-center gap-3 mb-4">
        {centered && <div className="h-px flex-1 bg-neutral-800" />}
        <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider whitespace-nowrap">
          {title}
        </h2>
        {centered && <div className="h-px flex-1 bg-neutral-800" />}
      </div>
      {subtitle && (
        <p className="text-neutral-400 text-sm max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}