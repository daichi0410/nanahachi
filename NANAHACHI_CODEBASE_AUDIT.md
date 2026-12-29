# 七八製作所 コーポレートサイト化に向けたコードベース監査

2026-11-27（JST）｜対象 `/Users/owner/Desktop/nanaya-lp/`｜`main` / `bcfbbe4` **＋開始時点の作業ツリー**。以下のファイル名・行番号はこのディレクトリを起点とする。画像のリンクは本書と同階層のスクリーンショットフォルダを参照する。

## 読み始めに

- **現在公開用に生成できるコンテンツページはトップ `/` の1枚。** 事業5件は説明用のカルタで、制作事例5件はクライアントサイト2件・YouTube動画3件へのリンク。事業や事例の詳細本文、個別URL、一覧を管理するCMSはまだない。
- **トップの見た目を支えているのは画像と配置。** だるまの社章、和装の人物、かすれた英字、カルタ、巻物、制作工程の道が各セクションをつなぐ。一般的な文字見出し・カードのスタイルだけを移してもこの画面は再現できない。
- **静的配信の前提がGitのHEADと異なる。** 作業ツリーの `next.config.ts:3–6` には `output: "export"` と `images.unoptimized: true` があり、両方とも開始時からの未コミット差分。今回はこちらでビルド・表示を検証した。別のAIがコミットだけをチェックアウトする場合は構成が異なる。
- **フォームは送信可能な実装。** Formspreeへのクライアント直接POSTがあり、環境変数を空にしてもこのコード経路は残る。今回は項目・必須・導線・状態分岐を確認。送信先ID・設定値は本書に収録していない。

**根拠の読み方**　「コード」は実装・設定・ファイルの確認、「実測」は今回のローカル検証、「提案」は未実装の設計判断を表す。会社情報・実績・事業の説明はサイトの掲載内容であり、対外的な正確性やサービスの提供状況は別途確認が必要。対象の `AGENTS.md:1–5` と同梱のNext.jsガイドを参照。プロジェクト内に `OMOMI.md`、承認済みの画面仕様書、公開環境の設定資料は見当たらなかった。

## 1. 技術スタックと配信

| 項目 | 現行仕様と根拠 |
|---|---|
| 実行・依存管理 | npm。ルートに `package-lock.json:4`（lockfileVersion 3）があり、`packageManager` フィールドはない。`.tool-versions:1–2` は `nodejs lts` / `next dev` という記載で、Nodeの固定バージョンはない。Nextパッケージの `engines.node` は ≥20.9.0。検証はmacOS arm64、Node 26.7.0 / npm 11.19.0。 |
| フレームワーク | Next.js **16.2.6**、React / React DOM **19.2.4**。App Router、TypeScript **5.9.3**（宣言は ^5）。`package.json:11–24`、ロックと実インストールの値を照合。 |
| CSS | Tailwind CSS **4.3.0** / `@tailwindcss/postcss` **4.3.0**。PostCSSから読み込み、`globals.css` 先頭でimport。実際のUIは主にTSXのインラインstyle、グローバルCSS、セクション内の素の `<style>` で組む。`postcss.config.mjs:1–7`、`app/globals.css:1–35`、`About.tsx:221–256`。 |
| 型・静的解析 | `@types/node` 20.19.41、`@types/react` 19.2.15、`@types/react-dom` 19.2.3。ESLint 9.39.4 / eslint-config-next 16.2.6（core-web-vitals＋typescript）。strict、noEmit、ES2017、bundler解決、`@/*` → リポジトリルート。`tsconfig.json:2–33`、`eslint.config.mjs:1–18`。 |
| ルーティングと生成 | `app/layout.tsx` が日本語HTML、共通フォント・title・description。`app/page.tsx` がトップを組み立てる。pagesディレクトリ、APIルート、Server Actions、middleware/proxy、動的ルートはない。Header/Footerはlayoutではなくトップで描画。 |
| コマンド | `npm run dev` → `next dev`、`npm run build` → `next build`、`npm run start` → `next start`、`npm run lint` → `eslint`。テスト用スクリプトなし。`.claude/launch.json:5–8` の開発起動例は3457番。`package.json:5–9`。 |
| 配信 | 実測でTurbopackが `out/index.html`、`404.html`、`_not-found.html`、`_next/static/` 等を生成。現設定でプレビュー・配信する対象は `out/`。packageの `start` は静的ファイルサーバーの起動を指定していない。デプロイ先・ドメイン・自動公開手順は特定できない。READMEのVercel案内はcreate-next-appのひな型で、Geistという記述も実装と異なる。`README.md:19–36`、`next.config.ts:3–6`。 |
| ランタイム依存 | 直接の本番依存はNext、React、React DOMのみ。画像は `next/image` と一部の `img` / CSS背景、書体は `next/font/google`。UIキット、アニメーション・カルーセル・フォーム・状態管理の専用ライブラリ、DBクライアントはない。 |

**環境変数と外部接続（コード）**　`.env.local.example:1–7` の `NEXT_PUBLIC_FORMSPREE_ID` と `NEXT_PUBLIC_GA_ID` はコメント内の例。アプリ本体にこれらを読む処理・GAタグはない。コピーではenvファイルを持ち込まず、この2変数を外して起動・ビルドに成功した。フォントはNextがビルド時にGoogle Fontsから取得して自己配信する構成で、クリーンな環境では取得可能なネットワーク等が必要。閲覧時の外部依存は会社概要のGoogle Maps iframe、フォーム操作時のFormspree、実績リンク先（クリック時）。動画埋め込み、認証、会員、支払、求人検索の機能は確認されなかった。`app/layout.tsx:2–17`、`components/sections/Company.tsx:151–162`、`Contact.tsx:7,32–54`、`Process.tsx:23–69`。

## 2. コードとデータの所在

以下で `sections/`、`ui/`、`layout/` 等は `components/` 配下。各ページ専用のディレクトリや共通コンテンツ層はまだない。

~~~text
app/                    layout.tsx, page.tsx, globals.css, favicon.ico
components/
  layout/               Header.tsx, Footer.tsx
  sections/             Hero, About, Service, Process, Message, Gallery, Company, Contact (.tsx)
    Service/            KarutaCard.tsx, Makimono.tsx
    Works/              WorkCard.tsx
  animations/           useInView.ts
  ui/                   CtaButton.tsx, RequiredBadge.tsx, SectionTitle.tsx
  logo/                 Logo.tsx
public/                 images/（素材）、fonts/（空）、テンプレートSVG 5点
ルート                  package*.json, next.config.ts, tsconfig.json, postcss.config.mjs,
                        eslint.config.mjs, .tool-versions, .env.local.example, .claude/launch.json
