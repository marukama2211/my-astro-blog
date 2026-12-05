# marukama

本サイトは、東京と白馬を行き来する管理者のポートフォリオ兼記事サイトである。ウェブ制作、学習、生活に関する記録と個人制作物を公開する。

**公開サイト:** [marukama2211.github.io/my-astro-blog](https://marukama2211.github.io/my-astro-blog/)

## 技術スタック

- [Astro](https://astro.build/) の静的サイト生成
- TypeScript と Astro Content Collections（Zod スキーマ検証）
- Markdown / MDX による記事・作品管理
- GitHub Actions と GitHub Pages によるデプロイ

## 開発

Node.js `22.23.4` 以上と npm を使用する。

```sh
npm ci
npm run dev
```

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動する |
| `npm run check` | Astro テンプレートと TypeScript を検査する |
| `npm run build` | 本番向け静的サイトを `dist/` に生成する |
| `npm run preview` | 本番ビルドをローカルでプレビューする |

## コンテンツの追加

### ブログ記事

`src/content/blog/` に Markdown または MDX ファイルを追加する。

```yaml
---
title: "記事タイトル"
description: "検索結果と記事一覧に表示する概要。"
publishedAt: 2026-12-04
updatedAt: 2026-12-05 # 任意
draft: false
category: "開発"
tags:
  - Astro
  - 学び
heroImage: "../../assets/example.jpg" # 任意
---
```

`draft: true` の記事は本番ビルドから除外する。公開日と更新日は記事一覧、記事ページ、RSS、構造化データに反映する。ビルド時に生成するインデックスで本文、見出し、メタデータを検索できる。スラッシュまたは `⌘/Ctrl + K` を押すと検索欄に移動する。

### 作品

`src/content/works/` に Markdown または MDX ファイルを追加する。`title`、`description`、`category`、`period`、`role`、`publishedAt` を設定する。`stack`、`featured`、`cover`、`demoUrl`、`repoUrl` は必要な場合に指定する。本文には背景、課題、実装などを記述する。

## ルートと配信

- `/` ホームページ
- `/works/`、`/works/[slug]/` 制作物一覧と詳細
- `/blog/`、`/blog/[slug]/` 記事一覧と詳細
- `/blog/page/[page]/` 記事一覧のページネーション
- `/about/` プロフィール、`/404.html` 404ページ
- `/rss.xml` RSSフィード、`/sitemap-index.xml` サイトマップ

`main` ブランチへの push を契機に GitHub Actions がビルドし、GitHub Pages にデプロイする。プロジェクトサイトの公開パス `/my-astro-blog/` は `astro.config.mjs` の `base` で設定する。内部リンクと絶対URLには共通ヘルパーを使い、このベースパスを反映する。サイトの origin は `astro.config.mjs` と `src/consts.ts` で管理する。運用規約と品質基準は [`AGENTS.md`](./AGENTS.md)、初期要件は [`docs/archive/PRD.md`](./docs/archive/PRD.md) を参照する。
