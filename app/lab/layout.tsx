// 実験ページ共通：英語タイトル用の欧文書体（Anton）と、かすれ用の SVG フィルターを置く。
import Link from "next/link";
import { Anton } from "next/font/google";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={anton.variable}>
      {/* かすれ：横に流れるノイズで文字を部分的に抜く（乾いた筆の跡）。数値を変えると強さが変わる */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <filter id="lab-kasure" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.75" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.5" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
      </svg>
      {children}
      {/* 目次ボタンは自分の確認用。開発サーバーでだけ出し、上司に渡す書き出し版には出さない */}
      {process.env.NODE_ENV === "development" && (
        <Link href="/lab" className="lab-toc">
          目次
        </Link>
      )}
    </div>
  );
}