生成物・依存            .next/、next-env.d.ts、tsconfig.tsbuildinfo、node_modules/、ビルド時のout/
~~~

| ファイル | 責務・データの持ち方 |
|---|---|
| `app/layout.tsx:19–35`、`app/page.tsx:1–29` | ルートのメタ情報と描画ツリー。いずれもサーバーコンポーネント。トップの `main` に8個のセクションコンポーネントを順に置く。 |
| `layout/Header.tsx:5–91`、`Footer.tsx:1–16` | メニュー配列、開閉state、bodyスクロールロック。Footerは著作権表記のみ。 |
| `sections/Hero.tsx:5–155`、`About.tsx:6–83` | Heroは段階stateとタイマー。Aboutは3枚の画像・傾き配列をローカルのPhotoStackに渡し、前後位置を循環させる。 |
| `sections/Service.tsx:7–48,101–161` | 事業配列は漢字、イラスト、文字画像、タイトル、説明、回転角。5箇所の配置は配列indexで個別指定。カードを1件増やしても表示は自動増加しない。 |
| `sections/Service/KarutaCard.tsx:4–105`、`Makimono.tsx:6–44,91–225` | 絵札は親から表示・遅延を受け取る。巻物側は独立した4件の強み（番号、アイコン、タイトル、説明、左右）を持つ。 |
| `sections/Process.tsx:7–74,120–257`、`Works/WorkCard.tsx:3–95` | 工程5件、人物5体、実績5件を同居させたクライアントコンポーネント。WorkCardのpropsはhref・imageSrc・alt・category・description・isActive・title・themeColor。スライド選択は親のstate。 |
| `sections/Message.tsx:39–183`、`Gallery.tsx:3–65` | 代表のプロフィール・文章はJSXに直書き。Galleryはサーバーコンポーネントで上下各6枚の静的配列から各列を2巡分描画。ローカルのGalleryItemが比率を設定する。 |
| `sections/Company.tsx:5–36,89–164`、`Contact.tsx:7–54,160–275` | 会社情報は文字列とJSX混在の5行。地図の住所クエリは別に保持。フォームはブラウザ標準の入力要素、FormDataとfetch。永続化・社内受信処理はリポジトリ外。 |
| `animations/useInView.ts:4–29`、`ui/*.tsx`、`logo/Logo.tsx:1–21` | 可視化フック、送信ボタン、必須バッジ。SectionTitleとLogoは定義のみで現行トップのimport経路にない。Headerは別の画像ロゴを直接表示。 |
| `app/globals.css:38–568` | 全体リセット・トークンに加え、Header、Process、Works、Galleryとフォームのモバイル調整を担当。About、Service、巻物、Message、Company、Contactの補助CSSは各TSX末尾。 |

**データ更新の単位**　CMS、JSONデータソース、外部APIからの事業・実績取得はない。変更はTSX編集と再ビルド。Hero、About、Service、Process、Message、Company、Contact、Headerは `"use client"`。Gallery・Footerなどにクライアント境界の宣言はない。WorkCardは純粋な表示部品だが現状はクライアント側のProcessにimportされる。

## 3. トップの情報設計・操作

| 順 | アンカー／役割 | 掲載内容・ユーザーの操作 |
|---|---|---|
| 入口 | 固定Header | 左にだるま＋七八の社章（`href="#"`）、中央にサービス内容→制作の流れ→実績→メッセージ→会社概要、右に赤い「お問い合わせ」→`#contact`。モバイルでは開閉ボタンから同じ5リンク＋問い合わせ。About/Galleryはメニュー外。`Header.tsx:5–89`。 |
| 1 | `#hero`／問題提起 | 「会社の魅力は／求人票だけでは伝わらない。」と「写真・動画・サイト・導線設計」。紙・大きな社名・和装の3人・白いコピー・下の白ロゴを順に重ねる。Hero固有のボタンなし。`Hero.tsx:18–155`。 |
| 2 | `#about`／会社の立場 | 「単なる制作会社でも、人材会社でもない。」。採用につながる設計・取材・撮影・言語化、制作過程が文化と誇りを育てるという説明。写真3枚の重なり。`About.tsx:119–217`。 |
| 3 | `#service`／事業紹介 | 「撮」動画・写真撮影、「制」サイト制作、「求」求人プラットフォーム、「開」システム開発、「運」SNS運用。絵札はクリックできない。PCは上に撮・制、中央最前面に運、下に求・開。DOM順と折返し時の順は撮→制→運→求→開。`Service.tsx:7–48,112–156`。 |
| 3内 | 巻物／依頼する理由 | 採用とクリエイティブの一体設計、一気通貫の取材・撮影、会社全体を巻き込む伴走、将来の求人プラットフォームを視野に入れた設計。4点目の番号04と素材名の05は異なる。事業の提供開始時期は掲載文だけでは断定できない。`Makimono.tsx:6–35`。 |
| 4 | `#process`／制作の流れ | 「相談から運用まで、ずっと一緒に。」。ヒアリング・企業理解→取材・撮影→言語化・設計→制作・実装→運用・改善・伴走。各工程の細かい説明はPNGに焼き込み、HTMLのaltは工程名。`Process.tsx:7–21,120–160`。 |
| 5 | `#works`／制作事例 | Process内のdiv。横スクロールで5件を閲覧。カード全体が外部リンクで別タブ（noopener noreferrer）。左右矢印、一覧・詳細ページ、動画プレーヤーなし。`Process.tsx:163–257`、`WorkCard.tsx:16–32`。 |
| 6 | `#message`／代表の考え | 代表取締役 松島大輔の写真・略歴、「採用って、もっと面白くなれると思う。」の画像、企業の人と一緒につくる意義と「七転び八起き」の本文。`Message.tsx:39–183`。 |
| 7 | `#gallery`／チーム・現場の雰囲気 | 和装のメンバー、対話、撮影風景などの写真12種を上下2列に流す。リンク・拡大操作なし。`Gallery.tsx:3–65`。 |
| 8 | `#company`／基本情報 | 株式会社七八製作所、東京都昭島市拝島町4-7-10、電話リンク、CEO 松島大輔／CCO 大賀美夏子／CTO 高草木大地、事業内容と地図。会社概要の事業内容には人材紹介・インタビュー等もあり、サービスの5分類とは粒度が違う。`Company.tsx:5–36,131–164`。 |
| 9 | `#contact`／相談受付 | 採用・サイト・撮影の相談を呼びかける白いフォーム。固定Headerからここに移動し、赤い「お問い合わせ」で送信する設計。`Contact.tsx:126–161,259–275`。 |
| 末尾 | Footer | 濃紺の高さ96pxの帯に「©2026 七八製作所」。サイトマップや再度のCTAなし。`Footer.tsx:3–15`。 |

