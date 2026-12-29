# Technical Specification

## 監査時点の技術仕様

根拠：NANAHACHI_CODEBASE_AUDIT.md
監査日：2026-11-27
対象：main / bcfbbe4 ＋開始時点の作業ツリー

- Next.js 16.2.6
- React / React DOM 19.2.4
- TypeScript 5.9.3
- Tailwind CSS 4.3.0
- npm / package-lock.json
- App Router
- CSS・インラインstyle併用
- Noto Sans JP / Noto Sans
- Formspree
- IntersectionObserverによる表示制御
- CMS・DB・認証なし

実装前に現時点のpackage.json・設定を再確認する。

## 既存構造

app/
  layout.tsx
  page.tsx
  globals.css
  favicon.ico
components/
  layout/
    Header.tsx
    Footer.tsx
  sections/
    Hero.tsx
    About.tsx
    Service.tsx
    Process.tsx
    Message.tsx
    Gallery.tsx
    Company.tsx
    Contact.tsx
    Service/
      KarutaCard.tsx
      Makimono.tsx
    Works/
      WorkCard.tsx
  animations/
    useInView.ts
  ui/
    CtaButton.tsx
    RequiredBadge.tsx
    SectionTitle.tsx
  logo/
    Logo.tsx
public/
  images/
  fonts/

監査時点ではTOPのみ。
Header と Footer のファイルは components/layout/ にある。
描画しているのは app/layout.tsx ではなく、app/page.tsx。
［訂正 2026-11-27：v1.0 の「app/page.tsx側に存在する」はファイルの場所ではなく、描画箇所のことだった］
そのため、下層ページで共通化するには、次のどちらかが必要になる。
- layout へ移す
- ルートグループに分ける

あわせて、ナビのリンクを `#service` から `/#service` に変える必要がある。
ServiceおよびProcessに事業・実績データが直書きされている。

## 推奨拡張構造

app/
  layout.tsx
  page.tsx
  services/
    page.tsx
    [slug]/
      page.tsx
  works/
    page.tsx
    [slug]/
      page.tsx
  contact/
    page.tsx
components/
  既存コンポーネント
  下層ページの共通コンポーネント
data/
  services.ts
  works.ts

命名・配置は既存規約に応じて調整可能。

## コンポーネント候補

Header
Footer
PageHero
Breadcrumb
SectionHeading
ServiceCard
WorkCard
ContactCTA
ContactForm
ProcessSection
FAQSection
RelatedServices
ServiceDetailTemplate
WorkDetailTemplate

TOPの既存演出と下層の比較用UIを分離する。
既存コンポーネントの再利用が不適切なら新規作成する。
共通化を目的とした全面リファクタリングは避ける。

## 静的書き出し

監査時の作業ツリー：

output: "export"
images.unoptimized: true

両設定は監査開始時からの未コミット差分である。
Git HEADと作業ツリーが異なるため消さないこと。
配信方法は髙草木さんへ確認する。

動的ルートはgenerateStaticParams()を利用し、
公開対象をビルド時に確定する。

静的配信のままServer ActionsやサーバーAPIを前提にしない。
フォームのクエリ初期選択は静的書き出しと互換性を持たせる。

npm run buildでout/の生成を確認する。
ホスト側のURL解決・再読み込み・404も確認する。

## データ設計

事業：

slug, name, summary, hero, issues, approach,
strengths, scope, works, price, process, faq,
relatedServices, assets等。

実績：

slug, title, category, thumbnail, summary,
externalUrl, serviceIds, overview, challenges,
proposal, deliverables, results, testimonial等。

実データがない項目はoptionalにする。
架空データで埋めない。
TOPのカルタ配置・アニメーションはデータから分離し、
安定したIDで管理する。

## 既存事業分類の変更リスク

既存：
撮：動画・写真撮影
制：サイト制作
求：求人プラットフォーム
開：システム開発
運：SNS運用

新ワイヤー：
Web制作
システム開発
DX化診断
撮影・映像制作
人材採用・採用支援

TOP、事業詳細、会社概要、フォーム、素材に影響する。
正式分類が確定するまで旧分類を勝手に削除しない。

## フォーム

既存Contact.tsxはFormspreeへ直接POSTする。
［訂正 2026-11-27］
- 送信先URLは `components/sections/Contact.tsx:7` に直書きされている。
- `.env.local.example` にある `NEXT_PUBLIC_FORMSPREE_ID` は、コードのどこからも読まれていない。
- そのため、env の値に関係なく、この送信経路は残る。
- 送信先は一元管理するのが望ましい。変更する場合は 07 T-04 で確認する。

項目の変更（相談内容の複数選択化など）は、Formspree に届く内容の形式を変える。
必ず 07 T-04 の回答を受けてから行う。

