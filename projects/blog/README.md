# Blog (API + Frontend)

学習用の小さなブログアプリです。アプリそのものより、**動かす基盤(CI/CD・GitOps・Kubernetes)の学習**が目的です。

## 構成
| ディレクトリ | 内容 |
|---|---|
| `api/` | Fastify + Prisma + PostgreSQL の REST API (TypeScript) |
| `frontend/` | Next.js のフロントエンド |
| `k8s/app/` | ArgoCD が同期するマニフェスト |
| `k8s/argocd/` | ArgoCD の Application 定義とセットアップメモ |
| `k8s/secrets/` | Secret の雛形(本物は Git 管理外) |

## 動かし方
- ローカル開発: [api/README.md](api/README.md)
- Kubernetes: GitHub Actions がイメージを GHCR に push → ArgoCD が `k8s/app/` を自動同期

## 設計上のポイント
- **Secret を Git に置かない**: 雛形 + `Prune=false` で、ArgoCD に消されない ([k8s/secrets/README.md](k8s/secrets/README.md))
- **DB マイグレーション**: initContainer で `prisma migrate deploy`(冪等)
- **CI**: Vitest → ビルド → Playwright E2E