**実績の現行レコード**　5件ともサムネイルと短い説明、リンク先はあるが、課題・担当範囲・成果指標・公開日・詳細本文のフィールドはない。動画3件の再生マークはサムネイルの絵柄。`Process.tsx:23–69`。

| 表示順・素材番号 | title | カテゴリ／クリック先 |
|---|---|---|
| 01 | 日本豆腐協会 | WEB制作／`tofu-as.com/` |
| 02 | Hair & Make Lum | WEB制作／`dearbeauties.jp/lum/` |
| 03 | 株式会社藤本物産 70周年記念動画【KREATE IMAGE】 | 動画制作／YouTube |
| 04 | UNI ROBO【KREATE IMAGE】 | 動画制作／YouTube |
| 05 | いちゃりばねーねー焼き鳥【KREATE IMAGE】 | 動画制作／YouTube |

**フォームの契約**　`Contact.tsx:22–53,160–275`。必須はお名前 `name`、メール `email`（type=email）、お問い合わせ内容 `category`、メッセージ `message`。会社名 `company` と電話番号 `phone` は任意。電話には数字・ハイフン・括弧・プラス・空白で7〜20文字のpatternを指定。カテゴリの先頭は選択不可の空値で、選択肢は採用支援／サイト制作／写真・動画撮影／求人プラットフォーム／システム開発／SNS運用／その他。送信時はブラウザ検証の後、既定動作を止め、6項目のFormDataをPOST（Accept: application/json）。`idle → sending → success/error`、成功時のみリセット、失敗時は内容を保持してメッセージ表示。送信中ラベルは「送信中...」、ボタンをdisabledにする処理はない。labelと入力を結ぶid/htmlFor、状態通知のaria-live、プライバシーポリシーへのリンク・同意欄は実装に見当たらない。受信・通知・再送時の重複防止は未検証。

## 4. デザインを再現するための仕様

### 配色・質感

`app/globals.css:4–22` が基準。固有の意匠はCSSと画像の両方に入っている。表の「参照なし」は現在のapp/components内でそのCSS変数を使う箇所がないという意味。

| 変数（先頭の `--color-` を省略） | 値 | 画面での使い方 |
|---|---|---|
| bg-cream / bg-cream-light | `#FBF3DC` / `#FDFAEF` | About・カルタの台紙／Message・Gallery下地 |
| brand-navy / brand-navy-dark | `#174264` / `#184366` | 太い和文見出し、Service下地、地図・フォーム枠、メニューボタン／Works下地、モバイルメニュー、Footer |
| accent-red | `#B52310` | 固定CTA、送信、必須、エラー文、カルタ枠。Gallery上下にも同じ赤の5px線を直接指定 |
| accent-gold / teal | `#BD721C` / `#11809C` | WEB制作／動画制作。実績の4px枠とカテゴリ札に同じ色を使う |
| text / rule | `#333333` / `#9F9F9F` | 本文、ナビ、フォーム文字／会社概要の行、代表プロフィールの区切り |
| gray-blue / contact-bg | `#CBD2D8` / `#557E9F` | Companyの画像下地／Contactの外背景 |
| form-bg / form-placeholder | `#DEDEDE` / `#5F5E5E` | 灰色入力欄／定義のみ。placeholder専用セレクタは未指定 |
| brand-navy-mid / light-blue | `#5580A0` / `#CCD7E1` | 定義のみ |
| 直接指定の色 | `#fff`、`#EEEEEE`、`#D9D9D9`、`#888`、`green` | CTA文字・フォーム・カード面、Footer文字、地図下地と枠内文字指定、送信成功文。巻物の数字は `rgba(23,66,100,.08)` |

立体感は硬い縁と影でつくる。カード用は `0 20px 20px rgba(0,0,0,.3)`、CTAは `0 4px 4px rgba(0,0,0,.25)`。写真用の同形・不透明度.2の変数は未参照。About写真は実際にはdrop-shadow、Worksは通常 `0 22px 24px rgba(0,0,0,.32)`。Heroは紙の全面背景、Service/Worksは紺の文様・文字柄、巻物は淡い紙、Companyは灰青の筆跡、Processでは湾曲した道が疑似要素として工程画像の下に走る。英字は頭文字の朱色、かすれ、輪郭などを含む画像。背景だけをCSSで近似すると文字・紙・写真の関係も変わる。`Hero.tsx:20–57`、`KarutaCard.tsx:37–48`、`app/globals.css:85–112,181–199`、`Process.tsx:163–191`。

### 文字・余白・部品

表の「最小／可変／最大」はCSSの `clamp()` の引数。単位のないサイズはpx。共通の最大幅・余白スケール・見出しコンポーネントを全要素に適用する実装ではない。

