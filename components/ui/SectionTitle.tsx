interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  title,
  subtitle,
  align = "center",
}: SectionTitleProps) {
  const alignment =
    align === "center"
      ? "text-center"
      : "text-left";

  return (
    <div className={alignment}>
      <h2 className="text-4xl font-bold tracking-tight text-gray-900">
        {title}
      </h2>

      {subtitle ? (
        <p className="mt-4 text-lg leading-7 text-gray-600">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}