#!/usr/bin/env bash
# 把当前代码静态导出并发布到 GitHub Pages 预览站。
# 用法：bash scripts/deploy-pages.sh
# 预览地址：https://suntuanjiehhh.github.io/

set -euo pipefail

cd "$(dirname "$0")/.."

PAGES_REPO="https://github.com/SunTuanJiehhh/SunTuanJiehhh.github.io.git"

echo "1/4 静态导出…"
rm -rf out
STATIC_EXPORT=1 npm run build

echo "2/4 补 .nojekyll（必须，否则 GitHub 会忽略 _next 目录）…"
touch out/.nojekyll

echo "3/4 提交…"
cd out
rm -rf .git
git init -b main -q
git add -A
git -c user.name="SunTuanJiehhh" -c user.email="SunTuanJiehhh@users.noreply.github.com" \
  commit -q -m "deploy: $(date '+%Y-%m-%d %H:%M') 预览更新"

echo "4/4 推送…"
git remote add origin "$PAGES_REPO"
git push -q -f origin main

echo "完成。约 1 分钟后生效：https://suntuanjiehhh.github.io/"
