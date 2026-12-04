---
title: "marukama — Portfolio & Journal"
description: "作品と文章を一か所にまとめるために制作している、Astro製の静的ポートフォリオ・パブリッシングサイト。"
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

学習や日々の記録を続ける場所と、制作物を紹介するポートフォリオをひとつにまとめるために制作しています。記事や作品をコードから切り離して管理でき、静的ホスティングで配信できる構成を目指しました。

## 課題と方針

記事を追加するたびにページを個別実装するのではなく、コンテンツの形式を決めて再利用できるページを生成します。Astro Content Collectionsとスキーマ検証を使い、記事・作品それぞれの情報を型安全に管理します。

## 実装

- Astroによる静的ページ生成とGitHub Pagesへのデプロイ
- MarkdownコンテンツとZodスキーマによる記事・作品管理
- 検索、カテゴリ・タグ絞り込み、ページネーションを備えた記事アーカイブ
- キーボード操作と小さな画面に配慮したレスポンシブなUI
- canonical、OGP、JSON-LD、RSS、サイトマップによる配信・検索最適化

## これから

記事や作品を少しずつ追加しながら、読みやすさと更新しやすさを改善していきます。
