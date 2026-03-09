#!/bin/bash
# GitHub へのプッシュ手順
# 1. ターミナルで「sudo xcodebuild -license」を実行し、Xcodeのライセンスに同意してください
# 2. 同意後、このスクリプトを実行: ./push-to-github.sh

set -e
cd "$(dirname "$0")"

# リポジトリ初期化（未初期化の場合）
if [ ! -d .git ]; then
  git init
fi

# リモートの設定（未設定の場合）
if ! git remote | grep -q origin; then
  git remote add origin https://github.com/hiroyuki-n/pattern.git
fi

# 全ファイルを追加
git add .

# 日本語コメントでコミット
git commit -m "初回コミット: パターンサイトの追加（HTML/CSS/JavaScript）"

# main ブランチにプッシュ（初回は -u で upstream 設定）
git branch -M main
git push -u origin main

echo "プッシュが完了しました: https://github.com/hiroyuki-n/pattern"
