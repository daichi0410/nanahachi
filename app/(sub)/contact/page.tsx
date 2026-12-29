import type { Metadata } from "next";
import Contact from "@/components/sections/Contact";
import { Breadcrumb } from "@/components/sub/parts";

export const metadata: Metadata = { title: "お問い合わせ | 株式会社七八製作所" };

// フォームはTOPと同じ部品。項目・送信先は受信仕様の確認（07 T-04）まで変更しない
export default function ContactPage() {
  return (
    <>
      <section className="sub-hero sub-hero--plain" style={{ paddingBottom: "clamp(32px, 4vw, 56px)" }}>
        <div className="sub-inner sub-hero-grid">
          <div>
            <Breadcrumb items={[{ label: "お問い合わせ" }]} />
            <p className="sub-label">CONTACT</p>
            <h1>お問い合わせ</h1>
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
