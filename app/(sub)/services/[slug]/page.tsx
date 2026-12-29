import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import { works } from "@/data/works";
import { SHOW_DRAFT } from "@/data/site";
import { Breadcrumb, ContactCTA, DraftNote, Karuta, SectionHeading, WorkTile } from "@/components/sub/parts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return { title: service ? `${service.name} | 株式会社七八製作所` : undefined };
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  // 仮文言を隠すビルドでは、ワイヤー由来のセクションをすべて出さない
  const d = SHOW_DRAFT ? service.draft : null;
  const cases = works.filter((w) => w.service === service.slug);
  const related = d ? services.filter((s) => d.related.includes(s.slug)) : [];

  return (
    <>
      <section className="sub-hero">
        <div className="sub-inner sub-hero-grid">
          <div>
            <Breadcrumb items={[{ label: "事業内容", href: "/services" }, { label: service.name }]} />
            <p className="sub-label">{d?.en ?? "SERVICE"}</p>
            <h1>{d?.catch ?? service.name}</h1>
            {d && <p className="sub-hero-lead">{d.lead}</p>}
            <div className="sub-hero-actions">
              <Link href={`/contact?service=${service.slug}`} className="sub-btn sub-btn--primary">
                {service.name}について相談する
              </Link>
              {cases.length > 0 && (
                <a href="#cases" className="sub-btn sub-btn--ghost">
                  実績を見る
                </a>
              )}
            </div>
            {d && d.stats.length > 0 && (
              <ul className="sub-hero-stats">
                {d.stats.map((s) => (
                  <li key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="sub-hero-visual">
            <Karuta service={service} />
          </div>
        </div>
      </section>

      <nav className="sub-switch" aria-label="事業の切り替え">
        <ul className="sub-inner">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} aria-current={s.slug === service.slug ? "page" : undefined}>
                <Image src={s.kanjiImage} alt="" width={30} height={30} />
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <DraftNote>
        このページの文言はワイヤーフレーム由来の仮内容です（正式確認前）。
        {service.karutaProvisional && "札の絵も既存素材の仮当てです。"}
      </DraftNote>

      {d && d.issues.length > 0 && (
        <section className="sub-section sub-section--cream" id="issue">
          <div className="sub-inner sub-split">
            <SectionHeading en="ISSUE" ja={d.issueTitle} />
            <div>
              <ol className="sub-issues">
                {d.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ol>
              <p className="sub-note">ひとつでも当てはまったら、まずはお話を聞かせてください。</p>
            </div>
          </div>
        </section>
      )}

      {d && d.approach.length > 0 && (
        <section className="sub-section" id="approach">
          <div className="sub-inner">
            <SectionHeading en="APPROACH" ja={d.approachTitle} />
            <ol className="sub-approach">
              {d.approach.map((a) => (
                <li key={a.en}>
                  <div>
                    <small>{a.en}</small>
                    <strong>{a.title}</strong>
                  </div>
                  <p>{a.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {d && d.strengths.length > 0 && (
        <section className="sub-section sub-section--white" id="strengths">
          <div className="sub-inner">
            <SectionHeading en="STRENGTHS" ja="七八製作所が選ばれる3つの強み" />
            <ol className="sub-strengths">
              {d.strengths.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {d && d.scope.length > 0 && (
        <section className="sub-section sub-section--cream" id="scope">
          <div className="sub-inner">
            <SectionHeading en="SCOPE" ja="対応領域" />
            <dl className="sub-scope">
              {d.scope.map((s) => (
                <div key={s.title}>
                  <dt>{s.title}</dt>
                  {s.text && <dd>{s.text}</dd>}
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      {cases.length > 0 && (
        <section className="sub-section sub-section--navy" id="cases">
          <div className="sub-inner">
            <Image src="/images/works-title.png" alt="WORKS" width={265} height={85} className="sub-works-title" />
            <SectionHeading en="CASES" ja={`${service.name}の実績`} light />
            <div className="sub-works">
              {cases.map((w) => (
                <WorkTile key={w.slug} work={w} />
              ))}
            </div>
            <div className="sub-center">
              <Link href="/works" className="sub-btn sub-btn--ghost">
                実績一覧を見る
              </Link>
            </div>
          </div>
        </section>
      )}

      {d && d.prices.length > 0 && (
        <section className="sub-section sub-section--white" id="price">
          <div className="sub-inner sub-split">
            <SectionHeading en="PRICE" ja="料金の目安" />
            <div>
              <dl className="sub-prices">
                {d.prices.map((p) => (
                  <div key={p.label}>
                    <dt>{p.label}</dt>
                    <dd className="v">{p.value}</dd>
                    <dd className="n">{p.note}</dd>
                  </div>
                ))}
              </dl>
              <p className="sub-note">※内容を伺ったうえで、正式なお見積りをお出しします。</p>
            </div>
          </div>
        </section>
      )}

      {d && d.process.length > 0 && (
        <section className="sub-section sub-section--cream" id="process">
          <div className="sub-inner">
            <SectionHeading en="PROCESS" ja={`ご相談から${d.goal}までの進め方`} />
            <ol className="sub-process">
              {d.process.map((p) => (
                <li key={p.title}>
                  <strong>{p.title}</strong>
                  <span>{p.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="sub-section sub-section--white" id="related">
          <div className="sub-inner">
            <SectionHeading en="RELATED" ja="あわせて相談されることが多いサービス" />
            <div className="sub-related">
              {related.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  <Karuta service={s} size="sm" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA service={service.slug} title={`${service.name}に関するご相談はこちら`} />
    </>
  );
}