| 要素 | 文字・配置・寸法 | 根拠 |
|---|---|---|
| 基本書体 | Noto Sans JP → Noto Sans → system-ui → sans-serif。JPは400/500/700/900、欧文は400/500/600/700/900を宣言。いずれもlatinサブセット指定、display:swap。800指定の見出しもあるが、JPの800を独立指定してロードしていない。巻物の透かし数字のみserif。未使用SectionTitleの英字はGeorgia、未使用LogoはInter。 | `app/layout.tsx:5–17,31`、`app/globals.css:27–35`、`Makimono.tsx:159–175` |
| Header | PC高さ78、左余白20／4vw／80、ナビgap16／3vw／50。リンク12／1vw／16・700・下線なし。ロゴscale .86、問い合わせは幅210／17vw／286・高さ100%・16–22px。PCのヘッダー面に背景色指定がなく下の色・絵が透ける。 | `app/globals.css:115–174` |
| Hero | 100vh全面。背景文字幅130vw、人物は高さ100%で下揃え。H1は20／5.8vw／68・900、行高1.7、字間.05em、白＋暗い影、中心は上から54%。補助11–20・700、字間.12em。下のロゴ幅140–214。 | `Hero.tsx:18–56,60–83,87–154` |
| About | 最大幅1600、左右余白20／5vw／172と20／5vw／100、上下60／8vw／120。コピー最大720、写真最大520。見出し20／4vw／54・700・行高1.55、リード18–25・700、本文14.5/30・400。大画面2等分の中にラベル用の細い列をとる。 | `About.tsx:35–40,89–115,140–194,221–255` |
| Service・カルタ | 見出し画像幅190–290、和文24–40・700。盤面最大1240、高さ720／88vw／1040。カード幅210／24vw／330、4px朱枠、半径2、内余白14–24、要素間12。絵は比率1:0.9、右上の丸い漢字札52–60。h3は16–21・700、本文12/21。 | `Service.tsx:57–109`、`KarutaCard.tsx:15–34,51–105` |
| 巻物 | 最大幅1180、PCの外寸高540–760、軸幅78–110。見出し13–18・800、本文11–13・行高1.85、背景数字56–120・900。4段を縦にし、絵と本文の左右を交互にする。 | `Makimono.tsx:48–104,134–222` |
| Process | 全幅の舞台、最低高さ103.125vw。見出し位置は上8.2%・左41.5%。タイトル画像190–325、和文H2は24／3vw／54・800、行高1.4・PC nowrap。導入本文10–16。工程と人物は別レイヤー・%座標。 | `app/globals.css:181–265` |
| Works | 上余白190／22vw／330で前区画をまたぐ集合写真を受ける。横レールの左右余白20／7vw／160、gap16–28。カード幅310／36vw／560、白い面、画像570:324・cover。カテゴリ15–18・700、h3は22–28・800・行高1.35、説明15–17・500・行高1.8。 | `Process.tsx:163–192,240–255`、`WorkCard.tsx:16–89` |
| Message・Gallery | Message最大1500、左右20／7vw／190、上下72／9vw／150。代表写真最大440、PC列はminmax(300px,.8fr)＋minmax(560px,1.55fr)。役職16–21、氏名24–32・800、本文14–16・行高2。Galleryは全幅・隙間0、写真高180／22vw／300。 | `Message.tsx:12–28,62–110,148–194`、`Gallery.tsx:21–48` |
| Company | 外側左右はAboutに近い非対称余白、内側最大1400、表側最大720。5行に細い罫線、ラベル18・500、値14–20・行高1.7。地図最大700、比率4:3、紺5px枠。 | `Company.tsx:42–55,89–149` |
| Contact | 外枠最大1280、白い内側最大1000、紺5px枠＋影、内余白上下40–80／左右24–80。入力高80、左33、右16、17–20px、枠とoutlineなし。textarea高273・縦リサイズ。必須バッジ59×30、白字18・700、半径2。CTA幅min(331px,100%)、高さ95、白字18–26・700、赤い矩形。リンク／button切替可、現行はsubmit。 | `Contact.tsx:9–20,56–72,126–161,245–273`、`ui/RequiredBadge.tsx:3–18`、`ui/CtaButton.tsx:10–39` |

**意味上の階層（実測）**　トップDOMにはH1×1、H2×2（About・Process）、H3×10（事業・実績各5）。Service、Works、Message、Company、Contact等の見出しは多くが英字画像＋span/p。下層を追加する際は個別ページのH1と一覧・カードの見出し順を明示し、画像ロゴタイプと読み上げ用の見出しを対応させる余地がある。

### レスポンシブ境界

| 条件 | 実際に切り替わる箇所 |
|---|---|
| ≤700px | Aboutのコピーを1列、写真を78%幅・260–330高、重ね幅を縮めクリップ。巻物は高さ自動・軸42・本文10px・見出し12px・小アイコンに変更。`About.tsx:227–255`、`Makimono.tsx:231–287`。 |
| ≤767px | Processの絶対配置を2列グリッド（最後を中央52%）へ。工程の道は下側44%、人物02〜04を隠し、01/05を再配置。見出し折返しを許可。`app/globals.css:503–558`。 |
| ≤900px | Header高さ58、左右18/14、白94%・blur8、ロゴscale .72、42pxの紺丸ボタン。開くと濃紺全画面、番号入りリンク、本文スクロールロック。カルタはflex折返し、実績の選択カードの持ち上げを解除。フォーム間隔28、ラベル14、入力17、送信20、周囲の人物3体を非表示。`globals.css:339–501`、`Service.tsx:164–181`、`Contact.tsx:279–284`。 |
| ≤1023px / ≥1024px | Messageの狭幅余白。1024以上でAbout・Message・Companyが2列、それ未満では縦並び。`About.tsx:221–226`、`Message.tsx:188–197`、`Company.tsx:167–170`。 |
| その他 | Galleryの画像 `sizes` は768px、WorkCardの `sizes` は767/1200pxを参照。これらはレイアウト切替ではない。Heroは専用ブレークポイントを持たず、縦長画面では人物の左右が切り取られる。 |

## 5. アニメーションと描画負荷

専用ライブラリはなく、Reactのstateと標準API、CSSのtransform・opacity・clip-pathを組み合わせる。`useInView` はIntersectionObserverを使い、初期false、既定threshold .15、onceは既定trueで最初の交差時に監視解除。実装の判定は `entry.isIntersecting` で、割合そのものの比較はしない。各値はObserverへの指定値。スクロール位置に比例するパララックスはない。`components/animations/useInView.ts:4–27`。

| 対象 | 開始条件・タイミング・終了条件 |
|---|---|
| Hero | マウントから100msでexpand、1,300msでreveal。背景文字を.25→1に1,200ms、opacityは400ms。reveal後に人物.3秒遅延＋.8秒、コピー.5秒＋.6秒、ロゴ.7秒＋.6秒。タイマーはunmountで解除。CSS内の `logoIntro/fadeInUp/fadeIn/float` は現行呼出しなし。`Hero.tsx:5–15,39–47,70–71,100–101,142–143`、`globals.css:39–58`。 |
| About | threshold .2。見出し→リード→本文は遅延0/.15/.3秒で20px上がりながら.7秒、写真は.2秒後から.8秒。表示後4.5秒ごとに前面写真を替え、transformを.8秒補間。onceのため通過後もintervalはマウント中継続。`About.tsx:12–30,43–63,82–83,152–194,207–217`。 |
| Service | threshold .05で5枚がscale .6・-8°・Y -40pxから各定位置へ.5秒、バネ風cubic-bezier。遅延は撮0、制150、求250、開250、運350ms。着地時の回転角は順に+2/-3/-1/+3/-2°。スマホでも個別カードは傾く。`Service.tsx:7–51,112–155`、`KarutaCard.tsx:19–34`。 |
| 巻物 | 巻物自身のthreshold .15。紙をclip-pathで左から1秒で開き、120ms後に軸画像を差し替える。タイトルは.35秒後、4項目は.5/.7/.9/1.1秒後から各.5秒。モバイルも同じトリガー。`Makimono.tsx:37–45,82–100,116–154`。 |
| Process | threshold .1で5工程をY20px→0、opacity 0→1、.7秒。開始を.12秒から.08秒ずつずらす。人物5体は常時loop（3.4 / 4.1 / 3.7 / 3.2 / 4.3秒）、初期位相を-.65秒ずつずらし、走る・指す・示す・跳ぶ・考える動作を変える。`Process.tsx:71–74,134–159`、`globals.css:244–337`。 |
| Works | 手動の横scroll-snap（center、mandatory）。scroll/passiveとresize時に前のrAFを取り消して1フレームにまとめ、全カードの中心とレール中央の距離を比較。PCでは中央カードを34–58px持ち上げ、hover/focusではさらに8px・.22秒、focusに白い3px輪郭。≤900pxでは中央の持ち上げは0。自動送りなし。`Process.tsx:73–118`、`globals.css:85–112,339–346`。 |
| Message・Company | 両方threshold .15。代表左列は.7秒、右列は.2秒遅れで.7秒。会社各行はY10pxから.6秒・.1秒間隔、地図は.3秒遅延＋.8秒。`Message.tsx:5–6,32–37,126–134`、`Company.tsx:38–39,101–112,131–136`。 |
| Gallery | 同じ6枚を2巡分並べた幅max-contentの行を、上は0→-50%、下は逆に60秒linear無限移動。hoverした行は停止。タッチ用停止ボタンなし。`Gallery.tsx:44–65`、`globals.css:60–83`。 |
| Header・Contact・Footer | ページ内リンクはCSS smooth scroll。モバイルメニューはopacity/移動を.25秒、三本線を×へ。ContactとFooter自体にスクロール出現演出はない。`globals.css:27,394–438`、`Header.tsx:13–23`。 |

