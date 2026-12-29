"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useInView } from "@/components/animations/useInView";

const items = [
  {
    num: "01",
    icon: "/images/巻物01画像.png",
    title: "採用とクリエイティブを、分けずに考える。",
    desc: "「採用担当」と「制作会社」が別々に動くと、温度感がズレる。\n七八製作所はその境界をなくし、採用の文脈からクリエイティブを設計します。だから、働く。",
    iconRight: true,
  },
  {
    num: "02",
    icon: "/images/巻物02画像.png",
    title: "取材・写真・動画まで一気通貫で支援できる。",
    desc: "外注先が複数に分かれると、品質もトーンも揃わなくなる。\n七八製作所なら、インタビューから撮影、編集、掲載まで、一つのチームが一気に動きます。ブレない、ズれない。",
    iconRight: false,
  },
  {
    num: "03",
    icon: "/images/巻物03画像.png",
    title: "会社全体を巻き込む、伴走型の制作ができる。",
    desc: "社長だけが語っても、採用は動かない。社員の言葉、現場の空気、チームの関係性——\nそれを引き出すのが七八製作所の仕事。つくる過程で、会社が変わっていく。",
    iconRight: true,
  },
  {
    num: "04",
    icon: "/images/巻物05画像.png",
    title: "求人プラットフォームまで、視野に入れた設計ができる。",
    desc: "今は受注で一緒に動く。将来は、それが自社の求人プラットフォームという形で広がっていく。\n今つくるものが、未来の採用インフラになる。",
    iconRight: false,
  },
];

