"use client";
interface CtaButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}

export default function CtaButton({ children, href, onClick, type = "button", className = "" }: CtaButtonProps) {
  const style: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "min(331px, 100%)",
    height: 95,
    backgroundColor: "var(--color-accent-red)",
    color: "#fff",
    fontSize: "clamp(18px, 2vw, 26px)",
    fontWeight: 700,
    lineHeight: 1,
    border: "none",
    cursor: "pointer",
    boxShadow: "var(--shadow-cta)",
    transition: "opacity 0.2s",
    textDecoration: "none",
  };

  if (href) {
    return (
      <a href={href} style={style} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} style={style} className={className}>
      {children}
    </button>
  );
}
