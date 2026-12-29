"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [phase, setPhase] = useState<"intro" | "expand" | "reveal">("intro");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("expand"), 100);
    const t2 = setTimeout(() => setPhase("reveal"), 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        /* 背景：紙テクスチャ全面 */
        backgroundImage: "url('/images/a0c7a3c78d32.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* ① FVtext — 透過PNG（アルファあり）をそのまま重ねる。blend mode 不要 */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          zIndex: 1,
          pointerEvents: "none",
          transform:
            phase === "intro"
              ? "translate(-50%, -50%) scale(0.25)"
              : "translate(-50%, -50%) scale(1)",
          opacity: phase === "intro" ? 0 : 1,
          transition:
            phase === "expand"
              ? "transform 1200ms cubic-bezier(0.16,1,0.3,1), opacity 400ms ease-out"
              : "none",
        }}
      >
        <Image
          src="/images/FVtext.png"
          alt="七八製作所"
          width={1920}
          height={1089}
          priority
          style={{ width: "130vw", height: "auto", maxWidth: "none", display: "block" }}
        />
      </div>

      {/* ② 人物写真（切り抜き透過PNG）— FVtext の上に重ねる */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          pointerEvents: "none",
          opacity: phase === "reveal" ? 1 : 0,
          transition: "opacity 0.8s ease-out 0.3s",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/4471aa8df31f.png"
          alt="七八製作所のメンバー"
          style={{
            height: "100%",
            width: "auto",
            maxWidth: "none",
            display: "block",
          }}
        />
      </div>

      {/* ③ コピーテキスト — 中央やや下 */}
      <div
        style={{
          position: "absolute",
          top: "54%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 5,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          opacity: phase === "reveal" ? 1 : 0,
          transition: "opacity 0.6s ease-out 0.5s",
          whiteSpace: "nowrap",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(20px, 5.8vw, 68px)",
            fontWeight: 900,
            color: "#fff",
            lineHeight: 1.7,
            letterSpacing: "0.05em",
            textShadow: "2px 2px 10px rgba(0,0,0,0.65)",
            textAlign: "center",
            margin: 0,
          }}
        >
          会社の魅力は<br />
          求人票だけでは伝わらない。
        </h1>
        <p
          style={{
            fontSize: "clamp(11px, 1.8vw, 20px)",
            fontWeight: 700,
            color: "rgba(255,255,255,0.92)",
            letterSpacing: "0.12em",
            textShadow: "1px 1px 5px rgba(0,0,0,0.55)",
            margin: 0,
          }}
        >
          写真・動画・サイト・導線設計
        </p>
      </div>

      {/* ④ 七八製作所 — 下部中央 */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(20px, 12vh, 200px)",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 5,
          opacity: phase === "reveal" ? 1 : 0,
          transition: "opacity 0.6s ease-out 0.7s",
        }}
      >
        <Image
          src="/images/fv-logo.png"
          alt="七八製作所"
          width={214}
          height={49}
          style={{
            width: "clamp(140px, 15vw, 214px)",
            height: "auto",
            display: "block",
          }}
        />
      </div>
    </section>
  );
}
