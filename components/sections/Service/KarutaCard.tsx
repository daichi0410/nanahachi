"use client";
import Image from "next/image";

interface KarutaCardProps {
  kanji: string;
  title: string;
  body: string;
  rotate: number;
  delay: number;
  visible: boolean;
  imageSrc: string;
  kanjiSrc: string;
}

export default function KarutaCard({ kanji, title, body, rotate, delay, visible, imageSrc, kanjiSrc }: KarutaCardProps) {
  return (
    <div
      style={{
        width: "clamp(210px, 24vw, 330px)",
        backgroundColor: "var(--color-bg-cream)",
        border: "4px solid var(--color-accent-red)",
        boxShadow: visible ? "var(--shadow-card)" : "0 0 0 rgba(0,0,0,0)",
        borderRadius: 2,
        padding: "clamp(14px, 2.2vw, 24px)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        gap: 12,
        opacity: visible ? 1 : 0,
        transform: visible
          ? `scale(1) rotate(${rotate}deg) translateY(0)`
          : `scale(0.6) rotate(-8deg) translateY(-40px)`,
        transition: `opacity 0.5s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, box-shadow 0.5s ease ${delay}ms`,
        overflow: "hidden",
      }}
    >
      {/* カルタ背景テクスチャ */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          mixBlendMode: "multiply",
          opacity: 0.35,
          pointerEvents: "none",
        }}
      >
        <Image src="/images/カルタ背景.png" alt="" fill style={{ objectFit: "cover" }} />
      </div>

      {/* イラスト領域 */}
      <div
        style={{
          width: "100%",
          aspectRatio: "1/0.9",
          position: "relative",
          borderRadius: 2,
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <Image
          src={imageSrc}
          alt={`${kanji}のイラスト`}
          fill
          style={{ objectFit: "contain" }}
        />
      </div>

      {/* 右上 — 単漢字サークル */}
      <div
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          width: "clamp(52px, 5vw, 60px)",
          height: "clamp(52px, 5vw, 60px)",
          backgroundColor: "#fff",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <Image
          src={kanjiSrc}
          alt={kanji}
          width={48}
          height={48}
          style={{ width: "78%", height: "78%", objectFit: "contain" }}
        />
      </div>

      {/* カードタイトル */}
      <h3 style={{ fontSize: "clamp(16px, 1.6vw, 21px)", fontWeight: 700, color: "var(--color-brand-navy)", position: "relative", zIndex: 1 }}>
        {title}
      </h3>

      {/* 本文 */}
      <p style={{ fontSize: 12, lineHeight: "21px", color: "var(--color-text)", position: "relative", zIndex: 1 }}>
        {body}
      </p>
    </div>
  );
}
