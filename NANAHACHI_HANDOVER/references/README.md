# References

以下の原本をこのフォルダに追加してください。

## ローカル資料

- 七八製作所 サイトリニューアル ワイヤーフレーム-project.zip
- NANAHACHI_CODEBASE_AUDIT.md
- NANAHACHI_AUDIT_SCREENSHOTS.zip

既存サイトのコードは親ディレクトリのnanaya-lpを参照する。
既存サイトZIPを重複して格納する必要はない。

## Slack一次資料

2026-11-23 制作依頼：
https://koyo8118.slack.com/archives/C0ANVFJ730V/p1795408742820099

2026-11-24 既存フォルダ・納品方法：
https://koyo8118.slack.com/archives/C0ANVFJ730V/p1795486537116849

2026-04-02 デザインコンセプト：
https://koyo8118.slack.com/archives/C0ANVFJ730V/p1775089097562699

2026-04-15 デザイン初稿：
https://koyo8118.slack.com/archives/C0ANVFJ730V/p1776233456835559

2026-05-22 デザインレビュー：
https://koyo8118.slack.com/archives/C0ANVFJ730V/p1779417297677189

2026-05-28 ロゴ・情緒的価値：
https://koyo8118.slack.com/archives/C0ANVFJ730V/p1779923175890739

2026-05-15 表示速度：
https://koyo8118.slack.com/archives/C0ANVFJ730V/p1778816047636119

## 既存デザイン

既存LP（過去共有URL）：
https://78-lp.vercel.app/

Figma（過去共有デザイン）：
https://www.figma.com/design/PvsPPPUmCyRGVL9wBXmuFR/?node-id=128-54

新ワイヤーフレーム：
https://claude.ai/artifact/ARsXiFqybBqW2PskVcZWBB#page-dcb81aee8d83

## 参考サイト

Route Zero：
https://route-zero.com/message/

TOMORROW GATE：
https://tomorrowgate.co.jp/

45R：
https://45r.jp/ja/denim-matsuri/

そうじのすけ：
https://soujinosuke.jp/

各URLの現在の閲覧可否はClaude側で確認する。
既存LPの最終判断は実際のローカル画面とコードを基準とする。

---

## 配置済み資料（2026-11-27 追加）

パスはこの `references/` からの相対パス。
原本は元の場所に残したままコピーしている（内容一致を確認済み）。
ZIPは原本を保持したまま、同名フォルダへ展開している。

| 相対パス | 役割 | 原本の場所 |
|---|---|---|
| `NANAHACHI_CODEBASE_AUDIT.md` | 既存LPのコード監査レポート（技術仕様・課題・素材一覧の根拠） | `nanaya-lp/` 直下 |
| `NANAHACHI_AUDIT_SCREENSHOTS.zip` | 監査スクリーンショットのZIP原本 | `nanaya-lp/` 直下 |
| `NANAHACHI_AUDIT_SCREENSHOTS/` | 展開済みスクリーンショット24枚（PC・SP・タブレット）。監査レポート内の画像リンクはここを参照 | ZIPから展開 |
| `七八製作所 サイトリニューアル ワイヤーフレーム-project.zip` | 大輔さんのワイヤーフレームのZIP原本 | `~/Downloads/` |
| `七八製作所 サイトリニューアル ワイヤーフレーム-project/` | 展開済みワイヤー。情報設計の基準 | ZIPから展開 |

### ワイヤーフレームの各ページ

| ファイル | 対応ページ |
|---|---|
| `Main.dc.html` | TOP |
| `Service.dc.html` | 事業一覧 |
| `Svc-Web.dc.html` | Web制作 |
| `Svc-System.dc.html` | システム開発 |
| `Svc-DX.dc.html` | DX化診断 |
| `Svc-Creative.dc.html` | 撮影・映像制作 |
| `Svc-Recruit.dc.html` | 人材採用・採用支援 |
| `Works.dc.html` | 制作実績一覧・事例詳細（`#detail`） |
| `Contact.dc.html` | お問い合わせ |
| `canvas.json` | キャンバス上の配置・メモ |
| `_runtime/` | 表示用ランタイム（デザイン対象外） |

ワイヤーはHTMLを直接開くとテンプレート変数（`{{s.catch}}` 等）が
未展開のまま表示される。内容を確認する場合はワイヤーのフォルダで
ローカルサーバーを起動して開く（`python3 -m http.server`）。
