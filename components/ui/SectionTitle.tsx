interface SectionTitleProps {
  en: string;
  ja: string;
  light?: boolean;
}

export default function SectionTitle({ en, ja, light = false }: SectionTitleProps) {
  const color = light ? "#fff" : "var(--color-brand-navy)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span
        style={{
          fontSize: "clamp(48px, 5vw, 80px)",
          fontWeight: 700,
          lineHeight: 0.9,
          color,
          letterSpacing: "-0.02em",
          fontFamily: "Georgia, serif",
        }}
      >
        {en}
      </span>
      <span
        style={{
          fontSize: 30,
          fontWeight: 700,
          lineHeight: "70px",
          color,
        }}
      >
        {ja}
      </span>
    </div>
  );
}
