import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import type { Work } from "@/data/works";
import { SHOW_DRAFT } from "@/data/site";

/** 英字ラベル（頭文字だけ朱）＋和文見出し。下層ページ共通（06 D019） */
export function SectionHeading({ en, ja, light = false }: { en: string; ja: string; light?: boolean }) {
  return (
    <div className={`sub-heading${light ? " is-light" : ""}`}>
      <p className="sub-label">{en}</p>
      <h2>{ja}</h2>
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="sub-breadcrumb" aria-label="パンくず">
      <Link href="/">トップ</Link>
      {items.map((item) => (
        <span key={item.label}>
          <i aria-hidden="true">／</i>
          {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
        </span>
      ))}
    </nav>
  );
}

/** 事業の札。TOPのかるたと同じ素材を使う */
export function Karuta({ service, size = "md" }: { service: Service; size?: "sm" | "md" }) {
  return (
    <div className={`sub-karuta sub-karuta--${size}`}>
      <span className="sub-karuta-kanji">
        <Image src={service.kanjiImage} alt="" width={48} height={48} />
      </span>
      <Image className="sub-karuta-art" src={service.karutaImage} alt="" width={303} height={303} />
      <p>{service.name}</p>
    </div>
  );
}

/** 仮文言であることの注記。内部レビュー用 */
export function DraftNote({ children }: { children?: React.ReactNode }) {
  if (!SHOW_DRAFT) return null;
  return (
    <p className="sub-draft">
      <b>仮</b>
      {children ?? "このページの文言はワイヤーフレーム由来の仮内容です（正式確認前）。"}
    </p>
  );
}

export function WorkTile({ work }: { work: Work }) {
  return (
    <Link href={`/works/${work.slug}`} className="sub-work" style={{ borderColor: work.themeColor }}>
      <span className="sub-work-thumb">
        <Image src={work.thumbnail} alt={work.alt} fill sizes="(max-width: 767px) 90vw, 480px" style={{ objectFit: "cover" }} />
      </span>
      <span className="sub-work-cat" style={{ backgroundColor: work.themeColor }}>{work.category}</span>
      <strong>{work.title}</strong>
      <span className="sub-work-desc">{work.description}</span>
    </Link>
  );
}

export function ContactCTA({ service, title }: { service?: string; title?: string }) {
  return (
    <section className="sub-cta">
      <div className="sub-cta-box">
        <Image className="sub-cta-figure sub-cta-figure--l" src="/images/contact-girl.png" alt="" width={301} height={452} />
        <Image className="sub-cta-figure sub-cta-figure--r" src="/images/contact-man.png" alt="" width={287} height={316} />
        <Image src="/images/contact-title.png" alt="CONTACT" width={323} height={84} className="sub-cta-title" />
        <h2>{title ?? "まずは、気軽に声をかけてください。"}</h2>
        <p>採用の悩みでも、サイトのことでも、撮影の相談でも。</p>
        <Link href={service ? `/contact?service=${service}` : "/contact"} className="sub-btn sub-btn--primary">
          お問い合わせ
        </Link>
      </div>
    </section>
  );
}
