// ギャラリーの見せ方 比較ページ。本番前に app/lab ごと削除する。
import Link from "next/link";
import GalleryStrip from "../GalleryStrip";
import "../lab.css";

export const metadata = { title: "LAB ギャラリーの見せ方 | 七八製作所", robots: { index: false } };

const Label = ({ children }: { children: React.ReactNode }) => <p className="lab-st-nav">{children}</p>;

export default function LabGallery() {
  return (
    <div className="lab">
      <Label>
        ギャラリーの見せ方 3案（どれも横に流れる・上下に朱の線）｜ <Link href="/lab/02">TOPの実験ページへ</Link>
      </Label>
      <Label>① ポラロイド2段（上は左へ、下は右へ）</Label>
      <GalleryStrip variant="pola" />
      <Label>② かるた札1段（縦長の札・朱の判子）</Label>
      <GalleryStrip variant="karuta" />
      <Label>③ 大判1段（枠なし・写真を大きく）</Label>
      <GalleryStrip variant="plain" />
    </div>
  );
}
