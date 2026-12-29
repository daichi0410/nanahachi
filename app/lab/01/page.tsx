// 実験 01：45R（世界観）× 生活と宴（カード）× 掃除之助（切り抜き装飾）× ビットライズ/DS-K（要素の見せ方）
// デザイン検討用の一時ページ。本番公開前に app/lab ごと削除する。
import Link from "next/link";
import Header from "@/components/layout/Header";
import { services } from "@/data/services";
import { works } from "@/data/works";
import "../lab.css";

export const metadata = { title: "LAB 01 | 七八製作所", robots: { index: false } };

const Ref = ({ children }: { children: React.ReactNode }) => <span className="lab-ref">{children}</span>;

export default function Lab01() {
  return (
    <div className="lab">
      <Header solid />

      {/* 1. FV：45R の巨大ロゴ＋朱の枠抜き写真 × 掃除之助の飛び出す人物 */}
      <section className="lab-fv">
        <Ref>FV｜45R × 掃除之助</Ref>
        <img className="lab-fv-logo" src="/images/FVtext.png" alt="七八製作所" />
        <p className="lab-fv-band" aria-hidden>
          <span>NANAHACHI</span>
          <span>SEISAKUSHO</span>
        </p>
        <div className="lab-fv-photo">
          <img src="/images/gallery_top01.png" alt="" />
        </div>
        <img className="lab-fv-people" src="/images/4471aa8df31f.png" alt="七八製作所のメンバー" />
        <p className="lab-fv-catch">求人票だけでは<br />伝わらない。</p>
        <p className="lab-vert lab-vert--l">見立てる・仕立てる・沸かせる</p>
        <p className="lab-vert lab-vert--r">株式会社七八製作所</p>
        <Link href="/contact" className="lab-hanko">
          <span>ご相談</span>
          <span>はこちら</span>
        </Link>
      </section>

      {/* 2. ABOUT：45R のポラロイド重ね＋縦組み */}
      <section className="lab-about">
        <Ref>ABOUT｜45R のポラロイド</Ref>
        <div className="lab-polas">
          <img src="/images/gallery_top03.png" alt="" />
          <img src="/images/gallery_bottom02.png" alt="" />
          <img src="/images/about02.png" alt="" />
          <span className="lab-polas-badge">七八の<br />現場</span>
        </div>
        <div className="lab-about-text">
          <h2 className="lab-big">
            <em>A</em>BOUT
          </h2>
          <p className="lab-about-lead">
            企業の魅力を、採用につながる形で
            <br />
            設計し、伝え、出会いをつくる会社です。
          </p>
          <p>
            人柄、雰囲気、働く空気感。それを言葉にし、写真や動画に落とし込み、サイトという形にして、届くべき人に届ける。
          </p>
        </div>
      </section>

      {/* 3. SERVICE：ビットライズの巨大見出し＋番号 × 生活と宴の大きい角丸カード */}
      <section className="lab-service">
        <Ref>SERVICE｜ビットライズ × 生活と宴</Ref>
        <div className="lab-head">
          <h2 className="lab-big">
            <em>S</em>ERVICE
          </h2>
          <p>事業内容</p>
          <Link href="/services" className="lab-more">
            一覧を見る <i>→</i>
          </Link>
        </div>
        <div className="lab-cards">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className={`lab-card${i === 0 ? " lab-card--wide" : ""}`}>
              <span className="lab-card-no">{String(i + 1).padStart(2, "0")}</span>
              <img className="lab-card-karuta" src={s.karutaImage} alt="" />
              <div className="lab-card-body">
                <p className="lab-card-en">{s.draft.en}</p>
                <h3>{s.name}</h3>
                <p className="lab-card-lead">{s.draft.catch}</p>
              </div>
              <span className="lab-card-sticker">詳しく<br />見る</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. WORKS：DS-K の大判パネル × 45R のアーチ */}
      {/* 縦スクロールで横に流れる（katsura35 型）。CSS の scroll-driven animation のみ、JS なし */}
      <section className="lab-works">
        <div className="lab-works-sticky">
          <Ref>WORKS｜縦スクロール→横移動（katsura35）</Ref>
          <div className="lab-track">
            <div className="lab-head lab-head--light lab-works-head">
              <h2 className="lab-big">
                <em>W</em>ORKS
              </h2>
              <p>制作実績</p>
              <Link href="/works" className="lab-more">
                一覧を見る <i>→</i>
              </Link>
            </div>
            {works.map((w, i) => (
              <Link key={w.slug} href={`/works/${w.slug}`} className="lab-panel" style={{ ["--c" as string]: w.themeColor }}>
                <div className="lab-panel-img">
                  <img src={w.thumbnail} alt={w.alt} />
                </div>
                <p className="lab-panel-meta">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {w.category}
                </p>
                <h3>{w.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA：掃除之助の吹き出し人物 */}
      <section className="lab-cta">
        <Ref>CTA｜掃除之助の吹き出し</Ref>
        <img className="lab-cta-person" src="/images/process-person03.png" alt="" />
        <p className="lab-bubble">まずは、話を聞かせてください！</p>
        <h2 className="lab-big lab-big--outline">CONTACT</h2>
        <Link href="/contact" className="lab-cta-btn">
          お問い合わせ <i>→</i>
        </Link>
        <img className="lab-cta-person lab-cta-person--r" src="/images/process-person01.png" alt="" />
      </section>
    </div>
  );
}
