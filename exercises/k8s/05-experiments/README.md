# k8s 05: 複数構成と、わざと間違える実験

## 目的
Deployment、Service、ラベル、selector を組み合わせた構成を作り、**わざと壊して、壊れ方を予想→確認**する。
新しい概念は、ありません（01〜04 の総復習）。

## 前提
- クラスタは minikube、namespace は `default`
- 03、04 のリソースは、削除済みであること

## 要件（構成）
`stack.yaml` に、`---` 区切りで、次の4つを自分で書く。
- Deployment `web`：`nginx:1.27`、replicas 2
- Service `web`：ポート 80 から、Pod の 80
- Deployment `api`：`nginx:1.27`、replicas 2
- Service `api`：ポート **8080** から、Pod の 80（`port` と `targetPort` を、別の値にする）
- ラベルは、web と api を区別できるように、自分で設計

## 実験（各実験で、**実行する前に**、answers.md に「予想」を書く）
- A：api の Service の selector を、1文字、間違えて apply する
- B：api の Service の `targetPort` を、間違った値にして apply する
- C：web の Pod を 1つ選び、`kubectl label` で、selector に合うラベルを、別の値に付け替える
- D：web の Deployment の `selector.matchLabels` と、Pod テンプレートのラベルを、わざと、不一致にして apply する

## 合格条件
1. 構成が動く：クラスタの中から、`web` と `api`（8080）の両方に、Service 名でアクセスできる
2. A〜D のそれぞれで、「予想・結果・原因・直し方」が、answers.md に書かれている
3. 予想が外れた実験があれば、「何を、誤解していたか」も書く
4. 実験のあとは、元の状態に戻して、最後に `kubectl delete -f stack.yaml` で、すべて消える
5. `metadata.name`、`labels`、`selector` の違いを、表（または、箇条書き）で、まとめる

## 注意
- 実験は、minikube だけで行う
- 答えやサンプルコードは、ありません。調べてよく、時間制限もありません
- 採点は REVIEW.md に、私が書きます
