---
title: "GitHub MCP からの自動投稿テスト"
description: "Gemini Web と GitHub MCP Server を使ってブログ記事の Markdown を追加し、GitHub Actions による自動デプロイを確認するテスト記事です。"
publishedAt: 2026-12-06
tags: ["Astro", "GitHub Actions", "MCP"]
---

Gemini Web と GitHub MCP Server を連携させ、ブラウザ上から直接リポジトリへ記事ファイルを追加するテストです。

このファイルが `main` ブランチに push されることで、既存の `.github/workflows/deploy.yml` が自動的に起動し、Astro のビルドと GitHub Pages へのデプロイが実行されます。
