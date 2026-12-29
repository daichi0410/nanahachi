#!/bin/bash
# 上司確認用プレビューを作り直して公開する。使い方：bash preview-deploy/deploy.sh
# 1) 本番と同じ形でビルド 2) out/ を public/ に写す 3) Vercel の確認用プロジェクトに出す
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
rm -rf preview-deploy/public && cp -R out preview-deploy/public
echo ok > preview-deploy/public/__ok.txt
# トップ（/）に新しいTOP（/lab/02）を出す。HTML を差し替え、古いトップの画面遷移用データは消す
# （消しておくと、ロゴなどから / へ移るときにページを読み直し、差し替えた HTML が出る）
# タブの表示名は既存トップのもの（「LAB 02」ではなく会社名）を使う
python3 - <<'PY'
import re
d = "preview-deploy/public/"
old = open(d + "index.html", encoding="utf-8").read()
new = open(d + "lab/02.html", encoding="utf-8").read()
title = re.search(r"<title>.*?</title>", old).group(0)
open(d + "index.html", "w", encoding="utf-8").write(re.sub(r"<title>.*?</title>", lambda m: title, new, count=1))
PY
rm -f preview-deploy/public/index.txt preview-deploy/public/__next.*.txt
cd preview-deploy && vercel deploy --prod --yes
