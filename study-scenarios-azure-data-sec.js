(function () {
  "use strict";

  window.IT_STUDY_SCENARIOS = window.IT_STUDY_SCENARIOS || [];

  var AZURE_DATA_SEC_SCENARIOS = [
    // =========================================================================
    // 1. Azure Data Fundamentals（dp900：12問）
    // =========================================================================
    {
      id: "sc-az-dp900-oltp-vs-olap",
      termId: "oltp-vs-olap",
      examCodes: ["dp900"],
      domain: "コアデータ概念の説明",
      prompt: "EC 企業では 2 種類のデータワークロードを設計している。ワークロード A：数万人の顧客からの同時注文・在庫減算・決済記録をミリ秒単位で整合性（ACID）を守りながら高頻度更新する。ワークロード B：過去 5 年分の数億件の売上履歴を地域・カテゴリ・月別で高速集計し経営レポートへ出力する。ワークロード A と B に該当する処理種別と設計方針の組み合わせはどれか。",
      choices: [
        "A：OLTP（高度に正規化・行指向・トランザクション最適化） ／ B：OLAP（スタースキーマ等・列指向・大規模集計最適化）",
        "A：OLAP（非正規化・列指向） ／ B：OLTP（正規化・行指向）",
        "A：バッチ ETL のみ ／ B：単一キー値キャッシュのみ",
        "A：ストリーム処理のみ ／ B：非構造化ファイル共有のみ"
      ],
      correct: 0,
      explanation: "同時多数の短い読み書きトランザクションを ACID 整合性で処理するのが OLTP（正規化・行指向）。過去履歴の大量データに対する集計・多次元分析に最適化するのが OLAP（スタースキーマ等のディメンションモデリング・列指向ストレージ）。"
    },
    {
      id: "sc-az-dp900-data-roles",
      termId: "data-pipeline",
      examCodes: ["dp900"],
      domain: "コアデータ概念の説明",
      prompt: "データ活用組織で次の 3 名の役割を明確にしたい。①バックアップ・復元・権限管理・インデックス最適化などデータベースの日常稼働と性能を維持する、②データパイプライン（ETL/ELT）・データレイク・データウェアハウスを構築して分析用データを整備する、③Power BI 等でデータモデルと可視化ダッシュボードを作成して業務の意思決定を支援する。①〜③に対応する代表的なデータ職種の組み合わせはどれか。",
      choices: [
        "①データアナリスト ／ ②データベース管理者（DBA） ／ ③データエンジニア",
        "①データベース管理者（DBA） ／ ②データエンジニア ／ ③データアナリスト",
        "①データエンジニア ／ ②データアナリスト ／ ③データベース管理者（DBA）",
        "①ネットワークエンジニア ／ ②UI デザイナー ／ ③データベース管理者（DBA）"
      ],
      correct: 1,
      explanation: "DB の稼働監視・バックアップ・セキュリティ・チューニングを担うのがデータベース管理者（DBA）。取り込み・変換パイプラインとデータ基盤を構築するのがデータエンジニア。整備済みデータを可視化・分析してビジネスインサイトを導くのがデータアナリスト。"
    },
    {
      id: "sc-az-dp900-structured-semi-unstructured",
      termId: "schema-on-read-vs-write",
      examCodes: ["dp900"],
      domain: "コアデータ概念の説明",
      prompt: "ある企業は 3 種類のデータを Azure へ格納する。①固定スキーマの表形式で表される会計仕訳データ、②属性がレコードごとに異なり得る入れ子構造の JSON 製品カタログ、③監視カメラの MP4 動画とスキャン PDF 書類。①〜③のデータ分類と代表的な Azure 格納先の組み合わせとして最も適切なものはどれか。",
      choices: [
        "①半構造化データ（Blob Archive） ／ ②非構造化データ（Azure SQL Database） ／ ③構造化データ（Azure Table Storage）",
        "①非構造化データ（Azure Files） ／ ②構造化データ（Azure Queue Storage） ／ ③半構造化データ（Azure SQL）",
        "①構造化データ（Azure SQL Database） ／ ②半構造化データ（Azure Cosmos DB for NoSQL） ／ ③非構造化データ（Azure Blob Storage）",
        "①〜③すべてを Azure Queue Storage に格納する"
      ],
      correct: 2,
      explanation: "厳密な列定義（スキーマ）を持つ表データは構造化データ（Azure SQL 等）、JSON/XML のようにタグやキー構造を持つが柔軟に項目を変えられるデータは半構造化データ（Cosmos DB 等）、動画・画像・PDF 等のバイナリは非構造化データ（Azure Blob Storage 等）。"
    },
    {
      id: "sc-az-dp900-sql-ddl-dml-dcl",
      termId: "sql-command-categories",
      examCodes: ["dp900"],
      domain: "Azure 上のリレーショナルデータの考慮事項",
      prompt: "Azure SQL Database を操作する SQL 文の分類（DDL・DML・DCL）について、①テーブル構造を作成・変更する `CREATE TABLE` / `ALTER TABLE`、②行データを参照・追加・更新・削除する `SELECT` / `INSERT` / `UPDATE` / `DELETE`、③ユーザーへのアクセス権を付与・剥奪する `GRANT` / `REVOKE`。①〜③の正しい分類の組み合わせはどれか。",
      choices: [
        "①DML ／ ②DCL ／ ③DDL",
        "①DCL ／ ②DDL ／ ③DML",
        "①DDL ／ ②DCL ／ ③DML",
        "①DDL（データ定義言語） ／ ②DML（データ操作言語） ／ ③DCL（データ制御言語）"
      ],
      correct: 3,
      explanation: "スキーマやオブジェクトの定義・変更（`CREATE`・`ALTER`・`DROP`）は DDL、データ行の取得・操作（`SELECT`・`INSERT`・`UPDATE`・`DELETE`）は DML、権限制御（`GRANT`・`DENY`・`REVOKE`）は DCL に分類される。"
    },
    {
      id: "sc-az-dp900-sql-views-indexes",
      termId: "database-index",
      examCodes: ["dp900"],
      domain: "Azure 上のリレーショナルデータの考慮事項",
      prompt: "Azure SQL Database の注文テーブル（1,000 万行）で、`WHERE customer_id = 12345` の検索が遅い。また営業担当者には顧客の電話番号列を隠した仮想的な表だけを参照させたい。それぞれに適用すべきリレーショナル DB オブジェクトとトレードオフの理解として正しいものはどれか。",
      choices: [
        "検索高速化には `customer_id` 列にインデックスを作成する（ただし書き込み時の更新コストと追加ストレージが増える）。列を制限した仮想表の提供にはビュー（View）を作成する",
        "ビューを作成すれば物理的な B-Tree 索引が自動生成され、全列の更新速度も向上する",
        "インデックスを増やすほど `INSERT` と `UPDATE` の書き込み速度も必ず高速化される",
        "ストアドプロシージャを作成すれば主キーや外部キー制約を一切使わずにテーブル結合できる"
      ],
      correct: 0,
      explanation: "インデックスは検索（`SELECT`）のフルテーブルスキャンを防いで高速化する一方、挿入・更新・削除時に索引構造も更新されるため過剰作成は書き込み性能を低下させる。ビューは保存済みクエリに基づく仮想表で、機密列の隠蔽や複雑な結合の抽象化に役立つ。"
    },
    {
      id: "sc-az-dp900-sql-paas-vs-iaas",
      termId: "azure-sql-deployment-options",
      examCodes: ["dp900"],
      domain: "Azure 上のリレーショナルデータの考慮事項",
      prompt: "SQL Server ベースの業務アプリを Azure へ移行する際、①古いサードパーティ製拡張 DLL を Windows OS の特定フォルダへ配置し OS バージョンやパッチ適用タイミングを完全自社管理する必要がある場合と、②新規クラウドアプリで OS 管理・自動バックアップ・自動チューニングをすべて Microsoft へ任せ、複数 DB 間でリソースを共有したい場合。それぞれ最適な Azure SQL 展開オプションはどれか。",
      choices: [
        "①Azure SQL Database 単一 DB ／ ②SQL Server on Azure VM",
        "①SQL Server on Azure Virtual Machines（IaaS） ／ ②Azure SQL Database（エラスティックプール）",
        "①Azure Cosmos DB ／ ②Azure Files",
        "①Azure Database for PostgreSQL ／ ②Azure Data Lake Storage Gen2"
      ],
      correct: 1,
      explanation: "OS や SQL Server バージョン・ファイルシステムレベルの完全制御が不可欠なら IaaS の SQL Server on Azure VM を選ぶ。新規クラウドアプリで運用を完全委譲しつつ利用パターンが異なる複数 DB 間で計算リソースを共有してコスト効率を高めるなら Azure SQL Database のエラスティックプールが最適。"
    },
    {
      id: "sc-az-dp900-storage-adls-files-blob",
      termId: "azure-data-lake-storage",
      examCodes: ["dp900"],
      domain: "Azure 上の非リレーショナルデータの考慮事項",
      prompt: "大規模データ分析基盤向けに、数億個の Parquet ファイルをディレクトリ階層で整理し、フォルダ単位の原子的なリネームや POSIX 互換の細粒度 ACL 制御を行いつつ、Spark や Microsoft Fabric から高スループットで読み書きしたい。最適な Azure ストレージサービスはどれか。",
      choices: [
        "Azure Queue Storage",
        "Azure Table Storage",
        "Azure Data Lake Storage Gen2（階層型名前空間を有効化した Azure Storage）",
        "Azure Managed Disks（Ultra Disk）の単一 VM 接続"
      ],
      correct: 2,
      explanation: "Azure Data Lake Storage Gen2（ADLS Gen2）は Blob Storage の低コスト・高耐久性に「階層型名前空間（真のディレクトリ構造・原子リネーム・POSIX ACL）」を加えた分析最適化ストレージであり、フラットな標準 Blob より大規模並列分析でのディレクトリ操作効率が圧倒的に高い。"
    },
    {
      id: "sc-az-dp900-cosmosdb-apis",
      termId: "cloud-nosql-db",
      examCodes: ["dp900"],
      domain: "Azure 上の非リレーショナルデータの考慮事項",
      prompt: "Azure Cosmos DB は用途に応じて複数の API を選択できる。①新規開発の JSON ドキュメントアプリで SQL 風構文と最新機能をフル活用したい、②既存の MongoDB アプリケーションを最小変更で移行したい、③SNS の友人関係やサプライチェーンのようなノードとエッジの関係性を辿るクエリを実行したい。①〜③に適した Cosmos DB API の組み合わせはどれか。",
      choices: [
        "①API for Apache Cassandra ／ ②API for Table ／ ③API for NoSQL",
        "①API for Apache Gremlin ／ ②API for NoSQL ／ ③API for MongoDB",
        "①API for Table ／ ②API for Gremlin ／ ③API for PostgreSQL",
        "①Azure Cosmos DB for NoSQL ／ ②Azure Cosmos DB for MongoDB ／ ③Azure Cosmos DB for Apache Gremlin"
      ],
      correct: 3,
      explanation: "新規開発で Cosmos DB のネイティブ機能（ベクトル検索・SQL 風クエリ等）を使うなら API for NoSQL。既存 MongoDB 資産の移行なら API for MongoDB。頂点と辺で表現されるグラフデータ走査には Apache Gremlin API（列ファミリは Cassandra、キー値テーブルは Table）を選ぶ。"
    },
    {
      id: "sc-az-dp900-etl-vs-elt-adf",
      termId: "azure-data-factory",
      examCodes: ["dp900"],
      domain: "Azure 上の分析ワークロードの説明",
      prompt: "クラウド時代の大規模データ統合において、従来の ETL よりも ELT（Extract → Load → Transform）パターンが広く採用される理由と、オンプレミスや多種 SaaS から Azure へデータを取り込むオーケストレーションサービスの組み合わせとして最も適切なものはどれか。",
      choices: [
        "ELT はまず生データを安価なデータレイク（ADLS Gen2 / OneLake）へそのままロードし、クラウドの分散計算エンジン（Spark / Fabric / Synapse）のスケールを活用して後から多様な用途向けに変換できる。オーケストレーションには Azure Data Factory（または Fabric Data Factory）を使う",
        "ELT はクラウドへロードする前に必ず担当者のローカル PC で全データを Excel 変換する方式であり、Azure Bastion で実行する",
        "ELT では生データをロード後に即座に削除するため、スキーマ変更時に再変換できなくなる",
        "Azure Data Factory はオンプレミスデータソースからのデータ取り込みに一切対応していない"
      ],
      correct: 0,
      explanation: "ELT はスキーマオンリードとクラウドの弾力的な並列計算力を活かし、未加工データを先にデータレイクへ蓄積してから目的に応じて変換（Bronze → Silver → Gold）できる。取り込みパイプラインのオーケストレーションは Azure Data Factory や Microsoft Fabric の Data Factory が担う。"
    },
    {
      id: "sc-az-dp900-fabric-onelake-medallion",
      termId: "microsoft-fabric",
      examCodes: ["dp900"],
      domain: "Azure 上の分析ワークロードの説明",
      prompt: "Microsoft Fabric の中核アーキテクチャである「OneLake」と「メダリオンアーキテクチャ（Bronze / Silver / Gold）」に関する説明として最も適切なものはどれか。",
      choices: [
        "OneLake は部署ごとに別々の独自形式でデータを複製する分散ファイル共有であり、Power BI からは直接参照できない",
        "OneLake は組織全体で 1 つの論理データレイクとして Delta Parquet 形式を共有し、メダリオンアーキテクチャでは生データを保持する Bronze、クレンジング・結合済みの Silver、BI・AI 集計向けに最適化された Gold の 3 層でデータ品質を段階的に高める",
        "メダリオンアーキテクチャでは Gold 層に生ログをそのまま格納し、Bronze 層に最終 BI 集計表を保存する",
        "Microsoft Fabric はオンプレミス専用ソフトウェアであり、SaaS としては提供されない"
      ],
      correct: 1,
      explanation: "Microsoft Fabric は SaaS 統合分析プラットフォームで、全エンジンが単一の論理レイク「OneLake」（オープンな Delta Parquet 形式）を共有する。メダリオンアーキテクチャは Bronze（生データ）→ Silver（クレンジング・標準化）→ Gold（ビジネス集計・スタースキーマ）と段階的に品質を高める設計手法。"
    },
    {
      id: "sc-az-dp900-streaming-windows",
      termId: "tumbling-sliding-session-window",
      examCodes: ["dp900"],
      domain: "Azure 上の分析ワークロードの説明",
      prompt: "工場の IoT センサーから Azure Event Hubs へ毎秒流れ込む温度イベントをリアルタイム集計している。「過去 10 分間のデータを 10 分ごとに重複も隙間もなく区切り（10:00〜10:10、10:10〜10:20…）、各区間の平均温度を出力したい」。採用すべきストリーミングウィンドウ関数はどれか。",
      choices: [
        "ホッピングウィンドウ（Hopping Window）",
        "スライディングウィンドウ（Sliding Window）",
        "タンブリングウィンドウ（Tumbling Window）",
        "セッションウィンドウ（Session Window）"
      ],
      correct: 2,
      explanation: "タンブリングウィンドウは固定幅で重複もギャップもない連続区間（各イベントが必ず 1 つのウィンドウに属する）を集計する。ホッピングウィンドウは一定間隔で重なりながら前進し、スライディングウィンドウはイベント到達・離脱時に出力、セッションウィンドウは一定時間の無通信で区切る。"
    },
    {
      id: "sc-az-dp900-star-schema-powerbi",
      termId: "star-schema",
      examCodes: ["dp900"],
      domain: "Azure 上の分析ワークロードの説明",
      prompt: "Power BI での高速な売上分析向けにデータウェアハウスをスタースキーマで設計している。「売上金額・販売数量などの数値メジャーと外部キーを持つ中心テーブル」と、「日付・店舗・商品カテゴリなど分析の切り口（フィルタ・グループ化属性）を持つ周辺テーブル」の名称の組み合わせとして正しいものはどれか。",
      choices: [
        "中心：ディメンションテーブル ／ 周辺：ファクトテーブル",
        "中心：正規化マスタテーブル ／ 周辺：トランザクションログテーブル",
        "中心：ビューテーブル ／ 周辺：クラスタ化インデックステーブル",
        "中心：ファクトテーブル（Fact Table） ／ 周辺：ディメンションテーブル（Dimension Table）"
      ],
      correct: 3,
      explanation: "スタースキーマでは、測定したいイベントの数値（売上・数量等）と各ディメンションへのキーを持つ「ファクトテーブル」を中心に置き、日付・商品・顧客・地域などの属性情報を持つ「ディメンションテーブル」を周囲へ 1 対多で結合する。結合段数が少なく BI クエリ性能が高い。"
    },

    // =========================================================================
    // 2. Security, Compliance, and Identity Fundamentals（sc900：12問）
    // =========================================================================
    {
      id: "sc-az-sc900-zero-trust-pillars",
      termId: "zero-trust-architecture",
      examCodes: ["sc900"],
      domain: "セキュリティ・コンプライアンス・ID の概念",
      prompt: "ある企業はゼロトラスト戦略のロードマップを策定している。Microsoft のゼロトラストアーキテクチャを構成する 6 つの柱（ID・デバイス・アプリケーション・データ・インフラストラクチャ・ネットワーク）と基本原則の考え方として正しいものはどれか。",
      choices: [
        "すべてのアクセス要求でユーザー ID・端末健全性・場所・リスクなどの利用可能な全データポイントに基づき毎回明示的に検証し、Just-In-Time と Just-Enough-Access で最小権限に絞り、常に侵害が発生し得る前提でマイクロセグメンテーションとエンドツーエンド暗号化・継続監視を行う",
        "社内ネットワーク境界内にいるデバイスとユーザーは認証なしで常時信頼してよい",
        "データ暗号化だけを実施すれば、ID 保護やエンドポイント管理は省略できる",
        "ゼロトラストはオンプレミス環境には一切適用できず、SaaS 専用モデルである"
      ],
      correct: 0,
      explanation: "ゼロトラストは「ネットワーク境界の内側なら安全」という前提を捨て、「明示的な検証」「最小特権アクセス（JIT/JEA）」「侵害の想定（影響範囲の極小化・暗号化・分析による可視化）」の 3 原則を ID・デバイス・アプリ・データ・インフラ・ネットワークの 6 柱全体へ適用する。"
    },
    {
      id: "sc-az-sc900-shared-responsibility-security",
      termId: "shared-responsibility-model",
      examCodes: ["sc900"],
      domain: "セキュリティ・コンプライアンス・ID の概念",
      prompt: "オンプレミスから SaaS（Microsoft 365）、PaaS（Azure App Service）、IaaS（Azure VM）へ段階移行する際、どのクラウドモデルを採用しても常に顧客側が責任を持ち続ける 3 つのセキュリティ領域はどれか。",
      choices: [
        "物理データセンター・物理ネットワーク・物理ホスト",
        "情報とデータ・デバイス（エンドポイント）・アカウントと ID",
        "ハイパーバイザ・物理ホスト・物理データセンター",
        "オペレーティングシステム・物理ネットワーク・アプリケーションランタイム"
      ],
      correct: 1,
      explanation: "責任共有モデルでは、IaaS・PaaS・SaaS のいずれであっても「情報とデータ」「デバイス（モバイル/PC）」「アカウントと ID」の分類・保護・権限管理責任は常に顧客側に残る。物理層（データセンター・物理ネットワーク・物理ホスト）は常にクラウド事業者の責任。"
    },
    {
      id: "sc-az-sc900-entra-authentication-passwordless",
      termId: "passwordless-auth",
      examCodes: ["sc900"],
      domain: "Microsoft Entra の機能",
      prompt: "フィッシング攻撃によるパスワード窃取被害を根絶するため、Microsoft Entra ID で最もフィッシング耐性の高いパスワードレス認証方式を導入したい。SMS や音声通話による MFA と比較した Microsoft Entra の認証方式として最も安全な選択肢はどれか。",
      choices: [
        "SMS ワンタイムコードのみを全管理者へ強制する",
        "パスワード文字数を 8 文字固定にし、毎月 1 文字だけ変更させる",
        "FIDO2 セキュリティキー（パスキー）や Windows Hello for Business、証明書ベース認証などのフィッシング耐性パスワードレス認証を導入する",
        "すべての社員で共通の管理者パスワードを共有し、MFA を無効化する"
      ],
      correct: 2,
      explanation: "SMS や音声通話は SIM スワップやリアルタイムフィッシング（AiTM）のリスクが残る。公開鍵暗号とオリジンバインドを用いる FIDO2 セキュリティキー／パスキーや Windows Hello for Business、証明書ベース認証は、偽サイトへ認証情報が渡らない「フィッシング耐性 MFA」を提供する。"
    },
    {
      id: "sc-az-sc900-entra-external-id-b2b-b2c",
      termId: "azure-entra-id",
      examCodes: ["sc900"],
      domain: "Microsoft Entra の機能",
      prompt: "取引先パートナー企業の担当者を自社の Microsoft Teams や Azure リソースへ招待し、相手企業自身の既存アカウントで安全に協業させたい（パートナーごとに自社で新しいパスワードを発行・管理したくない）。最適な Microsoft Entra の機能はどれか。",
      choices: [
        "Azure ExpressRoute で全パートナー社員の自宅へ専用線を敷設する",
        "全パートナー社員を自社のオンプレミス Active Directory ドメインコントローラーへローカル作成する",
        "匿名アクセスを全 SharePoint サイトへ開放する",
        "Microsoft Entra 外部 ID の B2B コラボレーション（ゲストユーザー招待）"
      ],
      correct: 3,
      explanation: "Microsoft Entra 外部 ID の B2B コラボレーションを使うと、外部パートナーは自社の ID プロバイダ資格情報のままゲストとしてサインインでき、受け入れ側も条件付きアクセスやアクセスレビューでライフサイクルを安全に統制できる。"
    },
    {
      id: "sc-az-sc900-conditional-access-id-protection",
      termId: "microsoft-entra-id-protection",
      examCodes: ["sc900"],
      domain: "Microsoft Entra の機能",
      prompt: "海外出張を装った不審な匿名 Tor IP からのサインインや、資格情報漏洩リストと一致した社員アカウントを自動検知し、「サインインリスクが中以上なら追加 MFA を強制、ユーザーリスクが高ならパスワード変更またはアクセス遮断」を自動実行したい。連携させる Microsoft Entra 機能の組み合わせはどれか。",
      choices: [
        "Microsoft Entra ID Protection（リスクシグナル検知）＋ Microsoft Entra 条件付きアクセス（リスクベースポリシー強制）",
        "Azure Policy ＋ Azure Resource Locks",
        "Azure DNS ＋ Azure Load Balancer",
        "Microsoft Cost Management ＋ Azure Advisor"
      ],
      correct: 0,
      explanation: "Microsoft Entra ID Protection は不可能移動・匿名 IP・漏洩資格情報などから「サインインリスク」と「ユーザーリスク」を機械学習で判定し、条件付きアクセスポリシーのシグナルとして自動修復（MFA・パスワードリセット・ブロック）を実行する。"
    },
    {
      id: "sc-az-sc900-entra-pim-governance",
      termId: "microsoft-entra-pim",
      examCodes: ["sc900"],
      domain: "Microsoft Entra の機能",
      prompt: "監査法人から「グローバル管理者やサブスクリプション所有者の常時割り当てをゼロにし、作業時だけ理由と上長承認付きで数時間昇格する運用、さらに退職・異動者の不要なグループ所属を四半期ごとに自動棚卸しする仕組みを入れてほしい」と指摘された。採用すべき Microsoft Entra ID ガバナンス機能の組み合わせはどれか。",
      choices: [
        "Azure Storage ライフサイクル管理と Blob スナップショット",
        "Microsoft Entra Privileged Identity Management（PIM）とアクセスレビュー（Access Reviews）",
        "Azure Network Watcher と NSG フローログ",
        "Azure Traffic Manager と Azure CDN"
      ],
      correct: 1,
      explanation: "特権ロールの Just-In-Time（JIT）時限昇格・MFA・承認・監査には Microsoft Entra PIM を使う。さらにグループ所属・アプリ権限・特権ロールの定期的な棚卸しと不要権限の自動剥奪には Microsoft Entra ID ガバナンスのアクセスレビュー（Access Reviews）を組み合わせる。"
    },
    {
      id: "sc-az-sc900-entra-global-secure-access",
      termId: "microsoft-entra-private-access",
      examCodes: ["sc900"],
      domain: "Microsoft Entra の機能",
      prompt: "リモートワーカーが社内データセンターの業務アプリへアクセスする際、従来型 VPN のようにネットワーク全体へ広い接続を許すのではなく、アプリ単位で Microsoft Entra の条件付きアクセス・MFA を強制し VPN なしで安全接続したい。このゼロトラストネットワークアクセス（ZTNA）を提供する Microsoft 製品はどれか。",
      choices: [
        "Azure Site Recovery",
        "Azure Storage Explorer",
        "Microsoft Entra Private Access（Global Secure Access / Microsoft Security Service Edge の一部）",
        "Azure Virtual Machine Scale Sets"
      ],
      correct: 2,
      explanation: "Microsoft Entra Global Secure Access（SSE）に含まれる Microsoft Entra Private Access は、オンプレミスやプライベートネットワーク内のアプリ単位でゼロトラスト制御（条件付きアクセス・MFA・最小権限）を適用できる ZTNA ソリューション。"
    },
    {
      id: "sc-az-sc900-defender-for-cloud-cspm-cwp",
      termId: "microsoft-defender-for-cloud",
      examCodes: ["sc900"],
      domain: "Microsoft セキュリティソリューションの機能",
      prompt: "Azure・AWS・GCP のマルチクラウド環境を運用する企業が、①全クラウドの設定不備（未暗号化ストレージや不要ポート開放等）を継続評価して「セキュアスコア」で可視化・改善したい、②VM・コンテナ・SQL・ストレージに対するランタイムの攻撃兆候を検知してアラートを上げたい。この CSPM と CWP（クラウドワークロード保護）を統合提供するサービスはどれか。",
      choices: [
        "Azure Cost Management",
        "Microsoft Purview eDiscovery",
        "Azure App Configuration",
        "Microsoft Defender for Cloud"
      ],
      correct: 3,
      explanation: "Microsoft Defender for Cloud はマルチクラウド（Azure・AWS・GCP）とハイブリッド環境を対象に、設定態勢を評価する CSPM（セキュアスコア・規制コンプライアンス・攻撃パス分析）と、サーバー/コンテナ/DB/ストレージ/AI への脅威を検知する CWP を一体提供する CNAPP。"
    },
    {
      id: "sc-az-sc900-sentinel-siem-soar",
      termId: "microsoft-sentinel",
      examCodes: ["sc900"],
      domain: "Microsoft セキュリティソリューションの機能",
      prompt: "SOC（セキュリティオペレーションセンター）チームが、Microsoft 365・Entra ID・Azure・AWS・オンプレミスファイアウォールのログを 1 か所へ集約し、KQL で横断的な脅威ハンティングを行い、重大インシデント検知時には自動でアカウント無効化と Teams 通知まで実行したい。このクラウドネイティブ SIEM / SOAR ソリューションはどれか。",
      choices: [
        "Microsoft Sentinel",
        "Azure Advisor",
        "Azure Bastion",
        "Azure Policy"
      ],
      correct: 0,
      explanation: "Microsoft Sentinel はクラウドネイティブな SIEM（セキュリティ情報イベント管理：収集・検知・KQL 調査）と SOAR（Logic Apps プレイブックによる自動オーケストレーション対応）を統合提供するプラットフォーム。"
    },
    {
      id: "sc-az-sc900-defender-xdr-vs-portal",
      termId: "microsoft-defender-xdr",
      examCodes: ["sc900"],
      domain: "Microsoft セキュリティソリューションの機能",
      prompt: "ある社員が標的型フィッシングメールの添付ファイルを開き、PC でマルウェアが実行され、さらに社内 AD アカウントの資格情報窃取と SaaS からの大量ファイル持ち出しへ進行した。メール（Defender for Office 365）・端末（Defender for Endpoint）・ID（Defender for Identity）・クラウドアプリ（Defender for Cloud Apps）の個別アラートを 1 つの攻撃ストーリーへ自動相関し、感染端末の隔離やユーザー無効化で攻撃を自動中断する基盤はどれか。",
      choices: [
        "Azure Traffic Manager",
        "Microsoft Defender XDR",
        "Azure Resource Manager",
        "Azure Virtual WAN"
      ],
      correct: 1,
      explanation: "Microsoft Defender XDR はエンドポイント・メール・ID・クラウドアプリにまたがる複数ドメインのシグナルを単一インシデントへ自動相関し、自動調査・修復および「自動攻撃中断（Automatic Attack Disruption）」で横移動やランサムウェア展開を高速阻止する。"
    },
    {
      id: "sc-az-sc900-purview-labels-dlp",
      termId: "microsoft-purview",
      examCodes: ["sc900"],
      domain: "Microsoft コンプライアンスソリューションの機能",
      prompt: "法務・情報セキュリティ部門が、①社外秘の Word/Excel/PDF ファイルに「極秘」分類と自動暗号化・透かしを埋め込み、外部へ持ち出されても権限のない人は開けないようにしたい、②クレジットカード番号やマイナンバーを含むメール送信や外部チャット貼付をリアルタイムにブロック・警告したい。Microsoft Purview で組み合わせる機能はどれか。",
      choices: [
        "①Microsoft Entra PIM ／ ②Azure Bastion",
        "①Azure DDoS Protection ／ ②Azure NAT Gateway",
        "①秘密度ラベル（Microsoft Purview Information Protection） ／ ②データ損失防止（Microsoft Purview DLP）",
        "①Azure Monitor メトリクス ／ ②Azure Backup"
      ],
      correct: 2,
      explanation: "ファイルやメール自体へ分類・暗号化・権限保護・透かしを付随させるのが Microsoft Purview Information Protection の「秘密度ラベル」。機密情報の不適切な送信・共有・コピー・アップロードをポリシーで検知・ブロックするのが「Microsoft Purview DLP（データ損失防止）」。"
    },
    {
      id: "sc-az-sc900-purview-compliance-insider",
      termId: "microsoft-purview",
      examCodes: ["sc900"],
      domain: "Microsoft コンプライアンスソリューションの機能",
      prompt: "Microsoft Purview のガバナンス・コンプライアンス機能について、①ISO 27001 や GDPR などの規制基準に対する自社の準拠度を「コンプライアンススコア」と改善アクションで管理する機能、②退職予定社員による大量ファイルの異常ダウンロードや機密データ持ち出し兆候をプライバシー保護付きで検知する機能、③法的訴訟対応のため関係者のメールやファイルを改変・削除不可のまま保全・検索する機能。正しい組み合わせはどれか。",
      choices: [
        "①Entra Connect ／ ②Defender for IoT ／ ③Azure Blueprints",
        "①Azure Advisor ／ ②Azure Firewall ／ ③Azure Site Recovery",
        "①Microsoft Sentinel ／ ②Azure Key Vault ／ ③Azure Policy",
        "①コンプライアンスマネージャー ／ ②インサイダーリスク管理（Insider Risk Management） ／ ③電子情報開示（eDiscovery）と訴訟ホールド"
      ],
      correct: 3,
      explanation: "規制要件の進捗管理とコンプライアンススコアは「Microsoft Purview コンプライアンスマネージャー」、退職前大量持ち出し等の内部不正検知は「インサイダーリスク管理」、法的調査向けデータ保全・検索・エクスポートは「eDiscovery（電子情報開示）」が担う。"
    },

    // =========================================================================
    // 3. Cloud and AI Security Engineer Associate（sc500：13問）
    // =========================================================================
    {
      id: "sc-az-sc500-entra-pim-ca-breakglass",
      termId: "microsoft-entra-pim",
      examCodes: ["sc500"],
      domain: "Microsoft Entra ID と Azure Key Vault によるアクセス保護",
      prompt: "本番 Azure 環境の特権管理をゼロトラスト基準へ強化している。要件は①サブスクリプションの「所有者」ロールを常時付与せず、障害対応時のみ 4 時間限定・MFA 必須・セキュリティ担当者承認付きで昇格させる、②管理者アクセスへ条件付きアクセス（フィッシング耐性 MFA＋準拠デバイス）を強制する一方、万一のポリシー誤設定や IdP 障害による全管理者ロックアウトを防ぐ。最適な設計はどれか。",
      choices: [
        "Microsoft Entra PIM で所有者ロールを Eligible（対象）割り当て（MFA・承認・最大 4 時間・チケット理由必須）にし、条件付きアクセス適用と同時に、ポリシー対象外かつ FIDO2 保護・厳重監視された 2 つのクラウド専用緊急アクセス（ブレイクグラス）アカウントを用意する",
        "条件付きアクセスを全ユーザー（緊急アカウント含む）へ例外なく適用し、PIM は使わず全員へ常時所有者ロールを付与する",
        "オンプレミス AD 同期の単一アカウントだけを緊急用に残し、パスワードをメモ帳で共有する",
        "MFA を無効化し、IP アドレス制限だけで管理者アクセスを許可する"
      ],
      correct: 0,
      explanation: "SC-500（旧 AZ-500）の特権設計では、Entra PIM による JIT 昇格と条件付きアクセスによる強固な認証を強制しつつ、ロックアウト防止のためクラウド専用（`.onmicrosoft.com`）・非同期・条件付きアクセス除外・強固なフィッシング耐性認証＋サインイン時即時アラート監視を備えた緊急アクセス（ブレイクグラス）アカウントを最低 2 つ用意するのが鉄則。"
    },
    {
      id: "sc-az-sc500-key-vault-rbac-purge-hsm",
      termId: "azure-key-vault-hsm",
      examCodes: ["sc500"],
      domain: "Microsoft Entra ID と Azure Key Vault によるアクセス保護",
      prompt: "金融規制対応の顧客管理キー（CMK）と本番シークレットを保管する Azure Key Vault を設計している。要件は①古いボールトアクセスポリシーではなく、シークレットや鍵単位の細粒度認可と監査ができる Azure RBAC モデルを採用する、②悪意ある削除や誤削除で暗号鍵が永久消失してデータベースが復号不能になる事故を防ぐ、③FIPS 140-3 Level 3 準拠の単一テナント専用ハードウェア保護が必須である。最適な構成はどれか。",
      choices: [
        "Key Vault Standard で論理削除と消去保護を無効化し、パブリックネットワーク全許可で運用する",
        "Azure Key Vault Managed HSM（または Key Vault Premium の HSM 保護キー）を採用し、認可モデルに Azure RBAC を選択、さらに論理削除（Soft-Delete）と消去保護（Purge Protection）を有効化して Private Endpoint 経由でのみアクセスを許可する",
        "暗号鍵を Storage Account のパブリック Blob へ格納し、SAS で配布する",
        "Key Vault のアクセスモデルを旧アクセスポリシーへ固定し、全開発者へすべての鍵削除権限を付与する"
      ],
      correct: 1,
      explanation: "Key Vault の現行推奨認可は鍵・シークレット単位の最小権限が可能な Azure RBAC。CMK の永久消失を防ぐには論理削除（Soft-Delete）に加え、保持期間中の強制完全削除を阻止する「消去保護（Purge Protection）」の有効化が必須。FIPS 140-3 Level 3 の単一テナント専用 HSM 要件には Azure Key Vault Managed HSM を選ぶ。"
    },
    {
      id: "sc-az-sc500-policy-mcsb-governance",
      termId: "azure-policy",
      examCodes: ["sc500"],
      domain: "セキュリティと規制コンプライアンスのためのガバナンス実装",
      prompt: "全社 40 サブスクリプションで「Microsoft Cloud Security Benchmark（MCSB）」への準拠を継続評価しつつ、新規作成されるストレージアカウントで「パブリック Blob アクセス有効」や「HTTPS 専用通信オフ」の構成をデプロイ段階で自動拒否し、既存リソースの診断設定漏れは自動修復したい。最適なガバナンス実装はどれか。",
      choices: [
        "`Audit` 効果だけを設定すれば非準拠ストレージの作成が自動ブロックされる",
        "各サブスクリプションの管理者へ月 1 回 Excel チェックリストの自己申告を依頼する",
        "上位の管理グループへ MCSB イニシアチブを割り当てて Defender for Cloud で規制コンプライアンスを可視化し、ストレージの安全基準には `Deny` 効果の Azure Policy、診断設定補完にはマネージド ID 付き `DeployIfNotExists` ポリシー＋修復タスクを割り当てる",
        "Azure Policy をすべて無効化し、リソースロックの `ReadOnly` だけでコンプライアンスを強制する"
      ],
      correct: 2,
      explanation: "Defender for Cloud のコンプライアンスダッシュボードは管理グループ／サブスクリプションへ割り当てた Azure Policy イニシアチブ（既定は MCSB）の評価結果を集計する。新規違反の阻止には `Deny`、不足構成（診断設定・拡張機能等）の自動追加には `DeployIfNotExists` と修復タスクを使う。"
    },
    {
      id: "sc-az-sc500-storage-security-controls",
      termId: "azure-blob-storage-tiers",
      examCodes: ["sc500"],
      domain: "ストレージ・データベース・ネットワークのセキュリティ保護",
      prompt: "機密顧客データを保存する Azure Storage アカウントを堅牢化する。要件は①ストレージアカウントキーや共有キーによる認証を完全に無効化し Microsoft Entra ID（RBAC）認証のみを強制する、②データ暗号化鍵を自社で制御・即時失効できるようにする、③改ざんやランサムウェアによる削除を 5 年間法的に防止する、④インターネットからの直接アクセスを完全遮断する。必要な設定の組み合わせはどれか。",
      choices: [
        "ストレージアカウントへ `CanNotDelete` ロックを掛ければ内部 Blob の上書き・削除もすべて防げる",
        "アカウント SAS を無期限発行 ＋ Microsoft マネージドキーのみ ＋ パブリック匿名コンテナー有効化",
        "TLS 1.0 を許可 ＋ HTTP 通信許可 ＋ LRS のみ",
        "`allowSharedKeyAccess: false`（共有キーアクセス無効化）＋ Key Vault の顧客管理キー（CMK）暗号化 ＋ 時間ベース不変性ポリシー（ロック済み WORM）＋ パブリックネットワークアクセス無効化＆Private Endpoint"
      ],
      correct: 3,
      explanation: "ストレージ堅牢化の要点：①`allowSharedKeyAccess: false` でキー流出・アカウント SAS リスクを排除し Entra RBAC 認証を強制、②Key Vault 連携の CMK で鍵管理権を自社保持、③ロック済み時間ベース不変性ポリシー（WORM）で Blob 単位の削除・上書きを防止（`CanNotDelete` ロックはデータプレーンの Blob 削除を防げない点が重要！）、④Private Endpoint で閉域化。"
    },
    {
      id: "sc-az-sc500-sql-security-tde-always-encrypted",
      termId: "transparent-data-encryption",
      examCodes: ["sc500"],
      domain: "ストレージ・データベース・ネットワークのセキュリティ保護",
      prompt: "Azure SQL Database で顧客のマイナンバーと口座番号を管理している。セキュリティ要件は①保存データ全体の透過的暗号化（自社鍵管理）、②たとえ特権を持つデータベース管理者（DBA）が SQL クエリを実行しても平文のマイナンバーを閲覧できないエンドツーエンド列暗号化、③営業担当者には口座番号の下 4 桁だけを表示しそれ以外はマスクする軽量表示制御。それぞれに対応する Azure SQL セキュリティ機能の組み合わせはどれか。",
      choices: [
        "①TDE（CMK 付き透過的データ暗号化） ／ ②Always Encrypted（クライアント側暗号化・Key Vault 保護列マスターキー） ／ ③動的データマスキング（Dynamic Data Masking）",
        "①動的データマスキング ／ ②TDE ／ ③Row-Level Security のみ",
        "①Always Encrypted のみで表示マスキングもネットワーク遮断も不要になる",
        "①TLS 暗号化 ／ ②Azure Backup ／ ③SQL 監査ログ"
      ],
      correct: 0,
      explanation: "TDE（CMK）はデータファイル・バックアップの保存時暗号化を担うが、認証済み DBA が `SELECT` すれば復号して読める。特権 DBA からも機密列を秘匿するには、クライアントドライバ側で暗号化・復号し DB エンジンへ平文鍵を渡さない Always Encrypted（セキュアエンクレーブ対応含む）が必須。非特権ユーザーへの画面表示マスクは動的データマスキング（DDM）。"
    },
    {
      id: "sc-az-sc500-network-avnm-entra-private",
      termId: "microsoft-entra-private-access",
      examCodes: ["sc500"],
      domain: "ストレージ・データベース・ネットワークのセキュリティ保護",
      prompt: "50 個のスポーク VNet 全体に対し「全 VNet の全サブネットで、インターネットからの SSH（22）・RDP（3389）受信を、各サブスクリプションの所有者が作成した NSG より優先して組織全体で強制拒否したい」。さらにリモート運用者がオンプレミスおよび閉域 VNet 内の管理 Web 画面へ VPN なしでアクセスする際、アプリ単位で条件付きアクセスを適用したい。採用すべき 2 つの Azure / Entra サービスはどれか。",
      choices: [
        "個別サブネット NSG の優先度 4096 ルール手動追加 ＋ パブリック IP 直接公開",
        "Azure Virtual Network Manager（AVNM）のセキュリティ管理規則（Security Admin Rules）＋ Microsoft Entra Private Access",
        "Azure Traffic Manager ＋ Azure CDN",
        "Azure Storage ファイアウォール ＋ Azure App Configuration"
      ],
      correct: 1,
      explanation: "Azure Virtual Network Manager（AVNM）のセキュリティ管理規則は各サブネットの NSG より先に評価される高優先度ガードレールであり、サブスクリプション管理者が NSG で許可ルールを作っても SSH/RDP の外部開放を確実にブロックできる。VPN レスのアプリ単位ゼロトラスト接続は Microsoft Entra Private Access が担う。"
    },
    {
      id: "sc-az-sc500-compute-vm-jit-bastion",
      termId: "azure-bastion",
      examCodes: ["sc500", "az104"],
      domain: "コンピューティングとアプリケーション基盤の保護",
      prompt: "本番サブスクリプションの Linux / Windows VM に対する管理ポート（SSH 22 / RDP 3389）の攻撃面を極小化したい。①すべての VM からパブリック IP を完全撤去してブラウザ／ネイティブクライアントから TLS 443 経由でのみ保守接続する構成、②やむを得ず管理ポート経路を残す一部検証 VM で、必要時だけ 3 時間・申請者 IP 限定で一時的に NSG を開く機能。①と②の組み合わせとして正しいものはどれか。",
      choices: [
        "①Azure NAT Gateway ／ ②Azure Backup 論理削除",
        "①Azure Load Balancer ／ ②Azure Advisor",
        "①Azure Bastion ／ ②Microsoft Defender for Cloud の Just-In-Time（JIT）VM アクセス",
        "①Azure Event Grid ／ ②Azure Service Health"
      ],
      correct: 2,
      explanation: "パブリック IP なしで VNet 内 VM へ TLS 443 経由の RDP/SSH 接続を提供するマネージド踏み台が Azure Bastion。必要時のみ時限・送信元 IP 限定で NSG ポートを開放し自動で閉じるのが Microsoft Defender for Cloud（Defender for Servers）の Just-In-Time（JIT）VM アクセス。"
    },
    {
      id: "sc-az-sc500-aks-containers-security",
      termId: "azure-aks",
      examCodes: ["sc500"],
      domain: "コンピューティングとアプリケーション基盤の保護",
      prompt: "本番 AKS クラスタと ACR（Azure Container Registry）のコンテナセキュリティを多層防御で強化している。①ACR 内の脆弱性イメージ（CVE）を自動スキャンし、AKS クラスタのランタイム異常（コンテナ脱出・暗号通貨マイニング等）を検知する、②特権コンテナ（`privileged: true`）や許可外レジストリからの Pod デプロイをアドミッション段階で拒否する、③Kubernetes API サーバー自体を閉域化し、認証認可を Entra ID＋Azure RBAC で統一する。最適な構成はどれか。",
      choices: [
        "NSG で全ノード間の通信を許可したまま、コンテナスキャンは本番稼働後 1 年に 1 回だけ行う",
        "AKS のローカル管理者アカウント（`--admin`）を全開発者へ配布し、全 Pod を root・特権モードで動かす",
        "ACR のパブリックアクセスを全許可にして匿名プルを有効化する",
        "Defender for Containers を有効化し、Azure Policy for AKS（Gatekeeper ベース）で `Deny` ポリシーを適用、さらにプライベート AKS クラスタ＋Entra ID 統合＆Azure RBAC for Kubernetes Authorization（ローカルアカウント無効化）を構成する"
      ],
      correct: 3,
      explanation: "AKS/ACR 防御の標準構成：Defender for Containers によるレジストリ脆弱性評価とランタイム脅威検知、Azure Policy for AKS による特権 Pod・非承認イメージのアドミッション拒否、プライベートクラスタ＋Entra ID 統合・ローカルアカウント無効化、さらに NetworkPolicy と Workload Identity の併用。"
    },
    {
      id: "sc-az-sc500-app-waf-apim-security",
      termId: "azure-application-gateway",
      examCodes: ["sc500"],
      domain: "コンピューティングとアプリケーション基盤の保護",
      prompt: "インターネット公開する Web アプリ（Azure App Service）とバックエンド API（Azure Functions）を守る設計を行っている。要件は①SQL インジェクション・XSS・ボット攻撃を OWASP マネージドルールとカスタムレート制限で遮断する、②App Service のパブリックアクセスを閉じ、入口ゲートウェイ経由のトラフィックだけを受け入れる、③Functions への不正呼び出しをバックエンド手前の JWT 検証・IP 制限でブロックする。最適な構成はどれか。",
      choices: [
        "前面に Azure WAF（Application Gateway WAF_v2 または Azure Front Door WAF を「防止（Prevention）」モード）を配置し、App Service のアクセス制限／Private Endpoint で直接到達を遮断、API 保護には Azure API Management で `validate-azure-ad-token` ポリシーを適用する",
        "WAF を「検出（Detection）」モードのまま放置すればすべての SQLi 攻撃が自動ブロックされる",
        "App Service のアクセス制限を全許可にし、Functions の認証レベルを `Anonymous` に統一する",
        "HTTPS を無効化して HTTP ポート 80 のみにすればボット攻撃を受けない"
      ],
      correct: 0,
      explanation: "WAF は「検出（Detection）」モードではログ記録のみで遮断しないため、チューニング後に必ず「防止（Prevention）」モードへ切り替える。バックエンド App Service への迂回アクセスは Private Endpoint やアクセス制限で閉じ、API 層は APIM の JWT 検証・スロットリング・認証ポリシーで多層保護する。"
    },
    {
      id: "sc-az-sc500-ai-security-defender-foundry",
      termId: "azure-ai-content-safety",
      examCodes: ["sc500"],
      domain: "AI ソリューションのセキュリティ保護",
      prompt: "企業全体で Microsoft Foundry 上の生成 AI アプリと AI エージェントを本番展開するにあたり、AI 特有の脅威（プロンプトインジェクション・機密データ漏洩・過剰共有・暴走トークン消費）へ包括対策を講じたい。SC-500 で推奨される 4 層の AI セキュリティ制御の組み合わせとして最も適切なものはどれか。",
      choices: [
        "生成 AI モデルの `temperature` を 0 に設定するだけでプロンプトインジェクションとデータ漏洩が完全に防止できる",
        "①Microsoft Purview DSPM for AI で SharePoint 等の過剰共有と機密データ露出を特定・保護、②Microsoft Foundry ガードレール（Azure AI Content Safety Prompt Shields 等）で入出力の有害・インジェクションを遮断、③APIM の AI Gateway でトークン制限と認証・監視を統制、④Microsoft Defender for Cloud の Defender for AI Services でランタイム脅威（ジェイルブレイク試行・認証情報漏洩等）を検知する",
        "AI エージェントには全社 SharePoint のフル管理者権限を与え、監視ログは保存しない",
        "Azure Load Balancer の正常性プローブだけでプロンプトインジェクションを検知する"
      ],
      correct: 1,
      explanation: "SC-500（Cloud and AI Security Engineer）の核心領域である AI セキュリティでは、①データ層の Purview DSPM for AI・秘密度ラベル、②モデル層の Foundry ガードレール／Prompt Shields、③API ゲートウェイ層の APIM AI Gateway、④ランタイム脅威検知の Defender for AI Services と Entra Agent ID 条件付きアクセスを多層で組み合わせる。"
    },
    {
      id: "sc-az-sc500-defender-cspm-attack-path",
      termId: "microsoft-defender-for-cloud",
      examCodes: ["sc500"],
      domain: "セキュリティ態勢の管理と監視",
      prompt: "数百の Azure リソースを抱える環境で Defender for Cloud のセキュリティ推奨事項が数千件表示され、どれから優先対応すべきか判断が難しい。「インターネットに露出した VM → 過剰権限のマネージド ID → 機密 Key Vault」のように、攻撃者が実際に横移動して重要資産へ到達できる連鎖リスクをグラフ解析で可視化し、最も影響の大きい修正箇所を優先提示する機能はどれか。",
      choices: [
        "Azure DNS のゾーン転送機能",
        "Azure Cost Management の支出予測グラフ",
        "Defender CSPM の攻撃パス分析（Attack Path Analysis）とクラウドセキュリティエクスプローラー（Cloud Security Explorer）",
        "Azure Storage のライフサイクル管理ルール"
      ],
      correct: 2,
      explanation: "Defender for Cloud の有償プラン「Defender CSPM」はクラウドセキュリティグラフを用いてインターネット露出・既知脆弱性・過剰権限・機密データのつながりを解析し、実害に直結する「攻撃パス（Attack Paths）」を優先提示する。エージェントレススキャンと組み合わせ、修正効果の高い項目から潰せる。"
    },
    {
      id: "sc-az-sc500-sentinel-connectors-automation",
      termId: "microsoft-sentinel",
      examCodes: ["sc500"],
      domain: "セキュリティ態勢の管理と監視",
      prompt: "Microsoft Sentinel で「Entra ID サインインログと Azure アクティビティログを相関し、通常利用しない国からの異常サインイン直後に本番 Key Vault のアクセスポリシー変更が行われたら、即座にインシデントを生成し、自動で該当ユーザーのセッションを失効させ SOC の Teams チャネルへ通知する」運用を構築したい。使用する Sentinel 機能の組み合わせはどれか。",
      choices: [
        "Azure Static Web Apps のカスタムルーティング",
        "Azure Advisor の推奨事項のみ",
        "Azure Site Recovery の復旧計画のみ",
        "データコネクタ（Entra ID / Azure Activity）＋ スケジュール KQL 分析ルール（または NRT ルール）＋ 自動化ルール（Automation Rule）から呼び出す Logic Apps プレイブック"
      ],
      correct: 3,
      explanation: "Microsoft Sentinel では、①データコネクタでログを Log Analytics ワークスペースへ収集、②KQL ベースのスケジュール分析ルールや NRT（ニアリアルタイム）ルールで脅威を検知してインシデント化、③自動化ルールと Logic Apps プレイブックでトリアージやアカウント遮断・通知を自動実行する。"
    },
    {
      id: "sc-az-sc500-security-copilot-soc",
      termId: "microsoft-security-copilot",
      examCodes: ["sc500"],
      domain: "セキュリティ態勢の管理と監視",
      prompt: "SOC アナリストが Microsoft Sentinel と Defender XDR で発生した複雑なマルチステージインシデントを調査している。悪性難読化 PowerShell スクリプトの解析、複数アラートからの経営層向けインシデント要約、さらに自然言語からの KQL ハンティングクエリ生成を高速化し、組織の RBAC 権限範囲を尊重しながら安全に活用できる Microsoft サービスはどれか。",
      choices: [
        "Microsoft Security Copilot（Sentinel・Defender XDR・Entra・Purview プラグイン連携）",
        "Azure File Sync",
        "Azure Traffic Manager",
        "Azure Container Registry Tasks"
      ],
      correct: 0,
      explanation: "Microsoft Security Copilot は Microsoft のセキュリティ製品群とプラグイン連携し、ログインユーザーの既存 RBAC 権限範囲内でインシデント要約・スクリプト解析・自然言語から KQL への変換・ガイド付き対応提案を行い、SOC の調査時間（MTTR）を大幅に短縮する。"
    }
  ];

  Array.prototype.push.apply(window.IT_STUDY_SCENARIOS, AZURE_DATA_SEC_SCENARIOS);
})();
