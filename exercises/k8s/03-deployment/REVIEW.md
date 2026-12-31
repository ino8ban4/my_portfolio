# 採点: k8s 03 Deployment と replicas

- 日付: 2026-12-31
- 範囲: Deployment・ReplicaSet・Pod の関係、replicas の変更、テンプレート変更時の挙動
- 結果: 合格（3.65/5 → 4.1/5）

## 合格条件
- [x] web の Deployment（replicas 3）が動き、Pod が 3つ Running
- [x] Pod を delete すると、新しい Pod が作られる
- [x] replicas を 5 に変えて apply すると、5つになる
- [x] delete -f で、Deployment・ReplicaSet・Pod が消える
- [x] answers.md に、関係の説明・コマンドと結果が書かれている

## 間違えた点・直した点
- 「数を維持するのは Deployment」と書いた → 数を維持するのは ReplicaSet。Deployment はテンプレートと世代を持ち、ReplicaSet を作る・入れ替える
- 「replicas が変わると ReplicaSet が作られる」と書いた → replicas だけなら、同じ ReplicaSet のまま。テンプレート（image 等）が変わると、新しい ReplicaSet ができる
- Pod 名は `<Deployment名>-<テンプレートのハッシュ>-<ランダム>`。ハッシュは ReplicaSet と共通
- `kubectl get apply`（typo）で、apply が実行されていなかった。出力をよく読んで、自分で原因を見つけるとよい
- `create` のあとの `apply` で、last-applied の警告が出る（`apply` で統一すれば出ない）

## 次回に活かすこと
- 仮説を立てたら、実測（`get rs` など）で確かめる。今回は実測で、理解が直った
- 次は、04 Service と selector