既存必須項目：
name, email, category, message

任意：
company, phone

送信先ID・機密情報を資料へ記載しない。
実送信は許可取得後に行う。
通常のテストでは通信をモックする。

改善候補：
label/id関連付け、aria-live、送信中disabled、
エラー時の入力保持、同意欄、項目の一元管理。

## 監査で確認された課題

- PC巡回時の転送量：約27.2MB
- うち画像：約25.4MB
- 初期ロードのみの計測値ではない
- 1024px付近のAbout・Messageにはみ出し
- 1100px付近でもAboutにはみ出し
- 既存ヘッダーの背景と可読性
- 画像化された見出しのHTML上の意味構造
- フォームのラベル・多重送信対策
- reduced-motion時にも一部JS演出が残る
- 既存faviconとブランド意匠が異なる

画像最適化は画質・ブランドを維持しながら検討する。
既存サイト全体の技術的負債解消は今回の主目的ではない。

## 監査済みの動作

- 開発サーバー起動成功
- Next.js build成功
- 型チェック成功
- lint 0 errors / 2 warnings
- PC 1440px・SP 390pxで表示確認
- 主要画像の破損なし
- ナビゲーション動作確認
- モックによるフォーム成功・失敗分岐確認

本番環境、実機Safari、実際の問い合わせ受信、
公開先の状態は未確認。

実装開始前に再度ベースラインを取得すること。

## 2026-11-27 ベースライン（Claude Code、Phase 0.5）

### 開発環境の不具合と復旧（D017）

**症状**
- `next dev`（Turbopack）が起動しなかった。
- エラー：「library load disallowed by system policy」

**原因**
- 受け取ったフォルダ全体に macOS の隔離属性（`com.apple.quarantine`、ダウンロード元は Dia）が付いていた。
- 対象のネイティブモジュール：
  - `@next/swc-darwin-arm64`
  - `lightningcss-darwin-arm64`
  - `@tailwindcss/oxide-darwin-arm64`
  - `@img/sharp-darwin-arm64`
  - `@unrs/resolver-binding-darwin-arm64`
- これらのモジュールは ad-hoc 署名（正式な署名なし）で、Gatekeeper が読み込みを拒否していた。
- 通常のターミナルから起動しても、同じように失敗する（Claude Code 特有の問題ではない）。

**補足**
- 最初の起動失敗の際、SWC の `.node` ファイルが消えていた。Next が WASM 版へ切り替える処理の中で失われたとみられる［推測］。
- WASM＋webpack では起動したが、`next/font/google` の処理で HTTP 500 になった。
- ネイティブモジュールの復旧後は、この現象は再現していない。

**処置**
- `npm ci` で、lockfile どおりに再インストールした。

**処置の影響**
- `package.json` と `package-lock.json` はハッシュが一致し、変更なし。
- バージョン変更なし。
- ソースとシステム設定は変更なし。
- npm 11 の allowScripts により、sharp と unrs-resolver のインストールスクリプトは実行されなかった。いずれも読み込みは確認済み。

**採用しなかった代替案**

| 代替案 | 採用しなかった理由 |
|---|---|
| `xattr -dr com.apple.quarantine node_modules` | 消えた SWC バイナリは復旧しない |
| `--webpack` で起動 | WASM 版は遅く、フォント処理で失敗した |
| Gatekeeper の無効化 | 環境全体のセキュリティ設定の変更にあたるため、不可 |

### 復旧後の結果

| 項目 | 結果 |
|---|---|
| `next dev` | Turbopack、ポート 3457。TOP は HTTP 200 |
| フォント | Noto Sans JP を読み込めている |
| 画像 | 壊れた画像 0 件 |
| コンソール | エラー 0 件 |
| `npm run build` | 成功。`/` と `/_not-found` を静的生成。`out/` は 40MB |
| `out/` の Git 管理 | `.gitignore` の `/out/` で除外済み。［訂正：09 §6-2 の「含まれていない」は誤り］ |
| `npm run lint` | プロジェクトのコードは 0 errors / 2 warnings（監査時と同じ） |
| 警告 | Node 26 で、`module.register()` の非推奨警告（DEP0205）が出る |

### lint の注意

`NANAHACHI_HANDOVER/references/` に置いたワイヤーの `_runtime/*.js` が lint の対象に入り、1 error / 655 warnings が追加で出る。

**対処の提案（未実施）**

`eslint.config.mjs` の `globalIgnores` に `"NANAHACHI_HANDOVER/**"` を1行追加する。

**影響範囲**
- lint の対象から、引き継ぎ資料のフォルダが外れるだけ。

**代替案**
1. 引き継ぎ資料をプロジェクトの外へ移す
2. `npx eslint app components` のように、lint の対象を指定して実行する（設定変更なし）
