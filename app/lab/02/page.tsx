// 実験 02：01 から FV を強化、ABOUT の写真に登場アニメ。
// 元：45R（世界観）× 生活と宴（カード）× 掃除之助（切り抜き装飾）× ビットライズ/DS-K（要素の見せ方）
// デザイン検討用の一時ページ。本番公開前に app/lab ごと削除する。
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { strengths, processSteps } from "../content";
import ContactScroll from "../ContactScroll";
import GalleryStrip from "../GalleryStrip";
import Message from "@/components/sections/Message";
import WorkCard from "@/components/sections/Works/WorkCard";
import { services } from "@/data/services";
import { works } from "@/data/works";
import "../lab.css";

export const metadata = { title: "LAB 02 | 七八製作所", robots: { index: false } };

// 既存TOP（components/sections/Company）の内容をそのまま使用
const companyRows: [string, React.ReactNode][] = [
  ["会社名", "株式会社七八製作所"],
  ["所在地", "〒196-0002 東京都昭島市拝島町4-7-10"],
  ["電話", <a key="tel" href="tel:0366368761">03-6636-8761</a>],
  ["役員", <>CEO　松島 大輔<br />CCO　大賀 美夏子<br />CTO　高草木 大地</>],
  ["事業内容", "求人プラットフォーム事業 / 採用支援 / 人材紹介事業 / コーポレートサイト・採用サイト制作 / システム開発 / 写真撮影 / 動画撮影 / インタビュー・コンテンツ制作"],
];

const Ref = ({ children }: { children: React.ReactNode }) => <span className="lab-ref">{children}</span>;

