import type { Metadata } from "next";
import { Noto_Sans, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-noto",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "株式会社七八製作所 | 採用支援・採用特化型求人プラットフォーム・サイト制作",
  description:
    "企業の魅力を、採用につながる形で設計し、伝え、出会いをつくる会社です。写真・動画・サイト・導線設計で、あなたの会社の本当の魅力を届けます。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSans.variable} ${notoSansJP.variable}`}>
      <body>{children}</body>
    </html>
  );
}
