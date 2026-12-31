# Terraform 02: 変更と差分（plan の読み方）

## 目的
変更したときに、plan が何を表示するかを読めるようになり、**plan と apply の違い**を確認する（以前の弱点の再テスト）。
今回の新しい概念は、**変数と出力、plan の差分（`~`、`-/+`、`-`）**。

## 前提
- 01 を終えていること（コストゼロ、AWS 不要）
- 作業は、このフォルダの中だけで行う

## 要件
`main.tf` を、自分で書く。
- 変数 `message`（string、default あり）と、変数 `filename`（string、default あり）
- `local_file`：中身は `var.message`、ファイル名は `var.filename`
- 出力 `path`：作られたファイルのパス

## 手順と合格条件
1. `init`、`plan`、`apply` で、ファイルを作る。出力 `path` を、確認する
2. `message` を変えて `plan`：どの記号（`~`、`-/+` など）が出るか、記録する。`forces replacement` と出るか
3. `filename` を変えて `plan`：同様に、記録する
4. 作られたファイルを、エディタで、**手で書き換える**。`plan` で、何が検出されるか。`apply` で、どうなるか
5. `terraform plan -out=tfplan` で、plan を保存し、`terraform apply tfplan` で、適用する
6. `main.tf` から、リソースを消して `plan`：どの記号が出るか。確認したら、`apply` して、片付ける

## answers.md に書くこと（自分の言葉で）
1. 手順 2、3 の plan の記号と、そうなった理由（`forces replacement` の意味）
2. ドリフト（手順 4）とは何か。Terraform は、どうやって検出するか
3. `plan -out` で保存する意味。保存した plan を、あとで apply するときの、利点
4. 「plan では見えなかった問題が、apply で起きる」場面を、1つ、考えて書く（調べてよい）
5. 実行したコマンドと、結果（必要な行だけ。ターミナルからコピペ）

## 注意
- `-auto-approve` は、使わない
- 答えやサンプルコードは、ありません。調べてよく、時間制限もありません
- 採点は REVIEW.md に、私が書きます
