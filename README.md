# SideHasu | 副業ハック

> 一人でも稼げるをもっと身近に。

実体験ベースで副業の情報を発信するアフィリエイトメディア

## 収益モデル

- **ブログアフィリエイト** - 記事内のASPリンクからの成果報酬
- **X連携** - ブログへの導線 + Xでの情報発信

## 技術スタック

| 分野 | 選択 |
|------|------|
| フレームワーク | **Astro** |
| コンテンツ | **MDX** |
| スタイリング | **Tailwind CSS** |
| デプロイ | **Vercel / Cloudflare Pages** |

## プロジェクト構成

```
apps/media/
├── src/
│   ├── components/
│   │   ├── Header.astro           # ヘッダー
│   │   ├── Footer.astro           # フッター
│   │   ├── ArticleCard.astro      # 記事カード
│   │   ├── AffiliateBox.astro     # アフィリエイトBOX
│   │   └── TableOfContents.astro  # 目次
│   ├── layouts/
│   │   ├── BaseLayout.astro       # 基本レイアウト
│   │   └── BlogLayout.astro       # ブログ記事レイアウト
│   ├── pages/
│   │   ├── index.astro            # ホームページ
│   │   ├── blog/
│   │   │   └── index.astro        # 記事一覧
│   │   ├── about.astro            # Aboutページ
│   │   └── privacy.astro          # プライバシーポリシー
│   └── content/
│       └── blog/                  # ブログ記事（MDX）
├── scripts/
│   └── new-post.mjs               # 記事テンプレート生成
└── public/
    └── images/                    # 画像
```

## クイックスタート

```bash
cd apps/media
npm install
npm run dev
```

## 記事の書き方

```bash
# 新規記事作成
npm run new-post -- "記事タイトル"
```

## 月間目標

| 月 | 記事数 | Xフォロワー | 収益目標 |
|----|-------|------------|---------|
| 5月 | 10本 | 100 | ¥0〜1,000 |
| 6月 | 15本 | 300 | ¥3,000〜5,000 |
| 7月 | 15本 | 500 | ¥5,000〜10,000 |
