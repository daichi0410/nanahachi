"use client";
import Image from "next/image";
import { useInView } from "@/components/animations/useInView";

const rows = [
  {
    label: "会社名",
    value: <span style={{ fontWeight: 700, fontSize: "clamp(18px, 2vw, 26px)" }}>株式会社七八製作所</span>,
  },
  {
    label: "所在地",
    value: "〒196-0002 東京都昭島市拝島町4-7-10",
  },
  {
    label: "電話",
    value: (
      <a href="tel:0366368761" style={{ textDecoration: "underline", color: "inherit" }}>
        03-6636-8761
      </a>
    ),
  },
  {
    label: "役員",
    value: (
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <span>CEO　松島 大輔</span>
        <span>CCO　大賀 美夏子</span>
        <span>CTO　高草木 大地</span>
      </div>
    ),
  },
  {
    label: "事業内容",
    value: "求人プラットフォーム事業 / 採用支援 / 人材紹介事業 / コーポレートサイト・採用サイト制作 / システム開発 / 写真撮影 / 動画撮影 / インタビュー・コンテンツ制作",
  },
];

export default function Company() {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section
      id="company"
      ref={ref}
      style={{
        backgroundColor: "var(--color-gray-blue)",
        backgroundImage: "url('/images/company-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        paddingTop: "clamp(60px, 8vw, 120px)",
        paddingBottom: "clamp(60px, 8vw, 120px)",
        paddingLeft: "clamp(20px, 5vw, 159px)",
        paddingRight: "clamp(20px, 5vw, 100px)",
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
          src="/images/company-title.png"
          alt="COMPANY"
          width={346}
          height={95}
          style={{
            width: "clamp(220px, 20vw, 346px)",
            height: "auto",
            display: "block",
          }}
        />
        <span
          style={{
            color: "var(--color-brand-navy)",
            fontSize: "clamp(24px, 2.5vw, 40px)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "0.02em",
          }}
        >
          会社概要
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "clamp(40px, 6vw, 80px)",
          marginTop: "clamp(32px, 5vw, 60px)",
          maxWidth: 1400,
        }}
        className="company-grid"
      >
        {/* 左 — テーブル */}
        <div style={{ maxWidth: 720 }}>
          {rows.map((row, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "clamp(16px, 5vw, 60px)",
                padding: "clamp(16px, 2.5vw, 28px) 0",
                borderBottom: "1px solid var(--color-rule)",
                alignItems: "flex-start",
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(10px)",
                transition: `opacity 0.6s ease-out ${i * 0.1}s, transform 0.6s ease-out ${i * 0.1}s`,
              }}
            >
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 500,
                  color: "var(--color-brand-navy)",
                  minWidth: "clamp(60px, 8vw, 110px)",
                  flexShrink: 0,
                }}
              >
                {row.label}
              </span>
              <span style={{ fontSize: "clamp(14px, 1.5vw, 20px)", lineHeight: 1.7 }}>{row.value}</span>
            </div>
          ))}
        </div>

        {/* 右 — 地図 */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transition: "opacity 0.8s ease-out 0.3s",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 700,
              aspectRatio: "4/3",
              border: "5px solid var(--color-brand-navy)",
              backgroundColor: "#D9D9D9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#888",
              fontSize: 14,
            }}
          >
            {/* Google Maps 埋め込みに差し替え予定 */}
            <iframe
              src="https://maps.google.com/maps?hl=ja&q=%E3%80%92196-0002%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%98%AD%E5%B3%B6%E5%B8%82%E6%8B%9D%E5%B3%B6%E7%94%BA4-7-10&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="七八製作所 地図"
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .company-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
