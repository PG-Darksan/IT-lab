(function () {
  window.IT_CATALOG_PARTS = window.IT_CATALOG_PARTS || [];
  window.IT_CATALOG_PARTS.push({
    cloud: [
      [
        "azure-app-service",
        "Azure App Service",
        "Azure App Service",
        "intermediate",
        "Webアプリ・REST API・コンテナをフルマネージドで実行し、OS保守やスケーリングを自動化できるAzureのPaaS基盤",
        "App Service Planで計算資源と料金レベルを定義し、デプロイスロットのスワップによる無停止リリースや、VNet統合による閉域バックエンド接続、マネージドID認証を標準装備する",
        "本番スロットとステージングスロットを用意し、事前ウォームアップと動作確認を終えてからスワップすることでダウンタイムなしにWebアプリを更新した",
        "App Service|Web Apps|デプロイスロット|App Service Plan|Azure PaaS"
      ],
      [
        "azure-functions",
        "Azure Functions",
        "Azure Functions",
        "intermediate",
        "HTTP要求・キュー・タイマー・Blob変更などのイベントを契機にコードを実行するAzureのサーバーレスコンピューティング基盤",
        "トリガーと入出力バインディングで周辺サービス連携の定型コードを省き、Flex ConsumptionやPremiumプランでVNet接続やコールドスタート緩和にも対応。Durable Functionsで状態付きワークフローを組める",
        "Blob Storageへの請求書PDFアップロードをトリガーにAzure Functionsを起動し、抽出結果をService Busへ流すイベント駆動パイプラインを構築した",
        "Azure Functions|サーバーレス|Durable Functions|Flex Consumption|FaaS"
      ],
      [
        "azure-container-apps",
        "Azure Container Apps",
        "Azure Container Apps (ACA)",
        "intermediate",
        "Kubernetesのクラスタ運用を意識せずにマイクロサービスやAIバックエンドのコンテナを実行・自動スケールできるサーバーレスコンテナ基盤",
        "KEDAに基づくHTTP負荷・キュー長・CPU連動のゼロスケールと、リビジョン単位のトラフィック分割（カナリアリリース）、Daprサイドカー連携を標準提供する",
        "生成AI推論APIをAzure Container Appsでホストし、夜間は最小レプリカ0へ自動縮小させつつ、Service Busのメッセージ滞留に応じて即座にスケールアウトさせた",
        "Azure Container Apps|ACA|KEDA|Dapr|サーバーレスコンテナ"
      ],
      [
        "azure-aks",
        "Azure Kubernetes Service（AKS）",
        "Azure Kubernetes Service (AKS)",
        "intermediate",
        "コントロールプレーンをMicrosoftが管理し、ノードプール単位でワークロードを柔軟に運用できるマネージドKubernetesサービス",
        "Microsoft Entra IDとAzure RBAC統合、Workload Identityによるシークレットレス認証、Azure CNIネットワーキング、スポット/GPUノードプール、Azure Policyアドオンによる統制を備える",
        "高負荷なマイクロサービス群をAKSの複数可用性ゾーンにまたがるノードプールで運用し、Workload IdentityでKey Vaultから安全に証明書を取得している",
        "AKS|Azure Kubernetes Service|マネージドKubernetes|Azure CNI|Workload Identity"
      ],
      [
        "azure-container-registry",
        "Azure Container Registry（ACR）",
        "Azure Container Registry (ACR)",
        "intermediate",
        "DockerやOCI準拠のコンテナイメージとHelmチャートをプライベート保管・配信するAzureマネージドレジストリ",
        "ACR Tasksでソースコード変更やベースイメージ更新を契機にクラウド上で自動ビルドでき、Premium SKUではジオレプリケーション・プライベートエンドポイント・コンテンツ信頼に対応する",
        "AKSからACRへのイメージ取得に管理者アカウントを無効化し、マネージドIDへAcrPullロールだけを付与してプライベートエンドポイント経由でプルしている",
        "ACR|Azure Container Registry|ACR Tasks|AcrPull|コンテナレジストリ"
      ],
      [
        "azure-vmss",
        "Azure Virtual Machine Scale Sets（VMSS）",
        "Azure Virtual Machine Scale Sets (VMSS)",
        "intermediate",
        "同一構成または混在構成の仮想マシン群を需要に応じて自動増減させ、可用性ゾーン横断で高可用性を確保する基盤",
        "フレキシブルオーケストレーションモードでは通常VMと統合された高可用性・障害ドメイン分散を提供し、CPUやキュー長に基づく自動スケールルールとロードバランサ自動登録を行える",
        "月末の請求処理ピークに合わせてAzure VMSSの自動スケールルールを設定し、3つの可用性ゾーンにVMを自動分散させて処理遅延を防いだ",
        "VMSS|Virtual Machine Scale Sets|仮想マシンスケールセット|自動スケール"
      ],
      [
        "azure-blob-storage-tiers",
        "Azure Blob Storageアクセス層とライフサイクル管理",
        "Azure Blob Storage Access Tiers & Lifecycle Management",
        "intermediate",
        "アクセス頻度に応じてHot・Cool・Cold・Archiveの4階層で保管単価を最適化し、ルールで自動移行・削除するオブジェクトストレージ機能",
        "下位層ほど保管単価が下がる一方、早期削除の最小保持期間（Cool 30日・Cold 90日・Archive 180日）とアクセス料金が増える。Archive層の読み出しにはリハイドレートが必要で、不変性ポリシー（WORM）で改ざん・削除を防げる",
        "監査ログBlobを30日後にCool、90日後にArchiveへ自動移行するライフサイクル管理ポリシーを設定し、法令保管対象には時間ベース不変性ポリシーを適用した",
        "Blob Storage|Hot Cool Cold Archive|ライフサイクル管理|リハイドレート|WORM不変ストレージ"
      ],
      [
        "azure-files-sync",
        "Azure Files / Azure File Sync",
        "Azure Files & Azure File Sync",
        "intermediate",
        "SMB・NFSプロトコルで複数VMやオンプレミスから同時マウントできるフルマネージドファイル共有と、オンプレミスWindows Serverのキャッシュ同期機能",
        "Azure FilesはEntra ID KerberosやAD DS認証でNTFS ACLを保持でき、Azure File Syncのクラウド階層化を使うとアクセス頻度の低い実体データをAzure側へ逃がしてオンプレミス容量を節約できる",
        "老朽化した拠点ファイルサーバーにAzure File Syncを導入し、直近参照ファイルだけをローカルに残すクラウド階層化でストレージ増設コストを抑えた",
        "Azure Files|Azure File Sync|クラウド階層化|SMBファイル共有|マネージドNAS"
      ],
      [
        "azure-storage-sas",
        "Shared Access Signature（SAS）と保存済みアクセスポリシー",
        "Azure Storage SAS & Stored Access Policy",
        "intermediate",
        "ストレージアカウントキーを共有せずに、期限・許可操作・送信元IPを限定してBlob等へ一時アクセスを委任する署名付きURI",
        "Microsoft Entra認証で署名する「ユーザー委任SAS」が最も安全で推奨される。サービスSASに保存済みアクセスポリシーを紐づけると、アカウントキーを再生成せずにSASを即時失効・延長できる",
        "外部パートナーへの一時ファイル配布でアカウントキー共有を禁止し、1時間有効かつ読み取り専用のユーザー委任SASを都度発行して漏洩リスクを抑えた",
        "SAS|Shared Access Signature|ユーザー委任SAS|保存済みアクセスポリシー|Stored Access Policy"
      ],
      [
        "azure-bicep",
        "Azure Bicep / ARMテンプレート",
        "Azure Bicep & ARM Templates",
        "intermediate",
        "Azureリソースの構成を宣言的に記述し、冪等なデプロイと環境再現を実現するAzureネイティブのInfrastructure as Code言語",
        "Bicepは冗長なJSON形式のARMテンプレートを簡潔な構文で記述でき、コンパイル時にARM JSONへ変換される。what-ifで事前差分検証ができ、Deployment Stacksでライフサイクルと削除保護を束ねられる",
        "ネットワークとAKS基盤をBicepモジュール化し、CI/CDパイプラインでaz deployment group what-ifによる変更レビューを経て本番展開している",
        "Bicep|ARMテンプレート|Deployment Stacks|what-if|Azure IaC"
      ],
      [
        "azure-backup-recovery-vault",
        "Azure Backup / Recovery Servicesコンテナー",
        "Azure Backup & Recovery Services Vault",
        "intermediate",
        "Azure VM・SQL・Azure Files・オンプレミスサーバーのバックアップを一元保管し、ランサムウェア対策と長期保持を担うデータ保護基盤",
        "論理削除（Soft Delete）・多要素承認（MUA）・不変コンテナーでバックアップデータの意図的削除や改ざんを阻止し、GRS＋クロスリージョン復元（CRR）で広域災害時も別リージョンへ復元できる",
        "ランサムウェアによるバックアップ破壊を防ぐため、Recovery Servicesコンテナーの論理削除を常時有効化し、不変コンテナーをロックした",
        "Azure Backup|Recovery Services Vault|論理削除|不変コンテナー|クロスリージョン復元"
      ],
      [
        "azure-site-recovery",
        "Azure Site Recovery（ASR）",
        "Azure Site Recovery (ASR)",
        "advanced",
        "Azure VMやオンプレミス物理/仮想サーバーを別リージョンへ継続レプリケーションし、障害時に自動フェイルオーバーするディザスタリカバリ基盤",
        "数分単位のRPOでディスク変更を継続複製し、復旧計画で複数VMの起動順序とスクリプトを自動化できる。本番環境へ影響を与えない隔離VNetでのテストフェイルオーバーにより定期訓練が可能",
        "東日本リージョン停止時に西日本へ1時間以内で切り替えるためAzure Site Recoveryの復旧計画を組み、四半期ごとにテストフェイルオーバーを実施している",
        "ASR|Azure Site Recovery|ディザスタリカバリ|復旧計画|テストフェイルオーバー"
      ],
      [
        "azure-service-bus",
        "Azure Service Bus",
        "Azure Service Bus",
        "intermediate",
        "トランザクション・順序保証・重複検出・デッドレターキューを備えた、業務システム向けのエンタープライズメッセージブローカー",
        "1対1のキューと1対多のトピック/サブスクリプション（SQL/相関フィルター対応）を提供し、セッション機能でFIFO順序処理、Peek-LockとDLQで確実なメッセージ配信を保証する",
        "決済確定後の在庫引当と請求書発行をAzure Service Busトピックで疎結合化し、処理失敗メッセージはデッドレターキューへ隔離して再処理監視している",
        "Azure Service Bus|メッセージブローカー|トピックとサブスクリプション|FIFOセッション|DLQ"
      ],
      [
        "azure-event-grid",
        "Azure Event Grid",
        "Azure Event Grid",
        "intermediate",
        "Blob作成やリソース変更などの離散イベントをプッシュ型で購読先へ低遅延ルーティングするサーバーレスイベントブローカー",
        "CloudEvents標準に対応し、システムトピックやカスタムトピックからイベント種別・サブジェクトでフィルタリングしてFunctions・Webhook・Service Busへ自動配信する（MQTTブローカー機能も提供）",
        "ストレージへの画像登録イベントをAzure Event Gridのシステムトピックで検知し、対象拡張子のみフィルタしてサムネイル生成Functionを起動した",
        "Azure Event Grid|イベントブローカー|CloudEvents|システムトピック|イベント駆動"
      ],
      [
        "azure-event-hubs",
        "Azure Event Hubs",
        "Azure Event Hubs",
        "intermediate",
        "IoT機器やアプリケーションから毎秒数百万件のテレメトリ・ログストリームを取り込む大規模リアルタイムデータストリーミング基盤",
        "パーティション分割とコンシューマーグループで並列読み取りを拡張でき、Capture機能でストリームをそのままBlob/ADLSへ自動保存可能。Apache Kafkaプロトコル互換エンドポイントも備える",
        "全国工場のセンサーデータをAzure Event Hubsへ集約し、リアルタイム異常検知とCapture機能によるADLS Gen2への長期アーカイブを同時に実現した",
        "Azure Event Hubs|イベントハブ|ストリーム取り込み|Event Hubs Capture|Kafka互換"
      ],
      [
        "azure-api-management",
        "Azure API Management（APIM）",
        "Azure API Management (APIM)",
        "intermediate",
        "バックエンドAPIやAIモデルエンドポイントを統合公開し、認証・レート制限・変換・監視を一元制御するフルマネージドAPIゲートウェイ",
        "インバウンド/アウトバウンドXMLポリシーでJWT検証・IP制限・キャッシュ・レスポンス変換を実装できる。AI Gateway機能によりLLMのトークン上限管理・セマンティックキャッシュ・複数エンドポイント間の負荷分散も可能",
        "社内の複数アプリが利用するMicrosoft Foundryエンドポイントの前段にAPIMのAI Gatewayを配置し、アプリごとのトークンレート制限と監査ログ記録を統一した",
        "APIM|Azure API Management|APIゲートウェイ|AI Gateway|トークンレート制限"
      ],
      [
        "azure-app-configuration",
        "Azure App Configuration",
        "Azure App Configuration",
        "intermediate",
        "マイクロサービスやクラウドアプリの設定値と機能フラグを一元管理し、再デプロイなしで動的に反映できる構成管理サービス",
        "ラベルによる環境別（Dev/Prod）上書きやスナップショット、機能フラグによる段階公開に対応し、機密値はKey Vault参照で安全にリンクして非機密設定と分離管理する",
        "新UIの段階ロールアウトにAzure App Configurationの機能フラグを採用し、DB接続文字列などの秘密情報だけはKey Vault参照で分離管理している",
        "Azure App Configuration|機能フラグ|構成管理|Key Vault参照|Feature Flags"
      ],
      [
        "azure-managed-identity",
        "AzureマネージドID",
        "Managed Identities for Azure Resources",
        "intermediate",
        "AzureリソースにMicrosoft Entra ID上の自動管理IDを割り当て、資格情報やシークレットをコードや設定に持たせずAzureサービスへ認証する仕組み",
        "リソースと寿命を共にする「システム割り当て」と、複数リソースで共有できる独立リソースの「ユーザー割り当て」の2種がある。資格情報のローテーションはプラットフォームが完全自動で行う",
        "App Serviceにシステム割り当てマネージドIDを有効化し、Key VaultやStorageへのアクセスをRBACで許可することで接続文字列やアクセスキーを全廃した",
        "Managed Identity|マネージドID|システム割り当て|ユーザー割り当て|シークレットレス認証"
      ],
      [
        "azure-landing-zone",
        "Azureランディングゾーン / Cloud Adoption Framework（CAF）",
        "Azure Landing Zones & Cloud Adoption Framework",
        "advanced",
        "エンタープライズ規模のAzure導入を安全かつ再現性高く拡張するための参照アーキテクチャと導入方法論フレームワーク",
        "管理グループ階層のもとで、ID・接続・管理を担う「プラットフォームランディングゾーン」と業務システム用の「アプリケーションランディングゾーン」をサブスクリプション単位で分離し、ポリシー駆動ガバナンスを徹底する",
        "全社Azure標準基盤をCAFのAzureランディングゾーン設計で整備し、新規事業用サブスクリプション発行時に接続ハブと必須Azure Policyを自動適用している",
        "Azure Landing Zone|CAF|Cloud Adoption Framework|プラットフォームランディングゾーン|サブスクリプション民主化"
      ],
      [
        "azure-resource-locks",
        "Azureリソースロック（CanNotDelete / ReadOnly）",
        "Azure Resource Locks",
        "intermediate",
        "RBAC権限とは独立して、本番リソースの誤削除や意図しない変更を防止する保護ロック機構",
        "`CanNotDelete`は読み取り・変更を許しつつ削除を阻止し、`ReadOnly`は変更系と一部POST操作（ストレージキー一覧取得等）を拒否する。上位スコープのロックは配下へ継承され、所有者でもロック解除なしに削除できない",
        "本番のExpressRoute回線と仮想ネットワークを含むリソースグループにCanNotDeleteロックを適用し、運用スクリプトの誤指定による削除事故を防いでいる",
        "Resource Locks|リソースロック|CanNotDelete|ReadOnly|削除保護"
      ],
      [
        "azure-cost-management-savings",
        "Microsoft Cost Management / Azure Reservations・Savings Plan",
        "Microsoft Cost Management, Reservations & Savings Plans",
        "intermediate",
        "Azure支出の可視化・予算アラート・タグ別コスト配分を行う管理基盤と、利用コミットにより計算料金を大幅割引する購入オプション群",
        "1年・3年の特定リソース予約（Reservations）、複数計算サービスに柔軟適用されるAzure Savings Plan for Compute、既存ライセンスを持ち込むAzureハイブリッド特典（AHB）を組み合わせてTCOを最適化する",
        "常時稼働のWindows Server VM群に3年Azure Savings PlanとAzureハイブリッド特典を併用し、Microsoft Cost Managementの予算アラートで超過を早期検知している",
        "Cost Management|Azure Reservations|Azure Savings Plan|Azureハイブリッド特典|AHB"
      ]
    ],
    network: [
      [
        "azure-vnet-peering-udr",
        "Azure VNetピアリングとユーザー定義ルート（UDR）",
        "Azure VNet Peering & User-Defined Routes (UDR)",
        "intermediate",
        "複数VNetをMicrosoftバックボーン経由で低遅延接続するピアリングと、システム既定経路を上書きしてファイアウォール等へ強制誘導するカスタムルーティング",
        "VNetピアリング自体は非推移的（A-BとB-Cを繋いでもA-C間は直接通信不可）なため、ハブ＆スポーク構成ではハブにAzure Firewall等のNVAを置き、スポークサブネットのUDRで次ホップをNVAへ指定する",
        "ハブVNetのAzure Firewallへ全スポークの通信を集約するため、各スポークサブネットに0.0.0.0/0を次ホップVirtualApplianceへ向けるUDRルートテーブルを関連付けた",
        "VNet Peering|UDR|ユーザー定義ルート|ハブアンドスポーク|ゲートウェイ推移"
      ],
      [
        "azure-nsg-asg",
        "Azure NSGとASG（ネットワーク / アプリケーションセキュリティグループ）",
        "Azure Network Security Group (NSG) & Application Security Group (ASG)",
        "intermediate",
        "サブネットやNIC単位で送信元・宛先IP・ポート・プロトコルの許可/拒否を制御するステートフルL4フィルタと、VMを論理グループ化するタグ機構",
        "NSGは優先度番号が小さいルール（100〜4096）から順に評価し、戻り通信を自動許可する。ASGを使うとIPアドレス直書きの代わりに「Webサーバー群→DBサーバー群」のように役割ベースでNSGルールを簡潔管理できる",
        "フロントエンドとAPI層のVMにそれぞれASGを割り当て、サブネットNSGでASG間のHTTPS通信のみ許可し、既定のVNet内全許可ルールを上書き制限した",
        "NSG|ASG|ネットワークセキュリティグループ|アプリケーションセキュリティグループ|有効なセキュリティ規則"
      ],
      [
        "azure-firewall",
        "Azure Firewall",
        "Azure Firewall",
        "intermediate",
        "ゾーン冗長・自動スケール対応のクラウドネイティブステートフルファイアウォール（L3〜L7フィルタリング・FQDN制御・脅威インテリジェンス）",
        "DNAT→ネットワーク→アプリケーション規則の順で処理し、Firewall Policyで複数リージョンを一元管理できる。Premium SKUではTLS検査・IDPS（侵入検知/防御）・URLフィルタリングにも対応する",
        "ハブVNetにAzure Firewall Premiumを配置し、スポークVMからのインターネット送信を許可済みFQDNのみに制限しつつIDPSをアラート＆拒否モードで稼働させている",
        "Azure Firewall|Firewall Policy|IDPS|TLS検査|FQDNフィルタリング"
      ],
      [
        "azure-front-door",
        "Azure Front Door",
        "Azure Front Door",
        "intermediate",
        "MicrosoftのグローバルAnycastエッジネットワーク上で動作し、CDNキャッシュ・L7グローバル負荷分散・WAF・TLS終端を統合提供する入口基盤",
        "最寄りエッジでTCP/TLSを終端し、分割TCPとバックボーン最適化で応答を高速化する。Premium SKUではAzure Private Link経由でパブリック露出なしのオリジン（App Service・内部LB等）へ安全に接続できる",
        "世界向けECサイトの前段にAzure Front Door PremiumとWAFを配置し、東日本・西日本リージョンの内部バックエンドへPrivate Link経由で低遅延かつ閉域接続した",
        "Azure Front Door|Anycast|グローバルL7負荷分散|Azure CDN|WAFエッジ"
      ],
      [
        "azure-bastion",
        "Azure Bastion",
        "Azure Bastion",
        "intermediate",
        "仮想マシンへパブリックIPを一切付与せずに、Azure PortalやネイティブクライアントからTLS 443経由でRDP/SSH接続できるフルマネージド踏み台",
        "VNet内の専用サブネット（`AzureBastionSubnet`、/26以上推奨）に配置し、ピアリング先のスポークVNet上のVMへもハブから一元接続できる。Standard以上ではネイティブSSH/RDPクライアントや共有リンクに対応する",
        "すべての本番VMからパブリックIPを削除し、ハブVNetに配置したAzure Bastion経由でのみ運用者がRDP/SSH保守できる構成へ統一した",
        "Azure Bastion|AzureBastionSubnet|マネージド踏み台|パブリックIP不要RDP SSH"
      ],
      [
        "azure-vpn-gateway",
        "Azure VPN Gateway",
        "Azure VPN Gateway",
        "intermediate",
        "公衆インターネット上の暗号化トンネル（IPsec/IKEv2・OpenVPN）でオンプレミス拠点やリモート端末とAzure VNetを接続する仮想ネットワークゲートウェイ",
        "専用サブネット（`GatewaySubnet`）に配置し、サイト間（S2S）・ポイント対サイト（P2S）・VNet間接続を提供する。アクティブ-アクティブ構成とBGP動的ルーティングにより高可用性とExpressRouteのバックアップ経路を実現できる",
        "ExpressRoute回線の障害時に備え、同一ハブVNet内にBGP有効のAzure VPN Gatewayを共存構成して自動迂回できるハイブリッド接続を構築した",
        "Azure VPN Gateway|GatewaySubnet|S2S VPN|P2S VPN|IPsec IKEv2"
      ],
      [
        "azure-virtual-wan",
        "Azure Virtual WAN",
        "Azure Virtual WAN (vWAN)",
        "advanced",
        "複数リージョンのブランチ拠点（SD-WAN/VPN）・ExpressRoute・リモートユーザー・Azure VNetをMicrosoftグローバル網で自動メッシュ接続する統合ネットワーク基盤",
        "Standard SKUでは仮想ハブ間の推移ルーティング（Any-to-Any）を自動提供し、仮想ハブ内にAzure Firewallを組み込んだ「Secured Virtual Hub」とルーティングインテントで全通信のセキュリティ検査を簡素化できる",
        "世界50拠点と3リージョンのAzure VNetをAzure Virtual WAN Standardで統合し、拠点間の閉域通信とSecured Virtual Hubでの一元検査を実現した",
        "Virtual WAN|vWAN|Secured Virtual Hub|ルーティングインテント|Any-to-Any"
      ],
      [
        "azure-dns-private-resolver",
        "Azure DNS / Azure DNS Private Resolver",
        "Azure DNS & Azure DNS Private Resolver",
        "intermediate",
        "Azureのパブリック・プライベートDNSゾーンをホストする高可用性DNS基盤と、オンプレミスとVNet間で条件付き転送を行うフルマネージドDNSリゾルバー",
        "プライベートDNSゾーンをVNetリンクするとPrivate EndpointのFQDNをプライベートIPへ解決できる。DNS Private Resolverのインバウンド/アウトバウンドエンドポイントにより、VMベースのDNSフォワーダーを運用せずにハイブリッド名前解決が完結する",
        "オンプレミスDNSからAzureプライベートエンドポイントの名前を解決するため、ハブVNetにAzure DNS Private Resolverのインバウンドエンドポイントを配置した",
        "Azure DNS|プライベートDNSゾーン|DNS Private Resolver|条件付き転送|ハイブリッドDNS"
      ],
      [
        "azure-service-endpoint-vs-private-endpoint",
        "サービスエンドポイントとプライベートエンドポイントの違い",
        "VNet Service Endpoints vs Azure Private Endpoints",
        "intermediate",
        "VNetからAzure PaaSへ安全に接続する2方式の比較。最適化ルートでパブリックIP宛て通信するサービスエンドポイントと、VNet内に専用プライベートIPを持つプライベートエンドポイント",
        "サービスエンドポイントは無料・設定容易だがオンプレミスから接続不可かつPaaSのパブリックIPが残る。プライベートエンドポイント（Private Link）はVNetのプライベートIPを割り当て、オンプレミスからの到達性確保と特定リソース単位のデータ流出防止を実現する",
        "オンプレミス拠点からも閉域アクセスし特定ストレージアカウント以外への持ち出しを防ぐ要件のため、サービスエンドポイントではなくプライベートエンドポイントを選定した",
        "Service Endpoint|Private Endpoint|サービスエンドポイント|プライベートエンドポイント|データ流出防止"
      ],
      [
        "azure-nat-gateway",
        "Azure NAT Gateway",
        "Azure NAT Gateway",
        "intermediate",
        "プライベートサブネット内のリソースがインターネットへ送信接続する際の送信元パブリックIPを固定し、SNATポート枯渇を解消するマネージドNAT基盤",
        "1つのパブリックIPあたり約64,512のSNATポートを動的に割り当てられ、最大16 IPまたはパブリックIPプレフィックスを関連付け可能。サブネット単位で設定でき、既定送信アクセス廃止後の標準アウトバウンド手段となる",
        "外部決済APIへのIP許可リスト登録と高負荷時のSNATポート枯渇対策として、APIサブネットにパブリックIPプレフィックス付きAzure NAT Gatewayを関連付けた",
        "Azure NAT Gateway|SNATポート枯渇|送信パブリックIP固定|アウトバウンド接続"
      ],
      [
        "azure-network-watcher",
        "Azure Network Watcher",
        "Azure Network Watcher",
        "intermediate",
        "Azure仮想ネットワークの到達性診断・パケットキャプチャ・VNetフローログ・接続監視を統合提供するネットワーク監視・トラブルシューティング基盤",
        "「IPフロー確認」でNSGによる許可/拒否と該当ルールを特定し、「次ホップ」でUDRやBGPによる実効経路を検証できる。VNetフローログとトラフィック分析で異常通信を可視化する",
        "スポークVMから外部APIへ疎通できない障害で、Network Watcherの次ホップとIPフロー確認を実行し、UDRの経路誤りとNSG拒否ルールを数分で特定した",
        "Network Watcher|IPフロー確認|次ホップ|VNetフローログ|接続モニター"
      ]
    ],
    security: [
      [
        "microsoft-entra-pim",
        "Microsoft Entra PIM（Privileged Identity Management）",
        "Microsoft Entra Privileged Identity Management (PIM)",
        "intermediate",
        "EntraロールやAzure RBAC特権ロールの常時割り当てを排除し、必要時のみ承認とMFAを経て時限昇格させるJust-In-Time（JIT）特権管理機能",
        "ユーザーを「アクティブ」ではなく「対象（Eligible）」として登録し、理由入力・MFA・承認者レビューを経て最大数時間だけ特権を有効化する。アクセスレビューと監査ログで特権の棚卸しも自動化できる",
        "本番サブスクリプションの所有者ロール常時付与を廃止し、Entra PIMで障害対応時のみチケット番号入力と上長承認を経て2時間だけ昇格できる運用へ切り替えた",
        "Entra PIM|Privileged Identity Management|JITアクセス|特権ID管理|Eligible割り当て"
      ],
      [
        "microsoft-entra-conditional-access",
        "Microsoft Entra条件付きアクセス",
        "Microsoft Entra Conditional Access",
        "intermediate",
        "ユーザー・場所・デバイス準拠状態・アプリ・サインインリスク等のシグナルを評価し、アクセス許可・MFA要求・ブロックを動的に強制するゼロトラストエンジン",
        "「もし（条件）〜ならば（制御）」のポリシーで、未管理端末からのアクセス遮断や高リスクサインイン時のパスワード変更要求、継続的アクセス評価（CAE）によるトークン即時失効を実現する。緊急アクセス（ブレイクグラス）アカウントの除外設計が不可欠",
        "全管理者ロールに対し、Intune準拠デバイスかつフィッシング耐性MFAでのサインインを必須とする条件付きアクセスポリシーを適用した",
        "Conditional Access|条件付きアクセス|ゼロトラスト|CAE|ブレイクグラスアカウント"
      ],
      [
        "microsoft-entra-id-protection",
        "Microsoft Entra ID Protection",
        "Microsoft Entra ID Protection",
        "intermediate",
        "異常な場所からの移動・匿名IP・資格情報漏洩などのサインインリスクとユーザーリスクを機械学習で検知し、自動修復するID脅威対策機能",
        "リスクレベル（低・中・高）を算出して条件付きアクセスと連動し、中以上のサインインリスクならMFAを要求、高ユーザーリスクなら安全なパスワード変更やブロックを自動実行してアカウント乗っ取りを防ぐ",
        "ダークウェブ流出パスワードと一致した社員アカウントをEntra ID Protectionが高ユーザーリスクとして自動検知し、条件付きアクセスで即座にサインインを遮断した",
        "Entra ID Protection|サインインリスク|ユーザーリスク|リスクベース認証|ID脅威検知"
      ],
      [
        "microsoft-entra-private-access",
        "Microsoft Entra Global Secure Access（Private Access / Internet Access）",
        "Microsoft Entra Global Secure Access (Private Access / Internet Access)",
        "advanced",
        "ゼロトラストネットワークアクセス（ZTNA）とセキュアWebゲートウェイをEntra IDに統合し、VPNなしで社内・クラウド・インターネット接続を保護するSSE基盤",
        "Entra Private Accessはプライベートネットワークコネクタ経由でオンプレミスやVNet内の個別アプリ単位に条件付きアクセスとMFAを適用でき、従来の全ネットワーク到達可能なVPNより横移動リスクを大幅に抑える",
        "社内ERPへのリモート接続を従来型VPNからMicrosoft Entra Private Accessへ移行し、アプリ単位の最小権限と端末準拠チェックを強制した",
        "Entra Private Access|Global Secure Access|ZTNA|SSE|VPNレスアクセス"
      ],
      [
        "microsoft-defender-for-cloud",
        "Microsoft Defender for Cloud",
        "Microsoft Defender for Cloud",
        "intermediate",
        "Azure・AWS・GCP・オンプレミスのセキュリティ態勢管理（CSPM）とワークロード脅威保護（CWP）を統合提供するCNAPP基盤",
        "Microsoft Cloud Security Benchmark（MCSB）に基づくセキュアスコアと攻撃パス分析で設定不備を優先順位付けし、Defender for Servers/Containers/Storage/SQL/AIなどのプランでランタイム脅威を検知する",
        "Defender for Cloudのセキュアスコアと攻撃パス分析でインターネット露出VMと過剰権限の連鎖を発見し、Defender for ContainersとAI Servicesを有効化して保護を強化した",
        "Defender for Cloud|CSPM|CWP|CNAPP|セキュアスコア|MCSB"
      ],
      [
        "microsoft-sentinel",
        "Microsoft Sentinel",
        "Microsoft Sentinel",
        "intermediate",
        "Log Analyticsワークスペース上に構築され、マルチクラウド・オンプレミスの膨大なセキュリティログを収集・相関分析・自動対応するクラウドネイティブSIEM/SOAR",
        "データコネクタでEntra・Defender・Azure・他社機器ログを取り込み、KQLベースの分析ルールでインシデントを生成。Logic Appsベースのプレイブックでアカウント無効化やIP遮断を自動実行する",
        "Entra IDとAzure FirewallのログをMicrosoft Sentinelへ連携し、総当たり攻撃後の成功サインインをKQL分析ルールで検知してLogic Appsプレイブックで自動遮断した",
        "Microsoft Sentinel|SIEM|SOAR|KQLハンティング|プレイブック|Logic Apps"
      ],
      [
        "microsoft-defender-xdr",
        "Microsoft Defender XDR",
        "Microsoft Defender XDR",
        "intermediate",
        "エンドポイント・ID・メール・クラウドアプリ・AIエージェントのシグナルを横断相関し、単一インシデントとして自動調査・攻撃中断を行う統合XDR基盤",
        "Defender for Endpoint・Identity・Office 365・Cloud Appsの個別アラートを攻撃チェーンとして統合し、ランサムウェアやBECの進行を検知すると感染端末の隔離やユーザー無効化を自動実行する",
        "フィッシングメール開封から不審なPowerShell実行・横移動までの一連の兆候をMicrosoft Defender XDRが1つのインシデントに統合し、自動攻撃中断で被害拡大を食い止めた",
        "Defender XDR|統合XDR|自動攻撃中断|Defender for Endpoint|Defender for Cloud Apps"
      ],
      [
        "microsoft-purview",
        "Microsoft Purview",
        "Microsoft Purview",
        "intermediate",
        "機密データの分類・暗号化・情報漏洩防止（DLP）・データガバナンス・インサイダーリスク・AI向けDSPMを一元提供するコンプライアンス＆データ保護スイート",
        "秘密度ラベルによる自動保護、DLPポリシーによる社外共有・生成AIプロンプトへの機密貼付の抑止、コンプライアンスマネージャーによる規制評価、Data Security Posture Management（DSPM）for AIによる過剰共有可視化を行う",
        "Microsoft PurviewのDSPM for AIでSharePoint上の過剰共有ファイルを特定して秘密度ラベルを適用し、DLPポリシーで機密情報の外部AI送信をブロックした",
        "Microsoft Purview|秘密度ラベル|DLP|DSPM for AI|コンプライアンスマネージャー"
      ],
      [
        "microsoft-security-copilot",
        "Microsoft Security Copilot",
        "Microsoft Security Copilot",
        "advanced",
        "Microsoftの脅威インテリジェンスと組織のセキュリティ製品群を連携し、生成AIでインシデント要約・KQL生成・悪性スクリプト解析・対応支援を行うセキュリティAI基盤",
        "Microsoft Sentinel・Defender XDR・Entra・Intune・Purviewのプラグインを通じて最新コンテキストを参照し、アナリストの自然言語指示から調査手順やハンティングクエリを生成してMTTRを短縮する",
        "重大アラート発生時にMicrosoft Security Copilotで影響範囲の要約と悪性PowerShellスクリプトのデコード、さらにSentinel用のKQLハンティングクエリを数秒で生成した",
        "Security Copilot|Microsoft Security Copilot|セキュリティ生成AI|KQL自動生成|SOC支援"
      ]
    ],
    database: [
      [
        "azure-sql-deployment-options",
        "Azure SQL展開モデル（SQL Database / Managed Instance / SQL on VM）",
        "Azure SQL Deployment Options",
        "intermediate",
        "用途・互換性・運用負荷に応じて選べる3つのAzure SQLホスティング形態（完全PaaSのSQL Database、高互換PaaSのManaged Instance、完全制御IaaSのSQL on VM）",
        "SQL Databaseは単一DB/エラスティックプール/サーバーレス/ハイパースケールで新規クラウドアプリに最適。Managed InstanceはSQL ServerエージェントやクロスDBクエリなどオンプレミス互換性が高くリフト＆シフト向き。SQL on VMはOSレベル制御が必要なレガシー資産向け",
        "SQL Serverエージェントと複数DB間トランザクションを使う既存基幹DBのPaaS移行にAzure SQL Managed Instanceを選び、新規マイクロサービスにはAzure SQL Databaseを採用した",
        "Azure SQL Database|Azure SQL Managed Instance|SQL Server on Azure VM|ハイパースケール|エラスティックプール"
      ],
      [
        "azure-sql-ha-dr",
        "Azure SQL高可用性とディザスタリカバリ",
        "Azure SQL High Availability & Disaster Recovery",
        "advanced",
        "Azure SQL DatabaseやManaged Instanceで自動バックアップ・ポイントインタイムリストア（PITR）・ゾーン冗長・リージョン間フェイルオーバーを実現する保護機能群",
        "アクティブgeoレプリケーションは単一DBを最大4リージョンへ非同期複製し読み取りオフロードも可能。フェイルオーバーグループは複数DBのグループ単位で自動フェイルオーバーと接続文字列変更不要のリスナーエンドポイントを提供する",
        "複数DBが連携する注文システムの広域災害対策としてAzure SQLフェイルオーバーグループを構成し、アプリ側の接続先書き換えなしで西日本リージョンへ自動切替できるようにした",
        "アクティブgeoレプリケーション|フェイルオーバーグループ|PITR|Azure SQL高可用性|ゾーン冗長SQL"
      ],
      [
        "azure-database-postgresql",
        "Azure Database for PostgreSQL Flexible Server",
        "Azure Database for PostgreSQL Flexible Server",
        "intermediate",
        "高可用性・自動バックアップ・柔軟な保守ウィンドウ・バースト構成を備えたマネージドPostgreSQLであり、pgvector拡張によるAIベクトル検索基盤としても活用される",
        "同一ゾーンまたはゾーン冗長HAによる自動フェイルオーバー、プライベートアクセス（VNet統合/Private Link）、Entra ID認証、さらに`pgvector`や`azure_ai`拡張でリレーショナルデータと埋め込みベクトルを統合検索できる",
        "RAGアプリの商品マスタと埋め込みベクトルをAzure Database for PostgreSQL Flexible Server（pgvector有効）に統合保存し、ハイブリッド絞り込み検索を単一DBで完結させた",
        "Azure Database for PostgreSQL|Flexible Server|pgvector|azure_ai拡張|マネージドPostgreSQL"
      ],
      [
        "azure-managed-redis",
        "Azure Managed Redis",
        "Azure Managed Redis",
        "intermediate",
        "Redis Stack機能（JSON・検索・ベクトルインデックス等）を備えたフルマネージドインメモリデータストアであり、高速キャッシュやAIアプリのセマンティックキャッシュに利用される",
        "キャッシュアサイドパターンでDB負荷と応答遅延を劇的に抑えるほか、ベクトル類似度検索モジュールにより過去の類似LLM質問の応答を再利用するセマンティックキャッシュやエージェントの短期記憶ストアとして機能する",
        "問い合わせチャットボットにAzure Managed Redisのセマンティックキャッシュを導入し、類似質問へのLLM呼び出し回数を削減して応答速度と推論コストを改善した",
        "Azure Managed Redis|Azure Cache for Redis|セマンティックキャッシュ|インメモリキャッシュ|Redisベクトル検索"
      ]
    ],
    data: [
      [
        "microsoft-fabric",
        "Microsoft Fabric",
        "Microsoft Fabric",
        "intermediate",
        "データ移動・エンジニアリング・データウェアハウス・リアルタイム分析・データサイエンス・Power BIを単一SaaSとOneLake上に統合したエンドツーエンド分析基盤",
        "全ワークロードが組織単一のデータレイク「OneLake」上のオープン形式（Delta Parquet）を共有し、ショートカット機能でデータを複製せずにADLS Gen2やS3の外部データを横断分析・Direct Lakeで高速BI可視化できる",
        "別々に管理していたETL・DWH・Power BIをMicrosoft Fabricへ統合し、OneLakeショートカットで既存ADLS Gen2データを複製せずにDirect Lakeレポートを公開した",
        "Microsoft Fabric|OneLake|Direct Lake|Fabric Lakehouse|統合分析SaaS"
      ],
      [
        "azure-data-factory",
        "Azure Data Factory（ADF）",
        "Azure Data Factory (ADF)",
        "intermediate",
        "オンプレミスやマルチクラウドの多様なデータソースからデータを収集・変換・ロードするサーバーレスETL/ELTデータ統合オーケストレーションサービス",
        "リンクサービス・データセット・パイプライン・アクティビティで構成し、オンプレミス閉域データ取得にはセルフホステッド統合ランタイム（SHIR）を使用。マッピングデータフローでノーコードのSpark分散変換も行える",
        "社内ERPと外部SaaSの売上データをAzure Data Factoryのセルフホステッド統合ランタイム経由で毎晩取り込み、ADLS Gen2へELT変換して格納している",
        "ADF|Azure Data Factory|統合ランタイム|SHIR|データパイプライン"
      ],
      [
        "azure-data-lake-storage",
        "Azure Data Lake Storage Gen2（ADLS Gen2）",
        "Azure Data Lake Storage Gen2 (ADLS Gen2)",
        "intermediate",
        "Azure Blob Storageの低コスト・高耐久性と階層型名前空間（ディレクトリ構造・原子リネーム・POSIX ACL）を融合した大規模分析用データレイク基盤",
        "ストレージアカウント作成時に階層型名前空間を有効化して構築する。ディレクトリ単位のきめ細かいPOSIXアクセス制御と高速なフォルダリネームにより、Spark・Databricks・Fabric・Synapseの分析性能を最適化する",
        "メダリオンアーキテクチャのBronze/Silver/Gold層をADLS Gen2上に構築し、ディレクトリごとのPOSIX ACLで部門別に参照できるデータ領域を厳密に制御した",
        "ADLS Gen2|Azure Data Lake Storage|階層型名前空間|POSIX ACL|データレイク"
      ]
    ],
    ai: [
      [
        "microsoft-foundry",
        "Microsoft Foundry（旧Azure AI Foundry）",
        "Microsoft Foundry (formerly Azure AI Foundry)",
        "intermediate",
        "Azure OpenAIや多様なオープン/商用モデル、AIエージェント構築、プロンプト評価、ガードレール、監視を一元提供するMicrosoftの統合AI開発プラットフォーム",
        "プロジェクト単位でモデルデプロイ・データ接続・Agent Service（ツール呼び出し・MCP・グラウンディング）・自動評価・トレース・Content Safetyを管理でき、SDKとREST APIから本番アプリへシームレスに組み込める",
        "社内問い合わせエージェントをMicrosoft Foundryプロジェクトで構築し、モデル比較評価とガードレール適用、Application Insights連携によるトークン・応答品質監視を一元化した",
        "Microsoft Foundry|Azure AI Foundry|AI Studio|Foundry Agent Service|モデルカタログ"
      ],
      [
        "azure-ai-search",
        "Azure AI Search",
        "Azure AI Search",
        "intermediate",
        "全文検索（BM25）・ベクトル検索・セマンティックランカーを組み合わせ、社内文書から高精度な根拠を取得してRAGのグラウンディングを支える検索基盤",
        "インデクサーとスキルセットでBlobやSharePoint文書からOCR・チャンク分割・埋め込み生成を自動パイプライン化し、ハイブリッド検索＋セマンティックリランキングでLLMのハルシネーションを大幅に抑える",
        "社内規定PDFをAzure AI Searchのスキルセットで自動ベクトル化し、ハイブリッド検索とセマンティックランカーでMicrosoft Foundryエージェントの回答根拠精度を高めた",
        "Azure AI Search|ハイブリッド検索|セマンティックランカー|インデクサー|RAGグラウンディング"
      ],
      [
        "azure-ai-document-intelligence",
        "Azure AI Document Intelligence",
        "Azure AI Document Intelligence",
        "intermediate",
        "請求書・領収書・契約書・身分証などの非構造化ドキュメントからテキスト・表・キー値ペアを構造化JSONとして高精度抽出するAIサービス",
        "Read/Layoutモデルによる汎用文書構造解析、請求書や名刺向けの事前構築モデル、さらに自社独自帳票に最適化したカスタム抽出・カスタム分類モデルを使い分けられる",
        "取引先ごとに書式が異なるPDF請求書の処理をAzure AI Document Intelligenceの事前構築請求書モデルとカスタムモデルで自動化し、会計システム入力工数を8割削減した",
        "Document Intelligence|Form Recognizer|帳票OCR|事前構築モデル|カスタム抽出モデル"
      ],
      [
        "azure-ai-language-speech",
        "Azure AI Language / Azure AI Speech",
        "Azure AI Language & Azure AI Speech",
        "intermediate",
        "テキストの感情分析・固有表現抽出（NER）・PII検出・意図理解（CLU）を担うLanguageと、音声認識（STT）・音声合成（TTS）・音声翻訳を担うSpeechのAIサービス群",
        "事前学習済みAPIで即座に多言語要約や個人情報マスキング・カスタム質問応答を実装でき、Speechサービスではカスタム音声モデルや話者ダイアライゼーションで業務特有の専門用語や通話記録も高精度に処理できる",
        "コールセンターの通話音声をAzure AI Speechでリアルタイム文字起こしし、Azure AI LanguageのPII検出で顧客個人情報を自動マスクしてから感情分析を行っている",
        "Azure AI Language|Azure AI Speech|NER|PII検出|CLU|STT TTS"
      ],
      [
        "azure-ai-vision",
        "Azure AI Vision",
        "Azure AI Vision",
        "intermediate",
        "画像からのキャプション生成・タグ付け・物体検出・OCR文字読み取り・空間分析・カスタム画像分類を提供するコンピュータビジョンAIサービス",
        "Image Analysis 4.0のRead OCRで手書き・印刷文字を高精度抽出し、Custom Visionやカスタムモデルで製品外観検査などの独自分類・物体検出を構築できる。顔認識（Face API）の特定機能は責任あるAI方針により制限付きアクセスとなる",
        "倉庫の入庫検品カメラ映像をAzure AI VisionのOCRとカスタム物体検出モデルで解析し、ラベル文字と梱包破損をリアルタイム自動判定している",
        "Azure AI Vision|Computer Vision|Custom Vision|Read OCR|画像認識"
      ],
      [
        "azure-ai-content-safety",
        "Azure AI Content Safety",
        "Azure AI Content Safety",
        "intermediate",
        "生成AIの入出力に含まれる有害表現・直接/間接プロンプトインジェクション・根拠のない生成（グラウンディング逸脱）を自動検知・遮断するAI安全ガードレール",
        "ヘイト・暴力・性的・自傷の4カテゴリを重要度レベルで判定するコンテンツフィルターに加え、Prompt Shieldsでジェイルブレイクや外部文書経由の間接攻撃を検知し、Groundedness Detectionでハルシネーションを検出する",
        "顧客向けRAGチャットにAzure AI Content SafetyのPrompt ShieldsとGroundedness Detectionを組み込み、検索文書内の悪意ある指示によるプロンプト乗っ取りと根拠外回答を防いだ",
        "Azure AI Content Safety|Prompt Shields|プロンプトシールド|Groundedness Detection|AIガードレール"
      ]
    ]
  });
})();
