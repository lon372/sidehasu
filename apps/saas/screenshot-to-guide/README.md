# Screenshot-to-Guide

スクリーンショットからAIが自動でステップバイステップのチュートリアルを生成するSaaS

## スタック

- **Framework**: Nuxt.js 3 (Vue 3)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-4o (Vision)
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **Payments**: Stripe
- **Hosting**: Vercel

## 開発

```bash
# 依存関係インストール
npm install

# 環境変数設定
cp .env.example .env
# .envを編集して各キーを設定

# 開発サーバー起動
npm run dev
```

## ディレクトリ構成

```
screenshot-to-guide/
├── app.vue                    # ルートコンポーネント
├── nuxt.config.ts             # Nuxt設定
├── pages/
│   ├── index.vue              # ランディングページ
│   ├── login.vue              # ログイン
│   ├── signup.vue             # 新規登録
│   ├── dashboard/
│   │   ├── index.vue          # ダッシュボード
│   │   └── guides/
│   │       └── new.vue        # ガイド作成（アップロード）
│   └── g/[id].vue             # 公開ガイド表示
├── components/
│   └── layout/
│       ├── AppHeader.vue
│       └── AppFooter.vue
├── composables/
│   └── useSupabase.ts
├── server/
│   └── api/
│       ├── guides/
│       │   └── generate.post.ts  # AIガイド生成API
│       └── webhooks/
│           └── stripe.post.ts    # Stripe Webhook
├── lib/
│   ├── supabase/
│   │   └── schema.sql            # DBスキーマ
│   ├── openai/
│   └── stripe/
└── .env.example
```

## 環境変数

| 変数 | 説明 |
|------|------|
| `NUXT_PUBLIC_SUPABASE_URL` | SupabaseプロジェクトURL |
| `NUXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase匿名キー |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabaseサービスキー |
| `NUXT_OPENAI_API_KEY` | OpenAI APIキー |
| `NUXT_STRIPE_SECRET_KEY` | Stripe秘密鍵 |
| `NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe公開鍵 |
| `NUXT_STRIPE_WEBHOOK_SECRET` | Stripe Webhook署名キー |