**動きを減らす設定**　`app/globals.css:560–568` でCSS animationとtransitionを.01ms、繰返し1回、スクロールautoにする。実測でもGalleryの計算値は0.00001秒・1回。JSのHeroタイマー・写真交代・実績の計測、およびtransition-delay自体は残る。初期HTMLでopacity 0の主要箇所は、JSが動かなければ表示に至らない。新しい詳細ページの重要見出し・説明を同じ条件で隠す場合は影響がある。

**負荷**　画像は原寸配信。PC/SPともDOMにimg 82要素（背景とiframe内は別）。写真の重複DOM、影・ブレンド、常時動く人物・帯、スクロール時の矩形計測は画像のデコード・描画に影響し得る。一方、同一画像の複数表示は必ずしも複数回の転送を意味しない。代表的なファイルはFVtext 2.08 MB、Hero人物1.91 MB、Service背景1.70 MB、カルタ背景1.02 MB（十進）。転送実測は後掲。実機FPS、メモリ、実利用者のCore Web Vitalsは測っていない。

## 6. ブランド・アセット台帳

素材の実体と参照行を照合した。以下の各ファイルの絶対位置はプロジェクトルート＋表のパス。ブラウザでは `public/` を取り除く。画像寸法はファイルの固有寸法で、画面上の表示幅は第4節を参照。出典・権利・素材の編集元に関する資料はリポジトリからは確認できない。

- `public/images/` はPNG 79、JPG 1、SVG 1の計81点・29,220,133 bytes。うちコードから参照する72点は25,382,187 bytes。未参照9点もビルド時にpublicから書き出される。未参照は削除可という判定ではない。
- `app/favicon.ico` は16/32/48/256pxを含む黒地に白い三角のアイコン。トップのだるまロゴとは意匠が異なる。ルーティング規約でfaviconとして配信。
- `public/file.svg`、`public/globe.svg`、`public/next.svg`、`public/vercel.svg`、`public/window.svg` は公開ディレクトリ直下のテンプレート素材。トップでの参照なし。
- `public/fonts/` は作業ツリー上の空ディレクトリ。配布用フォントのソースファイルはなく、ビルドでは `out/_next/static/media/*.woff2` に132ファイルを確認（分割フォント。全件を閲覧時にロードする意味ではない）。本文用Notoと画像化された英字見出しを区別する。
- ローカルの動画ファイル・video要素はない。動画実績はサムネイルからYouTubeへ遷移する。

