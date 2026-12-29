import type { Metadata } from "next";
import { works } from "@/data/works";
import { Breadcrumb, ContactCTA, WorkTile } from "@/components/sub/parts";

export const metadata: Metadata = { title: "制作実績 | 株式会社七八製作所" };

// 絞り込みUIは実績が増えるまで作らず、カテゴリごとの見出しで分ける（08）
const categories = ["WEB制作", "動画制作"] as const;

export default function WorksPage() {
  return (
    <>
      <section className="sub-hero sub-hero--works sub-hero--plain">
        <div className="sub-inner sub-hero-grid">
          <div>
            <Breadcrumb items={[{ label: "制作実績" }]} />
            <p className="sub-label">WORKS</p>
            <h1>制作実績</h1>
          </div>
        </div>
      </section>

      <section className="sub-section">
        <div className="sub-inner">
          {categories.map((cat) => (
            <div key={cat}>
              <h2 className="sub-cat-heading">{cat}</h2>
              <div className="sub-works">
                {works
                  .filter((w) => w.category === cat)
                  .map((w) => (
                    <WorkTile key={w.slug} work={w} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactCTA title="同じような制作を相談したい方へ" />
    </>
  );
}
