1 .ラベル設計の理由：どのキーと値にしたか、なぜそうしたか
2. ラベルと名前（metadata.name）の違い
3. 実行したコマンドと結果：-l の4つ（env=prod、type=web、type=web,env=prod、type!=db）と、delete 後
4. 気づいたこと：type!=db に blog-* が出た理由と、絞り込む書き方
5. delete 後の確認：3つが消えて、復活しなかった理由（Pod に、再作成する仕組みがあるか）

1. 本番環境と検証環境を分けるのには要件に則り２種とした。env（環境）とし、どのサービスかはtypeとした。理由は直感的に理解しやすい物を選んだ
2. ラベルはそのpodのグループを指すイメージ。名前は個々についている名前を指す。名前は、同じ種類・同じ namespace の中で重複できない。どちらをつかってもpod操作することはできるが記述方式などは異なる
3. -lの実行オプションで指定したラベルのみが表示された（!=は指定以外）delete後は当該podの削除された。

 kubectl get pods -l env=prod
NAME    READY   STATUS    RESTARTS   AGE
db-a    1/1     Running   0          53s
web-a   1/1     Running   0          53s
 kubectl get pods -l type=web
NAME    READY   STATUS    RESTARTS   AGE
web-a   1/1     Running   0          89s
web-b   1/1     Running   0          89s
 kubectl get pods -l env=prod
NAME    READY   STATUS    RESTARTS   AGE
db-a    1/1     Running   0          99s
web-a   1/1     Running   0          99s
kubectl get pods -l type=web,env=prod
NAME    READY   STATUS    RESTARTS   AGE
web-a   1/1     Running   0          111s
 kubectl get pods -l type!=db
NAME                                   READY   STATUS                       RESTARTS   AGE
blog-api-deploy-75d98848b9-mqzdg       0/1     Init:ErrImagePull            0          18d
blog-frontend-deploy-bb54b9949-d4vwf   0/1     ImagePullBackOff             0          18d
blog-postgres-deploy-58b7d8d54-b9jl9   0/1     CreateContainerConfigError   0          11d
web-a                                  1/1     Running                      0          119s
web-b                                  1/1     Running                      0          119s


4. blog-*が出た理由は条件が!=で指定していた為、ラベルを貼っていない対象も表示された。
そこで絞り方としてはnamespaceをわけるか、操作対象で共通のラベルを張り、-l で条件二追加してあげる
5. kind: podで作成しているため自動復活は行われない

