# k8s マニフェスト

k8sのyamlを管理するディレクトリです。

## 構成図

```mermaid
flowchart LR
  user[ブラウザ] --> fsvc[Service<br/>blog-frontend]
  fsvc --> fdeploy[Deployment<br/>blog-frontend-deploy]
  fdeploy -->|API_URL| asvc[Service<br/>blog-api]
  asvc --> adeploy[Deployment<br/>blog-api-deploy]
  adeploy --> psvc[Service<br/>blog-postgres]
  psvc --> pdeploy[Deployment<br/>blog-postgres]
  pdeploy --> pvc[(PVC<br/>blog-postgres-pvc)]
  pvc --> pv[(PV<br/>blog-postgres-pv)]
  argo[Argo CD] -.同期.-> fdeploy
  secret[Secret<br/>Git管理外] -.-> adeploy
```

※ initContainer `migrate` は、`テーブル構造を最新にする`ために api の起動前に動く。

## 名前の対応表

| 種類 | 名前 | 参照元 |
|---|---|---|
| Deployment | blog-frontend-deploy / blog-api-deploy / blog-postgres | Argo CD（同期の対象） |
| Service | blog-frontend / blog-api / blog-postgres | blog-api ← frontendの API_URL、blog-postgres ← apiのDB接続 |
| ラベル | app: blog-frontend | DeploymentとServiceの selector |
| Secret | blog-api-secret / blog-postgres-secret | api・dbのDeployment（Git管理外） |
| PVC / PV | blog-postgres-pvc / blog-postgres-pv | postgresのDeploymentの claimName |

## 命名規則

- Deployment：`<名前>-deploy`
- Service：`<名前>`
- ラベル：`app: <名前>`

