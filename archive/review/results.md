# テスト結果ログ

(日付、範囲、点数、間違えた点を追記していく)

## 11/23 #60 auto-stop(Budgets → SNS → Lambda → EC2停止)
- 範囲: IAM(IDベース/リソースベース)、aws_lambda_permission、condition、(known after apply)、plan と apply
- 点数: 1回目 20%(1/5) → 再テスト 60%(3/5)。80%は未達
- 間違えた点: aws_lambda_permission と実行ロールの混同、「plan が通れば apply も成功する」の誤解
- 方針: 自分でリソースを作る演習で定着させる(演習の中で再テスト)

## 2026-12-05 #75 frontend の API_URL 化
- 範囲：Service（name/port/selector/targetPort）、NEXT_PUBLIC と API_URL、Running と動作、initContainer
- 1回目：2/5（40%）／2回目（記述式・別問題）：3/5（60%）→ 80%未達、#75 は未クローズ
- 間違えた点：
  - Service を呼ぶ名前は metadata.name（selector のラベル値ではない）。2回続けて取り違え
  - ブラウザに見えるのは NEXT_PUBLIC_*。API_URL はサーバー側のみ
  - Running でも動作確認は別（トップ 200 とブラウザ操作で確認）
  - DB のデータを持つのは postgres の Pod とボリューム（initContainer ではない）

## 2026-12-06 #75 frontend の API_URL 化（確定）
- 範囲：API_URL（Compose / k8s）、NEXT_PUBLIC_* とサーバー専用変数、Service の呼び名（metadata.name + port）、Running と動作の違い
- 結果：1回目 2/5（40%）→ 2回目 2.5/4（約63%）→ 3回目 4/5（80%）で合格
- 間違えた点：
  - Service を呼ぶ名前は metadata.name（selector のラベル値ではない）。3回目で解消
  - ブラウザに見えるのは NEXT_PUBLIC_*
  - サーバー側 fetch だから NEXT_PUBLIC_ にしなくてよい理由は、まだ弱い
  - Running でも動作確認は別（トップ 200 とブラウザ操作）
- 備考：2回目の R5（initContainer と DB のデータ）は範囲外のため除外。3回目の T5 は前提（API_URL の値）の記載漏れがあり、条件付きの回答を正解として採点（12/5 の記録がある場合は、本記録を正とする）

## 11/28 #61 k8s Secret を Git の管理から外し、パスワードを変更する（後日追記）
- 範囲: Secret の Git 管理外し、Prune=false と selfHeal の順序、パスワード変更、Prisma エラーコード、trust 認証
- 点数: 5/5（100%）
- 間違えた点: なし
- 備考: 12/9 に学習ログから転記

## 11/29 #69 kubeadm の DB マイグレーション未実行を直す（後日追記）
- 範囲: initContainer、prisma migrate deploy、Running とアプリ動作の違い、ローリングアップデート
- 点数: 1回目 60% → 2回目 60% → 記述式の再テストで合格
- 間違えた点: （記録なし）
- 備考: 12/9 に学習ログから転記

## 11/29 #73 イメージタグを SHA にして、マニフェストを自動更新する（後日追記）
- 範囲: latest と SHA タグ、sed による自動更新、bot コミットの SHA、git diff --cached --quiet / pull --rebase
- 点数: 80%
- 間違えた点: （記録なし）
- 備考: 12/9 に学習ログから転記

## 2026-12-11 #80 DBのDeploymentを strategy: Recreate にする
- 範囲：RollingUpdate と Recreate の違い、strategy と template の関係、rollout restart、ステートレスAPIとDBの使い分け
- 点数：4.5/5（90%）で合格
- 間違えた点：
  - rollout restart は「templateの内容で作り直す」ではなく、templateに再起動用のannotation（日時）を足して、テンプレートが変わった扱いにして入れ替えを起こす（中身は同じ）
- 弱点：Recreate のデメリットとして「新Podが失敗しても旧Podが残らない」点まで言えると良い
- 備考：strategy の変更だけではPodは再作成されない（きっかけは template の変更、strategy は入れ替えのやり方）

## 2026-12-15 #77 P4 postgres の Deployment 改名（blog-postgres → blog-postgres-deploy）
- 範囲：Argo CD の prune／selfHeal、改名時の新旧 Deployment の重なり、Recreate の守備範囲、2段階の手順（replicas: 0 → 改名）、pg_dump の位置づけ
- 結果：1回目 1/5（20%）→ 再テスト 3.5/5（70%）→ 最終 2/2 で合格
- 間違えた点：
  - 改名 PR を merge すると、新旧の Deployment が同時に存在し、同じ PV を触る恐れがある点を、バックアップの話と取り違えた
  - kubectl scale / edit で止められない理由は、selfHeal が Git の内容に戻すから（名前の検知とは無関係）
  - Recreate は同じ Deployment 内の入れ替えの設定で、Deployment をまたぐ改名には効かない
  - prune: true のとき、旧 Deployment は新の作成後に Argo CD が削除する
- 備考：Q4（変えなかったもの）は問いが曖昧だったため、replicas は最終的に変更なしとして半点とした

## 2026-12-15 #77 P5 Argo CD の Application 名（blog-api → blog）
- 範囲：Application 名の入れ替え、finalizer と削除の影響、source.path と同期対象、旧を先に消す理由、Pod の AGE による確認
- 結果：1回目 3/5（60%）→ 再テスト 2.5/3（約83%）で合格
- 間違えた点：
  - Application 名の変更は「改名」ではなく、新を作り旧を削除する「入れ替え」
  - application.yaml は source.path（k8s/app）の外にあるため、merge では反映されず、手で kubectl apply が必要（マニフェストとイメージは無関係）
  - 旧を先に消す理由は、DB への書き込みの不整合ではなく、新旧の Application が同じリソースを同時に管理して取り合いになるのを避けるため
