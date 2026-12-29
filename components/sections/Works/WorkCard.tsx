import Image from "next/image";

interface WorkCardProps {
  href: string;
  imageSrc: string;
  alt: string;
  category: string;
  description: string;
  isActive?: boolean;
  title: string;
  themeColor: string;
}

export default function WorkCard({ href, imageSrc, alt, category, description, isActive = false, title, themeColor }: WorkCardProps) {
  return (
    <a
      href={href}
      className={`work-card${isActive ? " is-active" : ""}`}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={`${title}の実績を見る`}
      style={{
        flex: "0 0 clamp(310px, 36vw, 560px)",
        display: "block",
        position: "relative",
        overflow: "hidden",
        padding: "clamp(22px, 3.2vw, 38px) clamp(20px, 3.3vw, 40px) clamp(46px, 5.8vw, 88px)",
        border: `4px solid ${themeColor}`,
        backgroundColor: "#fff",
        color: "inherit",
        textDecoration: "none",
      }}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: "570 / 324",
          overflow: "hidden",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.22)",
        }}
      >
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes="(max-width: 767px) 72vw, (max-width: 1200px) 31vw, 480px"
          quality={90}
          style={{ objectFit: "cover" }}
        />
      </div>

      <div style={{ marginTop: "clamp(24px, 3vw, 38px)" }}>
        <span
          style={{
            display: "inline-flex",
            minWidth: "clamp(128px, 11vw, 140px)",
            height: "clamp(30px, 2.8vw, 36px)",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: themeColor,
            color: "#fff",
            fontSize: "clamp(15px, 1.45vw, 18px)",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          {category}
        </span>

        <h3
          style={{
            margin: "clamp(22px, 2.6vw, 28px) 0 clamp(14px, 1.7vw, 20px)",
            color: "var(--color-text)",
            fontSize: "clamp(22px, 2.2vw, 28px)",
            fontWeight: 800,
            lineHeight: 1.35,
          }}
        >
          {title}
        </h3>

        <p
          style={{
            margin: 0,
            color: "var(--color-text)",
            fontSize: "clamp(15px, 1.45vw, 17px)",
            fontWeight: 500,
            lineHeight: 1.8,
          }}
        >
          {description}
        </p>
      </div>
    </a>
  );
}
