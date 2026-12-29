// 「七八製作所だからできること」の見せ方 比較ページ（3案＋現行の絵巻は /lab/02）。本番前に app/lab ごと削除する。
import Link from "next/link";
import { strengths } from "../content";
import "../lab.css";

export const metadata = { title: "LAB 強みの見せ方 | 七八製作所", robots: { index: false } };

const kanji = "壱弐参四";
const Ref = ({ children }: { children: React.ReactNode }) => <span className="lab-ref">{children}</span>;
const Head = ({ light = false }: { light?: boolean }) => (
  <div className={`lab-head${light ? " lab-head--light" : ""} lab-st-head`}>
    <h2 className="lab-big">
      <em>S</em>TRENGTH
    </h2>
    <p>「七八製作所」だからできること。</p>
  </div>
);

export default function LabStrength() {
  return (
    <div className="lab">
      <p className="lab-st-nav">
        強みの見せ方（上から 絵巻 → お品書き → かるた → 短冊）｜ <Link href="/lab/02">TOPの実験ページへ</Link>
      </p>

      {/* 絵巻：縦書き・右から左 */}
      <section className="lab-emaki-sec">
        <Ref>絵巻（縦書き・右から左）</Ref>
        <Head light />
        <div className="lab-emaki">
          <ol className="lab-emaki-paper">
            {strengths.map((s, i) => (
              <li key={s.title}>
                <div className="lab-emaki-top">
                  <span className="lab-emaki-seal">{kanji[i]}</span>
                  <img src={s.icon} alt="" />
                </div>
                <div className="lab-emaki-text">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>


      {/* ③ お品書き：縦書きの題を左に、右に罫線区切りの4行 */}
      <section className="lab-st3">
        <Ref>③ お品書き・番付</Ref>
        <div className="lab-st3-sheet">
          <h2>
            <small>STRENGTH</small>「七八製作所」だからできること。
          </h2>
          <ol>
            {strengths.map((s, i) => (
              <li key={s.title}>
                <span className="lab-st3-no">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
                <span className="lab-st3-icon">
                  <img src={s.icon} alt="" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ① かるた：絵札（挿絵＋判子番号）と読み札（横書き）を2×2で */}
      <section className="lab-st1">
        <Ref>① かるた札 2×2</Ref>
        <Head light />
        <ol>
          {strengths.map((s, i) => (
            <li key={s.title}>
              <div className="lab-st1-e">
                <span className="lab-emaki-seal">{kanji[i]}</span>
                <img src={s.icon} alt="" />
              </div>
              <div className="lab-st1-yomi">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ② 短冊：見出しだけ縦書きで紺の短冊に。本文は横書き */}
      <section className="lab-st2">
        <Ref>② 短冊4枚吊り</Ref>
        <Head />
        <ol>
          {strengths.map((s, i) => (
            <li key={s.title}>
              <div className="lab-st2-tan">
                <span className="lab-emaki-seal">{kanji[i]}</span>
                <h3>{s.title}</h3>
              </div>
              <img src={s.icon} alt="" />
              <p>{s.desc}</p>
            </li>
          ))}
        </ol>
      </section>

    </div>
  );
}
