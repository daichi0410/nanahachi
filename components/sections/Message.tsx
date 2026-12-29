"use client";
import Image from "next/image";
import { useInView } from "@/components/animations/useInView";

export default function Message() {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section
      id="message"
      ref={ref}
      style={{
        backgroundColor: "var(--color-bg-cream-light)",
        paddingTop: "clamp(72px, 9vw, 150px)",
        paddingBottom: "clamp(72px, 9vw, 150px)",
        paddingLeft: "clamp(20px, 7vw, 190px)",
        paddingRight: "clamp(20px, 7vw, 190px)",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "clamp(44px, 7vw, 92px)",
          maxWidth: 1500,
          margin: "0 auto",
          alignItems: "start",
        }}
        className="msg-grid"
      >
        {/* 左 — タイトル / 代表写真 / プロフィール */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
          }}
        >
          <Image
            src="/images/message-title.png"
            alt="MESSAGE"
            width={330}
            height={95}
            style={{
              width: "clamp(210px, 18vw, 330px)",
              height: "auto",
              display: "block",
            }}
          />
          <p
            style={{
              margin: "clamp(8px, 1vw, 5px) 0 clamp(12px, 2vw, 26px)",
              color: "var(--color-brand-navy)",
              fontSize: "clamp(20px, 2vw, 28px)",
              fontWeight: 800,
              lineHeight: 1,
            }}
          >
            代表メッセージ
          </p>

          <div
            style={{
              width: "min(100%, 440px)",
              margin: "0 auto",
              position: "relative",
            }}
          >
            <Image
              src="/images/president.png"
              alt="松島大輔"
              width={626}
              height={919}
              priority={false}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          </div>

          <div style={{ width: "min(100%, 440px)", margin: "clamp(20px, 2.6vw, 34px) auto 0" }}>
            <p
              style={{
                fontSize: "clamp(24px, 2.2vw, 32px)",
                fontWeight: 800,
                lineHeight: 1.2,
                margin: 0,
                color: "var(--color-text)",
              }}
            >
              松島 大輔
            </p>
            <p
              style={{
                fontSize: "clamp(16px, 1.5vw, 21px)",
                color: "var(--color-text)",
                margin: "clamp(8px, 1vw, 12px) 0 clamp(18px, 1.8vw, 26px)",
                lineHeight: 1.3,
              }}
            >
              CEO / 代表取締役
            </p>
            <div style={{ borderTop: "1px solid var(--color-rule)", paddingTop: "clamp(18px, 2vw, 28px)" }}>
              <p
                style={{
                  fontSize: "clamp(14px, 1.15vw, 16px)",
                  lineHeight: 1.9,
                  color: "var(--color-text)",
                  margin: 0,
                }}
              >
                「面白いことをやろう」が原点。
                <br />
                採用・クリエイティブ・テクノロジーの境界をなくす
                <br />
                会社を作りたいと思い、七八製作所を起業。
                <br />
                七転び八起きの精神で、今日も現場へ。
              </p>
            </div>
          </div>
        </div>

        {/* 右 — コメント / メッセージ本文 */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transition: "opacity 0.7s ease-out 0.2s, transform 0.7s ease-out 0.2s",
            paddingTop: "clamp(32px, 8vw, 150px)",
          }}
        >
          <Image
            src="/images/message-comment.png"
            alt="採用って、もっと面白くなれると思う。"
            width={1024}
            height={424}
            style={{
              width: "min(100%, 900px)",
              height: "auto",
              display: "block",
              marginLeft: "clamp(-8px, -1vw, 0px)",
            }}
          />

          <p
            style={{
              fontSize: "clamp(17px, 1.65vw, 24px)",
              fontWeight: 800,
              lineHeight: 1.55,
              color: "var(--color-brand-navy)",
              margin: "clamp(36px, 5vw, 70px) 0 clamp(24px, 3vw, 38px)",
            }}
          >
            率直に言います。採用活動って、もっと面白くなれると思っている。
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(22px, 2.5vw, 34px)" }}>
            <p style={{ fontSize: "clamp(14px, 1.1vw, 16px)", lineHeight: 2, margin: 0 }}>
              求人票を書いて、媒体に載せて、応募を待つ。
              <br />
              その繰り返しの中で、会社の本当の魅力が伝わっていないケースを、山ほど見てきました。
              <br />
              人が人に惹かれる瞬間って、数字やスペックじゃない。雰囲気、空気感、そこにいる人たちの表情
              <br />
              —— そういうものが「会いたい」を生む。
            </p>
            <p style={{ fontSize: "clamp(14px, 1.1vw, 16px)", lineHeight: 2, margin: 0 }}>
              だから七八製作所は、そこから始める。言葉にして、撮影して、設計して、届ける。
              <br />
              それを会社の人たちと一緒にやる。
              <br />
              つくる過程で、会社の文化が深まっていく。社員が自分の会社を誇りに思うようになる。
              <br />
              そういう副産物まで含めて、採用支援だと思っています。
            </p>
            <p style={{ fontSize: "clamp(14px, 1.1vw, 16px)", lineHeight: 2, margin: 0 }}>
              七転び八起き。何度でも立ち上がる。笑いながら、真剣に。
              <br />
              そういう会社でありたいと思っています。一緒に、面白いものをつくりましょう。
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .msg-grid { grid-template-columns: minmax(300px, 0.8fr) minmax(560px, 1.55fr) !important; }
        }
        @media (max-width: 1023px) {
          #message {
            padding-left: clamp(20px, 5vw, 64px) !important;
            padding-right: clamp(20px, 5vw, 64px) !important;
          }
        }
        /* PC幅に合わせた改行を外し、不自然に短い行をなくす */
        @media (max-width: 767px) {
          .msg-grid br { display: none; }
        }
      `}</style>
    </section>
  );
}
