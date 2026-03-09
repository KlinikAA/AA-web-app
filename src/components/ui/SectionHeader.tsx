interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      {badge && (
        <span className="inline-block bg-its-blue/10 text-its-blue px-4 py-1.5 rounded-full text-sm font-semibold mb-4 tracking-wide uppercase">
          {badge}
        </span>
      )}
      <h2 className="heading-2 mb-4">{title}</h2>
      {subtitle && (
        <p
          className={`text-gray-600 text-lg ${
            centered ? "max-w-2xl mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
