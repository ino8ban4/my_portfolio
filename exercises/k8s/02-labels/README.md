# k8s 02: Pod にラベルを付けて絞り込む

## 目的
ラベルの役割を理解し、selector で Pod を絞り込めるようになる。新しい概念はラベルだけ。

## 要件
- ファイル：`exercises/k8s/02-labels/pods.yaml`（1ファイルに Pod を3つ。`---` で区切る）
- Pod 名：`web-a`、`web-b`、`db-a`
- イメージ：3つとも `nginx:1.27`
- ラベル（キーと値は、自分で設計する）
  - `web-a` と `web-b`：「web 層」であると分かるもの
  - `db-a`：「db 層」であると分かるもの
  - `web-a` だけ：「本番」、`web-b` だけ：「検証」であると分かるもの
- 実行環境：minikube

## 合格条件
1. `kubectl apply -f pods.yaml` で、3つの Pod が Running になる
2. `kubectl get pods --show-labels` で、設計したラベルが確認できる
3. `-l`（selector）で、次の絞り込みが、それぞれ実行できる
   - web 層だけ（2つ）
   - 本番の web だけ（1つ）
   - db 層以外（`web-a`、`web-b`）
4. 実行後、3つの Pod を削除する
5. `exercises/k8s/02-labels/answers.md` に書く
   - 自分が決めたラベルのキーと値、その理由
   - 「ラベル」と「名前（metadata.name）」の違い（1〜2行）
   - 3 の各絞り込みで、実行したコマンドと結果

## ルール
- 調べるのは OK（`kubectl explain pod.metadata`、公式ドキュメント）
- 答え・サンプルコードは、先に見ない（ヒントは聞く）
- できたら `pods.yaml` と `answers.md` をレビューに出す → 採点を、同じフォルダの `REVIEW.md` に記録する
