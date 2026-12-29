import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { SHOW_DRAFT } from "@/data/site";
import { Breadcrumb, ContactCTA, DraftNote, Karuta } from "@/components/sub/parts";

export const metadata: Metadata = { title: "事業内容 | 株式会社七八製作所" };

export default function ServicesPage() {
  return (
    <>
      <section className="sub-hero">
        <div className="sub-inner sub-hero-grid">
          <div>
            <Breadcrumb items={[{ label: "事業内容" }]} />
            <p className="sub-label">SERVICE</p>
            <h1>事業内容</h1>
            {SHOW_DRAFT && (
              <p className="sub-hero-lead">
                IT・クリエイティブ・採用の課題を、わかりやすく、シンプルに。どこから相談しても、必要な領域だけを組み合わせてご提案します。
              </p>
            )}
          </div>
          <div className="sub-hero-visual">
            <Image className="sub-hero-people" src="/images/works-people.png" alt="七八製作所のメンバー" width={865} height={714} priority />
          </div>
        </div>
      </section>
      <DraftNote />

      <section className="sub-section">
        <div className="sub-inner">
          {services.map((s, i) => (
            <article key={s.slug} className="sub-service-row" id={s.slug}>
              <Link href={`/services/${s.slug}`} aria-label={`${s.name}の詳細`}>
                <Karuta service={s} size="sm" />
              </Link>
              <div>
                <p className="sub-label">
                  0{i + 1} {SHOW_DRAFT && s.draft.en}
                </p>
                <h2>{s.name}</h2>
                {SHOW_DRAFT && (
                  <>
                    <p>{s.draft.lead}</p>
                    <ul className="sub-chips">
                      {s.draft.scope.map((item) => (
                        <li key={item.title}>{item.title}</li>
                      ))}
                    </ul>
                  </>
                )}
                <div className="sub-row-actions">
                  <Link href={`/services/${s.slug}`} className="sub-btn sub-btn--primary">
                    詳しく見る
                  </Link>
                  <Link href={`/contact?service=${s.slug}`} className="sub-btn sub-btn--ghost">
                    この内容で相談する
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactCTA title="どの事業に相談すればいいか分からなくても大丈夫です。" />
    </>
  );
}
