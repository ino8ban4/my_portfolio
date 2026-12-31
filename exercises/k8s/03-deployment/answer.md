1. ラベルの設計と、selector の書き方（なぜ、一致させる必要があるか）
- 一致させる理由は、ラベルによる検索でしか特定ができないため。pod名などは識別子が入るため用いることができず
配置されるノード位置などもdeployment側は把握していないため
2. Deployment、ReplicaSet、Pod の関係
- podはコンテナを扱う最小単位。このpodの中にコンテナが格納される
- replicasetはpodをいくつスケールさせるかという管理。replicasetによって常にスケールの数が保たれる.
- deploymentはpodの構成とpodの実行数を管理する.podの構成が変わった時にreplicasetを作成する
3. Pod を delete したときの動き（02 の、単体の Pod と、何が違うか）
- replicasetによりdelete下あとは指定したpod数になるように常に監視され、自動で新しいpodが起動する
4. replicas を変えるときに、`kubectl scale` ではなく、マニフェストを変えて apply する利点
- マニフェストにて管理することにより常に同じ条件で管理することができるため。scaleは一時的なものであり、マニフェストを再読み込みすればマニフェストの設定になる（戻る）
5. 実行したコマンドと、結果（必要な行だけ。ターミナルからコピペ）

/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✔) kubectl create deployment web --replicas=3 --image=nginx:1.27 --dry-run=client -o yaml > deployment.yaml

/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl get deployments.apps
NAME                   READY   UP-TO-DATE   AVAILABLE   AGE
blog-api-deploy        0/1     1            0           20d
blog-frontend-deploy   0/1     1            0           20d
blog-postgres-deploy   0/1     1            0           13d
web                    0/3     3            0           5s

/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl get deploy,rs,pods
NAME                                   READY   UP-TO-DATE   AVAILABLE   AGE
deployment.apps/blog-api-deploy        0/1     1            0           20d
deployment.apps/blog-frontend-deploy   0/1     1            0           20d
deployment.apps/blog-postgres-deploy   0/1     1            0           13d
deployment.apps/web                    3/3     3            3           63s

NAME                                             DESIRED   CURRENT   READY   AGE
replicaset.apps/blog-api-deploy-75d98848b9       1         1         0       20d
replicaset.apps/blog-frontend-deploy-bb54b9949   1         1         0       20d
replicaset.apps/blog-postgres-deploy-58b7d8d54   1         1         0       13d
replicaset.apps/web-5974c5bb9c                   3         3         3       63s

NAME                                       READY   STATUS                       RESTARTS   AGE
pod/blog-api-deploy-75d98848b9-mqzdg       0/1     Init:ErrImagePull            0          20d
pod/blog-frontend-deploy-bb54b9949-d4vwf   0/1     ErrImagePull                 0          20d
pod/blog-postgres-deploy-58b7d8d54-b9jl9   0/1     CreateContainerConfigError   0          13d
pod/web-5974c5bb9c-9kqc7                   1/1     Running                      0          63s
pod/web-5974c5bb9c-jfdds                   1/1     Running                      0          63s
pod/web-5974c5bb9c-jr7bk                   1/1     Running                      0          63s

/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl delete pod web-5974c5bb9c-9kqc7
pod "web-5974c5bb9c-9kqc7" deleted from default namespace
/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl apply -f deployment.yaml
Warning: resource deployments/web is missing the kubectl.kubernetes.io/last-applied-configuration annotation which is required by kubectl apply. kubectl apply should only be used on resources created declaratively by either kubectl create --save-config or kubectl apply. The missing annotation will be patched automatically.
deployment.apps/web configured

/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl get pods
NAME                                   READY   STATUS                       RESTARTS   AGE
blog-api-deploy-75d98848b9-mqzdg       0/1     Init:ErrImagePull            0          20d
blog-frontend-deploy-bb54b9949-d4vwf   0/1     ErrImagePull                 0          20d
blog-postgres-deploy-58b7d8d54-b9jl9   0/1     CreateContainerConfigError   0          13d
web-5974c5bb9c-5m56z                   1/1     Running                      0          2s
web-5974c5bb9c-jfdds                   1/1     Running                      0          3m19s
web-5974c5bb9c-jr7bk                   1/1     Running                      0          3m19s

/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl get pods
NAME                                   READY   STATUS                       RESTARTS   AGE
blog-api-deploy-75d98848b9-mqzdg       0/1     Init:ImagePullBackOff        0          20d
blog-frontend-deploy-bb54b9949-d4vwf   0/1     ImagePullBackOff             0          20d
blog-postgres-deploy-58b7d8d54-b9jl9   0/1     CreateContainerConfigError   0          13d
web-5974c5bb9c-5m56z                   1/1     Running                      0          50s
web-5974c5bb9c-jfdds                   1/1     Running                      0          4m7s
web-5974c5bb9c-jr7bk                   1/1     Running                      0          4m7s
web-5974c5bb9c-s2qhr                   1/1     Running                      0          9s
web-5974c5bb9c-xjc9q                   1/1     Running                      0          9s
/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl delete -f deployment.yaml
deployment.apps "web" deleted from default namespace

/work/portfolio-2026-2027/exercises/k8s/03-deployment (exercises/k8s-03-deployment ✗) kubectl get all
NAME                                       READY   STATUS                       RESTARTS   AGE
pod/blog-api-deploy-75d98848b9-mqzdg       0/1     Init:ImagePullBackOff        0          20d
pod/blog-frontend-deploy-bb54b9949-d4vwf   0/1     ImagePullBackOff             0          20d
pod/blog-postgres-deploy-58b7d8d54-b9jl9   0/1     CreateContainerConfigError   0          13d

NAME                    TYPE        CLUSTER-IP       EXTERNAL-IP   PORT(S)          AGE
service/blog-api        ClusterIP   10.102.166.145   <none>        3000/TCP         137d
service/blog-frontend   NodePort    10.98.92.180     <none>        3001:30503/TCP   129d
service/blog-postgres   ClusterIP   10.97.228.31     <none>        5432/TCP         138d
service/kubernetes      ClusterIP   10.96.0.1        <none>        443/TCP          138d

NAME                                   READY   UP-TO-DATE   AVAILABLE   AGE
deployment.apps/blog-api-deploy        0/1     1            0           20d
deployment.apps/blog-frontend-deploy   0/1     1            0           20d
deployment.apps/blog-postgres-deploy   0/1     1            0           13d

NAME                                             DESIRED   CURRENT   READY   AGE
replicaset.apps/blog-api-deploy-75d98848b9       1         1         0       20d
replicaset.apps/blog-frontend-deploy-bb54b9949   1         1         0       20d
replicaset.apps/blog-postgres-deploy-58b7d8d54   1         1         0       13d
