"use client";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "@/components/animations/useInView";
import KarutaCard from "./Service/KarutaCard";
import Makimono from "./Service/Makimono";

const cards = [
  {
    kanji: "撮",
    imageSrc: "/images/「撮」カルタの画像.png",
    kanjiSrc: "/images/撮文字.png",
    title: "動画・写真撮影",
    body: "働く人の表情、現場の雰囲気、企業の価値観を写真や動画で可視化します。採用活動では、言葉だけでは伝わりにくい「空気感」や「信頼感」が大切です。会社紹介、社員インタビュー、現場撮影、SNS用コンテンツなど、用途に合わせた撮影・編集を行います。",
    rotate: 2,
  },
  {
    kanji: "制",
    imageSrc: "/images/「制」カルタの画像.png",
    kanjiSrc: "/images/「制」文字.png",
    title: "サイト制作",
    body: "採用サイト・コーポレートサイト・サービスサイトなど、企業の目的に合わせたWEBサイトを制作します。採用において大切な「会社の魅力」「働く人の想い」「現場の空気感」を丁寧に設計し、求職者に伝わるサイトづくりを行います。",
    rotate: -3,
  },
  {
    kanji: "求",
    imageSrc: "/images/「求」カルタの画像.png",
    kanjiSrc: "/images/「求」文字.png",
    title: "求人プラットフォーム",
    body: "企業と求職者をより自然につなぐ、採用特化型の求人プラットフォームを展開します。求人情報だけでなく、会社の想いや働く環境、人の魅力まで伝えることで、ミスマッチの少ない採用を目指します。",
    rotate: -1,
  },
  {
    kanji: "開",
    imageSrc: "/images/「開」カルタの画像.png",
    kanjiSrc: "/images/「開」文字.png",
    title: "システム開発",
    body: "採用活動や業務効率化を支えるシステムの開発を行います。応募管理、求人情報の更新、社内業務の効率化など、企業ごとの課題に合わせた使いやすい仕組みを構築します。",
    rotate: 3,
  },
  {
    kanji: "運",
    imageSrc: "/images/「運」カルタの画像.png",
    kanjiSrc: "/images/「運」文字.png",
    title: "SNS運用",
    body: "採用に向けたSNS発信を企画から投稿制作、運用までサポートします。企業の日常、社員の魅力、仕事のやりがいを継続的に発信することで、求職者との接点を増やします。",
    rotate: -2,
  },
];

export default function Service() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section
      id="service"
      ref={ref}
      style={{
        backgroundColor: "var(--color-brand-navy)",
        backgroundImage: "url('/images/service-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        paddingTop: "clamp(60px, 8vw, 148px)",
        paddingBottom: "clamp(60px, 8vw, 120px)",
      }}
    >
      {/* セクションタイトル */}
      <div
        style={{
          paddingLeft: "clamp(20px, 5vw, 167px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "clamp(8px, 1vw, 12px)",
        }}
      >
        <Image
          src="/images/service-title.png"
          alt="Service"
          width={290}
          height={83}
          style={{
            width: "clamp(190px, 18vw, 290px)",
            height: "auto",
            display: "block",
          }}
        />
        <span
          style={{
            color: "#fff",
            fontSize: "clamp(24px, 2.5vw, 40px)",
            fontWeight: 700,
            lineHeight: 1,
            letterSpacing: "0.02em",
          }}
        >
          事業紹介
        </span>
      </div>

      {/* ── スキャッタード カルタ配置（デスクトップ） ── */}
      <div
        className="karuta-grid"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 1240,
          margin: "clamp(26px, 4vw, 48px) auto 0",
          height: "clamp(720px, 88vw, 1040px)",
        }}
      >
        {/* 撮 — 左上 */}
        <div
          className="karuta-card-wrapper"
          style={{ position: "absolute", left: "12%", top: "6%", zIndex: 2 }}
        >
          <KarutaCard {...cards[0]} delay={0} visible={inView} />
        </div>

        {/* 制 — 右上 */}
        <div
          className="karuta-card-wrapper"
          style={{ position: "absolute", right: "8%", top: "2%", zIndex: 2 }}
        >
          <KarutaCard {...cards[1]} delay={150} visible={inView} />
        </div>

        {/* 運 — 中央（最前面） */}
        <div
          className="karuta-card-wrapper"
          style={{
            position: "absolute",
            left: "50%",
            top: "35%",
            transform: "translateX(-50%)",
            zIndex: 5,
          }}
        >
          <KarutaCard {...cards[4]} delay={350} visible={inView} />
        </div>

        {/* 求 — 左（運に近づける） */}
        <div
          className="karuta-card-wrapper"
          style={{ position: "absolute", left: "13%", top: "56%", zIndex: 1 }}
        >
          <KarutaCard {...cards[2]} delay={250} visible={inView} />
        </div>

        {/* 開 — 右（運に近づける） */}
        <div
          className="karuta-card-wrapper"
          style={{ position: "absolute", right: "15%", top: "54%", zIndex: 1 }}
        >
          <KarutaCard {...cards[3]} delay={250} visible={inView} />
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: "clamp(32px, 4vw, 56px)" }}>
        <Link href="/services" className="top-more-link">
          事業内容を詳しく見る
        </Link>
      </div>

      {/* 巻物 — だからできること */}
      <div style={{ paddingTop: "clamp(60px, 8vw, 120px)" }}>
        <Makimono />
      </div>

      {/* ── モバイル用フォールバック ── */}
      <style>{`
        @media (max-width: 900px) {
          .karuta-grid {
            position: static !important;
            height: auto !important;
            display: flex !important;
            flex-wrap: wrap;
            gap: clamp(20px, 4vw, 36px);
            justify-content: center;
            padding: 24px clamp(16px, 4vw, 40px);
          }
          .karuta-card-wrapper {
            position: static !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
