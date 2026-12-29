// 制作実績データ。現行LP（components/sections/Process.tsx）に掲載済みの5件のみ。
// 課題・成果・お客様の声・制作期間・費用などの正式情報は未入手のため、項目自体を持たせていない（07 M-07・M-13）。
import type { ServiceSlug } from "./services";

export interface Work {
  slug: string;
  title: string;
  category: "WEB制作" | "動画制作";
  service: ServiceSlug;
  thumbnail: string;
  alt: string;
  description: string;
  externalUrl: string;
  themeColor: string;
}

export const works: Work[] = [
  {
    slug: "tofu-association",
    title: "日本豆腐協会",
    category: "WEB制作",
    service: "web",
    thumbnail: "/images/works01-thumbnail.png",
    alt: "日本豆腐協会のサイト制作実績",
    description: "日本豆腐協会のコーポレートサイトです。",
    externalUrl: "https://tofu-as.com/",
    themeColor: "var(--color-accent-gold)",
  },
  {
    slug: "hair-make-lum",
    title: "Hair & Make Lum",
    category: "WEB制作",
    service: "web",
    thumbnail: "/images/works02-thumbnail.png",
    alt: "Lumのサイト制作実績",
    description: "Hair & Make Lumのサイトです。",
    externalUrl: "https://dearbeauties.jp/lum/",
    themeColor: "var(--color-accent-gold)",
  },
  {
    slug: "fujimoto-70th",
    title: "株式会社藤本物産 70周年記念動画【KREATE IMAGE】",
    category: "動画制作",
    service: "creative",
    thumbnail: "/images/works03-thumbnail.png",
    alt: "藤本物産の動画制作実績",
    description: "企業PR動画です。",
    externalUrl: "https://www.youtube.com/watch?v=NOV9Rqueu7A",
    themeColor: "var(--color-teal)",
  },
  {
    slug: "uni-robo",
    title: "UNI ROBO【KREATE IMAGE】",
    category: "動画制作",
    service: "creative",
    thumbnail: "/images/works04-thumbnail.png",
    alt: "UNIROBOの動画制作実績",
    description: "企業プロモーション動画です。",
    externalUrl: "https://www.youtube.com/watch?v=s6OLewRxjB4",
    themeColor: "var(--color-teal)",
  },
  {
    slug: "ichariba-yakitori",
    title: "いちゃりばねーねー焼き鳥【KREATE IMAGE】",
    category: "動画制作",
    service: "creative",
    thumbnail: "/images/works05-thumbnail.png",
    alt: "いちゃりばねーねー焼き鳥の動画制作実績",
    description: "プロモーション動画です。",
    externalUrl: "https://www.youtube.com/watch?v=326cfwh5I8w",
    themeColor: "var(--color-teal)",
  },
];

export const getWork = (slug: string) => works.find((w) => w.slug === slug);
