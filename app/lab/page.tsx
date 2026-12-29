// 確認用の目次。どのページからでも左下の「目次」で戻れる。本番前に app/lab ごと削除する。
import Link from "next/link";
import { services } from "@/data/services";
import { works } from "@/data/works";
import "./lab.css";

export const metadata = { title: "確認用 目次 | 七八製作所", robots: { index: false } };

const groups: { title: string; note: string; links: [string, string][] }[] = [
  {
    title: "TOP",
    note: "新デザインは作業中です。スマホ幅は未対応で、PC幅で見てください。",
    links: [
      ["/lab/02", "新しいTOP（作業中）"],
      ["/", "いまのTOP（比較用）"],
      ["/lab/01", "最初の実験（比較用）"],
    ],
  },
  {
    title: "見せ方の比較",
    note: "選んだ案はTOPに入れ、残りは下層ページで使う候補です。",
    links: [
      ["/lab/strength", "強みの見せ方（絵巻・お品書き・かるた・短冊）"],
      ["/lab/gallery", "ギャラリーの見せ方（ポラロイド・かるた・大判）"],
    ],
  },
  {
    title: "下層ページ（初期実装。デザインはTOPが固まってから）",
    note: "",
    links: [
      ["/services", "事業内容 一覧"],
      ...services.map((s): [string, string] => [`/services/${s.slug}`, `事業内容 詳細：${s.name}`]),
      ["/works", "制作実績 一覧"],
      ...works.map((w): [string, string] => [`/works/${w.slug}`, `制作実績 詳細：${w.title}`]),
      ["/contact", "お問い合わせ（送信はしないでください）"],
    ],
  },
];

export default function LabIndex() {
  return (
    <main className="lab lab-index">
      <h1>七八製作所 サイトリニューアル 確認用</h1>
      <p>未完成の部分を含みます。各ページの左下「目次」でここに戻れます。</p>
      {groups.map((g) => (
        <section key={g.title}>
          <h2>{g.title}</h2>
          {g.note && <p>{g.note}</p>}
          <ul>
            {g.links.map(([href, label]) => (
              <li key={href}>
                <Link href={href}>{label}</Link> <code>{href}</code>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