| パス | 寸法（px） | 用途 | 参照元（代表行） |
|---|---:|---|---|
| `public/images/4471aa8df31f.png` | 1553×1137 | Heroの和装の3人、前景切り抜き | `sections/Hero.tsx:76` |
| `public/images/FVtext.png` | 1920×1089 | Hero背面の濃紺の大きな社名文字 | `sections/Hero.tsx:51` |
| `public/images/a0c7a3c78d32.jpg` | 1920×1137 | Hero全面の紙・筆跡の背景 | `sections/Hero.tsx:26` |
| `public/images/about-text.png` | 191×68 | Aboutのかすれた英字見出し | `sections/About.tsx:127` |
| `public/images/about01.png` | 788×703 | Aboutの重なり写真1（チーム・対話） | `sections/About.tsx:7` |
| `public/images/about02.png` | 741×648 | Aboutの重なり写真2（チーム・対話） | `sections/About.tsx:8` |
| `public/images/about03.png` | 741×648 | Aboutの重なり写真3（チーム・対話） | `sections/About.tsx:9` |
| `public/images/company-bg.png` | 1920×1291 | 会社概要の青灰色の筆跡 | `sections/Company.tsx:47` |
| `public/images/company-title.png` | 346×95 | COMPANYの英字見出し | `sections/Company.tsx:66` |
| `public/images/contact-boy.png` | 244×251 | フォーム下端に重ねる人物 | `sections/Contact.tsx:93` |
| `public/images/contact-girl.png` | 301×452 | フォーム左上の和装人物 | `sections/Contact.tsx:76` |
| `public/images/contact-man.png` | 287×316 | フォーム下端に重ねる人物 | `sections/Contact.tsx:110` |
| `public/images/contact-title.png` | 325×95 | CONTACTの英字見出し | `sections/Contact.tsx:142` |
| `public/images/fv-logo.png` | 214×49 | Hero下部の白い和文社名 | `sections/Hero.tsx:147` |
| `public/images/gallery_bottom01.png` | 664×443 | 現場・メンバーのギャラリー下段1枚目 | `sections/Gallery.tsx:13` |
| `public/images/gallery_bottom02.png` | 664×442 | 現場・メンバーのギャラリー下段2枚目 | `sections/Gallery.tsx:14` |
| `public/images/gallery_bottom03.png` | 663×442 | 現場・メンバーのギャラリー下段3枚目 | `sections/Gallery.tsx:15` |
| `public/images/gallery_bottom04.png` | 664×442 | 現場・メンバーのギャラリー下段4枚目 | `sections/Gallery.tsx:16` |
| `public/images/gallery_bottom05.png` | 664×419 | 現場・メンバーのギャラリー下段5枚目 | `sections/Gallery.tsx:17` |
| `public/images/gallery_bottom06.png` | 664×443 | 現場・メンバーのギャラリー下段6枚目 | `sections/Gallery.tsx:18` |
| `public/images/gallery_top01.png` | 665×443 | 現場・メンバーのギャラリー上段1枚目 | `sections/Gallery.tsx:4` |
| `public/images/gallery_top02.png` | 664×442 | 現場・メンバーのギャラリー上段2枚目 | `sections/Gallery.tsx:5` |
| `public/images/gallery_top03.png` | 664×442 | 現場・メンバーのギャラリー上段3枚目 | `sections/Gallery.tsx:6` |
| `public/images/gallery_top04.png` | 664×442 | 現場・メンバーのギャラリー上段4枚目 | `sections/Gallery.tsx:7` |
| `public/images/gallery_top05.png` | 663×442 | 現場・メンバーのギャラリー上段5枚目 | `sections/Gallery.tsx:8` |
| `public/images/gallery_top06.png` | 664×443 | 現場・メンバーのギャラリー上段6枚目 | `sections/Gallery.tsx:9` |
| `public/images/header-mail.png` | 36×36 | Header問い合わせの白い紙飛行機 | `layout/Header.tsx:52` |
| `public/images/makimono-close.png` | 219×1511 | 展開開始後の巻物の軸 | `sections/Service/Makimono.tsx:84` |
| `public/images/makimono_bg.png` | 1565×1349 | 巻物の紙面 | `sections/Service/Makimono.tsx:108` |
| `public/images/message-comment.png` | 1024×424 | 採用への思いを描いた代表コメントの文字画像 | `sections/Message.tsx:136` |
| `public/images/message-title.png` | 330×95 | MESSAGEの英字見出し | `sections/Message.tsx:40` |
| `public/images/president.png` | 626×919 | 代表 松島大輔の全身切り抜き | `sections/Message.tsx:70` |
| `public/images/process-bg.png` | 1920×1980 | 工程をつなぐ道の背景 | `app/globals.css:195` |
| `public/images/process-hearing.png` | 429×540 | 工程の写真・名称・本文一体の画像「ヒアリング・企業理解」 | `sections/Process.tsx:8` |
| `public/images/process-improve.png` | 370×485 | 工程の写真・名称・本文一体の画像「運用・改善・伴走」 | `sections/Process.tsx:12` |
| `public/images/process-manufacturing.png` | 390×505 | 工程の写真・名称・本文一体の画像「制作・実装」 | `sections/Process.tsx:11` |
| `public/images/process-person01.png` | 288×349 | 工程背景の人物 跳ねる人物 | `sections/Process.tsx:16` |
| `public/images/process-person02.png` | 360×485 | 工程背景の人物 指す人物 | `sections/Process.tsx:17` |
| `public/images/process-person03.png` | 412×491 | 工程背景の人物 手を前に出す人物 | `sections/Process.tsx:18` |
| `public/images/process-person04.png` | 255×383 | 工程背景の人物 手を上げる人物 | `sections/Process.tsx:19` |
| `public/images/process-person05.png` | 335×558 | 工程背景の人物 考える人物 | `sections/Process.tsx:20` |
| `public/images/process-photoshot.png` | 440×555 | 工程の写真・名称・本文一体の画像「取材・撮影」 | `sections/Process.tsx:9` |
| `public/images/process-setup.png` | 470×585 | 工程の写真・名称・本文一体の画像「言語化・設計」 | `sections/Process.tsx:10` |
| `public/images/process-title.png` | 325×95 | PROCESSの英字見出し | `sections/Process.tsx:124` |
| `public/images/romajimix.png` | 1740×785 | Headerのだるま＋七八／NANAHACHIロゴ | `layout/Header.tsx:30` |
| `public/images/service-bg.png` | 1920×3912 | Service全面の縦長の紺地文様 | `sections/Service.tsx:59` |
| `public/images/service-title.png` | 290×83 | SERVICEの英字見出し | `sections/Service.tsx:78` |
| `public/images/works-bg.png` | 1920×1422 | 実績の文字文様を敷いた濃紺背景 | `sections/Process.tsx:168` |
| `public/images/works-people.png` | 865×714 | ProcessとWorksの境に重なる3人の集合切り抜き | `sections/Process.tsx:179` |
| `public/images/works-title.png` | 265×85 | WORKSの英字見出し | `sections/Process.tsx:217` |
| `public/images/works01-thumbnail.png` | 570×324 | 実績カード「日本豆腐協会」のサムネイル | `sections/Process.tsx:27` |
| `public/images/works02-thumbnail.png` | 570×322 | 実績カード「Hair & Make Lum」のサムネイル | `sections/Process.tsx:36` |
| `public/images/works03-thumbnail.png` | 570×324 | 実績カード「藤本物産」のサムネイル | `sections/Process.tsx:45` |
| `public/images/works04-thumbnail.png` | 570×324 | 実績カード「UNI ROBO」のサムネイル | `sections/Process.tsx:54` |
| `public/images/works05-thumbnail.png` | 570×324 | 実績カード「いちゃりばねーねー焼き鳥」のサムネイル | `sections/Process.tsx:63` |
| `public/images/「制」カルタの画像.png` | 303×303 | サイト制作のイラスト | `sections/Service.tsx:18` |
| `public/images/「制」文字.png` | 117×117 | サイト制作の右上の漢字札 | `sections/Service.tsx:19` |
| `public/images/「撮」カルタの画像.png` | 303×303 | 動画・写真撮影のイラスト | `sections/Service.tsx:10` |
| `public/images/「求」カルタの画像.png` | 296×296 | 求人プラットフォームのイラスト | `sections/Service.tsx:26` |
| `public/images/「求」文字.png` | 114×114 | 求人プラットフォームの右上の漢字札 | `sections/Service.tsx:27` |
| `public/images/「運」カルタの画像.png` | 308×308 | SNS運用のイラスト | `sections/Service.tsx:42` |
| `public/images/「運」文字.png` | 119×119 | SNS運用の右上の漢字札 | `sections/Service.tsx:43` |
| `public/images/「開」カルタの画像.png` | 306×306 | システム開発のイラスト | `sections/Service.tsx:34` |
| `public/images/「開」文字.png` | 118×118 | システム開発の右上の漢字札 | `sections/Service.tsx:35` |
| `public/images/カルタ背景.png` | 581×731 | 全事業札の紙テクスチャ、乗算35% | `sections/Service/KarutaCard.tsx:48` |
| `public/images/巻物01画像.png` | 352×210 | 巻物の第1項「採用とクリエイティブ」挿絵 | `sections/Service/Makimono.tsx:9` |
| `public/images/巻物02画像.png` | 352×210 | 巻物の第2項「取材・撮影の一気通貫」挿絵 | `sections/Service/Makimono.tsx:16` |
| `public/images/巻物03画像.png` | 352×210 | 巻物の第3項「会社全体の伴走」挿絵 | `sections/Service/Makimono.tsx:23` |
| `public/images/巻物05画像.png` | 352×210 | 巻物の第4項「求人プラットフォーム」挿絵 | `sections/Service/Makimono.tsx:30` |
| `public/images/巻物_閉.png` | 260×1511 | 展開前の軸 | `sections/Service/Makimono.tsx:84` |
| `public/images/巻物部分のタイトル.png` | 860×204 | 七八製作所だからできること、の見出し | `sections/Service/Makimono.tsx:126` |
| `public/images/撮文字.png` | 117×117 | 動画・写真撮影の右上の漢字札 | `sections/Service.tsx:11` |
| `public/images/282debf7c559.png` | 430×300 | 地図の静止画。現行はiframeを使用 | 参照なし |
| `public/images/2f6867a914d3.png` | 1600×1200 | 細長い棒状の装飾素材 | 参照なし |
| `public/images/a0c7a3c78d32.png` | 1920×1137 | 紙・筆跡の別素材 | 参照なし |
| `public/images/icon.svg` | viewBox 1925.685×1980 | SVG図版。表示用途は特定できない | 参照なし |
| `public/images/logo.png` | 2501×1111 | だるま＋七八／ナナハチ表記のロゴ | 参照なし |
| `public/images/makimono_close.png` | 219×1511 | 巻物の軸の別素材（アンダースコア） | 参照なし |
| `public/images/service-text.png` | 232×66 | 白いSERVICEの別見出し素材 | 参照なし |
| `public/images/巻物.png` | 219×1511 | 軸。makimono-close.pngとバイト一致 | 参照なし |
| `public/images/巻物背景.png` | 1730×1389 | 縁のある紙の背景の別素材 | 参照なし |