export default function Lab02() {
  return (
    <div className="lab">
      <Header solid />

      {/* 1. FV v2：巨大ロゴ＋流れる朱の帯＋舞い降りるかるた＋大きい人物 */}
      <section className="lab-fv2">
        <Ref>FV v2｜かるたが舞う・帯が流れる</Ref>
        <img className="lab-fv2-logo" src="/images/FVtext.png" alt="七八製作所" />
        <div className="lab-fv2-band" aria-hidden>
          <p>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>NANAHACHI SEISAKUSHO ✕ </span>
            ))}
          </p>
        </div>
        {services.map((s, i) => (
          <img key={s.slug} className={`lab-fv2-karuta lab-fv2-karuta--${i + 1}`} src={s.karutaImage} alt="" />
        ))}
        <img className="lab-fv2-people" src="/images/4471aa8df31f.png" alt="七八製作所のメンバー" />
        <p className="lab-fv2-catch">
          <span>会社の魅力は、</span>
          <span>求人票だけでは伝わらない。</span>
        </p>
        <a href="#lab-contact" className="lab-hanko lab-fv2-hanko">
          <span>ご相談</span>
          <span>はこちら</span>
        </a>
      </section>

      {/* 2. ABOUT：45R のポラロイド重ね＋縦組み */}
      <section id="about" className="lab-about">
        <Ref>ABOUT｜45R のポラロイド</Ref>
        <div className="lab-polas lab-polas--drop">
          <img src="/images/gallery_top03.png" alt="" />
          <img src="/images/gallery_bottom02.png" alt="" />
          <img src="/images/about02.png" alt="" />
          <span className="lab-polas-badge">七八の<br />現場</span>
        </div>
        <div className="lab-about-text">
          <h2 className="lab-big">
            <em>A</em>BOUT
          </h2>
          <p className="lab-about-catch">
            単なる制作会社でも、
            <br />
            人材会社でもない。
          </p>
          <p className="lab-about-lead">
            企業の魅力を、採用につながる形で
            <br />
            設計し、伝え、出会いをつくる会社です。
          </p>
          <p className="lab-about-body">
            求人票だけでは、会社の本当の魅力は伝わりません。
            <br />
            人柄、雰囲気、働く空気感——
            <br />
            それを言葉にし、写真や動画に落とし込み、サイトという形にして、届くべき人に届ける。
          </p>
          <p className="lab-about-body">
            つくる過程そのものに価値があると、私たちは信じています。
            <br />
            インタビューし、撮影し、言語化する。
            <br />
            その一連の体験が、会社の文化を深め、社員の誇りを育てる。
            <br />
            採用を、会社みんなでつくるものにしたい。それが七八製作所の出発点です。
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
      {/* STRENGTH：絵巻（縦書き・右から左）。お品書き・かるた・短冊は /lab/strength に残し、下層ページで使う */}
      <section className="lab-emaki-sec">
        <Ref>STRENGTH｜絵巻（縦書き・右から左）</Ref>
        <div className="lab-head lab-head--light">
          <h2 className="lab-big">
            <em>S</em>TRENGTH
          </h2>
          <p>「七八製作所」だからできること。</p>
        </div>
        <div className="lab-emaki">
          {/* スマホでは横スクロールになるため、キーボードでも送れるようにする */}
          <ol className="lab-emaki-paper" tabIndex={0} aria-label="七八製作所の強み">
            {strengths.map((st, i) => (
              <li key={st.title}>
                <div className="lab-emaki-top">
                  <span className="lab-emaki-seal">{"壱弐参四"[i]}</span>
                  <img src={st.icon} alt="" />
                </div>
                <div className="lab-emaki-text">
                  <h3>{st.title}</h3>
                  <p>{st.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <p className="lab-emaki-hint" aria-hidden>← 横にめくる</p>
      </section>

      {/* 5. PROCESS：既存TOPの「道」と人物はそのまま。写真と文字を1枚の白い札にまとめ、全体の高さを詰めた */}
      <section id="process" className="lab-process2">
        <Ref>PROCESS｜既存の道＋読みやすい札</Ref>
        <div className="process-stage is-visible lab-proc">
          <div className="process-intro">
            <p className="lab-big lab-big--m"><em>P</em>ROCESS</p>
            <p className="process-kicker">制作工程</p>
            <h2>相談から運用まで、ずっと一緒に。</h2>
            <p className="process-lead">
              七八製作所は、納品して終わりではありません。
              <br />
              採用という長い旅路を、伴走します。
            </p>
          </div>
          {processSteps.map((st, i) => (
            <div key={st.key} className={`process-card process-card--${st.key} lab-proc-card`}>
              <div className="lab-proc-photo">
                <img src={st.img} alt="" />
              </div>
              <div className="lab-proc-label">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </div>
            </div>
          ))}
          <div className="process-people" aria-hidden="true">
            {[1, 2, 3, 4, 5].map((n) => (
              <img key={n} src={`/images/process-person0${n}.png`} alt="" className={`process-person process-person--0${n}`} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORKS：既存TOPのつながり（紺地・3人・かすれ題字）＋既存カード（形は統一、枠色だけ違う）を横移動で */}
      <section className="lab-works2">
        <img className="lab-works2-people" src="/images/works-people.png" alt="七八製作所のメンバー" />
        <div className="lab-works2-pin">
          <div className="lab-works-sticky">
            <Ref>WORKS｜既存カード × 横移動</Ref>
            <div className="lab-track lab-track2" style={{ "--n": works.length } as React.CSSProperties}>
              <div className="lab-works2-head">
                <h2 className="lab-big lab-big--m lab-big--light"><em>W</em>ORKS</h2>
                <p>制作事例</p>
                <Link href="/works" className="lab-more">
                  一覧を見る <i>→</i>
                </Link>
              </div>
              {works.map((w) => (
                <WorkCard
                  key={w.slug}
                  href={`/works/${w.slug}`}
                  imageSrc={w.thumbnail}
                  alt={w.alt}
                  category={w.category}
                  description={w.description}
                  title={w.title}
                  themeColor={w.themeColor}
                  isActive
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. MESSAGE：既存TOPのまま（作り込んだ前後に対して、静かな面にする） */}
      <div className="lab-head lab-msg-head">
        <h2 className="lab-big">
          <em>M</em>ESSAGE
        </h2>
        <p>代表メッセージ</p>
      </div>
      <Message />

      {/* 8. GALLERY：横に流れる帯。見せ方の3案は /lab/gallery で比較（ここは仮に①ポラロイド） */}
      <GalleryStrip variant="pola" />

      {/* 9. COMPANY：既存TOPの会社概要 */}
      <section id="company" className="lab-company">
        <Ref>COMPANY｜既存TOPの内容</Ref>
        <div className="lab-head">
          <h2 className="lab-big">
            <em>C</em>OMPANY
          </h2>
          <p>会社概要</p>
        </div>
        <div className="lab-company-grid">
          <dl className="lab-company-dl">
            {companyRows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <iframe
            className="lab-company-map"
            src="https://maps.google.com/maps?hl=ja&q=%E3%80%92196-0002%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%98%AD%E5%B3%B6%E5%B8%82%E6%8B%9D%E5%B3%B6%E7%94%BA4-7-10&z=16&output=embed"
            title="七八製作所 地図"
            loading="lazy"
          />
        </div>
      </section>

      {/* 10. CTA：掃除之助の吹き出し人物 */}
      <section className="lab-cta">
        <Ref>CTA｜掃除之助の吹き出し</Ref>
        <img className="lab-cta-person" src="/images/process-person03.png" alt="" />
        <p className="lab-bubble">まずは、話を聞かせてください！</p>
        <h2 className="lab-big"><em>C</em>ONTACT</h2>
        <ContactScroll />
        <img className="lab-cta-person lab-cta-person--r" src="/images/process-person01.png" alt="" />
      </section>
      <Footer />
    </div>
  );
}
