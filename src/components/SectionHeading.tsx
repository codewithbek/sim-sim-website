type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const titleClass = tone === "dark" ? "text-ivory" : "text-brown";
  const bodyClass = tone === "dark" ? "text-ivory/78" : "text-muted-foreground";

  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h2 className={`text-4xl font-semibold leading-tight md:text-6xl ${titleClass}`}>{title}</h2>
      {description ? (
        <p className={`mt-5 text-base leading-8 md:text-lg ${bodyClass}`}>{description}</p>
      ) : null}
    </div>
  );
}
