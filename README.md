# marukama

東京と白馬を行き来しながら、つくることや考えたことを記録するポートフォリオ兼パブリッシングサイトです。

**公開サイト:** [marukama2211.github.io/my-astro-blog](https://marukama2211.github.io/my-astro-blog/)

## 技術スタック

- [Astro](https://astro.build/) の静的サイト生成
- TypeScript と Astro Content Collections（Zod スキーマ検証）
- Markdown / MDX による記事・作品管理
- GitHub Actions と GitHub Pages によるデプロイ

## 開発

Node.js `22.23.4` 以上と npm を使用します。

```sh
npm ci
npm run dev
```

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run check` | Astro テンプレート・TypeScript を検査 |
| `npm run build` | 本番向け静的サイトを `dist/` に生成 |
| `npm run preview` | 本番ビルドをローカルでプレビュー |

## コンテンツの追加

### ブログ記事

`src/content/blog/` に Markdown または MDX ファイルを追加します。

```yaml
---
title: "記事タイトル"
description: "検索結果や記事一覧に表示する概要。"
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

`draft: true` の記事は本番ビルドから除外されます。公開日・更新日は一覧、記事ページ、RSS、構造化データに反映されます。ビルド時に生成する軽量インデックスで本文・見出し・メタデータを検索でき、スラッシュまたは `⌘/Ctrl + K` で検索欄に移動できます。

### 作品

`src/content/works/` に Markdown または MDX ファイルを追加します。`title`、`description`、`category`、`period`、`role`、`publishedAt` を設定し、`stack`、`featured`、`cover`、`demoUrl`、`repoUrl` は必要に応じて指定します。本文は背景・課題・実装などのケーススタディとして記述します。

## ルートと配信

- `/` ホーム
- `/works/`、`/works/[slug]/` 作品一覧・詳細
- `/blog/`、`/blog/[slug]/` 記事一覧・詳細
- `/blog/page/[page]/` 記事ページネーション
- `/about/` プロフィール、`/404.html` Not Found
- `/rss.xml` RSS、`/sitemap-index.xml` サイトマップ

`main` ブランチへの push 時に GitHub Actions がビルドし、GitHub Pages へデプロイします。プロジェクトサイトの公開パス `/my-astro-blog/` は `astro.config.mjs` の `base` で設定し、内部リンクと絶対URLは共通ヘルパーでこのベースパスを反映します。サイトの origin は `astro.config.mjs` および `src/consts.ts` で管理します。運用規約と品質基準は [`AGENTS.md`](./AGENTS.md)、初期要件は [`docs/archive/PRD.md`](./docs/archive/PRD.md) を参照してください。
