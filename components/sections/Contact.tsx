"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import RequiredBadge from "@/components/ui/RequiredBadge";
import CtaButton from "@/components/ui/CtaButton";

const FORMSPREE_URL = "https://formspree.io/f/mvznyeek";

const inputStyle: React.CSSProperties = {
  width: "100%",
  height: 80,
  backgroundColor: "var(--color-form-bg)",
  border: "none",
  paddingLeft: 33,
  paddingRight: 16,
  fontSize: "clamp(17px, 1.45vw, 20px)",
  fontFamily: "inherit",
  outline: "none",
  color: "var(--color-text)",
};

const selectCategories = [
  "採用支援について",
  "サイト制作について",
  "写真・動画撮影について",
  "求人プラットフォームについて",
  "システム開発について",
  "SNS運用について",
  "その他",
];

// 事業slug → 既存の選択肢。DX化診断に当たる選択肢は現行フォームにないため「その他」
const serviceToCategory: Record<string, string> = {
  web: "サイト制作について",
  system: "システム開発について",
  dx: "その他",
  creative: "写真・動画撮影について",
  recruit: "採用支援について",
};

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const categoryRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    const category = service && serviceToCategory[service];
    if (category && categoryRef.current) categoryRef.current.value = category;
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      style={{
        backgroundColor: "var(--color-contact-bg)",
        paddingTop: "clamp(60px, 8vw, 120px)",
        paddingBottom: "clamp(60px, 8vw, 120px)",
        paddingLeft: "clamp(16px, 4vw, 80px)",
        paddingRight: "clamp(16px, 4vw, 80px)",
      }}
    >
      <div
        style={{
          position: "relative",
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <Image
          className="contact-figure contact-figure--girl"
          src="/images/contact-girl.png"
          alt=""
          width={301}
          height={452}
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "clamp(-26px, 14.4vw, 48px)",
            top: "clamp(-100px, -4vw, -102px)",
            width: "clamp(120px, 14vw, 190px)",
            height: "auto",
            zIndex: 5,
            pointerEvents: "none",
          }}
        />
        <Image
          className="contact-figure contact-figure--boy"
          src="/images/contact-boy.png"
          alt=""
          width={244}
          height={251}
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "clamp(300px, 60%, 760px)",
            bottom: "clamp(-120px, -8vw, -72px)",
            width: "clamp(112px, 12vw, 168px)",
            height: "auto",
            zIndex: 5,
            pointerEvents: "none",
          }}
        />
        <Image
          className="contact-figure contact-figure--man"
          src="/images/contact-man.png"
          alt=""
          width={287}
          height={316}
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "clamp(300px, 60%, 760px)",
            bottom: "clamp(-120px, -8vw, -72px)",
            width: "clamp(126px, 13vw, 190px)",
            height: "auto",
            zIndex: 5,
            pointerEvents: "none",
          }}
        />

        {/* 内側カード */}
        <div
          className="contact-card"
          style={{
            position: "relative",
            zIndex: 2,
            maxWidth: 1000,
            margin: "0 auto",
            backgroundColor: "#fff",
            border: "5px solid var(--color-brand-navy)",
            boxShadow: "var(--shadow-card)",
            padding: "clamp(40px, 6vw, 80px) clamp(24px, 5vw, 80px)",
          }}
        >
          {/* タイトル */}
          <div style={{ textAlign: "center", marginBottom: "clamp(24px, 4vw, 48px)" }}>
            <Image
              src="/images/contact-title.png"
              alt="CONTACT"
              width={323}
              height={84}
              style={{
                width: "clamp(210px, 22vw, 323px)",
                height: "auto",
                display: "block",
                margin: "0 auto 12px",
              }}
            />
            <p style={{ fontSize: "clamp(14px, 1.5vw, 18px)", lineHeight: "30px", color: "var(--color-text)" }}>
              採用の悩みでも、サイトのことでも、撮影の相談でも。
              <br />
              気軽に声をかけてください。
            </p>
          </div>

          {/* フォーム */}
          <form className="contact-form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "clamp(24px, 4vw, 50px)" }}>
          {/* お名前 */}
          <div>
            <label className="contact-form-label" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, fontWeight: 500 }}>
              お名前 <RequiredBadge />
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="七八 太郎"
              style={inputStyle}
            />
          </div>

          {/* 会社名 */}
          <div>
            <label className="contact-form-label" style={{ display: "block", marginBottom: 8, fontWeight: 500 }}>会社名</label>
            <input
              type="text"
              name="company"
              placeholder="株式会社〇〇〇〇"
              style={inputStyle}
            />
          </div>

          {/* メールアドレス */}
          <div>
            <label className="contact-form-label" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, fontWeight: 500 }}>
              メールアドレス <RequiredBadge />
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="info@example.com"
              style={inputStyle}
            />
          </div>

          {/* 電話番号 */}
          <div>
            <label className="contact-form-label" style={{ display: "block", marginBottom: 8, fontWeight: 500 }}>電話番号</label>
            <input
              type="tel"
              name="phone"
              placeholder="03-0000-0000"
              pattern="[\d\-\(\)\+\s]{7,20}"
              style={inputStyle}
            />
          </div>

          {/* お問い合わせ内容 */}
          <div>
            <label className="contact-form-label" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, fontWeight: 500 }}>
              お問い合わせ内容 <RequiredBadge />
            </label>
            <div style={{ position: "relative" }}>
              <select
                ref={categoryRef}
                name="category"
                required
                defaultValue=""
                style={{
                  ...inputStyle,
                  appearance: "none",
                  paddingRight: 48,
                  cursor: "pointer",
                  color: "var(--color-text)",
                }}
              >
                <option value="" disabled>選択してください</option>
                {selectCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <span style={{ position: "absolute", right: 20, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontSize: 18 }}>▼</span>
            </div>
          </div>

          {/* メッセージ */}
          <div>
            <label className="contact-form-label" style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, fontWeight: 500 }}>
              メッセージ <RequiredBadge />
            </label>
            <textarea
              name="message"
              required
              placeholder="現在の状況や気になることなど、ご自由にお書きください。"
              style={{
                ...inputStyle,
                height: 273,
                resize: "vertical",
                paddingTop: 20,
                lineHeight: "28px",
              }}
            />
          </div>

          {/* 送信ボタン */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            {status === "success" && (
              <p style={{ color: "green", fontWeight: 700 }}>
                お問い合わせありがとうございます。担当者よりご連絡いたします。
              </p>
            )}
            {status === "error" && (
              <p style={{ color: "var(--color-accent-red)", fontWeight: 700 }}>
                送信に失敗しました。時間をおいて再度お試しください。
              </p>
            )}
            <CtaButton type="submit" className="contact-submit-button">
              {status === "sending" ? "送信中..." : "お問い合わせ"}
            </CtaButton>
          </div>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-figure {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
