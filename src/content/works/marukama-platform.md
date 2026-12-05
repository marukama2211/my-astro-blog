---
title: "marukama — Portfolio & Journal"
description: "Astroで制作した静的なポートフォリオ兼記事サイトです。Markdownで管理する記事と制作物をGitHub Pagesで公開します。"
category: "Web / Publishing"
period: "2026 —"
role: "企画・設計・開発"
stack:
  - Astro
  - TypeScript
  - Content Collections
  - GitHub Pages
featured: true
publishedAt: 2026-12-04
demoUrl: "https://marukama2211.github.io/my-astro-blog/"
repoUrl: "https://github.com/marukama2211/my-astro-blog"
---

## 背景

記事の公開と制作物の紹介を同じサイトで行うために制作しました。記事と制作物はMarkdownで管理し、静的サイトとしてGitHub Pagesに公開しています。

## 課題と方針

記事ごとにページを個別実装せず、コンテンツの形式に沿ってページを生成します。Astro Content Collectionsとスキーマ検証を使い、記事と制作物の情報を型安全に管理しています。

## 実装

- Astroによる静的ページ生成とGitHub Pagesへのデプロイ
- MarkdownコンテンツとZodスキーマによる記事・作品管理
- 検索、カテゴリ・タグ絞り込み、ページネーションを備えた記事アーカイブ
- キーボード操作に対応し、画面幅に応じて表示を調整するUI
- canonical、OGP、JSON-LD、RSS、サイトマップによる配信・検索最適化

## 運用

記事と制作物をMarkdownで追加し、内容や表示を確認してから公開します。