## 7. コーポレートサイトに拡張する場合の設計案

以下は**提案**。現行の静的書き出しを維持し、トップの構成・既存アンカー・アートワークを保つことを仮定した。事業の公式分類、優先順位、詳細本文、公開URLは未承認。

| URL案 | App Routerの配置案 | そのページで読者が判断できること |
|---|---|---|
| `/` | `app/page.tsx` を維持 | どんな会社か、採用のどの課題に応えるか。既存の5事業・5実績の抜粋から詳細へ。 |
| `/services` | `app/services/page.tsx` | 事業の違いと相談先。一覧は短い説明・漢字・対応領域で比較可能にする。 |
| `/services/[slug]` | `app/services/[slug]/page.tsx` | 事業ごとの対象・支援範囲・進め方・関連事例・問い合わせ。slug例は撮影なら `photo-video`。 |
| `/works` | `app/works/page.tsx` | 実績名、カテゴリ、画像を一覧比較。現行5件なら初期段階から検索システムを入れる必要は薄い。 |
| `/works/[slug]` | `app/works/[slug]/page.tsx` | 課題・七八の担当・制作物・結果を読んでから、公開サイト／動画へ。同一カード内にリンクを入れ子にしない。 |
| `/contact` | `app/contact/page.tsx` | 相談内容を選び、フォームで問い合わせる。トップの `#contact` を残すなら、同じフォーム部品と項目定義を使う。 |

### 変更箇所と影響

| 優先 | 既存資産の扱い | 影響・実装時の確認点 |
|---|---|---|
| 1 | **データと演出を分ける。** `Service.tsx:7–48` と `Process.tsx:23–69` のレコードを、まず型付きの共通データに抽出。事業はslug・タイトル・要約・本文・画像・関連実績、実績はslug・既存の短文と画像・外部URL・担当範囲・詳細本文など。回転や遅延はトップ側に保持。 | 実績配列には内部URLと外部URLの区別がない。カルタの固定indexは並び替えで中央の主役まで変わるため、トップの配置は安定したIDで参照する。会社概要・フォームの別分類とも突き合わせる。既存の短文から成果、公開許諾、提供中のサービスを推定して掲載しない。 |
| 2 | **HeaderとFooterを共通化。** 同じ外枠を全ページに使うなら `app/layout.tsx` に移し、トップの重複配置を同時に取り除く。発光・ロゴ・モバイル開閉など既存UIは継承できる。 | `href="#service"` や `"#"` のまま下層に置くと現在ページ内を探す。トップに戻すなら `/#process` 等、独立した一覧なら `/services` 等、ロゴは `/` と目的を明示。過去の `/#works`、`/#contact` は現行位置に着地できるよう保持。固定ヘッダー分のアンカー余白、各ページの背景上でのPCナビの可読性、開閉後のフォーカスも確認する。 |
| 3 | **事例カードとレールを分ける。** `WorkCard` のサムネイル・色札・タイトル・説明は再利用候補。レール幅・active状態・上への持ち上げはLP用の外側に閉じる。 | 現行カードは `target="_blank"` と幅指定を内包。一覧から内部詳細は同じタブ、制作物を見る操作だけを外部リンクにする案。Process末尾の人物は負のtopで前区画に重なるため、`#works` を独立させる際もトップでの境界・スクロール計測を回帰確認。 |
| 4 | **問い合わせを見た目と送信に分ける。** 既存の `RequiredBadge`、`CtaButton`、フィールド定義を共有し、周囲の人物と背景はページ側で選ぶ。 | 送信先を一元化し、環境例とコードの扱いを一致させる。入力とlabelを結び、通知・フォーカス表示・送信中の多重操作を確認。静的配信ではサーバー内の秘密鍵を必要とする将来処理は別の受付基盤が必要。実送信試験は宛先と許可が揃う別工程。 |
| 5 | **レイアウトと見出しを必要な部分から共通化。** 画像英字＋和文見出し、本文幅、パンくず、事業・事例の内部リンクを下層向けに設計。既存の `SectionTitle` はGeorgiaのspan、`Logo` は文字だけなので差し替え時の見た目が大きく違う。 | 同じ色トークン・Noto・素材・余白の範囲を使いながら、詳細本文は静的に読めるサーバーコンポーネントを基本にする。再利用するセクション内CSSは `.md-grid-2col` 等の範囲と `!important` の干渉を確認。全面リライトやCMS導入は下層追加の前提ではない。 |

**静的書き出しの条件**　事業・実績データから両 `[slug]` の `generateStaticParams()` を返し、公開対象をビルド時に確定する。追加・更新には再ビルドが必要。ページ固有のtitle/description、必要に応じたOG画像やcanonicalを用意する場合、正規ドメインと掲載素材を確定する。ホスト側で `/works/example` が生成HTMLに解決されるか、直接アクセス・再読込・未知slugの404を配信方式に合わせて確認する。サーバー実行が必要なフォームAPI・Server Actions・動的な未生成slugは現構成のままでは扱えない。同梱ガイド `node_modules/next/dist/docs/01-app/02-guides/static-exports.md:17–40,274–291`。

**画面上の重み（omomiによる監査者の読解）**　トップのコピーからは「会社の魅力を、写真・動画・サイト・導線設計で採用につなげる」が持ち帰りの一文として読み取れる。クライアントが新サイト向けに承認したコピーではない。

