# k8s 03: Deployment と replicas

## 目的
Deployment が ReplicaSet を介して Pod を維持する関係を、手を動かして確認する。
今回の新しい概念は **Deployment（と ReplicaSet）だけ**。Service は扱わない。

## 前提
- クラスタは minikube（`kubectl config current-context` が `minikube`）
- namespace は `default`
- 02 で使った Pod（web-a, web-b, db-a）は、削除済みであること

## 要件
`deployment.yaml` を自分で書く。
- Deployment の名前は `web`
- イメージは `nginx:1.27`
- replicas は 3
- ラベルは、自分で設計する（selector と Pod テンプレートのラベルが、一致していること）
- マニフェストは、`kubectl create --dry-run` などで生成せず、自分で書く

## 手順と合格条件
1. apply して、`kubectl get deploy,rs,pods` で、3つの Pod が Running になる
2. 3つの Pod の名前が、どのように決まっているかを説明できる（Deployment 名、ReplicaSet、Pod の関係）
3. Pod を1つ delete して、新しい Pod が作られる様子を確認する（削除前後の `get pods` を比べる）
4. マニフェストの replicas を 5 に変えて、再度 apply する。5つになることを確認する
5. 最後に、`kubectl delete -f deployment.yaml` で片付ける。Deployment、ReplicaSet、Pod の3つとも消えること

## answers.md に書くこと（自分の言葉で）
1. ラベルの設計と、selector の書き方（なぜ、一致させる必要があるか）
2. Deployment、ReplicaSet、Pod の関係
3. Pod を delete したときの動き（02 の、単体の Pod と、何が違うか）
4. replicas を変えるときに、`kubectl scale` ではなく、マニフェストを変えて apply する利点
5. 実行したコマンドと、結果（必要な行だけ。ターミナルからコピペ）

## 注意
- 答えやサンプルコードは、ありません。調べてよく、時間制限もありません
- 採点は REVIEW.md に、私が書きます
