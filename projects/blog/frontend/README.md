# Blog Frontend

Next.js (App Router) + React 19 + Tailwind CSS v4 製の、ブログの画面です。記事の一覧・詳細・作成・編集ができます。

## 開発
Docker Compose で API・DB と一緒に起動します(手順は [../api/README.md](../api/README.md))。

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバー |
| `npm run build` / `npm start` | 本番ビルド / 起動 |
| `npm run lint` | ESLint |
| `npx playwright test` | E2E テスト(`e2e/`) |

## API との接続
サーバー側から `http://api:3000/posts` を呼びます。`api` は Docker Compose のサービス名です。

## ビルドとデプロイ
- `Dockerfile`: 本番用 / `Dockerfile.dev`: 開発・E2E 用
- main への push で、GitHub Actions がイメージを GHCR に push → ArgoCD が `k8s/app/` を同期

## 既知の課題
- API の接続先 URL がコードに直書きです。Compose のサービス名(`api`)と Kubernetes の Service 名(`blog-api`)が異なるため、環境変数化が必要です。
