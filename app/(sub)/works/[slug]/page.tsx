import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService } from "@/data/services";
import { getWork, works } from "@/data/works";
import { Breadcrumb, ContactCTA } from "@/components/sub/parts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => works.map((w) => ({ slug: w.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = getWork((await params).slug);
  return { title: work ? `${work.title} | 制作実績 | 株式会社七八製作所` : undefined };
}

// 課題・見立て・成果・お客様の声は正式情報がないため、概要と制作物だけで成立する構成にしている
export default async function WorkDetailPage({ params }: Props) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  const index = works.indexOf(work);
  const prev = works[index - 1];
  const next = works[index + 1];
  const service = getService(work.service);

  return (
    <>
      <section className="sub-hero sub-hero--works sub-hero--plain">
        <div className="sub-inner sub-hero-grid">
          <div style={{ paddingBottom: "clamp(32px, 5vw, 64px)" }}>
            <Breadcrumb items={[{ label: "制作実績", href: "/works" }, { label: work.title }]} />
            <p className="sub-label">{work.category}</p>
            <h1 style={{ fontSize: "clamp(24px, 3.4vw, 46px)" }}>{work.title}</h1>
          </div>
        </div>
      </section>

      <section className="sub-section" style={{ paddingTop: 0 }}>
        <div className="sub-inner">
          <div className="sub-detail-visual" style={{ borderColor: work.themeColor }}>
            <Image src={work.thumbnail} alt={work.alt} fill sizes="(max-width: 960px) 100vw, 960px" style={{ objectFit: "cover" }} priority />
          </div>

          <dl className="sub-detail-meta">
            <div>
              <dt>カテゴリ</dt>
              <dd>{work.category}</dd>
            </div>
            {service && (
              <div>
                <dt>関連サービス</dt>
                <dd>
                  <Link href={`/services/${service.slug}`}>{service.name}</Link>
                </dd>
              </div>
            )}
          </dl>

          <p className="sub-detail-body">{work.description}</p>

          <div className="sub-center">
            <a href={work.externalUrl} target="_blank" rel="noopener noreferrer" className="sub-btn sub-btn--primary">
              制作物を見る（外部サイト）
            </a>
          </div>

          <nav className="sub-pager" aria-label="前後の事例">
            {prev ? <Link href={`/works/${prev.slug}`}>← 前の事例</Link> : <span />}
            <Link href="/works">一覧へ戻る</Link>
            {next ? <Link href={`/works/${next.slug}`}>次の事例 →</Link> : <span />}
          </nav>
        </div>
      </section>

      <ContactCTA service={work.service} title="同じような制作を相談したい方へ" />
    </>
  );
}
