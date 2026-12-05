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
