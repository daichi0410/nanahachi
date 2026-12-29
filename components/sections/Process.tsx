"use client";
import Image from "next/image";
import { useInView } from "@/components/animations/useInView";
import WorkCard from "./Works/WorkCard";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { works } from "@/data/works";

const processCards = [
  { src: "/images/process-hearing.png", alt: "ヒアリング・企業理解", width: 429, height: 540, className: "process-card--hearing" },
  { src: "/images/process-photoshot.png", alt: "取材・撮影", width: 440, height: 555, className: "process-card--photoshoot" },
  { src: "/images/process-setup.png", alt: "言語化・設計", width: 470, height: 585, className: "process-card--setup" },
  { src: "/images/process-manufacturing.png", alt: "制作・実装", width: 390, height: 505, className: "process-card--manufacturing" },
  { src: "/images/process-improve.png", alt: "運用・改善・伴走", width: 370, height: 485, className: "process-card--improve" },
];

const processPeople = [
  { src: "/images/process-person01.png", width: 288, height: 349, className: "process-person--01" },
  { src: "/images/process-person02.png", width: 360, height: 485, className: "process-person--02" },
  { src: "/images/process-person03.png", width: 412, height: 491, className: "process-person--03" },
  { src: "/images/process-person04.png", width: 255, height: 383, className: "process-person--04" },
  { src: "/images/process-person05.png", width: 335, height: 558, className: "process-person--05" },
];

const workCards = works.map((w) => ({
  title: w.title,
  category: w.category,
  imageSrc: w.thumbnail,
  alt: w.alt,
  description: w.description,
  href: `/works/${w.slug}`,
  themeColor: w.themeColor,
}));

export default function Process() {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const worksViewportRef = useRef<HTMLDivElement>(null);
  const [activeWorkIndex, setActiveWorkIndex] = useState(1);

  useEffect(() => {
    const viewport = worksViewportRef.current;
    if (!viewport) return;

    let frameId = 0;
    const updateActiveCard = () => {
      const cards = Array.from(viewport.querySelectorAll<HTMLElement>(".work-card"));
      if (cards.length === 0) return;

      const viewportRect = viewport.getBoundingClientRect();
      const viewportCenter = viewportRect.left + viewportRect.width / 2;
      let nextIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      cards.forEach((card, index) => {
        const cardRect = card.getBoundingClientRect();
        const cardCenter = cardRect.left + cardRect.width / 2;
        const distance = Math.abs(cardCenter - viewportCenter);

        if (distance < nearestDistance) {
          nearestDistance = distance;
          nextIndex = index;
        }
      });

      setActiveWorkIndex(nextIndex);
    };

    const requestUpdate = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateActiveCard);
    };

    requestUpdate();
    viewport.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      viewport.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, []);

  return (
    <section id="process">
      <div ref={ref} className={`process-stage${inView ? " is-visible" : ""}`}>
        <div className="process-intro">
          <Image src="/images/process-title.png" alt="PROCESS" width={325} height={95} className="process-title" />
          <p className="process-kicker">制作工程</p>
          <h2>相談から運用まで、ずっと一緒に。</h2>
          <p className="process-lead">
            七八製作所は、納品して終わりではありません。
            <br />
            採用という長い旅路を、伴走します。
          </p>
        </div>

        <div className="process-cards">
          {processCards.map((card, i) => (
            <Image
              key={card.src}
              src={card.src}
              alt={card.alt}
              width={card.width}
              height={card.height}
              className={`process-card ${card.className}`}
              style={{ transitionDelay: `${0.12 + i * 0.08}s` }}
            />
          ))}
        </div>

        <div className="process-people" aria-hidden="true">
          {processPeople.map((person, i) => (
            <Image
              key={person.src}
              src={person.src}
              alt=""
              width={person.width}
              height={person.height}
              className={`process-person ${person.className}`}
              style={{ animationDelay: `${i * -0.65}s` }}
            />
          ))}
        </div>
      </div>

      {/* 下半分 — WORKS / 紺背景 */}
      <div
        id="works"
        style={{
          backgroundColor: "var(--color-brand-navy-dark)",
          backgroundImage: "url('/images/works-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          backgroundRepeat: "repeat-y",
          marginTop: "-1px",
          paddingTop: "clamp(190px, 22vw, 330px)",
          paddingBottom: "clamp(70px, 9vw, 130px)",
          position: "relative",
        }}
      >
        <Image
          src="/images/works-people.png"
          alt="七八製作所のメンバー"
          width={865}
          height={714}
          style={{
            position: "absolute",
            left: "50%",
            top: "clamp(-130px, -8vw, -70px)",
            transform: "translateX(-50%)",
            width: "clamp(320px, 48vw, 620px)",
            height: "auto",
            zIndex: 10,
            pointerEvents: "none",
          }}
        />

        {/* ヘッダー行 */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            paddingLeft: "clamp(20px, 7vw, 160px)",
            paddingRight: "clamp(20px, 7vw, 160px)",
            marginBottom: "clamp(24px, 4vw, 48px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "clamp(8px, 1vw, 12px)",
            }}
          >
            <Image
              src="/images/works-title.png"
              alt="WORKS"
              width={265}
              height={85}
              style={{
                width: "clamp(150px, 16vw, 265px)",
                height: "auto",
                display: "block",
              }}
            />
            <span
              style={{
                color: "#fff",
                fontSize: "clamp(20px, 2vw, 32px)",
                fontWeight: 800,
                lineHeight: 1,
              }}
            >
              制作事例
            </span>
          </div>
        </div>

        {/* カルーセル */}
        <div
          ref={worksViewportRef}
          className="works-viewport"
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            gap: "clamp(16px, 2vw, 28px)",
            paddingLeft: "clamp(20px, 7vw, 160px)",
            paddingRight: "clamp(20px, 7vw, 160px)",
            paddingBottom: 8,
          }}
        >
          {workCards.map((card, i) => (
            <WorkCard key={card.href} isActive={i === activeWorkIndex} {...card} />
          ))}
        </div>

        <div style={{ position: "relative", zIndex: 2, display: "flex", justifyContent: "center", marginTop: "clamp(36px, 4vw, 56px)" }}>
          <Link href="/works" className="top-more-link">
            制作実績一覧を見る
          </Link>
        </div>
      </div>
    </section>
  );
}
