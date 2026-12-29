import Image from "next/image";

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "" }: LogoProps) {
  return (
    <span
      className={className}
      style={{
        fontFamily: "Inter, sans-serif",
        fontWeight: 700,
        fontSize: 26,
        color: "#333333",
        letterSpacing: "-0.02em",
      }}
    >
      七八製作所
    </span>
  );
}
