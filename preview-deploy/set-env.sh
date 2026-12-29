#!/bin/bash
# .env.preview.local の ID とパスワードを Vercel の環境変数に入れて、サイトを作り直す。
# 使い方：bash preview-deploy/set-env.sh（佐藤さんが自分で実行する）
set -euo pipefail
cd "$(dirname "$0")"
set -a; . ./.env.preview.local; set +a
for k in PREVIEW_USER PREVIEW_PASSWORD; do
  vercel env rm "$k" production --yes >/dev/null 2>&1 || true   # 入れ直しのとき用
  printf '%s' "${!k}" | vercel env add "$k" production
done
bash ./deploy.sh