export default function Makimono() {
  const { ref, inView } = useInView({ threshold: 0.15 });
  const [hasStartedOpening, setHasStartedOpening] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => setHasStartedOpening(true), 120);
    return () => clearTimeout(timer);
  }, [inView]);

  return (
    <div
      ref={ref}
      className="makimono"
      style={{
        position: "relative",
        maxWidth: 1180,
        margin: "0 auto",
        paddingTop: "clamp(32px, 5vw, 64px)",
        paddingLeft: "clamp(16px, 4vw, 64px)",
        paddingRight: "clamp(16px, 4vw, 64px)",
      }}
    >
      {/* 巻物コンテナ */}
      <div
        className="makimono-shell"
        style={{
          display: "flex",
          alignItems: "center",
          height: "clamp(540px, 56vw, 760px)",
          overflow: "visible",
        }}
      >
        {/* ── 左端の棒：巻物_閉.png を自然な比率で全表示 ── */}
        <div
          className="makimono-rod"
          style={{
            flexShrink: 0,
            lineHeight: 0,
            height: "100%",
            width: "clamp(78px, 8.1vw, 110px)",
            position: "relative",
            zIndex: 2,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={hasStartedOpening ? "/images/makimono-close.png" : "/images/巻物_閉.png"}
            alt="巻物の棒"
            className="makimono-rod-image"
            style={{ display: "block", height: "100%", width: "auto" }}
          />
        </div>

        {/* ── 紙部分：左から右へ clip-path で開く ── */}
        <div
          className="makimono-paper"
          style={{
            flex: 1,
            height: "calc(100% - clamp(48px, 6vw, 66px))",
            marginLeft: "clamp(-32px, -2.4vw, -18px)",
            overflow: "hidden",
            clipPath: inView ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
            transition: "clip-path 1s cubic-bezier(0.16,1,0.3,1)",
            position: "relative",
            zIndex: 1,
            padding: "clamp(18px, 2.2vw, 32px) clamp(20px, 3vw, 46px)",
          }}
        >
          {/* 和紙テクスチャ背景 */}
          <Image
            src="/images/makimono_bg.png"
            alt=""
            fill
            style={{ objectFit: "cover", zIndex: 0 }}
          />
          {/* コンテンツ本体 */}
          <div className="makimono-content" style={{ position: "relative", zIndex: 1 }}>

            {/* タイトル画像 */}
            <div
              className="makimono-title"
              style={{
                marginBottom: "clamp(12px, 2vw, 32px)",
                opacity: inView ? 1 : 0,
                transition: "opacity 0.5s ease-out 0.35s",
              }}
            >
              <Image
                src="/images/巻物部分のタイトル.png"
                alt="「七八製作所」だからできること。"
                width={860}
                height={204}
                style={{ width: "clamp(220px, 45%, 560px)", height: "auto", margin: "0 auto" }}
              />
            </div>

            {/* 4 項目 */}
            <div
              className="makimono-items"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "clamp(14px, 2vw, 28px)",
              }}
            >
              {items.map((item, i) => (
                <div
                  key={item.num}
                  className="makimono-item"
                  style={{
                    display: "flex",
                    flexDirection: item.iconRight ? "row" : "row-reverse",
                    alignItems: "center",
                    gap: "clamp(16px, 3vw, 48px)",
                    opacity: inView ? 1 : 0,
                    transform: inView ? "translateY(0)" : "translateY(16px)",
                    transition: `opacity 0.5s ease-out ${0.5 + i * 0.2}s, transform 0.5s ease-out ${0.5 + i * 0.2}s`,
                  }}
                >
                  {/* テキストエリア（大きな透かし数字付き） */}
                  <div className="makimono-text" style={{ flex: 1, position: "relative" }}>
                    {/* 透かし番号 */}
                    <div
                      aria-hidden
                      className="makimono-number"
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: item.iconRight ? 0 : "auto",
                        right: item.iconRight ? "auto" : 0,
                        transform: "translateY(-50%)",
                        fontSize: "clamp(56px, 9vw, 120px)",
                        fontWeight: 900,
                        color: "rgba(23,66,100,0.08)",
                        lineHeight: 1,
                        userSelect: "none",
                        pointerEvents: "none",
                        fontFamily: "serif",
                      }}
                    >
                      {item.num}
                    </div>

                    {/* タイトル + 説明文 */}
                    <div style={{ position: "relative", zIndex: 1 }}>
                      <p
                        style={{
                          fontSize: "clamp(13px, 1.3vw, 18px)",
                          fontWeight: 800,
                          color: "var(--color-brand-navy)",
                          lineHeight: 1.5,
                          marginBottom: "0.4em",
                        }}
                      >
                        {item.title}
                      </p>
                      <p
                        style={{
                          fontSize: "clamp(11px, 0.85vw, 13px)",
                          color: "var(--color-text)",
                          lineHeight: 1.85,
                          whiteSpace: "pre-line",
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* アイコン画像 */}
                  <div
                    className="makimono-icon"
                    style={{
                      width: "clamp(60px, 9vw, 140px)",
                      height: "clamp(36px, 5.5vw, 84px)",
                      position: "relative",
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={item.icon}
                      alt={item.title}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .makimono {
            padding: 20px 10px 0 !important;
          }
          .makimono-shell {
            height: auto !important;
            min-height: 0 !important;
            align-items: stretch !important;
          }
          .makimono-rod {
            width: 42px !important;
            height: auto !important;
          }
          .makimono-rod-image {
            width: 100% !important;
            height: 100% !important;
            object-fit: fill;
          }
          .makimono-paper {
            height: auto !important;
            min-height: 0 !important;
            margin-left: -9px !important;
            padding: 22px 16px 28px 20px !important;
          }
          .makimono-title {
            margin-bottom: 20px !important;
          }
          .makimono-title img {
            width: min(100%, 260px) !important;
          }
          .makimono-items {
            gap: 24px !important;
          }
          .makimono-item {
            gap: 8px !important;
            align-items: flex-start !important;
          }
          .makimono-text {
            min-width: 0;
          }
          .makimono-text p:first-of-type {
            font-size: 12px !important;
            line-height: 1.55 !important;
          }
          .makimono-text p:last-of-type {
            font-size: 10px !important;
            line-height: 1.8 !important;
          }
          .makimono-number {
            font-size: 64px !important;
          }
          .makimono-icon {
            width: 42px !important;
            height: 34px !important;
          }
        }
      `}</style>
    </div>
  );
}
