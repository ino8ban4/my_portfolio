# k8s 04: Service と selector

## 目的
Service が、ラベルで選んだ Pod に、変わらない入り口を提供する仕組みを、手を動かして確認する。
今回の新しい概念は **Service（ClusterIP）だけ**。NodePort と Ingress は扱わない。

## 前提
- クラスタは minikube（`kubectl config current-context` が `minikube`）
- namespace は `default`
- 03 の Deployment `web` は、削除済みであること

## 要件
`deployment.yaml` と `service.yaml` を、自分で用意する（`dry-run` での生成は可。直した所は、answers.md に書く）。
- Deployment：名前 `web`、`nginx:1.27`、replicas 2、ラベルは自分で設計
- Service：名前 `web`、種類 ClusterIP、Service のポート 80 から、Pod の 80 へ。selector は自分で書く

## 手順と合格条件
1. 両方を apply して、`kubectl get deploy,svc,pods` で、Pod が 2つ Running、Service ができている
2. Service の Endpoints（または EndpointSlice）に、Pod の IP が 2つ出る。`kubectl get pods -o wide` の IP と一致する
3. クラスタの**中**から、Service 名でアクセスして、nginx のページが返る（終わったら、一時的な Pod が、残らない形で）
4. Pod を 1つ delete する。直後の Endpoints の変化と、アクセスの成否を、記録する。そのあと、2つに戻る
5. replicas を 3 に変えて apply する。Endpoints が 3つになる
6. `kubectl delete -f` で、Deployment と Service を、片付ける

## answers.md に書くこと（自分の言葉で）
1. selector の書き方と、Service が Pod を見つける仕組み（名前か、ラベルか）
2. Service 名と DNS：Service 名でアクセスできる理由
3. Pod の IP は、作り直されると変わるのに、Service 経由では、つながり続ける理由
4. `port` と `targetPort` の違い（今回は同じ値でも、役割は別）
5. 実行したコマンドと、結果（必要な行だけ。ターミナルからコピペ）

## 注意
- 答えやサンプルコードは、ありません。調べてよく、時間制限もありません
- 採点は REVIEW.md に、私が書きます
