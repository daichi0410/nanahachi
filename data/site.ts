// ワイヤー由来の「仮」文言を表示するか。
// 本番ビルドで隠す場合は NEXT_PUBLIC_HIDE_DRAFT=1 を指定する（06 D016）。
export const SHOW_DRAFT = process.env.NEXT_PUBLIC_HIDE_DRAFT !== "1";

export const navItems = [
  { label: "事業内容", href: "/services" },
  { label: "制作実績", href: "/works" },
  { label: "私たちについて", href: "/#about" },
  { label: "会社概要", href: "/#company" },
];

export const footerItems = [
  ...navItems,
  { label: "制作の流れ", href: "/#process" },
  { label: "代表メッセージ", href: "/#message" },
  { label: "お問い合わせ", href: "/contact" },
];
