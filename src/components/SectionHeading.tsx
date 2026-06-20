type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "ssi-section-header ssi-section-header-center"
          : "ssi-section-header"
      }
    >
      <p className="ssi-eyebrow">{eyebrow}</p>
      <h2 className="ssi-section-title">{title}</h2>
      {text ? <p className="ssi-section-copy">{text}</p> : null}
    </div>
  );
}