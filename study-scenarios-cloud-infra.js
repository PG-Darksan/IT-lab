(function () {
  "use strict";

  window.IT_STUDY_SCENARIOS = window.IT_STUDY_SCENARIOS || [];

  var CLOUD_INFRA_SCENARIOS = [
    // =========================================================================
    // 1. AWS Certified Cloud Practitioner（aws-clf：7問）
    // =========================================================================
    {
      id: "sc-cloud2-awsclf-pricing-options",
      termId: "reserved-savings-plans",
      examCodes: ["aws-clf", "aws-saa"],
      domain: "請求・料金モデルとコスト最適化",
      prompt: "ある企業では AWS 上で 3 種類の EC2 ワークロードを運用している。①年間を通じて常時稼働する基幹 Web API（ただし今後 1 年以内にインスタンスファミリーを Intel から Graviton へ移行し、一部を AWS Fargate へ刷新する予定がある）、②チェックポイント保存に対応し途中で 2 分前通知を受けて中断されても再実行できる大規模な映像エンコードバッチ、③今後 2 週間だけ不定期に実施する新機能の負荷検証環境。これら 3 つに最もコスト効率よく割り当てる購入オプションの組み合わせはどれか。",
      choices: [
        "①Standard Reserved Instances（1年）、②Dedicated Hosts、③Compute Savings Plans（1年）",
        "①Compute Savings Plans（1年）、②Spot Instances、③On-Demand Instances",
        "①EC2 Instance Savings Plans（3年）、②On-Demand Capacity Reservations、③Spot Instances",
        "①On-Demand Instances、②Convertible Reserved Instances（1年）、③Dedicated Instances"
      ],
      correct: 1,
      explanation: "①の常時稼働ワークロードはインスタンスファミリー・OS・リージョン変更に加え AWS Fargate や Lambda にも自動適用される Compute Savings Plans が最適です。②の中断耐性があるバッチ処理は最大 90% 割引を得られる Spot Instances が適しています。③の短期間・予測不能な検証環境は長期コミット不要の On-Demand Instances が合理的です。Standard RI や EC2 Instance Savings Plans は特定リージョンやインスタンスファミリーに縛られ、Dedicated Hosts は物理サーバ専有（BYOL ライセンス要件等向け）でありコスト高になります。"
    },
    {
      id: "sc-cloud2-awsclf-well-architected",
      termId: "well-architected-framework",
      examCodes: ["aws-clf", "aws-saa"],
      domain: "クラウドアーキテクチャ設計（Well-Architected）",
      prompt: "ある SaaS 企業は AWS Well-Architected レビューを受け、次の 2 つの改善施策を推進することにした。施策 A：運用手順（Runbook）をすべてコード化し、本番への変更は小さく頻繁かつロールバック可能な単位で自動デプロイし、定期的に障害訓練（Game Day）を実施する。施策 B：計算資源の消費電力を抑えるため、x86 インスタンスから省電力な AWS Graviton プロセッサへ移行し、夜間アイドル状態の検証環境を自動停止して使用率を高める。施策 A と施策 B がそれぞれ主に該当する AWS Well-Architected フレームワークの柱の組み合わせはどれか。",
      choices: [
        "施策 A：信頼性（Reliability） ／ 施策 B：コスト最適化（Cost Optimization）",
        "施策 A：パフォーマンス効率（Performance Efficiency） ／ 施策 B：セキュリティ（Security）",
        "施策 A：運用上の優秀性（Operational Excellence） ／ 施策 B：持続可能性（Sustainability）",
        "施策 A：セキュリティ（Security） ／ 施策 B：信頼性（Reliability）"
      ],
      correct: 2,
      explanation: "運用手順のコード化（Operations as Code）、小規模で可逆的な変更、Game Day による障害対応の事前演習と継続的改善は「運用上の優秀性（Operational Excellence）」の中核設計原則です。また、Graviton のようなエネルギー効率の高いハードウェア選定やアイドルリソース削減による環境負荷（カーボンフットプリント）の最小化は「持続可能性（Sustainability）」の柱に該当します。「信頼性」は障害からの自動復旧や需要変動への耐性、「コスト最適化」は財務的支出の最適化に焦点を当てます。"
    },
    {
      id: "sc-cloud2-awsclf-org-scp",
      termId: "aws-scp",
      examCodes: ["aws-clf", "aws-saa"],
      domain: "マルチアカウント統制とセキュリティ",
      prompt: "20 の事業部別 AWS アカウントを AWS Organizations で統合管理し、一括請求（Consolidated Billing）によるボリュームディスカウントを適用している。セキュリティ統制として、開発用 OU（組織単位）配下の全アカウントに対し「たとえ `AdministratorAccess` を持つ IAM ユーザーやルートユーザーであっても、東京（`ap-northeast-1`）と大阪（`ap-northeast-3`）以外のリージョンでのリソース作成と AWS CloudTrail の停止を絶対に禁止したい」。AWS Organizations のサービスコントロールポリシー（SCP）の仕様として正しい説明はどれか。",
      choices: [
        "開発用 OU に該当アクションを明示的に `Deny` する SCP をアタッチすれば、配下メンバーアカウントのルートユーザーを含む全プリンシパルの最大権限にガードレールを課せる。ただし SCP 自体は権限を付与せず、管理アカウント自身には適用されない",
        "開発用 OU に SCP をアタッチするだけで配下アカウントの IAM ユーザーへ東京・大阪リージョンでの EC2 作成権限が自動付与され、管理アカウントにも同じ制限が強制される",
        "SCP は IAM ポリシーより優先度が低いため、メンバーアカウント側で `AdministratorAccess` を持つ IAM ロールを作成すれば SCP の `Deny` ルールを上書きして他リージョンへデプロイできる",
        "SCP はメンバーアカウントの IAM ユーザーのみを制御対象とし、各メンバーアカウントのルートユーザーによる CloudTrail 停止は一切制限できない"
      ],
      correct: 0,
      explanation: "SCP（Service Control Policy）は AWS Organizations 内のメンバーアカウントに許可される「最大権限の境界（ガードレール）」を定義します。メンバーアカウントではルートユーザーであっても SCP の明示的 `Deny` を超えられません。一方、SCP 単体では権限を一切付与しないため各アカウント側の IAM ポリシーで明示許可が必要であり、また管理アカウント（Management Account）自身は SCP の制限対象外となる点が試験頻出の重要仕様です。"
    },
    {
      id: "sc-cloud2-awsclf-audit-monitor-config",
      termId: "aws-config",
      examCodes: ["aws-clf", "aws-saa"],
      domain: "監視・監査・コンプライアンス",
      prompt: "本番 AWS アカウントで「昨日の 14 時ごろ、セキュリティグループの SSH（TCP 22）が一時的に `0.0.0.0/0` へ開放されていた」ことが発覚した。調査と再発防止のため、次の 3 つをそれぞれ最も適切な AWS サービスで実装したい。①どの IAM プリンシパルがどの送信元 IP から `AuthorizeSecurityGroupIngress` API を実行したか証跡を追跡する、②セキュリティグループの構成変更履歴を時系列で記録し、SSH 全開放ルール違反を検知して自動修復する、③EC2 の CPU 使用率やネットワークトラフィックの異常スパイクを検知してアラーム通知する。正しい組み合わせはどれか。",
      choices: [
        "①Amazon CloudWatch ／ ②AWS CloudTrail ／ ③AWS Systems Manager",
        "①AWS Config ／ ②Amazon GuardDuty ／ ③AWS CloudTrail",
        "①AWS CloudTrail ／ ②Amazon CloudWatch ／ ③AWS Trusted Advisor",
        "①AWS CloudTrail ／ ②AWS Config ／ ③Amazon CloudWatch"
      ],
      correct: 3,
      explanation: "AWS CloudTrail は「誰が・いつ・どこから・どの API を呼んだか」というアカウント活動（ガバナンス・API 監査証跡）を記録します。AWS Config は AWS リソースの構成スナップショットと変更履歴を継続記録し、ルール違反の検知と Systems Manager Automation による自動修復を担います。Amazon CloudWatch は CPU 使用率などのメトリクス監視・ログ集約・アラーム発報を担当します。これら 3 サービスの役割混同は AWS 試験の定番引っかけです。"
    },
    {
      id: "sc-cloud2-awsclf-cloudfront-route53",
      termId: "edge-location-pop",
      examCodes: ["aws-clf", "aws-saa"],
      domain: "グローバルインフラとコンテンツ配信",
      prompt: "東京リージョンの Amazon S3 と ALB を基盤とするグローバルニュースサイトで、欧州や北米の読者から「記事内の画像や JS/CSS の読み込みが遅い」という課題が出ている。あわせて将来的に米国リージョンにもバックエンドを追加し、世界中のユーザーを最もネットワーク遅延の少ないリージョンへ DNS レベルで自動誘導しつつ、片方のリージョンで障害が起きた際はヘルスチェックで健全なリージョンへ自動切り替えしたい。採用すべき AWS サービスの組み合わせはどれか。",
      choices: [
        "AWS Direct Connect と AWS Transit Gateway のマルチリージョン接続を構築する",
        "世界中のエッジロケーションで静的・動的コンテンツをキャッシュ配信する Amazon CloudFront と、レイテンシールーティングおよびヘルスチェックフェイルオーバーを備えた Amazon Route 53 を組み合わせる",
        "東京リージョン内に複数のアベイラビリティゾーン（AZ）を増設し、Amazon VPC ピアリングで欧州ユーザーへ直接配信する",
        "AWS Storage Gateway を欧州・北米に配置し、Elastic Load Balancing（ALB）単体で複数リージョン間を DNS ルーティングする"
      ],
      correct: 1,
      explanation: "Amazon CloudFront は世界各国のエッジロケーション（PoP）でコンテンツをキャッシュ配信し、遠隔地ユーザーの初回表示遅延を劇的に低減します。Amazon Route 53 はグローバルな権威 DNS であり、レイテンシーベースルーティングとヘルスチェックにより最寄りリージョンへの誘導と障害時自動フェイルオーバーを実現します。Direct Connect はオンプレミス拠点との専用線接続、ALB は単一リージョン内の負荷分散であり、AZ 増設だけでは海外ユーザーまでの物理距離遅延を解消できません。"
    },
    {
      id: "sc-cloud2-awsclf-support-trusted-advisor",
      termId: "sla",
      examCodes: ["aws-clf"],
      domain: "AWS サポートプランと運用ガバナンス",
      prompt: "大規模な決済プラットフォームを AWS で本番稼働させる企業が、サポートプランを選定している。経営層からの必須要件は次の 3 点である。①ビジネスクリティカルな本番システムが停止した際に 15 分以内の応答目標（SLA 相当のサポート応答時間）を得られること、②自社アーキテクチャを継続的に把握しプロアクティブな設計助言を行う専任のテクニカルアカウントマネージャー（TAM）が付くこと、③AWS Trusted Advisor の全チェック項目および AWS Support API へフルアクセスできること。要件をすべて満たす最も適切な AWS サポートプランはどれか。",
      choices: [
        "AWS Developer Support（開発者サポート）",
        "AWS Business Support（ビジネスサポート）",
        "AWS Enterprise Support（エンタープライズサポート）",
        "AWS Basic Support（ベーシックサポート）＋ AWS Enterprise On-Ramp のみの組み合わせ"
      ],
      correct: 2,
      explanation: "ビジネスクリティカルなシステム停止時の 15 分以内応答、専任のテクニカルアカウントマネージャー（TAM）、Infrastructure Event Management（IEM）、および Trusted Advisor 全チェック・Support API フルアクセスをすべて含むのは AWS Enterprise Support です。Business Support は本番停止 1 時間以内応答かつ Trusted Advisor 全チェック対応ですが、専任 TAM と 15 分応答は含まれません。Enterprise On-Ramp は共有サポートエンジニアプール（30 分以内応答）であり専任 TAM は付きません。Developer Support は営業時間内メール対応のみで Trusted Advisor も一部チェックに限定されます。"
    },
    {
      id: "sc-cloud2-awsclf-security-services",
      termId: "cloud-waf",
      examCodes: ["aws-clf", "aws-saa"],
      domain: "セキュリティと脅威検知",
      prompt: "インターネット公開する EC サイトの多層防御として、次の 3 要件を AWS ネイティブのセキュリティサービスで実装したい。①CloudFront / ALB 手前で SQL インジェクション、クロスサイトスクリプティング（XSS）、特定国 IP からのアクセスを L7 ルールで遮断する、②CloudTrail・VPC フローログ・DNS クエリログを継続分析し、認証情報漏洩や暗号通貨マイニングなどの異常な脅威活動を機械学習で自動検知する、③EC2 インスタンス・ECR コンテナイメージ・Lambda 関数の既知 CVE 脆弱性と意図しないネットワーク露出を継続自動スキャンする。正しいサービスの組み合わせはどれか。",
      choices: [
        "①AWS WAF ／ ②Amazon GuardDuty ／ ③Amazon Inspector",
        "①AWS Shield Standard ／ ②Amazon Macie ／ ③AWS Artifact",
        "①Amazon Inspector ／ ②AWS WAF ／ ③AWS Shield Advanced",
        "①AWS Network Firewall ／ ②AWS CloudHSM ／ ③Amazon GuardDuty"
      ],
      correct: 0,
      explanation: "AWS WAF は HTTP/HTTPS（L7）リクエストを検査して SQLi/XSS/レート制限/ジオブロックを行う Web アプリケーションファイアウォールです。Amazon GuardDuty は CloudTrail・VPC フローログ・DNS ログ・EKS 監査ログ等を機械学習と脅威インテリジェンスで分析するマネージド脅威検知サービスです。Amazon Inspector は EC2・ECR・Lambda のソフトウェア脆弱性（CVE）やネットワーク到達性を自動評価します。AWS Shield は DDoS 対策（L3/L4 中心）、Amazon Macie は S3 内の個人情報（PII）検出、AWS Artifact はコンプライアンス報告書取得サービスです。"
    },

    // =========================================================================
    // 2. Microsoft Azure Fundamentals（az900：7問）
    // =========================================================================
    {
      id: "sc-cloud2-az900-hierarchy-locks",
      termId: "azure-subscription-management-groups",
      examCodes: ["az900"],
      domain: "Azure アーキテクチャとガバナンス",
      prompt: "ある企業では Azure の階層スコープ（管理グループ → サブスクリプション → リソースグループ → リソース）で複数事業部の環境を管理している。本番リソースグループ `rg-prod-core` に `CanNotDelete`（削除不可）のリソースロックを適用し、さらに監査用ストレージアカウントへ `ReadOnly`（読み取り専用）ロックを適用した。このときの Azure の仕様として正しいものはどれか。",
      choices: [
        "サブスクリプションの「所有者（Owner）」RBAC ロールを持つ管理者であれば、リソースロックを解除しなくても `rg-prod-core` 内のリソースを直接削除できる",
        "管理グループに適用した Azure Policy や RBAC は配下のサブスクリプション・リソースグループへは継承されず、リソースごとに個別割り当てが必要である",
        "`CanNotDelete` ロックは「所有者」であってもロックを明示的に削除するまで誤削除を阻止し、管理グループに設定したポリシー・RBAC は配下へ自動継承される。一方 `ReadOnly` ロックは変更系だけでなく一部 POST 操作（ストレージアカウントキーの一覧取得など）もブロックする点に注意が必要である",
        "リソースグループにリソースロックを適用しても、配下に後から新規作成される個別リソースにはロックは継承されない"
      ],
      correct: 2,
      explanation: "Azure のリソースロックは RBAC 権限とは独立した保護層であり、「所有者（Owner）」であってもロックを解除しない限り `CanNotDelete` 対象を削除できません（ロック解除には Owner または User Access Administrator が必要）。また上位スコープ（管理グループ→サブスクリプション→リソースグループ）の RBAC・Azure Policy・ロックは配下リソースへ自動継承されます。さらに `ReadOnly` ロックはすべての非 GET 操作を拒否するため、ストレージキー取得（`listKeys` の POST）など予期せぬ副作用を起こす点が AZ-900/AZ-104 で重要です。"
    },
    {
      id: "sc-cloud2-az900-az-vs-avset-vs-regionpair",
      termId: "availability-zone",
      examCodes: ["az900"],
      domain: "Azure コアアーキテクチャと高可用性",
      prompt: "東日本（Japan East）リージョンで稼働する基幹 Web アプリの仮想マシン（VM）群に対し、次の 2 つの可用性要件を検討している。要件 A：同一リージョン内の特定データセンター全体が停電・冷却障害・ネットワーク断で完全に停止しても、別データセンターの VM で無停止継続させたい（VM 稼働率 SLA 99.99% 目標）。要件 B：万一、東日本リージョン全体が広域大規模災害で停止した際に備え、地理的に数百マイル離れた西日本リージョンへデータを非同期複製し、Azure 側の計画メンテナンスも順次ずらして実施される恩恵を受けたい。要件 A と要件 B に該当する Azure 機能の組み合わせはどれか。",
      choices: [
        "要件 A：可用性セット（Availability Sets） ／ 要件 B：可用性ゾーン（Availability Zones）",
        "要件 A：可用性ゾーン（Availability Zones） ／ 要件 B：リージョンペア（Region Pairs）",
        "要件 A：スケールセットの単一ゾーン配置 ／ 要件 B：更新ドメイン（Update Domains）",
        "要件 A：障害ドメイン（Fault Domains）のみ ／ 要件 B：リソースグループ（Resource Groups）"
      ],
      correct: 1,
      explanation: "可用性ゾーン（Availability Zones）は同一リージョン内で電源・冷却・ネットワークが物理的に独立したデータセンター群であり、データセンター単位の障害から VM を保護して 99.99% SLA を実現します。リージョンペア（東日本と西日本など）は地理的に分離されたペアリージョンで、GRS などのジオ冗長レプリケーション先や計画メンテナンスの段階的適用・広域災害時の復旧優先権を提供します。可用性セットは同一データセンター内のラック障害（障害ドメイン）とホスト再起動（更新ドメイン）のみを対象とし、データセンター全体の停電には耐えられません。"
    },
    {
      id: "sc-cloud2-az900-iaas-paas-saas-boundary",
      termId: "iaas",
      examCodes: ["az900", "aws-clf"],
      domain: "クラウドの概念・責任共有モデル",
      prompt: "開発チームが社内業務 Web アプリの実行基盤として、①Azure Virtual Machines（IaaS）、②Azure App Service（PaaS）、③Microsoft 365（SaaS）を比較している。「物理ハードウェアや仮想化基盤だけでなく、ゲスト OS のセキュリティパッチ適用および Web サーバランタイムの保守もクラウドプロバイダへ委譲しつつ、自社はアプリケーションコードの開発・デプロイとデータ・ID 管理に専念したい」という要件に最適なモデルと、責任共有モデル上の正しい説明はどれか。",
      choices: [
        "①IaaS を選ぶべきであり、IaaS ではゲスト OS のパッチ適用までクラウドプロバイダ側が完全自動で責任を持つ",
        "③SaaS を選ぶべきであり、SaaS に移行すれば顧客データの分類・アクセス権限・アカウント管理の責任もすべてクラウドプロバイダへ完全に移転する",
        "②PaaS を選べば、アプリケーションコードの脆弱性対応やデータベース内のデータ保護までクラウドプロバイダが全面的に責任を負う",
        "②PaaS（Azure App Service）を選ぶべきである。PaaS では OS とミドルウェア／ランタイム管理はクラウドプロバイダの責任となる一方、データ・ID・エンドポイントおよび独自アプリケーションの管理責任は依然として顧客側に残る"
      ],
      correct: 3,
      explanation: "PaaS（Azure App Service 等）は OS のパッチ適用やランタイム管理をクラウドプロバイダが担うため、開発者は独自アプリケーションとデータの管理に集中できます。IaaS（VM）ではゲスト OS のパッチ適用・ミドルウェア管理は顧客責任です。また IaaS・PaaS・SaaS のどのモデルを選んでも、「情報とデータ」「デバイス（エンドポイント）」「アカウントと ID」の保護責任は常に顧客側に残るのが責任共有モデルの鉄則です。"
    },
    {
      id: "sc-cloud2-az900-entra-conditional-access",
      termId: "azure-entra-id",
      examCodes: ["az900"],
      domain: "ID・アクセス・ゼロトラストセキュリティ",
      prompt: "ハイブリッドワークを進める企業が、ゼロトラスト方針に基づき次の認証制御を Microsoft Entra ID（旧 Azure AD）で実現したい。①社外ネットワークからのサインインやリスクの高いサインインが検知された場合のみ追加で多要素認証（MFA）を要求する、②Intune で準拠（Compliant）と判定されていない個人端末からは Azure 管理ポータルへのアクセスを自動ブロックする、③承認された社員は 1 回のサインインで Microsoft 365 と複数の外部 SaaS アプリへ再入力なしでアクセスできる。これらを実現する機能の組み合わせはどれか。",
      choices: [
        "Microsoft Entra 条件付きアクセス（Conditional Access）＋ 多要素認証（MFA）＋ シングルサインオン（SSO）",
        "Azure ネットワークセキュリティグループ（NSG）＋ Azure DDoS Protection ＋ ローカル Active Directory のみ",
        "Azure Policy のみで端末コンプライアンスを検査し、パスワードレスの代わりに共有管理者パスワードを全社員へ配布する",
        "Azure Resource Locks で管理ポータルをロックし、Azure Bastion で外部 SaaS へのシングルサインオンを中継する"
      ],
      correct: 0,
      explanation: "Microsoft Entra ID の条件付きアクセス（Conditional Access）は、ユーザー・場所（IP）・デバイス準拠状態・サインインリスクなどのシグナルを評価し、「許可」「MFA 要求」「ブロック」などのアクセス判定を動的に実行するゼロトラストの中核エンジンです。これに MFA と SSO を組み合わせることで、利便性と強固な防御を両立できます。NSG は VNet 内のネットワーク通信（IP/ポート）フィルタ、Azure Policy は Azure リソース構成の統制であり、ユーザー認証や SaaS の SSO 制御機能ではありません。"
    },
    {
      id: "sc-cloud2-az900-pricing-tco-reservations",
      termId: "tco",
      examCodes: ["az900"],
      domain: "Azure コスト管理と料金モデル",
      prompt: "ある製造業の IT 部門が、オンプレミスの自社データセンター（サーバ 100 台・ストレージ・電力・冷却・運用人件費を含む）を Azure へ移行する稟議書を作成している。①オンプレミス継続時と Azure 移行後における 3〜5 年間の総所有コスト削減額を試算して経営層へ示したい、②移行後に利用する予定の Azure VM や Azure SQL Database の月額利用料を詳細に見積もりたい、③3 年間常時稼働することが確定している基幹 VM のコンピュート料金を従量課金より最大 72% 削減したい。それぞれに適したツール・購入オプションの組み合わせはどれか。",
      choices: [
        "①Azure 料金計算ツール ／ ②TCO 計算ツール ／ ③Azure Spot Virtual Machines",
        "①TCO（総所有コスト）計算ツール ／ ②Azure 料金計算ツール（Pricing Calculator） ／ ③Azure Reservations（予約インスタンス：1年または3年）",
        "①Microsoft Cost Management アラート ／ ②Azure Advisor ／ ③従量課金（Pay-As-You-Go）のみ",
        "①Azure Service Health ／ ②TCO 計算ツール ／ ③Azure Dedicated Hosts"
      ],
      correct: 1,
      explanation: "TCO（Total Cost of Ownership）計算ツールは、オンプレミスのハードウェア・電力・冷却・データセンター施設費・人件費と Azure 移行後のコストを複数年で比較する稟議・移行評価向けツールです。Azure 料金計算ツール（Pricing Calculator）は選択した Azure サービス構成の月額・年額見積りを算出します。常時稼働が確定している VM には 1 年または 3 年コミットの Azure Reservations（または Azure Savings Plan）が最適であり、Spot VM は予告なく回収されるため常時稼働の基幹系には不向きです。"
    },
    {
      id: "sc-cloud2-az900-monitor-servicehealth-advisor",
      termId: "azure-advisor",
      examCodes: ["az900"],
      domain: "Azure 監視・運用管理サービス",
      prompt: "Azure 運用チームが日常運用を高度化するため、次の 3 つの目的ごとに適切な Azure 管理サービスを使い分けたい。①自社の東日本サブスクリプションで利用中の特定サービスに影響する Azure 基盤側の障害情報、計画メンテナンス、サービス廃止通知だけをパーソナライズ受信したい、②稼働中リソースの構成を自動分析し「未使用 VM の縮小」「可用性向上」「セキュリティ強化」「パフォーマンス最適化」のベストプラクティス推奨事項を確認したい、③VM のメトリクスやアプリログを Log Analytics ワークスペースへ収集して KQL で分析し閾値アラートを発報したい。正しい組み合わせはどれか。",
      choices: [
        "①Azure Status 公開ページのみ ／ ②Azure Monitor ／ ③Azure Service Health",
        "①Azure Advisor ／ ②Azure Monitor ／ ③Azure Resource Graph",
        "①Azure Service Health ／ ②Azure Advisor ／ ③Azure Monitor（Log Analytics / Application Insights）",
        "①Azure Monitor ／ ②Azure Policy ／ ③Azure Service Health"
      ],
      correct: 2,
      explanation: "Azure Service Health は自社の利用リージョン・サブスクリプション・サービスに絞り込んだパーソナライズ障害情報・計画メンテナンス・RCA（根本原因分析）を提供します（Azure Status は全世界向けの一般公開ステータスページ）。Azure Advisor はコスト・信頼性・セキュリティ・運用上の優秀性・パフォーマンスの 5 領域で個別最適化推奨を提示します。Azure Monitor はメトリクス・ログ（Log Analytics）・APM（Application Insights）の統合監視とアラート基盤です。"
    },
    {
      id: "sc-cloud2-az900-vnet-bastion-expressroute",
      termId: "azure-expressroute",
      examCodes: ["az900"],
      domain: "Azure ネットワークアーキテクチャ",
      prompt: "金融系企業が本社データセンターと Azure 仮想ネットワーク（VNet）を接続し、プライベートサブネット上の Windows / Linux 仮想マシンを運用する。要件は次の 2 点である。①本社〜Azure 間は公衆インターネットを一切経由せず、高い帯域幅と安定した低遅延・SLA を保証する閉域専用回線で接続したい、②運用担当者がプライベートサブネット内の VM へ RDP / SSH 接続する際、VM にパブリック IP アドレスを付与せず、Azure Portal から TLS（HTTPS 443）経由で安全にブラウザ接続したい。採用すべきサービスの組み合わせはどれか。",
      choices: [
        "Azure VPN Gateway（インターネット経由 IPsec）＋ 各 VM へのパブリック IP 直接付与",
        "VNet ピアリング（本社オンプレミス直接接続）＋ Azure Load Balancer での RDP ポート開放",
        "Azure Front Door ＋ Azure Traffic Manager による SSH トンネリング",
        "Azure ExpressRoute ＋ Azure Bastion（およびサブネット単位の NSG による最小通信制御）"
      ],
      correct: 3,
      explanation: "Azure ExpressRoute は接続プロバイダ経由でオンプレミスと Microsoft ネットワークを公衆インターネットを通らず閉域接続するため、高帯域・予測可能な低遅延・厳格なセキュリティ要件に適します（VPN Gateway は公衆インターネット上の暗号化トンネル）。Azure Bastion は VNet 内の専用サブネット（`AzureBastionSubnet`）に配置されるフルマネージド踏み台サービスであり、VM にパブリック IP を付与せずに Azure Portal から TLS 443 経由で安全に RDP/SSH 接続できます。VNet ピアリングは Azure VNet 同士の接続機能です。"
    },

    // =========================================================================
    // 3. AWS Certified Solutions Architect - Associate（aws-saa：7問）
    // =========================================================================
    {
      id: "sc-cloud2-awssaa-sqs-asg-decoupling",
      termId: "cloud-message-queue",
      examCodes: ["aws-saa"],
      domain: "回復力のある疎結合アーキテクチャ設計",
      prompt: "EC サイトの注文処理で、フロントエンドの Web サーバ群から請求書 PDF 生成ワーカー EC2 群へ直接同期 HTTP リクエストを送信していたところ、タイムセール時に通常の 20 倍のトラフィックが発生し、ワーカーがタイムアウトして多数の注文が欠損した。注文リクエストを確実に永続化して取りこぼしを防ぎつつ、処理待ちメッセージ数に応じてワーカーの Auto Scaling グループを自動拡張し、バグ等で 5 回処理失敗した異常メッセージだけは再処理ループを防いで原因調査用に隔離したい。最も適切な設計はどれか。",
      choices: [
        "Web 層とワーカー層の間に Amazon SQS 標準キューを配置して疎結合化し、可視性タイムアウトと `maxReceiveCount: 5` のデッドレターキュー（DLQ）を設定したうえで、CloudWatch メトリクス（キュー滞留数／バックログ数）に基づきワーカー ASG をスケーリングする",
        "Web 層とワーカー層の間に Amazon SNS トピックのみを配置し、ワーカーがタイムアウトしたメッセージは SNS 内部で 14 日間自動バッファリングして再配信させる",
        "ワーカー EC2 の CPU 使用率が 90% を超えてから手動でインスタンスタイプをスケールアップし、タイムアウトした注文は Web 層のローカルメモリ配列に無限保持させる",
        "Amazon Kinesis Data Firehose でワーカー EC2 へ直接リクエストをプッシュ配信し、エラー時は ALB のヘルスチェック間隔を 5 秒へ短縮する"
      ],
      correct: 0,
      explanation: "Amazon SQS はプロデューサ（Web 層）とコンシューマ（ワーカー層）を疎結合化し、急激なスパイクをキューで吸収しつつメッセージを永続化します。さらに `maxReceiveCount` を設定したデッドレターキュー（DLQ）を組み合わせることで、繰り返し失敗するポイズンメッセージを隔離して正常処理の詰まりを防げます。またキューの滞留量（`ApproximateNumberOfMessagesVisible` やバックログ/インスタンス比）で ASG をスケーリングするのが AWS SAA の定石です。SNS は Pub/Sub 配信でありキュー保持を行わず、Firehose は S3/Redshift 等へのデータ配信向け、Web 層ローカルメモリ保持は再起動で注文消失します。"
    },
    {
      id: "sc-cloud2-awssaa-cloudfront-s3-oac",
      termId: "cloud-cdn-services",
      examCodes: ["aws-saa", "aws-clf"],
      domain: "セキュアなアーキテクチャ・静的コンテンツ配信",
      prompt: "会員向け Web ポータルの静的ファイル群（HTML/JS/画像）を Amazon S3 バケットへ格納し、Amazon CloudFront 経由で配信している。セキュリティ要件として「S3 のブロックパブリックアクセスはすべて有効のまま維持し、S3 エンドポイント URL への直接アクセスを完全に遮断する一方、特定の CloudFront ディストリビューションからのアクセスのみを許可し、さらに SSE-KMS で暗号化された S3 オブジェクトも問題なく復号配信したい」。現在の AWS 推奨構成として最も適切なものはどれか。",
      choices: [
        "S3 バケットの静的ウェブサイトホスティングを有効化し、バケットポリシーで `Principal: \"*\"` に `s3:GetObject` を許可したうえで CloudFront のカスタムオリジンとして接続する",
        "CloudFront の旧来のオリジンアクセスアイデンティティ（OAI）を作成し、SSE-KMS 暗号化バケットの KMS キーポリシーへ OAI を直接登録する",
        "CloudFront でオリジンアクセスコントロール（OAC）を作成してディストリビューションに関連付け、S3 バケットポリシーで `cloudfront.amazonaws.com` サービスプリンシパルかつ `AWS:SourceArn` 条件で該当ディストリビューションのみを許可し、さらに KMS キーポリシーでも同条件で `kms:Decrypt` を許可する",
        "CloudFront のオリジンリクエストに署名付き URL の秘密鍵を埋め込み、S3 バケットの ACL をパブリック読み取りに設定する"
      ],
      correct: 2,
      explanation: "Amazon CloudFront の OAC（Origin Access Control）は従来の OAI に代わる現行の推奨方式であり、SigV4 署名を用いて S3 へ安全にアクセスし、SSE-KMS 暗号化オブジェクトにも対応しています（旧 OAI は SSE-KMS に非対応）。バケットポリシーと KMS キーポリシーの双方で `Service: cloudfront.amazonaws.com` と `Condition` の `AWS:SourceArn`（該当ディストリビューション ARN）を限定することで、混乱した代理問題（Confused Deputy）を防ぎながら S3 直接アクセスを完全に遮断できます。"
    },
    {
      id: "sc-cloud2-awssaa-alb-vs-nlb",
      termId: "elastic-load-balancing",
      examCodes: ["aws-saa", "aws-clf"],
      domain: "高性能ネットワーク・負荷分散設計",
      prompt: "金融系システムで 2 種類のエンドポイントを AWS 上に構築する。要件 1（取引電文ゲートウェイ）：提携銀行のファイアウォールへ「AZ ごとに不変の固定 IP アドレス（Elastic IP）」を許可リスト登録する必要があり、毎秒数百万リクエストの超低遅延な非 HTTP 独自バイナリ TCP および UDP 通信を、クライアントの送信元 IP を保持したままバックエンドへ転送したい。要件 2（社内ポータル）：HTTPS の URL パス（`/api/*`, `/reports/*`）やホストヘッダ、Cookie に応じて異なるターゲットグループへ振り分け、AWS WAF を直接アタッチしたい。要件 1 と要件 2 に選定すべき ELB の正しい組み合わせはどれか。",
      choices: [
        "要件 1：Application Load Balancer（ALB） ／ 要件 2：Network Load Balancer（NLB）",
        "要件 1：Network Load Balancer（NLB） ／ 要件 2：Application Load Balancer（ALB）",
        "要件 1：Classic Load Balancer（CLB） ／ 要件 2：Gateway Load Balancer（GWLB）",
        "要件 1：Gateway Load Balancer（GWLB） ／ 要件 2：Network Load Balancer（NLB）"
      ],
      correct: 1,
      explanation: "Network Load Balancer（NLB）は L4（TCP/UDP/TLS）で動作し、AZ ごとの静的 IP / Elastic IP 割り当て、超低遅延・超高スループット、クライアント送信元 IP の透過保持に対応します。一方 Application Load Balancer（ALB）は L7（HTTP/HTTPS/gRPC）に特化し、パス・ホスト・ヘッダ・クエリ文字列ベースの高度なルーティングや AWS WAF の直接統合に対応します（ALB の IP はスケールに伴い動的変動するため固定 IP 要件単独には不適）。Gateway Load Balancer（GWLB）は IDS/IPS などの仮想ネットワークアプライアンス挿入向けです。"
    },
    {
      id: "sc-cloud2-awssaa-rds-multiaz-vs-replica",
      termId: "db-read-replica",
      examCodes: ["aws-saa", "aws-clf"],
      domain: "データベース高可用性・スケーラビリティ設計",
      prompt: "Amazon RDS for PostgreSQL 上で稼働する受発注システムにおいて、次の 2 つの課題が同時に顕在化している。課題 A：単一 AZ 配置のため AZ 障害発生時に長時間停止するリスクがあり、データ損失ゼロ（同期レプリケーション）かつアプリケーションの接続先エンドポイント変更なしで自動フェイルオーバーさせたい。課題 B：日中に営業部門の BI ツールが大量の集計 SELECT クエリを発行するため、本番の書き込みトランザクション応答が悪化しており、読み取り負荷を別インスタンスへ逃がしたい。両課題を正しく解決する構成はどれか。",
      choices: [
        "RDS Multi-AZ 配置のみを有効化し、BI ツールの集計クエリをスタンバイインスタンスのエンドポイントへ直接接続して読み取り分散する",
        "リードレプリカのみを別 AZ に作成し、プライマリ障害時は同期レプリケーションによりデータ損失ゼロで自動 DNS フェイルオーバーさせる",
        "RDS の自動スナップショット取得間隔を 5 分に短縮し、BI ツールには毎回スナップショットから復元した一時 DB を参照させる",
        "高可用性（課題 A）のために RDS Multi-AZ 配置（同期スタンバイ＋自動フェイルオーバー）を有効化し、読み取り負荷分散（課題 B）のために別途 RDS リードレプリカ（非同期レプリケーション）を作成して BI ツールをリードレプリカのエンドポイントへ向ける"
      ],
      correct: 3,
      explanation: "RDS Multi-AZ 配置は高可用性（DR/HA）機能であり、プライマリからスタンバイへ同期レプリケーションを行って障害時に同一エンドポイントのまま自動フェイルオーバーしますが、通常の Multi-AZ スタンバイインスタンスへ直接読み取りトラフィックを送ることはできません（Multi-AZ DB クラスターを除く）。一方、RDS リードレプリカは非同期レプリケーションによる読み取りスケーリング機能であり、BI 集計などの読み取り専用クエリを分離できますが、通常のフェイルオーバーでは手動昇格が必要です。両者を併用するのが正解です。"
    },
    {
      id: "sc-cloud2-awssaa-dynamodb-partition-dax",
      termId: "aws-dax",
      examCodes: ["aws-saa"],
      domain: "NoSQL パフォーマンスとキャッシュ設計",
      prompt: "大規模 EC サイトの商品詳細マスタを Amazon DynamoDB で運用しているが、キャンペーン開始直後に人気商品の読み取りアクセスが集中し `ProvisionedThroughputExceededException`（スロットリング）が多発した。調査の結果、テーブルのパーティションキーにカーディナリティの低い `category_date`（日付のみ）を使っていたため特定パーティションへ極端にアクセスが偏るホットパーティションが起きており、さらに商品ページ表示の高速化のため「既存 DynamoDB API コードをほとんど書き換えずにマイクロ秒単位の読み取り応答」を実現したい。最も適切な改善アプローチはどれか。",
      choices: [
        "リクエストを均等分散できる高カーディナリティなパーティションキー（例：`product_id` や複合キー）へ見直したうえで、DynamoDB API 互換のインメモリキャッシュである Amazon DynamoDB Accelerator（DAX）を前段に導入する",
        "パーティションキーは日付のまま変えずに、DynamoDB Streams と AWS Lambda で全レコードを 1 分ごとに Amazon S3 へエクスポートし、Web アプリから S3 を直接検索させる",
        "テーブルにセカンダリインデックス（GSI）を 10 個追加し、読み込み整合性をすべて「強力な整合性のある読み込み（Strongly Consistent Read）」へ変更する",
        "DynamoDB をやめて Amazon Glacier Flexible Retrieval へ商品マスタを移行し、読み取りコストを最小化する"
      ],
      correct: 0,
      explanation: "DynamoDB ではパーティションキーのハッシュ値で物理パーティションへ分散されるため、カーディナリティの高いキー（`product_id` 等）を採用してホットパーティションを回避することが設計の基本です。さらに Amazon DAX は DynamoDB 専用のフルマネージド・インメモリキャッシュであり、既存 SDK クライアントの接続先変更程度でマイクロ秒レベルの読み取り性能を実現し、ホットキーへの繰り返し読み取りを吸収できます（なお DAX は結果整合性読み取りに適し、強力な整合性読み取りはバックエンドへパススルーされます）。"
    },
    {
      id: "sc-cloud2-awssaa-tgw-vs-vpc-peering",
      termId: "transit-gateway",
      examCodes: ["aws-saa"],
      domain: "大規模マルチ VPC ネットワーク設計",
      prompt: "ある企業グループでは AWS アカウント配下に 40 個の VPC と、オンプレミス拠点からの AWS Direct Connect および Site-to-Site VPN 接続を運用している。今後すべての VPC 間通信およびオンプレミス〜VPC 間通信を相互接続しつつ、セキュリティ要件として「VPC 間の東西トラフィックはすべて中央のセキュリティ検査 VPC（AWS Network Firewall）を経由させる」構成を保守性高く実現したい。VPC ピアリングと比較した最適なネットワークアーキテクチャはどれか。",
      choices: [
        "40 個の VPC 間で VPC ピアリングをフルメッシュ構築し、代表 VPC 1 個にだけ Direct Connect を接続して推移的ルーティングで残り 39 VPC へ中継させる",
        "全 VPC にパブリックサブネットとインターネットゲートウェイを作成し、全 VPC 間通信をパブリックインターネット経由で直接ルーティングする",
        "AWS Transit Gateway を中央ハブとして導入し、全 40 VPC・Direct Connect Gateway・Site-to-Site VPN をアタッチしたうえで、Transit Gateway ルートテーブルで全トラフィックを中央の検査 VPC（AWS Network Firewall）へ誘導するハブ＆スポーク構成を採用する",
        "AWS PrivateLink（インターフェースエンドポイント）のみを 40 VPC すべてに双方向作成して L3 ルーティングテーブルを自動交換させる"
      ],
      correct: 2,
      explanation: "VPC ピアリングは推移的ルーティング（Transitive Peering）をサポートしないため、40 VPC をフルメッシュ接続すると 40 × 39 / 2 = 780 本ものピアリングと膨大なルートテーブル管理が必要となり、オンプレミス中継や中央ファイアウォール検査も困難になります。AWS Transit Gateway を採用すればハブ＆スポーク型で 40 本のアタッチメントに集約でき、ルートテーブル分割によって全東西通信を中央の AWS Network Firewall 検査 VPC へ一貫して誘導できます。PrivateLink は特定サービスへの片方向 L4/プライベート公開向けです。"
    },
    {
      id: "sc-cloud2-awssaa-storage-kms-secrets",
      termId: "cloud-secrets-manager",
      examCodes: ["aws-saa", "aws-clf"],
      domain: "ストレージ選定と暗号化・機密管理",
      prompt: "複数アベイラビリティゾーン（AZ）にまたがる Auto Scaling グループ内の Linux EC2 インスタンス 12 台すべてから、共通のコンテンツファイル群を POSIX ファイルシステムとして同時に読み書きマウントしたい。さらにアプリケーションが利用する Amazon RDS のデータベース接続パスワードは、ソースコードや環境変数ファイルに平文保存せず、AWS KMS のカスタマーマネージドキー（CMK）で暗号化したうえで 30 日ごとに自動ローテーションさせたい。これら 2 要件を満たす AWS サービスの組み合わせはどれか。",
      choices: [
        "単一の Amazon EBS（gp3）ボリュームを 3 AZ の 12 台の EC2 へ同時マウントし、DB パスワードは AWS Systems Manager Parameter Store の標準パラメータに平文保存する",
        "複数 AZ から NFSv4 で同時マウントできる Amazon EFS をファイル共有基盤とし、DB 認証情報は AWS KMS で暗号化＋組み込み自動ローテーション機能を備えた AWS Secrets Manager で管理する",
        "Amazon S3 バケットをそのまま Linux の POSIX ブロックデバイスとしてフォーマットし、DB パスワードは IAM ユーザーアクセスキーの定期手動交換で代替する",
        "EC2 インスタンスストアを AZ 間で同期共有し、DB パスワードは EC2 のユーザーデータ（User Data）スクリプトへ平文記述する"
      ],
      correct: 1,
      explanation: "Amazon EFS は複数 AZ にまたがる多数の Linux EC2 インスタンスから同時に POSIX 準拠（NFSv4）で読み書き共有できるマネージドファイルストレージです（EBS は単一 AZ 制約があり、Multi-Attach 対応ボリュームもクラスタファイルシステムなしでの同時 POSIX 書き込みには適しません。S3 はオブジェクトストレージ、インスタンスストアは揮発性ローカルディスクです）。また AWS Secrets Manager は KMS 暗号化に加え、Amazon RDS 等の認証情報を Lambda 連携で安全に自動ローテーションする標準機能を提供します。"
    },

    // =========================================================================
    // 4. Google Cloud Associate Cloud Engineer（gcp-ace：7問）
    // =========================================================================
    {
      id: "sc-cloud2-gcpace-hierarchy-iam",
      termId: "gcp-project-folder-organization",
      examCodes: ["gcp-ace"],
      domain: "クラウドソリューション環境の設定・IAM 統制",
      prompt: "ある企業は Google Cloud で営業部と開発部の 2 事業部を持ち、開発部配下に 15 個のプロジェクトを運用している（今後も増加予定）。監査チームのメンバー全員に対し、開発部配下の全プロジェクト（将来追加される新規プロジェクトも含む）における Compute Engine インスタンスの閲覧権限だけを最小権限の原則に沿って一括付与し、営業部プロジェクトや Cloud Storage データへの権限は与えたくない。最も適切なリソース階層と IAM 設計はどれか。",
      choices: [
        "組織（Organization）レベルで各監査担当者の個人 Google アカウントに基本ロール `roles/viewer` を直接付与する",
        "開発部の 15 プロジェクトすべてに対し、監査メンバー個人ごとに基本ロール `roles/editor` を個別付与して管理する",
        "開発部フォルダ配下の各プロジェクトで監査チームに事前定義ロール `roles/compute.admin` を付与し、削除操作だけを運用ルールで禁止する",
        "組織配下に「開発部」フォルダ（Folder）を作成して開発部プロジェクトを集約し、監査チームの Google グループに対して開発部フォルダレベルで事前定義ロール `roles/compute.viewer` を付与する"
      ],
      correct: 3,
      explanation: "Google Cloud の IAM ポリシーは「組織 → フォルダ → プロジェクト → リソース」の階層で下位へ継承されます。「開発部」フォルダへ付与すれば既存 15 プロジェクトと将来追加される新規プロジェクトへ自動継承され、営業部プロジェクトには波及しません。また最小権限の原則に従い、全サービスの読み取りを許す基本ロール（`roles/viewer` 等）は避け、必要最小限の事前定義ロール（`roles/compute.viewer`）を個人ではなく Google グループへ付与するのが GCP ベストプラクティスです。"
    },
    {
      id: "sc-cloud2-gcpace-mig-https-lb",
      termId: "gcp-cloud-load-balancing",
      examCodes: ["gcp-ace"],
      domain: "コンピュートとグローバル負荷分散のデプロイ",
      prompt: "Compute Engine 上でステートレスな Web アプリケーションを運用している。要件は次の 3 点である。①特定ゾーンに障害が起きても別ゾーンの VM で無停止継続し、プロセス応答停止した異常 VM は自動再作成（Autohealing）する、②CPU 使用率 65% を超えたら自動で VM 台数を増減させる、③単一のグローバル外部エニーキャスト IP アドレスで東京と米国の複数リージョンバックエンドへユーザー最寄りルーティングし、URL パス（`/api/*` と `/static/*`）でバックエンドを振り分けたい。最適な構成はどれか。",
      choices: [
        "インスタンステンプレートを基に複数ゾーンへ分散するリージョンマネージドインスタンスグループ（リージョン MIG）を各リージョンに作成して Autohealing・オートスケーリングを設定し、前段にグローバル外部アプリケーションロードバランサ（HTTPS LB）を配置する",
        "非マネージドインスタンスグループ（UMIG）へ手動作成した VM を登録し、リージョン内部パススルーネットワークロードバランサで URL パス振り分けとグローバルルーティングを行う",
        "単一ゾーンの MIG に最大インスタンス数 100 を設定し、Cloud DNS のラウンドロビン A レコードだけで異常 VM の自動再作成と URL パスルーティングを実装する",
        "各 VM へ個別の静的外部 IP を割り当て、Compute Engine のライブマイグレーション機能だけでゾーン全体障害時のフェイルオーバーを自動実行させる"
      ],
      correct: 0,
      explanation: "リージョン MIG（Managed Instance Group）は同一リージョン内の複数ゾーンに VM を自動分散してゾーン障害に耐え、ヘルスチェックに基づく Autohealing とメトリクスベースのオートスケーリングを提供します。前段にグローバル外部アプリケーションロードバランサを置くことで、単一のグローバルエニーキャスト IP による最寄りリージョンへの自動ルーティングと L7 URL マップ振り分けが可能になります。非マネージドグループは自動修復や自動スケール非対応であり、ライブマイグレーションはホスト保守向けでゾーン全体障害には対応できません。"
    },
    {
      id: "sc-cloud2-gcpace-vpc-firewall-cloud-nat",
      termId: "nat-gateway",
      examCodes: ["gcp-ace"],
      domain: "VPC ネットワークとファイアウォール設計",
      prompt: "セキュリティ要件の厳しい VPC のプライベートサブネットに、外部 IP アドレスを一切持たない Compute Engine VM 群を配置している。①これらのプライベート VM から外部インターネット上の OS パッケージリポジトリへセキュリティパッチ取得のための送信（Egress）接続だけを可能にし、外部からの着信（Ingress）は一切受け付けたくない。②さらにフロントエンド VM 群からバックエンド VM 群への TCP 8443 通信のみを VPC ファイアウォールルールで許可する際、VM のメタデータ編集権限を持つ開発者がタグを書き換えて成りすますリスクを防ぎたい。最適な設計はどれか。",
      choices: [
        "すべてのプライベート VM へ一時外部 IP を付与し、Ingress の `0.0.0.0/0` を許可したうえで OS 内の `ufw` だけで着信を遮断し、VPC ファイアウォールはネットワークタグのみで識別する",
        "限定公開の Google アクセス（Private Google Access）だけを有効にすれば外部のサードパーティ製 OS リポジトリへも接続可能になり、ファイアウォールはサブネット CIDR だけで全ポート許可する",
        "Cloud Router と Cloud NAT を構成してプライベート VM からの送信専用インターネット接続を提供し、VPC ファイアウォールルールではネットワークタグではなく IAM 権限と結びついたサービスアカウント（`--source-service-accounts` / `--target-service-accounts`）を指定する",
        "VPC ネットワークピアリングで Google のパブリックインターネットへ直接ピアリングし、全 VM に同一の `default` サービスアカウントを割り当てる"
      ],
      correct: 2,
      explanation: "Cloud NAT（Cloud Router と連携）は外部 IP を持たないプライベート VM から外部インターネットへの送信（Egress）接続のみを安全に提供し、外部からの新規着信を許しません（限定公開の Google アクセスは Google API/サービス専用であり外部サードパーティリポジトリには到達できません）。また VPC ファイアウォールでネットワークタグではなくサービスアカウントをソース／ターゲットに指定すると、IAM の `iam.serviceAccountUser` 権限なしに成りすましできないためセキュリティ強度が大きく向上します。"
    },
    {
      id: "sc-cloud2-gcpace-gke-autopilot-autoscaling",
      termId: "gcp-gke-autopilot",
      examCodes: ["gcp-ace"],
      domain: "GKE クラスタ設計と運用",
      prompt: "アプリ開発者 5 名のスタートアップが Google Kubernetes Engine（GKE）でマイクロサービスを本番運用しようとしている。インフラ専任者が不在のため「ワーカーノードのマシンタイプ選定、OS セキュリティパッチ適用、CIS 準拠のノードハードニング、およびノードプールのキャパシティ管理の運用負荷を極力ゼロにし、稼働中 Pod が要求した CPU・メモリ・エフェメラルストレージ分だけの従量課金へ最適化したい」。選択すべき GKE 運用モードと、逆に別モードを選ぶべきケースの組み合わせとして正しいものはどれか。",
      choices: [
        "GKE Standard モードを選び、ノードプールのオートスケーリングを無効にして常時最大ノード数を固定確保する。逆に特権コンテナ（`privileged: true`）が必要な場合に GKE Autopilot を選ぶ",
        "GKE Autopilot モードを選ぶ。Autopilot では Google がノード構成・パッチ・スケーリング・セキュリティ強化を全面管理し Pod リクエスト単位で課金される。一方、特権 DaemonSet・カスタムカーネルパラメータ調整・独自ノード管理が必要な場合は GKE Standard モード（＋クラスタオートスケーラ）を選ぶ",
        "GKE Autopilot モードはノードへの SSH ログインと自由な `privileged: true` コンテナ実行を標準許可しているため、カーネルチューニングが必要なシステムにこそ最適である",
        "GKE Standard モードと GKE Autopilot モードは課金体系もノード管理責任も完全に同一であり、違いはリージョン配置かゾーン配置かだけである"
      ],
      correct: 1,
      explanation: "GKE Autopilot はノードのプロビジョニング・アップグレード・自動スケーリング・セキュリティハードニングを Google がフルマネージドで担い、稼働中 Pod のリソースリクエスト（CPU/メモリ/ストレージ）単位で課金されるため運用負荷とアイドルコストを最小化できます。その代わり、ノードへの SSH や特権コンテナ実行、一部ホストレベル設定はセキュリティ保護のため制限されるため、カスタムカーネルや特権 DaemonSet が必須なワークロードでは GKE Standard モードを選定します。"
    },
    {
      id: "sc-cloud2-gcpace-gcs-classes-lifecycle",
      termId: "storage-tiers-lifecycle",
      examCodes: ["gcp-ace"],
      domain: "データストレージとライフサイクル管理",
      prompt: "毎日大量に生成される取引監査ログを Cloud Storage へ保存している。アクセス頻度の要件は次の通りである。①作成から 30 日間は分析ジョブから毎日頻繁に参照する、②31 日目〜90 日目は月 1 回未満の参照、③91 日目〜365 日目は四半期に 1 回未満の参照、④1 年経過後は法令保管のため数年に 1 回あるかないかの監査時のみ取り出し、作成から 7 年後に自動削除したい。Cloud Storage の各クラスの最小保存期間と早期削除課金ルールを踏まえた最適なライフサイクル設計はどれか。",
      choices: [
        "作成直後から Archive クラスへ直接保存し、毎日分析ジョブで読み出したうえで 30 日後に Standard クラスへ昇格させる",
        "すべてのログを 7 年間ずっと Standard クラスに保持し、コスト削減のために手動でバケットを別リージョンへ毎月コピーする",
        "Standard → 10 日後に Nearline → 30 日後に Coldline → 60 日後に Archive へ遷移させれば最小保存期間をすべて満たし早期削除料金は一切発生しない",
        "初期クラスを Standard とし、ライフサイクルルールで 30 日経過後に Nearline（最小保存 30 日）、90 日経過後に Coldline（最小保存 90 日）、365 日経過後に Archive（最小保存 365 日）へ自動遷移させ、2,555 日（7 年）経過後に `Delete` アクションで自動削除する"
      ],
      correct: 3,
      explanation: "Cloud Storage の各ストレージクラスはアクセス頻度に応じた保存単価・取り出し料金と「最小保存期間」を持ちます（Standard：なし、Nearline：30 日、Coldline：90 日、Archive：365 日）。最小保存期間を満たす前に削除・上書き・他クラス移行すると残存期間分の早期削除料金が発生します。また Archive を毎日読み出すと取り出し料金・オペレーション料金が膨大になります。したがって Standard → 30日 Nearline → 90日 Coldline → 365日 Archive → 7年後 Delete の段階的ライフサイクルルールが最適です。"
    },
    {
      id: "sc-cloud2-gcpace-observability-logging-trace",
      termId: "gcp-cloud-logging-trace",
      examCodes: ["gcp-ace"],
      domain: "運用の確保・可観測性とトラブルシューティング",
      prompt: "Cloud Run と GKE で構成されるマイクロサービス基盤で「全リクエストのうち約 5% だけレスポンスが 4 秒以上かかる」という遅延障害が発生した。調査・長期分析・検知のため、次の 3 要件を Google Cloud Observability で実装したい。①サービス間のどの RPC 呼び出しや DB クエリが時間を消費しているか分散スパン単位で可視化する、②Cloud Logging に集約される監査ログとアプリエラーログを長期 SQL 分析用に BigQuery へ自動エクスポートする、③99 パーセンタイルレイテンシが 2 秒を超過したら Slack へ自動通知する。正しい組み合わせはどれか。",
      choices: [
        "①Cloud Trace ／ ②Cloud Logging のログシンク（Log Sink）で BigQuery へルーティング ／ ③Cloud Monitoring のアラートポリシー",
        "①Cloud Profiler のみ ／ ②Cloud Build でログを毎晩手動ダウンロード ／ ③Cloud Armor のセキュリティポリシー",
        "①Cloud Monitoring のダッシュボードのみ ／ ②VPC フローログの無効化 ／ ③Cloud Trace のアラート機能",
        "①Error Reporting のみ ／ ②Cloud Storage のバージョニング有効化 ／ ③Cloud Billing の予算アラート"
      ],
      correct: 0,
      explanation: "Cloud Trace はマイクロサービスを横断するリクエストのレイテンシ内訳を分散スパンとして収集・可視化し、ボトルネック特定に直結します。Cloud Logging のログシンク（Log Router）を使うと、フィルタ条件に一致するログを BigQuery・Cloud Storage・Pub/Sub へリアルタイム自動エクスポートできます。Cloud Monitoring はメトリクス（SLI やパーセンタイル遅延）の監視とアラートポリシーによる Slack / PagerDuty 通知を担います。Cloud Profiler は CPU/ヒープのプロファイリング、Error Reporting は例外スタックトレース集約向けです。"
    },
    {
      id: "sc-cloud2-gcpace-database-selection",
      termId: "gcp-cloud-spanner",
      examCodes: ["gcp-ace"],
      domain: "Google Cloud データベース選定",
      prompt: "3 つの新規プロダクトに対し、Google Cloud のマネージドデータサービスをそれぞれ選定したい。システム A：日米欧の複数大陸から同時にトランザクション書き込みが発生するグローバル金融決済台帳であり、リレーショナル SQL・外部整合性（強い ACID 整合性）・水平スケーリング・99.999% 可用性が必須。システム B：ペタバイト級の購買イベントログをサーバレスで高速 SQL アドホック分析するデータウェアハウス。システム C：モバイルアプリ向けにオフライン同期とリアルタイム変更リスナーを備えた NoSQL ドキュメント DB。正しい組み合わせはどれか。",
      choices: [
        "システム A：Cloud SQL ／ システム B：Cloud Bigtable ／ システム C：Memorystore for Redis",
        "システム A：Firestore ／ システム B：Cloud SQL ／ システム C：BigQuery",
        "システム A：Cloud Spanner ／ システム B：BigQuery ／ システム C：Firestore",
        "システム A：Cloud Bigtable ／ システム B：Cloud Spanner ／ システム C：Cloud SQL"
      ],
      correct: 2,
      explanation: "Cloud Spanner はグローバル規模の水平スケーリングとリレーショナル SQL・外部整合性（強い ACID 整合性）・マルチリージョン 99.999% SLA を両立する唯一のサービスです（Cloud SQL は単一リージョン主体の垂直スケール中心）。BigQuery はペタバイト規模の分析 SQL（OLAP）をサーバレス実行できるデータウェアハウスです（Bigtable は超低遅延のワイドカラム NoSQL 時系列/IoT 向け）。Firestore はモバイル・Web 向けのリアルタイム同期とオフライン対応を備えたドキュメント指向 NoSQL DB です。"
    },

    // =========================================================================
    // 5. Kubernetes and Cloud Native Associate（kcna：6問）
    // =========================================================================
    {
      id: "sc-infra2-kcna-control-plane-roles",
      termId: "k8s-control-plane",
      examCodes: ["kcna", "cka"],
      domain: "Kubernetes 基礎・コントロールプレーン",
      prompt: "Kubernetes クラスタへ新しい Deployment マニフェストを `kubectl apply` したところ、ReplicaSet と 3 つの Pod オブジェクト自体は作成されたが、すべての Pod が `Pending` 状態のままどのワーカーノードにも割り当てられない（ノードの CPU・メモリは十分空いており Taint も設定されていない）。一方で `kubectl get pods` の応答や、すでに稼働中の Pod への通信は正常に継続している。異常停止している可能性が最も高いコントロールプレーンコンポーネントはどれか。",
      choices: [
        "`etcd`（クラスタの永続 Key-Value ストア）",
        "`kube-scheduler`（未割当 Pod を監視し最適なノードを選定・バインドするコンポーネント）",
        "`kube-apiserver`（すべての REST API リクエストと認証認可を受け付ける窓口）",
        "`kube-controller-manager`（Deployment から ReplicaSet、ReplicaSet から Pod を生成する制御ループ群）"
      ],
      correct: 1,
      explanation: "`kube-scheduler` は `nodeName` が未設定（`Pending`）の Pod を監視し、リソース要求・Affinity・Taint などを評価して最適なノードへバインドします。そのため `kube-scheduler` が停止すると新規 Pod が `Pending` のまま進まなくなります。もし `kube-apiserver` や `etcd` が停止していれば `kubectl apply` や `kubectl get pods` 自体が失敗し、`kube-controller-manager` が停止していれば Deployment から ReplicaSet・Pod オブジェクト自体が生成されません。"
    },
    {
      id: "sc-infra2-kcna-pod-deploy-service-types",
      termId: "k8s-service",
      examCodes: ["kcna", "cka", "ckad", "gcp-ace"],
      domain: "Kubernetes ワークロードとサービス公開",
      prompt: "Deployment で管理している Web API の Pod 群は、障害復旧やローリングアップデートで再作成されるたびに Pod IP アドレスが変わる。①クラスタ内のフロントエンド Pod からのみ安定した仮想 IP とクラスタ内 DNS 名で呼び出したい内部バックエンド API、②パブリッククラウド（AWS / GCP / Azure 等）の外部ロードバランサを自動プロビジョニングしてインターネットから公開したいフロントエンド。①と②にそれぞれ選択すべき Service タイプと、Service が対象 Pod 群へトラフィックを届ける仕組みの正しい組み合わせはどれか。",
      choices: [
        "①`ClusterIP` ／ ②`LoadBalancer` を選定し、いずれも Service の `selector` と Pod の `labels` の一致によって動的に管理される Endpoints / EndpointSlice 経由で通信を転送する",
        "①`ExternalName` ／ ②`ClusterIP` を選定し、各 Pod の起動時 IP アドレスを Service マニフェストへ静的にハードコードする",
        "①`NodePort` ／ ②`Headless Service`（`clusterIP: None`）を選定し、クラスタ外からの直接アクセスには常に 30000〜32767 番ポートを顧客へ公開する",
        "①`LoadBalancer` ／ ②`NodePort` を選定し、ReplicaSet の名前と Service の名前が完全一致していればラベルセレクタなしで自動ルーティングされる"
      ],
      correct: 0,
      explanation: "`ClusterIP`（デフォルト）はクラスタ内部限定の安定した仮想 IP と DNS 名を提供し、`LoadBalancer` はクラウドプロバイダの外部ロードバランサを自動作成して外部公開します（内部的に NodePort と ClusterIP も兼ねます）。Service は Pod IP を直接固定するのではなく、ラベルセレクタ（`selector`）に一致し Readiness Probe を通過した Pod 群を Endpoints / EndpointSlice で動的追跡するため、Pod の再作成やスケールに自動追従します。"
    },
    {
      id: "sc-infra2-kcna-oci-cri-cni-csi",
      termId: "k8s-cri",
      examCodes: ["kcna", "cka"],
      domain: "コンテナオーケストレーション・標準インターフェース",
      prompt: "Kubernetes は特定のランタイム・ネットワーク・ストレージ実装にロックインされないよう、標準化されたプラグインインターフェースを採用している。①kubelet が `containerd` や `CRI-O` と通信し OCI 準拠コンテナを起動・停止するためのインターフェース、②Cilium や Calico などのプラグインが Pod への IP アドレス付与や NetworkPolicy 強制を担うインターフェース、③AWS EBS・Google Persistent Disk・Ceph などの外部ストレージを Pod へ動的にアタッチ・マウントするためのインターフェース。①〜③の正しい組み合わせはどれか。",
      choices: [
        "①CNI ／ ②CSI ／ ③CRI",
        "①CSI ／ ②CRI ／ ③CNI",
        "①OCI ／ ②CNI ／ ③CRI",
        "①CRI（Container Runtime Interface） ／ ②CNI（Container Network Interface） ／ ③CSI（Container Storage Interface）"
      ],
      correct: 3,
      explanation: "CRI は kubelet とコンテナランタイム（`containerd` / `CRI-O`）を繋ぐ gRPC インターフェース、CNI はコンテナネットワーク（Pod IP 割当・クラスタ内通信・NetworkPolicy）を担うプラグイン仕様（Calico / Cilium / Flannel 等）、CSI は各種ストレージシステムを Kubernetes の PersistentVolume として統合するための標準インターフェースです。なお OCI（Open Container Initiative）はコンテナイメージ仕様（Image Spec）と低レベルランタイム仕様（Runtime Spec：`runc` 等）を定める標準規格です。"
    },
    {
      id: "sc-infra2-kcna-observability-3-pillars",
      termId: "three-pillars-observability",
      examCodes: ["kcna"],
      domain: "クラウドネイティブ可観測性（Observability）",
      prompt: "CNCF エコシステムを活用してマイクロサービスの可観測性（メトリクス・ログ・トレースの 3 本柱）を構築している。①各 Pod が公開する `/metrics` HTTP エンドポイントから定期的に Pull（スクレイプ）して時系列データベースへ保存し、PromQL で集計・Alertmanager へ通知する仕組み、②特定のベンダーに依存しない単一の SDK・仕様・Collector でメトリクス・トレース・ログを計装し、Jaeger・Tempo・Prometheus などの複数バックエンドへ統一フォーマットで送出する CNCF プロジェクト。①と②の正しい組み合わせはどれか。",
      choices: [
        "①Fluentd ／ ②Grafana Loki",
        "①Jaeger ／ ②CoreDNS",
        "①Prometheus ／ ②OpenTelemetry",
        "①Alertmanager ／ ②Helm"
      ],
      correct: 2,
      explanation: "Prometheus は Pull 型（スクレイプ）で時系列メトリクスを収集し、PromQL クエリと Alertmanager によるアラート経路を担う CNCF の代表的な監視基盤です。OpenTelemetry（OTel）はメトリクス・ログ・分散トレースの計装 API/SDK・ワイヤプロトコル（OTLP）・Collector をベンダー中立で統一する CNCF 標準プロジェクトです。Fluentd と Loki は主にログ収集・集約、Jaeger は分散トレース専用バックエンド、Helm はパッケージマネージャです。"
    },
    {
      id: "sc-infra2-kcna-gitops-argocd-flux",
      termId: "gitops",
      examCodes: ["kcna", "terraform-associate"],
      domain: "クラウドネイティブアプリケーションデリバリー・GitOps",
      prompt: "これまで CI パイプラインから本番 Kubernetes クラスタへ直接 `kubectl apply` を実行する Push 型デプロイを採用していたが、①CI サーバにクラスタ管理者クレデンシャルを保持させるセキュリティリスクがある、②障害対応時に運用者が `kubectl edit` で手動変更した設定が Git と乖離（構成ドリフト）したまま放置されてしまう、という課題があった。Argo CD や Flux を導入する Pull 型 GitOps へ移行した場合の本質的な動作として正しいものはどれか。",
      choices: [
        "Git リポジトリを命令型シェルスクリプト置き場として使い、CI ツールから SSH で各ワーカーノードへ直接ログインしてコンテナを起動する",
        "Git リポジトリを宣言的な望ましい状態（Single Source of Truth）とし、クラスタ内に常駐するソフトウェアエージェントが Git の状態と実クラスタの状態を継続的に比較（リコンシリエーション）して自動同期・ドリフト修復を行うため、CI 側へクラスタ書き込み認証情報を渡さずに済む",
        "Argo CD や Flux は初回デプロイ時のみ Git を参照し、運用者が手動で `kubectl edit` した変更は自動的に Git リポジトリへ逆コミットして永続化する",
        "GitOps を導入すると Kubernetes コントロールプレーンの `kube-apiserver` と `etcd` が不要になり、Git リポジトリが直接 Pod をスケジューリングする"
      ],
      correct: 1,
      explanation: "GitOps の 4 原則（宣言的・バージョン管理され不変・自動 Pull・継続的リコンシリエーション）に基づき、Argo CD や Flux はクラスタ内部から Git リポジトリを継続監視します。実環境が Git の宣言状態と乖離（ドリフト）すると即座に検知・自動修復（Self-Heal）でき、さらにクラスタ外部の CI 基盤へ高権限なクラスタ資格情報を渡す必要がなくなるためセキュリティと監査性が大きく向上します。"
    },
    {
      id: "sc-infra2-kcna-autoscaling-hpa-vpa-ca",
      termId: "cluster-autoscaler-karpenter",
      examCodes: ["kcna", "cka", "ckad"],
      domain: "スケーリングとリソース最適化",
      prompt: "アクセス急増に伴い Horizontal Pod Autoscaler（HPA）が Web API のレプリカ数を 4 から 12 へ増やしたが、追加された Pod のうち 5 つが `0/3 nodes are available: 3 Insufficient cpu` で `Pending` のまま起動できなくなった。あわせて、別のステートフルな単一バッチ Pod についてはレプリカを増やすのではなく、実使用量に応じてコンテナの CPU / メモリリクエスト値を自動調整したい。これら 2 つの要件を満たすコンポーネントと運用上の注意点として正しいものはどれか。",
      choices: [
        "ノード不足による `Pending` Pod の解消には Cluster Autoscaler（または Karpenter）を導入してワーカーノード自体を自動追加し、単一 Pod のリソース適正化には Vertical Pod Autoscaler（VPA）を用いる。なお同一ワークロードに対し同じ CPU / メモリ指標で HPA と VPA を併用すると競合するため避ける",
        "HPA の `maxReplicas` を 50 へ引き上げれば、HPA 自身がクラウド API を直接呼び出して新しいワーカーノードを自動プロビジョニングしてくれる",
        "VPA を導入すれば `Pending` の Web API Pod 向けに新規ワーカーノードが自動起動し、さらにコンテナを再起動することなくメモリ上限を無制限に拡張できる",
        "Kubernetes の `kube-scheduler` はノード容量が不足しても自動的に CPU を仮想倍増させるため、追加のオートスケーラは一切不要である"
      ],
      correct: 0,
      explanation: "HPA は Pod のレプリカ数（水平）を増減させますが、ワーカーノードのキャパシティ自体を増やす機能はありません。ノード容量不足で `Pending` になった Pod を解消するには、クラスタのノード台数自体を増減する Cluster Autoscaler（または Karpenter）が必要です。一方 VPA は個別 Pod の CPU/メモリ `requests`/`limits`（垂直）を最適化します。同一メトリクス（CPU/Memory）に対して HPA と VPA を同時に有効化すると互いにスケール操作が競合するため、併用を避けるのが実務・試験の重要ポイントです。"
    },

    // =========================================================================
    // 6. HashiCorp Certified: Terraform Associate（terraform-associate：9問）
    // =========================================================================
    {
      id: "sc-infra2-tf-workflow-state-import",
      termId: "terraform-import-moved-blocks",
      examCodes: ["terraform-associate", "gcp-ace"],
      domain: "コアワークフローと既存リソース取り込み",
      prompt: "本番環境でコンソールから手動作成されていたクラウドストレージバケットを、サービス無停止（削除・再作成なし）で既存の Terraform 構成管理下へ取り込みたい。また、取り込み後にリファクタリングのため Terraform コード内のリソースアドレスを `aws_s3_bucket.logs` から `aws_s3_bucket.audit_logs` へ変更する際にも、既存バケットが破棄・再作成されないようにしたい。Terraform 1.5 以降のベストプラクティスとして最も適切な手法はどれか。",
      choices: [
        "一度手動作成バケットを削除してから `terraform apply` で新規作成し、リネーム時は `terraform destroy` 後に再適用する",
        "`terraform refresh` を実行するだけで管理外のすべてのクラウドリソースが自動的に HCL コードと state ファイルへ取り込まれる",
        "コード内に宣言的な `import` ブロックを記述して `terraform plan`（必要に応じて `-generate-config-out`）で変更差分がないことを事前レビューしてから `terraform apply` で取り込み、リネーム時は `moved` ブロック（または `terraform state mv`）で state 上のアドレス移行を行う",
        "`terraform.tfstate` ファイルをテキストエディタで直接開いて JSON にバケット情報を手書き追記し、`serial` 番号を 0 にリセットする"
      ],
      correct: 2,
      explanation: "Terraform 1.5 以降で推奨される宣言的 `import` ブロックは、従来の `terraform import` コマンド（即時 state 書き換え）と異なり、`terraform plan` 段階で取り込み結果を事前レビューでき、`-generate-config-out` による HCL 自動生成にも対応します。またリソースのリネームやモジュール移動時に破棄・再作成を防ぐには、コードでレビュー可能な `moved` ブロック（または `terraform state mv`）を用います。`terraform refresh` は state 既登録リソースの最新化のみで、未管理リソースの取り込みはできません。"
    },
    {
      id: "sc-infra2-tf-modules-version-outputs",
      termId: "terraform-module",
      examCodes: ["terraform-associate"],
      domain: "Terraform モジュール設計と再利用",
      prompt: "ルートモジュールから Terraform Registry 上の公開ネットワークモジュール `module \"network\"` を呼び出して VPC とプライベートサブネットを作成し、そのサブネット ID 一覧を別の子モジュール `module \"app\"` の入力変数へ渡したい。子モジュール内の属性をルートモジュール経由で参照するための正しい定義方法と、公開レジストリモジュール参照時のバージョン管理ベストプラクティスの組み合わせはどれか。",
      choices: [
        "子モジュール内部のリソースはルートモジュールから `module.network.aws_subnet.private.id` のように直接参照できるため `output` ブロックは不要であり、`version` は常に省略して最新を自動取得する",
        "`module \"network\"` のソースコードを変更したら `terraform init` は不要で、即座に `terraform apply` を実行すればレジストリから新バージョンが自動ダウンロードされる",
        "子モジュール同士は互いに直接 `module.network.*` を参照し合うべきであり、ルートモジュールには変数の受け渡しを記述してはならない",
        "`network` 子モジュール内で `output \"private_subnet_ids\"` を明示的に宣言し、ルートモジュールから `module.network.private_subnet_ids` として `module \"app\"` の引数へ渡す。またレジストリモジュールには `version = \"~> 5.1.0\"` のようにバージョン制約を明示し、モジュール追加・バージョン変更後は `terraform init`（または `-upgrade`）を実行する"
      ],
      correct: 3,
      explanation: "Terraform の子モジュールはカプセル化されているため、内部リソースの属性をルートモジュールから参照するには子モジュール側に `output` ブロックの定義が必須です。ルートモジュールは `module.<MODULE_NAME>.<OUTPUT_NAME>` 形式で値を受け取り、別の子モジュールへ入力引数として渡します。またパブリックレジストリのモジュールは予期せぬ破壊的変更を防ぐため `version` 引数でバージョン制約を固定し、追加・変更時には `terraform init` でダウンロードする必要があります。"
    },
    {
      id: "sc-infra2-tf-count-vs-foreach",
      termId: "sw-terraform",
      examCodes: ["terraform-associate"],
      domain: "HCL 構成記述とメタ引数（count / for_each）",
      prompt: "入力変数 `iam_users = [\"alice\", \"bob\", \"carol\"]` に対し、`count = length(var.iam_users)` と `name = var.iam_users[count.index]` を用いて 3 つの IAM ユーザーを作成していた。後日、退職した先頭の `\"alice\"` だけをリストから削除して `terraform plan` を実行したところ、`\"alice\"` の削除だけでなく残すはずの `\"bob\"` と `\"carol\"` まで名前変更・再作成対象として計画されてしまった。この現象の原因と恒久対策として正しいものはどれか。",
      choices: [
        "Terraform のバグであり、`terraform apply -auto-approve` を 2 回連続で実行すればインデックスは自動補正される",
        "`count` はリソースを数値インデックス（`[0]`, `[1]`, `[2]`）でステート管理するため、先頭削除により後続要素のインデックスがずれて別リソース扱いになる。集合やマップのキーで一意に識別できる `for_each = toset(var.iam_users)` と `each.value` へ移行すべきである",
        "`count` の代わりに `depends_on` をリスト全要素へ付与すれば、先頭要素を削除しても後続の `count.index` は変化しなくなる",
        "リストの要素削除時には必ず末尾の `\"carol\"` を先頭へ複製する以外に回避方法はなく、`for_each` でも同じインデックスずれが発生する"
      ],
      correct: 1,
      explanation: "`count` メタ引数で作成した複数インスタンスは `aws_iam_user.this[0]`, `[1]`, `[2]` のように連番インデックスでステートに記録されます。そのためリストの先頭や途中の要素を削除すると後続のインデックスがすべて 1 つずつズレてしまい、無関係な既存リソースまで更新・再作成される事故を引き起こします。`for_each = toset(var.iam_users)`（またはマップ）を使えば `aws_iam_user.this[\"bob\"]` のようにキー名で追跡されるため、特定要素だけ安全に削除できます。"
    },
    {
      id: "sc-infra2-tf-providers-lockfile",
      termId: "terraform-provider",
      examCodes: ["terraform-associate"],
      domain: "プロバイダ管理と依存関係ロックファイル",
      prompt: "開発者のローカル環境（macOS arm64）で `terraform init` を実行してリポジトリへコミットしたところ、Linux（amd64）上で動作する CI/CD パイプラインの `terraform init` がプロバイダのチェックサム検証エラーで失敗した。また、チーム全員と CI でプロバイダバイナリのバージョンと整合性を厳密に統一したい。`.terraform.lock.hcl` と `.terraform/` ディレクトリの正しい扱い方はどれか。",
      choices: [
        "`.terraform.lock.hcl` はバージョン管理（Git）へ必ずコミットし、`.terraform/` ディレクトリは `.gitignore` で除外する。マルチプラットフォーム環境では `terraform providers lock -platform=linux_amd64 -platform=darwin_arm64` を実行して複数 OS/アーキテクチャ分のチェックサムをロックファイルへ記録する",
        "`.terraform.lock.hcl` はローカル専用の一時ファイルなので `.gitignore` に追加し、代わりに `.terraform/` 配下の巨大なプロバイダバイナリ一式を Git へコミットする",
        "CI 実行前に毎回 `.terraform.lock.hcl` を `rm -f` で削除してから `terraform init` を実行するのが HashiCorp の公式推奨である",
        "`required_providers` ブロックで `version` を指定すれば `.terraform.lock.hcl` は自動生成されず、プラットフォームごとのチェックサム検証も不要になる"
      ],
      correct: 0,
      explanation: "`.terraform.lock.hcl` はプロバイダの正確なバージョンと暗号学的チェックサムを記録し、チーム全員と CI で同一プロバイダを再現性高く検証するためのファイルであり、必ず Git へコミットすべきです（一方、ダウンロードされたプラグイン実体が格納される `.terraform/` は Git 除外）。異なる OS/CPU アーキテクチャを併用する場合は `terraform providers lock -platform=...` で対象プラットフォームのハッシュをロックファイルへ追記しておくことで CI のチェックサムエラーを防げます。"
    },
    {
      id: "sc-infra2-tf-variables-sensitive-state",
      termId: "terraform-state",
      examCodes: ["terraform-associate", "gcp-ace"],
      domain: "変数優先順位とシークレット保護",
      prompt: "データベースの初期パスワード変数 `db_password` に `sensitive = true` を設定した。この変数値として、①`variable` ブロックの `default`、②環境変数 `TF_VAR_db_password`、③作業ディレクトリの `terraform.tfvars`、④実行時コマンドライン引数 `-var=\"db_password=cli-secret\"` の 4 つすべてが指定されている状態で `terraform apply` を実行した。実際に採用される値と、`sensitive = true` のセキュリティ上の挙動として正しい組み合わせはどれか。",
      choices: [
        "②環境変数 `TF_VAR_db_password` が最優先で採用され、`sensitive = true` を設定した値は `terraform.tfstate` 内部でも AES-256 で自動暗号化される",
        "③`terraform.tfvars` が最優先で採用され、`sensitive = true` を設定すると `terraform.tfstate` にその属性自体が一切書き込まれなくなる",
        "④CLI 引数 `-var`（または `-var-file`）が最優先で採用される。`sensitive = true` は CLI 画面出力（`plan`/`apply`）上での表示を `(sensitive value)` としてマスクするが、`terraform.tfstate` ファイル内には依然として平文で保存されるためリモートバックエンドの暗号化と厳格なアクセス制御が不可欠である",
        "①`default` が常に最優先となり、同じ変数に複数ソースから値が与えられた場合は構文エラーで `terraform apply` が中断する"
      ],
      correct: 2,
      explanation: "Terraform の変数優先順位は（低→高）`default` → 環境変数 `TF_VAR_*` → `terraform.tfvars` → `*.auto.tfvars` → CLI の `-var` / `-var-file`（最優先）です。また試験最頻出の落とし穴として、`sensitive = true` は端末ログや画面出力への露出を抑止するだけであり、state ファイル内の値は平文のまま保存されます。したがってリモートバックエンドの保存時暗号化・最小権限アクセス制御、または動的シークレット連携が必須です。"
    },
    {
      id: "sc-infra2-tf-workspaces-hcp-drift",
      termId: "terraform-workspaces",
      examCodes: ["terraform-associate"],
      domain: "ワークスペース設計と HCP Terraform",
      prompt: "現在、単一の S3 バックエンド上で OSS の Terraform CLI ワークスペース（`terraform workspace new dev` / `prod`）を使って開発・本番環境を切り替えている。しかしセキュリティ監査で「本番環境だけはアクセスできる担当者を厳格に RBAC 分離し、本番用シークレット変数も開発者から隔離したうえで、コンソールでの手動改変による構成ドリフトを定期自動検知し、さらにポリシー違反（例：パブリック S3 作成）を apply 前に自動ブロックしたい」と指摘された。CLI ワークスペースの限界と推奨移行先の説明として正しいものはどれか。",
      choices: [
        "OSS の Terraform CLI ワークスペースはワークスペースごとに完全独立した IAM 権限管理と Sentinel ポリシー強制機能を標準内蔵しているため、そのまま使い続けるのが最も安全である",
        "HCP Terraform（旧 Terraform Cloud）のワークスペースも単一のローカル state ファイルを共有するため、本番と開発の RBAC 分離には対応していない",
        "CLI ワークスペースで `terraform workspace select prod` を実行すれば、自動的に定期スケジュールによるドリフト検知と Slack 通知が開始される",
        "OSS CLI ワークスペースは同一バックエンドと権限境界を共有するため本番/非本番の強固な権限分離には不向きである。HCP Terraform ワークスペース（または環境別に分離したディレクトリ＋独立バックエンド）へ移行することで、ワークスペース単位の独立した state・RBAC・機密変数・Health Assessment による定期ドリフト検知・Sentinel/OPA ポリシーチェックを実現できる"
      ],
      correct: 3,
      explanation: "HashiCorp 公式ドキュメントでも、OSS の CLI ワークスペースは同じバックエンド資格情報とアクセス境界を共有するため、本番と開発の厳格な権限分離や異なる認証情報が必要なケースには非推奨とされています。HCP Terraform（旧 Terraform Cloud）のワークスペースはそれぞれが独立した実行環境・state・RBAC・暗号化変数セットを持ち、Sentinel/OPA による Policy as Code や Health Assessment による定期ドリフト検知・継続的検証まで一元提供します。"
    },
    {
      id: "sc-infra2-tf-datasources-provisioners",
      termId: "terraform-data-sources",
      examCodes: ["terraform-associate"],
      domain: "データソースとプロビジョニング設計",
      prompt: "別チームが管理している既存 VPC のプライベートサブネット ID と、AWS が提供する最新の公式 Ubuntu AMI ID をハードコードせずに取得して EC2 インスタンスを作成したい。さらにその EC2 インスタンスへ Nginx と監視エージェントを組み込みたい。Terraform の公式ベストプラクティスに沿った最も適切な設計はどれか。",
      choices: [
        "既存 VPC や最新 AMI の取得には `resource` ブロックを新規定義し、Nginx の導入は常に `remote-exec` プロビジョナで SSH 接続して構築するのが第一選択である",
        "既存 VPC や最新 AMI の情報取得には読み取り専用の `data` ブロック（Data Sources）を使用し、EC2 のソフトウェア初期構成には `remote-exec` プロビジョナではなく Packer 等で事前ビルドしたイミュータブルイメージまたはクラウドネイティブな `user_data`（cloud-init）を採用する。プロビジョナは状態管理対象外のため「最後の手段（Last Resort）」に留める",
        "`data` ブロックで参照した既存 VPC は `terraform destroy` 実行時に自動的に一緒に削除されるため、共有 VPC には使用してはならない",
        "`local-exec` プロビジョナは Terraform の state ファイルでリモートサーバ内部のパッケージ状態を完全追跡・修復できるため、構成管理ツールを完全に代替できる"
      ],
      correct: 1,
      explanation: "Data Sources（`data` ブロック）は Terraform 管理外の既存インフラや最新 AMI 等を読み取り専用で参照する仕組みであり、`terraform destroy` でも破棄されません。一方、Provisioners（`local-exec` / `remote-exec`）は実行結果を Terraform の状態モデルで宣言的に追跡できず、ネットワーク到達性や認証情報も必要となり脆いため、HashiCorp 公式で明確に「Last Resort（最後の手段）」と位置付けられています。事前ビルド AMI（Packer）や `user_data` の利用が正解です。"
    },
    {
      id: "sc-infra2-tf-dynamic-lifecycle-replace",
      termId: "terraform-dynamic-blocks",
      examCodes: ["terraform-associate"],
      domain: "高度な HCL 構成とライフサイクル制御",
      prompt: "Terraform 構成の運用において、次の 3 つの要件を実装・操作したい。①セキュリティグループ内で許可ポートのリスト変数に応じて複数の `ingress` ネストブロックを動的に反復生成する、②本番データベースリソースが誤操作による `terraform destroy` や意図しない再作成で削除されるのを計画段階でエラー停止させて防ぐ、③OS が破損した特定の EC2 インスタンス `aws_instance.web` だけを次回 `apply` 時に強制的に破棄・再作成する。①〜③に対応する正しい機能・コマンドの組み合わせはどれか。",
      choices: [
        "①`dynamic \"ingress\"` ブロック ／ ②`lifecycle { prevent_destroy = true }` ／ ③`terraform apply -replace=\"aws_instance.web\"`",
        "①`for_each` を `resource` 直下ではなく `output` 内に記述 ／ ②`sensitive = true` ／ ③`terraform refresh -force`",
        "①`count` を `ingress` ネストブロック内へ直接記述 ／ ②`lifecycle { ignore_changes = all }` ／ ③`terraform state rm aws_instance.web`",
        "①`locals` で文字列連結 ／ ②`lifecycle { create_before_destroy = false }` ／ ③`terraform validate -replace`"
      ],
      correct: 0,
      explanation: "リソース内部の繰り返しネストブロック（`ingress` 等）をコレクションから動的に生成するには `dynamic` ブロック（＋`content` ブロック）を使用します。誤削除を plan/apply 段階でエラーブロックするには `lifecycle { prevent_destroy = true }` を設定します（なおコード自体からリソースブロックを削除した場合は無効になる点にも留意）。特定リソースの強制再作成には、非推奨となった旧 `terraform taint` に代わり、現在の推奨コマンド `terraform apply -replace=\"<ADDRESS>\"` を用います。"
    },
    {
      id: "sc-infra2-tf-iac-idempotency-vault",
      termId: "terraform-backend-state-locking",
      examCodes: ["terraform-associate"],
      domain: "ステートロック復旧とセキュアな認証設計",
      prompt: "CI ランナーが `terraform apply` の実行途中で強制終了（OOM）したため、リモートバックエンド（S3＋DynamoDB 等）上にステートロックが残留し、後続のデプロイがすべて `Error acquiring the state lock` で失敗するようになった。また監査部門から「CI に長期有効な静的 AWS アクセスキーを環境変数として保存している状態を廃止し、短寿命な認証情報へ移行せよ」と指摘された。ロック解除の安全な対処と認証設計の改善策の組み合わせはどれか。",
      choices: [
        "今後は同様のエラーを避けるためリモートバックエンドのロック機能を恒久的に `-lock=false` で無効化し、静的アクセスキーを `.tfvars` ファイルへ移動する",
        "リモートの `terraform.tfstate` ファイル自体を S3 から削除して再生成し、静的アクセスキーは `sensitive = true` の変数へ移す",
        "他のプロセスやチームメンバーが実際に `apply` を実行中でないことを確実に確認したうえで `terraform force-unlock <LOCK_ID>` で残留ロックを手動解除し、CI のクラウド認証には OIDC 連携または HashiCorp Vault による短寿命な動的シークレット（Dynamic Secrets）を採用する",
        "`terraform init -reconfigure` を実行すれば実行中のロックを安全に自動マージでき、静的アクセスキーは `.terraform.lock.hcl` に暗号化保存できる"
      ],
      correct: 2,
      explanation: "異常終了でステートロックが残留した場合、他に稼働中の Terraform プロセスがないことを厳格に確認したうえで `terraform force-unlock <LOCK_ID>` を実行するのが正しい復旧手順です（`-lock=false` の常用は同時書き込みによる state 破損を招きます）。また Terraform の実行認証に静的長期キーを使うと漏洩リスクが高いため、GitHub Actions 等からの OIDC 連携や HashiCorp Vault の動的シークレット（実行ごとに短寿命の一時資格情報を発行・自動失効）を採用するのがベストプラクティスです。"
    },

    // =========================================================================
    // 7. Cisco CCNA（ccna：6問）
    // =========================================================================
    {
      id: "sc-infra2-ccna-intervlan-roas-vs-svi",
      termId: "vlan",
      examCodes: ["ccna", "ccnp-encor"],
      domain: "ネットワークアクセス・VLAN 間ルーティング",
      prompt: "企業 LAN で VLAN 10（営業）と VLAN 20（開発）の VLAN 間ルーティングを Router-on-a-Stick（L2 スイッチとルータ間を 1 本の 1 Gbps 802.1Q トランクで接続しサブインタフェースで折り返す方式）で運用していたが、部署間の大容量ファイル転送が急増しトランクリンクが帯域ボトルネックとなった。コアへ L3 スイッチを導入して SVI（Switched Virtual Interface：`interface vlan 10` / `20`）へ移行した場合の動作と、SVI が `up/up` になるための必須条件として正しいものはどれか。",
      choices: [
        "L3 スイッチの SVI は外部ルータとのトランクを経由するため帯域は変わらないが、設定行数だけが少なくなる",
        "L3 スイッチはハードウェア ASIC（CEF）で高速に VLAN 間ルーティングできる。SVI が `up/up` かつルーティング機能するために、`ip routing` の有効化に加え、該当 VLAN が VLAN データベースに存在し、かつその VLAN に属する少なくとも 1 つのアクセスまたはトランクポートがアクティブ（STP Forwarding 状態）である必要がある",
        "L3 スイッチで `interface vlan 10` を作成するだけで VLAN 10 が自動作成され、`ip routing` コマンドやアクティブポートがなくても即座に `up/up` で他 VLAN へ転送できる",
        "SVI を使う場合はスイッチ上のすべてのアクセスポートを `no switchport` にしてルーテッドポートへ変換しなければならない"
      ],
      correct: 1,
      explanation: "Router-on-a-Stick は往復トラフィックが単一のトランク物理リンクを共有するためボトルネックになりやすい一方、L3 スイッチの SVI は内部バックプレーン＋ハードウェア ASIC によりワイヤスピードで VLAN 間転送できます。CCNA 頻出のトラブルシュート条件として、SVI が `up/up` になるには①`no shutdown`、②VLAN データベースに該当 VLAN が存在、③該当 VLAN を許可する少なくとも 1 つのポートがアップ（STP Forwarding）状態、さらに L3 転送にはグローバルで `ip routing` の有効化が必要です。"
    },
    {
      id: "sc-infra2-ccna-ospf-neighbor-rid",
      termId: "ospf",
      examCodes: ["ccna", "ccnp-encor"],
      domain: "IP 接続性・OSPF ルーティング",
      prompt: "ポイントツーポイント接続された 2 台のルータ R1 と R2 で OSPF（Area 0）を有効化したが、`show ip ospf neighbor` を確認するとネイバー状態が `EXSTART` または `EXCHANGE` のまま長時間停滞し `FULL` へ遷移しない（Hello パケット自体は相互受信できている）。さらに R1 に `router-id` コマンドを明示せず `Loopback0`（`10.255.0.1/32`）と物理 IF `GigabitEthernet0/0`（`203.0.113.1/30`）がアップしていた場合の OSPF ルータ ID 選出ルールとの正しい組み合わせはどれか。",
      choices: [
        "原因は Area ID または Hello/Dead タイマの不一致であり、ルータ ID は常に最大 IP を持つ物理インタフェース `203.0.113.1` が選ばれる",
        "原因はサブネットマスクの不一致であり、ルータ ID は物理インタフェースと Loopback の中で最小の IP アドレスが自動的に選ばれる",
        "原因は OSPF ネットワークタイプが両方とも Broadcast であるためであり、ルータ ID は MAC アドレスの最大値から自動生成される",
        "Hello は通過し DBD 交換段階（`EXSTART`/`EXCHANGE`）で停滞する典型原因は両端インタフェースの MTU 不一致である。また OSPF ルータ ID の優先順位は「①明示設定 `router-id` → ②アクティブな Loopback IF の最大 IP（`10.255.0.1`）→ ③アクティブな物理 IF の最大 IP」である"
      ],
      correct: 3,
      explanation: "OSPF で Area ID・サブネットマスク・Hello/Dead タイマ・認証が不一致の場合は Hello 段階で弾かれるためネイバー表に現れず `EXSTART` まで進みません。`EXSTART`/`EXCHANGE` で停滞する典型原因は両端インタフェースの MTU 不一致（DBD パケット記載の MTU が合わない）です（回避には MTU 統一、一時策として `ip ospf mtu-ignore`）。また OSPF ルータ ID は物理 IF より高い数値であっても明示 `router-id` → アクティブな Loopback IF の最大 IP → アクティブな物理 IF の最大 IP の順で決定されます。"
    },
    {
      id: "sc-infra2-ccna-acl-placement-implicit-deny",
      termId: "network-acl",
      examCodes: ["ccna", "ccnp-encor"],
      domain: "セキュリティ基礎・アクセス制御リスト（ACL）",
      prompt: "営業部サブネット（`192.168.10.0/24`）から経理サーバ（`10.0.50.10/32`）への SSH（TCP 22）通信だけを遮断し、営業部からのその他のすべての通信（経理サーバへの HTTPS 443 や他サブネットへのアクセス）は通常通り許可したい。Cisco ルータで拡張 ACL（Extended ACL）を作成・適用する際の最適な配置場所と構成上の必須ルールはどれか。",
      choices: [
        "不要なパケットがネットワーク内を無駄に流れるのを防ぐため送信元（営業部サブネット）に最も近いルータのインバウンド IF へ適用し、特定の `deny tcp 192.168.10.0 0.0.0.255 host 10.0.50.10 eq 22` の後に、末尾の暗黙の `deny any` で全通信が遮断されないよう `permit ip any any` を明示的に追加する",
        "拡張 ACL は宛先（経理サーバ）に最も近いルータのアウトバウンド IF へ配置するのが原則であり、末尾には暗黙の `permit ip any any` があるため許可行は書く必要がない",
        "標準 ACL（番号 1〜99）で送信元と宛先ポート番号 TCP 22 を指定し、送信元に最も近いインタフェースへ適用する",
        "拡張 ACL の先頭行に `permit ip any any` を記述し、2 行目に `deny tcp ... eq 22` を書けば例外的に SSH だけが遮断される"
      ],
      correct: 0,
      explanation: "拡張 ACL は送信元・宛先 IP・プロトコル・ポート番号を細かく条件指定できるため、不要なトラフィックを入口で即座に落とせる「送信元に最も近いルータのインバウンド」へ配置するのが原則です（標準 ACL は送信元 IP しか見ないため他通信を誤遮断しないよう「宛先に最も近い場所」へ配置）。また ACL は上から順番に評価され最初に一致した行で終了し、末尾には必ず暗黙の `deny any` が存在するため、特定拒否の後に `permit ip any any` を明記しないと全通信が止まります。"
    },
    {
      id: "sc-infra2-ccna-nat-static-dynamic-pat",
      termId: "napt-pat",
      examCodes: ["ccna"],
      domain: "IP サービス・NAT / PAT 設計",
      prompt: "社員 300 名が利用する社内 LAN（プライベート IP `192.168.0.0/22`）から、ISP より割り当てられたわずか 2 個のグローバル IP アドレス（`203.0.113.1` と `203.0.113.2`）だけを用いてインターネットへ接続する。①社員 300 台の PC が同時に Web 閲覧・クラウド利用できるようにしたい、②DMZ 上の自社公開 Web サーバ（`192.168.100.10`）だけはインターネットから常に固定の `203.0.113.2` で到達できるようにしたい。①と②に適用すべき NAT 方式の正しい組み合わせはどれか。",
      choices: [
        "①Dynamic NAT（ポート変換なしのプール割当） ／ ②PAT（NAT Overload）",
        "①Static NAT（300 台分を手動設定） ／ ②Dynamic NAT",
        "①PAT / NAT Overload（送信元ポート番号も変換して 1 つのグローバル IP `203.0.113.1` を多数ホストで共有） ／ ②Static NAT（`192.168.100.10` と `203.0.113.2` の 1 対 1 固定マッピング）",
        "①RIPv2 によるプライベート IP のインターネット直接広報 ／ ②Dynamic NAT"
      ],
      correct: 2,
      explanation: "Dynamic NAT（プール方式）は内部ホストと外部グローバル IP を 1 対 1 で動的に割り当てるため、グローバル IP が 1〜2 個しかなければ同時に 1〜2 台しか外へ出られません。300 台が同時通信するには IP アドレスに加えて TCP/UDP ポート番号でセッションを識別・多重化する PAT（Port Address Translation / Cisco の NAT Overload、`overload` キーワード）が必要です。一方、外部から常時着信を受ける公開サーバには 1 対 1 の固定変換を行う Static NAT が適します。"
    },
    {
      id: "sc-infra2-ccna-etherchannel-lacp-mismatch",
      termId: "etherchannel-lacp",
      examCodes: ["ccna", "ccnp-encor"],
      domain: "ネットワークアクセス・EtherChannel トラブルシュート",
      prompt: "異なるベンダーを含む 2 台のスイッチ SW1 と SW2 間を 2 本の 10 Gbps リンクで論理統合し、IEEE 802.3ad 標準の LACP で EtherChannel を構築した。しかし `show etherchannel summary` を確認するとリンクが束ねられず、ポート状態が `(I)`（stand-alone）または `(s)`（suspended）のままになっている。設定を確認したところ、SW1・SW2 の両端が `channel-group 1 mode passive` となっており、さらにトランクのネイティブ VLAN が SW1 は VLAN 1、SW2 は VLAN 99 になっていた。正しくバンドルを確立するための修正として正しいものはどれか。",
      choices: [
        "両端を Cisco 独自の PAgP（`auto` / `auto`）へ変更すれば、ネイティブ VLAN が異なっていても自動的にバンドルが確立する",
        "LACP で交渉を開始させるため少なくとも片側を `active`（推奨は両側 `active`）へ変更し、さらに両端ポートの速度・デュプレックス・トランク／アクセスモード・ネイティブ VLAN・許可 VLAN リストを完全一致させる",
        "両端を `mode passive` のまま残し、片側だけ STP の `portfast` を有効にすれば LACP ネゴシエーションが強制開始される",
        "2 本のリンクのうち片方を 1 Gbps、もう片方を 10 Gbps に変更すれば LACP が自動負荷分散モードへ移行する"
      ],
      correct: 1,
      explanation: "LACP（IEEE 標準：マルチベンダー対応）の `passive` 同士（PAgP における `auto` 同士）はどちらも相手のネゴシエーション開始を待ち続けるためバンドルが成立しません。少なくとも片側を `active` にする必要があります。さらに EtherChannel メンバーポート間で「速度」「デュプレックス」「アクセス/トランクモード」「ネイティブ VLAN」「許可 VLAN リスト」「アクセス VLAN」が不一致だとバンドル不可（suspended / err-disable 等）になるため完全一致が必須です。"
    },
    {
      id: "sc-infra2-ccna-wireless-dhcp-snooping-dai",
      termId: "dhcp-snooping",
      examCodes: ["ccna", "ccnp-encor"],
      domain: "レイヤ 2 セキュリティと無線 LAN 設計",
      prompt: "オフィス LAN のアクセススイッチ配下で、①社員が持ち込んだ家庭用ルータの不正 DHCP サーバから誤った IP・デフォルトゲートウェイが配布される障害、②偽装 ARP 応答による中間者攻撃（ARP スプーフィング）の双方を防止したい。あわせて同一フロアに複数台の 2.4 GHz 帯アクセスポイント（AP）を配置する際の同一チャネル干渉回避設計も行う。スイッチの L2 防御設定と 2.4 GHz 非重複チャネルの正しい組み合わせはどれか。",
      choices: [
        "すべてのクライアント接続ポートを `ip dhcp snooping trust` に設定して DAI を無効化し、2.4 GHz 帯はチャネル 1・2・3 を隣接配置する",
        "DHCP スヌーピングを無効にしたまま DAI（Dynamic ARP Inspection）だけを有効化し、2.4 GHz 帯は全 AP を同一のチャネル 6 に統一する",
        "ポートセキュリティで全ポートの MAC 上限を 100 に引き上げるだけで不正 DHCP と ARP スプーフィングを完全防御し、2.4 GHz 帯はチャネル 3・7・11 を使う",
        "正規 DHCP サーバが接続されたアップリンクポートのみを `ip dhcp snooping trust`（他ポートはデフォルトの untrusted）として DHCP スヌーピングを有効化し、生成されたバインディングデータベースを参照する DAI を有効にする。2.4 GHz 帯 AP は互いに重複しないチャネル 1・6・11 を交互に割り当てる"
      ],
      correct: 3,
      explanation: "DHCP スヌーピングは untrusted ポートからの DHCP Offer/ACK（サーバ応答）を遮断するため、正規 DHCP サーバ方向のポートだけを `trust` に設定します。さらに DAI（Dynamic ARP Inspection）は DHCP スヌーピングが構築した「IP・MAC・VLAN・ポート」のバインディングテーブルと照合して不正な ARP パケットを破棄します（テーブルがないと正当な DHCP クライアントの ARP も落とされます）。また 2.4 GHz 無線 LAN ではチャネル幅 20 MHz において 1・6・11 の 3 チャネルが非重複として隣接 AP 設計の基本となります。"
    },

    // =========================================================================
    // 8. Certified Kubernetes Administrator（cka：6問）
    // =========================================================================
    {
      id: "sc-infra2-cka-kubeadm-upgrade",
      termId: "kubeadm-cluster-upgrade",
      examCodes: ["cka", "cks"],
      domain: "クラスタアーキテクチャ・kubeadm アップグレード",
      prompt: "`kubeadm` で構築したセルフマネージド Kubernetes クラスタを v1.29.x から v1.30.x へ安全にマイナーアップグレードする作業を行う（稼働中ワークロードへの影響を最小化したい）。最初のコントロールプレーンノードおよび各ワーカーノードに対する正しいアップグレード手順と制約はどれか。",
      choices: [
        "①コントロールプレーンで `kubeadm` パッケージを更新 → `kubeadm upgrade plan` / `kubeadm upgrade apply v1.30.x` を実行 → `kubectl drain <node> --ignore-daemonsets` → `kubelet` と `kubectl` を更新・再起動 → `kubectl uncordon <node>`。②続けて各ワーカーノードを `drain` し `kubeadm` 更新 → `kubeadm upgrade node` → `kubelet`/`kubectl` 更新・再起動 → `uncordon` する。なおマイナーバージョンを 2 つ飛ばす直接アップグレード（例：v1.29 → v1.31）は非サポートである",
        "まず全ワーカーノードの `kubelet` を v1.30 へ先行アップグレードし、最後にコントロールプレーンの `kube-apiserver` を v1.30 へ上げればバージョン差異（Skew）ポリシーに適合する",
        "コントロールプレーンもワーカーノードも区別なく全ノードで同時に `kubeadm upgrade apply` を実行すれば、`kubectl drain` や `kubelet` 再起動は自動的に省略される",
        "ダウンタイムを減らすため、v1.29 から v1.30 をスキップして一気に v1.31 へ `kubeadm upgrade apply v1.31.0 --force` で直接飛び級アップグレードするのが公式推奨である"
      ],
      correct: 0,
      explanation: "Kubernetes のバージョン差異ポリシーにより `kubelet` は `kube-apiserver` より新しいバージョンにできないため、必ずコントロールプレーンを先にアップグレードしてからワーカーノードを更新します。最初のコントロールプレーンでは `kubeadm upgrade apply`、他のコントロールプレーンやワーカーノードでは `kubeadm upgrade node` を使い、ノード更新時は `kubectl drain --ignore-daemonsets` → `kubelet` 更新・再起動 → `kubectl uncordon` を行います。またマイナーバージョンは 1 つずつ順次（v1.29→v1.30→v1.31）上げる必要があります。"
    },
    {
      id: "sc-infra2-cka-rbac-scope",
      termId: "k8s-rbac",
      examCodes: ["cka", "ckad", "cks", "kcna"],
      domain: "アクセス制御・RBAC スコープ設計",
      prompt: "Kubernetes クラスタにおいて、複数の Namespace（`staging`, `payments`, `analytics`）ごとに同じ読み取り専用ルール（`pods`, `deployments` の `get`, `list`, `watch`）を再利用したい。今回、決済チームの ServiceAccount `pay-viewer`（`payments` Namespace 所属）に対し、既存の `ClusterRole` である `app-readonly` を再利用しつつ「`payments` Namespace 内のリソースだけに限定して」閲覧権限を付与したい。最小権限に沿う正しい RBAC リソース設計はどれか。",
      choices: [
        "`ClusterRole` である `app-readonly` は `ClusterRoleBinding` でしか参照できないため、`ClusterRoleBinding` で `pay-viewer` へ紐づけたうえで `metadata.namespace: payments` を指定する",
        "`ClusterRole` はノードや永続ボリューム等の非 Namespace リソース専用なので Pod や Deployment には使えず、全 Namespace に同一の `Role` を手動複製するしかない",
        "`payments` Namespace 内に `RoleBinding` を作成し、`roleRef` で `kind: ClusterRole` / `name: app-readonly` を参照して `subjects` に `pay-viewer` を指定する。`RoleBinding` 経由で `ClusterRole` を参照した場合、権限スコープはその `RoleBinding` が存在する Namespace 内のみに限定される",
        "`pay-viewer` を `system:masters` グループへ追加すれば、`payments` Namespace 内の読み取り専用権限だけが安全に付与される"
      ],
      correct: 2,
      explanation: "Kubernetes RBAC の重要な設計パターンとして、`ClusterRole` はクラスタ全体（`ClusterRoleBinding`）だけでなく、特定の Namespace に配置した `RoleBinding` の `roleRef` からも参照できます。このとき付与される権限はその `RoleBinding` の Namespace（`payments`）内に厳格に限定されるため、共通ロール定義を再利用しつつ最小権限を保てます。`ClusterRoleBinding` は常にクラスタ全体（全 Namespace）に適用され、`system:masters` は RBAC 評価をバイパスする最強のクラスタ管理者権限です。"
    },
    {
      id: "sc-infra2-cka-pv-pvc-storageclass-reclaim",
      termId: "k8s-storageclass",
      examCodes: ["cka", "ckad", "kcna"],
      domain: "ストレージ設計・StorageClass とライフサイクル",
      prompt: "マルチ AZ の Kubernetes クラスタ上で本番データベース用の永続ストレージを StorageClass による動的プロビジョニングで運用する。要件は次の 2 点である。①誤操作で PVC（PersistentVolumeClaim）が削除されてしまった場合でも、背後のクラウドブロックボリューム（EBS / Persistent Disk）とデータ自体は自動削除せず保全したい、②PVC 作成直後に別 AZ へボリュームが作られてしまい、Pod のスケジューリング先 AZ と合わず `volume node affinity conflict` で起動失敗する事故を防ぎたい。StorageClass に設定すべきフィールドの正しい組み合わせはどれか。",
      choices: [
        "`reclaimPolicy: Delete` および `volumeBindingMode: Immediate`",
        "`reclaimPolicy: Retain` および `volumeBindingMode: WaitForFirstConsumer`",
        "`reclaimPolicy: Recycle` および `allowVolumeExpansion: false`",
        "`reclaimPolicy: Delete` および `accessModes: ReadWriteMany` のみ"
      ],
      correct: 1,
      explanation: "`reclaimPolicy: Retain` を設定すると、PVC が削除されても PV は `Released` 状態となり背後の実データボリュームは自動削除されずに保全されます（デフォルトの `Delete` は PVC 削除と同時にストレージ実体も消去されます）。また `volumeBindingMode: WaitForFirstConsumer` を指定すると、PVC 作成時ではなく実際にその PVC を使う Pod がスケジュールされるノード（AZ）が確定してから同一トポロジ（AZ）に PV が動的作成されるため、AZ 不一致による Pod 起動失敗を防げます。"
    },
    {
      id: "sc-infra2-cka-coredns-service-troubleshoot",
      termId: "coredns-k8s",
      examCodes: ["cka", "ckad", "kcna"],
      domain: "サービス・ネットワーキング障害切り分け",
      prompt: "`frontend` Namespace のアプリ Pod から、`backend` Namespace に存在する Service `api-svc`（ClusterIP）へ接続テストを行ったところ、①`curl http://api-svc` は `Could not resolve host` で失敗し、②`curl http://api-svc.backend.svc.cluster.local` へ変更すると名前解決は通るものの接続がタイムアウトした。さらに `kubectl get endpoints -n backend api-svc` を実行すると `<none>` と表示された。事象①と事象②のそれぞれの直接原因として最も適切なものはどれか。",
      choices: [
        "①CoreDNS Pod が全停止しているため名前解決できず、②`kube-proxy` が ClusterIP を割り当て忘れている",
        "①Service 名にはハイフン `-` を使えないため名前解決できず、②`frontend` と `backend` が別 Namespace なので Kubernetes はデフォルトで Namespace 間通信を全遮断している",
        "①クラスタ内 DNS は IPv6 専用であるため失敗し、②Service のタイプが `NodePort` ではなく `ClusterIP` のため Endpoints が生成されない",
        "①別 Namespace の Service を短縮名だけで引くことはできず、少なくとも `<service>.<namespace>`（`api-svc.backend`）以上の修飾名が必要である。②Endpoints が `<none>` になる直接原因は、Service の `spec.selector` が対象 Pod のラベルと一致していない、または対象 Pod が存在しない／Readiness Probe に失敗しているためである"
      ],
      correct: 3,
      explanation: "Pod の `/etc/resolv.conf` の検索ドメインは自 Namespace（`frontend.svc.cluster.local`）から始まるため、別 Namespace の Service へアクセスするには `api-svc.backend` または FQDN（`api-svc.backend.svc.cluster.local`）が必要です。また Kubernetes は NetworkPolicy を置かない限りデフォルトで別 Namespace 間通信を許可します。名前解決後に接続できず `kubectl get endpoints`（または `endpointslices`）が空（`<none>`）である場合は、Service の `selector` ラベル不一致か、バックエンド Pod が Ready 状態（Readiness Probe 成功）でないことが定番の根本原因です。"
    },
    {
      id: "sc-infra2-cka-scheduling-affinity-taints",
      termId: "taint-toleration",
      examCodes: ["cka", "ckad", "kcna"],
      domain: "ワークロードとスケジューリング制御",
      prompt: "高価な GPU 搭載ワーカーノード `gpu-node-1` をクラスタへ追加した。コストと性能の両面から、①「機械学習推論 Pod 以外の一般ワークロードは絶対に `gpu-node-1` へスケジュールさせない」、かつ②「機械学習推論 Pod 自身も通常の CPU ノードではなく必ず `gpu-node-1` にだけスケジュールさせる」という 2 条件を厳格に満たしたい。Taint / Toleration の挙動を踏まえた正しい設定の組み合わせはどれか。",
      choices: [
        "`gpu-node-1` に Taint（例：`accelerator=nvidia:NoSchedule`）とラベル（`accelerator=nvidia`）を付与し、機械学習推論 Pod に一致する Toleration を追加して一般 Pod を排除しつつ、さらに推論 Pod 側へ `nodeAffinity`（`requiredDuringSchedulingIgnoredDuringExecution`）または `nodeSelector` を併用して `gpu-node-1` への配置を強制する",
        "`gpu-node-1` に `NoSchedule` Taint を付与し、機械学習推論 Pod に一致する Toleration だけを設定すれば、推論 Pod は他の通常ノードへ一切配置されなくなる",
        "`gpu-node-1` にラベルを付けて推論 Pod に `nodeSelector` だけを設定すれば、他の一般ワークロードも自動的に `gpu-node-1` から締め出される",
        "推論 Pod のみに `PreferNoSchedule` の Taint を付与すれば、相互排他的な配置制御が単一設定で完結する"
      ],
      correct: 0,
      explanation: "CKA/CKAD で最重要の落とし穴です。Taint と Toleration は「そのノードを忌避させる（一般 Pod を寄せ付けない）」仕組みであり、Toleration を持つ推論 Pod が Taint のない通常ノードへスケジュールされることは防げません（つまり①は満たすが②を満たさない）。逆に `nodeSelector` / `nodeAffinity` だけでは推論 Pod を GPU ノードへ引き寄せられますが一般 Pod の流入を防げません（②は満たすが①を満たさない）。したがって Taint+Toleration と NodeAffinity（または NodeSelector）の併用が正解です。"
    },
    {
      id: "sc-infra2-cka-worker-notready-kubelet",
      termId: "kubelet",
      examCodes: ["cka", "cks"],
      domain: "クラスタ・ワーカーノード障害トラブルシューティング",
      prompt: "`kubectl get nodes` を実行したところワーカーノード `worker-02` が `NotReady` 状態になり、新規 Pod が配置されなくなった。該当ノードへ SSH ログインして調査したところ、`systemctl status kubelet` が `failed / inactive (dead)` となっており、`journalctl -u kubelet -n 50` には `/var/lib/kubelet/config.yaml` またはクライアント証明書（`/etc/kubernetes/kubelet.conf`）の読み込み・検証失敗エラーが記録されていた。復旧に向けた正しい切り分け・対処手順はどれか。",
      choices: [
        "コントロールプレーン上で `kubectl delete node worker-02` を実行すれば `kubelet` サービスが自動的に再起動して設定ファイルも修復される",
        "`worker-02` 上の `kube-apiserver` マニフェストを編集して `kubelet` の起動をスキップするよう設定する",
        "まず `containerd` 等のコンテナランタイム稼働状況を確認しつつ、`/var/lib/kubelet/config.yaml` や `/etc/kubernetes/kubelet.conf`（および systemd drop-in 定義のパス・証明書期限）の誤りを修復し、`systemctl daemon-reload && systemctl restart kubelet` で起動させたうえで `kubectl get nodes` の `Ready` 復帰を確認する",
        "ワーカーノード上の `etcd` デーモンを再起動して `/var/lib/etcd` を初期化すれば `kubelet` が自動的に `Ready` へ戻る"
      ],
      correct: 2,
      explanation: "ワーカーノード `NotReady` の切り分けでは、ノードへ SSH して①コンテナランタイム（`containerd`）の稼働、②`systemctl status kubelet` と `journalctl -u kubelet` によるエラー確認、③`/etc/systemd/system/kubelet.service.d/10-kubeadm.conf`・`/var/lib/kubelet/config.yaml`・`/etc/kubernetes/kubelet.conf`（証明書や API サーバエンドポイント）の整合確認と修復、④`systemctl daemon-reload && systemctl restart kubelet` を行うのが CKA 実技の王道手順です。ワーカーノードには `kube-apiserver` も `etcd` も稼働していません。"
    },

    // =========================================================================
    // 9. Certified Kubernetes Application Developer（ckad：6問）
    // =========================================================================
    {
      id: "sc-infra2-ckad-multicontainer-patterns",
      termId: "init-container",
      examCodes: ["ckad", "cka", "kcna"],
      domain: "アプリケーション設計・マルチコンテナ Pod パターン",
      prompt: "ソースコード変更が困難なレガシー Web アプリケーションを Kubernetes Pod へ移行する際、次の 2 要件をマルチコンテナ設計で解決したい。要件 1：メインのアプリコンテナが起動する前に、DB スキーママイグレーションと必須設定ファイルのダウンロードを順番に実行し、これらが正常終了（exit code 0）するまでメインコンテナを絶対に起動させたくない。要件 2：メインコンテナが共有 `emptyDir` ボリュームへ出力する独自フォーマットのテキストログをリアルタイムに読み取り、Prometheus 互換の標準メトリクス形式へ変換して外部へ公開する補助コンテナを常駐させたい。要件 1・2 に最適なパターンの組み合わせはどれか。",
      choices: [
        "要件 1：CronJob コンテナ ／ 要件 2：Ephemeral Container（エフェメラルコンテナ）",
        "要件 1：Init Container（初期化コンテナ） ／ 要件 2：Adapter パターン（Sidecar として常駐し出力フォーマットを標準化変換する補助コンテナ）",
        "要件 1：Ambassador コンテナ ／ 要件 2：Init Container（初期化コンテナ）",
        "要件 1：Readiness Probe の `exec` のみ ／ 要件 2：別 Deployment の単独 Pod で `emptyDir` を共有"
      ],
      correct: 1,
      explanation: "Init Container は通常のアプリコンテナ起動前に定義順で 1 つずつ直列実行され、すべてが成功終了するまでメインコンテナを起動させないため、DB マイグレーションや事前依存待機に最適です。また同一 Pod 内で `emptyDir` を共有しつつ独自ログやメトリクスを標準形式へ変換する補助コンテナは Adapter パターン（広義の Sidecar パターン）と呼ばれます（Ambassador は外部サービス接続を中継するプロキシ、Ephemeral Container は稼働中 Pod のデバッグ用であり常駐用途ではありません。また `emptyDir` は異なる Pod 間で共有できません）。"
    },
    {
      id: "sc-infra2-ckad-configmap-secret-update",
      termId: "k8s-configmap",
      examCodes: ["ckad", "cka", "gcp-ace"],
      domain: "アプリケーション設定・ConfigMap / Secret 反映挙動",
      prompt: "稼働中のアプリケーション Pod を再起動（ダウンタイムや接続切断）させることなく、ConfigMap `app-config` の設定変更を反映したい。アプリケーション自体は `/etc/config/settings.json` の変更を定期監視して再読み込みできる仕様になっている。ConfigMap を Pod へ注入する 3 方式（①`envFrom` による環境変数注入、②`volumeMounts` で `subPath` を指定した単一ファイルマウント、③`volumeMounts` で `subPath` を使わないディレクトリマウント）の自動更新挙動として正しい説明はどれか。",
      choices: [
        "①環境変数注入（`envFrom`）は ConfigMap 更新と同時に稼働中プロセスの環境変数が自動書き換えされるが、ボリュームマウントは一切自動更新されない",
        "②`subPath` を指定したファイルマウントのみが自動更新され、③ディレクトリマウントは更新されない",
        "①②③のどの方式であっても ConfigMap を更新すれば kubelet がすべての値を即座に自動反映するため、違いは存在しない",
        "①環境変数注入と②`subPath` 指定のボリュームマウントは Pod 再起動まで自動更新されない。③`subPath` を使わないディレクトリ単位のボリュームマウントのみ、kubelet の定期同期周期に従いシンボリックリンク経由でファイル内容が自動更新される"
      ],
      correct: 3,
      explanation: "Kubernetes の仕様上、①環境変数として注入した ConfigMap/Secret はプロセス起動時に固定されるため自動更新されません。②`subPath` を使ったファイルマウントも原子的なシンボリックリンク差し替え機構の対象外となるため自動更新されません。③`subPath` なしでディレクトリとしてボリュームマウントした場合のみ、kubelet が定期同期（キャッシュ TTL 後）で `..data` シンボリックリンクをアトミックに切り替え、Pod を再起動せずに最新の設定を反映できます。"
    },
    {
      id: "sc-infra2-ckad-job-cronjob-concurrency",
      termId: "k8s-job-cronjob",
      examCodes: ["ckad", "cka", "kcna"],
      domain: "バッチワークロード・Job と CronJob 設計",
      prompt: "2 つのバッチ処理仕様を Kubernetes マニフェストで実装する。仕様 A（日次分散処理 Job）：独立した 10 件のデータ変換タスクを「最大 3 Pod まで並列実行しつつ、合計 10 回正常終了したら Job 全体を完了」させたい。仕様 B（毎時 0 分実行の売上集計 CronJob）：データ量が多い回は処理に 65 分かかることがあり、前回起動した Job がまだ実行中のまま次のスケジュール時刻になった場合は、DB の二重集計を防ぐため「今回の新規 Job 起動をスキップし、実行中の前回 Job をそのまま完了させたい」。仕様 A・B の正しい設定組み合わせはどれか。",
      choices: [
        "仕様 A：Job に `completions: 10` および `parallelism: 3` を設定 ／ 仕様 B：CronJob に `concurrencyPolicy: Forbid` を設定",
        "仕様 A：Job に `backoffLimit: 10` および `activeDeadlineSeconds: 3` を設定 ／ 仕様 B：CronJob に `concurrencyPolicy: Replace` を設定",
        "仕様 A：Job に `parallelism: 10` のみ設定（`completions` 省略） ／ 仕様 B：CronJob に `concurrencyPolicy: Allow` を設定",
        "仕様 A：Deployment に `replicas: 10` を設定 ／ 仕様 B：CronJob に `suspend: true` を設定"
      ],
      correct: 0,
      explanation: "Job で `completions: 10` と `parallelism: 3` を組み合わせると、同時に最大 3 Pod が稼働し、累計 10 Pod が成功終了した時点で Job が完了します（`completions` を省略するとデフォルト 1 となり 1 回成功しただけで完了してしまいます）。また CronJob の `concurrencyPolicy` は、`Allow`（デフォルト：重複実行許可）、`Forbid`（前回実行中なら次回をスキップ）、`Replace`（実行中の前回 Job を強制中止して新規 Job で置換）の 3 種があり、二重集計を防ぎつつ前回処理を完了させる要件には `Forbid` が正解です。"
    },
    {
      id: "sc-infra2-ckad-ingress-gateway-api",
      termId: "k8s-gateway-api",
      examCodes: ["ckad", "cka", "kcna", "gcp-ace"],
      domain: "サービス公開・Ingress と Gateway API",
      prompt: "複数チームが共用する Kubernetes クラスタの HTTP/HTTPS 入口管理において、従来の `Ingress` リソースでは①インフラ担当者が管理する TLS 証明書・ロードバランサ設定とアプリ開発者が管理するルーティング設定が単一リソースに混在してしまう、②HTTP ヘッダ一致・クエリ書き換え・重み付けトラフィック分割（v1 に 90%・v2 に 10%）といった高度な L7 制御が Ingress コントローラ固有のアノテーション頼みになり移植性が低い、という課題が顕在化した。これらの課題を解決する Kubernetes 次世代標準 API とロール分離モデルの説明として正しいものはどれか。",
      choices: [
        "すべてのマイクロサービスを `NodePort` Service へ戻し、各アプリコンテナ内部で個別に TLS 終端と重み付け振り分けを実装する",
        "`Ingress` リソースに `spec.weights` と `spec.headers` を公式フィールドとして追加すればコントローラ非依存でロール分離できる",
        "Gateway API を採用し、インフラ提供者が `GatewayClass`、クラスタ運用者がリスナーや TLS を定義する `Gateway`、アプリ開発者が各自の Namespace でパス・ヘッダ一致や重み付けカナリア分割（`weight`）をコントローラ非依存の標準仕様で記述する `HTTPRoute` と役割分離する",
        "Gateway API は L4 の TCP 転送専用であり、HTTP パスベースルーティングや TLS 終端には引き続き `Ingress` しか使用できない"
      ],
      correct: 2,
      explanation: "Gateway API は従来の Ingress の限界を克服する Kubernetes 公式の次世代トラフィックルーティング仕様です。最大の特徴はロール指向（Role-Oriented）の分離設計（インフラ層 `GatewayClass`／クラスタ運用層 `Gateway`／アプリ開発層 `HTTPRoute`・`GRPCRoute`・`TCPRoute`）と、ヘッダマッチ・URL リライト・重み付けトラフィック分割（カナリア配信）をベンダー固有アノテーションなしで移植性高く表現できる点にあります。"
    },
    {
      id: "sc-infra2-ckad-resources-qos-oom",
      termId: "k8s-qos-classes",
      examCodes: ["ckad", "cka", "kcna"],
      domain: "リソース管理・QoS クラスと OOM トラブルシュート",
      prompt: "本番クラスタでワーカーノードのメモリが逼迫した際、最重要の決済 Pod がノードの Eviction（追放）対象に選ばれる優先度を最も低く（最後まで保護される `Guaranteed` QoS クラスに）したい。また同時に、別の集計バッチ Pod が `Status: OOMKilled`（Exit Code 137）で繰り返し再起動している事象の原因も突き止めたい。`Guaranteed` QoS クラスが付与される厳密な条件と、`OOMKilled` の原因の正しい組み合わせはどれか。",
      choices: [
        "Pod 内の 1 つ以上のコンテナに `limits.memory` だけを設定すれば `Guaranteed` になり、`OOMKilled` は CPU の `limits.cpu` を超過したときに発生する",
        "Pod 内のすべてのコンテナについて CPU と Memory の双方で `requests` と `limits` が明示され、かつ `requests == limits` である場合に `Guaranteed` となる（なお `limits` のみ指定すると自動的に同値の `requests` が補完される）。また `OOMKilled`（終了コード 137）はコンテナのメモリ使用量が `limits.memory` を超過し Linux カーネルの OOM Killer に強制終了された状態である",
        "Pod の全コンテナで `requests` も `limits` も一切指定しない場合に `Guaranteed` となり、`OOMKilled` はイメージ取得（ImagePull）に失敗した終了コードである",
        "`Guaranteed` QoS クラスは Pod マニフェストの `spec.qosClass: Guaranteed` を手動記述するだけで強制設定でき、`limits.memory` を超過しても CPU のようにスロットリングされるだけで終了しない"
      ],
      correct: 1,
      explanation: "Kubernetes の QoS クラスは Eviction 優先度（`BestEffort` → `Burstable` → `Guaranteed` の順に追放）を決定する重要概念であり、`spec` で直接指定するのではなくリソース定義から自動判定されます。全コンテナで CPU・Memory の `requests` と `limits` が一致すれば `Guaranteed` です。また CPU は `limits.cpu` を超えるとスロットリング（帯域制限）されるだけで殺されませんが、メモリは圧縮不可リソースのため `limits.memory` を超過するとカーネルの OOM Killer により SIGKILL（128 + 9 = 137、`OOMKilled`）で強制終了されます。"
    },
    {
      id: "sc-infra2-ckad-canary-bluegreen-rollback",
      termId: "canary-release",
      examCodes: ["ckad", "kcna"],
      domain: "デプロイ戦略とリリース切り戻し",
      prompt: "Deployment `web-app` のイメージを v2 へ更新した直後に HTTP 500 エラーが急増したため、即座に直前の安定リビジョンへ切り戻したい。あわせて次回の大型改修では、既存の v1 Pod（9 レプリカ）を稼働させたまま v2 Pod（1 レプリカ）を同一 Service のラベルセレクタ配下へ追加し、本番トラフィックの約 10% だけを v2 へ先行流入させてエラー率や遅延を確認してから全面切り替えするデプロイ戦略を採りたい。切り戻しコマンドとデプロイ戦略の正しい組み合わせはどれか。",
      choices: [
        "切り戻し：`kubectl delete deployment web-app` ／ デプロイ戦略：Recreate デプロイメント",
        "切り戻し：`kubectl rollout restart deployment/web-app` ／ デプロイ戦略：ブルーグリーンデプロイメント（全トラフィック一括切替）",
        "切り戻し：`kubectl scale deployment/web-app --replicas=0` ／ デプロイ戦略：インプレース更新",
        "切り戻し：`kubectl rollout undo deployment/web-app`（特定リビジョン指定時は `--to-revision=<N>`） ／ デプロイ戦略：カナリアリリース（Canary Release）"
      ],
      correct: 3,
      explanation: "`kubectl rollout undo deployment/web-app` は Deployment が保持する過去の ReplicaSet リビジョン履歴を用いて迅速かつ安全に直前の安定版へロールバックします（`rollout restart` は現在の不良テンプレートのまま Pod を再起動するだけなので切り戻しになりません）。また現行版と新版を並行稼働させ、少数のトラフィック（10% 等）から段階的に検証する手法はカナリアリリース（Canary Release）です（ブルーグリーンは同規模の新環境を用意して Service セレクタ切替等で一括切替する方式）。"
    },

    // =========================================================================
    // 10. Cisco CCNP Enterprise Core（ccnp-encor：6問）
    // =========================================================================
    {
      id: "sc-infra2-ccnp-vrf-lite",
      termId: "vrf-routing",
      examCodes: ["ccnp-encor"],
      domain: "エンタープライズ仮想化・VRF-Lite 設計",
      prompt: "グループ会社再編に伴い、完全に同一のプライベート IP アドレス空間（`10.10.0.0/16`）を重複使用している子会社 A と子会社 B の LAN を、1 台の共有エッジルータへ収容して互いに完全隔離したまま、それぞれ独立した OSPF ルーティングで上位ファイアウォールへ接続したい。MPLS コアを使わない VRF-Lite 構成の仕組みと、Cisco IOS XE でのインタフェース設定上の注意点として正しいものはどれか。",
      choices: [
        "VRF-Lite を用いると 1 台の物理ルータ内に独立した複数のルーティングテーブル（RIB）と転送テーブル（FIB/CEF）を仮想分割できるため、異なる VRF 間で同一 IP 空間 `10.10.0.0/16` の重複を許容できる。なお既存の IP アドレス設定済みインタフェースへ `vrf forwarding <VRF名>` を投入すると既存 IP 設定が自動削除されるため、VRF 紐付け後に IP を再設定する必要がある",
        "VRF-Lite を有効化してもグローバルルーティングテーブル 1 つを共有するため、子会社 A と子会社 B で IP アドレスが重複している場合は必ず片方の社内 IP を全面変更しなければならない",
        "VRF-Lite を動作させるには企業内すべてのスイッチとルータで MPLS LDP および MP-BGP（VPNv4）を有効にする必要がある",
        "VRF に所属するインタフェースから疎通確認を行う際は通常の `ping 10.10.1.1` だけで全 VRF を自動横断して応答が返る"
      ],
      correct: 0,
      explanation: "VRF-Lite は MPLS/MP-BGP なしで単体ルータや L3 スイッチの L3 ルーティング／転送テーブルを論理分割し、マルチテナント分離と重複 IP アドレス収容を実現します。実務・CCNP ENCOR 試験の超重要ポイントとして、インタフェースへ `vrf forwarding <NAME>` を設定すると既存の `ip address` が安全のため自動削除されるため再投入が必須であり、疎通確認時も `ping vrf <NAME> <IP>`・`show ip route vrf <NAME>` のように VRF を明示指定する必要があります。"
    },
    {
      id: "sc-infra2-ccnp-vxlan-evpn-mtu",
      termId: "vxlan",
      examCodes: ["ccnp-encor"],
      domain: "オーバーレイ仮想化・VXLAN EVPN と MTU 設計",
      prompt: "L3 Leaf-Spine アンダーレイ上に VXLAN＋MP-BGP EVPN ファブリックを構築した。テストとして Leaf 間のホスト同士で通常の小さな ICMP ping（64 バイト）は正常に通るにもかかわらず、1500 バイトのフルサイズパケットを伴う HTTPS や大容量ファイル転送がタイムアウト・極端な低速化を起こした。この障害の最も可能性の高い原因と、従来のマルチキャスト型 Flood-and-Learn VXLAN ではなく MP-BGP EVPN コントロールプレーンを採用する本質的利点の組み合わせはどれか。",
      choices: [
        "原因は VNI（24 ビット）の枯渇であり、EVPN はすべての L2 ブロードキャストを無制限にフラッディングして学習速度を高めるために使う",
        "原因は VXLAN が TCP 4789 で通信しているためウィンドウサイズが固定されることであり、EVPN はアンダーレイの IGP ルーティングを不要にする",
        "原因は VXLAN カプセル化（外部イーサネット＋IP＋UDP 4789＋VXLAN ヘッダ）で約 50 バイト以上のオーバーヘッドが加算されアンダーレイのデフォルト MTU 1500 を超過しているためであり、アンダーレイ全経路の MTU を 1550 以上（実務では 9000/9216 のジャンボフレーム）へ拡張する必要がある。また EVPN は MP-BGP（Type-2 ルート等）で MAC/IP 情報を事前にコントロールプレーン広告するため、データプレーンの ARP/BUM フラッディングを大幅に抑制できる",
        "原因は Spine スイッチにすべての VLAN SVI を作成していないためであり、EVPN を使うと VXLAN ヘッダ自体が不要になり MTU は 1500 のままで済む"
      ],
      correct: 2,
      explanation: "VXLAN は元の L2 イーサネットフレームを UDP（宛先ポート 4789）＋IP＋VXLAN ヘッダでカプセル化するため、IPv4 アンダーレイでも約 50 バイト（ドット1Q タグ含むと 54 バイト、IPv6 アンダーレイではさらに増加）のオーバーヘッドが発生し、DF ビット付き 1500 バイトパケットがドロップされて「小さい ping だけ通る」典型的な MTU ブラックホール症状が出ます。アンダーレイの MTU 拡大（ジャンボフレーム化）が必須です。また MP-BGP EVPN はコントロールプレーンで MAC/IP 到達性を事前配布（ARP Suppression 等）し、不要な BUM フラッディングを抑制します。"
    },
    {
      id: "sc-infra2-ccnp-sd-access-lisp-vxlan-sgt",
      termId: "sdn-architecture",
      examCodes: ["ccnp-encor", "ccna"],
      domain: "エンタープライズアーキテクチャ・Cisco SD-Access",
      prompt: "大規模キャンパスネットワークを刷新するため Cisco SD-Access（Catalyst Center / 旧 DNA Center によるコントローラベース SDN ファブリック）を導入する。従来の VLAN・サブネット単位の ACL 管理から脱却し、端末の物理接続ポートや IP アドレスに依存しないポリシー適用と自動化を実現したい。SD-Access ファブリックを構成する「①コントロールプレーン（エンドポイント EID とエッジスイッチ RLOC の位置解決）」「②データプレーン（ファブリック内のパケットカプセル化）」「③ポリシープレーン（グループ単位のマイクロセグメンテーション制御）」を担うプロトコル・技術の正しい組み合わせはどれか。",
      choices: [
        "①OSPF ／ ②GRE ／ ③標準 IP ACL",
        "①LISP（Locator/ID Separation Protocol） ／ ②VXLAN（GPO 拡張による SGT 伝搬） ／ ③Cisco TrustSec（SGT：Scalable Group Tag）",
        "①STP（RSTP） ／ ②MPLS ラベルスイッチング ／ ③DHCP スヌーピング",
        "①BGP EVPN のみ ／ ②IPsec ESP のみ ／ ③802.1Q ネイティブ VLAN タグ"
      ],
      correct: 1,
      explanation: "Cisco SD-Access の 3 プレーン構成は CCNP ENCOR および CCNA コントローラベースネットワーキングの核心トピックです。コントロールプレーンは LISP（ホストの ID である EID と収容エッジノードのアドレスである RLOC をマッピング）、データプレーンは VXLAN（VNI で L2/L3 仮想ネットワークを分離し SGT をヘッダに運搬）、ポリシープレーンは Cisco TrustSec（ISE と連携してユーザー・端末へ SGT を割り当て IP 非依存のマイクロセグメンテーションを実施）が担います。"
    },
    {
      id: "sc-infra2-ccnp-qos-dscp-llq-policing-shaping",
      termId: "qos",
      examCodes: ["ccnp-encor", "ccna"],
      domain: "インフラストラクチャ・QoS 設計とトラフィック制御",
      prompt: "本社〜拠点間の 100 Mbps WAN 回線で輻輳が発生した際、①リアルタイム音声通話（VoIP）のパケットを遅延・ジッタ最小で最優先送出するための DSCP マーキング値とキューイング方式を選定したい、②一方で自社エッジルータのアウトバウンド側で ISP 契約帯域（100 Mbps）を超過するバースト通信（ファイル同期等）を制御する際、超過パケットを即座に破棄して TCP グローバル同期・再送急増を引き起こすのではなく、一時的にバッファへ蓄積して契約レート内に平滑化したい。①と②に最適な技術の組み合わせはどれか。",
      choices: [
        "①DSCP CS0（0）＋ FIFO キューイング ／ ②トラフィックポリシング（Policing）",
        "①DSCP AF11（10）＋ WRED のみ ／ ②インバウンド方向へのトラフィックシェーピング（Shaping）",
        "①DSCP EF（46）＋ ポリシングのみ ／ ②FIFO によるテール・ドロップ",
        "①DSCP EF（46：Expedited Forwarding）＋ LLQ（Low Latency Queuing：厳密優先キュー） ／ ②アウトバウンド側でのトラフィックシェーピング（Traffic Shaping）"
      ],
      correct: 3,
      explanation: "VoIP 音声のように遅延・ジッタに極めて敏感なトラフィックには DSCP EF（値 46）をマークし、帯域上限付き厳密優先キューを提供する LLQ（Low Latency Queuing）を割り当てるのが QoS 設計の定石です（上限がないと他トラフィックが飢餓状態になるため LLQ には優先帯域ポリサが組み込まれます）。また超過トラフィックを即ドロップ（またはリマーク）するポリシングは TCP 再送を引き起こしやすい一方、シェーピングはアウトバウンド側で超過分をキューへバッファリングして一定レートへ平滑化するため、WAN 出力端の契約帯域適合に適します。"
    },
    {
      id: "sc-infra2-ccnp-multicast-pim-sm-igmp",
      termId: "urpf-filtering",
      examCodes: ["ccnp-encor"],
      domain: "IP マルチキャスト・PIM Sparse Mode と RPF 検証",
      prompt: "全拠点へ社内ライブ動画を IP マルチキャスト配信するにあたり、受信者がいない不要なセグメントへトラフィックが流れ続けるのを防ぐため PIM Sparse Mode（PIM-SM）と L2 スイッチの IGMP スヌーピングを導入した。ところが特定拠点のルータでマルチキャストパケットが大量にドロップされ受信できない事象が発生した。PIM-SM における RP（ランデブーポイント）・IGMP スヌーピングの役割と、マルチキャストルータがパケット破棄を起こす典型原因である RPF（Reverse Path Forwarding）チェックの仕組みとして正しいものはどれか。",
      choices: [
        "PIM-SM では全ルータがまず共有ツリーの起点となる RP（ランデブーポイント）へ明示的に Join することで必要箇所のみへ配信し、L2 スイッチは IGMP スヌーピングでホストの参加ポートだけを学習して不要フラッディングを防ぐ。またルータは配信ループ防止のため、マルチキャストの着信インタフェースがユニキャストルーティングテーブル上の送信元（または RP）への最適経路インタフェースと一致するか RPF チェックを行い、非対称経路等で不一致になるとパケットを破棄する",
        "PIM-SM は全インタフェースへ無条件にフラッディングしてから不要箇所を Prune する方式であり、RP は使用しない。また RPF チェックは宛先マルチキャストグループアドレスだけを見て転送先を決める",
        "IGMP スヌーピングを有効にすると L2 スイッチが自動的に PIM の RP として選出され、ユニキャストルーティングテーブルが存在しなくてもマルチキャストパケットを全拠点へ転送できる",
        "RPF チェックが失敗した場合はルータが自動的にマルチキャストをユニキャストへ変換して再送するため、非対称ルーティング環境でも配信が止まることはない"
      ],
      correct: 0,
      explanation: "PIM Sparse Mode（PIM-SM）は受信側ラストホップルータからの明示的な Join 要求に基づいて RP（ランデブーポイント）経由の共有ツリー（`*,G`）を構築し（必要に応じて送信元ツリー `S,G` へ切替）、不要なセグメントへの配信を抑制します。L2 スイッチでは IGMP スヌーピングがホスト〜ルータ間の IGMP Report を盗み見て受信希望ポートのみへ転送します。またマルチキャスト転送の最重要検証が RPF（Reverse Path Forwarding）チェックであり、着信 IF がユニキャスト RIB 上の送信元/RP への最適出口 IF と一致しない（非対称経路など）と即座にドロップされます。"
    },
    {
      id: "sc-infra2-ccnp-automation-netconf-yang-telemetry",
      termId: "yang-netconf-restconf",
      examCodes: ["ccnp-encor", "ccna"],
      domain: "ネットワーク自動化とモデル駆動型運用",
      prompt: "数百台のエンタープライズルータ・スイッチを従来の SNMP ポーリングと CLI スクリーン・スクレイピングから、モダンなモデル駆動型プログラマビリティ（Model-Driven Programmability）へ移行したい。①機器の構成・状態データ構造をスキーマとして定義するデータモデリング言語、②SSH（TCP 830）上で XML を使い、候補設定（Candidate）の検証・コミット・ロールバックのトランザクション操作を行えるプロトコル、③HTTP/HTTPS 上で JSON または XML を用いて CRUD 操作できる RESTful プロトコル、④機器側から秒単位で構造化メトリクスを収集先へ自動 Push 送信する仕組み。①〜④の正しい組み合わせはどれか。",
      choices: [
        "①MIB ／ ②SNMPv2c ／ ③Telnet ／ ④ICMP Ping スイープ",
        "①JSON Schema ／ ②SSH CLI ／ ③SNMP Trap ／ ④NetFlow v5 のみ",
        "①YANG ／ ②NETCONF ／ ③RESTCONF ／ ④Model-Driven Telemetry（gNMI / Dial-out ストリーミングテレメトリ）",
        "①XML ／ ②RESTCONF ／ ③YANG ／ ④SNMP GetBulk ポーリング"
      ],
      correct: 2,
      explanation: "モデル駆動型ネットワーク自動化では、YANG で共通のデータモデル（構成データ・状態データ）を定義し、そのモデルを操作するトランスポート／プロトコルとして NETCONF（SSH/830・XML・候補データストアによるトランザクションやロック対応）や RESTCONF（HTTPS/443・JSON/XML・ステートレス REST CRUD）を利用します。また監視面では SNMP ポーリングの周期遅延や CPU 負荷を解消するため、機器から購読先へリアルタイムに構造化データをストリーミング Push する Model-Driven Telemetry（gNMI 等）が採用されます。"
    },

    // =========================================================================
    // 11. Certified Kubernetes Security Specialist（cks：6問）
    // =========================================================================
    {
      id: "sc-infra2-cks-apiserver-etcd-encryption",
      termId: "kube-apiserver",
      examCodes: ["cks", "cka"],
      domain: "クラスタハードニングと etcd 静止時暗号化",
      prompt: "セルフマネージド Kubernetes クラスタのセキュリティ監査で、①未認証リクエストの遮断、②etcd 内に Base64 エンコードされただけの平文で保存されている `Secret` オブジェクトの静止時暗号化（Encryption at Rest）を是正する必要が生じた。`kube-apiserver` の静的 Pod マニフェストへ `--anonymous-auth=false` と `--encryption-provider-config=/etc/kubernetes/enc/enc.yaml`（`providers` の先頭に `aescbc` または `kms`、末尾に `identity` を記載）を追加して再起動したが、設定変更**以前から存在していた既存 Secret** を `etcdctl get` で確認したところ依然として平文のままだった。既存 Secret を確実に暗号化保存し直すために必要な追加作業はどれか。",
      choices: [
        "`enc.yaml` の `providers` リストの先頭に `identity: {}` を移動して `kube-apiserver` を再起動すれば、既存 Secret がすべて自動暗号化される",
        "`EncryptionConfiguration` の変更は新しく作成・更新される Secret にのみ適用されるため、`kubectl get secrets --all-namespaces -o json | kubectl replace -f -` を実行して既存 Secret を全件再書き込みすることで初めて新プロバイダによる暗号化が etcd へ反映される",
        "`etcd` サービスを一度停止し、`base64 --decode` で etcd のデータディレクトリを直接上書き変換すれば暗号化が完了する",
        "`kube-apiserver` の `--authorization-mode=AlwaysAllow` を有効にすると既存の Secret がバックグラウンドで自動的に AES-CBC 暗号化される"
      ],
      correct: 1,
      explanation: "Kubernetes の `EncryptionConfiguration` では、`providers` の**先頭**に書かれたプロバイダが新規書き込み時の暗号化に使われ、2 番目以降（末尾の `identity` 等）は既存の平文や旧鍵データの復号読み込み用フォールバックとして機能します。そのため設定有効化だけでは既存 Secret は暗号化されず、`kubectl get secrets --all-namespaces -o json | kubectl replace -f -` で全 Secret を再書き込みして初めて etcd 上のデータが暗号化されます（`identity` を先頭に置くと新規書き込みまで平文になってしまい逆効果です）。"
    },
    {
      id: "sc-infra2-cks-falco-runtime-detection",
      termId: "runtime-security-falco",
      examCodes: ["cks"],
      domain: "監視・ロギング・ランタイム脅威検知（Falco）",
      prompt: "本番 Kubernetes クラスタのワーカーノードに CNCF のランタイムセキュリティツール Falco を導入し、「いずれかのコンテナ内部で対話シェル（`sh` / `bash`）が起動された、または機密ファイル `/etc/shadow` が読み取りオープンされた瞬間」をカーネルのシステムコール監視（eBPF / カーネルモジュール）でリアルタイム検知し、どのコンテナ・どのユーザー・どのコマンドだったかをアラート出力したい。Falco のルール記述と機能特性に関する説明として正しいものはどれか。",
      choices: [
        "Falco は静的コンテナイメージスキャナであり、イメージビルド時の Dockerfile 構文チェックだけを行って実行時のシステムコールは監視しない",
        "Falco ルールは `kube-apiserver` の Admission Webhook として動作するため、ルールに一致したコンテナ内プロセスを Falco 単体の機能で自動的に `kill -9` して即時遮断する",
        "Falco はホスト上で実行されるシステムコールを除外できないため、`container.id != host` のようなコンテナ限定条件は記述できない",
        "Falco ルールの `condition` に `container.id != host` と `proc.name in (sh, bash)` や `fd.name = /etc/shadow` のようなシステムコール条件を記述し、`output` に `%container.name`・`%k8s.pod.name`・`%user.name` 等のフィールドを含めて出力する。なお Falco 本体はリアルタイム検知・通知エンジンであり、自動隔離や強制停止には Falco Sidekick 連携や AppArmor / seccomp 等の予防策と併用する"
      ],
      correct: 3,
      explanation: "Falco は eBPF プローブまたはカーネルモジュールで Linux カーネルのシステムコールをリアルタイム監視するランタイム脅威検知エンジンです。カスタムルール（`/etc/falco/falco_rules.local.yaml` 等）では `condition` に `container.id != host`、`evt.type = openat`、`fd.name = /etc/shadow` などを記述し、`output` に `%container.id`・`%k8s.ns.name`・`%proc.cmdline` などを出力してフォレンジックに活用します。Falco 単体は検知（Detection）ツールでありブロック（Prevention）は行わない点も CKS 試験で問われます。"
    },
    {
      id: "sc-infra2-cks-supply-chain-cosign-trivy",
      termId: "sigstore-cosign",
      examCodes: ["cks"],
      domain: "ソフトウェアサプライチェーンセキュリティ",
      prompt: "本番 Kubernetes クラスタへのコンテナイメージ改ざんや既知脆弱性混入（サプライチェーン攻撃）を防ぐため、CI/CD からクラスタ Admission まで一貫した多層防御を導入したい。次の 3 要件をすべて満たす最も強固な実務・CKS 準拠アーキテクチャはどれか。①レジストリ上のタグ書き換えによる意図しない別イメージ取得を防ぐ、②自社 CI でビルド・署名された正規イメージ以外のデプロイをクラスタ入口で拒否する、③OS パッケージや言語ライブラリの CRITICAL/HIGH 脆弱性と構成部品表を継続管理し、攻撃対象領域（シェルやパッケージマネージャ）も最小化する。",
      choices: [
        "マニフェストのイメージ参照を `:latest` や可変タグではなく不変のダイジェスト（`@sha256:...`）で固定し、Sigstore Cosign で署名したイメージを Policy Controller / Kyverno（Admission Webhook）で署名検証して未署名イメージを拒否し、さらに CI で Trivy による脆弱性スキャン・SBOM 生成と Distroless（最小構成・非 root）ベースイメージを採用する",
        "イメージタグを `:latest` かつ `imagePullPolicy: IfNotPresent` に固定すれば、レジストリ側が改ざんされてもノード上のイメージが安全に署名検証される",
        "本番コンテナへ `curl`・`apt`・`bash` をすべて残したフル Ubuntu ベースイメージを使い、Pod 起動後にコンテナ内部で毎回 `apt upgrade` を実行する",
        "コンテナレジストリをパブリック公開へ変更し、Kubernetes の `ImagePolicyWebhook` を無効化して開発者の自由なイメージ実行を許可する"
      ],
      correct: 0,
      explanation: "サプライチェーン防御の要は①可変タグ（`:latest` や `:1.0`）ではなく暗号学的に不変なダイジェスト（`image@sha256:...`）固定、②Sigstore Cosign 等によるイメージ署名とクラスタ Admission 段階（Kyverno / Sigstore Policy Controller / ImagePolicyWebhook 等）での署名検証、③Trivy 等による脆弱性（CVE）スキャンと SBOM（ソフトウェア部品表）管理、④シェルやパッケージマネージャを含まない Distroless / 最小マルチステージイメージによる攻撃面縮小です。"
    },
    {
      id: "sc-infra2-cks-kernel-isolation-seccomp-gvisor",
      termId: "seccomp",
      examCodes: ["cks"],
      domain: "マイクロサービスの脆弱性最小化・カーネル隔離",
      prompt: "マルチテナント SaaS 基盤の Kubernetes クラスタ上で、外部顧客がアップロードした信頼度の低いコードをコンテナ実行する必要がある。通常の `runc` コンテナは同一ワーカーノード上のホスト Linux カーネルを直接共有するため、カーネル脆弱性を突いたコンテナ脱出（Container Escape）が最大リスクとなる。①コンテナから呼び出せる Linux システムコールを制限する仕組み、②ファイルパスやネットワーク・ケーパビリティをプロファイル単位で強制アクセス制御（MAC）する仕組み、③ホストカーネルとの直接共有を断ちユーザー空間カーネルまたは軽量仮想マシンでサンドボックス隔離する Kubernetes 機能。①〜③の正しい組み合わせはどれか。",
      choices: [
        "①NetworkPolicy ／ ②ConfigMap ／ ③`hostNetwork: true`",
        "①RBAC ／ ②LimitRange ／ ③`privileged: true`",
        "①seccomp（`securityContext.seccompProfile`：`RuntimeDefault` やカスタム JSON） ／ ②AppArmor（`securityContext.appArmorProfile`） ／ ③`RuntimeClass` を用いた gVisor（`runsc`）または Kata Containers の指定",
        "①Linux Namespace のみ ／ ②cgroups のみ ／ ③`hostPID: true`"
      ],
      correct: 2,
      explanation: "コンテナのカーネル隔離は多層防御で強化します。①seccomp はコンテナが発行できるシステムコールをフィルタリングしてカーネル攻撃面を削減します（`RuntimeDefault` や最小カスタムプロファイル）。②AppArmor（または SELinux）はパス・権限ベースでプロセス挙動を強制アクセス制御します。③さらにホストカーネル共有そのものを断つには、Kubernetes の `RuntimeClass` リソースを通じてユーザー空間カーネルでシステムコールをインターセプトする gVisor（`runsc`）や、専用軽量 VM カーネルを提供する Kata Containers を Pod の `spec.runtimeClassName` に指定します。"
    },
    {
      id: "sc-infra2-cks-sa-token-automount-rbac",
      termId: "serviceaccount-token-projection",
      examCodes: ["cks", "cka", "ckad"],
      domain: "クラスタハードニング・ServiceAccount と権限最小化",
      prompt: "Kubernetes API を一切呼び出す必要がないフロントエンド Web アプリの Pod を調査したところ、`default` ServiceAccount のまま起動しており、コンテナ内の `/var/run/secrets/kubernetes.io/serviceaccount/token` に認証トークンが自動マウントされていた。万一アプリにリモートコード実行（RCE）脆弱性が見つかった場合、攻撃者がこのトークンを悪用してクラスタ内部を探索・横展開するリスクを根本から断つための最善の対策はどれか。",
      choices: [
        "`default` ServiceAccount へ `cluster-admin` を付与しつつ、Pod 内のファイル権限だけを `chmod 600` に変更する",
        "ワークロード専用の ServiceAccount を作成して不要な RoleBinding を紐づけず、ServiceAccount 定義または Pod の `spec` で `automountServiceAccountToken: false` を明示設定してトークン自体のマウントを完全に抑止する（なお API アクセスが必要な別 Pod には最小 RBAC と短寿命の Projected / Bound ServiceAccount Token を用いる）",
        "`default` ServiceAccount を削除すれば、その Namespace 内のすべての Pod で自動的にトークンマウントが恒久的に無効化される",
        "ServiceAccount トークンの代わりにクラスタ管理者の `~/.kube/config` ファイルを ConfigMap 経由で全 Pod へマウントする"
      ],
      correct: 1,
      explanation: "Kubernetes はデフォルトで全 Pod へ ServiceAccount トークンを自動マウントするため、API アクセス不要なワークロードでは `automountServiceAccountToken: false` を専用 ServiceAccount または PodSpec（PodSpec が優先）へ明示設定し、トークン自体をコンテナ内に存在させないのが CKS の鉄則です。なお `default` ServiceAccount を削除してもコントロールプレーンが即座に自動再作成します。また API 呼び出しが必要なワークロードでも、無期限 Secret トークンではなく TokenRequest API による短寿命・オーディエンス限定トークン（Bound ServiceAccount Token）と最小 RBAC を使います。"
    },
    {
      id: "sc-infra2-cks-audit-policy-kube-bench",
      termId: "cis-benchmarks",
      examCodes: ["cks"],
      domain: "監査ログ設計（Audit Policy）と CIS ベンチマーク評価",
      prompt: "セキュリティインシデント発生後のフォレンジック調査に備え、`kube-apiserver` で Kubernetes 監査ログ（Audit Policy）を有効化したい。要件は次の 3 点である。①`Secret` リソースへのアクセス記録では、誰がいつアクセスしたかは記録しつつ「機密データ本体が監査ログへ平文漏洩するのを防ぐ」、②`prod` Namespace 内の `Deployment` の変更操作は変更前後のリクエスト・レスポンス本文まで詳細に記録する、③ログ肥大化を防ぐため `/healthz` や定常的な読み取りノイズは記録対象から除外する。これら 3 要件に対応する Audit Policy のログレベル設定と、クラスタ全体が CIS Kubernetes Benchmark に準拠しているか自動診断するツールの正しい組み合わせはどれか。",
      choices: [
        "①`RequestResponse` ／ ②`Metadata` ／ ③`Request`、CIS 診断ツール：`kubectl top`",
        "①`None` ／ ②`None` ／ ③`RequestResponse`、CIS 診断ツール：`helm lint`",
        "①`Request` ／ ②`None` ／ ③`Metadata`、CIS 診断ツール：`etcdctl snapshot`",
        "①`Metadata`（リクエスト/レスポンス本文を含めずメタデータのみ記録） ／ ②`RequestResponse`（メタデータ＋リクエスト本文＋レスポンス本文を記録） ／ ③`None`（記録除外）、CIS 診断ツール：`kube-bench`"
      ],
      correct: 3,
      explanation: "Kubernetes Audit Policy の 4 段階レベルは `None`（記録しない）、`Metadata`（ユーザー・タイムスタンプ・対象リソース等のメタデータのみ。本文なし）、`Request`（メタデータ＋リクエスト本文）、`RequestResponse`（メタデータ＋リクエスト本文＋レスポンス本文）です。`Secret` に `Request` や `RequestResponse` を設定すると機密値自体が監査ログファイルへ漏洩してしまうため `Metadata` に留めるのが CKS 試験の定番ポイントです。また CIS Kubernetes Benchmark への自動準拠チェック（ファイル権限・API フラグ・kubelet 設定等）には Aqua Security の `kube-bench` が標準ツールとして使われます。"
    }
  ];

  for (var i = 0; i < CLOUD_INFRA_SCENARIOS.length; i++) {
    window.IT_STUDY_SCENARIOS.push(CLOUD_INFRA_SCENARIOS[i]);
  }
})();