| 場面 | 読者にとっての役割／画面での強さ | スクリーンショットで確認した点 |
|---|---|---|
| Hero | P0・採用課題を理解／大 | 和装の3人と中央の白いH1が先に目に入る。PCは集合、スマホは中央の人物が強く残り、同じコピーでも写真の意味合いが変わる。 |
| 事業比較 | P0・何を頼めるか／大 | カルタと漢字で5事業を識別できる。中央前面のSNS運用は他より強く見える。スマホでは1枚ずつ読むため、5事業全体の比較は縦に長い。 |
| 代表・実績 | P1・任せる根拠／中〜大 | 代表写真と筆文字、制作物のサムネイルで概要を捉えられる。事例の詳しい判断材料は現状では外部へ移動して探す設計。 |
| 行動・参照 | 相談はP0／PCで大、会社情報はP2／中 | PCでは右上の朱色CTAが全区画に残る。スマホではメニューを開いて問い合わせへ移る。会社情報は罫線付きの項目一覧で参照する。 |

## 8. ローカル検証とスクリーンショット

**方法**　開始時の作業ツリーとインストール済みの依存を一時コピーし、既存の `.next`、envファイルを使わず実行。依存追加・更新なし。テスト用のブラウザはプロジェクト外に存在したPlaywright / headless Chromium 159.0.8154.6。UIは `npm run build` が新規生成した `out/` を127.0.0.1で配信して確認した。モバイルはタッチ有効・縦画面のエミュレーション。iOS/Android実機やSafariでの結果は含まない。

| 検証項目 | 結果 |
|---|---|
| 起動・生成 | `npm run dev -- --hostname 127.0.0.1 --port 46578` の `/` はHTTP 200。`npm run build` は型チェック・静的生成とも成功しビルド表示は `/`、`/_not-found`。Node 26.7.0では `module.register()` のDEP0205警告が1件出た。再現時は検証コピーでビルド後、例えば `python3 -m http.server 46579 --bind 127.0.0.1 --directory out` で静的配信できる。 |
| lint・開発コンソール | `npm run lint` は0 errors、2 warnings。フック依存配列にonce/thresholdを含まない（`useInView.ts:27`）、未使用のImage import（`Logo.tsx:1`）。開発ブラウザでは実績画像5枚のquality=90が既定の許可値75にない旨（`WorkCard.tsx:42–48`）、セクションを順に移動した際に一部の画像をLCP候補とするeager読込みの助言が出た。LCP時間のベンチマークは未実施。 |
| PC／スマホ | 1440×900と390×844、DPR 1で主要区画をスクロールし撮影。document幅はそれぞれ1440/390、文書高は11,785/11,813px。ヘッダー高78/58px。両画面でH1・全5事業・全5実績・連絡フォームがDOMにあり、スクロール後に読み込み済みで壊れたimgは0件。 |
| 導線と操作 | スマホはメニューを開くとaria-expanded=true、問い合わせを選ぶとfalseになり `#contact` に到達。実績レールの表示幅／内容幅はPC 1440/2906、スマホ390/1669px。横移動後にactiveが変わり、スマホでは先頭から末尾「いちゃりばねーねー焼き鳥」まで到達。 |
| フォーム | PC/SPとも空欄では必須4項目がinvalid、ラベル関連付けは6入力すべて0件。**ブラウザ内でfetchを模擬し、通信なし**で503相当→エラー・値保持、200相当→成功・リセット、送信中表示、FormDataの6キーを確認。空欄クリック時の模擬呼出しは0。外部へのフォーム送信、受信通知、実際の成功率は検証対象外。 |
| 画面幅の境界 | 320・390・700・701・767・768・900・901・1023・1024・1100・1440pxで部分的に計測。900→901でカルタが折返しから絶対配置に、ナビがPC表示に変化。**1024px幅でAboutの内容幅1073px、1100px幅で1150px**。1024ではMessage内グリッドも内幅881pxに対して内容幅932px。bodyは横方向を隠す指定のため、全体幅だけで端の欠けを判断できない。`About.tsx:13–19,221–226`、`Message.tsx:188–196`、`globals.css:29–35`。 |
| 転送・ネットワーク | 初回から主要区画を巡回した1回の同一オリジンResource Timing集計。PC約27.2 MB（うちimages約25.4 MB）、スマホ約26.8 MB（同24.9 MB）。初期表示単独の値ではなく、ローカル静的サーバー・このスクロール順での十進近似。PC/SPともページJS例外0、記録したHTTP 4xx/5xxは0件。PC初回にローカル通信のresetが2件出た。待受キューを広げた別のローカルサーバーで全体を再巡回し、ローカルリクエスト失敗・HTTPエラーはいずれも0件だった。地図画像は表示されたが、検証時はGET/HEAD以外を遮断したためGoogle Maps内部RPCには失敗があり、全機能の疎通までは未確認。 |

**画面記録**　各リンクは原寸のJPEG。セクションの先頭または主要部分を、通常のアニメーションが表示された状態で撮影した。長いセクションは1枚に全内容を収めていない。

| 画面 | PC 1440×900 | スマホ 390×844 |
|---|---|---|
| ファーストビュー | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-hero.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-hero.jpg) |
| 会社の立場 | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-about.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-about.jpg) |
| 事業紹介・カルタ | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-service.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-service.jpg) |
| 4つの強み・巻物 | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-makimono.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-makimono.jpg) |
| 制作工程 | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-process.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-process.jpg) |
| 制作事例 | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-works.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-works.jpg) |
| 代表メッセージ | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-message.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-message.jpg) |
| ギャラリー | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-gallery.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-gallery.jpg) |
| 会社概要・地図 | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-company.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-company.jpg) |
| 問い合わせ・フォーム前半 | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-contact.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-contact.jpg) |
| 送信ボタン・Footer | [PC](NANAHACHI_AUDIT_SCREENSHOTS/pc-submit.jpg) | [スマホ](NANAHACHI_AUDIT_SCREENSHOTS/sp-submit.jpg) |

モバイルナビの開閉状態と、2列化する境界幅の写真も保存した。[スマホのメニューを開いた状態](NANAHACHI_AUDIT_SCREENSHOTS/sp-menu.jpg) ／ [1024×844のAbout](NANAHACHI_AUDIT_SCREENSHOTS/tablet-about.jpg)

**検証の範囲**　作業対象はローカルコピーと監査成果物。ソース・デザイン・掲載内容の編集、依存パッケージの追加・更新、デプロイ、外部への問い合わせ送信は行っていない。本番ホストの設定、地図の全操作、リンク先サイト・動画の現在の公開状態、実受信、実機・利用者による評価は未確認。
