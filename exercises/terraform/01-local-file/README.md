# Terraform 01: 基本のサイクル（init → plan → apply → destroy）

## 目的
Terraform の基本の流れと、state の役割を、**コストゼロ**（AWS 不要）で体験する。
今回の新しい概念は **resource と state** だけ。変数と出力は、扱わない。

## 前提
- `terraform` コマンドが使える（`which terraform`）
- 作業は、このフォルダの中だけで行う

## 要件
`main.tf` を、自分で書く。
- `terraform` ブロックで、`required_version` と、`local` プロバイダー（`hashicorp/local`）の version を、指定する
- `local_file` で、`hello.txt` を作る。中身は `hello terraform`

## 手順と合格条件
1. `terraform init`：何が作られた（ダウンロードされた）かを、確認する
2. `terraform plan`：何が作られる予定か。まだファイルは、存在しない
3. `terraform apply`：`hello.txt` ができる。`terraform state list` と `terraform show` を、見る
4. もう一度 `terraform plan`：変更なしになる
5. `terraform destroy`：ファイルが消える。state は、どうなったかを確認する
6. `.gitignore` を書く：`.terraform/` と `*.tfstate*` は、除外する。`.terraform.lock.hcl` は、コミットする

## answers.md に書くこと（自分の言葉で）
1. `terraform` ブロック、`provider`、`resource` の役割と、書式
2. `init` で起きること（`.terraform/` と `.terraform.lock.hcl` の、それぞれの役割）
3. `plan` と `apply` の違い
4. state とは何か。state を消すと、どうなるか（予想でよい。実際に、試さなくてよい）
5. 実行したコマンドと、結果（必要な行だけ。ターミナルからコピペ）

## 注意
- `-auto-approve` は、使わない（plan の内容を、読んでから、承認する）
- 答えやサンプルコードは、ありません。調べてよく、時間制限もありません
- 採点は REVIEW.md に、私が書きます
