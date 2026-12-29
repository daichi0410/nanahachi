// 実験ページ共通の文言。すべて既存TOPに載っている内容（新しく書いた文言は無い）。

// components/sections/Service/Makimono の4項目
export const strengths = [
  { icon: "/images/巻物01画像.png", title: "採用とクリエイティブを、分けずに考える。", desc: "「採用担当」と「制作会社」が別々に動くと、温度感がズレる。七八製作所はその境界をなくし、採用の文脈からクリエイティブを設計します。だから、働く。" },
  { icon: "/images/巻物02画像.png", title: "取材・写真・動画まで一気通貫で支援できる。", desc: "外注先が複数に分かれると、品質もトーンも揃わなくなる。七八製作所なら、インタビューから撮影、編集、掲載まで、一つのチームが一気に動きます。ブレない、ズれない。" },
  { icon: "/images/巻物03画像.png", title: "会社全体を巻き込む、伴走型の制作ができる。", desc: "社長だけが語っても、採用は動かない。社員の言葉、現場の空気、チームの関係性——それを引き出すのが七八製作所の仕事。つくる過程で、会社が変わっていく。" },
  { icon: "/images/巻物05画像.png", title: "求人プラットフォームまで、視野に入れた設計ができる。", desc: "今は受注で一緒に動く。将来は、それが自社の求人プラットフォームという形で広がっていく。今つくるものが、未来の採用インフラになる。" },
];

// 制作工程。既存TOPでは文言が画像（process-*.png）に焼き込まれているため、画像から書き起こした。
// 2番目の本文は画像では「魅力を表ます。」。脱字と判断して「表します。」とした（要確認）。
export const processSteps = [
  { key: "hearing", img: "/images/process-hearing.png", title: "ヒアリング・企業理解", text: "現場に入り、人に会い、空気を感じる。言語化されていない魅力を引き出します。" },
  { key: "photoshoot", img: "/images/process-photoshot.png", title: "取材・撮影", text: "インタビュー、写真、動画。自然な表情と言葉で、会社の魅力を表します。" },
  { key: "setup", img: "/images/process-setup.png", title: "言語化・設計", text: "伝えたいことを整理し、届く言葉に変換します。構成・コピー・デザイン設計。" },
  { key: "manufacturing", img: "/images/process-manufacturing.png", title: "制作・実装", text: "サイト制作、動画編集、求人掲載。世界観を守りながら、確実に形にしていきます。" },
  { key: "improve", img: "/images/process-improve.png", title: "運用・改善・伴走", text: "採用状況を見ながら改善し続ける。結果が出るまで、一緒に考え動き続ける。" },
];
