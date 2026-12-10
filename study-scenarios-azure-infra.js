(function () {
  "use strict";

  window.IT_STUDY_SCENARIOS = window.IT_STUDY_SCENARIOS || [];

  var AZURE_INFRA_SCENARIOS = [
    // =========================================================================
    // 1. Azure Fundamentals（az900 追加：4問 → 既存11問と計15問）
    // =========================================================================
    {
      id: "sc-az-az900-compute-choice",
      termId: "azure-functions",
      examCodes: ["az900"],
      domain: "Azure コンピュートサービス選定",
      prompt: "ある小売企業は 3 つの業務ワークロードを Azure 上に構築する。①基幹の老朽化した Windows 会計ソフトを OS 設定そのままに最小変更で移行する、②夜間 1 時間だけ CSV 売上ファイルの到着を契機に集計し、待機中は課金をほぼゼロに抑えたい、③複数のコンテナ化マイクロサービスを Kubernetes のクラスタ運用負荷なしに自動スケールさせたい。それぞれに最適な Azure コンピュートサービスの組み合わせはどれか。",
      choices: [
        "①Azure Virtual Machines ／ ②Azure Functions（従量課金プラン） ／ ③Azure Container Apps",
        "①Azure Functions ／ ②Azure Virtual Machines ／ ③Azure App Service",
        "①Azure Container Instances ／ ②Azure Virtual Machine Scale Sets ／ ③Azure Batch",
        "①Azure App Service ／ ②Azure Kubernetes Service ／ ③Azure Virtual Desktop"
      ],
      correct: 0,
      explanation: "OS レベル制御が必要な既存ソフトのそのまま移行には IaaS の Azure Virtual Machines が最適。ファイル到着などのイベント駆動で短時間実行し待機コストを抑える用途には Azure Functions（従量課金）が向く。クラスタ管理なしで複数マイクロサービスのコンテナを自動スケールさせるにはサーバーレスコンテナ基盤の Azure Container Apps が適する。"
    },
    {
      id: "sc-az-az900-storage-tiers",
      termId: "azure-blob-storage-tiers",
      examCodes: ["az900", "az104"],
      domain: "Azure Storage アクセス層とライフサイクル",
      prompt: "製造業の品質監査チームは、毎日生成される検査画像を Azure Blob Storage に 7 年間保管する。作成から 30 日間は頻繁に参照されるが、31〜90 日目は月数回の参照になり、91 日目以降は法的監査要請がない限りほぼアクセスされない（復元には数時間かかっても許容される）。保管コストを最小化するための適切なアクセス層遷移と仕様の理解はどれか。",
      choices: [
        "最初からすべて Archive 層へ直接書き込み、必要に応じてミリ秒単位で即時ダウンロードする",
        "ライフサイクル管理ポリシーで 30 日後に Cool（または Cold）、90 日後に Archive 層へ自動移行する。Archive 層はオフライン保管のため読み出し前にオンライン層へのリハイドレートが必要で、最小保持期間（180 日）未満での削除には早期削除料金がかかる",
        "7 年間ずっと Hot 層に置いたまま、手動で毎月別サブスクリプションへコピーする",
        "Azure Files の Premium 共有へ全画像を保存すれば、Archive 層と同等の単価で即時アクセスできる"
      ],
      correct: 1,
      explanation: "Azure Blob Storage のライフサイクル管理ルールにより Hot → Cool（最小保持 30 日）→ Cold（90 日）→ Archive（180 日）へ自動遷移させるとコストを大きく削減できる。Archive 層はオフライン層であり、データ取得前に Hot/Cool 等へのリハイドレート（数時間）が必須となる点が試験頻出。"
    },
    {
      id: "sc-az-az900-bicep-cloudshell-arc",
      termId: "azure-bicep",
      examCodes: ["az900"],
      domain: "Azure デプロイ・管理ツール",
      prompt: "インフラ運用チームが Azure 環境の標準化を進めるにあたり、次の 3 つの要望を満たすツールを組み合わせたい。①開発・検証・本番の 3 環境へ同一構成の Azure リソースを宣言的コードから繰り返し正確に作成する、②ローカル PC に CLI を入れずブラウザ上から認証済みの Bash / PowerShell で即座に Azure コマンドを実行する、③オンプレミスデータセンターに残る Linux サーバー群にも Azure Policy や監視を一元適用する。正しい組み合わせはどれか。",
      choices: [
        "①Azure Advisor ／ ②Azure Cloud Shell ／ ③Azure ExpressRoute",
        "①Azure Migrate ／ ②Azure Bastion ／ ③Azure Advisor",
        "①Azure Bicep（または ARM テンプレート） ／ ②Azure Cloud Shell ／ ③Azure Arc",
        "①Azure Monitor ／ ②Azure Policy ／ ③Azure Blueprints"
      ],
      correct: 2,
      explanation: "宣言的 IaC による冪等な環境再現は Azure Bicep / ARM テンプレートが担う。Azure Cloud Shell はブラウザ組み込みの認証済み Bash / PowerShell 環境で、Azure CLI や Azure PowerShell が標準導入済み。Azure Arc はオンプレミスや他社クラウドのサーバー・Kubernetes を Azure コントロールプレーンへ統合し、Azure Policy や RBAC を一貫適用できる。"
    },
    {
      id: "sc-az-az900-zero-trust-defense-in-depth",
      termId: "defense-in-depth",
      examCodes: ["az900", "sc900"],
      domain: "Azure セキュリティの基本原則",
      prompt: "ある企業はゼロトラストと多層防御（Defense in Depth）の双方を取り入れて Azure のセキュリティを強化している。ゼロトラストモデルの 3 原則と、多層防御の考え方に関する説明として最も適切なものはどれか。",
      choices: [
        "ゼロトラストは社内 LAN からの通信を無条件に信頼する境界防御であり、多層防御はファイアウォール 1 台にすべての機能を集中させる設計を指す",
        "多層防御はクラウド事業者のみが物理層で実施する概念であり、利用者がクラウド内で実装する必要はない",
        "ゼロトラストを導入すればパスワードレス認証だけで十分となり、ネットワーク暗号化やセグメンテーションは不要になる",
        "ゼロトラストは「明示的な検証」「最小特権アクセスの使用」「侵害の想定」の 3 原則に基づき、多層防御は物理・ID・境界・ネットワーク・コンピューティング・アプリ・データの各層で独立した防御を重ねて 1 層の突破による全面被害を防ぐ"
      ],
      correct: 3,
      explanation: "Microsoft のゼロトラスト 3 原則は「明示的な検証（Verify explicitly）」「最小特権アクセス（Use least privilege access）」「侵害の想定（Assume breach）」。多層防御は物理からデータまで複数の独立した防御層を重ね、仮に 1 層が破られても後続の層で被害を食い止める設計思想。"
    },

    // =========================================================================
    // 2. Azure Administrator Associate（az104：14問）
    // =========================================================================
    {
      id: "sc-az-az104-rbac-custom-scope",
      termId: "azure-rbac-vs-entra-roles",
      examCodes: ["az104"],
      domain: "ID とガバナンスの管理",
      prompt: "運用チームのエンジニアに対し、本番リソースグループ `rg-app-prod` 内の仮想マシンの起動・停止・再起動と状態閲覧だけを許可したいが、VM の削除やネットワーク変更、さらに他のリソースグループへのアクセスは禁止したい。最小権限を実現する Azure RBAC の設計として最も適切なものはどれか。",
      choices: [
        "対象リソースグループ `rg-app-prod` を `AssignableScopes` に含め、`Microsoft.Compute/virtualMachines/start/action`・`powerOff/action`・`restart/action`・`read` だけを `Actions` に定義したカスタムロールを作成し、`rg-app-prod` スコープへ割り当てる",
        "Microsoft Entra ID の「グローバル管理者」ロールを割り当て、ポータル操作手順書で削除を禁止する",
        "サブスクリプションスコープで「共同作成者（Contributor）」ロールを割り当て、Azure Policy で削除を監査する",
        "`rg-app-prod` に「仮想マシン共同作成者」ロールを割り当て、`ReadOnly` ロックを追加する"
      ],
      correct: 0,
      explanation: "組み込みロールで要件が過大な場合は最小限の `Actions` と限定した `AssignableScopes` を持つ Azure RBAC カスタムロールを作成する。仮想マシン共同作成者は VM の削除や構成変更も許してしまい、`ReadOnly` ロックを付けると起動・停止（POST アクション）までブロックされて要件を満たさない。"
    },
    {
      id: "sc-az-az104-policy-remediation",
      termId: "azure-policy",
      examCodes: ["az104"],
      domain: "ID とガバナンスの管理",
      prompt: "サブスクリプション配下のすべてのリソースに必須タグ `CostCenter` を徹底したい。これから新規作成されるリソースには親リソースグループの `CostCenter` タグ値を自動継承して付与し、すでに作成済みの既存リソースに対しても不足タグを一括補完したい。Azure Policy の効果（Effect）と運用の組み合わせとして正しいものはどれか。",
      choices: [
        "`Deny` 効果のポリシーを割り当てれば、作成済みの既存リソースにも自動的にタグが追記される",
        "`Modify` 効果の組み込みポリシー「リソースグループからタグを継承する」をマネージド ID 付きで割り当て、既存リソース向けに修復タスク（Remediation Task）を実行する",
        "`Audit` 効果のポリシーを割り当てれば、新規作成時に自動でタグが補完され既存リソースも即時書き換わる",
        "`Disabled` 効果を設定し、Azure Advisor からタグの自動付与を実行する"
      ],
      correct: 1,
      explanation: "既存・新規リソースのプロパティ追加やタグ継承を自動修正するには `Modify`（または関連リソース展開なら `DeployIfNotExists`）効果を使い、ポリシー割り当て時にマネージド ID を付与する。新規作成は即時適用され、すでに存在する非準拠リソースには修復タスク（Remediation Task）を実行して補完する。`Deny` は新規・更新の拒否のみで既存リソースを変更しない。"
    },
    {
      id: "sc-az-az104-storage-sas-policy",
      termId: "azure-storage-sas",
      examCodes: ["az104"],
      domain: "ストレージの実装と管理",
      prompt: "外部の監査ベンダーに対し、Blob コンテナー `audit-2026` 内のファイル読み取り権限を 7 日間だけ一時付与した。翌日、共有先担当者の異動により、他のシステムが利用しているストレージアカウントキーを再生成することなく、発行済み SAS だけを直ちに失効させたい。事前に採用しておくべき設計はどれか。",
      choices: [
        "アカウント SAS をアカウントキー 1 で署名し、失効時はストレージアカウント全体を削除する",
        "アドホックなサービス SAS を発行すれば、Azure Portal の一覧から任意のタイミングで個別失効できる",
        "コンテナーに「保存済みアクセスポリシー（Stored Access Policy）」を定義しそれに紐づくサービス SAS を発行するか、Entra ID 認証によるユーザー委任 SAS（User Delegation SAS）を使用する",
        "コンテナーにパブリック匿名読み取りアクセスを許可し、URL をメールで送付する"
      ],
      correct: 2,
      explanation: "アドホックなサービス SAS やアカウント SAS は署名に使ったアカウントキーを再生成しない限り途中で失効できない。保存済みアクセスポリシーに紐づけたサービス SAS なら、ポリシーの削除や期限短縮だけでアカウントキーを変えずに即時失効できる。また Microsoft Entra 資格情報で署名するユーザー委任 SAS もキー共有不要でユーザー委任キー失効による無効化が可能。"
    },
    {
      id: "sc-az-az104-storage-firewall-private",
      termId: "azure-service-endpoint-vs-private-endpoint",
      examCodes: ["az104"],
      domain: "ストレージの実装と管理",
      prompt: "ストレージアカウント `stfinanceprod` のネットワーク設定で「選択した仮想ネットワークおよび IP アドレスから有効」にし、アプリ用サブネット `snet-app` に対して `Microsoft.Storage` サービスエンドポイントを構成した。ところが、同じ `snet-app` のサブネット内にある Azure Backup サービスや別リージョンのオンプレミス拠点（ExpressRoute 接続済み）からアクセスできない。原因と適切な対処はどれか。",
      choices: [
        "NSG の受信規則で TCP 445 を `0.0.0.0/0` へ開放すれば ExpressRoute からサービスエンドポイントへ接続できる",
        "サービスエンドポイントを有効化するとストレージアカウントの TLS が無効化されるため、HTTP を許可すれば接続できる",
        "ストレージアカウントの冗長化を LRS から ZRS へ変更すれば、オンプレミスからもサービスエンドポイント経由で到達できる",
        "サービスエンドポイントは VNet 内の指定サブネットからの通信のみに有効で、オンプレミスから ExpressRoute 経由で来るプライベート IP 通信には適用されない。オンプレミスからも閉域接続するにはプライベートエンドポイントを構成し、信頼された Azure サービスにはファイアウォール例外を有効化する"
      ],
      correct: 3,
      explanation: "VNet サービスエンドポイントは VNet 内の特定サブネットから Azure PaaS パブリックエンドポイントへの最適経路を開く仕組みであり、オンプレミス拠点からのプライベート通信は通過できない。オンプレミスから閉域接続するには VNet 内にプライベート IP を割り当てるプライベートエンドポイントと適切な DNS 解決が必要。また Azure Backup 等の信頼済みサービスには「信頼された Microsoft サービスに許可」チェックを有効化する。"
    },
    {
      id: "sc-az-az104-azure-files-sync",
      termId: "azure-files-sync",
      examCodes: ["az104"],
      domain: "ストレージの実装と管理",
      prompt: "本社と大阪支社の Windows Server ファイルサーバー 2 台のデータを Azure Files で一元同期しつつ、各拠点のローカルディスク容量が 80% を超えないよう古いファイルの実体だけを Azure へ退避させたい。Azure File Sync の構成要素とクラウド階層化（Cloud Tiering）の仕様として正しいものはどれか。",
      choices: [
        "ストレージ同期サービス配下の 1 つの同期グループに、1 つのクラウドエンドポイント（Azure ファイル共有）と各拠点のサーバーエンドポイントを登録し、サーバーエンドポイントごとにクラウド階層化の空き容量ポリシー（例：空き容量 20%）を設定する",
        "1 つの同期グループに 2 つのクラウドエンドポイントと 1 つのサーバーエンドポイントを登録する",
        "Azure File Sync は Linux サーバー上の NFS 共有を同期するための機能であり、Windows Server の NTFS ACL は同期時にすべて失われる",
        "クラウド階層化を有効にすると Azure Files 側の実体データが削除され、ローカルサーバーにのみデータが保存される"
      ],
      correct: 0,
      explanation: "Azure File Sync の同期グループは「1 つのクラウドエンドポイント（Azure ファイル共有）」と「1 つ以上のサーバーエンドポイント（登録済み Windows Server 上のフォルダパス）」で構成する。クラウド階層化を有効にすると、アクセス頻度の低いファイルは Azure 側に実体を残したままローカルはリパースポイント（スタブ）化され、空き容量ポリシーを維持しつつ必要に応じてオンデマンド呼び戻しされる。"
    },
    {
      id: "sc-az-az104-vm-disk-resize-availability",
      termId: "azure-vmss",
      examCodes: ["az104"],
      domain: "Azure コンピュートリソースのデプロイと管理",
      prompt: "東日本リージョンで稼働する Web アプリ用仮想マシン群を、単一データセンター障害に耐えられるよう 3 つの可用性ゾーンに分散配置しつつ、CPU 使用率が 10 分間 75% を超えたら自動で 2 台追加し、25% 未満が続いたら 1 台ずつ縮小したい。さらに、既存の手動作成 VM と同等に個別管理や異種 VM サイズ混在も許容したい。最適な構成はどれか。",
      choices: [
        "可用性セット（Availability Set）に VM を 3 台配置し、Azure Advisor に自動増減を任せる",
        "フレキシブルオーケストレーションモードの Azure Virtual Machine Scale Sets（VMSS）をゾーン 1・2・3 にまたがって作成し、CPU メトリクスに基づく自動スケールルール（スケールアウト／スケールインとクールダウン期間）を構成する",
        "単一 VM の垂直スケール（サイズ変更）を毎日深夜に Azure Automation で実行する",
        "均一（Uniform）オーケストレーションのスケールセットを単一ゾーンに固定し、手動インスタンス数のみ変更する"
      ],
      correct: 1,
      explanation: "可用性ゾーン 1・2・3 への自動分散と負荷に応じた水平スケーリングには Azure VMSS が最適。フレキシブルオーケストレーションモードは高可用性保証に加え、標準 VM API 互換で個別 VM 管理や異種サイズ混在にも対応する。可用性セットは同一データセンター内のラック・保守分散のみでデータセンター全体の障害には耐えられない。"
    },
    {
      id: "sc-az-az104-app-service-slots",
      termId: "azure-app-service",
      examCodes: ["az104", "ai200"],
      domain: "Azure コンピュートリソースのデプロイと管理",
      prompt: "Azure App Service（Standard S1 プラン）で本番稼働中の Web アプリに新バージョンを無停止デプロイするため、`staging` デプロイスロットを作成した。スワップ時に「本番用のデータベース接続文字列は本番スロットに固定したまま保持し、`staging` の接続文字列で上書きされないようにする」ために必要な設定はどれか。",
      choices: [
        "スワップ直前に本番スロットの接続文字列を手動削除し、スワップ後に再入力する",
        "App Service プランを Free（F1）へ下げてからスワップを実行する",
        "本番スロットの該当接続文字列に「デプロイスロット設定（Deployment slot setting / スロットに固定）」のチェックを入れておく",
        "デプロイスロットは常に接続文字列を一切スワップしないため、設定は不要である"
      ],
      correct: 2,
      explanation: "App Service のスロットスワップでは、既定でアプリ設定や接続文字列もコードと一緒にスワップされる。環境固有の接続文字列やキーをスロットに留めるには「デプロイスロット設定（スロットに固定 / sticky）」を有効にする。なおデプロイスロット機能には Standard 以上のプランが必要（Free/Basic 非対応）。"
    },
    {
      id: "sc-az-az104-container-apps-vs-aci",
      termId: "azure-container-apps",
      examCodes: ["az104"],
      domain: "Azure コンピュートリソースのデプロイと管理",
      prompt: "開発チームがコンテナイメージを Azure 上で実行する基盤を選定している。要件は①リビジョン管理と 90% / 10% のトラフィック分割によるカナリアテストを行いたい、②HTTPS Ingress と HTTP リクエスト数／Service Bus キュー長に応じたゼロからの自動スケールが必要、③Kubernetes ノードやコントロールプレーンのアップグレード運用は避けたい。最も適切なサービスはどれか。",
      choices: [
        "Azure Container Instances（ACI）の単一コンテナグループ",
        "Azure Kubernetes Service（AKS）の自己管理ノードプール",
        "Azure Virtual Machines 上での手動 Docker Engine 運用",
        "Azure Container Apps（ACA）"
      ],
      correct: 3,
      explanation: "Azure Container Apps は Kubernetes 運用を抽象化したサーバーレスコンテナ基盤で、リビジョンによるトラフィック分割、組み込み HTTPS Ingress、KEDA による HTTP やキュー連動のゼロスケールを標準提供する。ACI は単発タスクや軽量実行向けでリビジョン分割や KEDA オートスケールを持たない。"
    },
    {
      id: "sc-az-az104-vnet-peering-gateway-transit",
      termId: "azure-vnet-peering-udr",
      examCodes: ["az104", "az700"],
      domain: "仮想ネットワークの実装と管理",
      prompt: "ハブ VNet（`vnet-hub`）に Azure VPN Gateway を配置してオンプレミスと接続している。新たに作成したスポーク VNet（`vnet-spoke1`）の VM から、`vnet-spoke1` に別途 VPN Gateway を作らずに `vnet-hub` の VPN Gateway 経由でオンプレミスと通信させたい。VNet ピアリング設定として正しい組み合わせはどれか。",
      choices: [
        "`vnet-hub` 側で「ゲートウェイまたはルートサーバーの使用を許可（ゲートウェイ推移）」を有効化し、`vnet-spoke1` 側で「リモート仮想ネットワークのゲートウェイまたはルートサーバーを使用」を有効化する",
        "`vnet-hub` 側と `vnet-spoke1` 側の両方で「リモートゲートウェイを使用」を有効化する",
        "VNet ピアリングを作成すれば既定でオンプレミス経路も自動共有されるため追加設定は不要である",
        "`vnet-spoke1` に別の VPN Gateway を必ず作成し、2 つのゲートウェイ同士をピアリングする"
      ],
      correct: 0,
      explanation: "ハブの VPN / ExpressRoute ゲートウェイをスポーク VNet から共有利用するには「ゲートウェイ推移（Gateway Transit）」を構成する。ハブ側ピアリングで「この仮想ネットワークのゲートウェイまたはルートサーバーの使用を許可」を有効にし、スポーク側で「リモート仮想ネットワークのゲートウェイを使用」を有効にする。スポーク側には自前のゲートウェイを置いてはならない。"
    },
    {
      id: "sc-az-az104-nsg-effective-rules",
      termId: "azure-nsg-asg",
      examCodes: ["az104", "az700"],
      domain: "仮想ネットワークの実装と管理",
      prompt: "ある Linux VM に、サブネットレベル NSG（`nsg-subnet`）と NIC レベル NSG（`nsg-nic`）の両方が関連付けられている。`nsg-subnet` には優先度 100 で TCP 443 受信を「許可」するルールがあり、`nsg-nic` には優先度 200 で TCP 443 受信を「拒否」するルールがある。外部からこの VM の TCP 443 へ接続した場合の挙動として正しいものはどれか。",
      choices: [
        "優先度 100 は 200 より小さいため、サブネット NSG の許可が NIC NSG の拒否を上書きし通信は成功する",
        "サブネット NSG と NIC NSG は独立して順に評価され、受信トラフィックは両方で許可される必要がある。`nsg-subnet` は通過しても `nsg-nic` の拒否ルールでドロップされるため通信は失敗する",
        "NIC NSG はサブネット NSG が存在する場合は無視されるため通信は成功する",
        "ステートフル検査により、初回パケットは拒否されるが 2 回目の再送パケットは自動許可される"
      ],
      correct: 1,
      explanation: "受信トラフィックは「サブネット NSG → NIC NSG」、送信トラフィックは「NIC NSG → サブネット NSG」の順に独立評価される。異なる NSG 間の優先度番号は比較されず、双方で許可されない限りパケットは到達できない。実効ルールの確認には NIC の「有効なセキュリティ規則」または Network Watcher の「IP フロー確認」を使う。"
    },
    {
      id: "sc-az-az104-load-balancer-sku",
      termId: "azure-load-balancer",
      examCodes: ["az104"],
      domain: "仮想ネットワークの実装と管理",
      prompt: "ゾーン 1・2・3 に分散配置した 3 台のバックエンド VM へ TCP 443 トラフィックを分散するため、Standard SKU のパブリック Azure Load Balancer を作成した。バックエンドプールへ VM を追加し負荷分散規則と正常性プローブを構成したが、外部から接続してもタイムアウトする。最も可能性の高い原因はどれか。",
      choices: [
        "Standard Load Balancer は可用性ゾーンにまたがる VM をバックエンドプールへ追加できない",
        "Standard Load Balancer は HTTPS（TCP 443）をサポートしておらず、HTTP（TCP 80）のみ対応する",
        "Standard Load Balancer は既定で安全（Secure by Default）のため、バックエンド VM の NSG で受信 TCP 443（および `AzureLoadBalancer` サービスタグからのプローブ通信）が明示的に許可されていない",
        "Standard Load Balancer ではパブリック IP の SKU を Basic に変更しないと通信できない"
      ],
      correct: 2,
      explanation: "Standard Load Balancer は「既定で安全」設計であり、バックエンド VM に NSG を関連付けて必要な受信ポートを明示許可しない限り外部からの受信トラフィックが遮断される。またフロントエンドのパブリック IP も必ず Standard SKU を揃える必要がある。"
    },
    {
      id: "sc-az-az104-dns-private-zone",
      termId: "azure-dns-private-resolver",
      examCodes: ["az104"],
      domain: "仮想ネットワークの実装と管理",
      prompt: "社内システム用に Azure プライベート DNS ゾーン `corp.internal` を作成し、仮想ネットワーク `vnet-prod` へ仮想ネットワークリンクを追加した。`vnet-prod` 内に新規デプロイされるすべての VM のホスト名とプライベート IP の A レコードを、手動登録なしで自動作成・更新させたい。必要な設定はどれか。",
      choices: [
        "各 VM の NIC にパブリック IP アドレスを静的割り当てする",
        "パブリック DNS ゾーンへ切り替え、SOA レコードの TTL を 1 秒にする",
        "Azure Traffic Manager を作成し、`vnet-prod` をエンドポイントとして登録する",
        "仮想ネットワークリンクで「自動登録を有効にする（Enable auto-registration）」をオンにする"
      ],
      correct: 3,
      explanation: "Azure プライベート DNS ゾーンの仮想ネットワークリンクで「自動登録（Auto-registration）」を有効にすると、リンクされた VNet 内の VM の作成・IP 変更・削除に応じて A レコードが自動管理される。なお 1 つの VNet が自動登録リンクできるプライベート DNS ゾーンは 1 つまでという制約も試験頻出。"
    },
    {
      id: "sc-az-az104-monitor-alerts-action-group",
      termId: "azure-monitor-log-analytics",
      examCodes: ["az104"],
      domain: "Azure リソースの監視と保守",
      prompt: "本番 VM 群の CPU 使用率が 5 分間連続で 85% を超過した際、運用チームへのメール通知と同時に Webhook でインシデント管理ツールへチケットを自動起票したい。ただし夜間メンテナンス時間（毎週日曜 02:00〜04:00）だけは通知を抑止したい。Azure Monitor の適切な構成はどれか。",
      choices: [
        "メトリックアラートルールを作成し、通知先（メール＋Webhook）を「アクショングループ」に定義したうえで、毎週日曜 02:00〜04:00 に通知を抑止する「アラート処理ルール（Alert Processing Rule）」を構成する",
        "アクティビティログアラートを作成すれば、VM ゲスト OS 内の CPU 使用率 85% 超過を直接検知できる",
        "Azure Advisor にメンテナンスウィンドウを登録すれば全メトリックアラートが停止する",
        "毎週土曜夜に手動でアラートルールを削除し、日曜朝に Bicep で再作成する"
      ],
      correct: 0,
      explanation: "CPU 使用率など数値テレメトリの監視にはメトリックアラートルールを使い、通知先や自動アクション（メール・SMS・Webhook・Logic Apps・Functions 等）はアクショングループで再利用可能に定義する。計画メンテナンス中の抑止にはアラート処理ルール（抑止スケジュール）を使う。アクティビティログは ARM 管理プレーン操作の記録であり CPU メトリクスは扱わない。"
    },
    {
      id: "sc-az-az104-backup-vault-soft-delete",
      termId: "azure-backup-recovery-vault",
      examCodes: ["az104", "az305"],
      domain: "Azure リソースの監視と保守",
      prompt: "東日本リージョンの本番 VM 群を Recovery Services コンテナーで日次バックアップしている。要件は①万一管理者アカウントが侵害されてバックアップ削除コマンドが実行されても即座に消失しないようにする、②東日本リージョン全体が被災しても西日本リージョンへ VM を復元できるようにする、③VM を別サブスクリプションではなく同一リージョンの別リソースグループへ迅速に復元可能とする。適切な設定の組み合わせはどれか。",
      choices: [
        "コンテナーのストレージ冗長性を LRS に設定し、論理削除を無効化する",
        "東日本リージョンに Recovery Services コンテナーを作成し、ストレージ冗長性を GRS＋クロスリージョン復元（CRR）有効化、さらに論理削除（Soft Delete）常時オン・不変コンテナー（Immutable Vault）と多要素承認（MUA）を構成する",
        "コンテナーを西日本リージョンに作成すれば、東日本リージョンの VM を直接登録してバックアップできる",
        "VM のマネージドディスクを手動スナップショットする運用に切り替え、Recovery Services コンテナーは使わない"
      ],
      correct: 1,
      explanation: "Azure VM バックアップの Recovery Services コンテナーは保護対象 VM と同一リージョンに作成する必要がある。広域災害時にペアリージョン（西日本）へ復元するには GRS とクロスリージョン復元（CRR）を有効化する。さらに論理削除・不変コンテナー・Resource Guard による多要素承認（MUA）でランサムウェアや悪意ある削除から保護する。"
    },

    // =========================================================================
    // 3. Azure Solutions Architect Expert（az305：14問）
    // =========================================================================
    {
      id: "sc-az-az305-landing-zone-hierarchy",
      termId: "azure-landing-zone",
      examCodes: ["az305"],
      domain: "ID・ガバナンス・監視ソリューションの設計",
      prompt: "大企業が 15 の事業部で合計 80 個の Azure サブスクリプションを運用するにあたり、Azure Cloud Adoption Framework（CAF）のランディングゾーン設計へ移行する。全社共通のハブネットワーク・認証基盤・集中ログ基盤と、各事業部の業務システム（本番・開発・サンドボックス）を統制しつつ自律開発を両立させる管理グループ・サブスクリプション設計として最も適切なものはどれか。",
      choices: [
        "全 80 システムを 1 つの巨大サブスクリプションに集約し、リソースグループ名だけで事業部を区別する",
        "事業部ごとに別々の Microsoft Entra テナントを作成し、サブスクリプション階層は使わない",
        "ルート配下に「プラットフォーム（Identity / Management / Connectivity サブスクリプション）」と「ランディングゾーン（Corp / Online）」「サンドボックス」の管理グループを階層設計し、Azure Policy 駆動のガードレールを各階層へ継承させる",
        "本番と開発のすべてのサブスクリプションに同一の `ReadOnly` ロックを掛けて統制する"
      ],
      correct: 2,
      explanation: "CAF Azure ランディングゾーンでは単一 Entra テナント内で管理グループ階層を浅く整理し、共通基盤を担う Platform（Identity・Management・Connectivity）と業務ワークロードを収容する Landing Zones（社内接続の Corp とインターネット向けの Online）、検証用の Sandbox に分離してポリシー駆動のガバナンスを継承させる。"
    },
    {
      id: "sc-az-az305-managed-identity-design",
      termId: "azure-managed-identity",
      examCodes: ["az305", "ai200"],
      domain: "ID・ガバナンス・監視ソリューションの設計",
      prompt: "50 台のマイクロサービス用 VMSS インスタンスと複数の Azure Functions から共通の Azure Key Vault および Azure Storage へアクセスするアーキテクチャを設計している。資格情報のハードコードや定期ローテーション運用を排除しつつ、50 リソースすべてに個別の RBAC ロール割り当てを増やさずに共通権限を一元管理したい。最適な ID 設計はどれか。",
      choices: [
        "単一のサービスプリンシパルのクライアントシークレットを発行し、全 50 リソースの環境変数へコピーする",
        "50 リソースそれぞれにシステム割り当てマネージド ID を作り、100 件以上の個別 RBAC 割り当てを手動管理する",
        "ストレージアカウントキーと Key Vault アクセスポリシーを匿名アクセスへ開放する",
        "ユーザー割り当てマネージド ID（User-Assigned Managed Identity）を 1 つ作成して Key Vault と Storage に最小権限 RBAC を付与し、対象リソース群へ共有アタッチする"
      ],
      correct: 3,
      explanation: "複数リソースが同一の権限セットを共有する場合、ライフサイクルがリソースから独立した「ユーザー割り当てマネージド ID」を作成して必要な RBAC を一度だけ付与し、対象リソースへアタッチすると管理が簡潔で RBAC 上限消費も抑えられる。シークレットレスで自動ローテーションされる点も原則に合致する。"
    },
    {
      id: "sc-az-az305-monitor-dcr-workspace",
      termId: "azure-monitor-log-analytics",
      examCodes: ["az305"],
      domain: "ID・ガバナンス・監視ソリューションの設計",
      prompt: "グローバル展開するエンタープライズ環境で、全 Azure サブスクリプションとオンプレミス（Azure Arc）サーバーのログ監視アーキテクチャを設計している。要件は①欧州リージョンのログはデータレジデンシー要件で欧州外へ出せない、②コスト最適化のため不要なデバッグログを収集段階でフィルタリングしたい、③セキュリティチームには全社ログを横断検索させつつ、各アプリチームには自チームのリソース関連ログだけを参照させたい。最適な設計はどれか。",
      choices: [
        "リージョン／データ主権要件ごとに最小限の Log Analytics ワークスペースを配置し、Azure Monitor エージェント（AMA）とデータ収集ルール（DCR）のインジェスト変換で不要ログを除外、RBAC はリソースコンテキストアクセス制御で構成する",
        "全リージョンのログを 1 つの米国ワークスペースへ集約し、全開発者へワークスペース共同作成者を付与する",
        "レガシーの Log Analytics エージェント（MMA）を使い、サブスクリプションごとに 1 つずつワークスペースを乱立させる",
        "ログはすべて各 VM のローカルディスクにのみ保存し、調査時だけ SSH で grep する"
      ],
      correct: 0,
      explanation: "AZ-305 の監視設計では、データレジデンシーや課金境界が必要な単位でのみ Log Analytics ワークスペースを分割し、AMA＋DCR（データ収集ルール）のインジェスト時変換で不要ログを削減してコストを抑える。アクセス制御にはリソースコンテキスト RBAC を用いることで、ワークスペース全体の権限を与えずに自チームのリソースログのみ閲覧させられる。"
    },
    {
      id: "sc-az-az305-sql-option-selection",
      termId: "azure-sql-deployment-options",
      examCodes: ["az305", "dp900"],
      domain: "データストレージソリューションの設計",
      prompt: "オンプレミスの SQL Server 2022 上で稼働する基幹業務システムを Azure へ移行する。調査の結果、①SQL Server エージェントによる定時ジョブ、②同一インスタンス内の 3 つのデータベースを跨ぐクロスデータベースクエリ、③Service Broker を利用していることが分かった。OS パッチ適用や高可用性構築の運用負荷は極力 Microsoft へ委譲したい。最適な移行先サービスはどれか。",
      choices: [
        "Azure SQL Database（単一データベース）",
        "Azure SQL Managed Instance",
        "Azure Cosmos DB for NoSQL",
        "Azure Table Storage"
      ],
      correct: 1,
      explanation: "Azure SQL Managed Instance はほぼ 100% に近い SQL Server エンジン互換性を備えたフルマネージド PaaS で、SQL Server エージェント・クロス DB クエリ・Service Broker・CLR をそのまま利用でき、OS/パッチ/HA 管理を委譲できる。Azure SQL Database 単一 DB はこれらインスタンススコープ機能に非対応。OS レベルカスタマイズまで要る場合のみ SQL Server on Azure VM を選ぶ。"
    },
    {
      id: "sc-az-az305-sql-hyperscale-serverless",
      termId: "azure-sql-deployment-options",
      examCodes: ["az305"],
      domain: "データストレージソリューションの設計",
      prompt: "Azure SQL Database を採用する 2 つの異なるワークロードについて最適なサービス層・コンピューティング層を設計したい。ワークロード A：日中の業務時間だけ断続的にアクセスがあり夜間・休日はまったく利用されないため、無通信時は自動で一時停止して計算課金を止めたい。ワークロード B：データ容量が 40 TB に達し将来 80 TB まで増加する見込みで、大規模でも数分でバックアップ・リストアしたい。正しい組み合わせはどれか。",
      choices: [
        "ワークロード A：Hyperscale ／ ワークロード B：エラスティックプール（Basic）",
        "ワークロード A：Business Critical プロビジョニング ／ ワークロード B：Basic DTU",
        "ワークロード A：vCore サーバーレス（Serverless） ／ ワークロード B：Hyperscale（ハイパースケール）",
        "ワークロード A：SQL Server on Azure VM ／ ワークロード B：General Purpose 単一 DB（最大 4 TB）"
      ],
      correct: 2,
      explanation: "間欠的・予測しにくい利用パターンでアイドル時に計算リソースを自動一時停止（ストレージのみ課金）できるのは Azure SQL Database の vCore サーバーレス層。一方、最大 100 TB（超大規模）まで自動拡張でき、ページサーバー分散アーキテクチャとスナップショットにより容量に依存しない高速バックアップ・復元を実現するのは Hyperscale 層。"
    },
    {
      id: "sc-az-az305-cosmosdb-consistency-design",
      termId: "azure-cosmosdb-consistency",
      examCodes: ["az305", "ai200"],
      domain: "データストレージソリューションの設計",
      prompt: "日米欧の 3 リージョンにマルチリージョン書き込みを構成したグローバル SNS アプリで Azure Cosmos DB を使用する。「自分が投稿した直後のコメントは自分自身の画面には必ず最新が表示されてほしいが、他国のユーザーへの反映は数秒遅れてもよく、書き込み遅延と RU コストは低く抑えたい」。最適な整合性レベルはどれか。",
      choices: [
        "Strong（強整合性）",
        "マルチリージョン書き込みを無効化し、単一リージョンの SQL VM へ変更する",
        "Eventual（結果整合性）",
        "Session（セッション整合性）"
      ],
      correct: 3,
      explanation: "Session 整合性（Cosmos DB の既定値）は同一クライアントセッション内で「自分の書き込みを確実に読み取る（Read-your-writes）」と単調読み取りを保証しつつ、低い書き込み遅延と RU コストを実現する。Strong 整合性はマルチリージョン書き込みと併用できず、グローバル同期で書き込み遅延とコストが跳ね上がる。Eventual は直後の自分の書き込みが見えない可能性がある。"
    },
    {
      id: "sc-az-az305-data-lake-analytics-design",
      termId: "microsoft-fabric",
      examCodes: ["az305"],
      domain: "データストレージソリューションの設計",
      prompt: "ある企業では、既存の ADLS Gen2 に蓄積されたペタバイト級の Parquet データと、新たに導入する SaaS 統合分析基盤のデータを、不要なデータ複製なしに横断分析し、Power BI で経営ダッシュボードを高速表示したい。また全社で統一した Delta 形式とアクセスガバナンスを保ちたい。最も適合する Azure / Microsoft データアーキテクチャはどれか。",
      choices: [
        "Microsoft Fabric を採用し、OneLake ショートカットで既存 ADLS Gen2 のデータをゼロコピー参照しつつ、Lakehouse 上の Delta テーブルを Power BI Direct Lake モードで可視化する",
        "ADLS Gen2 の全データを毎日 CSV へ展開して Azure SQL Database へ全件インポートし直す",
        "Power BI Desktop のインポートモードだけで全ペタバイトデータを担当者の PC メモリへ読み込む",
        "Azure Table Storage へデータを移設し、ODBC ドライバから直接集計する"
      ],
      correct: 0,
      explanation: "Microsoft Fabric の OneLake ショートカットを使うと、既存 ADLS Gen2（や S3/GCS）上のデータをコピーせず仮想統合できる。さらに OneLake 上の Delta Parquet ファイルを Power BI Direct Lake モードで直接メモリ読み込みすることで、インポートの複製遅延と DirectQuery の低速さを解消できる。"
    },
    {
      id: "sc-az-az305-bcdr-sql-failover-group",
      termId: "azure-sql-ha-dr",
      examCodes: ["az305"],
      domain: "事業継続ソリューションの設計",
      prompt: "東日本リージョンの Azure SQL Database で 4 つの関連データベースを運用する決済基盤について、リージョン規模の災害時に西日本リージョンへ自動フェイルオーバーし、アプリ側の接続文字列を変更せずにサービスを再開したい（目標 RPO 5 秒未満・RTO 1 分以内）。最適な DR 設計はどれか。",
      choices: [
        "Geo 冗長バックアップの Geo リストアのみに頼る（接続先は障害後に手動書き換え）",
        "4 つのデータベースを Azure SQL フェイルオーバーグループ（Failover Group）へ登録し、アプリはフェイルオーバーグループの読み書きリスナーエンドポイントへ接続するよう設計する",
        "ローカル冗長（LRS）の自動バックアップを毎時間エクスポートする",
        "単一の可用性ゾーン内だけで Business Critical のローカルレプリカを運用する"
      ],
      correct: 1,
      explanation: "Azure SQL フェイルオーバーグループは複数データベースをまとめて別リージョンへ継続非同期レプリケーション（RPO 約 5 秒）し、リージョン障害時の自動フェイルオーバーと DNS ベースの読み書きリスナーエンドポイントを提供する。アプリ接続文字列の変更が不要で、単一 DB 向けかつ手動切替中心のアクティブ geo レプリケーションよりマルチ DB 要件に適する。Geo リストアは RPO 最大 1 時間・RTO 最大 12 時間で要件未達。"
    },
    {
      id: "sc-az-az305-bcdr-asr-vs-backup",
      termId: "azure-site-recovery",
      examCodes: ["az305"],
      domain: "事業継続ソリューションの設計",
      prompt: "基幹系 IaaS VM 群（Web・AP・DB 合計 12 台）について、2 つの異なるリスクに備える BCDR 設計を求められている。リスク A：運用ミスやランサムウェアにより 3 日前の特定ファイル・DB 状態を復元したい。リスク B：東日本リージョン全体が停止した際、12 台の VM を起動順序（DB → AP → Web）を守って 30 分以内に西日本リージョンで立ち上げたい。最適なサービスの使い分けはどれか。",
      choices: [
        "リスク A もリスク B も Azure Backup のみで対応する",
        "リスク A もリスク B も Azure Site Recovery（ASR）のみで対応する",
        "リスク A（過去時点復元・ランサムウェア対策）には不変コンテナー付き Azure Backup を採用し、リスク B（低 RPO/RTO のリージョン間フェイルオーバーと起動順序自動化）には Azure Site Recovery（ASR）と復旧計画を併用する",
        "リスク A・B ともに VM の OS ディスクを LRS に変更すれば自動で解決する"
      ],
      correct: 2,
      explanation: "Azure Backup は過去時点への復元（PITR・長期保持・論理削除・不変コンテナーによる誤操作/ランサムウェア対策）を担い、Azure Site Recovery（ASR）は継続レプリケーションによる低 RPO/RTO の災害切替と多層 VM の起動順序を定義する復旧計画を担う。両者は代替ではなく補完関係として併用するのが AZ-305 の鉄則。"
    },
    {
      id: "sc-az-az305-compute-aks-vs-aca-vs-appservice",
      termId: "azure-aks",
      examCodes: ["az305"],
      domain: "インフラストラクチャソリューションの設計",
      prompt: "大規模 SaaS 基盤の刷新で、コンテナ化された 60 個のマイクロサービスを運用する基盤を選定している。要件は①カスタム Kubernetes CRD・Operator・Istio 相当のサービスメッシュ詳細制御が必要、②一部の推論ワークロードには GPU ノードプールを割り当てたい、③Kubernetes API 互換性を保ち他クラウドやオンプレミスとの移植性を維持したい。最も適したコンピュート基盤はどれか。",
      choices: [
        "Azure App Service（Web App for Containers）",
        "Azure Container Instances（ACI）",
        "Azure Functions（消費プラン）",
        "Azure Kubernetes Service（AKS）"
      ],
      correct: 3,
      explanation: "カスタム CRD・Operator・細粒度なネットワーク/サービスメッシュ制御・専用 GPU ノードプール・純粋な Kubernetes API 移植性が求められる場合は AKS が最適。Azure Container Apps は Kubernetes 運用を隠蔽する代わりに CRD 直接操作やカスタムノード構成は提供しない。"
    },
    {
      id: "sc-az-az305-messaging-pattern",
      termId: "azure-service-bus",
      examCodes: ["az305", "ai200"],
      domain: "インフラストラクチャソリューションの設計",
      prompt: "3 つの非同期連携要件に対し、最適な Azure メッセージング／イベントサービスを割り当てたい。要件①：金融注文メッセージを重複なく厳密な FIFO 順序とトランザクション保護で複数サブシステムへ配信する、要件②：Blob 作成やリソース変更などの離散イベントをプッシュ型で即座に Azure Functions へ通知する、要件③：10 万台のコネクテッドカーから毎秒 50 万件の走行テレメトリストリームを取り込み、複数分析基盤で並列消費する。正しい組み合わせはどれか。",
      choices: [
        "①Azure Service Bus ／ ②Azure Event Grid ／ ③Azure Event Hubs",
        "①Azure Event Hubs ／ ②Azure Queue Storage ／ ③Azure Service Bus",
        "①Azure Event Grid ／ ②Azure Service Bus ／ ③Azure Notification Hubs",
        "①Azure Queue Storage ／ ②Azure Event Hubs ／ ③Azure Event Grid"
      ],
      correct: 0,
      explanation: "金融注文など高信頼・FIFO セッション・重複検出・トピック配信・トランザクションが必要なメッセージングは Azure Service Bus。リソース状態変化など離散イベントのプッシュ配信は Azure Event Grid。毎秒数十万〜数百万件のテレメトリ／ログストリーム取り込みと複数コンシューマーグループ並列処理は Azure Event Hubs。3 サービスの役割分担は AZ-305/AI-200 の超頻出論点。"
    },
    {
      id: "sc-az-az305-global-web-frontdoor-private",
      termId: "azure-front-door",
      examCodes: ["az305", "az700"],
      domain: "インフラストラクチャソリューションの設計",
      prompt: "日本・北米・欧州に展開した 3 リージョンの Web アプリ（App Service）を、世界中のユーザーへ単一ドメインで低遅延配信したい。さらに①エッジでの WAF 保護と静的アセットキャッシュ、②SSL オフロードとパスベースルーティング、③各リージョンの App Service のパブリックアクセスを完全遮断してバックボーン経由でのみ接続させる要件がある。最適な入口構成はどれか。",
      choices: [
        "Azure Traffic Manager ＋ 各 App Service のパブリック IP 直接公開",
        "Azure Front Door Premium（WAF 有効）を配置し、各リージョンの App Service へ Azure Private Link オリジンで閉域接続する",
        "単一リージョンの Azure Load Balancer（L4）のみで世界 3 リージョンを振り分ける",
        "各リージョンに Azure Bastion を配置してエンドユーザーのブラウザから HTTPS 接続させる"
      ],
      correct: 1,
      explanation: "Azure Front Door はグローバル Anycast エッジで L7 ルーティング・TLS 終端・CDN キャッシュ・WAF を一体提供する。さらに Premium SKU はオリジンへの Private Link 接続に対応し、バックエンドの App Service や内部 LB をパブリックインターネットから完全に遮断できる。Traffic Manager は DNS レベルのみで WAF・キャッシュ・Private Link オリジンを持たない。"
    },
    {
      id: "sc-az-az305-apim-governance",
      termId: "azure-api-management",
      examCodes: ["az305", "ai200"],
      domain: "インフラストラクチャソリューションの設計",
      prompt: "社内外の複数パートナーへ 30 個のマイクロサービス API（AKS・Functions・App Service に分散）を統合公開する。バックエンドコードを一切改修せずに、①JWT トークン検証とサブスクリプションキー認証、②プラン別の呼び出しレート制限（スロットリング）、③開発者ポータルでの OpenAPI 仕様公開、④レガシー XML レスポンスの JSON 変換を一元実装したい。最適なサービスはどれか。",
      choices: [
        "Azure Load Balancer",
        "Azure Traffic Manager",
        "Azure API Management（APIM）",
        "Azure DNS Private Resolver"
      ],
      correct: 2,
      explanation: "Azure API Management（APIM）は多様なバックエンドを統一ファサードで抽象化し、インバウンド／アウトバウンドポリシーにより JWT 検証・レート制限・クォータ・XML/JSON 変換・キャッシュをコード変更なしで実装できる。開発者ポータルによるセルフサービス API 公開も標準機能。"
    },
    {
      id: "sc-az-az305-cost-optimization-compute",
      termId: "azure-cost-management-savings",
      examCodes: ["az305"],
      domain: "インフラストラクチャソリューションの設計",
      prompt: "ある企業は Windows Server（ソフトウェアアシュアランス付きライセンス保有済み）を稼働させる本番 VM 群と、将来的に App Service や Container Apps へ段階刷新する予定の常時稼働計算基盤のクラウド費用を最適化したい。柔軟性を保ちつつ最大の割引を得る組み合わせとして最も適切なものはどれか。",
      choices: [
        "すべての本番基幹 VM を Azure Spot VM へ切り替え、OS ライセンスは毎回従量課金で新規購入する",
        "全 VM を単一リージョンの最上位 GPU サイズへ統一して台数を 1 台に減らす",
        "すべて従量課金（Pay-As-You-Go）のままにし、コスト管理予算アラートだけで料金を割引させる",
        "既存 SA 付き Windows Server ライセンスに Azure ハイブリッド特典（AHB）を適用しつつ、将来のサービス・リージョン・VM ファミリ変更にも自動適用される Azure Savings Plan for Compute（1 年または 3 年）を組み合わせる"
      ],
      correct: 3,
      explanation: "SA 付き既存 Windows / SQL ライセンスを持ち込める Azure ハイブリッド特典（AHB）で OS ライセンス費を削減し、さらに VM ファミリ変更や Container Apps / Functions Premium / App Service への移行にも自動適用される Azure Savings Plan for Compute を併用すると、特定サイズに縛られる Reservations より柔軟に大幅割引を得られる。Spot VM は中断リスクがあり常時稼働の本番基幹系には不向き。"
    },

    // =========================================================================
    // 4. Azure Network Engineer Associate（az700：13問）
    // =========================================================================
    {
      id: "sc-az-az700-hub-spoke-nva-udr",
      termId: "azure-vnet-peering-udr",
      examCodes: ["az700"],
      domain: "コアネットワークインフラストラクチャの設計と実装",
      prompt: "ハブ＆スポーク構成で、`vnet-spoke1`（`10.1.0.0/16`）と `vnet-spoke2`（`10.2.0.0/16`）をそれぞれハブ VNet（`vnet-hub`、`10.0.0.0/16`）へピアリングし、ハブに Azure Firewall（プライベート IP `10.0.1.4`）を配置した。`vnet-spoke1` の VM から `vnet-spoke2` の VM へ通信させ、かつ全パケットを必ず Azure Firewall で検査したい。必要な構成はどれか。",
      choices: [
        "`vnet-spoke1` と `vnet-spoke2` の両サブネットへルートテーブルを関連付け、宛先 `10.2.0.0/16`（および `10.1.0.0/16`、または `0.0.0.0/0`）の次ホップを「仮想アプライアンス（`10.0.1.4`）」とする UDR を設定し、Azure Firewall で許可規則を構成する（必要に応じてピアリングの転送トラフィック許可も有効化）",
        "`vnet-spoke1` と `vnet-spoke2` はハブ経由で自動的に推移通信できるため、UDR は不要である",
        "`vnet-spoke1` と `vnet-spoke2` を直接 VNet ピアリングすれば、自動でハブの Azure Firewall を経由する",
        "Azure Firewall のサブネットにのみ `0.0.0.0/0 -> VirtualAppliance` を設定すればスポーク間通信が転送される"
      ],
      correct: 0,
      explanation: "Azure VNet ピアリングは非推移的であるため、スポーク同士がハブの Azure Firewall 経由で通信するには、両スポークのサブネットに次ホップ `VirtualAppliance`（Firewall のプライベート IP）を向ける UDR を設定し、Firewall 側で該当通信を許可する必要がある。なお非対称ルーティングを防ぐため往復両方向のスポークに UDR を設定する。"
    },
    {
      id: "sc-az-az700-nat-gateway-snat",
      termId: "azure-nat-gateway",
      examCodes: ["az700", "az104"],
      domain: "コアネットワークインフラストラクチャの設計と実装",
      prompt: "パブリック IP を持たない多数のバックエンド VM から外部の決済ゲートウェイ API へ同時大量リクエストを送っていたところ、断続的に接続タイムアウトと SNAT ポート枯渇エラーが発生し始めた。さらに決済事業者からは「送信元パブリック IP を固定レンジ（/30 など）に限定して事前申請してほしい」と求められている。最も適切な Azure ネットワーク設計はどれか。",
      choices: [
        "全バックエンド VM に個別の動的パブリック IP を付与する",
        "バックエンドサブネットへパブリック IP プレフィックスを関連付けた Azure NAT Gateway をアタッチする",
        "Azure Bastion サブネット経由で外部 API へ通信させる",
        "Azure Application Gateway を送信プロキシとして配置する"
      ],
      correct: 1,
      explanation: "Azure NAT Gateway はサブネット単位のアウトバウンド接続を担い、1 パブリック IP あたり約 64,512 SNAT ポートを動的確保して SNAT ポート枯渇を防ぐ。パブリック IP プレフィックスを紐づければ予測可能な固定送信元 IP レンジを外部パートナーの許可リストへ登録でき、Azure の既定送信アクセス廃止にも対応する。"
    },
    {
      id: "sc-az-az700-dns-private-resolver",
      termId: "azure-dns-private-resolver",
      examCodes: ["az700", "az305"],
      domain: "コアネットワークインフラストラクチャの設計と実装",
      prompt: "オンプレミスデータセンターとハブ＆スポーク VNet を ExpressRoute で接続している。要件は①オンプレミス端末から Azure のプライベートエンドポイント（`privatelink.database.windows.net`）をプライベート IP へ名前解決したい、②Azure VM からはオンプレミス独自ドメイン（`onprem.corp`）をオンプレミス DNS サーバーへ条件付き転送して名前解決したい、③DNS フォワーダー用 VM の OS 保守は一切行いたくない。最適な設計はどれか。",
      choices: [
        "ハブ VNet に 2 台の Windows Server DNS VM を可用性セットで構築する",
        "Azure パブリック DNS ゾーンへプライベート IP の A レコードを公開登録する",
        "ハブ VNet に Azure DNS Private Resolver をデプロイし、オンプレミス DNS からの転送先としてインバウンドエンドポイントを、オンプレミス `onprem.corp` 向け転送ルールセット用にアウトバウンドエンドポイントを構成する",
        "全オンプレミス端末の `hosts` ファイルを日次バッチで配布する"
      ],
      correct: 2,
      explanation: "Azure DNS Private Resolver は VM 管理不要のフルマネージドハイブリッド DNS 基盤。インバウンドエンドポイントでオンプレミスから Azure プライベート DNS ゾーンの名前解決を受け付け、アウトバウンドエンドポイントと DNS 転送ルールセットで Azure VNet からオンプレミス DNS への条件付き転送を行う。"
    },
    {
      id: "sc-az-az700-expressroute-fastpath-coexist",
      termId: "azure-expressroute",
      examCodes: ["az700"],
      domain: "接続サービスの設計・実装・管理",
      prompt: "本社と東日本ハブ VNet 間の ExpressRoute（10 Gbps）で大容量バックアップと超低遅延データベースレプリケーションを行っており、データパスが ExpressRoute 仮想ネットワークゲートウェイを通過する際の処理ボトルネックを回避したい。さらに ExpressRoute 回線断に備えてインターネット経由の Site-to-Site VPN を自動フェイルオーバー経路として共存させたい。適切な設計はどれか。",
      choices: [
        "ExpressRoute の Microsoft ピアリングを使えば VNet 内 VM へのデータパスがゲートウェイをバイパスする",
        "ExpressRoute と VPN Gateway は同一 VNet に共存できないため、必ず別々のサブスクリプションへ分離する",
        "FastPath を有効化するには Basic SKU の VPN Gateway のみを使用する必要がある",
        "ExpressRoute ゲートウェイを UltraPerformance または ErGw3AZ SKU にして FastPath を有効化し、同一 `GatewaySubnet` に BGP 有効の VPN Gateway を共存構成する（通常時は ExpressRoute 優先、断絶時に BGP で VPN へ自動迂回）"
      ],
      correct: 3,
      explanation: "ExpressRoute FastPath（UltraPerformance / ErGw3AZ 等で対応）はオンプレミスと VNet 内 VM 間のデータプレーン通信がゲートウェイをバイパスすることで高スループット・低遅延を実現する。また ExpressRoute と VPN Gateway は同一 `GatewaySubnet` に共存可能で、両方を BGP 構成すると既定で ExpressRoute が優先され、障害時に VPN へ自動切替される。"
    },
    {
      id: "sc-az-az700-vpn-active-active-bgp",
      termId: "azure-vpn-gateway",
      examCodes: ["az700"],
      domain: "接続サービスの設計・実装・管理",
      prompt: "オンプレミス拠点に 2 台の冗長 VPN ルーター（WAN 回線別）があり、Azure ハブ VNet との間で単一障害点のないアクティブ-アクティブ IPsec VPN トンネルを構築したい。動的経路交換も必須である。Azure VPN Gateway の構成要件として正しいものはどれか。",
      choices: [
        "VpnGw1AZ 以上のルートベース VPN Gateway でアクティブ-アクティブモードを有効化し、2 つのパブリック IP と BGP（ASN および APIPA またはゲートウェイサブネット内 BGP ピア IP）を構成してオンプレミス 2 台とフルメッシュ 4 トンネルを張る",
        "Basic SKU のルートベース VPN Gateway を使い、静的ルートのみで構成する",
        "ポリシーベース VPN Gateway で BGP を有効化する",
        "`GatewaySubnet` に NSG を関連付けて TCP 179（BGP）を明示ブロックする"
      ],
      correct: 0,
      explanation: "アクティブ-アクティブ構成と BGP はルートベース VPN Gateway（VpnGw1/VpnGw1AZ 以上、Basic 非対応）が必要。2 つのゲートウェイインスタンスそれぞれにパブリック IP を割り当て、オンプレミスの 2 台の VPN デバイスと接続することで最大 4 本の IPsec トンネルによる完全冗長化を実現する。また `GatewaySubnet` への NSG 付与はマイクロソフト非推奨。"
    },
    {
      id: "sc-az-az700-virtual-wan-routing-intent",
      termId: "azure-virtual-wan",
      examCodes: ["az700", "az305"],
      domain: "接続サービスの設計・実装・管理",
      prompt: "日本・シンガポール・米国の 3 リージョンに計 30 の VNet と 40 の海外ブランチ拠点（SD-WAN / Site-to-Site VPN・ExpressRoute 混在）を展開している。拠点間およびリージョン間 VNet の Any-to-Any 推移通信を自動化しつつ、すべてのインターネット向け通信およびプライベート拠点間通信を各リージョンの仮想ハブ内 Azure Firewall で強制検査したい。最適なアーキテクチャはどれか。",
      choices: [
        "Azure Virtual WAN Basic を選べば、ExpressRoute とリージョン間ハブ接続および Azure Firewall 統合がすべて無料で使える",
        "Azure Virtual WAN Standard で 3 リージョンに仮想ハブを作成し、各ハブに Azure Firewall を統合した Secured Virtual Hub を構成して「ルーティングインテントとルーティングポリシー」でインターネット・プライベート両トラフィックを Azure Firewall へ誘導する",
        "30 個の VNet 同士を 435 本の手動 VNet ピアリングでフルメッシュ接続し、全ブランチに手動 UDR を配る",
        "Azure Traffic Manager で全ブランチの IPsec トンネルを終端する"
      ],
      correct: 1,
      explanation: "Azure Virtual WAN Standard はハブ間フルメッシュ、VPN/ExpressRoute 間の推移接続（Any-to-Any）、Secured Virtual Hub（Azure Firewall や認定 NVA 統合）をサポートする。ルーティングインテントを有効化すれば、スポーク VNet やブランチに個別の UDR を手動維持することなく、プライベート・インターネット双方の通信を一貫して Firewall 経由へ強制できる。Basic SKU は Site-to-Site VPN のみで推移ルーティング非対応。"
    },
    {
      id: "sc-az-az700-load-balancing-decision",
      termId: "azure-application-gateway",
      examCodes: ["az700", "az305"],
      domain: "アプリケーション配信サービスの設計と実装",
      prompt: "次の 3 つのトラフィック配信要件に対し、最適な Azure 負荷分散サービスを選定したい。要件①：東日本リージョン内の Web アプリで、URL パス（`/images/*` と `/api/*`）によるバックエンド振り分け・TLS 終端・OWASP WAF 保護を行う、要件②：VNet 内の決済エンジン間で超低遅延な非 HTTP（独自 TCP プロトコル）を 3 つの AZ に分散する、要件③：複数リージョンにまたがる非 HTTP（SMTP/独自 UDP）エンドポイントへ DNS ベースで最寄りリージョン応答を返す。正しい組み合わせはどれか。",
      choices: [
        "①Azure Traffic Manager ／ ②Azure Application Gateway ／ ③Azure Front Door",
        "①Azure Load Balancer ／ ②Azure Front Door ／ ③Azure Application Gateway",
        "①Azure Application Gateway（WAF_v2） ／ ②内部 Azure Load Balancer（Standard） ／ ③Azure Traffic Manager",
        "①Azure Front Door ／ ②Azure Traffic Manager ／ ③Azure NAT Gateway"
      ],
      correct: 2,
      explanation: "リージョン内の HTTP/HTTPS L7 パスルーティング・TLS 終端・WAF には Application Gateway（WAF_v2）。VNet 内の非 HTTP（TCP/UDP）超低遅延 L4 分散には内部 Standard Load Balancer。非 HTTP を含むグローバルな DNS ベース振り分けには Azure Traffic Manager が最適（Front Door は HTTP/HTTPS 専用）。"
    },
    {
      id: "sc-az-az700-front-door-vs-appgw-chaining",
      termId: "azure-front-door",
      examCodes: ["az700"],
      domain: "アプリケーション配信サービスの設計と実装",
      prompt: "グローバル公開する Web サービスで、前段に Azure Front Door（WAF 有効）を配置し、東日本リージョンのオリジンとして Azure Application Gateway（パブリックフロントエンド）へ接続している。攻撃者が Front Door の WAF を迂回して Application Gateway のパブリック IP へ直接アクセスすることを防ぐ多層防御策として最も堅牢なものはどれか。",
      choices: [
        "オリジン側の NSG で `Internet` サービスタグを全許可し、ICMP だけを拒否する",
        "Application Gateway のポート番号を 443 から 8443 に変えて URL を秘密にする",
        "Front Door のキャッシュ TTL を 0 秒に設定すればオリジンへの直接アクセスが遮断される",
        "Application Gateway のサブネット NSG で送信元サービスタグ `AzureFrontDoor.Backend` のみを許可し、さらに Application Gateway 側で `X-Azure-FDID` ヘッダー値が自社の Front Door ID と一致するリクエストのみ許可する（または Front Door Premium の Private Link 経由で内部オリジンへ接続する）"
      ],
      correct: 3,
      explanation: "Azure Front Door バイパス防止には、NSG の `AzureFrontDoor.Backend` サービスタグ制限だけでは他テナントの Front Door からのアクセスまで許可してしまうため、`X-Azure-FDID` ヘッダー検証（WAF カスタムルールや書き換え条件）を併用するか、Front Door Premium の Private Link 統合でオリジンのパブリック露出自体を完全排除するのが鉄則。"
    },
    {
      id: "sc-az-az700-private-link-service",
      termId: "azure-private-link",
      examCodes: ["az700"],
      domain: "Azure サービスへのプライベートアクセスの設計と実装",
      prompt: "SaaS ベンダーが自社 VNet 上の内部 Standard Load Balancer 配下で稼働する独自 API を、多数の顧客テナントの VNet へ閉域提供したい。顧客側 VNet と自社 VNet の IP アドレス空間（例：双方 `10.0.0.0/16`）が重複しているケースが多く、VNet ピアリングは利用できない。最適な提供方式はどれか。",
      choices: [
        "自社側内部 Standard Load Balancer の前面に「Azure Private Link サービス（Private Link Service）」を作成し、顧客側 VNet に配置したプライベートエンドポイントから NAT 変換付きで一方向閉域接続させる",
        "顧客全社へ IP アドレス空間を重複しない CIDR へ再設計させてから VNet ピアリングする",
        "全顧客と Site-to-Site VPN を張れば IP 重複があってもそのまま通信できる",
        "ストレージ向けサービスエンドポイントを顧客 VNet に有効化してもらう"
      ],
      correct: 0,
      explanation: "Azure Private Link サービスを自社内部 Standard Load Balancer に紐づけると、NAT サブネットによるソース NAT 変換を通じて IP アドレス空間が重複している顧客 VNet からでもプライベートエンドポイント経由で安全かつ一方向（顧客→提供者）に閉域アクセスを提供できる。"
    },
    {
      id: "sc-az-az700-firewall-rule-processing",
      termId: "azure-firewall",
      examCodes: ["az700", "sc500"],
      domain: "Azure ネットワークセキュリティサービスの設計と実装",
      prompt: "Azure Firewall Policy で以下の 3 つのルールコレクションを定義した。①優先度 200 のネットワーク規則コレクション（`Allow`: 宛先 `10.2.0.0/16` TCP 443）、②優先度 100 のアプリケーション規則コレクション（`Deny`: FQDN `*.example.com` HTTPS）、③優先度 150 の DNAT 規則コレクション（公開 IP の TCP 443 を内部 `10.1.0.10:443` へ変換）。Azure Firewall におけるルール処理優先順の仕様として正しいものはどれか。",
      choices: [
        "優先度番号が最小のアプリケーション規則（100）が最初に評価され、次に DNAT（150）、最後にネットワーク規則（200）が評価される",
        "ルール種別ごとに固定の処理順（DNAT 規則 → ネットワーク規則 → アプリケーション規則）で評価され、ネットワーク規則で一致した通信は後続のアプリケーション規則を評価せずに処理が確定する。したがって優先度番号に関係なくネットワーク規則がアプリケーション規則より先に評価される",
        "すべての規則が並列評価され、最も新しい作成日時の規則だけが適用される",
        "DNAT 規則に一致してもネットワーク規則で明示的な Allow を別途書かなければ必ずドロップされる"
      ],
      correct: 1,
      explanation: "Azure Firewall は優先度番号に関わらず「DNAT 規則 → ネットワーク規則 → アプリケーション規則」の固定順序で評価する（さらに親ポリシー規則が子ポリシー規則より優先、脅威インテリジェンス拒否は最優先）。また DNAT 規則が一致すると対応する暗黙のネットワーク許可が作られ、ネットワーク規則で許可/拒否が決定するとアプリケーション規則は評価されない。AZ-700 / SC-500 の定番引っかけ。"
    },
    {
      id: "sc-az-az700-firewall-premium-idps",
      termId: "azure-firewall",
      examCodes: ["az700", "sc500"],
      domain: "Azure ネットワークセキュリティサービスの設計と実装",
      prompt: "ハブ VNet の Azure Firewall で、スポーク内の業務サーバーから外部への暗号化 HTTPS 通信の中身を復号して悪性ペイロードや既知のマルウェア C2 シグネチャをリアルタイム遮断（IDPS）し、特定 URL パス（`https://example.com/uploads/*`）単位で送信許可を制御したい。必要な SKU と前提設定はどれか。",
      choices: [
        "Azure Firewall Basic に切り替え、ネットワーク規則で URL パスを記述する",
        "Azure Firewall Standard でアプリケーション規則を有効にすれば TLS 復号と IDPS 遮断が自動で動く",
        "Azure Firewall Premium を採用し、Azure Key Vault に格納した中間 CA 証明書をマネージド ID で紐づけて TLS 検査（TLS Inspection）を有効化し、IDPS を「アラートおよび拒否」モードに設定する",
        "NSG に拡張セキュリティオプションを有効化すれば HTTPS ペイロードの IDPS 遮断が可能である"
      ],
      correct: 2,
      explanation: "TLS 検査・IDPS（シグネチャベース侵入検知/防御）・URL フィルタリング（FQDN だけでなくパス単位）は Azure Firewall Premium 固有機能。HTTPS 通信の中身を復号検査するには Key Vault に格納した企業 CA 発行の中間 CA 証明書をマネージド ID 経由で Firewall Policy へ構成し、クライアント側でルート CA を信頼させる必要がある。"
    },
    {
      id: "sc-az-az700-ddos-protection",
      termId: "cloud-ddos-protection",
      examCodes: ["az700", "sc500"],
      domain: "Azure ネットワークセキュリティサービスの設計と実装",
      prompt: "インターネット公開する EC サイトのパブリック IP 群に対し、Azure 基盤標準の無料 DDoS インフラストラクチャ保護だけでは不足する要件が出た。①自社トラフィックの平常時ベースラインを自動学習して適応型チューニングを行いたい、②DDoS 攻撃時の詳細テレメトリ・フローログ・攻撃軽減レポートを Azure Monitor へ出力したい、③攻撃発生時に DDoS 迅速対応チーム（DRR）の支援とコスト保護を受けたい。採用すべき保護プランはどれか。",
      choices: [
        "Azure Advisor のセキュリティ推奨事項の有効化のみで DDoS 迅速対応が自動付帯する",
        "Azure Bastion Standard プランの有効化",
        "NSG の優先度 100 で UDP 全ポートを許可する",
        "Azure DDoS Network Protection（VNet 単位の DDoS 保護プラン）または保護対象が少ない場合は Azure DDoS IP Protection"
      ],
      correct: 3,
      explanation: "Azure の既定無料保護はプラットフォーム全体を守る基本防御のみ。アプリケーション固有の適応型リアルタイムチューニング、攻撃テレメトリ・アラート・軽減ログ、さらに DDoS 迅速対応（DRR）とコスト保護を得るには有償の Azure DDoS Network Protection（複数パブリック IP 向け・DRR とコスト保護含む）や DDoS IP Protection（少数パブリック IP 向け従量課金）を導入する。"
    },
    {
      id: "sc-az-az700-network-watcher-troubleshooting",
      termId: "azure-network-watcher",
      examCodes: ["az700", "az104"],
      domain: "コアネットワークインフラストラクチャの設計と実装",
      prompt: "スポーク VNet 内のアプリ VM（`10.1.2.5`）から別サブネットのデータベース（`10.2.3.10:1433`）へ接続できない障害が発生した。原因を切り分けるため、①NSG ルールによって許可されているか拒否されているか（該当ルール名を含む）を即座に確認する、②UDR・VNet ピアリング・BGP 経路の結果としてパケットがどの次ホップ IP へ転送されるかを確認する、③VNet を流れる実トラフィックの許可/拒否履歴を継続記録して異常通信を可視化する。使用する Azure Network Watcher 機能の正しい組み合わせはどれか。",
      choices: [
        "①IP フロー確認（IP Flow Verify） ／ ②次ホップ（Next Hop） ／ ③VNet フローログ（＋トラフィック分析）",
        "①次ホップ ／ ②パケットキャプチャ ／ ③VPN トラブルシューティング",
        "①接続モニター ／ ②NSG 診断 ／ ③Azure Service Health",
        "①VPN トラブルシューティング ／ ②IP フロー確認 ／ ③Azure Advisor"
      ],
      correct: 0,
      explanation: "Network Watcher の「IP フロー確認」は送信元/宛先 IP・ポート・プロトコルを指定して NSG の許可/拒否と該当ルール名を即時判定する。「次ホップ」は実効ルートテーブル（システムルート・UDR・BGP）から実際の転送先種別と IP を特定する。「VNet フローログ」とトラフィック分析は VNet 単位の通信ログを継続収集・可視化する。"
    }
  ];

  Array.prototype.push.apply(window.IT_STUDY_SCENARIOS, AZURE_INFRA_SCENARIOS);
})();
