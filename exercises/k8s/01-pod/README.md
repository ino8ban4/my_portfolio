# k8s 01: Pod を1つ作る

## 目的
Pod の最小構成を、自分で書いて動かす。新しい概念は Pod だけ。

## 要件
- ファイル：`exercises/k8s/01-pod/pod.yaml`
- Pod 名：`hello`
- イメージ：`nginx:1.27`
- コンテナのポート：80
- 実行環境：minikube（kubeadm のクラスタは使わない）

## 合格条件
1. `kubectl apply` で作成でき、Running になる
2. `kubectl describe pod hello` で、イメージが `nginx:1.27` と確認できる
3. `kubectl logs hello` で、ログが見える
4. `kubectl delete pod hello` で消え、勝手に復活しない
5. `exercises/k8s/01-pod/answers.md` に、`apiVersion` / `kind` / `metadata` / `spec` の役割を、1行ずつ自分の言葉で書く

## ルール
- 調べるのは OK（`kubectl explain pod`、公式ドキュメント）
- 答え・サンプルコードは、先に見ない（ヒントは聞く）
- できたら `pod.yaml` と `answers.md` をレビューに出す → 採点を、同じフォルダの `REVIEW.md` に記録する
