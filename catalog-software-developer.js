(function () {
  window.IT_CATALOG_PARTS = window.IT_CATALOG_PARTS || [];
  window.IT_CATALOG_PARTS.push({
    software: [
      [
        "sw-git",
        "Git",
        "分散型バージョン管理システム",
        "intermediate",
        "ソースコードの変更履歴をローカルリポジトリ全体で保持し、高速なブランチ分岐・マージ・差分追跡を実現する標準バージョン管理ツール。",
        "ファイル内容・ディレクトリ構造・コミットをSHA-1/SHA-256ハッシュで識別する不変オブジェクト（blob・tree・commit）のDAGとして管理する。軽量ブランチポインタ、ステージング領域（Index）、rebaseやbisectにより安全な並行開発と障害コミット特定を支援する。",
        "機能開発ごとにトピックブランチを切ってコミットを積み、本番障害発生時はgit bisectでバグ混入コミットを二分探索で迅速特定する。",
        "git|ギット|バージョン管理|vcs|ブランチ|rebase|bisect|分散型"
      ],
      [
        "sw-github",
        "GitHub",
        "Gitリポジトリホスティング・協働開発プラットフォーム",
        "intermediate",
        "Gitリポジトリ共有を軸に、Pull Requestによるコードレビュー、Issues、セキュリティ検査、パッケージ公開を統合した開発プラットフォーム。",
        "ブランチ保護ルールやCODEOWNERSによるレビュー必須化、DependabotやCodeQLによる脆弱性自動検知、GitHub Projectsによる課題管理をクラウド上で連携させ、OSSからエンタープライズ開発までの標準ワークフローを提供する。",
        "mainブランチへの直接pushを禁止し、Pull Request上でCI合格とCODEOWNERSの承認が揃った変更だけをマージする安全な開発体制を運用する。",
        "github|ギットハブ|pull request|pr|codeowners|dependabot|codeql|リポジトリ"
      ],
      [
        "sw-github-actions",
        "GitHub Actions",
        "GitHubネイティブCI/CD・ワークフロー自動化基盤",
        "intermediate",
        "リポジトリ内のYAML定義に基づき、pushやPull Requestなどのイベントを契機にビルド・テスト・デプロイを自動実行するCI/CDサービス。",
        ".github/workflows配下のワークフローがGitHubホストまたはセルフホストランナー上でジョブを並列実行する。マトリックスビルド、依存キャッシュ、OIDC連携による短期クラウド認証（AWS/GCP/Azure）、再利用可能ワークフローを備える。",
        "Pull Request作成時にlint・単体テスト・コンテナビルドを並列実行し、mainマージ時にOIDC認証でAWSへ安全に自動デプロイするパイプラインを構築する。",
        "github actions|ギットハブアクションズ|ci/cd|ワークフロー|oidc|ランナー|自動化"
      ],
      [
        "sw-gitlab-cicd",
        "GitLab CI/CD",
        "GitLab統合型CI/CD・DevSecOpsパイプライン",
        "intermediate",
        "ソース管理と一体の.gitlab-ci.ymlにより、ビルド・テスト・セキュリティ診断・環境デプロイまでを一貫管理するGitLabのCI/CD機能。",
        "ステージとDAG依存関係（needs）に沿ってGitLab RunnerがDockerやKubernetes上でジョブを実行する。Review Appsによるマージリクエスト単位の検証環境自動生成、内蔵コンテナレジストリ、SAST/DAST統合が特徴。",
        "セルフホストのGitLab環境でマージリクエストごとにSAST静的解析と検証用Kubernetes名前空間へのReview App展開を自動化し、動作確認後に本番承認デプロイを行う。",
        "gitlab ci|gitlab ci/cd|ギットラボ|gitlab-ci.yml|gitlab runner|devsecops|review apps"
      ],
      [
        "sw-vscode",
        "Visual Studio Code",
        "VS Code / 拡張機能ベース軽量コードエディタ",
        "intermediate",
        "Microsoft製のオープンソース系高機能エディタで、豊富な拡張機能・統合ターミナル・デバッガー・リモート開発により多言語開発を支える。",
        "Language Server Protocol（LSP）とDebug Adapter Protocol（DAP）で各言語の補完・型検査・デバッグを疎結合に統合する。Dev ContainersやRemote SSH拡張により、ローカルUIのままコンテナ内や遠隔Linuxサーバー上でシームレスに開発できる。",
        "リポジトリに.devcontainer設定を同梱し、新メンバーがVS Codeで開くだけで全員同一のランタイム・Linter・拡張機能環境を即座に再現する。",
        "visual studio code|vs code|vscode|ブイエスコード|lsp|dev containers|エディタ"
      ],
      [
        "sw-intellij-idea",
        "IntelliJ IDEA",
        "JetBrains製 JVM・多言語統合開発環境（IDE）",
        "intermediate",
        "Java・Kotlinをはじめとする高度な静的コード解析、安全なリファクタリング、強力デバッガーを備えたJetBrains社の主力IDE。",
        "プロジェクト全体の抽象構文木（PSI）とインデックスを常時維持することで、メソッド名変更や抽出などの大規模リファクタリング、未使用コード・バグ兆候のインスペクション、Spring/Maven/Gradle連携、DBクライアント機能を高精度に提供する。",
        "大規模なJavaマイクロサービスの改修で、IntelliJ IDEAの安全なシグネチャ変更とコール階層解析・統合プロファイラを活用してデグレードを防ぎながらリファクタリングする。",
        "intellij|intellij idea|インテリジェイ|jetbrains|ide|java ide|リファクタリング"
      ],
      [
        "sw-docker-engine",
        "Docker Engine",
        "OCI準拠コンテナビルド・実行ランタイム基盤",
        "intermediate",
        "アプリケーションと依存ライブラリを不変イメージにまとめ、開発から本番まで同一環境で軽量・高速に実行できる代表的コンテナ基盤。",
        "LinuxカーネルのNamespace（隔離）とcgroups（資源制限）、OverlayFS（層状ファイルシステム）をcontainerd/runc経由で制御する。DockerfileのマルチステージビルドとBuildKitキャッシュにより最小・安全な本番イメージを再現性高く生成する。",
        "GoやNode.jsアプリをマルチステージDockerfileでビルドし、不要なビルドツールを除いた非root実行の軽量イメージを作成して開発環境と本番環境で同一動作させる。",
        "docker|docker engine|ドッカー|dockerfile|コンテナ|containerd|buildkit|oci"
      ],
      [
        "sw-podman",
        "Podman",
        "デーモンレス・ルートレスOCIコンテナエンジン",
        "intermediate",
        "常駐rootデーモンを必要とせず一般ユーザー権限で安全にコンテナとPodを実行できる、Docker CLI互換のコンテナ管理ツール。",
        "fork/execモデルでコンテナを直接起動するため単一障害点となる常駐デーモンが存在せず、Rootlessコンテナとsystemd連携（Quadlet）を標準重視している。Kubernetes YAMLの生成・再生（podman kube play）にも対応する。",
        "RHEL系サーバーでセキュリティ要件上rootデーモンを避けたい環境において、一般ユーザー権限のPodmanとsystemd QuadletでWebコンテナを安全に常駐運用する。",
        "podman|ポッドマン|デーモンレス|rootless|oci|quadlet|rhel|コンテナ"
      ],
      [
        "sw-kubernetes",
        "Kubernetes (K8s)",
        "宣言的コンテナオーケストレーションプラットフォーム",
        "intermediate",
        "多数ノードにまたがるコンテナの配備・自己修復・オートスケール・ローリング更新・サービス検出を自動化するクラウドネイティブ標準基盤。",
        "Control Plane（API Server・etcd・Scheduler・Controller Manager）がYAML等で宣言された望ましい状態（Desired State）とクラスタ実態を継続比較・収束（Reconciliation）させ、各Worker NodeのkubeletがPodとServiceネットワークを維持する。",
        "Web APIをDeployment（3レプリカ）とReadiness Probe・HPAで運用し、トラフィック急増時の自動スケールとノード障害時の無停止再配置を実現する。",
        "kubernetes|k8s|クーバネティス|pod|deployment|kubectl|オーケストレーション|cka|ckad"
      ],
      [
        "sw-helm",
        "Helm",
        "Kubernetes向けパッケージマネージャー・Chartテンプレート",
        "intermediate",
        "複雑なKubernetesマニフェスト群を「Chart」としてパッケージ化し、環境別パラメータ（values.yaml）で一括インストール・版管理するツール。",
        "Goテンプレートで汎用化したYAML群に環境ごとのvaluesファイルを差し込んでレンダリングし、Release単位でクラスタへ適用・アップグレード・ロールバックする。OCIレジストリやHelmリポジトリ経由でミドルウェア構築を再利用できる。",
        "Prometheusや自社マイクロサービスのKubernetes構成をHelm Chart化し、dev/stg/prodそれぞれのvaluesファイルだけを差し替えて一貫デプロイ・即時ロールバックする。",
        "helm|ヘルム|helm chart|values.yaml|kubernetesパッケージ|ロールバック|リリース管理"
      ],
      [
        "sw-argo-cd",
        "Argo CD",
        "Kubernetes向け宣言的GitOps継続的デリバリーツール",
        "advanced",
        "Gitリポジトリを唯一の信頼できる情報源（Single Source of Truth）とし、Kubernetesクラスタ状態を自動同期・ドリフト検知するGitOpsコントローラー。",
        "クラスタ内で動作するPull型コントローラーがGit上のマニフェスト/Helm/Kustomize定義と実クラスタの差分を常時監視し、手動変更による構成ドリフトを可視化・自動修復（Self-Heal）する。ApplicationSetでマルチクラスタ展開も統一管理できる。",
        "本番Kubernetesへの手動kubectl applyを廃止し、GitリポジトリへのマージをトリガーにArgo CDが複数リージョンクラスタへ自動同期・構成ドリフトを即座に検知修復する。",
        "argo cd|argocd|アルゴcd|gitops|ドリフト検知|self-heal|applicationset|kubernetes"
      ],
      [
        "sw-terraform",
        "Terraform",
        "マルチクラウド対応宣言的Infrastructure as Code（IaC）ツール",
        "intermediate",
        "AWS・Azure・GCPやSaaSのインフラ構成をHCLコードで宣言し、差分計画（plan）と自動適用（apply）で再現可能に管理するIaC標準ツール。",
        "プロバイダープラグインを通じて各クラウドAPIを呼び出し、現行リソースとコードの差分をStateファイル（リモートロック付き）で追跡する。モジュール化によりネットワークやIAM構成を標準部品として再利用し、破壊的変更をapply前にplanで事前確認できる。",
        "VPC・サブネット・ECS・RDS・S3の構成をTerraformモジュールとしてGit管理し、Pull Requestごとにterraform planの差分レビューを経て本番インフラを安全更新する。",
        "terraform|テラフォーム|iac|hcl|state|terraform plan|hashicorp|インフラコード化"
      ],
      [
        "sw-opentofu",
        "OpenTofu",
        "Linux Foundation傘下のオープンソースIaCフォーク",
        "intermediate",
        "Terraform 1.5系から分岐しCNCF/Linux Foundation配下でコミュニティ主導開発される、MPL 2.0ライセンスの宣言的IaCツール。",
        "HCL構文・プロバイダーエコシステム・State互換性を維持しつつ、クライアント側Stateファイル暗号化、プロバイダーの動的for_each指定、早期変数評価などコミュニティ要望の高い独自機能をオープンガバナンスのもとで継続追加している。",
        "ベンダーライセンス変更リスクを避けたいプラットフォームチームが、既存TerraformコードをほぼそのままOpenTofuへ移行し、ネイティブState暗号化を有効化して運用する。",
        "opentofu|tofu|オープントーフ|iac|terraform互換|linux foundation|state暗号化"
      ],
      [
        "sw-ansible",
        "Ansible",
        "エージェントレス構成管理・サーバー自動化ツール",
        "intermediate",
        "管理対象サーバーへ常駐エージェントを入れず、SSHやWinRM経由でYAML形式のPlaybookを実行してOS設定・パッケージ導入を自動化するツール。",
        "宣言的モジュールがべき等性（何度実行しても同じ最終状態になる性質）を担保し、Inventoryで定義したホスト群へ並列適用する。RoleやCollectionによる構造化で、OS初期構築・ミドルウェア設定・ネットワーク機器変更を標準化できる。",
        "新規Linuxサーバー50台に対してAnsible Playbookを実行し、SSH強化・ファイアウォール・時刻同期・監視エージェント導入を人手ミスなくべき等に完了させる。",
        "ansible|アンシブル|playbook|エージェントレス|べき等性|構成管理|ssh自動化"
      ],
      [
        "sw-vagrant",
        "Vagrant",
        "仮想マシン開発環境コード化・再現ツール",
        "intermediate",
        "Vagrantfile 1つでVirtualBox・VMware・libvirtなどの仮想マシン作成・ネットワーク設定・プロビジョニングを自動再現するツール。",
        "ベースイメージ（Box）を基にCPU/メモリ・ポートフォワーディング・共有フォルダを宣言し、vagrant upコマンド1回で複数台構成の仮想ネットワークとAnsible/Shellプロビジョニングまでを一貫構築・破棄（vagrant destroy）できる。",
        "Linuxカーネル設定やHAクラスタ・ネットワーク機器検証などコンテナでは再現しにくいOS層試験を、Vagrantfileで3台構成のローカルVMクラスタとして即時立ち上げる。",
        "vagrant|ベイグラント|vagrantfile|box|仮想マシン|ローカル環境|プロビジョニング"
      ],
      [
        "sw-nginx",
        "NGINX",
        "イベント駆動型高性能Webサーバー・リバースプロキシ",
        "intermediate",
        "非同期イベント駆動アーキテクチャにより低メモリで数万同時接続を捌く、Web配信・リバースプロキシ・ロードバランサーの定番ソフト。",
        "マスタープロセス配下の少数ワーカープロセスがepoll/kqueueでノンブロッキングI/Oを処理し、C10K問題を克服する。静的ファイル配信、TLS終端、HTTP/2・HTTP/3、キャッシュ、レート制限、バックエンドへのヘルスチェック付き負荷分散を一台で担う。",
        "アプリケーションサーバーの前段にNGINXを配置し、TLS 1.3終端・Gzip/Brotli圧縮・IP単位のレート制限・複数バックエンドへのラウンドロビン負荷分散を統括する。",
        "nginx|エンジンエックス|リバースプロキシ|ロードバランサー|webサーバー|イベント駆動|tls終端"
      ],
      [
        "sw-apache-httpd",
        "Apache HTTP Server",
        "モジュール拡張性に優れた伝統的オープンソースWebサーバー",
        "intermediate",
        "長い実績と豊富な動的モジュール群を備え、バーチャルホストやディレクトリ単位設定（.htaccess）など柔軟なWeb配信を行うHTTPサーバー。",
        "MPM（event/worker/prefork）により接続処理モデルを選択でき、mod_rewriteによるURL書き換え、mod_proxy、mod_ssl、mod_securityなどのモジュールを組み合わせて企業サイトやレガシーPHP/CGI連携を含む多様な要件へ適応する。",
        "複数ドメインを単一サーバーで運用する環境でApache HTTP ServerのVirtualHostとmod_rewrite・mod_headersを設定し、HTTPSリダイレクトとセキュリティヘッダーを付与する。",
        "apache|apache http server|httpd|アパッチ|mpm|mod_rewrite|htaccess|webサーバー"
      ],
      [
        "sw-envoy",
        "Envoy",
        "クラウドネイティブ向けL4/L7分散プロキシ・サービスメッシュ基盤",
        "advanced",
        "C++製で低遅延・高観測性を備え、IstioなどのサービスメッシュやAPIゲートウェイのデータプレーンとして標準採用されるモダンプロキシ。",
        "設定ファイル再起動なしにxDS API（CDS/EDS/LDS/RDS）経由でルーティング・クラスタ・証明書を動的にホット更新できる。gRPC/HTTP2ネイティブ対応、サーキットブレーカー、自動リトライ、mTLS、分散トレースと詳細メトリクス出力を標準内蔵する。",
        "マイクロサービス群のサイドカーやIngress GatewayとしてEnvoyを配置し、カナリア配信の重み付けルーティング・mTLS相互認証・外れ値ノード自動切り離しを無停止制御する。",
        "envoy|エンボイ|xds|サービスメッシュ|istio|l7プロキシ|mtls|サーキットブレーカー"
      ],
      [
        "sw-haproxy",
        "HAProxy",
        "超高速・高可用性TCP/HTTPロードバランサー",
        "intermediate",
        "L4（TCP）とL7（HTTP）の双方で極めて高いスループットと安定性を誇り、大規模Web基盤やDBクラスタ前段で広く使われる負荷分散ソフト。",
        "シングルスレッド/マルチスレッドのイベントループとゼロコピー転送により低遅延を維持し、ACLに基づく緻密なルーティング、アクティブヘルスチェック、コネクションドレイン、Stick Tableによるレート制御とリアルタイム統計画面を提供する。",
        "PostgreSQL読み取りレプリカ群の前段にHAProxyを配置してL4ヘルスチェックと接続振り分けを行い、障害ノードをミリ秒単位で自動切り離す。",
        "haproxy|エイチエープロキシ|ロードバランサー|l4|l7|acl|ヘルスチェック|高可用性"
      ],
      [
        "sw-traefik",
        "Traefik",
        "動的サービス検出対応クラウドネイティブ・エッジルーター",
        "intermediate",
        "Docker・Kubernetes・ConsulのラベルやCRDを自動監視し、設定ファイル手書きなしでルーティングとHTTPS証明書を自動構成するリバースプロキシ。",
        "コンテナの起動・停止イベントをリアルタイムに検知してEntryPoint・Router・Middleware・Serviceを動的更新する。Let's Encrypt（ACME）によるTLS自動取得・更新やKubernetes Gateway API/IngressRouteを標準サポートする。",
        "Docker ComposeやKubernetesクラスタの入口にTraefikを置き、新サービスにホスト名ラベルを付けるだけで自動的にルーティング追加とHTTPS証明書発行を完結させる。",
        "traefik|トレフィック|エッジルーター|ingress|リバースプロキシ|動的検出|acme"
      ],
      [
        "sw-postgresql",
        "PostgreSQL",
        "高度なSQL準拠と拡張性を備えたオープンソースRDBMS",
        "intermediate",
        "厳格なACID整合性、豊富なデータ型、優れた拡張エコシステムを持ち、基幹業務からWeb・地理空間・AI検索まで対応する高機能RDBMS。",
        "MVCC（多版同時実行制御）により読み取りと書き込みのロック競合を最小化し、WALによるクラッシュリカバリとストリーミングレプリケーションを実現する。JSONB、ウィンドウ関数、パーティショニング、PostGIS・pgvectorなどの拡張機能が強力。",
        "受発注トランザクションの整合性をPostgreSQLの外部キーとトランザクションで担保しつつ、JSONB列とGINインデックスで柔軟な属性検索も単一DB内で完結させる。",
        "postgresql|postgres|ポストグレス|rdbms|mvcc|jsonb|wal|sql"
      ],
      [
        "sw-mysql",
        "MySQL",
        "Webシステムで広く普及する高速オープンソースRDBMS",
        "intermediate",
        "シンプルな運用性と高い読み取りスループットを備え、世界中のWebサービスやCMS、クラウドマネージドDBで広く使われるRDBMS。",
        "既定のInnoDBストレージエンジンがクラスタ化インデックス（主キーB+木）、MVCC、行レベルロック、Redo/UndoログによるACIDトランザクションを担う。非同期/準同期レプリケーションやMySQL InnoDB Clusterによる高可用性構成が確立されている。",
        "高トラフィックなWebサービスの会員・投稿データベースとしてMySQLをリードレプリカ構成で運用し、参照クエリを分散して安定したレスポンスを維持する。",
        "mysql|マイエスキューエル|innodb|rdbms|レプリケーション|b+木|sql"
      ],
      [
        "sw-sqlite",
        "SQLite",
        "サーバーレス・単一ファイル組み込み型リレーショナルDB",
        "intermediate",
        "別プロセスのDBサーバーを起動せずアプリケーション内へ直接組み込み、1つのファイルでACID準拠SQLを実行できる超軽量RDBMS。",
        "Cライブラリとしてアプリと同一プロセス空間で動作するためネットワーク遅延がゼロで、WALモードを有効にすれば並行読み取り性能も高い。スマートフォンOS、Webブラウザー、IoT機器、デスクトップアプリ、CLIツールの標準ローカルDBとして世界最多の導入数を持つ。",
        "オフライン動作が必要なモバイルアプリやローカルCLIツールの状態保存先としてSQLiteを採用し、単一ファイルコピーだけで容易にバックアップ・テスト再現を行う。",
        "sqlite|エスキューライト|組み込みdb|サーバーレスdb|wal|単一ファイル|rdbms"
      ],
      [
        "sw-redis",
        "Redis",
        "インメモリ高速データ構造ストア・キャッシュ／メッセージブローカー",
        "intermediate",
        "文字列・ハッシュ・リスト・ソート済みセット・ストリームなどのデータ構造をメモリ上で超低遅延操作できる定番キーバリューストア。",
        "シングルスレッドのイベントループによりロック競合なくサブミリ秒応答を実現し、TTLによるキャッシュ自動失効、RDBスナップショットとAOFログによる永続化、Pub/Sub、Luaスクリプトによる原子処理、Sentinel/Clusterによる冗長化を備える。",
        "DB負荷軽減のセッション・クエリキャッシュに加え、Sorted Setを使ったリアルタイムランキングやレートリミッター、分散ロックの実装にRedisを利用する。",
        "redis|レディス|インメモリdb|キャッシュ|kvs|sorted set|pub/sub|ttl"
      ],
      [
        "sw-valkey",
        "Valkey",
        "Linux Foundation傘下のRedis互換オープンソースインメモリDB",
        "intermediate",
        "Redis 7.2系のオープンソース（BSD-3-Clause）版から分岐し、主要クラウド各社とコミュニティが共同推進する高性能インメモリデータストア。",
        "既存のRedisプロトコル（RESP）・クライアントライブラリ・コマンド体系との高い互換性を保ちつつ、マルチスレッドI/O強化、メモリ効率化、クラスタ安定性改善をオープンガバナンスで継続開発している。",
        "ライセンス要件上純粋なOSSを維持したいAWS/Kubernetes環境において、既存Redisクライアントコードを変更せずキャッシュ基盤をValkeyへ切り替える。",
        "valkey|バルキー|redis互換|linux foundation|インメモリdb|キャッシュ|bsdライセンス"
      ],
      [
        "sw-mongodb",
        "MongoDB",
        "JSON/BSONドキュメント指向NoSQLデータベース",
        "intermediate",
        "固定スキーマに縛られない柔軟なBSONドキュメント構造と水平スケーリングを備え、変化の速いアプリ開発に適した代表的NoSQLデータベース。",
        "コレクション内にネストしたJSONライクなBSONドキュメントを格納し、複合インデックス、集計パイプライン（Aggregation Pipeline）、Replica Setによる自動フェイルオーバー、シャーディングによる水平分散、マルチドキュメントACIDトランザクションを提供する。",
        "商品カテゴリごとに属性項目が大きく異なるECカタログやコンテンツ管理システムで、テーブル結合を増やさずMongoDBのドキュメントモデルで柔軟に格納・検索する。",
        "mongodb|モンゴdb|nosql|ドキュメントdb|bson|aggregation pipeline|シャーディング"
      ],
      [
        "sw-elasticsearch",
        "Elasticsearch",
        "分散全文検索・ログ分析・ベクトル検索エンジン",
        "intermediate",
        "Apache Luceneを核に大規模テキストの高速全文検索、ファセット集計、リアルタイムログ解析、ハイブリッド検索を担う分散検索基盤。",
        "インデックスを複数シャードとレプリカへ分散配置し、日本語形態素解析（Kuromoji）などのアナライザで転置インデックスを構築する。Query DSLによるスコアリング調整、Kibanaとの連携可視化、密ベクトルkNN検索にも対応する。",
        "ECサイトの検索窓で表記ゆれ・同義語・カテゴリ絞り込み・売上順ブーストをミリ秒応答させ、同時にアプリログを蓄積してKibanaで異常傾向を可視化する。",
        "elasticsearch|エラスティックサーチ|elk|lucene|全文検索|転置インデックス|kuromoji|kibana"
      ],
      [
        "sw-apache-kafka",
        "Apache Kafka",
        "高スループット分散イベントストリーミングプラットフォーム",
        "intermediate",
        "大量のイベントログを永続トピックとして分散保持し、複数システム間で非同期・リアルタイムにストリーミング連携する標準メッセージング基盤。",
        "トピックをパーティション分割してブローカー群へレプリケーション配置し、順序保証付き追記ログとしてディスクへ高速永続化する。コンシューマーグループがオフセットを管理するため、複数サービスが同じイベントを独立速度で再処理・並列消費できる。",
        "注文確定イベントをKafkaトピックへ発行し、在庫引当・決済・メール通知・DWHリアルタイム分析の各マイクロサービスが互いに疎結合のまま並列処理する。",
        "apache kafka|kafka|カフカ|イベントストリーミング|トピック|パーティション|メッセージブローカー"
      ],
      [
        "sw-rabbitmq",
        "RabbitMQ",
        "AMQP対応の柔軟なルーティング型メッセージブローカー",
        "intermediate",
        "ExchangeとQueueの柔軟なルーティング規則、確認応答（ACK）、再送・デッドレター制御に優れた実績豊富なメッセージキュー基盤。",
        "プロデューサーが送ったメッセージをExchange（Direct/Topic/Fanout/Headers）がバインディング条件に従って該当Queueへ振り分け、コンシューマーからのACK完了まで保持する。Quorum QueueによるRaftベースの耐障害性やMQTT/STOMPにも対応する。",
        "画像変換やPDF生成などの重い非同期ジョブをRabbitMQのキューへ投入し、失敗時はDead Letter Exchangeへ退避してリトライ・障害調査を確実に行う。",
        "rabbitmq|ラビットmq|amqp|メッセージキュー|exchange|dlx|非同期処理"
      ],
      [
        "sw-nats",
        "NATS",
        "超軽量・低遅延クラウドネイティブメッセージングシステム",
        "intermediate",
        "Go言語製の単一バイナリで動作し、マイクロサービス・エッジ・IoT間の超高速Pub/Subやリクエスト応答を実現する分散通信基盤。",
        "サブジェクト階層のワイルドカード購読によるコアPub/Subに加え、組み込み永続化エンジンJetStreamによりストリーム保存・At-Least-Once配信・キーバリュー/オブジェクトストア機能を提供する。リーフノード構成でクラウドとエッジを透過接続できる。",
        "低遅延が求められるエッジデバイス群からのテレメトリ収集とマイクロサービス間RPC通信を、運用負荷の低いNATSとJetStreamクラスタで統合する。",
        "nats|ナッツ|jetstream|pub/sub|メッセージング|クラウドネイティブ|cncf"
      ],
      [
        "sw-prometheus",
        "Prometheus",
        "Pull型時系列メトリクス収集・PromQL監視アラート基盤",
        "intermediate",
        "CNCF卒業プロジェクトの標準監視システムで、HTTPエンドポイントから時系列メトリクスを定期収集しPromQLで集計・アラート発火を行う。",
        "ターゲットの/metricsエンドポイントをPull型スクレイプして多次元ラベル付き時系列DB（TSDB）へ格納する。PromQLでエラー率やヒストグラム99パーセンタイル遅延を計算し、しきい値超過時はAlertmanager経由でSlackやPagerDutyへ通知・重複集約する。",
        "Kubernetes上の各マイクロサービスからHTTPリクエスト数と遅延ヒストグラムをPrometheusで収集し、5分間エラー率が1%を超えた際にAlertmanagerでオンコール通知する。",
        "prometheus|プロメテウス|promql|時系列db|alertmanager|メトリクス監視|cncf"
      ],
      [
        "sw-grafana",
        "Grafana",
        "マルチデータソース統合オブザーバビリティ可視化ダッシュボード",
        "intermediate",
        "Prometheus・Loki・Tempo・CloudWatch・PostgreSQLなど多様なデータソースを横断し、メトリクス・ログ・トレースを統一可視化する基盤。",
        "プラグイン構造で各種監視基盤やDBへ接続し、変数による動的フィルタリング、アノテーション（デプロイ時刻重ね合わせ）、統合アラート、Dashboard as Code（JSON/Provisioning）によりSLO監視と障害切り分けを迅速化する。",
        "Prometheusの遅延グラフ、Lokiのエラーログ、Jaegerの分散トレースを1つのGrafanaダッシュボードへ並べ、障害発生時の原因特定時間を大幅に短縮する。",
        "grafana|グラファナ|ダッシュボード|可視化|loki|tempo|オブザーバビリティ|slo"
      ],
      [
        "sw-otel-collector",
        "OpenTelemetry Collector",
        "ベンダー中立テレメトリ収集・変換・配信パイプライン",
        "advanced",
        "トレース・メトリクス・ログを単一プロトコル（OTLP）で受け取り、加工・サンプリング・機密除去して任意監視基盤へ転送する標準エージェント。",
        "Receivers（受信）・Processors（バッチ化・PIIマスキング・Tail Sampling）・Exporters（Prometheus/Jaeger/Datadog等への出力）をYAMLパイプラインとして宣言構成する。アプリ側の計測コードを特定ベンダーにロックインさせない要となる。",
        "全マイクロサービスのテレメトリをOpenTelemetry Collectorへ集約し、正常トレースはサンプリング圧縮しつつエラーを含むトレースだけ100%保存してコストと可視性を両立する。",
        "opentelemetry|otel|otel collector|オープンテレメトリ|otlp|分散トレース|オブザーバビリティ|tail sampling"
      ],
      [
        "sw-jaeger",
        "Jaeger",
        "マイクロサービス向けオープンソース分散トレーシング基盤",
        "intermediate",
        "複数サービスをまたぐ1つのユーザーリクエストの伝播経路と各処理所要時間をウォーターフォール図で可視化する分散トレースツール。",
        "OpenTelemetry等からOTLPで送信されるSpan（開始時刻・所要時間・タグ・親子関係）をTrace ID単位で組み立ててストレージへ保存し、ボトルネックとなった下流API呼び出しやN+1クエリ、サービス依存関係グラフを直感的に特定できる。",
        "チェックアウトAPIが突発的に3秒遅延した際、Jaegerで該当Trace IDを開き、決済サービスではなく在庫DBクエリのロック待ちが2.6秒を占めていたことを即座に突き止める。",
        "jaeger|イェーガー|分散トレース|span|trace id|ウォーターフォール|cncf|パフォーマンス分析"
      ],
      [
        "sw-fluentd-fluentbit",
        "Fluentd / Fluent Bit",
        "統合ログ収集・フィルタリング・転送パイプライン",
        "intermediate",
        "サーバーやコンテナの多様なログを構造化JSONイベントとして統一収集し、加工・バッファリングして複数保存先へ転送するCNCFログ基盤。",
        "Ruby+C製で豊富なプラグインを持つアグリゲーター向けFluentdと、C言語製で超軽量・低メモリなエッジ/DaemonSet向けFluent Bitを組み合わせ、信頼性の高い再送バッファ・正規表現パース・個人情報マスク・マルチ出力（S3/OpenSearch等）を実現する。",
        "Kubernetesの各ノードでFluent BitをDaemonSet稼働させてコンテナ標準出力を収集し、監査ログはS3へ長期保管しつつ検索用ログをOpenSearchへリアルタイム転送する。",
        "fluentd|fluent bit|フルーエントd|フルーエントビット|ログ収集|cncf|daemonset|構造化ログ"
      ],
      [
        "sw-datadog",
        "Datadog",
        "クラウド統合モニタリング・APM・セキュリティSaaS",
        "intermediate",
        "インフラ監視、APM（アプリ性能管理）、ログ管理、リアルユーザー監視（RUM）、外形監視、クラウドセキュリティを単一SaaSで提供する統合基盤。",
        "各ホストやクラウドアカウントに導入したDatadog Agentと連携インテグレーションがタグベースでメトリクス・トレース・ログを相関付け、機械学習による異常検知やSLOバーンレート監視、コード行レベルの継続プロファイリングを一画面で結ぶ。",
        "本番障害時にDatadogのAPMエラーグラフから該当トレース・関連コンテナのCPU急増・直前エラーログへワンクリック遷移し、複数チームで同じ画面を見ながら原因究明する。",
        "datadog|データドッグ|apm|rum|統合監視|オブザーバビリティ|インフラ監視|saas"
      ],
      [
        "sw-sentry",
        "Sentry",
        "アプリケーションエラー追跡・リリース健全性監視プラットフォーム",
        "intermediate",
        "フロントエンド・バックエンド・モバイルの未処理例外やクラッシュをリアルタイム検知し、スタックトレースと発生文脈を集約するエラー監視ツール。",
        "SDKが例外発生時のスタックトレース、ソースマップ復元後の元コード行、ユーザー操作履歴（Breadcrumbs）、リクエスト引数、リリースバージョン、Gitコミット推定（Suspect Commits）を自動グループ化してIssueとして通知する。",
        "本番リリース直後に特定ブラウザーでのみ発生したJavaScript例外をSentryが即時検知し、ソースマップ復元コードと直前操作ログから数分で修正パッチを特定する。",
        "sentry|セントリー|エラー監視|エラートラッキング|スタックトレース|ソースマップ|breadcrumbs"
      ],
      [
        "sw-hashicorp-vault",
        "HashiCorp Vault",
        "シークレット管理・動的認証情報発行・暗号化サービス基盤",
        "intermediate",
        "APIキー・DBパスワード・TLS証明書などの機密情報を暗号化集中管理し、最小権限の短期動的認証情報をオンデマンド発行するセキュリティ基盤。",
        "起動時はシール状態で保護され、OIDC・Kubernetes ServiceAccount・AWS IAM等で認証したアプリに対しポリシー準拠の短期トークンと動的DBユーザー（自動失効・ローテーション付き）を発行する。Transitエンジンによる暗号化代行や監査ログも備える。",
        "設定ファイルへのDBパスワード直書きを廃止し、Kubernetes Pod起動時にHashiCorp Vaultから有効期限1時間の動的PostgreSQL認証情報を自動注入させる。",
        "hashicorp vault|vault|ヴォルト|シークレット管理|動的シークレット|kms|pki|認証情報管理"
      ],
      [
        "sw-keycloak",
        "Keycloak",
        "オープンソース統合ID・アクセス管理（IAM / SSO）サーバー",
        "intermediate",
        "OpenID Connect・OAuth 2.0・SAML 2.0に対応し、複数アプリ間のシングルサインオン（SSO）、MFA、IDフェデレーションを提供する認証基盤。",
        "Realm単位でユーザー・クライアント・ロールを論理分離し、既存LDAP/Active Directoryや外部ソーシャル/企業IdPとのブローカー連携、多要素認証、認証フローカスタマイズをアプリ個別の認証実装なしに一元運用できる。",
        "社内の複数Web業務アプリとGrafana・Argo CDの認証をKeycloakへ統合し、Active Directory連携とTOTP多要素認証によるシングルサインオンを実現する。",
        "keycloak|キークローク|sso|iam|oidc|oauth2|saml|シングルサインオン|idp"
      ],
      [
        "sw-certbot",
        "Certbot (Let's Encrypt)",
        "ACMEプロトコル対応TLS/SSLサーバー証明書自動発行・更新CLI",
        "intermediate",
        "無料認証局Let's Encrypt等のACMEサーバーと通信し、ドメイン所有権確認からHTTPS証明書の発行・自動更新までを無人化する公式クライアント。",
        "HTTP-01（指定URL応答）またはDNS-01（TXTレコード検証・ワイルドカード対応）チャレンジでドメイン制御権を自動証明し、90日有効の証明書を取得する。systemdタイマーやcronのcertbot renewにより期限切れ前に安全に自動更新・Webサーバー再読込を行う。",
        "公開WebサーバーでCertbotのNGINXプラグインを実行してHTTPS設定と証明書自動更新タイマーを数分で導入し、証明書期限切れ障害を根絶する。",
        "certbot|let's encrypt|letsencrypt|acme|tls証明書|ssl証明書|自動更新|https"
      ],
      [
        "sw-wireshark",
        "Wireshark",
        "GUIパケットキャプチャ・詳細プロトコルアナライザー",
        "intermediate",
        "ネットワーク上を流れるパケットをフレーム単位で記録・デコードし、TCPハンドシェイクやTLSネゴシエーション、遅延原因を視覚解析する定番ツール。",
        "libpcap/Npcapで取得したpcapファイルをEthernet・IP・TCP・HTTP・DNS・TLSなど数千種のプロトコル構造へ階層展開する。強力なDisplay Filter、Follow TCP Stream、TCP再送/ゼロウィンドウ自動警告により通信障害の決定的証拠を掴める。",
        "アプリ間の間欠的タイムアウト調査で取得したpcapファイルをWiresharkで開き、TCP再送とMTU超過によるパケット断片化が原因であることを特定する。",
        "wireshark|ワイヤーシャーク|パケットキャプチャ|pcap|プロトコル解析|tcp|ネットワーク調査"
      ],
      [
        "sw-tcpdump",
        "tcpdump",
        "CLIネットワークパケットキャプチャ・フィルタリングツール",
        "intermediate",
        "GUIのないLinuxサーバーやコンテナ環境で、コマンドラインからリアルタイムにパケットを監視・pcap保存できる標準ネットワーク診断ツール。",
        "BPF（Berkeley Packet Filter）構文でホスト・ポート・プロトコル・TCPフラグをカーネル層で高速絞り込みしながらパケットを捕捉する。軽量動作のため本番サーバー上で短時間キャプチャしてpcapファイルへ書き出し、手元のWiresharkで詳細解析する運用が定番。",
        "本番Linuxサーバーで外部決済APIへのTLS接続失敗を調べる際、tcpdumpで対象IP・ポート443のパケットをpcap保存し、RST応答やSYN無応答を即座に切り分ける。",
        "tcpdump|ティーシーピーダンプ|パケットキャプチャ|bpf|pcap|cli|ネットワークトラブルシュート"
      ],
      [
        "sw-curl",
        "curl",
        "多プロトコル対応コマンドラインHTTP/データ転送ツール",
        "intermediate",
        "HTTP/HTTPSをはじめFTP・SMTP・WebSocket等の通信をCLIから直接実行し、API検証・疎通確認・スクリプト自動化に欠かせない標準ツール。",
        "libcurlを基盤にHTTPメソッド・カスタムヘッダー・認証・Cookie・プロキシ・クライアント証明書・HTTP/2/3指定を細かく制御でき、-v（詳細ログ）や-w（DNS/TLS/TTFB計測）によりネットワーク遅延と応答ヘッダーを精密確認できる。",
        "REST APIの認証エラーやキャッシュヘッダー挙動を確認する際、curlに-iや-vとBearerトークンを付けて再現コマンドを作成し、障害チケットへそのまま貼り付けて共有する。",
        "curl|カール|httpクライアント|apiテスト|rest api|cli|疎通確認"
      ],
      [
        "sw-jq",
        "jq",
        "コマンドラインJSON抽出・フィルタリング・変換プロセッサ",
        "intermediate",
        "REST API応答や構造化ログなどのJSONデータを、パイプ処理と簡潔な式で高速に検索・集計・整形・CSV変換できるCLIツール。",
        "JSONストリームに対してパス参照（.items[]）、条件絞り込み（select）、射影変換（map）、グルーピング（group_by）をパイプで連結して処理する。curlやAWS CLI・kubectlのJSON出力と組み合わせた運用自動化スクリプトの必須部品である。",
        "kubectlやGitHub APIのJSON応答をjqへパイプし、異常状態のPod名と再起動回数だけを抽出・整形して運用レポートやシェルループの入力に使う。",
        "jq|ジェイキュー|json処理|cli|フィルタ|パイプ|構造化ログ|api自動化"
      ],
      [
        "sw-postman",
        "Postman",
        "API設計・対話テスト・モック・自動検証プラットフォーム",
        "intermediate",
        "REST・GraphQL・gRPC・WebSocket APIのリクエスト作成、環境変数切替、自動アサーション、コレクション共有をGUIで統合管理するツール。",
        "リクエスト群をCollectionとして整理し、開発/ステージングごとの環境変数とPre-request/Testsスクリプト（JavaScript）で認証トークン取得からレスポンス検証までを連鎖実行できる。CLI（Newman/Postman CLI）でCIパイプラインへも組み込める。",
        "バックエンドAPI仕様をPostman Collectionとモックサーバーでフロントエンドチームへ共有し、テストスクリプト付きのAPI回帰テストをCIで自動実行する。",
        "postman|ポストマン|apiテスト|collection|newman|モックサーバー|rest|graphql"
      ],
      [
        "sw-openapi-generator",
        "OpenAPI Generator",
        "OpenAPI仕様書からのクライアントSDK・サーバースタブ自動生成ツール",
        "intermediate",
        "OpenAPI（Swagger）YAML/JSON定義から、50言語以上の型付きAPIクライアント・サーバースタブ・ドキュメントを自動生成するコード生成ツール。",
        "スキーマ駆動開発（Schema-First）の中核として、エンドポイントURL・リクエスト/レスポンス型・バリデーション・認証処理をテンプレートエンジン（Mustache等）で機械生成し、フロントエンドとバックエンド間の仕様乖離や手書きボイラープレートを排除する。",
        "API仕様書のopenapi.yamlを更新したらCIでOpenAPI Generatorを実行し、TypeScriptフロントエンド用型付きクライアントSDKとSpring Bootインターフェースを自動同期する。",
        "openapi generator|openapi|swagger|コード生成|スキーマ駆動開発|sdk生成|api仕様"
      ],
      [
        "sw-playwright",
        "Playwright",
        "Microsoft製マルチブラウザー高速E2Eテスト自動化フレームワーク",
        "intermediate",
        "Chromium・Firefox・WebKitの3エンジンを単一APIで制御し、自動待機と強力なトレース解析により不安定になりにくいE2Eテストを実現するツール。",
        "ブラウザーコンテキスト分離による並列実行、要素の可視・操作可能状態の自動待機（Auto-waiting）、アクセシビリティロール基準のロケーター、ネットワークモック、失敗時のDOMスナップショット・動画・通信履歴を再現するTrace Viewerを備える。",
        "ログインから商品購入・決済完了までの重要ユーザー導線をPlaywrightで自動テスト化し、GitHub ActionsでPRごとに3ブラウザー並列検証・失敗時Trace保存を行う。",
        "playwright|プレイライト|e2eテスト|自動テスト|ブラウザー自動化|trace viewer|webテスト"
      ],
      [
        "sw-cypress",
        "Cypress",
        "フロントエンド開発者向け対話型E2E・コンポーネントテストツール",
        "intermediate",
        "ブラウザー内でアプリと同一イベントループ上で動作し、タイムトラベルデバッグと直感的なコマンド連鎖でWeb UIテストを行うフレームワーク。",
        "各テストステップのDOMスナップショットを自動記録してTest Runner上で前後比較でき、cy.interceptによるAPIスタブ化、自動リトライアサーション、React/Vueコンポーネント単体テストをシームレスに実行できる。",
        "フロントエンド画面のバリデーションエラー表示やAPIエラー時のフォールバック挙動をCypressのcy.interceptで再現し、開発中にブラウザー上でステップ確認しながら回帰テストを整える。",
        "cypress|サイプレス|e2eテスト|コンポーネントテスト|cy.intercept|タイムトラベル|フロントエンドテスト"
      ],
      [
        "sw-jest-vitest",
        "Jest / Vitest",
        "JavaScript / TypeScript標準単体テスト・モックフレームワーク",
        "intermediate",
        "アサーション・モック・スナップショット・カバレッジ計測を一体備えた定番テストランナーJestと、Viteネイティブで超高速動作する次世代Vitest。",
        "Jestはゼロ設定志向と豊富なエコシステムで広く使われ、VitestはViteの設定・ESM/TypeScript変換・HMRキャッシュを共有してJest互換APIのままウォッチ実行と起動速度を劇的に高速化する。並列ワーカー実行と詳細なカバレッジレポートを提供する。",
        "新規TypeScript/ReactプロジェクトでVitestを採用し、保存と同時に変更関連ユニットテストだけをミリ秒単位で自動再実行してTDDサイクルを高速回転させる。",
        "jest|vitest|ジェスト|ヴィテスト|単体テスト|ユニットテスト|モック|typescriptテスト"
      ],
      [
        "sw-pytest",
        "pytest",
        "Pythonエコシステム標準のシンプルかつ高機能なテストフレームワーク",
        "intermediate",
        "標準assert文だけで詳細な失敗差分を表示でき、フィクスチャとパラメータ化で保守性の高いPythonテストを書ける事実上の標準テストツール。",
        "ボイラープレートの多いテストクラスを不要とし、依存注入型の@pytest.fixtureによる前後処理共有、@pytest.mark.parametrizeによる境界値網羅、豊富なプラグイン（pytest-cov・pytest-asyncio・pytest-mock）で単体から結合テストまで柔軟に拡張できる。",
        "データ変換パイプラインとFastAPIエンドポイントのテストをpytestで構築し、DBフィクスチャと境界値パラメータ化テストをCIで毎回実行してカバレッジを監視する。",
        "pytest|パイテスト|pythonテスト|fixture|parametrize|単体テスト|assert"
      ],
      [
        "sw-junit5",
        "JUnit 5",
        "Java標準のモジュラー単体テストフレームワーク（Jupiter）",
        "intermediate",
        "Java 8以降のラムダ式・拡張モデルに対応し、単体テスト・パラメータ化テスト・Spring Boot統合テストの基盤となるJava標準テストフレームワーク。",
        "JUnit Platform（実行基盤）・JUnit Jupiter（新プログラミング/拡張モデル）・JUnit Vintage（旧JUnit 3/4互換）の3層で構成される。@Nestedによる階層整理、@ParameterizedTest、@ExtendWith（Mockito等）、assertAllによる複数検証一括報告を提供する。",
        "Spring Boot業務ロジックのテストをJUnit 5とMockitoで記述し、@ParameterizedTestのCsvSourceで税率・割引の境界値パターンを漏れなく自動検証する。",
        "junit|junit 5|junit5|jupiter|ジェイユニット|javaテスト|単体テスト|mockito"
      ],
      [
        "sw-sonarqube",
        "SonarQube",
        "継続的コード品質・静的セキュリティ解析（SAST）プラットフォーム",
        "intermediate",
        "バグ・脆弱性・コードスメル・重複・テストカバレッジを多言語で静的解析し、品質ゲート（Quality Gate）で基準未達マージを防ぐ検査基盤。",
        "CIパイプラインからScannerを実行すると抽象構文木とデータフロー解析によりSQLインジェクションやヌル参照・認知的複雑度過多を検出し、特に新規コード（Clean as You Code）に対するカバレッジや重大指摘ゼロをPR単位で自動合否判定する。",
        "GitHub ActionsにSonarQube解析を組み込み、新規追加コードのテストカバレッジ80%未満または重大なセキュリティホットスポットがあるPRのマージを品質ゲートで自動ブロックする。",
        "sonarqube|ソナーキューブ|静的解析|sast|品質ゲート|quality gate|コードスメル|技術的負債"
      ]
    ]
  });

  window.IT_CODE_EXAMPLES = window.IT_CODE_EXAMPLES || {};

  window.IT_CODE_EXAMPLES["sw-git"] = [
    "Bash (Git)",
    "# 最新mainから作業ブランチを作成し、整理後に安全に強制プッシュ\ngit fetch origin\ngit switch -c feat/rate-limit origin/main\ngit add -p\ngit commit -m \"feat: add per-IP rate limiting\"\n\n# mainの最新変更を取り込んで履歴を直線化\ngit fetch origin && git rebase origin/main\n\n# 他人の更新を上書きしない安全な強制プッシュ\ngit push --force-with-lease origin feat/rate-limit",
    "fetch/switch/add -p/rebase/--force-with-leaseを組み合わせ、レビューしやすい綺麗なコミット履歴を安全に保つ実践Gitワークフローです。",
    "Practical Git workflow using switch, interactive staging, rebase onto origin/main, and safe --force-with-lease push."
  ];

  window.IT_CODE_EXAMPLES["sw-github-actions"] = [
    "YAML (GitHub Actions)",
    "name: CI\non:\n  pull_request:\n  push:\n    branches: [main]\nconcurrency:\n  group: ci-${{ github.ref }}\n  cancel-in-progress: true\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n          cache: npm\n      - run: npm ci\n      - run: npm run lint && npm test",
    "PRとmainプッシュ時に重複実行を自動キャンセルしつつ、npmキャッシュ付きで依存導入・Lint・テストを自動実行するGitHub Actions定義です。",
    "GitHub Actions CI workflow with concurrency cancellation, cached Node.js setup, deterministic npm ci, linting, and tests."
  ];

  window.IT_CODE_EXAMPLES["sw-docker-engine"] = [
    "Dockerfile",
    "# Build stage\nFROM node:22-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build && npm prune --omit=dev\n\n# Runtime stage (最小・非root実行)\nFROM node:22-alpine AS runner\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=builder --chown=node:node /app/node_modules ./node_modules\nCOPY --from=builder --chown=node:node /app/dist ./dist\nUSER node\nEXPOSE 3000\nHEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:3000/health || exit 1\nCMD [\"node\", \"dist/server.js\"]",
    "マルチステージビルドで開発依存を除去し、非rootユーザー（node）とHEALTHCHECKを組み込んだ本番向けDockerfile例です。",
    "Multi-stage production Dockerfile pruning dev dependencies, running as non-root user node, and defining a container HEALTHCHECK."
  ];

  window.IT_CODE_EXAMPLES["sw-kubernetes"] = [
    "YAML (Kubernetes)",
    "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: orders-api\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: orders-api\n  template:\n    metadata:\n      labels:\n        app: orders-api\n    spec:\n      securityContext:\n        runAsNonRoot: true\n      containers:\n        - name: api\n          image: ghcr.io/example/orders-api:1.4.2\n          ports:\n            - containerPort: 8080\n          resources:\n            requests: { cpu: \"100m\", memory: \"128Mi\" }\n            limits: { cpu: \"500m\", memory: \"512Mi\" }\n          readinessProbe:\n            httpGet: { path: /readyz, port: 8080 }\n            initialDelaySeconds: 5\n            periodSeconds: 10",
    "非root実行・リソース要求/上限・Readiness Probeを備えた本番基準のKubernetes Deploymentマニフェスト例です。",
    "Production-ready Kubernetes Deployment manifest with non-root securityContext, CPU/memory requests & limits, and a readinessProbe."
  ];

  window.IT_CODE_EXAMPLES["sw-terraform"] = [
    "HCL (Terraform)",
    "terraform {\n  required_version = \">= 1.8.0\"\n  required_providers {\n    aws = { source = \"hashicorp/aws\", version = \"~> 5.0\" }\n  }\n}\n\nresource \"aws_s3_bucket\" \"audit_logs\" {\n  bucket = \"example-prod-audit-logs\"\n}\n\nresource \"aws_s3_bucket_versioning\" \"audit_logs\" {\n  bucket = aws_s3_bucket.audit_logs.id\n  versioning_configuration { status = \"Enabled\" }\n}\n\nresource \"aws_s3_bucket_public_access_block\" \"audit_logs\" {\n  bucket                  = aws_s3_bucket.audit_logs.id\n  block_public_acls       = true\n  block_public_policy     = true\n  ignore_public_acls      = true\n  restrict_public_buckets = true\n}",
    "プロバイダーバージョン制約を固定し、監査ログ用S3バケットにバージョニング有効化とパブリックアクセス完全遮断を宣言するTerraform HCL例です。",
    "Terraform HCL declaring a versioned AWS S3 audit log bucket with pinned provider constraints and full public access block."
  ];

  window.IT_CODE_EXAMPLES["sw-nginx"] = [
    "NGINX Config",
    "limit_req_zone $binary_remote_addr zone=api_limit:10m rate=20r/s;\n\nupstream app_backend {\n    server 10.0.1.11:8080 max_fails=3 fail_timeout=15s;\n    server 10.0.1.12:8080 max_fails=3 fail_timeout=15s;\n    keepalive 32;\n}\n\nserver {\n    listen 443 ssl;\n    http2 on;\n    server_name api.example.com;\n    ssl_protocols TLSv1.3;\n\n    location / {\n        limit_req zone=api_limit burst=40 nodelay;\n        proxy_pass http://app_backend;\n        proxy_http_version 1.1;\n        proxy_set_header Connection \"\";\n        proxy_set_header Host $host;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}",
    "TLS 1.3・HTTP/2・IPレート制限・keepalive付きバックエンド負荷分散を組み合わせたNGINXリバースプロキシの実践設定です。",
    "Production NGINX reverse proxy configuration combining TLS 1.3, HTTP/2, per-IP rate limiting, and keepalive upstream load balancing."
  ];

  window.IT_CODE_EXAMPLES["sw-postgresql"] = [
    "SQL (PostgreSQL)",
    "EXPLAIN (ANALYZE, BUFFERS)\nWITH monthly_sales AS (\n  SELECT\n    department_id,\n    date_trunc('month', ordered_at) AS sales_month,\n    SUM(amount) AS total_amount\n  FROM orders\n  WHERE ordered_at >= TIMESTAMPTZ '2025-01-01 00:00:00+09'\n  GROUP BY 1, 2\n)\nSELECT\n  sales_month,\n  department_id,\n  total_amount,\n  RANK() OVER (PARTITION BY sales_month ORDER BY total_amount DESC) AS monthly_rank\nFROM monthly_sales\nORDER BY sales_month DESC, monthly_rank;",
    "CTEとウィンドウ関数（RANK OVER）で月別・部門別売上順位を求めつつ、EXPLAIN (ANALYZE, BUFFERS)で実測コストとバッファI/Oを確認する例です。",
    "PostgreSQL query using a CTE and RANK() window function wrapped in EXPLAIN (ANALYZE, BUFFERS) to inspect real execution plan and I/O."
  ];

  window.IT_CODE_EXAMPLES["sw-prometheus"] = [
    "PromQL",
    "# 直近5分間のHTTP 5xxエラー率（%）\n100 * (\n  sum(rate(http_requests_total{service=\"checkout\", status=~\"5..\"}[5m]))\n  /\n  sum(rate(http_requests_total{service=\"checkout\"}[5m]))\n)\n\n# 直近5分間のp99レスポンスタイム（秒）\nhistogram_quantile(\n  0.99,\n  sum by (le) (rate(http_request_duration_seconds_bucket{service=\"checkout\"}[5m]))\n)",
    "カウンター指標から5分間エラー率を算出し、ヒストグラム指標からサービス全体の99パーセンタイル遅延を求める代表的なPromQL式です。",
    "Standard PromQL queries computing 5-minute HTTP 5xx error percentage and p99 latency via histogram_quantile."
  ];

  window.IT_CODE_EXAMPLES["sw-otel-collector"] = [
    "YAML (OpenTelemetry Collector)",
    "receivers:\n  otlp:\n    protocols:\n      grpc:\n        endpoint: 0.0.0.0:4317\n      http:\n        endpoint: 0.0.0.0:4318\nprocessors:\n  memory_limiter:\n    limit_mib: 512\n    check_interval: 5s\n  batch:\n    timeout: 5s\nexporters:\n  otlp/jaeger:\n    endpoint: jaeger:4317\n    tls:\n      insecure: true\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [memory_limiter, batch]\n      exporters: [otlp/jaeger]",
    "OTLP（gRPC/HTTP）でトレースを受信し、メモリ上限保護とバッチ圧縮を挟んでJaegerへ転送するOpenTelemetry Collectorパイプライン定義です。",
    "OpenTelemetry Collector config receiving OTLP traces, applying memory_limiter and batch processors, and exporting to Jaeger."
  ];

  window.IT_CODE_EXAMPLES["sw-jq"] = [
    "Bash / jq",
    "# Kubernetes Pod一覧JSONから異常状態（Running以外）または再起動発生Podを抽出してTSV出力\nkubectl get pods -A -o json | jq -r '\n  .items[]\n  | select(.status.phase != \"Running\" or ((.status.containerStatuses // []) | any(.restartCount > 0)))\n  | [\n      .metadata.namespace,\n      .metadata.name,\n      .status.phase,\n      ((.status.containerStatuses // []) | map(.restartCount) | add // 0)\n    ]\n  | @tsv\n'",
    "kubectlのJSON出力をjqでフィルタ・集計し、異常フェーズまたは再起動ありのPodを名前空間・名前・状態・再起動回数のタブ区切り一覧へ整形する例です。",
    "Filtering kubectl JSON output with jq to list unhealthy or restarted Pods as tab-separated values."
  ];

  window.IT_CODE_EXAMPLES["sw-playwright"] = [
    "TypeScript (Playwright)",
    "import { expect, test } from '@playwright/test';\n\ntest('ログイン後にダッシュボードが表示される', async ({ page }) => {\n  await page.goto('https://app.example.com/login');\n  await page.getByLabel('メールアドレス').fill('user@example.com');\n  await page.getByLabel('パスワード').fill('CorrectHorseBatteryStaple!');\n  await page.getByRole('button', { name: 'ログイン' }).click();\n\n  await expect(page).toHaveURL(/\\/dashboard$/);\n  await expect(page.getByRole('heading', { name: 'ダッシュボード' })).toBeVisible();\n});",
    "アクセシビリティ属性（getByLabel/getByRole）と自動待機アサーション（expect）を用いた、DOM構造変更に強いPlaywright E2Eテスト例です。",
    "Resilient Playwright E2E test using accessible getByLabel/getByRole locators and auto-retrying web-first assertions."
  ];

  window.IT_CODE_EXAMPLES["sw-pytest"] = [
    "Python (pytest)",
    "import pytest\nfrom billing import calc_tax_included\n\n@pytest.mark.parametrize(\"price,rate,expected\", [\n    (1000, 0.10, 1100),\n    (100, 0.08, 108),\n    (0, 0.10, 0),\n])\ndef test_calc_tax_included_valid(price, rate, expected):\n    assert calc_tax_included(price, rate) == expected\n\ndef test_calc_tax_included_negative_raises():\n    with pytest.raises(ValueError, match=\"price must be non-negative\"):\n        calc_tax_included(-1, 0.10)",
    "@pytest.mark.parametrizeで正常系・境界値を一括検証し、pytest.raisesで異常系の例外型とメッセージまで確認するpytest実装例です。",
    "Using pytest parametrize for boundary cases and pytest.raises with regex matching to assert expected exception behavior."
  ];
})();
