# NANAHACHI HANDOVER v1.0

作成日：2026-11-27
対象：株式会社七八製作所 コーポレートサイト化
既存プロジェクト：nanaya-lp

## 本資料の目的

ChatGPTで実施したRound 01〜03のリサーチ、
要件定義、情報設計、デザイン戦略をClaudeおよび
Claude Codeへ引き継ぐ。

本資料は新規サイト制作の指示ではなく、
既存LPをコーポレートサイトへ拡張するための仕様書である。

## 読み込み順序

1. 01_PROJECT_BRIEF.md
2. 02_REQUIREMENTS.md
3. 03_INFORMATION_ARCHITECTURE.md
4. 04_DESIGN_SYSTEM.md
5. 05_TECHNICAL_SPEC.md
6. 06_DECISION_LOG.md
7. 07_OPEN_QUESTIONS.md
8. 08_IMPLEMENTATION_PLAN.md
9. CLAUDE.md
10. references内の一次資料

2026-11-27 追加（Claude Code）

11. 09_CLAUDE_ONBOARDING_REVIEW.md：Phase 0 のレビュー（現状評価・矛盾・リスク）
12. CONTENT_INVENTORY.md：ページごとのコンテンツの状態（VERIFIED／DRAFT／MISSING／CONFLICT／OPTIONAL）
13. 10_SLACK_MESSAGE_DRAFTS.md：関係者への確認メッセージ案（未送信）
14. 11_WEB_SERVICE_DESIGN_DIRECTION.md：Web制作ページのデザイン方針（PROPOSED）

00〜08 のうち、事実の誤りは「［訂正 2026-11-27］」と明記して直している。
承認済みの方針と新しい提案の区別は、06 の Status を参照。

## 情報のステータス

- APPROVED：ユーザーが設計方針として承認済み
- VERIFIED：既存コード・監査・Slackで確認済み
- PROPOSED：実装時に調整可能な提案
- OPEN：関係者への確認が必要

ユーザーによる設計承認と、七八製作所側による
正式な事業情報・公開内容の承認は区別すること。

## 判断基準

ブランド表現は既存LPを最優先。
情報設計は大輔さんのワイヤーと承認済み仕様を基準とする。
技術仕様はローカルに存在する実際のコードを基準とする。
資料間に矛盾がある場合は独自判断で確定せず記録する。

## 現在地

Round 01：現状把握・リサーチ（主要分析完了）
Round 02：要件定義・情報設計（承認済み）
Round 03：デザイン戦略（承認済み）
Round 04：Claudeへの引き継ぎ

次工程は既存画面の直接確認、詳細デザイン、
プロトタイプ、段階的な実装、QA、納品。

ChatGPT側ではスクリーンショットZIPを直接確認できていない。
Claude Codeはreferencesの画像とローカル画面で補完すること。
