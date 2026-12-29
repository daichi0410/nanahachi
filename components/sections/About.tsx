"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useInView } from "@/components/animations/useInView";

const photos = [
  { id: 1, src: "/images/about01.png", rotate: -3 },
  { id: 2, src: "/images/about02.png", rotate: 2 },
  { id: 3, src: "/images/about03.png", rotate: -1 },
];

// slot 0 = front, slot 1 = middle, slot 2 = back
const SLOT_TRANSFORMS = [
  // slot 0: front – centered, base rotation only
  (rotate: number) => `rotate(${rotate}deg)`,
  // slot 1: middle – peek upper-right, additional tilt
  (rotate: number) => `translateX(24px) translateY(-20px) rotate(${rotate + 9}deg)`,
  // slot 2: back – peek further upper-right, most tilt
  (rotate: number) => `translateX(44px) translateY(-38px) rotate(${rotate + 17}deg)`,
];

function PhotoStack({ inView }: { inView: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % photos.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <div
      className="about-photo-stack"
      style={{
        position: "relative",
        width: "100%",
        maxWidth: 520,
        height: "clamp(360px, 46vw, 580px)",
      }}
    >
      {photos.map((photo, i) => {
        // Which slot is this photo currently in?
        const slot = ((i - activeIdx) + photos.length) % photos.length;
        const zIndex = slot === 0 ? 3 : slot === 1 ? 2 : 1;
        const transform = SLOT_TRANSFORMS[slot](photo.rotate);
        const shadow =
          slot === 0
            ? "drop-shadow(2px 8px 24px rgba(0,0,0,0.40))"
            : "drop-shadow(1px 4px 14px rgba(0,0,0,0.28))";

        return (
          <div
            key={photo.id}
            className={`about-photo-card about-photo-card--${slot}`}
            style={{
              position: "absolute",
              inset: 0,
              zIndex,
              transform,
              transition: "transform 0.8s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            <Image
              src={photo.src}
              alt={`七八製作所の写真 ${photo.id}`}
              fill
              style={{
                objectFit: "contain",
                objectPosition: "center center",
                filter: shadow,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.2 });

  return (
    <section
      id="about"
      ref={ref}
      className="about-section"
      style={{
        backgroundColor: "var(--color-bg-cream)",
        paddingTop: "clamp(60px, 8vw, 120px)",
        paddingBottom: "clamp(60px, 8vw, 120px)",
        paddingLeft: "clamp(20px, 5vw, 172px)",
        paddingRight: "clamp(20px, 5vw, 100px)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "clamp(40px, 6vw, 80px)",
          maxWidth: 1600,
          margin: "0 auto",
        }}
        className="md-grid-2col"
      >
        {/* 左カラム */}
        <div
          className="about-copy-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "clamp(54px, 5vw, 64px) 1fr",
            rowGap: "clamp(24px, 3vw, 42px)",
            maxWidth: 720,
          }}
        >
          {/* セクションタイトル */}
          <div
            className="about-kicker"
            style={{
              gridColumn: "1 / -1",
              gridRow: 1,
            }}
          >
            <Image
              src="/images/about-text.png"
              alt="ABOUT"
              width={200}
              height={80}
              style={{
                objectFit: "contain",
                objectPosition: "left",
                height: "clamp(48px, 6vw, 80px)",
                width: "auto",
              }}
            />
          </div>

          {/* 大見出し */}
          <h2
            className="about-heading"
            style={{
              gridColumn: 2,
              gridRow: 1,
              fontSize: "clamp(20px, 4.0vw, 54px)",
              textShadow: "0px 1px 4px rgba(0,0,0,0.25)",
              fontWeight: 700,
              lineHeight: 1.55,
              color: "var(--color-brand-navy)",
              margin: "clamp(28px, 1.6vw, 22px) 0px 0px",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
            }}
          >
            単なる制作会社でも、
            <br />
            人材会社でもない。
          </h2>

          {/* サブ見出し */}
          <p
            className="about-lead"
            style={{
              gridColumn: 2,
              fontSize: "clamp(18px, 2.2vw, 25px)",
              fontWeight: 700,
              lineHeight: 1.6,
              color: "var(--color-brand-navy)",
              margin: 0,
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease-out 0.15s, transform 0.7s ease-out 0.15s",
            }}
          >
            企業の魅力を、採用につながる形で
            <br />
            設計し、伝え、出会いをつくる会社です。
          </p>

          {/* 本文 */}
          <p
            className="about-body"
            style={{
              gridColumn: 2,
              fontSize: 14.5,
              fontWeight: 400,
              lineHeight: "30px",
              color: "var(--color-text)",
              margin: 0,
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease-out 0.3s, transform 0.7s ease-out 0.3s",
            }}
          >
            求人票だけでは、会社の本当の魅力は伝わりません。<br />
            人柄、雰囲気、働く空気感——<br />
            それを言葉にし、写真や動画に落とし込み、サイトという形にして、届くべき人に届ける。<br />
            つくる過程そのものに価値があると、私たちは信じています。<br />
            インタビューし、撮影し、言語化する。<br />
            その一連の体験が、会社の文化を深め、社員の誇りを育てる。<br />
            採用を、会社みんなでつくるものにしたい。それが七八製作所の出発点です。
          </p>
        </div>

        {/* 右カラム — 写真スタック */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            opacity: inView ? 1 : 0,
            transition: "opacity 0.8s ease-out 0.2s",
          }}
        >
          <PhotoStack inView={inView} />
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .md-grid-2col {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 700px) {
          .about-section {
            overflow: hidden;
          }
          .about-copy-grid {
            grid-template-columns: 1fr !important;
          }
          .about-kicker,
          .about-heading,
          .about-lead,
          .about-body {
            grid-column: 1 !important;
            grid-row: auto !important;
          }
          .about-heading {
            margin-top: 0 !important;
          }
          .about-photo-stack {
            width: 78% !important;
            height: clamp(260px, 78vw, 330px) !important;
            margin: 0 auto;
          }
          .about-photo-card--1 {
            transform: translateX(12px) translateY(-10px) rotate(11deg) !important;
          }
          .about-photo-card--2 {
            transform: translateX(22px) translateY(-18px) rotate(16deg) !important;
          }
        }
      `}</style>
    </section>
  );
}
