(function () {
  "use strict";

  var STUDY_STORAGE_KEY = "it-zukan-study-v1";
  var LAYOUT_STORAGE_KEY = "it-zukan-exam-layout-v1";
  var LAST_STUDY_KEY = "it-zukan-last-study-v1";
  var HOME_GROUP_KEY = "it-zukan-home-group-v1";
  var PAGE_SIZE = 18;
  var MAX_QUERY_LEN = 120;

  var CATEGORY_ORDER = [
    "fundamentals",
    "programming",
    "web",
    "backend",
    "database",
    "network",
    "security",
    "cloud",
    "devops",
    "architecture",
    "ai",
    "data",
    "mobile",
    "testing",
    "project",
    "emerging",
    "software",
    "strategy"
  ];

  var EXAM_GROUPS = [
    { id: "ipa", nameJa: "IPAの国家試験", nameEn: "IPA National Exams" },
    { id: "java", nameJa: "Java", nameEn: "Java" },
    { id: "python", nameJa: "Python", nameEn: "Python" },
    { id: "mos", nameJa: "Microsoft Office（MOS）", nameEn: "Microsoft Office (MOS)" },
    { id: "salesforce", nameJa: "Salesforce", nameEn: "Salesforce" },
    { id: "sap", nameJa: "SAP", nameEn: "SAP" },
    { id: "linuc", nameJa: "Linux（LinuC）", nameEn: "Linux (LinuC)" },
    { id: "lpi", nameJa: "Linux（LPIC・Linux Essentials）", nameEn: "Linux (LPIC / Linux Essentials)" },
    { id: "claude", nameJa: "Claude（Anthropic）", nameEn: "Claude (Anthropic)", claudeNotice: true },
    { id: "ai", nameJa: "AI・データ", nameEn: "AI & Data" },
    { id: "azure", nameJa: "Microsoft Azure", nameEn: "Microsoft Azure" },
    { id: "cloud", nameJa: "クラウド", nameEn: "Cloud" },
    { id: "infrastructure", nameJa: "ネットワーク・インフラ", nameEn: "Networking & Infrastructure" }
  ];

  var examScopes = [
    // IPA (7)
    { code: "ip", group: "ipa", nameJa: "ITパスポート", nameEn: "IT Passport (IP)", descJa: "ITを利活用する社会人・学生向けの基礎知識（ストラテジ・マネジメント・テクノロジ）。", descEn: "Foundational IT literacy across strategy, management, and technology.", aliases: "IP|ITパスポート試験|iパス|IPA", officialUrl: "https://www3.jitec.ipa.go.jp/JitesCbt/index.html" },
    { code: "fe", group: "ipa", nameJa: "基本情報技術者", nameEn: "Fundamental Information Technology Engineer (FE)", descJa: "ITエンジニアの登竜門。アルゴリズム・コンピュータ基礎・開発・ネットワークを網羅。", descEn: "Core engineering fundamentals including algorithms, systems, and networks.", aliases: "FE|基本情報|IPA", officialUrl: "https://www.ipa.go.jp/shiken/kubun/fe.html" },
    { code: "sg", group: "ipa", nameJa: "情報セキュリティマネジメント", nameEn: "Information Security Management (SG)", descJa: "組織の情報セキュリティ運用・リスク管理・内部統制と技術対策の実践知識。", descEn: "Organizational security operations, risk management, and controls.", aliases: "SG|セキュマネ|IPA", officialUrl: "https://www.ipa.go.jp/shiken/kubun/sg.html" },
    { code: "ap", group: "ipa", nameJa: "応用情報技術者", nameEn: "Applied Information Technology Engineer (AP)", descJa: "ワンランク上のITエンジニア向け。アーキテクチャ設計・DB・NW・経営戦略まで幅広く出題。", descEn: "Applied system architecture, databases, networking, and IT strategy.", aliases: "AP|応用情報|IPA", officialUrl: "https://www.ipa.go.jp/shiken/kubun/ap.html" },
    { code: "nw", group: "ipa", nameJa: "ネットワークスペシャリスト", nameEn: "Network Specialist (NW)", descJa: "大規模ネットワークの設計・構築・運用・高可用性・プロトコル解析の専門知識。", descEn: "Enterprise network architecture, protocols, redundancy, and troubleshooting.", aliases: "NW|ネスペ|IPA", officialUrl: "https://www.ipa.go.jp/shiken/kubun/nw.html" },
    { code: "db", group: "ipa", nameJa: "データベーススペシャリスト", nameEn: "Database Specialist (DB)", descJa: "概念データ設計・正規化・SQL最適化・トランザクション制御・障害復旧の高度知識。", descEn: "Data modeling, normalization, SQL tuning, concurrency, and recovery.", aliases: "DB|デベスペ|IPA", officialUrl: "https://www.ipa.go.jp/shiken/kubun/db.html" },
    { code: "sc", group: "ipa", nameJa: "情報処理安全確保支援士", nameEn: "Registered Information Security Specialist (SC)", descJa: "サイバーセキュリティ対策・脆弱性診断・暗号・インシデント対応の国家資格。", descEn: "Advanced cybersecurity engineering, cryptography, and incident response.", aliases: "SC|セキスペ|登録セキスペ|RISS|IPA", officialUrl: "https://www.ipa.go.jp/shiken/kubun/sc.html" },

    // Java (3)
    { code: "java-bronze", group: "java", nameJa: "Oracle Java Bronze SE", nameEn: "Oracle Java Bronze SE", descJa: "Java言語の基本文法、オブジェクト指向の基礎、配列・制御構文の入門資格。", descEn: "Entry-level Java syntax, OOP basics, arrays, and control flow.", aliases: "Java Bronze|Oracle|1Z0-818", officialUrl: "https://education.oracle.com/ja/java-se-bronze/pexam_1Z0-818" },
    { code: "java-silver", group: "java", nameJa: "Oracle Java Silver SE 25", nameEn: "Oracle Java Silver SE 25", descJa: "日常的なJava開発に必要なAPI・例外処理・ラムダ・レコード・継承の実践力。", descEn: "Practical Java development APIs, exceptions, lambdas, records, and inheritance.", aliases: "Java Silver|Oracle|SE 25|SE 17|SE 21", officialUrl: "https://education.oracle.com/java" },
    { code: "java-gold", group: "java", nameJa: "Oracle Java Gold SE 25", nameEn: "Oracle Java Gold SE 25", descJa: "並行処理・Stream API・NIO.2・モジュール・仮想スレッドなど上級Java設計能力。", descEn: "Advanced Java concurrency, Streams, NIO.2, modules, and virtual threads.", aliases: "Java Gold|Oracle|SE 25|1Z0-830", officialUrl: "https://education.oracle.com/java" },

    // Python (6)
    { code: "python-basic", group: "python", nameJa: "Python 3 エンジニア認定基礎試験", nameEn: "Python 3 Engineer Certification Basic", descJa: "Python公式チュートリアルに基づく基礎文法・データ構造・標準ライブラリの理解。", descEn: "Python 3 core syntax, data structures, and standard library fundamentals.", aliases: "Python基礎|Pythonエンジニア育成推進協会", officialUrl: "https://www.pythonic-exam.com/exam/basic" },
    { code: "pcep", group: "python", nameJa: "PCEP – Certified Entry-Level Python Programmer", nameEn: "PCEP – Certified Entry-Level Python Programmer", descJa: "Python Institute認定の入門資格。基本構文・制御フロー・関数・コレクションを出題。", descEn: "Python Institute entry-level certification on fundamentals and control flow.", aliases: "PCEP|PCEP-30-02|Python Institute", officialUrl: "https://pythoninstitute.org/pcep" },
    { code: "python-practical", group: "python", nameJa: "Python 3 エンジニア認定実践試験", nameEn: "Python 3 Engineer Certification Practical", descJa: "オブジェクト指向・型ヒント・例外設計・パッケージ管理・テストなど実務向け知識。", descEn: "Practical Python engineering including OOP, typing, packaging, and testing.", aliases: "Python実践|Pythonエンジニア育成推進協会", officialUrl: "https://www.pythonic-exam.com/exam/jissen" },
    { code: "pcap", group: "python", nameJa: "PCAP – Certified Associate Python Programmer", nameEn: "PCAP – Certified Associate Python Programmer", descJa: "モジュール・例外階層・文字列処理・OOP・クロージャ・ラムダを問うアソシエイト資格。", descEn: "Associate-level Python certification covering modules, OOP, and exceptions.", aliases: "PCAP|PCAP-31-03|Python Institute", officialUrl: "https://pythoninstitute.org/pcap" },
    { code: "python-data", group: "python", nameJa: "Python 3 エンジニア認定データ分析試験", nameEn: "Python 3 Data Analysis Certification", descJa: "NumPy・pandas・Matplotlib・scikit-learnを用いたデータ前処理・可視化・分析の基礎。", descEn: "Foundational data analysis using NumPy, pandas, Matplotlib, and scikit-learn.", aliases: "Pythonデータ分析|データ分析試験", officialUrl: "https://www.pythonic-exam.com/exam/analyist" },
    { code: "python-data-practical", group: "python", nameJa: "Python 3 エンジニア認定データ分析実践試験", nameEn: "Python 3 Data Analysis Practical Certification", descJa: "実データを用いたクレンジング・特徴量設計・時系列・統計検定・機械学習評価の実践。", descEn: "Applied data pipelines, feature engineering, statistics, and ML evaluation.", aliases: "Pythonデータ分析実践", officialUrl: "https://pythonic-exam.com/exam/cpda" },

    // MOS (5)
    { code: "mos-excel", group: "mos", nameJa: "MOS Excel 365（MO-210）", nameEn: "MOS Excel 365 (MO-210)", descJa: "ワークシート管理・テーブル・基本関数・グラフ作成などExcel 365の実務操作。", descEn: "Core Excel 365 operations, tables, formulas, and charts.", aliases: "MOS|Excel|MO-210|MO210|Microsoft Office", officialUrl: "https://mos.odyssey-com.co.jp/outline/excel365.html" },
    { code: "mos-word", group: "mos", nameJa: "MOS Word 365（MO-110）", nameEn: "MOS Word 365 (MO-110)", descJa: "文書書式・スタイル・表・図形・参考資料などWord 365の標準的な文書作成スキル。", descEn: "Core Word 365 formatting, styles, tables, and references.", aliases: "MOS|Word|MO-110|MO110|Microsoft Office", officialUrl: "https://mos.odyssey-com.co.jp/outline/word365.html" },
    { code: "mos-powerpoint", group: "mos", nameJa: "MOS PowerPoint 365（MO-310）", nameEn: "MOS PowerPoint 365 (MO-310)", descJa: "スライドマスター・画面切り替え・アニメーション・発表者ツールなどプレゼン作成能力。", descEn: "Slide masters, transitions, animations, and presentation delivery.", aliases: "MOS|PowerPoint|PPT|MO-310|MO310|Microsoft Office", officialUrl: "https://mos.odyssey-com.co.jp/outline/powerpoint365.html" },
    { code: "mos-excel-expert", group: "mos", nameJa: "MOS Excel 365 エキスパート（MO-211）", nameEn: "MOS Excel 365 Expert (MO-211)", descJa: "XLOOKUP・動的配列・ピボットテーブル・Power Query・マクロ・条件付き書式の高度活用。", descEn: "Advanced Excel 365 lookups, PivotTables, Power Query, and automation.", aliases: "MOS|Excel Expert|MO-211|MO211|上級", officialUrl: "https://mos.odyssey-com.co.jp/outline/excel365_ex.html" },
    { code: "mos-word-expert", group: "mos", nameJa: "MOS Word 365 エキスパート（MO-111）", nameEn: "MOS Word 365 Expert (MO-111)", descJa: "差し込み印刷・変更履歴・スタイル管理・フォーム・索引など長文・業務文書の高度設計。", descEn: "Advanced Word 365 mail merge, track changes, forms, and long documents.", aliases: "MOS|Word Expert|MO-111|MO111|上級", officialUrl: "https://mos.odyssey-com.co.jp/outline/word365_ex.html" },

    // Salesforce (6)
    { code: "salesforce-admin", group: "salesforce", nameJa: "Salesforce Platform Administrator", nameEn: "Salesforce Platform Administrator", descJa: "権限セット・共有モデル・データ管理・フロー・レポートなどSalesforce組織管理の中核。", descEn: "Salesforce org security, sharing, Flow automation, data, and reporting.", aliases: "Salesforce Admin|アドミニストレーター|SFDC", officialUrl: "https://trailhead.salesforce.com/en/credentials/administrator" },
    { code: "salesforce-app-builder", group: "salesforce", nameJa: "Salesforce Platform App Builder", nameEn: "Salesforce Platform App Builder", descJa: "カスタムオブジェクト・データモデリング・Lightning App Builder・宣言的開発の設計力。", descEn: "Declarative app design, data modeling, and Lightning UI customization.", aliases: "App Builder|プラットフォームアプリケーションビルダー|SFDC", officialUrl: "https://trailhead.salesforce.com/en/credentials/platformappbuilder" },
    { code: "salesforce-developer", group: "salesforce", nameJa: "Salesforce Platform Developer", nameEn: "Salesforce Platform Developer", descJa: "Apex・SOQL/SOSL・トリガー・LWC・テストとガバナ制限などプログラム開発知識。", descEn: "Apex, SOQL, LWC, governor limits, and automated testing on Salesforce.", aliases: "Platform Developer|PD1|Apex|LWC|SFDC", officialUrl: "https://trailhead.salesforce.com/en/credentials/platformdeveloperi" },
    { code: "salesforce-sales-consultant", group: "salesforce", nameJa: "Salesforce Agentforce Sales Consultant", nameEn: "Salesforce Agentforce Sales Consultant", descJa: "リード・商談・売上予測・営業プロセス自動化とAgentforce営業活用のコンサル設計。", descEn: "Sales Cloud implementation, pipeline automation, and Agentforce for Sales.", aliases: "Sales Cloud|Agentforce Sales|SFDC", officialUrl: "https://trailhead.salesforce.com/en/credentials/salescloudconsultant" },
    { code: "salesforce-service-consultant", group: "salesforce", nameJa: "Salesforce Agentforce Service Consultant", nameEn: "Salesforce Agentforce Service Consultant", descJa: "ケース管理・オムニチャネル・SLA/エンタイトルメント・AI自律応対のサポート設計。", descEn: "Service Cloud, omni-channel routing, SLAs, and Agentforce service agents.", aliases: "Service Cloud|Agentforce Service|SFDC", officialUrl: "https://trailhead.salesforce.com/en/credentials/servicecloudconsultant" },
    { code: "salesforce-agentforce", group: "salesforce", nameJa: "Salesforce Agentforce Specialist", nameEn: "Salesforce Agentforce Specialist", descJa: "Agentforce・プロンプトビルダー・Data Cloud・Einstein Trust LayerによるAIエージェント構築。", descEn: "Agentforce agents, Prompt Builder, Data Cloud grounding, and Trust Layer.", aliases: "Agentforce|AI Specialist|Einstein|SFDC", officialUrl: "https://trailhead.salesforce.com/en/credentials/agentforcespecialist" },

    // SAP (6)
    { code: "sap-activate", group: "sap", nameJa: "SAP Activate – プロジェクトマネージャー（C_ACT）", nameEn: "SAP Activate – Project Manager (C_ACT)", descJa: "SAP Activate 6フェーズ・Fit-to-Standard・Clean Core・Cloud ALMの導入プロジェクト管理。", descEn: "SAP Activate methodology, Fit-to-Standard, Clean Core, and Cloud ALM.", aliases: "C_ACT|SAP Activate|PM", officialUrl: "https://learning.sap.com/certifications/sap-certified-associate-project-manager-sap-activate-1" },
    { code: "sap-finance", group: "sap", nameJa: "SAP S/4HANA Cloud Public Edition – 財務会計（C_S4CFI）", nameEn: "SAP S/4HANA Cloud Public Edition – Finance (C_S4CFI)", descJa: "総勘定元帳・債権債務・固定資産・決算（R2R）・管理会計連携のクラウド財務業務。", descEn: "General ledger, AP/AR, asset accounting, and Record-to-Report in S/4HANA Cloud.", aliases: "C_S4CFI|S/4HANA|FI|財務会計|SAP", officialUrl: "https://learning.sap.com/certifications/sap-certified-associate-implementation-consultant-sap-s-4hana-cloud-public-edition-financial-accounting-1" },
    { code: "sap-procurement", group: "sap", nameJa: "SAP S/4HANA Cloud Public Edition – 調達（C_S4CPR）", nameEn: "SAP S/4HANA Cloud Public Edition – Sourcing & Procurement (C_S4CPR)", descJa: "購買依頼・発注・入庫・請求書照合（P2P）・在庫評価とサプライヤー連携の調達業務。", descEn: "Procure-to-Pay, purchasing, goods receipt, and invoice verification in SAP.", aliases: "C_S4CPR|MM|調達|P2P|SAP", officialUrl: "https://learning.sap.com/certifications/sap-certified-associate-implementation-consultant-sap-s-4hana-cloud-public-edition-sourcing-and-procurement-1" },
    { code: "sap-sales", group: "sap", nameJa: "SAP S/4HANA Cloud Public Edition – 販売（C_S4CS）", nameEn: "SAP S/4HANA Cloud Public Edition – Sales (C_S4CS)", descJa: "受注・出荷・請求・与信管理（O2C）・価格決定と分析のクラウド販売プロセス。", descEn: "Order-to-Cash, sales orders, delivery, billing, and credit management.", aliases: "C_S4CS|SD|販売|O2C|SAP", officialUrl: "https://learning.sap.com/certifications/sap-certified-associate-implementation-consultant-sap-s-4hana-cloud-public-edition-sales-1" },
    { code: "sap-btp-admin", group: "sap", nameJa: "SAP Business AI Platform Administrator（C_ADBTP）", nameEn: "SAP BTP / Business AI Platform Administrator (C_ADBTP)", descJa: "SAP BTPのアカウント構造・認証認可・Integration Suite・Cloud ALM・運用監視。", descEn: "SAP BTP administration, identity, connectivity, monitoring, and AI services.", aliases: "C_ADBTP|SAP BTP|Business AI|SAP", officialUrl: "https://learning.sap.com/certifications/sap-certified-associate-sap-btp-administrator" },
    { code: "sap-abap-cloud", group: "sap", nameJa: "SAP ABAP Cloud – Backend Developer ベータ（C_ABAPD）", nameEn: "SAP ABAP Cloud – Backend Developer (C_ABAPD)", descJa: "Clean Core準拠のABAP Cloud・CDSビュー・RAP（RESTful ABAP）によるバックエンド拡張開発。", descEn: "ABAP Cloud, Core Data Services (CDS), and RAP clean-core development.", aliases: "C_ABAPD|ABAP|RAP|CDS|SAP", officialUrl: "https://learning.sap.com/certifications/sap-certified-associate-back-end-developer-abap-cloud" },

    // Linux (LinuC) (4)
    { code: "linuc1", group: "linuc", nameJa: "LinuC レベル1", nameEn: "LinuC Level 1", descJa: "Linuxの基本操作・ファイル管理・systemd・ネットワーク・仮想化とクラウドの基礎。", descEn: "Linux administration fundamentals, systemd, networking, and virtualization.", aliases: "LinuC-1|LinuC1|LPI-Japan|Linux", officialUrl: "https://linuc.org/linuc1/" },
    { code: "linuc2", group: "linuc", nameJa: "LinuC レベル2", nameEn: "LinuC Level 2", descJa: "Linuxサーバー構築・DNS/Web/メール/ファイル共有・カーネル管理・システム設計。", descEn: "Linux server architecture, network services, kernel tuning, and capacity.", aliases: "LinuC-2|LinuC2|LPI-Japan|Linux", officialUrl: "https://linuc.org/linuc2/" },
    { code: "linuc3ps", group: "linuc", nameJa: "LinuC レベル3 プラットフォームスペシャリスト（3PS）", nameEn: "LinuC Level 3 Platform Specialist (3PS)", descJa: "仮想化（KVM）・コンテナ（Docker/K8s）・高可用性クラスタ・分散ストレージの専門設計。", descEn: "Virtualization, containers, HA clustering, and distributed storage on Linux.", aliases: "LinuC-3|3PS|304|仮想化|HA|Linux", officialUrl: "https://linuc.org/linuc3/" },
    { code: "linuc3ss", group: "linuc", nameJa: "LinuC レベル3 セキュリティスペシャリスト（3SS）", nameEn: "LinuC Level 3 Security Specialist (3SS)", descJa: "PKI・SELinux/AppArmor・ファイアウォール・侵入検知・監査・ホスト堅牢化の専門知識。", descEn: "Linux security hardening, MAC, cryptography, VPNs, and intrusion defense.", aliases: "LinuC-3|3SS|303|セキュリティ|Linux", officialUrl: "https://linuc.org/linuc3/" },

    // Linux (LPIC / Linux Essentials) (7)
    { code: "linux-essentials", group: "lpi", nameJa: "Linux Essentials", nameEn: "Linux Essentials", descJa: "オープンソース文化・基本コマンド・ファイル権限・シェル基礎を学ぶLPI入門認定。", descEn: "LPI entry certification covering open source, CLI basics, and permissions.", aliases: "LPI|010-160|Linux入門", officialUrl: "https://www.lpi.org/our-certifications/linux-essentials-overview/" },
    { code: "lpic1", group: "lpi", nameJa: "LPIC-1", nameEn: "LPIC-1 (Linux Administrator)", descJa: "国際基準のLinuxシステム管理基礎。インストール・パッケージ・GNUコマンド・ネットワーク。", descEn: "Global Linux administrator certification (101/102 exams).", aliases: "LPIC|LPIC-1|101-500|102-500|LPI", officialUrl: "https://www.lpi.org/our-certifications/lpic-1-overview/" },
    { code: "lpic2", group: "lpi", nameJa: "LPIC-2", nameEn: "LPIC-2 (Linux Engineer)", descJa: "中規模混在ネットワークでのLinuxサーバー設計・保守・障害対応とセキュリティ運用。", descEn: "Intermediate Linux engineering (201/202 exams).", aliases: "LPIC|LPIC-2|201-450|202-450|LPI", officialUrl: "https://www.lpi.org/our-certifications/lpic-2-overview/" },
    { code: "lpic300", group: "lpi", nameJa: "LPIC-3 混在環境（300）", nameEn: "LPIC-3 Mixed Environments (300)", descJa: "Samba AD DC・OpenLDAP・FreeIPA・NFS/SMBによるLinux/Windows混在環境統合。", descEn: "Enterprise Linux/Windows integration with Samba, LDAP, and FreeIPA.", aliases: "LPIC|LPIC-3|300-300|Samba|LDAP|LPI", officialUrl: "https://www.lpi.org/our-certifications/lpic-3-300-overview/" },
    { code: "lpic303", group: "lpi", nameJa: "LPIC-3 セキュリティ（303）", nameEn: "LPIC-3 Security (303)", descJa: "暗号化・アクセス制御・ホスト防御・ネットワーク防御・脅威評価のエンタープライズLinuxセキュリティ。", descEn: "Enterprise Linux security, cryptography, MAC, and network defense.", aliases: "LPIC|LPIC-3|303-300|LPI Security", officialUrl: "https://www.lpi.org/our-certifications/lpic-3-303-overview/" },
    { code: "lpic305", group: "lpi", nameJa: "LPIC-3 仮想化とコンテナ化（305）", nameEn: "LPIC-3 Virtualization and Containerization (305)", descJa: "KVM/Xen/libvirt・LXC/Docker・オーケストレーション・プロビジョニングの専門知識。", descEn: "Full virtualization, containerization, and VM deployment automation.", aliases: "LPIC|LPIC-3|305-300|KVM|LXC|LPI", officialUrl: "https://www.lpi.org/our-certifications/lpic-3-305-overview/" },
    { code: "lpic306", group: "lpi", nameJa: "LPIC-3 高可用性とストレージクラスタ（306）", nameEn: "LPIC-3 High Availability and Storage Clusters (306)", descJa: "Pacemaker/Corosync・STONITH・DRBD・Ceph・GFS2による高可用性クラスタ設計。", descEn: "HA clustering, fencing, DRBD, Ceph, and clustered filesystems.", aliases: "LPIC|LPIC-3|306-300|HA|Pacemaker|Ceph|LPI", officialUrl: "https://www.lpi.org/our-certifications/lpic-3-306-overview/" },

    // Claude (Anthropic) (5)
    { code: "claude-associate", group: "claude", nameJa: "Claude Certified Associate – Foundations（CCAO-F）", nameEn: "Claude Certified Associate – Foundations (CCAO-F)", descJa: "Claudeの基本特性・プロンプト設計・コンテキスト管理・安全な業務活用の基礎知識。", descEn: "Foundational Claude capabilities, prompting, and responsible workplace use.", aliases: "Claude|Anthropic|CCAO-F|CCAO|Associate", officialUrl: "https://www.anthropic.com/learn" },
    { code: "claude-developer", group: "claude", nameJa: "Claude Certified Developer – Foundations（CCDV-F）", nameEn: "Claude Certified Developer – Foundations (CCDV-F)", descJa: "Messages API・Tool Use・Structured Outputs・RAG・評価ハーネス構築の開発基礎。", descEn: "Building applications with Claude Messages API, Tool Use, and RAG.", aliases: "Claude|Anthropic|CCDV-F|CCDV|Developer", officialUrl: "https://docs.anthropic.com/" },
    { code: "claude-architect", group: "claude", nameJa: "Claude Certified Architect – Foundations（CCAR-F）", nameEn: "Claude Certified Architect – Foundations (CCAR-F)", descJa: "Claude活用システムのアーキテクチャ設計・セキュリティ境界・コスト最適化・MCP統合。", descEn: "Architecting reliable, secure Claude systems and MCP integrations.", aliases: "Claude|Anthropic|CCAR-F|CCAR|Architect", officialUrl: "https://docs.anthropic.com/" },
    { code: "claude-developer-pro", group: "claude", nameJa: "Claude Certified Developer – Professional（CCDV-P）", nameEn: "Claude Certified Developer – Professional (CCDV-P)", descJa: "マルチエージェント・Claude Code・Prompt Caching・Batch API・本番評価の上級開発。", descEn: "Advanced agentic loops, Claude Code, caching, batching, and evals.", aliases: "Claude|Anthropic|CCDV-P|Developer Pro", officialUrl: "https://docs.anthropic.com/" },
    { code: "claude-architect-pro", group: "claude", nameJa: "Claude Certified Architect – Professional（CCAR-P）", nameEn: "Claude Certified Architect – Professional (CCAR-P)", descJa: "大規模エンタープライズAI基盤・ガバナンス・Bedrock/Vertex連携・耐障害性の上級設計。", descEn: "Enterprise-scale Claude architecture, governance, and multi-cloud deployment.", aliases: "Claude|Anthropic|CCAR-P|Architect Pro", officialUrl: "https://docs.anthropic.com/" },

    // AI & Data (7)
    { code: "guga-genai", group: "ai", nameJa: "生成AIパスポート（GUGA）", nameEn: "Generative AI Passport (GUGA)", descJa: "生成AIの仕組み・プロンプト基礎・情報漏洩や著作権などのコンプライアンス知識。", descEn: "Generative AI literacy, prompting basics, and AI risk compliance.", aliases: "GUGA|生成AIパスポート|GenAI", officialUrl: "https://guga.or.jp/generativeaiexam/" },
    { code: "jdla-g", group: "ai", nameJa: "G検定（JDLA）", nameEn: "JDLA Deep Learning for GENERAL (G-Kentei)", descJa: "AI・機械学習・深層学習の理論・評価指標・社会実装と法律倫理を体系的に問う検定。", descEn: "Comprehensive AI, machine learning, deep learning, and legal/ethical knowledge.", aliases: "G検定|JDLA|ジェネラリスト", officialUrl: "https://www.jdla.org/certificate/general/" },
    { code: "aws-aif", group: "ai", nameJa: "AWS Certified AI Practitioner", nameEn: "AWS Certified AI Practitioner (AIF-C01)", descJa: "AI/ML・生成AIの基礎とAmazon Bedrock/SageMaker・責任あるAIのAWS認定。", descEn: "Foundational AI/ML, GenAI, Bedrock, SageMaker, and responsible AI on AWS.", aliases: "AIF-C01|AWS AI|Bedrock", officialUrl: "https://aws.amazon.com/certification/certified-ai-practitioner/" },
    { code: "gcp-gail", group: "ai", nameJa: "Google Cloud Generative AI Leader", nameEn: "Google Cloud Generative AI Leader", descJa: "Google Cloudの生成AI戦略・Vertex AI・Gemini・グラウンディングと組織導入。", descEn: "Enterprise generative AI strategy with Vertex AI and Gemini on Google Cloud.", aliases: "GAIL|GCP GenAI|Vertex AI|Gemini", officialUrl: "https://cloud.google.com/learn/certification" },
    { code: "aws-mla", group: "ai", nameJa: "AWS Certified Machine Learning Engineer – Associate", nameEn: "AWS Certified Machine Learning Engineer – Associate (MLA-C01)", descJa: "データ準備・モデル学習・デプロイ・MLOps・ドリフト監視のAWS実務ML認定。", descEn: "End-to-end ML data prep, training, deployment, and MLOps on AWS.", aliases: "MLA-C01|AWS ML|SageMaker|MLOps", officialUrl: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/" },
    { code: "dbx-genai", group: "ai", nameJa: "Databricks Certified Generative AI Engineer Associate", nameEn: "Databricks Certified Generative AI Engineer Associate", descJa: "Mosaic AI・RAG・Vector Search・MLflow評価・Unity Catalog連携のLLMエンジニア認定。", descEn: "Building production RAG and LLM apps on Databricks Mosaic AI.", aliases: "Databricks|Mosaic AI|RAG|MLflow", officialUrl: "https://www.databricks.com/learn/certification/genai-engineer-associate" },
    { code: "jdla-e", group: "ai", nameJa: "E資格（JDLA）", nameEn: "JDLA Deep Learning for ENGINEER (E-Kentei)", descJa: "応用数学・統計・最適化・CNN/RNN/Transformer・強化学習の実装と数理を問う上級資格。", descEn: "Engineering-level deep learning math, architectures, optimization, and RL.", aliases: "E資格|JDLA|エンジニア", officialUrl: "https://www.jdla.org/certificate/engineer/" },

    // Microsoft Azure (10)
    { code: "az900", group: "azure", nameJa: "Azure Fundamentals（AZ-900）", nameEn: "Microsoft Azure Fundamentals (AZ-900)", descJa: "Microsoft Azureのクラウド概念・アーキテクチャ・Entra ID・ガバナンスとコスト管理。", descEn: "Core Microsoft Azure architecture, identity, governance, and pricing.", aliases: "AZ-900|AZ900|Azure|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/" },
    { code: "az104", group: "azure", nameJa: "Azure Administrator Associate（AZ-104）", nameEn: "Microsoft Certified: Azure Administrator Associate (AZ-104)", descJa: "Entra ID・RBAC・ストレージ・仮想マシン・コンテナ・VNet・監視とバックアップなどAzure運用の実務認定。", descEn: "Implementing, managing, and monitoring Azure identities, storage, compute, and virtual networks.", aliases: "AZ-104|AZ104|Azure Administrator|Azure管理者|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/" },
    { code: "az305", group: "azure", nameJa: "Azure Solutions Architect Expert（AZ-305）", nameEn: "Microsoft Certified: Azure Solutions Architect Expert (AZ-305)", descJa: "ID・ガバナンス・監視・データ基盤・事業継続（BCDR）・インフラを統合設計するAzure最上位認定。", descEn: "Designing Azure governance, monitoring, data storage, business continuity, and infrastructure solutions.", aliases: "AZ-305|AZ305|Azure Solutions Architect|Azureアーキテクト|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/" },
    { code: "az700", group: "azure", nameJa: "Azure Network Engineer Associate（AZ-700）", nameEn: "Microsoft Certified: Azure Network Engineer Associate (AZ-700)", descJa: "VNet設計・ExpressRoute/VPN・Virtual WAN・Front Door・Private Link・Azure Firewallの専門認定。", descEn: "Designing, implementing, and maintaining Azure core networking, hybrid connectivity, and network security.", aliases: "AZ-700|AZ700|Azure Network|Azureネットワーク|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-network-engineer-associate/" },
    { code: "ai901", group: "azure", nameJa: "Azure AI Fundamentals（AI-901）", nameEn: "Microsoft Certified: Azure AI Fundamentals (AI-901)", descJa: "AI・機械学習・生成AI・責任あるAIの原則とMicrosoft Foundry活用の基礎認定（旧AI-900後継）。", descEn: "Foundational AI, machine learning, generative AI, responsible AI, and Microsoft Foundry concepts.", aliases: "AI-901|AI901|AI-900|AI900|Azure AI|Microsoft Foundry|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/" },
    { code: "ai103", group: "azure", nameJa: "Azure AI Apps and Agents Developer Associate（AI-103）", nameEn: "Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)", descJa: "Microsoft Foundry・生成AI・AIエージェント・画像認識・NLP・情報抽出の実装認定（旧AI-102後継）。", descEn: "Building generative AI apps, agents, computer vision, text analysis, and extraction solutions on Azure.", aliases: "AI-103|AI103|AI-102|AI102|Azure AI Engineer|Microsoft Foundry|Agents|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/" },
    { code: "ai200", group: "azure", nameJa: "Azure AI Cloud Developer Associate（AI-200）", nameEn: "Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)", descJa: "Azureコンテナ・Functions・Cosmos DB・PostgreSQL・Managed Redis・メッセージング・監視のクラウド＆AI開発認定（旧AZ-204後継）。", descEn: "Developing containerized, serverless, data, messaging, and observable AI cloud backends on Azure.", aliases: "AI-200|AI200|AZ-204|AZ204|Azure Developer|Container Apps|Cosmos DB|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-cloud-developer-associate/" },
    { code: "dp900", group: "azure", nameJa: "Azure Data Fundamentals（DP-900）", nameEn: "Microsoft Certified: Azure Data Fundamentals (DP-900)", descJa: "リレーショナル・非リレーショナル・分析ワークロードとAzure SQL・Cosmos DB・Microsoft Fabricの基礎認定。", descEn: "Core data concepts, relational and non-relational Azure data services, and analytics workloads.", aliases: "DP-900|DP900|Azure Data|Microsoft Fabric|Azure SQL|Cosmos DB|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/azure-data-fundamentals/" },
    { code: "sc900", group: "azure", nameJa: "Security, Compliance, and Identity Fundamentals（SC-900）", nameEn: "Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)", descJa: "ゼロトラスト・Microsoft Entra・Defender・Sentinel・Purviewのセキュリティ＆コンプライアンス基礎認定。", descEn: "Foundational Zero Trust, Microsoft Entra, Defender, Sentinel, and Purview security and compliance.", aliases: "SC-900|SC900|Microsoft Security|Entra|Defender|Purview|Sentinel|Azure", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/" },
    { code: "sc500", group: "azure", nameJa: "Cloud and AI Security Engineer Associate（SC-500）", nameEn: "Microsoft Certified: Cloud and AI Security Engineer Associate (SC-500)", descJa: "Entra ID/PIM・Key Vault・ネットワーク防御・Defender for Cloud・Sentinel・AIワークロード保護の実装認定（旧AZ-500後継）。", descEn: "Implementing end-to-end security controls for Azure cloud, hybrid, and AI workloads.", aliases: "SC-500|SC500|AZ-500|AZ500|Azure Security|Defender for Cloud|PIM|AI Security|Microsoft", officialUrl: "https://learn.microsoft.com/en-us/credentials/certifications/cloud-and-ai-security-engineer-associate/" },

    // Cloud (3)
    { code: "aws-clf", group: "cloud", nameJa: "AWS Cloud Practitioner", nameEn: "AWS Certified Cloud Practitioner (CLF-C02)", descJa: "AWSクラウドの基本概念・責任共有モデル・主要サービス・料金体系の基礎認定。", descEn: "Foundational AWS cloud concepts, security, core services, and billing.", aliases: "CLF-C02|AWS CLF|クラウドプラクティショナー", officialUrl: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
    { code: "aws-saa", group: "cloud", nameJa: "AWS Solutions Architect – Associate", nameEn: "AWS Certified Solutions Architect – Associate (SAA-C03)", descJa: "高可用性・耐障害性・セキュリティ・コスト最適を両立するAWSアーキテクチャ設計。", descEn: "Designing resilient, secure, high-performing, and cost-optimized AWS architectures.", aliases: "SAA-C03|AWS SAA|ソリューションアーキテクト", officialUrl: "https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
    { code: "gcp-ace", group: "cloud", nameJa: "Google Cloud Associate Cloud Engineer", nameEn: "Google Cloud Associate Cloud Engineer (ACE)", descJa: "Google Cloudプロジェクト構成・IAM・GKE/Cloud Run・VPC・監視運用の実務認定。", descEn: "Deploying, monitoring, and securing workloads on Google Cloud.", aliases: "ACE|GCP ACE|Google Cloud", officialUrl: "https://cloud.google.com/learn/certification/cloud-engineer" },

    // Networking & Infrastructure (7)
    { code: "kcna", group: "infrastructure", nameJa: "Kubernetes and Cloud Native Associate（KCNA）", nameEn: "Kubernetes and Cloud Native Associate (KCNA)", descJa: "Kubernetes基礎・コンテナオーケストレーション・クラウドネイティブ設計・可観測性。", descEn: "CNCF foundational certification for Kubernetes and cloud-native ecosystems.", aliases: "KCNA|CNCF|Kubernetes|K8s", officialUrl: "https://training.linuxfoundation.org/certification/kubernetes-cloud-native-associate/" },
    { code: "terraform-associate", group: "infrastructure", nameJa: "Terraform Associate（004）", nameEn: "HashiCorp Certified: Terraform Associate (004)", descJa: "IaC原則・State管理・Module・Provider・ワークフロー・HCP Terraformの実践知識。", descEn: "Infrastructure as Code workflows, state management, and modules with Terraform.", aliases: "Terraform|004|003|HashiCorp|IaC", officialUrl: "https://developer.hashicorp.com/certifications/infrastructure-automation" },
    { code: "ccna", group: "infrastructure", nameJa: "Cisco CCNA", nameEn: "Cisco Certified Network Associate (200-301 CCNA)", descJa: "IPルーティング・スイッチング・VLAN・OSPF・ACL・無線・ネットワーク自動化の実践基礎。", descEn: "Enterprise networking fundamentals, switching, IP routing, and security.", aliases: "CCNA|200-301|Cisco", officialUrl: "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html" },
    { code: "cka", group: "infrastructure", nameJa: "Certified Kubernetes Administrator（CKA）", nameEn: "Certified Kubernetes Administrator (CKA)", descJa: "Kubernetesクラスタ構築・アップグレード・etcd復旧・ネットワーキング・障害解析。", descEn: "Kubernetes cluster lifecycle, networking, storage, and troubleshooting.", aliases: "CKA|CNCF|Kubernetes|K8s", officialUrl: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/" },
    { code: "ckad", group: "infrastructure", nameJa: "Certified Kubernetes Application Developer（CKAD）", nameEn: "Certified Kubernetes Application Developer (CKAD)", descJa: "クラウドネイティブアプリのPod設計・デプロイ戦略・Probe・設定・可観測性の実践。", descEn: "Designing, building, and deploying cloud-native applications on Kubernetes.", aliases: "CKAD|CNCF|Kubernetes|K8s", officialUrl: "https://training.linuxfoundation.org/certification/certified-kubernetes-application-developer-ckad/" },
    { code: "ccnp-encor", group: "infrastructure", nameJa: "CCNP Enterprise コア試験（350-401 ENCOR）", nameEn: "CCNP Enterprise Core (350-401 ENCOR)", descJa: "企業向けデュアルスタック設計・BGP/OSPF・VRF/VXLAN・SD-Access・自動化の高度知識。", descEn: "Enterprise network architecture, virtualization, BGP/OSPF, security, and automation.", aliases: "CCNP|ENCOR|350-401|Cisco", officialUrl: "https://www.cisco.com/site/us/en/learn/training-certifications/exams/encor.html" },
    { code: "cks", group: "infrastructure", nameJa: "Certified Kubernetes Security Specialist（CKS）", nameEn: "Certified Kubernetes Security Specialist (CKS)", descJa: "クラスタ堅牢化・NetworkPolicy・RBAC・供給網保護・ランタイム検知（Falco）の上級資格。", descEn: "Hardening Kubernetes clusters, supply chain security, and runtime defense.", aliases: "CKS|CNCF|Kubernetes Security|K8s", officialUrl: "https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/" }
  ];

  // State containers
  var allTerms = [];
  var termsById = Object.create(null);
  var termsByCategory = Object.create(null);
  var examMap = Object.create(null);
  var examGroupMap = Object.create(null);
  var examTermsMap = Object.create(null);
  var scenariosAll = [];
  var scenariosById = Object.create(null);
  var storageAvailable = false;

  var studyState = null;
  var examLayout = null;
  var lastStudyPrefs = null;
  var homeSelectedGroup = "";
  var selectedIds = new Set();
  var lastTermSlideDir = "";
  var activeStudyCard = null; // transient study card state (not persisted)
  var studyExpandedDetail = false;
  var studyResetConfirmOpen = false;
  var studyTtsSettingsOpen = false;
  var lastAutoReadCardKey = "";
  var catalogFiltersOpen = false;
  var examsPageState = { q: "", group: "" };
  var lastTermContext = null; // keeps list context for prev/next & breadcrumbs
  var searchDropdownState = { open: false, activeIndex: -1, items: [] };
  var toastTimer = null;

  // Helpers
  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineCode(str) {
    return escapeHtml(str).replace(/`([^`\n]+)`/g, '<code class="inline-code">$1</code>');
  }

  function t(key, vars) {
    return window.ITLanguage.t(key, vars);
  }

  var viewAbort = null;
  function resetViewAbort() {
    if (viewAbort) {
      try { viewAbort.abort(); } catch (_e) {}
    }
    viewAbort = typeof AbortController !== "undefined" ? new AbortController() : null;
    return viewAbort ? viewAbort.signal : undefined;
  }

  function lang() {
    return window.ITLanguage.getLang();
  }

  function normalizeText(str) {
    if (!str) return "";
    var s = String(str).normalize("NFKC").toLowerCase();
    // Katakana (ァ-ヶ) -> Hiragana (ぁ-ゖ)
    s = s.replace(/[\u30a1-\u30f6]/g, function (ch) {
      return String.fromCharCode(ch.charCodeAt(0) - 0x60);
    });
    return s;
  }

  function normalizeLoose(str) {
    return normalizeText(str).replace(/[\s\-_‐–—・/()（）[\]【】.,、。:：]/g, "");
  }

  function checkStorageAvailable() {
    try {
      var probe = "__it_zukan_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      return true;
    } catch (_e) {
      return false;
    }
  }

  function safeReadJson(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_e) {
      return null;
    }
  }

  function safeWriteJson(key, obj) {
    if (!storageAvailable) return false;
    try {
      window.localStorage.setItem(key, JSON.stringify(obj));
      return true;
    } catch (_e) {
      return false;
    }
  }

  function showToast(msg) {
    var region = document.getElementById("toast-region");
    if (!region) return;
    region.innerHTML = '<div class="toast">' + escapeHtml(msg) + "</div>";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      region.innerHTML = "";
    }, 3200);
  }

  function copyTextWithFallback(text, preEl) {
    function selectFallback() {
      if (preEl) {
        try {
          var range = document.createRange();
          range.selectNodeContents(preEl);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        } catch (_e) {}
      }
      showToast(t("copyFallback"));
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(function () {
        showToast(t("copySuccess"));
      }).catch(selectFallback);
    } else {
      selectFallback();
    }
  }

  // Data Bootstrap
  function initData() {
    for (var c = 0; c < CATEGORY_ORDER.length; c++) {
      termsByCategory[CATEGORY_ORDER[c]] = [];
    }

    var parts = Array.isArray(window.IT_CATALOG_PARTS) ? window.IT_CATALOG_PARTS : [];
    var seenIds = Object.create(null);

    // Collect terms grouped by category first so catalog order follows CATEGORY_ORDER cleanly
    var buckets = Object.create(null);
    for (var i = 0; i < CATEGORY_ORDER.length; i++) {
      buckets[CATEGORY_ORDER[i]] = [];
    }

    for (var p = 0; p < parts.length; p++) {
      var part = parts[p];
      if (!part || typeof part !== "object") continue;
      var cats = Object.keys(part);
      for (var k = 0; k < cats.length; k++) {
        var catId = cats[k];
        if (!buckets[catId]) buckets[catId] = [];
        var rows = part[catId];
        if (!Array.isArray(rows)) continue;
        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          if (!Array.isArray(row) || row.length < 8) continue;
          var id = String(row[0] || "").trim();
          if (!id || seenIds[id]) continue;
          seenIds[id] = true;
          var level = row[3] === "advanced" ? "advanced" : "intermediate";
          var term = {
            id: id,
            category: catId,
            name: String(row[1] || ""),
            alternate: String(row[2] || ""),
            level: level,
            definition: String(row[4] || ""),
            mechanism: String(row[5] || ""),
            example: String(row[6] || ""),
            aliases: String(row[7] || ""),
            catalogIndex: 0
          };
          buckets[catId].push(term);
        }
      }
    }

    for (var ci = 0; ci < CATEGORY_ORDER.length; ci++) {
      var categoryId = CATEGORY_ORDER[ci];
      var list = buckets[categoryId] || [];
      for (var ti = 0; ti < list.length; ti++) {
        var item = list[ti];
        item.catalogIndex = allTerms.length;
        // Precompute normalized search strings
        var enEntry = window.IT_TERM_EN && window.IT_TERM_EN[item.id];
        var enName = Array.isArray(enEntry) ? String(enEntry[0] || "") : "";
        var catJa = (window.IT_CATEGORY_LOCALES && window.IT_CATEGORY_LOCALES.ja && window.IT_CATEGORY_LOCALES.ja[categoryId]) || [categoryId, ""];
        var catEn = (window.IT_CATEGORY_LOCALES && window.IT_CATEGORY_LOCALES.en && window.IT_CATEGORY_LOCALES.en[categoryId]) || [categoryId, ""];
        item._sName = normalizeText(item.name);
        item._sMeta = normalizeText([item.alternate, enName, item.id, item.aliases].join(" "));
        item._sBody = normalizeText([item.definition, item.mechanism, item.example, catJa[0], catEn[0]].join(" "));
        item._sAll = item._sName + " " + item._sMeta + " " + item._sBody;
        allTerms.push(item);
        termsById[item.id] = item;
        termsByCategory[categoryId].push(item);
      }
    }

    for (var gi = 0; gi < EXAM_GROUPS.length; gi++) {
      examGroupMap[EXAM_GROUPS[gi].id] = EXAM_GROUPS[gi];
    }

    var rawExamTerms = window.IT_EXAM_TERMS || {};
    for (var ei = 0; ei < examScopes.length; ei++) {
      var ex = examScopes[ei];
      examMap[ex.code] = ex;
      var rawIds = Array.isArray(rawExamTerms[ex.code]) ? rawExamTerms[ex.code] : [];
      var idSet = Object.create(null);
      for (var ri = 0; ri < rawIds.length; ri++) {
        if (termsById[rawIds[ri]]) {
          idSet[rawIds[ri]] = true;
        }
      }
      // Extract exam terms in bundled catalog order per Section 6
      var ordered = [];
      for (var ai = 0; ai < allTerms.length; ai++) {
        if (idSet[allTerms[ai].id]) {
          ordered.push(allTerms[ai]);
        }
      }
      examTermsMap[ex.code] = ordered;
    }

    var rawScenarios = Array.isArray(window.IT_STUDY_SCENARIOS) ? window.IT_STUDY_SCENARIOS : [];
    var seenScenarioIds = Object.create(null);
    for (var si = 0; si < rawScenarios.length; si++) {
      var sc = rawScenarios[si];
      if (!sc || !sc.id || seenScenarioIds[sc.id]) continue;
      if (!termsById[sc.termId]) continue;
      if (!Array.isArray(sc.choices) || sc.choices.length < 2) continue;
      if (typeof sc.correct !== "number" || sc.correct < 0 || sc.correct >= sc.choices.length) continue;
      seenScenarioIds[sc.id] = true;
      var normalizedSc = {
        id: String(sc.id),
        termId: String(sc.termId),
        examCodes: Array.isArray(sc.examCodes) ? sc.examCodes.slice() : [],
        domain: String(sc.domain || ""),
        prompt: String(sc.prompt || ""),
        choices: sc.choices.map(String),
        correct: sc.correct,
        explanation: String(sc.explanation || ""),
        choiceStyle: sc.choiceStyle === "formula" ? "formula" : ""
      };
      scenariosAll.push(normalizedSc);
      scenariosById[normalizedSc.id] = normalizedSc;
    }
  }

  // Persistence: Study State & Exam Layout
  function sanitizeIdSet(arr, validator) {
    var set = new Set();
    if (!Array.isArray(arr)) return set;
    for (var i = 0; i < arr.length; i++) {
      var id = String(arr[i] || "");
      if (id && validator(id)) {
        set.add(id);
      }
    }
    return set;
  }

  function loadStudyState() {
    var raw = safeReadJson(STUDY_STORAGE_KEY) || {};
    var isTerm = function (id) { return Boolean(termsById[id]); };
    var isScenario = function (id) { return Boolean(scenariosById[id]); };

    var bookmarks = sanitizeIdSet(raw.bookmarks, isTerm);
    var hidden = sanitizeIdSet(raw.hidden, isTerm);
    var learned = sanitizeIdSet(raw.learned, isTerm);
    var review = sanitizeIdSet(raw.review, isTerm);
    var identificationPassed = sanitizeIdSet(raw.identificationPassed, isTerm);
    var identificationReview = sanitizeIdSet(raw.identificationReview, isTerm);
    var scenarioPassed = sanitizeIdSet(raw.scenarioPassed, isScenario);
    var scenarioReview = sanitizeIdSet(raw.scenarioReview, isScenario);

    // Passed takes precedence over review within each format
    learned.forEach(function (id) { review.delete(id); });
    identificationPassed.forEach(function (id) { identificationReview.delete(id); });
    scenarioPassed.forEach(function (id) { scenarioReview.delete(id); });

    studyState = {
      bookmarks: bookmarks,
      hidden: hidden,
      learned: learned,
      review: review,
      identificationPassed: identificationPassed,
      identificationReview: identificationReview,
      scenarioPassed: scenarioPassed,
      scenarioReview: scenarioReview
    };
  }

  function saveStudyState() {
    safeWriteJson(STUDY_STORAGE_KEY, {
      bookmarks: Array.from(studyState.bookmarks),
      hidden: Array.from(studyState.hidden),
      learned: Array.from(studyState.learned),
      review: Array.from(studyState.review),
      identificationPassed: Array.from(studyState.identificationPassed),
      identificationReview: Array.from(studyState.identificationReview),
      scenarioPassed: Array.from(studyState.scenarioPassed),
      scenarioReview: Array.from(studyState.scenarioReview)
    });
    updateGlobalProgress();
    updateSidebarCounts();
  }

  function loadExamLayout() {
    var raw = safeReadJson(LAYOUT_STORAGE_KEY) || {};
    var defaultOrder = EXAM_GROUPS.map(function (g) { return g.id; });
    var order = [];
    var seen = Object.create(null);

    if (Array.isArray(raw.order)) {
      for (var i = 0; i < raw.order.length; i++) {
        var gid = String(raw.order[i] || "");
        if (examGroupMap[gid] && !seen[gid]) {
          seen[gid] = true;
          order.push(gid);
        }
      }
    }
    for (var j = 0; j < defaultOrder.length; j++) {
      if (!seen[defaultOrder[j]]) {
        seen[defaultOrder[j]] = true;
        order.push(defaultOrder[j]);
      }
    }

    var collapsed = sanitizeIdSet(raw.collapsed, function (id) { return Boolean(examGroupMap[id]); });
    // Older version without `hidden` shows all groups
    var hidden = Array.isArray(raw.hidden)
      ? sanitizeIdSet(raw.hidden, function (id) { return Boolean(examGroupMap[id]); })
      : new Set();

    examLayout = {
      order: order,
      collapsed: collapsed,
      hidden: hidden
    };
  }

  function saveExamLayout() {
    safeWriteJson(LAYOUT_STORAGE_KEY, {
      order: examLayout.order.slice(),
      collapsed: Array.from(examLayout.collapsed),
      hidden: Array.from(examLayout.hidden)
    });
  }

  function loadLastStudy() {
    var raw = safeReadJson(LAST_STUDY_KEY);
    if (!raw || typeof raw !== "object") {
      lastStudyPrefs = null;
      return;
    }
    var cat = sanitizeCategoryParam(raw.category);
    var ans = raw.answerType === "choice" || raw.answerType === "scenario" ? raw.answerType : "";
    lastStudyPrefs = { category: cat, answerType: ans };
  }

  function saveLastStudy(category, answerType) {
    var cat = sanitizeCategoryParam(category);
    var ans = answerType === "choice" || answerType === "scenario" ? answerType : "";
    lastStudyPrefs = { category: cat, answerType: ans };
    safeWriteJson(LAST_STUDY_KEY, lastStudyPrefs);
  }

  function loadHomeGroup() {
    var raw = safeReadJson(HOME_GROUP_KEY);
    if (raw && typeof raw.group === "string" && examGroupMap[raw.group]) {
      homeSelectedGroup = raw.group;
    } else {
      homeSelectedGroup = "";
    }
  }

  function saveHomeGroup(gid) {
    homeSelectedGroup = examGroupMap[gid] ? gid : "";
    safeWriteJson(HOME_GROUP_KEY, { group: homeSelectedGroup });
  }

  // Domain Helpers
  function hasDiagram(termId) {
    return Boolean(window.IT_TECH_DIAGRAMS && window.IT_TECH_DIAGRAMS[termId]);
  }

  function hasCodeExample(termId) {
    var ex = window.IT_CODE_EXAMPLES && window.IT_CODE_EXAMPLES[termId];
    return Array.isArray(ex) && ex.length >= 2 && Boolean(ex[1]);
  }

  function hasVideo(term) {
    return Boolean(window.ITVideos && window.ITVideos.hasVideo(term));
  }

  function hasCustomVideo(termId) {
    return Boolean(window.ITVideos && window.ITVideos.hasCustomVideo(termId));
  }

  function stopAllVideos() {
    if (window.ITVideos && typeof window.ITVideos.stopAll === "function") {
      window.ITVideos.stopAll();
    }
  }

  function isTermLearned(termId) {
    return studyState.learned.has(termId);
  }

  function isTermAnyPassed(termId) {
    return studyState.learned.has(termId) || studyState.identificationPassed.has(termId);
  }

  function getTotalReviewCount() {
    var count = 0;
    studyState.review.forEach(function (id) {
      if (!studyState.hidden.has(id)) count++;
    });
    studyState.identificationReview.forEach(function (id) {
      if (!studyState.hidden.has(id)) count++;
    });
    studyState.scenarioReview.forEach(function (scId) {
      var sc = scenariosById[scId];
      if (sc && !studyState.hidden.has(sc.termId)) count++;
    });
    return count;
  }

  function getScenariosForExam(code) {
    return scenariosAll.filter(function (sc) {
      if (studyState.hidden.has(sc.termId)) return false;
      return sc.examCodes.indexOf(code) !== -1;
    });
  }

  function getScenarioProgressForExam(code) {
    var list = getScenariosForExam(code);
    var passed = 0;
    var review = 0;
    for (var i = 0; i < list.length; i++) {
      if (studyState.scenarioPassed.has(list[i].id)) passed++;
      else if (studyState.scenarioReview.has(list[i].id)) review++;
    }
    return { total: list.length, passed: passed, review: review };
  }

  function getExamTitle(exam) {
    return lang() === "ja" ? exam.nameJa : exam.nameEn;
  }

  function getExamDesc(exam) {
    return lang() === "ja" ? exam.descJa : exam.descEn;
  }

  function getGroupTitle(group) {
    return lang() === "ja" ? group.nameJa : group.nameEn;
  }

  function getVisibleTermsForCategory(catId) {
    var list = termsByCategory[catId] || [];
    return list.filter(function (term) { return !studyState.hidden.has(term.id); });
  }

  function getVisibleTermsForExam(code) {
    var list = examTermsMap[code] || [];
    return list.filter(function (term) { return !studyState.hidden.has(term.id); });
  }

  function getScopeInfo(categoryParam) {
    if (!categoryParam) return null;
    if (termsByCategory[categoryParam]) {
      var loc = window.ITLanguage.getCategoryLocale(categoryParam);
      return {
        type: "category",
        id: categoryParam,
        name: loc.name,
        description: loc.description,
        terms: getVisibleTermsForCategory(categoryParam)
      };
    }
    if (categoryParam.indexOf("exam-") === 0) {
      var code = categoryParam.slice(5);
      var exam = examMap[code];
      if (exam) {
        return {
          type: "exam",
          id: categoryParam,
          examCode: code,
          exam: exam,
          name: getExamTitle(exam),
          description: getExamDesc(exam),
          isHiddenGroup: examLayout.hidden.has(exam.group),
          terms: getVisibleTermsForExam(code)
        };
      }
    }
    return null;
  }

  function searchTerms(terms, rawQuery) {
    var q = String(rawQuery || "").trim().slice(0, MAX_QUERY_LEN);
    if (!q) return terms.slice();
    var tokens = normalizeText(q).split(/\s+/).filter(Boolean);
    if (!tokens.length) return terms.slice();

    var scored = [];
    for (var i = 0; i < terms.length; i++) {
      var term = terms[i];
      var allMatch = true;
      var score = 0;
      for (var j = 0; j < tokens.length; j++) {
        var tok = tokens[j];
        if (term._sAll.indexOf(tok) === -1) {
          allMatch = false;
          break;
        }
        if (term._sName === tok) score += 1000;
        else if (term._sName.indexOf(tok) === 0) score += 500;
        else if (term._sName.indexOf(tok) !== -1) score += 260;
        else if (term._sMeta.indexOf(tok) !== -1) score += 120;
        else score += 30;
      }
      if (allMatch) {
        scored.push({ term: term, score: score });
      }
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.term.catalogIndex - b.term.catalogIndex;
    });
    return scored.map(function (entry) { return entry.term; });
  }

  // URL Hash Router
  function parseHash() {
    var raw = window.location.hash || "";
    if (raw.charAt(0) === "#") raw = raw.slice(1);
    var qIdx = raw.indexOf("?");
    var route = qIdx === -1 ? raw : raw.slice(0, qIdx);
    var qs = qIdx === -1 ? "" : raw.slice(qIdx + 1);
    var params = new URLSearchParams(qs);

    route = route.trim().toLowerCase();
    if (!route || route === "home" || route === "categories" || route === "trends") {
      return { route: "home", params: params };
    }
    if (route === "quiz") {
      return { route: "study", params: params };
    }
    return { route: route, params: params };
  }

  function buildHash(route, obj) {
    var params = new URLSearchParams();
    if (obj) {
      var keys = Object.keys(obj);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        var v = obj[k];
        if (v !== undefined && v !== null && v !== "" && v !== false) {
          params.set(k, String(v));
        }
      }
    }
    var qs = params.toString();
    return "#" + route + (qs ? "?" + qs : "");
  }

  function navigate(hash) {
    if (window.location.hash === hash) {
      renderCurrentRoute();
    } else {
      window.location.hash = hash;
    }
  }

  function sanitizeQueryParam(raw) {
    return String(raw || "").trim().slice(0, MAX_QUERY_LEN);
  }

  function sanitizeCategoryParam(raw) {
    var val = String(raw || "").trim();
    if (!val) return "";
    if (termsByCategory[val]) return val;
    if (val.indexOf("exam-") === 0 && examMap[val.slice(5)]) return val;
    return "";
  }

  function sanitizeLevelParam(raw) {
    return raw === "intermediate" || raw === "advanced" ? raw : "";
  }

  function sanitizePageParam(raw, totalPages) {
    var n = parseInt(raw, 10);
    if (isNaN(n) || n < 1) return 1;
    if (totalPages && n > totalPages) return totalPages;
    return n;
  }

  // Global Header & Sidebar Rendering
  function updateGlobalProgress() {
    var totalQuestions = allTerms.length * 2 + scenariosAll.length;
    var solved = studyState.learned.size + studyState.identificationPassed.size + studyState.scenarioPassed.size;
    var textEl = document.getElementById("global-progress-text");
    var linkEl = document.getElementById("global-progress-link");
    if (textEl) textEl.textContent = solved.toLocaleString() + " / " + totalQuestions.toLocaleString();
    if (linkEl) linkEl.setAttribute("aria-label", t("progressAriaLabel", { done: solved, total: totalQuestions }));
  }

  function updateSidebarCounts() {
    var revEl = document.querySelector('[data-nav-count="review"]');
    var bmEl = document.querySelector('[data-nav-count="bookmarks"]');
    var hidEl = document.querySelector('[data-nav-count="hidden"]');
    if (revEl) {
      var revCount = getTotalReviewCount();
      revEl.textContent = revCount > 0 ? String(revCount) : "";
      revEl.hidden = revCount === 0;
    }
    if (bmEl) {
      var bmVisible = 0;
      studyState.bookmarks.forEach(function (id) {
        if (!studyState.hidden.has(id)) bmVisible++;
      });
      bmEl.textContent = bmVisible > 0 ? String(bmVisible) : "";
    }
    if (hidEl) {
      hidEl.textContent = studyState.hidden.size > 0 ? String(studyState.hidden.size) : "";
    }
  }

  function renderChrome(parsed) {
    var route = parsed.route;

    document.getElementById("skip-link").textContent = t("skipToMain");
    document.getElementById("brand-title").textContent = t("appTitle");
    document.getElementById("menu-toggle").setAttribute("aria-label", t("menuOpen"));
    document.getElementById("sidebar-close").setAttribute("aria-label", t("menuClose"));

    var searchInput = document.getElementById("global-search-input");
    searchInput.placeholder = t("searchPlaceholder");
    searchInput.setAttribute("aria-label", t("searchAriaLabel"));
    var searchClearBtn = document.getElementById("global-search-clear");
    if (searchClearBtn) {
      searchClearBtn.setAttribute("aria-label", t("searchClear"));
      searchClearBtn.title = t("searchClear");
    }

    var langInfo = window.ITLanguage.getLanguageInfo();
    var langSelect = document.getElementById("lang-select");
    if (langSelect) {
      langSelect.value = langInfo.code;
      langSelect.setAttribute("aria-label", t("langSelectLabel"));
    }
    var langLabelEl = document.getElementById("lang-picker-label");
    var langShortEl = document.getElementById("lang-picker-short");
    if (langLabelEl) langLabelEl.textContent = langInfo.label;
    if (langShortEl) langShortEl.textContent = langInfo.short;
    var langPicker = document.getElementById("lang-picker");
    if (langPicker) langPicker.title = t("langSelectLabel");

    var primaryLinks = [
      { route: "home", href: "#home", icon: "home", label: t("navHome") },
      { route: "study", href: "#study", icon: "study", label: t("navStudy"), countKey: "review", countClass: "nav-count-review" },
      { route: "videos", href: "#videos", icon: "video", label: t("navVideos") },
      { route: "exams", href: "#exams", icon: "exams", label: t("navExams") },
      { route: "catalog", href: "#catalog", icon: "catalog", label: t("catalogHeading") },
      { route: "bookmarks", href: "#bookmarks", icon: "bookmark", label: t("navBookmarks"), countKey: "bookmarks" }
    ];
    if (studyState.hidden.size > 0 || route === "hidden") {
      primaryLinks.push({ route: "hidden", href: "#hidden", icon: "eye-off", label: t("navHidden"), countKey: "hidden" });
    }

    var primaryEl = document.getElementById("nav-primary");
    primaryEl.innerHTML = primaryLinks.map(function (item) {
      var isCurrent = item.route === route;
      var countCls = "nav-count" + (item.countClass ? " " + item.countClass : "");
      return (
        '<li><a class="nav-link" href="' + item.href + '"' + (isCurrent ? ' aria-current="page"' : "") + ">" +
          '<span class="ui-icon" data-icon="' + item.icon + '" aria-hidden="true"></span>' +
          '<span class="nav-link-label">' + escapeHtml(item.label) + "</span>" +
          (item.countKey ? '<span class="' + countCls + '" data-nav-count="' + item.countKey + '"></span>' : "") +
        "</a></li>"
      );
    }).join("");

    var warningEl = document.getElementById("storage-warning");
    if (warningEl) {
      warningEl.hidden = storageAvailable;
      warningEl.textContent = storageAvailable ? "" : t("storageUnavailable");
    }

    updateGlobalProgress();
    updateSidebarCounts();
    applyLicenseUi();
  }

  // Mobile Drawer with Focus Trap & Background Inert
  var drawerOpen = false;
  var previousFocusEl = null;

  function getFocusableIn(el) {
    return Array.prototype.slice.call(
      el.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter(function (node) {
      return !node.hidden && node.offsetParent !== null;
    });
  }

  function openDrawer() {
    if (drawerOpen) return;
    drawerOpen = true;
    previousFocusEl = document.activeElement;
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    var bodyArea = document.getElementById("app-body");
    var toggle = document.getElementById("menu-toggle");

    sidebar.classList.add("is-open");
    backdrop.hidden = false;
    document.body.classList.add("drawer-open");
    toggle.setAttribute("aria-expanded", "true");
    if (bodyArea) {
      bodyArea.setAttribute("inert", "");
      bodyArea.setAttribute("aria-hidden", "true");
    }

    var closeBtn = document.getElementById("sidebar-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(restoreFocus, options) {
    if (!drawerOpen) return;
    var opts = options || {};
    drawerOpen = false;
    var sidebar = document.getElementById("sidebar");
    var backdrop = document.getElementById("sidebar-backdrop");
    var bodyArea = document.getElementById("app-body");
    var toggle = document.getElementById("menu-toggle");

    sidebar.classList.remove("is-open");
    backdrop.hidden = true;
    document.body.classList.remove("drawer-open");
    toggle.setAttribute("aria-expanded", "false");
    if (bodyArea) {
      bodyArea.removeAttribute("inert");
      bodyArea.removeAttribute("aria-hidden");
    }

    if (restoreFocus && previousFocusEl && typeof previousFocusEl.focus === "function") {
      previousFocusEl.focus();
    }
    previousFocusEl = null;

    if (!opts.suppressPendingAd && pendingAdPopup && !activeModalName) {
      pendingAdPopup = false;
      if (!getLicenseStatus().isAdFree) {
        showAdPopupDialog({ preview: false });
      }
    }
  }

  // HisatorNotebook Ad Popup & Ad-free License Dialog (aligned with Trivia)
  var activeModalName = null;
  var modalOpenerEl = null;
  var currentAdIsPreview = false;
  var pendingAdPopup = false;

  function getLicenseApi() {
    return window.hisatorLicense || null;
  }

  function getLicenseStatus() {
    var api = getLicenseApi();
    if (api && typeof api.getStatus === "function") {
      return api.getStatus();
    }
    return { plan: "free", isAdFree: false, uid: null, verifiedAt: null, reason: null };
  }

  function getModalOverlay(name) {
    if (name === "ad") return document.getElementById("dialog-ad-popup");
    if (name === "adfree") return document.getElementById("dialog-adfree");
    return null;
  }

  function formatDateTime(ts) {
    try {
      return new Date(ts).toLocaleString(lang(), {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_e) {
      return new Date(ts).toLocaleString();
    }
  }

  function renderAdPopupTranslations() {
    var adDialog = document.getElementById("dialog-ad-popup");
    if (!adDialog) return;

    var labelEl = document.getElementById("ad-popup-label");
    if (labelEl) labelEl.textContent = t("adLabel");
    var eyebrowEl = document.getElementById("ad-popup-eyebrow");
    if (eyebrowEl) eyebrowEl.textContent = t("adEyebrow");
    var titleEl = document.getElementById("dialog-ad-title");
    if (titleEl) titleEl.textContent = t("adHeadline");
    var descEl = document.getElementById("ad-popup-desc");
    if (descEl) descEl.innerHTML = t("adDescHtml");
    for (var i = 1; i <= 4; i++) {
      var featEl = document.getElementById("ad-feature-" + i);
      if (featEl) featEl.textContent = t("adFeature" + i);
    }
    var visitEl = document.getElementById("ad-popup-visit-link");
    if (visitEl) visitEl.textContent = t("adVisit");
    var licBtn = document.getElementById("ad-popup-license-btn");
    if (licBtn) licBtn.textContent = t("adLicense");
    var noteEl = document.getElementById("ad-popup-note");
    if (noteEl) noteEl.innerHTML = t("adNoteHtml");
    var dismissBtn = document.getElementById("ad-popup-dismiss-btn");
    if (dismissBtn) {
      dismissBtn.textContent = currentAdIsPreview ? t("adDismissPreview") : t("adDismiss");
    }

    var closeBtns = document.querySelectorAll(".modal-overlay .modal-close");
    closeBtns.forEach(function (btn) {
      btn.setAttribute("aria-label", t("adModalClose"));
    });

    var adFreeTitle = document.getElementById("dialog-adfree-title");
    if (adFreeTitle) adFreeTitle.textContent = t("adFreeTitle");
  }

  function applyLicenseUi() {
    var lic = getLicenseStatus();
    var adFree = Boolean(lic.isAdFree);

    var adSlot = document.getElementById("ad-slot");
    if (adSlot) {
      adSlot.hidden = adFree;
      var slotTag = document.getElementById("ad-slot-tag");
      if (slotTag) slotTag.textContent = t("adLabel");
      var slotDesc = document.getElementById("ad-slot-desc");
      if (slotDesc) slotDesc.textContent = t("adHeadline");
      var slotLink = document.getElementById("ad-slot-link");
      if (slotLink) slotLink.textContent = t("adVisit");
    }

    var sidebarBtn = document.getElementById("sidebar-adfree-btn");
    var sidebarLabel = document.getElementById("sidebar-adfree-label");
    var sidebarPill = document.getElementById("sidebar-adfree-pill");
    if (sidebarBtn) {
      sidebarBtn.classList.toggle("is-ad-free", adFree);
    }
    if (sidebarLabel) {
      sidebarLabel.textContent = adFree ? t("adFreeNavActive") : t("adFreeNav");
    }
    if (sidebarPill) {
      if (adFree) {
        sidebarPill.textContent = lic.plan.toUpperCase();
        sidebarPill.hidden = false;
      } else {
        sidebarPill.textContent = "";
        sidebarPill.hidden = true;
      }
    }

    renderAdPopupTranslations();

    if (adFree && activeModalName === "ad") {
      pendingAdPopup = false;
      closeModal({ restoreFocus: true });
    }
    if (activeModalName === "adfree") {
      renderAdFreeDialog();
    }
  }

  function renderAdFreeDialog() {
    var body = document.getElementById("adfree-dialog-body");
    if (!body) return;
    body.textContent = "";

    var licenseApi = getLicenseApi();
    var lic = getLicenseStatus();

    var statusBox = document.createElement("div");
    statusBox.className = "license-status-card" + (lic.isAdFree ? " is-pro" : "");

    var head = document.createElement("div");
    head.className = "license-status-head";

    var planBadge = document.createElement("span");
    planBadge.className = "license-plan-badge";
    planBadge.id = "license-plan-badge";
    planBadge.textContent = lic.isAdFree
      ? t("adFreeBadgeActive", { plan: lic.plan.toUpperCase() })
      : t("adFreeBadgeFree");
    head.appendChild(planBadge);

    if (lic.uid) {
      var clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "btn btn-danger-soft btn-sm";
      clearBtn.id = "license-clear-btn";
      clearBtn.textContent = t("adFreeRemove");
      clearBtn.addEventListener("click", function () {
        if (licenseApi) licenseApi.clearUid();
      });
      head.appendChild(clearBtn);
    }

    var desc = document.createElement("p");
    desc.className = "license-status-desc";
    if (lic.isAdFree) {
      desc.textContent = t("adFreeDescActive", { plan: lic.plan.toUpperCase() });
    } else if (lic.reason === "lapsed") {
      desc.textContent = t("adFreeDescLapsed");
    } else if (lic.reason === "unverified") {
      desc.textContent = t("adFreeDescUnverified");
    } else {
      desc.textContent = t("adFreeDescFree");
    }

    statusBox.appendChild(head);
    statusBox.appendChild(desc);

    var metaList = document.createElement("ul");
    metaList.className = "license-meta-list";
    if (lic.uid) {
      var liUid = document.createElement("li");
      liUid.textContent = t("adFreeRegisteredUid", { uid: lic.uid });
      metaList.appendChild(liUid);
    }
    if (lic.isAdFree && lic.verifiedAt) {
      var liChecked = document.createElement("li");
      liChecked.textContent = t("adFreeLastChecked", { date: formatDateTime(lic.verifiedAt) });
      metaList.appendChild(liChecked);
    }
    if (metaList.children.length > 0) statusBox.appendChild(metaList);

    body.appendChild(statusBox);

    var feedbackP = document.createElement("p");
    feedbackP.className = "auth-message";
    feedbackP.setAttribute("role", "alert");
    feedbackP.hidden = true;

    function setMessage(kind, text) {
      feedbackP.className = "auth-message " + (kind === "error" ? "is-error" : "is-success");
      feedbackP.textContent = text;
      feedbackP.hidden = false;
    }

    if (!lic.isAdFree) {
      var form = document.createElement("form");
      form.className = "adfree-form";
      form.noValidate = true;

      var uidField = document.createElement("div");
      uidField.className = "adfree-field";

      var uidLabel = document.createElement("label");
      uidLabel.className = "adfree-label";
      uidLabel.htmlFor = "adfree-uid-input";
      uidLabel.textContent = t("adFreeUidLabel");

      var uidInput = document.createElement("input");
      uidInput.id = "adfree-uid-input";
      uidInput.className = "adfree-input";
      uidInput.type = "text";
      uidInput.maxLength = 160;
      uidInput.autocomplete = "off";
      uidInput.spellcheck = false;
      uidInput.setAttribute("autocapitalize", "off");
      uidInput.placeholder = t("adFreeUidPlaceholder");
      if (lic.uid) uidInput.value = lic.uid;

      var uidHint = document.createElement("span");
      uidHint.className = "adfree-hint";
      uidHint.textContent = t("adFreeHowTo");

      uidField.appendChild(uidLabel);
      uidField.appendChild(uidInput);
      uidField.appendChild(uidHint);

      var verifyBtn = document.createElement("button");
      verifyBtn.type = "submit";
      verifyBtn.className = "btn btn-primary";
      verifyBtn.id = "adfree-verify-btn";
      verifyBtn.textContent = t("adFreeSubmit");

      form.appendChild(uidField);
      form.appendChild(feedbackP);
      form.appendChild(verifyBtn);

      var errorKeys = {
        empty: "adFreeErrEmpty",
        format: "adFreeErrFormat",
        "not-pro": "adFreeErrNotPro",
        "rate-limit": "adFreeErrRateLimit",
        storage: "adFreeErrStorage",
        network: "adFreeErrNetwork"
      };

      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        if (!licenseApi) {
          setMessage("error", t("adFreeErrNetwork"));
          return;
        }
        verifyBtn.disabled = true;
        verifyBtn.textContent = t("adFreeChecking");
        licenseApi.applyUid(uidInput.value).then(function (res) {
          verifyBtn.disabled = false;
          verifyBtn.textContent = t("adFreeSubmit");
          if (!res.ok) {
            setMessage("error", t(errorKeys[res.reason] || "adFreeErrNetwork"));
            return;
          }
          if (activeModalName === "adfree") {
            var afterMsg = body.querySelector(".auth-message");
            var successText = t("adFreeSuccess", { plan: res.status.plan.toUpperCase() });
            if (afterMsg) {
              afterMsg.className = "auth-message is-success";
              afterMsg.textContent = successText;
              afterMsg.hidden = false;
            } else {
              body.appendChild(feedbackP);
              setMessage("success", successText);
            }
          }
        });
      });

      body.appendChild(form);
    } else {
      body.appendChild(feedbackP);
    }
  }

  function openModal(name, openerEl) {
    var overlay = getModalOverlay(name);
    if (!overlay) return;

    stopStudySpeech();
    closeSearchDropdown();
    if (drawerOpen) {
      closeDrawer(false, { suppressPendingAd: true });
    }

    var inheritedOpener = null;
    if (activeModalName && activeModalName !== name) {
      var prevName = activeModalName;
      var prevOverlay = getModalOverlay(prevName);
      if (prevOverlay) {
        if (openerEl && prevOverlay.contains(openerEl) && modalOpenerEl) {
          inheritedOpener = modalOpenerEl;
        }
        prevOverlay.hidden = true;
      }
      if (prevName === "ad") {
        var wasPreview = currentAdIsPreview;
        currentAdIsPreview = false;
        var api = getLicenseApi();
        if (!wasPreview && api) {
          api.recordAdDismissed();
        }
      }
    }

    activeModalName = name;
    modalOpenerEl = inheritedOpener || openerEl || document.activeElement;

    renderAdPopupTranslations();
    if (name === "adfree") {
      renderAdFreeDialog();
      var licenseApi = getLicenseApi();
      if (licenseApi) licenseApi.reverify(false);
    }

    overlay.hidden = false;
    document.body.classList.add("modal-open");
    var shell = document.querySelector(".app-shell");
    if (shell) {
      shell.setAttribute("inert", "");
      shell.setAttribute("aria-hidden", "true");
    }

    var focusTarget = overlay.querySelector(".modal-title") || overlay.querySelector(".modal-close");
    if (focusTarget && typeof focusTarget.focus === "function") {
      focusTarget.focus();
    }
  }

  function closeModal(options) {
    var opts = options || {};
    var restoreFocus = opts.restoreFocus !== false;
    if (!activeModalName) return;

    var closingName = activeModalName;
    var overlay = getModalOverlay(closingName);
    if (overlay) overlay.hidden = true;

    var opener = modalOpenerEl;
    activeModalName = null;
    modalOpenerEl = null;

    document.body.classList.remove("modal-open");
    var shell = document.querySelector(".app-shell");
    if (shell) {
      shell.removeAttribute("inert");
      shell.removeAttribute("aria-hidden");
    }

    if (closingName === "ad") {
      var wasPreview = currentAdIsPreview;
      currentAdIsPreview = false;
      var api = getLicenseApi();
      if (!wasPreview && api) {
        api.recordAdDismissed();
      }
    }

    if (restoreFocus && opener && document.contains(opener) && opener.offsetParent !== null && typeof opener.focus === "function") {
      opener.focus();
    }

    if (closingName !== "ad" && pendingAdPopup && !opts.suppressPendingAd) {
      pendingAdPopup = false;
      if (!getLicenseStatus().isAdFree) {
        showAdPopupDialog({ preview: false });
      }
    }
  }

  // options.preview: settings preview (doesn't count as shown)
  // options.manual: opened from the header ad button (counts as shown; opens over other modals)
  function showAdPopupDialog(options) {
    return; // 画面中央の広告は廃止 (末尾の 1 枠のみ)
    var preview = Boolean(options && options.preview);
    var manual = Boolean(options && options.manual);
    if (!preview && !manual && getLicenseStatus().isAdFree) return;

    if (activeModalName && activeModalName !== "ad") {
      if (preview || manual) {
        closeModal({ restoreFocus: false, suppressPendingAd: true });
      } else {
        pendingAdPopup = true;
        return;
      }
    }
    if (drawerOpen) {
      if (preview || manual) {
        closeDrawer(false, { suppressPendingAd: true });
      } else {
        pendingAdPopup = true;
        return;
      }
    }
    if (activeModalName === "ad") return;

    currentAdIsPreview = preview;
    renderAdPopupTranslations();
    openModal("ad", (options && options.openerEl) || document.activeElement);

    var api = getLicenseApi();
    if (!preview && api && typeof api.recordAdShown === "function") {
      api.recordAdShown();
    }
  }

  // Global Search Autocomplete
  function closeSearchDropdown() {
    var listEl = document.getElementById("global-search-results");
    var inputEl = document.getElementById("global-search-input");
    searchDropdownState.open = false;
    searchDropdownState.activeIndex = -1;
    searchDropdownState.items = [];
    if (listEl) {
      listEl.hidden = true;
      listEl.innerHTML = "";
    }
    if (inputEl) {
      inputEl.setAttribute("aria-expanded", "false");
    }
  }

  function updateSearchDropdown(query) {
    var trimmed = sanitizeQueryParam(query);
    var listEl = document.getElementById("global-search-results");
    var inputEl = document.getElementById("global-search-input");
    if (!trimmed) {
      closeSearchDropdown();
      return;
    }

    var visibleTerms = allTerms.filter(function (term) { return !studyState.hidden.has(term.id); });
    var matches = searchTerms(visibleTerms, trimmed).slice(0, 5);
    searchDropdownState.open = true;
    searchDropdownState.activeIndex = -1;
    searchDropdownState.items = matches;

    var html = "";
    if (!matches.length) {
      html = '<li class="search-empty-item">' + escapeHtml(t("searchNoResults")) + "</li>";
    } else {
      html = matches.map(function (term, idx) {
        var content = window.ITLanguage.getTermContent(term);
        var catLoc = window.ITLanguage.getCategoryLocale(term.category);
        return (
          '<li class="search-option" role="option" data-search-idx="' + idx + '" aria-selected="false">' +
            '<div class="search-option-top">' +
              '<span class="search-option-name">' + escapeHtml(content.name) + "</span>" +
              '<span class="search-option-cat">' + escapeHtml(catLoc.name) + "</span>" +
            "</div>" +
            '<span class="search-option-def">' + escapeHtml(content.definition) + "</span>" +
          "</li>"
        );
      }).join("") +
      '<li class="search-option search-option-footer" role="option" data-search-all="true" aria-selected="false">' +
        escapeHtml(t("searchViewAll", { query: trimmed })) +
      "</li>";
    }

    listEl.innerHTML = html;
    listEl.hidden = false;
    inputEl.setAttribute("aria-expanded", "true");
  }

  function setSearchActiveIndex(nextIdx) {
    var listEl = document.getElementById("global-search-results");
    var options = listEl.querySelectorAll(".search-option[data-search-idx]");
    if (!options.length) {
      searchDropdownState.activeIndex = -1;
      return;
    }
    if (nextIdx < -1) nextIdx = options.length - 1;
    if (nextIdx >= options.length) nextIdx = -1;
    searchDropdownState.activeIndex = nextIdx;
    for (var i = 0; i < options.length; i++) {
      options[i].setAttribute("aria-selected", i === nextIdx ? "true" : "false");
    }
  }

  // ==================== VIEWS ====================

  // 1. HOME VIEW
  function renderHomeView(container) {
    document.title = t("homeHeading") + t("appTitleSuffix");

    var totalReview = getTotalReviewCount();
    var resumeBtnHtml = "";
    if (lastStudyPrefs && (lastStudyPrefs.category || lastStudyPrefs.answerType)) {
      var resumeCat = sanitizeCategoryParam(lastStudyPrefs.category);
      var resumeAns = lastStudyPrefs.answerType === "choice" || lastStudyPrefs.answerType === "scenario"
        ? lastStudyPrefs.answerType
        : "";
      var resumeScope = resumeCat ? getScopeInfo(resumeCat) : null;
      var resumeDeck = buildStudyDeck(resumeCat, resumeAns);
      var resumeSplit = splitStudyDeck(resumeDeck);
      var resumeLabel = resumeScope ? resumeScope.name : t("filterCategoryAll");
      var resumeMode = resumeSplit.unansweredList.length > 0
        ? ""
        : (resumeSplit.reviewList.length > 0 ? "review" : "");
      var resumeHref = buildHash("study", {
        category: resumeCat,
        answer: resumeAns,
        mode: resumeMode,
        play: (resumeSplit.unansweredList.length > 0 || resumeSplit.reviewList.length > 0) ? "1" : ""
      });
      resumeBtnHtml =
        '<a class="btn btn-primary home-action-btn" href="' + resumeHref + '">' +
          '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
          '<span class="home-action-label">' + escapeHtml(t("homeResumeStudy")) + "：" + escapeHtml(resumeLabel) + "</span>" +
        "</a>";
    }

    var reviewBtnHtml = totalReview > 0
      ? '<a class="btn btn-danger-soft home-action-btn" href="' + buildHash("study", { mode: "review", play: "1" }) + '">' +
          '<span class="ui-icon ui-icon-sm" data-icon="reset" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(t("homeReviewMistakes")) + "</span>" +
          '<span class="btn-count">' + totalReview.toLocaleString() + "</span>" +
        "</a>"
      : "";

    var visibleGroupIds = examLayout.order.filter(function (gid) {
      return !examLayout.hidden.has(gid);
    });
    var activeGroupId = "";
    if (homeSelectedGroup && visibleGroupIds.indexOf(homeSelectedGroup) !== -1) {
      activeGroupId = homeSelectedGroup;
    } else if (lastStudyPrefs && lastStudyPrefs.category && lastStudyPrefs.category.indexOf("exam-") === 0) {
      var lastEx = examMap[lastStudyPrefs.category.slice(5)];
      if (lastEx && visibleGroupIds.indexOf(lastEx.group) !== -1) {
        activeGroupId = lastEx.group;
      }
    }
    if (!activeGroupId && visibleGroupIds.length > 0) {
      activeGroupId = visibleGroupIds[0];
    }

    var groupTabsHtml = visibleGroupIds.map(function (gid) {
      var grp = examGroupMap[gid];
      var isActive = gid === activeGroupId;
      return (
        '<button type="button" class="home-group-tab' + (isActive ? " is-active" : "") +
          '" data-home-group="' + escapeHtml(gid) + '" role="tab" aria-selected="' + (isActive ? "true" : "false") + '">' +
          escapeHtml(getGroupTitle(grp)) +
        "</button>"
      );
    }).join("");

    var activeGroupExams = activeGroupId
      ? examScopes.filter(function (ex) { return ex.group === activeGroupId; })
      : [];

    var featuredCardsHtml = activeGroupExams.map(function (exam) {
      var catKey = "exam-" + exam.code;
      var scProg = getScenarioProgressForExam(exam.code);
      var termCount = getVisibleTermsForExam(exam.code).length;
      var pct = scProg.total ? Math.round((scProg.passed / scProg.total) * 100) : 0;
      var playHref = scProg.total > 0
        ? buildHash("study", { category: catKey, answer: "scenario", play: "1" })
        : buildHash("study", { category: catKey, play: "1" });
      return (
        '<article class="sf-exam-card">' +
          '<div class="sf-exam-head">' +
            '<a class="sf-exam-title" href="' + playHref + '">' + escapeHtml(getExamTitle(exam)) + "</a>" +
            (scProg.total > 0
              ? '<span class="count-badge is-accent">' + escapeHtml(t("scenarioCountUnit", { count: scProg.total })) + "</span>"
              : '<span class="count-badge">' + escapeHtml(t("termCountUnit", { count: termCount })) + "</span>") +
          "</div>" +
          (scProg.total > 0
            ? '<div class="sf-exam-progress">' +
                '<div class="progress-track" aria-hidden="true"><span class="progress-fill" style="width:' + pct + '%"></span></div>' +
                '<span class="sf-exam-progress-text">' + scProg.passed + " / " + scProg.total +
                  (scProg.review > 0 ? " · " + escapeHtml(t("studyModeReview")) + " " + scProg.review : "") +
                "</span>" +
              "</div>"
            : "") +
          '<div class="sf-exam-actions">' +
            '<a class="btn btn-sm btn-primary" href="' + playHref + '">' +
              '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(scProg.total > 0 ? t("examsScenarioAction") : t("examsStudyAction")) + "</span>" +
            "</a>" +
            '<a class="btn btn-sm" href="' + buildHash("catalog", { category: catKey }) + '">' +
              escapeHtml(t("examsCatalogAction")) + " (" + termCount + ")" +
            "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    var HOME_FEATURED_VIDEO_IDS = [
      "cpu-pipeline",
      "tls-handshake",
      "self-attention",
      "tcp-congestion-control",
      "k8s-controller-loop",
      "zero-knowledge-proof"
    ];

    var allVideoTerms = allTerms.filter(function (term) {
      return hasVideo(term) && !studyState.hidden.has(term.id);
    });
    var featuredVideoTerms = [];
    for (var fi = 0; fi < HOME_FEATURED_VIDEO_IDS.length; fi++) {
      var ft = termsById[HOME_FEATURED_VIDEO_IDS[fi]];
      if (ft && hasVideo(ft) && !studyState.hidden.has(ft.id)) {
        featuredVideoTerms.push(ft);
      }
    }
    if (featuredVideoTerms.length < 6) {
      var fallbackCustomIds = window.ITVideos ? window.ITVideos.getCustomIds() : [];
      for (var fci = 0; fci < fallbackCustomIds.length && featuredVideoTerms.length < 6; fci++) {
        var fct = termsById[fallbackCustomIds[fci]];
        if (fct && !studyState.hidden.has(fct.id) && featuredVideoTerms.indexOf(fct) === -1) {
          featuredVideoTerms.push(fct);
        }
      }
    }

    var homeVideoCardsHtml = featuredVideoTerms.map(function (term) {
      var vc = window.ITLanguage.getTermContent(term);
      var catLoc = window.ITLanguage.getCategoryLocale(term.category);
      var diag = window.ITLanguage.getDiagramContent(term.id);
      var codeEx = hasCodeExample(term.id) ? window.IT_CODE_EXAMPLES[term.id] : null;
      var spec = window.ITVideos ? window.ITVideos.buildVideoSpec(term, vc, diag, codeEx, lang(), t) : null;
      var durText = spec && window.ITVideos ? window.ITVideos.formatTime(spec.totalDuration) : "";
      var watchHref = buildHash("videos", { id: term.id, play: "1" });
      var learned = isTermLearned(term.id);
      return (
        '<article class="home-video-card">' +
          '<div class="home-video-top">' +
            '<span class="badge badge-neutral"><span class="ui-icon ui-icon-sm" data-icon="' + term.category + '" aria-hidden="true"></span>' +
              escapeHtml(catLoc.name) + "</span>" +
            '<div class="home-video-meta">' +
              (learned ? '<span class="badge badge-success"><span class="ui-icon ui-icon-sm" data-icon="check" aria-hidden="true"></span></span>' : "") +
              (durText ? '<span class="video-duration-pill">' + escapeHtml(durText) + "</span>" : "") +
            "</div>" +
          "</div>" +
          '<a class="home-video-title" href="' + watchHref + '">' + escapeHtml(vc.name) + "</a>" +
          '<p class="home-video-desc">' + escapeHtml(spec ? spec.title : vc.definition) + "</p>" +
          '<div class="home-video-actions">' +
            '<a class="btn btn-sm btn-primary" href="' + watchHref + '">' +
              '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(t("videosWatchBtn")) + "</span>" +
            "</a>" +
            '<a class="btn btn-sm" href="' + buildHash("term", { id: term.id, from: "videos" }) + '">' +
              escapeHtml(t("videosOpenTerm")) +
            "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    var categoryChipsHtml = CATEGORY_ORDER.map(function (catId) {
      var loc = window.ITLanguage.getCategoryLocale(catId);
      var count = getVisibleTermsForCategory(catId).length;
      return (
        '<a class="catalog-chip" href="' + buildHash("catalog", { category: catId }) + '">' +
          '<span class="catalog-chip-icon" aria-hidden="true"><span class="ui-icon ui-icon-sm" data-icon="' + catId + '"></span></span>' +
          '<span class="catalog-chip-name">' + escapeHtml(loc.name) + "</span>" +
          '<span class="catalog-chip-count">' + count + "</span>" +
        "</a>"
      );
    }).join("");

    container.innerHTML =
      '<div class="home-focus-bar">' +
        '<h1 class="page-title">' + escapeHtml(t("homeHeading")) + "</h1>" +
        '<div class="home-focus-actions">' +
          resumeBtnHtml +
          reviewBtnHtml +
          '<a class="btn ' + (resumeBtnHtml ? "" : "btn-primary") + ' home-action-btn" href="#study">' +
            '<span class="ui-icon ui-icon-sm" data-icon="study" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(t("homeStartStudy")) + "</span>" +
          "</a>" +
          '<a class="btn btn-soft home-action-btn" href="#videos">' +
            '<span class="ui-icon ui-icon-sm" data-icon="video" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(t("homeWatchVideosBtn")) + "</span>" +
          "</a>" +
        "</div>" +
      "</div>" +
      '<section aria-labelledby="home-exams-heading">' +
        '<div class="section-header">' +
          '<h2 class="section-title" id="home-exams-heading">' + escapeHtml(t("homeExamsHeading")) + "</h2>" +
          '<a class="section-link" href="#exams">' +
            "<span>" + escapeHtml(t("homeExamsAllLink")) + "</span>" +
            '<span class="ui-icon ui-icon-sm" data-icon="chevron-right" aria-hidden="true"></span>' +
          "</a>" +
        "</div>" +
        (visibleGroupIds.length
          ? '<div class="home-group-tabs" role="tablist" aria-label="' + escapeHtml(t("examsHeading")) + '">' +
              groupTabsHtml +
            "</div>" +
            '<div class="sf-exam-grid">' + featuredCardsHtml + "</div>"
          : '<div class="notice-banner">' +
              '<span>' + escapeHtml(t("examsHiddenSection", { count: examLayout.hidden.size })) + "</span>" +
              '<a class="btn btn-sm btn-soft" href="#exams">' + escapeHtml(t("homeExamsAllLink")) + "</a>" +
            "</div>") +
      "</section>" +
      (featuredVideoTerms.length
        ? '<section class="home-videos-section" aria-labelledby="home-videos-heading">' +
            '<div class="section-header">' +
              '<h2 class="section-title" id="home-videos-heading">' + escapeHtml(t("homeVideosHeading")) + "</h2>" +
              '<a class="section-link" href="#videos">' +
                "<span>" + escapeHtml(t("homeVideosAllLink", { count: allVideoTerms.length })) + "</span>" +
                '<span class="ui-icon ui-icon-sm" data-icon="chevron-right" aria-hidden="true"></span>' +
              "</a>" +
            "</div>" +
            '<div class="home-video-grid">' + homeVideoCardsHtml + "</div>" +
          "</section>"
        : "") +
      '<section aria-labelledby="home-categories-heading">' +
        '<div class="section-header">' +
          '<h2 class="section-title" id="home-categories-heading">' + escapeHtml(t("homeCategoriesHeading")) + "</h2>" +
          '<a class="section-link" href="#catalog">' +
            "<span>" + escapeHtml(t("homeCatalogAllLink")) + "</span>" +
            '<span class="ui-icon ui-icon-sm" data-icon="chevron-right" aria-hidden="true"></span>' +
          "</a>" +
        "</div>" +
        '<div class="catalog-chip-grid">' + categoryChipsHtml + "</div>" +
      "</section>";

    var homeTabBtns = container.querySelectorAll("[data-home-group]");
    for (var hi = 0; hi < homeTabBtns.length; hi++) {
      homeTabBtns[hi].addEventListener("click", function () {
        var gid = this.dataset.homeGroup || "";
        if (gid && gid !== activeGroupId) {
          saveHomeGroup(gid);
          renderHomeView(container);
        }
      });
    }
  }

  // 1B. LEARN BY VIDEO VIEW (#videos)
  function renderVideosView(container, params) {
    document.title = t("videosHeading") + t("appTitleSuffix");

    var requestedId = String(params.get("id") || "").trim();
    var autoplay = params.get("play") === "1";
    var q = sanitizeQueryParam(params.get("q"));
    var category = sanitizeCategoryParam(params.get("category"));
    var rawTab = String(params.get("tab") || "").trim().toLowerCase();
    var tab = rawTab === "all" || rawTab === "custom" ? rawTab : "";
    if (!tab) {
      // If a specific non-custom advanced video was requested, switch to "all" automatically
      if (requestedId && termsById[requestedId] && hasVideo(termsById[requestedId]) && !hasCustomVideo(requestedId)) {
        tab = "all";
      } else {
        tab = "custom";
      }
    }

    var scopeInfo = category ? getScopeInfo(category) : null;
    var basePool = (scopeInfo
      ? scopeInfo.terms.slice()
      : allTerms.filter(function (term) { return !studyState.hidden.has(term.id); })
    ).filter(hasVideo);

    var customPool = basePool.filter(function (term) { return hasCustomVideo(term.id); });
    // Keep flagship custom videos ordered smoothly by catalog-videos definition order
    var customOrder = window.ITVideos ? window.ITVideos.getCustomIds() : [];
    var customRank = Object.create(null);
    for (var ci = 0; ci < customOrder.length; ci++) customRank[customOrder[ci]] = ci;
    customPool.sort(function (a, b) {
      return (customRank[a.id] !== undefined ? customRank[a.id] : 9999) -
        (customRank[b.id] !== undefined ? customRank[b.id] : 9999);
    });

    var listTerms = tab === "custom" ? customPool.slice() : basePool.slice();
    if (q) {
      listTerms = searchTerms(listTerms, q);
    }

    // Resolve active video for the Theater
    var activeTerm = null;
    var activeIndex = -1;
    if (requestedId) {
      for (var li = 0; li < listTerms.length; li++) {
        if (listTerms[li].id === requestedId) {
          activeTerm = listTerms[li];
          activeIndex = li;
          break;
        }
      }
      if (!activeTerm && termsById[requestedId] && hasVideo(termsById[requestedId])) {
        activeTerm = termsById[requestedId];
      }
    }
    if (!activeTerm && listTerms.length > 0) {
      activeTerm = listTerms[0];
      activeIndex = 0;
    }

    var VIDEO_PAGE_SIZE = 24;
    var total = listTerms.length;
    var totalPages = Math.max(1, Math.ceil(total / VIDEO_PAGE_SIZE));
    var page = sanitizePageParam(params.get("page"), totalPages);
    var startIdx = (page - 1) * VIDEO_PAGE_SIZE;
    var pageItems = listTerms.slice(startIdx, startIdx + VIDEO_PAGE_SIZE);

    var allVisibleVideosCount = allTerms.filter(function (x) { return hasVideo(x) && !studyState.hidden.has(x.id); }).length;
    var customVisibleVideosCount = allTerms.filter(function (x) { return hasCustomVideo(x.id) && !studyState.hidden.has(x.id); }).length;

    // Build Theater HTML for activeTerm
    var theaterHtml = "";
    if (activeTerm && window.ITVideos) {
      var ac = window.ITLanguage.getTermContent(activeTerm);
      var aCatLoc = window.ITLanguage.getCategoryLocale(activeTerm.category);
      var aDiag = window.ITLanguage.getDiagramContent(activeTerm.id);
      var aCode = hasCodeExample(activeTerm.id) ? window.IT_CODE_EXAMPLES[activeTerm.id] : null;
      var aBookmarked = studyState.bookmarks.has(activeTerm.id);
      var aLearned = isTermLearned(activeTerm.id);
      var prevVideo = activeIndex > 0 ? listTerms[activeIndex - 1] : null;
      var nextVideo = activeIndex >= 0 && activeIndex < listTerms.length - 1 ? listTerms[activeIndex + 1] : null;

      var prevVideoHref = prevVideo
        ? buildHash("videos", { id: prevVideo.id, tab: tab, category: category, q: q, page: page > 1 ? page : "", play: "1" })
        : "";
      var nextVideoHref = nextVideo
        ? buildHash("videos", { id: nextVideo.id, tab: tab, category: category, q: q, page: page > 1 ? page : "", play: "1" })
        : "";

      theaterHtml =
        '<section class="videos-theater" id="videos-theater">' +
          window.ITVideos.renderVideoPlayerHtml(activeTerm, ac, aDiag, aCode, lang(), t) +
          '<div class="videos-theater-bar">' +
            '<div class="videos-theater-info">' +
              '<div class="videos-theater-badges">' +
                '<a class="badge badge-neutral" href="' + buildHash("videos", { tab: "all", category: activeTerm.category }) + '">' +
                  '<span class="ui-icon ui-icon-sm" data-icon="' + activeTerm.category + '" aria-hidden="true"></span>' +
                  "<span>" + escapeHtml(aCatLoc.name) + "</span>" +
                "</a>" +
                '<span class="badge badge-advanced">' + escapeHtml(t("levelAdvanced")) + "</span>" +
                (activeIndex >= 0
                  ? '<span class="pagination-info">' + escapeHtml(t("positionLabel", { current: activeIndex + 1, total: listTerms.length })) + "</span>"
                  : "") +
              "</div>" +
              '<h2 class="videos-theater-title">' + escapeHtml(ac.name) + "</h2>" +
              '<p class="videos-theater-def">' + escapeHtml(ac.definition) + "</p>" +
            "</div>" +
            '<div class="videos-theater-actions">' +
              '<div class="videos-theater-nav">' +
                '<button type="button" class="btn btn-sm" id="videos-prev-btn"' + (!prevVideoHref ? " disabled" : "") + ">" +
                  '<span class="ui-icon ui-icon-sm" data-icon="arrow-left" aria-hidden="true"></span>' +
                  "<span>" + escapeHtml(t("videosPrevVideo")) + "</span>" +
                "</button>" +
                '<button type="button" class="btn btn-sm" id="videos-next-btn"' + (!nextVideoHref ? " disabled" : "") + ">" +
                  "<span>" + escapeHtml(t("videosNextVideo")) + "</span>" +
                  '<span class="ui-icon ui-icon-sm" data-icon="arrow-right" aria-hidden="true"></span>' +
                "</button>" +
              "</div>" +
              '<div class="videos-theater-utility">' +
                '<button type="button" class="btn btn-sm' + (aLearned ? " btn-success-soft" : "") + '" id="videos-learned-btn" aria-pressed="' + (aLearned ? "true" : "false") + '">' +
                  '<span class="ui-icon ui-icon-sm" data-icon="check-circle" aria-hidden="true"></span>' +
                  "<span>" + escapeHtml(aLearned ? t("badgeLearned") : t("learnedMark")) + "</span>" +
                "</button>" +
                '<button type="button" class="btn btn-sm' + (aBookmarked ? " btn-soft" : "") + '" id="videos-bookmark-btn" aria-pressed="' + (aBookmarked ? "true" : "false") + '">' +
                  '<span class="ui-icon ui-icon-sm" data-icon="' + (aBookmarked ? "bookmark-filled" : "bookmark") + '" aria-hidden="true"></span>' +
                  "<span>" + escapeHtml(aBookmarked ? t("bookmarkRemove") : t("bookmarkAdd")) + "</span>" +
                "</button>" +
                '<a class="btn btn-sm btn-soft" href="' + buildHash("term", { id: activeTerm.id, from: "videos" }) + '">' +
                  escapeHtml(t("videosOpenTerm")) +
                "</a>" +
                '<a class="btn btn-sm btn-primary" href="' + buildHash("study", { category: activeTerm.category, play: "1" }) + '">' +
                  '<span class="ui-icon ui-icon-sm" data-icon="study" aria-hidden="true"></span>' +
                  "<span>" + escapeHtml(t("studyCategoryBtnShort")) + "</span>" +
                "</a>" +
              "</div>" +
            "</div>" +
          "</div>" +
        "</section>";
    }

    var cardsHtml = pageItems.map(function (term) {
      var tc = window.ITLanguage.getTermContent(term);
      var catLoc = window.ITLanguage.getCategoryLocale(term.category);
      var isCurrent = activeTerm && activeTerm.id === term.id;
      var isCustom = hasCustomVideo(term.id);
      var learned = isTermLearned(term.id);
      var watchHref = buildHash("videos", {
        id: term.id,
        tab: tab,
        category: category,
        q: q,
        page: page > 1 ? page : "",
        play: "1"
      });
      return (
        '<a class="video-list-card' + (isCurrent ? " is-current" : "") + '" href="' + watchHref + '" data-video-pick="' + escapeHtml(term.id) + '">' +
          '<div class="video-list-card-top">' +
            '<span class="badge badge-neutral"><span class="ui-icon ui-icon-sm" data-icon="' + term.category + '" aria-hidden="true"></span>' +
              escapeHtml(catLoc.name) + "</span>" +
            '<span class="badge ' + (isCurrent ? "badge-video-playing" : (isCustom ? "badge-video-custom" : "badge-video")) + '">' +
              '<span class="ui-icon ui-icon-sm" data-icon="' + (isCurrent ? "play" : "video") + '" aria-hidden="true"></span>' +
              escapeHtml(isCurrent ? t("videosWatchingBadge") : (isCustom ? t("videoTypeCustom") : t("videoTypeAuto"))) +
            "</span>" +
          "</div>" +
          '<div class="video-list-card-title">' +
            '<span>' + escapeHtml(tc.name) + "</span>" +
            (learned ? '<span class="badge badge-success"><span class="ui-icon ui-icon-sm" data-icon="check" aria-hidden="true"></span></span>' : "") +
          "</div>" +
          '<p class="video-list-card-def">' + escapeHtml(tc.definition) + "</p>" +
        "</a>"
      );
    }).join("");

    var paginationHtml = "";
    if (total > VIDEO_PAGE_SIZE) {
      var prevPageHash = buildHash("videos", { tab: tab, category: category, q: q, id: activeTerm ? activeTerm.id : "", page: page > 1 ? page - 1 : 1 });
      var nextPageHash = buildHash("videos", { tab: tab, category: category, q: q, id: activeTerm ? activeTerm.id : "", page: page < totalPages ? page + 1 : totalPages });
      paginationHtml =
        '<nav class="pagination" aria-label="Pagination">' +
          '<a class="btn btn-sm' + (page <= 1 ? " is-disabled" : "") + '"' +
            (page <= 1 ? ' aria-disabled="true" tabindex="-1"' : ' href="' + prevPageHash + '"') + ">" +
            '<span class="ui-icon ui-icon-sm" data-icon="arrow-left" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(t("pagePrev")) + "</span>" +
          "</a>" +
          '<span class="pagination-info">' + escapeHtml(t("pageIndicator", { page: page, totalPages: totalPages })) + "</span>" +
          '<a class="btn btn-sm' + (page >= totalPages ? " is-disabled" : "") + '"' +
            (page >= totalPages ? ' aria-disabled="true" tabindex="-1"' : ' href="' + nextPageHash + '"') + ">" +
            "<span>" + escapeHtml(t("pageNext")) + "</span>" +
            '<span class="ui-icon ui-icon-sm" data-icon="arrow-right" aria-hidden="true"></span>' +
          "</a>" +
        "</nav>";
    }

    container.innerHTML =
      '<div class="page-header page-header-compact">' +
        '<div class="page-header-text">' +
          '<h1 class="page-title">' + escapeHtml(t("videosHeading")) + "</h1>" +
          '<p class="page-subtitle">' + escapeHtml(t("videosSubtitle", { custom: customVisibleVideosCount, total: allVisibleVideosCount })) + "</p>" +
        "</div>" +
      "</div>" +
      theaterHtml +
      '<div class="videos-toolbar">' +
        '<div class="videos-tabs" role="tablist">' +
          '<a class="videos-tab' + (tab === "custom" ? " is-active" : "") + '" role="tab" aria-selected="' + (tab === "custom" ? "true" : "false") +
            '" href="' + buildHash("videos", { tab: "custom", id: activeTerm && hasCustomVideo(activeTerm.id) ? activeTerm.id : "", category: category, q: q }) + '">' +
            escapeHtml(t("videosTabCustom", { count: customPool.length })) +
          "</a>" +
          '<a class="videos-tab' + (tab === "all" ? " is-active" : "") + '" role="tab" aria-selected="' + (tab === "all" ? "true" : "false") +
            '" href="' + buildHash("videos", { tab: "all", id: activeTerm ? activeTerm.id : "", category: category, q: q }) + '">' +
            escapeHtml(t("videosTabAll", { count: basePool.length })) +
          "</a>" +
        "</div>" +
        '<div class="videos-filters">' +
          '<input type="search" id="videos-search" class="field-input videos-search-input" maxlength="120" enterkeyhint="search" autocorrect="off" autocapitalize="off" spellcheck="false" value="' +
            escapeHtml(q) + '" placeholder="' + escapeHtml(t("videosSearchPlaceholder")) + '" aria-label="' + escapeHtml(t("videosSearchPlaceholder")) + '">' +
          '<select id="videos-scope" class="field-select" aria-label="' + escapeHtml(t("filterCategoryAll")) + '">' +
            buildCategoryOptionsHtml(category) +
          "</select>" +
          (q || category
            ? '<a class="btn btn-sm" href="' + buildHash("videos", { tab: tab }) + '">' + escapeHtml(t("filterReset")) + "</a>"
            : "") +
        "</div>" +
      "</div>" +
      (total > 0
        ? '<div class="videos-grid">' + cardsHtml + "</div>" + paginationHtml
        : '<div class="empty-state">' +
            '<p class="empty-state-title">' + escapeHtml(t("videosEmpty")) + "</p>" +
            '<a class="btn btn-soft" href="' + buildHash("videos", { tab: "all" }) + '">' + escapeHtml(t("filterReset")) + "</a>" +
          "</div>");

    var sig = resetViewAbort();

    // Mount Theater Player
    if (activeTerm && window.ITVideos) {
      var theaterEl = document.getElementById("videos-theater");
      if (theaterEl) {
        window.ITVideos.mountIn(theaterEl, {
          term: activeTerm,
          content: window.ITLanguage.getTermContent(activeTerm),
          diagram: window.ITLanguage.getDiagramContent(activeTerm.id),
          codeExample: hasCodeExample(activeTerm.id) ? window.IT_CODE_EXAMPLES[activeTerm.id] : null,
          lang: lang(),
          t: t,
          autoplay: autoplay
        });
      }

      var prevBtn = document.getElementById("videos-prev-btn");
      if (prevBtn && prevVideoHref) {
        prevBtn.addEventListener("click", function () { navigate(prevVideoHref); });
      }
      var nextBtn = document.getElementById("videos-next-btn");
      if (nextBtn && nextVideoHref) {
        nextBtn.addEventListener("click", function () { navigate(nextVideoHref); });
      }

      var learnedBtn = document.getElementById("videos-learned-btn");
      if (learnedBtn) {
        learnedBtn.addEventListener("click", function () {
          var added = !studyState.learned.has(activeTerm.id);
          if (added) {
            studyState.learned.add(activeTerm.id);
            studyState.review.delete(activeTerm.id);
          } else {
            studyState.learned.delete(activeTerm.id);
          }
          saveStudyState();
          showToast(added ? t("toastLearnedAdded") : t("toastLearnedRemoved"));
          stopAllVideos();
          renderVideosView(container, new URLSearchParams(buildHash("videos", { id: activeTerm.id, tab: tab, category: category, q: q, page: page > 1 ? page : "" }).split("?")[1] || ""));
        });
      }

      var bmBtn = document.getElementById("videos-bookmark-btn");
      if (bmBtn) {
        bmBtn.addEventListener("click", function () {
          var added = !studyState.bookmarks.has(activeTerm.id);
          if (added) studyState.bookmarks.add(activeTerm.id);
          else studyState.bookmarks.delete(activeTerm.id);
          saveStudyState();
          showToast(added ? t("toastBookmarkAdded") : t("toastBookmarkRemoved"));
          stopAllVideos();
          renderVideosView(container, new URLSearchParams(buildHash("videos", { id: activeTerm.id, tab: tab, category: category, q: q, page: page > 1 ? page : "" }).split("?")[1] || ""));
        });
      }
    }

    // Bind search & scope filter
    var vSearch = document.getElementById("videos-search");
    var vScope = document.getElementById("videos-scope");
    var vDebounce = null;
    var vComposing = false;

    if (sig) {
      sig.addEventListener("abort", function () {
        clearTimeout(vDebounce);
      });
    }

    function applyVideoFilters(replaceHistory) {
      var nextHash = buildHash("videos", {
        tab: tab,
        category: vScope ? vScope.value : category,
        q: sanitizeQueryParam(vSearch ? vSearch.value : q)
      });
      if (replaceHistory === true) {
        if (window.location.hash !== nextHash) {
          history.replaceState(null, "", nextHash);
        }
        stopAllVideos();
        renderVideosView(container, new URLSearchParams(nextHash.split("?")[1] || ""));
      } else {
        navigate(nextHash);
      }
    }

    function scheduleVideoSearch(delay) {
      clearTimeout(vDebounce);
      vDebounce = setTimeout(function () {
        if (vComposing) return;
        var pos = vSearch ? vSearch.selectionStart : 0;
        applyVideoFilters(true);
        var el = document.getElementById("videos-search");
        if (el) {
          el.focus();
          try { el.setSelectionRange(pos, pos); } catch (_e) {}
        }
      }, delay);
    }

    if (vSearch) {
      vSearch.addEventListener("compositionstart", function () {
        vComposing = true;
        clearTimeout(vDebounce);
      });
      vSearch.addEventListener("compositionend", function () {
        vComposing = false;
        scheduleVideoSearch(0);
      });
      vSearch.addEventListener("input", function (ev) {
        if (vComposing || ev.isComposing) return;
        scheduleVideoSearch(200);
      });
    }
    if (vScope) {
      vScope.addEventListener("change", function () { applyVideoFilters(false); });
    }
  }

  // 2. EXAMS VIEW
  function examMatchesQuery(exam, query) {
    if (!query) return true;
    var tokens = normalizeText(query).split(/\s+/).filter(Boolean);
    var hayNormal = normalizeText([exam.nameJa, exam.nameEn, exam.code, exam.aliases, exam.descJa, exam.descEn].join(" "));
    var hayLoose = normalizeLoose([exam.nameJa, exam.nameEn, exam.code, exam.aliases].join(" "));
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var tokLoose = normalizeLoose(tok);
      if (hayNormal.indexOf(tok) === -1 && (!tokLoose || hayLoose.indexOf(tokLoose) === -1)) {
        return false;
      }
    }
    return true;
  }

  function renderExamsView(container, params, options) {
    document.title = t("examsHeading") + t("appTitleSuffix");

    var q = sanitizeQueryParam(params.get("q"));
    var groupFilter = String(params.get("group") || "").trim();
    if (groupFilter && !examGroupMap[groupFilter]) groupFilter = "";
    examsPageState.q = q;
    examsPageState.group = groupFilter;

    var isFiltering = Boolean(q || groupFilter);
    var visibleGroupIds = examLayout.order.filter(function (gid) {
      return !examLayout.hidden.has(gid);
    });
    var hiddenGroupIds = examLayout.order.filter(function (gid) {
      return examLayout.hidden.has(gid);
    });

    // Build group dropdown options from non-hidden groups (+ current groupFilter if hidden)
    var selectOptions = ['<option value="">' + escapeHtml(t("examsGroupAll")) + "</option>"];
    for (var i = 0; i < examLayout.order.length; i++) {
      var gid = examLayout.order[i];
      if (examLayout.hidden.has(gid) && gid !== groupFilter) continue;
      var grp = examGroupMap[gid];
      selectOptions.push(
        '<option value="' + escapeHtml(gid) + '"' + (gid === groupFilter ? " selected" : "") + ">" +
          escapeHtml(getGroupTitle(grp)) +
        "</option>"
      );
    }

    var renderedGroups = [];
    for (var vi = 0; vi < visibleGroupIds.length; vi++) {
      var gId = visibleGroupIds[vi];
      if (groupFilter && gId !== groupFilter) continue;
      var group = examGroupMap[gId];
      var groupExams = examScopes.filter(function (ex) {
        return ex.group === gId && examMatchesQuery(ex, q);
      });
      if (!groupExams.length) continue;

      // During filtering, matched headings expand temporarily without altering saved collapsed state
      var isCollapsed = isFiltering ? false : examLayout.collapsed.has(gId);

      var cardsHtml = groupExams.map(function (ex) {
        var count = getVisibleTermsForExam(ex.code).length;
        var scCount = getScenariosForExam(ex.code).length;
        var catKey = "exam-" + ex.code;
        var actionsHtml = scCount > 0
          ? '<a class="btn btn-sm btn-primary" href="' + buildHash("study", { category: catKey, answer: "scenario", play: "1" }) + '">' +
              escapeHtml(t("examsScenarioAction")) +
            "</a>" +
            '<a class="btn btn-sm" href="' + buildHash("study", { category: catKey, play: "1" }) + '">' +
              escapeHtml(t("examsAllStudyAction")) +
            "</a>" +
            '<a class="btn btn-sm" href="' + buildHash("catalog", { category: catKey }) + '">' +
              escapeHtml(t("examsCatalogAction")) +
            "</a>"
          : '<a class="btn btn-sm btn-primary" href="' + buildHash("study", { category: catKey, play: "1" }) + '">' +
              escapeHtml(t("examsStudyAction")) +
            "</a>" +
            '<a class="btn btn-sm" href="' + buildHash("catalog", { category: catKey }) + '">' +
              escapeHtml(t("examsCatalogAction")) +
            "</a>";

        return (
          '<article class="exam-card">' +
            '<div class="exam-card-head">' +
              '<a class="exam-card-title-link" href="' + buildHash("catalog", { category: catKey }) + '">' +
                escapeHtml(getExamTitle(ex)) +
              "</a>" +
              '<div class="exam-card-badges">' +
                (scCount > 0
                  ? '<span class="count-badge is-accent">' + escapeHtml(t("scenarioCountUnit", { count: scCount })) + "</span>"
                  : "") +
                '<span class="count-badge">' + escapeHtml(t("termCountUnit", { count: count })) + "</span>" +
              "</div>" +
            "</div>" +
            '<p class="exam-card-desc">' + escapeHtml(getExamDesc(ex)) + "</p>" +
            '<div class="exam-card-actions">' +
              actionsHtml +
              '<a class="exam-official-link" href="' + escapeHtml(ex.officialUrl) + '" target="_blank" rel="noopener noreferrer">' +
                "<span>" + escapeHtml(t("examsOfficialLink")) + "</span>" +
                '<span class="ui-icon ui-icon-sm" data-icon="external" aria-hidden="true"></span>' +
              "</a>" +
            "</div>" +
          "</article>"
        );
      }).join("");

      var claudeBanner = group.claudeNotice
        ? '<div class="exam-group-notice">' +
            '<span class="ui-icon ui-icon-sm" data-icon="info" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(t("examsClaudeNotice")) + "</span>" +
          "</div>"
        : "";

      renderedGroups.push(
        '<section class="exam-group' + (isCollapsed ? " is-collapsed" : "") + '" data-group-id="' + escapeHtml(gId) + '">' +
          '<div class="exam-group-header">' +
            '<button type="button" class="drag-handle" data-drag-handle="' + escapeHtml(gId) + '" aria-label="' +
              escapeHtml(t("examsDragHandleLabel", { name: getGroupTitle(group) })) + '">' +
              '<span class="ui-icon" data-icon="drag" aria-hidden="true"></span>' +
            "</button>" +
            '<button type="button" class="exam-group-toggle" data-toggle-group="' + escapeHtml(gId) + '" aria-expanded="' +
              (isCollapsed ? "false" : "true") + '">' +
              '<span class="ui-icon exam-group-chevron" data-icon="chevron-down" aria-hidden="true"></span>' +
              '<span class="exam-group-title">' + escapeHtml(getGroupTitle(group)) + "</span>" +
              '<span class="count-badge">' + escapeHtml(t("examCountUnit", { count: groupExams.length })) + "</span>" +
            "</button>" +
            '<button type="button" class="icon-btn" data-hide-group="' + escapeHtml(gId) + '" aria-label="' +
              escapeHtml(t("examsHideGroup")) + '" title="' + escapeHtml(t("examsHideGroup")) + '">' +
              '<span class="ui-icon ui-icon-sm" data-icon="eye-off" aria-hidden="true"></span>' +
            "</button>" +
          "</div>" +
          '<div class="exam-group-body"' + (isCollapsed ? " hidden" : "") + ">" +
            claudeBanner +
            '<div class="exam-grid">' + cardsHtml + "</div>" +
          "</div>" +
        "</section>"
      );
    }

    var allHidden = visibleGroupIds.length === 0;
    var hiddenBoxHtml = "";
    if (hiddenGroupIds.length > 0) {
      hiddenBoxHtml =
        '<details class="hidden-groups-box"' + (allHidden ? " open" : "") + ">" +
          '<summary class="hidden-groups-summary">' +
            "<span>" + escapeHtml(t("examsHiddenSection", { count: hiddenGroupIds.length })) + "</span>" +
            '<span class="ui-icon ui-icon-sm" data-icon="chevron-down" aria-hidden="true"></span>' +
          "</summary>" +
          '<div class="hidden-groups-list">' +
            hiddenGroupIds.map(function (hgid) {
              var hg = examGroupMap[hgid];
              return (
                '<span class="hidden-group-chip">' +
                  "<span>" + escapeHtml(getGroupTitle(hg)) + "</span>" +
                  '<button type="button" class="btn btn-sm btn-soft" data-restore-group="' + escapeHtml(hgid) + '">' +
                    escapeHtml(t("examsRestoreGroup")) +
                  "</button>" +
                "</span>"
              );
            }).join("") +
            '<button type="button" class="btn btn-sm" data-restore-all-groups="true">' +
              escapeHtml(t("examsRestoreAll")) +
            "</button>" +
          "</div>" +
        "</details>";
    }

    container.innerHTML =
      '<div class="page-header page-header-compact">' +
        '<div class="page-header-text">' +
          '<h1 class="page-title">' + escapeHtml(t("examsHeading")) + "</h1>" +
          '<p class="page-subtitle">' + escapeHtml(t("examsOriginalNote")) + "</p>" +
        "</div>" +
      "</div>" +
      '<div class="toolbar">' +
        '<input type="search" id="exam-search-input" class="field-input toolbar-search" maxlength="120" enterkeyhint="search" autocorrect="off" autocapitalize="off" spellcheck="false" value="' +
          escapeHtml(q) + '" placeholder="' + escapeHtml(t("examsSearchPlaceholder")) + '" aria-label="' +
          escapeHtml(t("examsSearchPlaceholder")) + '">' +
        '<select id="exam-group-select" class="field-select toolbar-select" aria-label="' +
          escapeHtml(t("examsGroupAll")) + '">' + selectOptions.join("") + "</select>" +
        '<div class="exam-toolbar-actions">' +
          '<button type="button" class="btn btn-sm" id="exam-expand-all">' + escapeHtml(t("examsExpandAll")) + "</button>" +
          '<button type="button" class="btn btn-sm" id="exam-collapse-all">' + escapeHtml(t("examsCollapseAll")) + "</button>" +
          '<button type="button" class="btn btn-sm" id="exam-reset-order">' +
            '<span class="ui-icon ui-icon-sm" data-icon="reset" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(t("examsResetOrder")) + "</span>" +
          "</button>" +
        "</div>" +
      "</div>" +
      '<div class="exam-group-list" id="exam-group-list">' +
        (renderedGroups.length
          ? renderedGroups.join("")
          : (!allHidden
              ? '<div class="empty-state">' +
                  '<p class="empty-state-title">' + escapeHtml(t("examsNoMatch")) + "</p>" +
                  '<button type="button" class="btn btn-soft" id="exam-clear-filter">' + escapeHtml(t("examsClearFilter")) + "</button>" +
                "</div>"
              : "")) +
      "</div>" +
      hiddenBoxHtml;

    // Bind events
    var examSignal = resetViewAbort();
    var searchEl = document.getElementById("exam-search-input");
    var selectEl = document.getElementById("exam-group-select");
    var debounceTimer = null;
    var isComposing = false;

    if (examSignal) {
      examSignal.addEventListener("abort", function () {
        clearTimeout(debounceTimer);
      });
    }

    function pushExamFilters() {
      var nextHash = buildHash("exams", {
        q: sanitizeQueryParam(searchEl.value),
        group: selectEl.value
      });
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
      renderExamsView(container, new URLSearchParams(nextHash.split("?")[1] || ""));
    }

    function scheduleExamSearch(delay) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function () {
        if (isComposing) return;
        var cursorPos = searchEl.selectionStart;
        pushExamFilters();
        var newSearch = document.getElementById("exam-search-input");
        if (newSearch) {
          newSearch.focus();
          try { newSearch.setSelectionRange(cursorPos, cursorPos); } catch (_e) {}
        }
      }, delay);
    }

    searchEl.addEventListener("compositionstart", function () {
      isComposing = true;
      clearTimeout(debounceTimer);
    });
    searchEl.addEventListener("compositionend", function () {
      isComposing = false;
      scheduleExamSearch(0);
    });
    searchEl.addEventListener("input", function (ev) {
      if (isComposing || ev.isComposing) return;
      scheduleExamSearch(150);
    });

    selectEl.addEventListener("change", pushExamFilters);

    var clearBtn = document.getElementById("exam-clear-filter");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        navigate("#exams");
      });
    }

    document.getElementById("exam-expand-all").addEventListener("click", function () {
      if (isFiltering) {
        var bodies = container.querySelectorAll(".exam-group");
        for (var b = 0; b < bodies.length; b++) {
          bodies[b].classList.remove("is-collapsed");
          var bodyEl = bodies[b].querySelector(".exam-group-body");
          var tog = bodies[b].querySelector(".exam-group-toggle");
          if (bodyEl) bodyEl.hidden = false;
          if (tog) tog.setAttribute("aria-expanded", "true");
        }
        return;
      }
      examLayout.collapsed.clear();
      saveExamLayout();
      renderExamsView(container, params);
    });

    document.getElementById("exam-collapse-all").addEventListener("click", function () {
      if (isFiltering) {
        var bodies = container.querySelectorAll(".exam-group");
        for (var b = 0; b < bodies.length; b++) {
          bodies[b].classList.add("is-collapsed");
          var bodyEl = bodies[b].querySelector(".exam-group-body");
          var tog = bodies[b].querySelector(".exam-group-toggle");
          if (bodyEl) bodyEl.hidden = true;
          if (tog) tog.setAttribute("aria-expanded", "false");
        }
        return;
      }
      visibleGroupIds.forEach(function (id) { examLayout.collapsed.add(id); });
      saveExamLayout();
      renderExamsView(container, params);
    });

    document.getElementById("exam-reset-order").addEventListener("click", function () {
      // Independent from collapsed & hidden states
      examLayout.order = EXAM_GROUPS.map(function (g) { return g.id; });
      saveExamLayout();
      showToast(t("examsResetOrderAnnouncement"));
      renderExamsView(container, params);
    });

    container.addEventListener("click", function onExamsClick(ev) {
      var toggleBtn = ev.target.closest("[data-toggle-group]");
      if (toggleBtn) {
        var gid = toggleBtn.dataset.toggleGroup;
        var section = toggleBtn.closest(".exam-group");
        var body = section.querySelector(".exam-group-body");
        var nowCollapsed = !section.classList.contains("is-collapsed");
        section.classList.toggle("is-collapsed", nowCollapsed);
        body.hidden = nowCollapsed;
        toggleBtn.setAttribute("aria-expanded", nowCollapsed ? "false" : "true");
        // Do NOT persist collapse toggles while filtering!
        if (!isFiltering) {
          if (nowCollapsed) examLayout.collapsed.add(gid);
          else examLayout.collapsed.delete(gid);
          saveExamLayout();
        }
        return;
      }

      var hideBtn = ev.target.closest("[data-hide-group]");
      if (hideBtn) {
        var hgid = hideBtn.dataset.hideGroup;
        examLayout.hidden.add(hgid);
        saveExamLayout();
        showToast(t("examsHiddenAnnouncement", { name: getGroupTitle(examGroupMap[hgid]) }));
        renderExamsView(container, params);
        return;
      }

      var restoreBtn = ev.target.closest("[data-restore-group]");
      if (restoreBtn) {
        var rgid = restoreBtn.dataset.restoreGroup;
        examLayout.hidden.delete(rgid);
        saveExamLayout();
        showToast(t("examsRestoredAnnouncement", { name: getGroupTitle(examGroupMap[rgid]) }));
        renderExamsView(container, params);
        return;
      }

      var restoreAll = ev.target.closest("[data-restore-all-groups]");
      if (restoreAll) {
        examLayout.hidden.clear();
        saveExamLayout();
        renderExamsView(container, params);
      }
    }, examSignal ? { signal: examSignal } : false);

    // Attach drag-and-drop preserving hidden/filtered group slots
    var listContainer = document.getElementById("exam-group-list");
    if (window.ITExamGroupDrag && listContainer) {
      window.ITExamGroupDrag.attach(listContainer, {
        onReorder: function (sourceId, targetId, position, dragOpts) {
          // Find currently visible DOM group IDs in order
          var domIds = Array.prototype.slice.call(
            listContainer.querySelectorAll(".exam-group[data-group-id]")
          ).map(function (el) { return el.dataset.groupId; });

          var srcPos = domIds.indexOf(sourceId);
          var tgtPos = domIds.indexOf(targetId);
          if (srcPos === -1 || tgtPos === -1) return;

          var reorderedVisible = domIds.slice();
          reorderedVisible.splice(srcPos, 1);
          var newTgtPos = reorderedVisible.indexOf(targetId);
          var insertAt = position === "before" ? newTgtPos : newTgtPos + 1;
          reorderedVisible.splice(insertAt, 0, sourceId);

          // Map reorderedVisible back into the exact indices they occupied in examLayout.order
          var visSet = new Set(domIds);
          var cursor = 0;
          examLayout.order = examLayout.order.map(function (id) {
            if (visSet.has(id)) {
              return reorderedVisible[cursor++];
            }
            return id;
          });
          saveExamLayout();
          showToast(t("examsMovedAnnouncement", { name: getGroupTitle(examGroupMap[sourceId]) }));
          renderExamsView(container, params, dragOpts);
        }
      });
    }

    if (options && options.refocusHandleId) {
      var handleToFocus = container.querySelector('[data-drag-handle="' + options.refocusHandleId + '"]');
      if (handleToFocus) handleToFocus.focus();
    }
  }

  // 3. CATALOG / BOOKMARKS / LEARNED / HIDDEN LIST VIEWS
  function buildCategoryOptionsHtml(selectedCategory) {
    var html = '<option value="">' + escapeHtml(t("filterCategoryAll")) + "</option>";
    html += '<optgroup label="' + escapeHtml(t("filterGroupCategories")) + '">';
    for (var i = 0; i < CATEGORY_ORDER.length; i++) {
      var catId = CATEGORY_ORDER[i];
      var loc = window.ITLanguage.getCategoryLocale(catId);
      html += '<option value="' + catId + '"' + (selectedCategory === catId ? " selected" : "") + ">" +
        escapeHtml(loc.name) + "</option>";
    }
    html += "</optgroup>";

    html += '<optgroup label="' + escapeHtml(t("filterGroupExams")) + '">';
    var selectedExamIncluded = false;
    for (var gi = 0; gi < examLayout.order.length; gi++) {
      var gid = examLayout.order[gi];
      if (examLayout.hidden.has(gid)) continue;
      for (var ei = 0; ei < examScopes.length; ei++) {
        var ex = examScopes[ei];
        if (ex.group !== gid) continue;
        var val = "exam-" + ex.code;
        if (val === selectedCategory) selectedExamIncluded = true;
        html += '<option value="' + val + '"' + (selectedCategory === val ? " selected" : "") + ">" +
          escapeHtml(getExamTitle(ex)) + "</option>";
      }
    }
    // Direct URL to hidden exam: add only that currently specified exam
    if (selectedCategory && selectedCategory.indexOf("exam-") === 0 && !selectedExamIncluded) {
      var hiddenCode = selectedCategory.slice(5);
      var hiddenExam = examMap[hiddenCode];
      if (hiddenExam) {
        html += '<option value="' + escapeHtml(selectedCategory) + '" selected>' +
          escapeHtml(getExamTitle(hiddenExam)) + " (" + escapeHtml(t("studyHiddenScopeNote")) + ")</option>";
      }
    }
    html += "</optgroup>";
    return html;
  }

  function renderTermListView(container, mode, params) {
    // Clear temporary selection on navigation/page/filter render
    selectedIds.clear();

    var q = mode === "catalog" ? sanitizeQueryParam(params.get("q")) : "";
    var category = mode === "catalog" ? sanitizeCategoryParam(params.get("category")) : "";
    var level = mode === "catalog" ? sanitizeLevelParam(params.get("level")) : "";
    var diagramOnly = mode === "catalog" && params.get("diagram") === "1";
    var codeOnly = mode === "catalog" && params.get("code") === "1";
    var videoOnly = mode === "catalog" && params.get("video") === "1";

    var sourceTerms;
    var heading;
    var emptyText;
    var scopeInfo = category ? getScopeInfo(category) : null;

    if (mode === "bookmarks") {
      heading = t("bookmarksHeading");
      emptyText = t("bookmarksEmpty");
      sourceTerms = allTerms.filter(function (term) {
        return studyState.bookmarks.has(term.id) && !studyState.hidden.has(term.id);
      });
    } else if (mode === "learned") {
      heading = t("learnedHeading");
      emptyText = t("learnedEmpty");
      sourceTerms = allTerms.filter(function (term) {
        return isTermLearned(term.id) && !studyState.hidden.has(term.id);
      });
    } else if (mode === "hidden") {
      heading = t("hiddenHeading");
      emptyText = t("hiddenEmpty");
      sourceTerms = allTerms.filter(function (term) {
        return studyState.hidden.has(term.id);
      });
    } else {
      heading = scopeInfo ? scopeInfo.name : t("catalogHeading");
      emptyText = t("resultEmpty");
      sourceTerms = scopeInfo
        ? scopeInfo.terms.slice()
        : allTerms.filter(function (term) { return !studyState.hidden.has(term.id); });
    }

    if (mode === "catalog") {
      if (level) {
        sourceTerms = sourceTerms.filter(function (term) { return term.level === level; });
      }
      if (diagramOnly) {
        sourceTerms = sourceTerms.filter(function (term) { return hasDiagram(term.id); });
      }
      if (codeOnly) {
        sourceTerms = sourceTerms.filter(function (term) { return hasCodeExample(term.id); });
      }
      if (videoOnly) {
        sourceTerms = sourceTerms.filter(function (term) { return hasVideo(term); });
      }
      if (q) {
        sourceTerms = searchTerms(sourceTerms, q);
      }
    }

    var total = sourceTerms.length;
    var totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    var page = sanitizePageParam(params.get("page"), totalPages);
    var startIdx = (page - 1) * PAGE_SIZE;
    var pageItems = sourceTerms.slice(startIdx, startIdx + PAGE_SIZE);

    // Save context for Term Detail navigation
    lastTermContext = {
      from: mode,
      q: q,
      category: category,
      level: level,
      diagram: diagramOnly ? "1" : "",
      code: codeOnly ? "1" : "",
      video: videoOnly ? "1" : "",
      page: page,
      termIds: sourceTerms.map(function (item) { return item.id; })
    };

    document.title = heading + t("appTitleSuffix");

    var headerExtraHtml = "";
    if (mode === "catalog" && scopeInfo) {
      var studyFullLabel = t("studyCategoryBtn", { name: scopeInfo.name });
      var scopeScenarioCount = scopeInfo.type === "exam" ? getScenariosForExam(scopeInfo.examCode).length : 0;
      var scenarioCtaHtml = scopeScenarioCount > 0
        ? '<a class="btn btn-primary" href="' +
            buildHash("study", { category: category, answer: "scenario", play: "1" }) + '" aria-label="' +
            escapeHtml(t("examsScenarioAction")) + '" title="' + escapeHtml(t("examsScenarioAction")) + '">' +
            '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
            '<span class="label-full">' + escapeHtml(t("examsScenarioAction")) + " (" + scopeScenarioCount + ")</span>" +
            '<span class="label-short">' + escapeHtml(t("studyScenarioBtnShort")) + "</span>" +
          "</a>"
        : "";
      headerExtraHtml =
        '<div class="page-header-actions">' +
          scenarioCtaHtml +
          '<a class="btn ' + (scopeScenarioCount > 0 ? "" : "btn-primary") + '" href="' + buildHash("study", { category: category, play: "1" }) + '" aria-label="' +
            escapeHtml(studyFullLabel) + '" title="' + escapeHtml(studyFullLabel) + '">' +
            '<span class="ui-icon ui-icon-sm" data-icon="study" aria-hidden="true"></span>' +
            '<span class="label-full">' + escapeHtml(scopeScenarioCount > 0 ? t("examsAllStudyAction") : studyFullLabel) + "</span>" +
            '<span class="label-short">' + escapeHtml(t("studyCategoryBtnShort")) + "</span>" +
          "</a>" +
          (scopeInfo.type === "exam" && scopeInfo.exam.officialUrl
            ? '<a class="btn btn-icon-mobile" href="' + escapeHtml(scopeInfo.exam.officialUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
                escapeHtml(t("examsOfficialLink")) + '" title="' + escapeHtml(t("examsOfficialLink")) + '">' +
                '<span class="label-full">' + escapeHtml(t("examsOfficialLink")) + "</span>" +
                '<span class="ui-icon ui-icon-sm" data-icon="external" aria-hidden="true"></span>' +
              "</a>"
            : "") +
        "</div>";
    }

    var filterBarHtml = "";
    if (mode === "catalog") {
      var activeFilterCount = (level ? 1 : 0) + (diagramOnly ? 1 : 0) + (codeOnly ? 1 : 0) + (videoOnly ? 1 : 0);
      filterBarHtml =
        '<div class="toolbar catalog-toolbar' + (catalogFiltersOpen ? " is-expanded" : "") + '" id="cat-toolbar">' +
          '<div class="toolbar-main">' +
            '<input type="search" id="cat-search" class="field-input toolbar-search" maxlength="120" enterkeyhint="search" autocorrect="off" autocapitalize="off" spellcheck="false" value="' +
              escapeHtml(q) + '" placeholder="' + escapeHtml(t("filterKeywordPlaceholder")) + '" aria-label="' +
              escapeHtml(t("filterKeywordPlaceholder")) + '">' +
            '<button type="button" class="btn toolbar-filter-toggle" id="cat-filter-toggle" aria-controls="cat-filter-panel" aria-expanded="' +
              (catalogFiltersOpen ? "true" : "false") + '">' +
              '<span class="ui-icon ui-icon-sm" data-icon="filter" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(t("filterToggle")) + "</span>" +
              (activeFilterCount ? '<span class="toolbar-filter-count">' + activeFilterCount + "</span>" : "") +
            "</button>" +
          "</div>" +
          '<div class="toolbar-more" id="cat-filter-panel">' +
          '<select id="cat-scope" class="field-select toolbar-select" aria-label="' +
            escapeHtml(t("filterCategoryAll")) + '">' + buildCategoryOptionsHtml(category) + "</select>" +
          '<select id="cat-level" class="field-select" aria-label="' + escapeHtml(t("filterLevelAll")) + '">' +
            '<option value="">' + escapeHtml(t("filterLevelAll")) + "</option>" +
            '<option value="intermediate"' + (level === "intermediate" ? " selected" : "") + ">" + escapeHtml(t("levelIntermediate")) + "</option>" +
            '<option value="advanced"' + (level === "advanced" ? " selected" : "") + ">" + escapeHtml(t("levelAdvanced")) + "</option>" +
          "</select>" +
          '<label class="toolbar-check"><input type="checkbox" id="cat-video"' + (videoOnly ? " checked" : "") + "><span>" +
            escapeHtml(t("filterVideoOnly")) + "</span></label>" +
          '<label class="toolbar-check"><input type="checkbox" id="cat-diagram"' + (diagramOnly ? " checked" : "") + "><span>" +
            escapeHtml(t("filterDiagramOnly")) + "</span></label>" +
          '<label class="toolbar-check"><input type="checkbox" id="cat-code"' + (codeOnly ? " checked" : "") + "><span>" +
            escapeHtml(t("filterCodeOnly")) + "</span></label>" +
          (q || category || level || diagramOnly || codeOnly || videoOnly
            ? '<button type="button" class="btn btn-sm" id="cat-reset">' + escapeHtml(t("filterReset")) + "</button>"
            : "") +
          "</div>" +
        "</div>";
    }

    var termLinkBaseParams = {
      from: mode,
      q: q,
      category: category,
      level: level,
      diagram: diagramOnly ? "1" : "",
      code: codeOnly ? "1" : "",
      video: videoOnly ? "1" : "",
      page: page > 1 ? page : ""
    };

    var rowsHtml = pageItems.map(function (term) {
      var content = window.ITLanguage.getTermContent(term);
      var bookmarked = studyState.bookmarks.has(term.id);
      var learned = isTermLearned(term.id);
      var diag = hasDiagram(term.id);
      var code = hasCodeExample(term.id);
      var vid = hasVideo(term);
      var levelBadge = term.level === "advanced"
        ? '<span class="badge badge-advanced">' + escapeHtml(t("levelAdvanced")) + "</span>"
        : '<span class="badge badge-standard">' + escapeHtml(t("levelIntermediate")) + "</span>";

      var termParams = Object.assign({ id: term.id }, termLinkBaseParams);
      var indicators = [];
      if (vid) {
        var customVid = hasCustomVideo(term.id);
        indicators.push(
          '<span class="badge ' + (customVid ? "badge-video-custom" : "badge-video") + '"><span class="ui-icon ui-icon-sm" data-icon="video" aria-hidden="true"></span>' +
          escapeHtml(t("badgeVideo")) + "</span>"
        );
      }
      if (diag) {
        indicators.push(
          '<span class="badge badge-neutral"><span class="ui-icon ui-icon-sm" data-icon="diagram" aria-hidden="true"></span>' +
          escapeHtml(t("badgeDiagram")) + "</span>"
        );
      }
      if (code) {
        indicators.push(
          '<span class="badge badge-neutral"><span class="ui-icon ui-icon-sm" data-icon="code" aria-hidden="true"></span>' +
          escapeHtml(t("badgeCode")) + "</span>"
        );
      }
      if (learned) {
        indicators.push(
          '<span class="badge badge-success"><span class="ui-icon ui-icon-sm" data-icon="check" aria-hidden="true"></span>' +
          escapeHtml(t("badgeLearned")) + "</span>"
        );
      }

      return (
        '<div class="term-row" data-term-id="' + escapeHtml(term.id) + '">' +
          '<input type="checkbox" class="term-row-check" data-select-term="' + escapeHtml(term.id) + '" aria-label="' +
            escapeHtml(content.name) + '">' +
          '<span class="term-row-icon" aria-hidden="true"><span class="ui-icon" data-icon="' + term.category + '"></span></span>' +
          '<div class="term-row-main">' +
            '<div class="term-row-title-line">' +
              '<a class="term-row-link" href="' + buildHash("term", termParams) + '">' + escapeHtml(content.name) + "</a>" +
              (content.alternate ? '<span class="term-row-alt">' + escapeHtml(content.alternate) + "</span>" : "") +
            "</div>" +
            '<p class="term-row-def">' + escapeHtml(content.definition) + "</p>" +
            (indicators.length ? '<div class="term-row-indicators">' + indicators.join("") + "</div>" : "") +
          "</div>" +
          '<div class="term-row-actions">' +
            levelBadge +
            (mode === "hidden"
              ? '<button type="button" class="btn btn-sm btn-soft" data-unhide-single="' + escapeHtml(term.id) + '">' +
                  escapeHtml(t("termUnhideBtn")) + "</button>"
              : '<button type="button" class="bookmark-btn" data-toggle-bookmark="' + escapeHtml(term.id) + '" aria-pressed="' +
                  (bookmarked ? "true" : "false") + '" aria-label="' +
                  escapeHtml(bookmarked ? t("bookmarkRemove") : t("bookmarkAdd")) + '">' +
                  '<span class="ui-icon ui-icon-sm" data-icon="' + (bookmarked ? "bookmark-filled" : "bookmark") + '" aria-hidden="true"></span>' +
                "</button>") +
          "</div>" +
        "</div>"
      );
    }).join("");

    var bulkBarHtml =
      '<div class="bulk-bar" id="bulk-bar" hidden>' +
        '<span class="bulk-bar-count" id="bulk-count"></span>' +
        (mode === "hidden"
          ? '<button type="button" class="btn btn-sm btn-primary" data-bulk-action="unhide">' + escapeHtml(t("bulkUnhide")) + "</button>"
          : '<button type="button" class="btn btn-sm btn-primary" data-bulk-action="learned">' + escapeHtml(t("bulkMarkLearned")) + "</button>" +
            '<button type="button" class="btn btn-sm" data-bulk-action="bookmark">' + escapeHtml(t("bulkBookmark")) + "</button>" +
            '<button type="button" class="btn btn-sm btn-danger-soft" data-bulk-action="hide">' + escapeHtml(t("bulkHide")) + "</button>") +
        '<button type="button" class="btn btn-sm" data-bulk-action="clear">' + escapeHtml(t("bulkClear")) + "</button>" +
      "</div>";

    var paginationHtml = "";
    if (total > PAGE_SIZE) {
      var prevHash = buildHash(mode, Object.assign({}, termLinkBaseParams, { from: undefined, page: page > 1 ? page - 1 : 1 }));
      var nextHash = buildHash(mode, Object.assign({}, termLinkBaseParams, { from: undefined, page: page < totalPages ? page + 1 : totalPages }));
      paginationHtml =
        '<nav class="pagination" aria-label="Pagination">' +
          '<a class="btn btn-sm' + (page <= 1 ? " is-disabled" : "") + '"' +
            (page <= 1 ? ' aria-disabled="true" tabindex="-1"' : ' href="' + prevHash + '"') + ">" +
            '<span class="ui-icon ui-icon-sm" data-icon="arrow-left" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(t("pagePrev")) + "</span>" +
          "</a>" +
          '<span class="pagination-info">' + escapeHtml(t("pageIndicator", { page: page, totalPages: totalPages })) + "</span>" +
          '<a class="btn btn-sm' + (page >= totalPages ? " is-disabled" : "") + '"' +
            (page >= totalPages ? ' aria-disabled="true" tabindex="-1"' : ' href="' + nextHash + '"') + ">" +
            "<span>" + escapeHtml(t("pageNext")) + "</span>" +
            '<span class="ui-icon ui-icon-sm" data-icon="arrow-right" aria-hidden="true"></span>' +
          "</a>" +
        "</nav>";
    }

    container.innerHTML =
      '<div class="page-header page-header-compact">' +
        '<div class="page-header-text">' +
          '<h1 class="page-title">' + escapeHtml(heading) + "</h1>" +
          (scopeInfo && scopeInfo.description ? '<p class="page-subtitle">' + escapeHtml(scopeInfo.description) + "</p>" : "") +
        "</div>" +
        headerExtraHtml +
      "</div>" +
      filterBarHtml +
      (total > 0
        ? '<div class="list-meta-bar">' +
            '<label class="list-select-all">' +
              '<input type="checkbox" class="term-row-check" id="select-all-page">' +
              "<span>" + escapeHtml(t("selectAllPage")) + "</span>" +
            "</label>" +
            "<span>" + escapeHtml(t("resultSummary", { total: total, start: startIdx + 1, end: Math.min(startIdx + PAGE_SIZE, total) })) + "</span>" +
          "</div>" +
          bulkBarHtml +
          '<div class="term-list">' + rowsHtml + "</div>" +
          paginationHtml
        : '<div class="empty-state">' +
            '<p class="empty-state-title">' + escapeHtml(emptyText) + "</p>" +
            (mode === "catalog" && (q || category || level || diagramOnly || codeOnly || videoOnly)
              ? '<button type="button" class="btn btn-soft" id="empty-reset-btn">' + escapeHtml(t("filterReset")) + "</button>"
              : '<a class="btn btn-soft" href="#catalog">' + escapeHtml(t("goCatalog")) + "</a>") +
          "</div>");

    var listSignal = resetViewAbort();

    // Bind catalog filter controls
    if (mode === "catalog") {
      var catSearch = document.getElementById("cat-search");
      var catScope = document.getElementById("cat-scope");
      var catLevel = document.getElementById("cat-level");
      var catVideo = document.getElementById("cat-video");
      var catDiagram = document.getElementById("cat-diagram");
      var catCode = document.getElementById("cat-code");
      var catReset = document.getElementById("cat-reset");
      var emptyReset = document.getElementById("empty-reset-btn");
      var searchDebounce = null;
      var isComposing = false;

      if (listSignal) {
        listSignal.addEventListener("abort", function () {
          clearTimeout(searchDebounce);
        });
      }

      function applyCatalogFilters(replaceHistory) {
        var nextHash = buildHash("catalog", {
          q: sanitizeQueryParam(catSearch.value),
          category: catScope.value,
          level: catLevel.value,
          video: catVideo && catVideo.checked ? "1" : "",
          diagram: catDiagram.checked ? "1" : "",
          code: catCode.checked ? "1" : ""
        });
        if (replaceHistory === true) {
          if (window.location.hash !== nextHash) {
            history.replaceState(null, "", nextHash);
          }
          renderTermListView(container, mode, new URLSearchParams(nextHash.split("?")[1] || ""));
        } else {
          navigate(nextHash);
        }
      }

      function scheduleCatalogSearch(delay) {
        clearTimeout(searchDebounce);
        searchDebounce = setTimeout(function () {
          if (isComposing) return;
          var pos = catSearch.selectionStart;
          applyCatalogFilters(true);
          var el = document.getElementById("cat-search");
          if (el) {
            el.focus();
            try { el.setSelectionRange(pos, pos); } catch (_e) {}
          }
        }, delay);
      }

      catSearch.addEventListener("compositionstart", function () {
        isComposing = true;
        clearTimeout(searchDebounce);
      });
      catSearch.addEventListener("compositionend", function () {
        isComposing = false;
        scheduleCatalogSearch(0);
      });
      catSearch.addEventListener("input", function (ev) {
        if (isComposing || ev.isComposing) return;
        scheduleCatalogSearch(200);
      });
      catScope.addEventListener("change", function () { applyCatalogFilters(false); });
      catLevel.addEventListener("change", function () { applyCatalogFilters(false); });
      if (catVideo) catVideo.addEventListener("change", function () { applyCatalogFilters(false); });
      catDiagram.addEventListener("change", function () { applyCatalogFilters(false); });
      catCode.addEventListener("change", function () { applyCatalogFilters(false); });
      var filterToggle = document.getElementById("cat-filter-toggle");
      if (filterToggle) {
        filterToggle.addEventListener("click", function () {
          catalogFiltersOpen = !catalogFiltersOpen;
          var toolbarEl = document.getElementById("cat-toolbar");
          if (toolbarEl) toolbarEl.classList.toggle("is-expanded", catalogFiltersOpen);
          filterToggle.setAttribute("aria-expanded", catalogFiltersOpen ? "true" : "false");
        });
      }
      if (catReset) catReset.addEventListener("click", function () { navigate("#catalog"); });
      if (emptyReset) emptyReset.addEventListener("click", function () { navigate("#catalog"); });
    }

    // Bind selection & bulk actions
    var bulkBar = document.getElementById("bulk-bar");
    var bulkCount = document.getElementById("bulk-count");
    var selectAllBox = document.getElementById("select-all-page");

    function syncBulkUi() {
      if (!bulkBar) return;
      var count = selectedIds.size;
      bulkBar.hidden = count === 0;
      if (bulkCount) bulkCount.textContent = t("selectedCount", { count: count });
      if (selectAllBox) {
        var pageChecks = container.querySelectorAll("[data-select-term]");
        selectAllBox.checked = pageChecks.length > 0 && count === pageChecks.length;
      }
    }

    if (selectAllBox) {
      selectAllBox.addEventListener("change", function () {
        var boxes = container.querySelectorAll("[data-select-term]");
        for (var i = 0; i < boxes.length; i++) {
          boxes[i].checked = selectAllBox.checked;
          if (selectAllBox.checked) selectedIds.add(boxes[i].dataset.selectTerm);
          else selectedIds.delete(boxes[i].dataset.selectTerm);
        }
        syncBulkUi();
      });
    }

    container.addEventListener("change", function (ev) {
      var box = ev.target.closest("[data-select-term]");
      if (!box) return;
      if (box.checked) selectedIds.add(box.dataset.selectTerm);
      else selectedIds.delete(box.dataset.selectTerm);
      syncBulkUi();
    }, listSignal ? { signal: listSignal } : false);

    container.addEventListener("click", function (ev) {
      var bmBtn = ev.target.closest("[data-toggle-bookmark]");
      if (bmBtn) {
        var tid = bmBtn.dataset.toggleBookmark;
        var added = !studyState.bookmarks.has(tid);
        if (added) studyState.bookmarks.add(tid);
        else studyState.bookmarks.delete(tid);
        saveStudyState();
        showToast(added ? t("toastBookmarkAdded") : t("toastBookmarkRemoved"));
        if (mode === "bookmarks") {
          renderTermListView(container, mode, params);
        } else {
          bmBtn.setAttribute("aria-pressed", added ? "true" : "false");
          bmBtn.setAttribute("aria-label", added ? t("bookmarkRemove") : t("bookmarkAdd"));
          var ic = bmBtn.querySelector(".ui-icon");
          if (ic) ic.setAttribute("data-icon", added ? "bookmark-filled" : "bookmark");
        }
        return;
      }

      var unhideBtn = ev.target.closest("[data-unhide-single]");
      if (unhideBtn) {
        studyState.hidden.delete(unhideBtn.dataset.unhideSingle);
        saveStudyState();
        showToast(t("toastUnhiddenSingle"));
        renderTermListView(container, mode, params);
        return;
      }

      var bulkBtn = ev.target.closest("[data-bulk-action]");
      if (bulkBtn) {
        var action = bulkBtn.dataset.bulkAction;
        var ids = Array.from(selectedIds);
        if (action === "clear") {
          selectedIds.clear();
          var boxes = container.querySelectorAll("[data-select-term]");
          for (var i = 0; i < boxes.length; i++) boxes[i].checked = false;
          syncBulkUi();
          return;
        }
        if (!ids.length) return;
        if (action === "learned") {
          ids.forEach(function (id) {
            studyState.learned.add(id);
            studyState.review.delete(id);
          });
          saveStudyState();
          showToast(t("toastBulkLearned", { count: ids.length }));
        } else if (action === "hide") {
          ids.forEach(function (id) { studyState.hidden.add(id); });
          saveStudyState();
          showToast(t("toastBulkHidden", { count: ids.length }));
        } else if (action === "bookmark") {
          ids.forEach(function (id) { studyState.bookmarks.add(id); });
          saveStudyState();
          showToast(t("toastBulkBookmarked", { count: ids.length }));
        } else if (action === "unhide") {
          ids.forEach(function (id) { studyState.hidden.delete(id); });
          saveStudyState();
          showToast(t("toastBulkUnhidden", { count: ids.length }));
        }
        renderTermListView(container, mode, params);
      }
    }, listSignal ? { signal: listSignal } : false);
  }

  // 4. TERM DETAIL VIEW (and reusable inner renderer for Study expanded detail)
  function renderCodeExampleHtml(termId) {
    if (!hasCodeExample(termId)) return "";
    var ex = window.IT_CODE_EXAMPLES[termId];
    var kind = String(ex[0] || "code");
    var source = String(ex[1] || "");
    var note = lang() !== "ja" && ex[3] ? String(ex[3]) : String(ex[2] || "");

    return (
      '<section class="term-section">' +
        '<h2 class="term-section-title"><span class="ui-icon ui-icon-sm" data-icon="code" aria-hidden="true"></span>' +
          escapeHtml(t("sectionCodeExample")) + "</h2>" +
        '<div class="code-example-box" data-no-swipe="true">' +
          '<div class="code-example-header">' +
            '<span class="code-lang-label">' + escapeHtml(kind) + "</span>" +
            '<button type="button" class="btn btn-sm" data-copy-target="code">' +
              '<span class="ui-icon ui-icon-sm" data-icon="copy" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(t("copyCode")) + "</span>" +
            "</button>" +
          "</div>" +
          '<pre class="code-example-pre"><code>' + escapeHtml(source) + "</code></pre>" +
          (note ? '<p class="code-example-note">' + escapeHtml(note) + "</p>" : "") +
        "</div>" +
      "</section>"
    );
  }

  function renderTermBodySectionsHtml(term) {
    var content = window.ITLanguage.getTermContent(term);
    var diagram = window.ITLanguage.getDiagramContent(term.id);
    var codeExample = hasCodeExample(term.id) ? window.IT_CODE_EXAMPLES[term.id] : null;
    var refs = (window.IT_TECH_REFERENCES && window.IT_TECH_REFERENCES[term.id]) || [];

    var translateHtml = "";
    if (lang() !== "ja" && (content.isUntranslated || content.hasCachedTranslation)) {
      var hasApi = window.ITLanguage.hasBrowserTranslator();
      var bannerText = content.source === "browser-translated"
        ? t("translateDone")
        : (content.source === "bundled-en" ? t("translateBannerEnglish") : t("translateBannerUntranslated"));
      translateHtml =
        '<div class="notice-banner is-info">' +
          "<span>" + escapeHtml(bannerText) + "</span>" +
          (content.hasCachedTranslation
            ? '<button type="button" class="btn btn-sm btn-soft" data-toggle-translation="' + escapeHtml(term.id) + '">' +
                escapeHtml(content.source === "browser-translated" ? t("translateShowOriginal") : t("translateShowTranslated")) +
              "</button>"
            : (hasApi
                ? '<button type="button" class="btn btn-sm btn-primary" data-run-translation="' + escapeHtml(term.id) + '">' +
                    '<span class="ui-icon ui-icon-sm" data-icon="translate" aria-hidden="true"></span>' +
                    "<span>" + escapeHtml(t("translateButton")) + "</span>" +
                  "</button>"
                : "")) +
        "</div>";
    }

    var videoHtml = (window.ITVideos && hasVideo(term))
      ? window.ITVideos.renderVideoSectionHtml(term, content, diagram, codeExample, lang(), t)
      : "";

    var diagramHtml = diagram
      ? '<section class="term-section">' +
          '<h2 class="term-section-title"><span class="ui-icon ui-icon-sm" data-icon="diagram" aria-hidden="true"></span>' +
            escapeHtml(t("sectionDiagram")) + "</h2>" +
          window.ITDiagrams.renderDiagramHtml(diagram, t) +
        "</section>"
      : "";

    var refsHtml = Array.isArray(refs) && refs.length
      ? '<section class="term-section">' +
          '<h2 class="term-section-title">' + escapeHtml(t("sectionReferences")) + "</h2>" +
          '<ul class="ref-list">' +
            refs.map(function (ref) {
              if (!Array.isArray(ref) || ref.length < 2) return "";
              return (
                '<li><a class="ref-link" href="' + escapeHtml(ref[1]) + '" target="_blank" rel="noopener noreferrer">' +
                  "<span>" + escapeHtml(ref[0]) + "</span>" +
                  '<span class="ui-icon ui-icon-sm" data-icon="external" aria-hidden="true"></span>' +
                "</a></li>"
              );
            }).join("") +
          "</ul>" +
        "</section>"
      : "";

    return (
      translateHtml +
      '<section class="term-section">' +
        '<h2 class="term-section-title">' + escapeHtml(t("sectionMeaning")) + "</h2>" +
        '<p class="term-body-text">' + escapeHtml(content.definition) + "</p>" +
      "</section>" +
      videoHtml +
      diagramHtml +
      '<section class="term-section">' +
        '<h2 class="term-section-title">' + escapeHtml(t("sectionMechanism")) + "</h2>" +
        '<p class="term-body-text">' + escapeHtml(content.mechanism) + "</p>" +
      "</section>" +
      '<section class="term-section">' +
        '<h2 class="term-section-title">' + escapeHtml(t("sectionExample")) + "</h2>" +
        '<p class="term-body-text">' + escapeHtml(content.example) + "</p>" +
      "</section>" +
      renderCodeExampleHtml(term.id) +
      refsHtml
    );
  }

  function resolveTermNavigationContext(term, params) {
    var from = String(params.get("from") || "").trim().toLowerCase();
    var q = sanitizeQueryParam(params.get("q"));
    var category = sanitizeCategoryParam(params.get("category"));
    var level = sanitizeLevelParam(params.get("level"));
    var diagramOnly = params.get("diagram") === "1";
    var codeOnly = params.get("code") === "1";
    var videoOnly = params.get("video") === "1";
    var studyMode = String(params.get("mode") || "").trim();
    var studyAnswer = String(params.get("answer") || "").trim();
    var page = params.get("page") || "";

    var listTerms = [];
    var backHref = "#catalog";
    var backLabel = t("navCatalog");

    if (from === "hidden" || (!from && studyState.hidden.has(term.id))) {
      from = "hidden";
      backHref = buildHash("hidden", { page: page });
      backLabel = t("hiddenHeading");
      listTerms = allTerms.filter(function (x) { return studyState.hidden.has(x.id); });
    } else if (from === "bookmarks") {
      backHref = buildHash("bookmarks", { page: page });
      backLabel = t("bookmarksHeading");
      listTerms = allTerms.filter(function (x) { return studyState.bookmarks.has(x.id) && !studyState.hidden.has(x.id); });
    } else if (from === "learned") {
      backHref = buildHash("learned", { page: page });
      backLabel = t("learnedHeading");
      listTerms = allTerms.filter(function (x) { return isTermLearned(x.id) && !studyState.hidden.has(x.id); });
    } else if (from === "study") {
      backHref = buildHash("study", { category: category, mode: studyMode || "learned", answer: studyAnswer, page: page });
      backLabel = t("studyHeading");
      var sScope = category ? getScopeInfo(category) : null;
      var pool = sScope ? sScope.terms : allTerms.filter(function (x) { return !studyState.hidden.has(x.id); });
      var useAny = studyAnswer === "choice" || studyAnswer === "written";
      listTerms = pool.filter(function (x) { return useAny ? isTermAnyPassed(x.id) : isTermLearned(x.id); });
    } else if (from === "videos") {
      backHref = buildHash("videos", { id: term.id });
      backLabel = t("videosHeading");
      listTerms = allTerms.filter(function (x) { return hasVideo(x) && !studyState.hidden.has(x.id); });
    } else if (from === "catalog") {
      var scope = category ? getScopeInfo(category) : null;
      backHref = buildHash("catalog", { q: q, category: category, level: level, video: videoOnly ? "1" : "", diagram: diagramOnly ? "1" : "", code: codeOnly ? "1" : "", page: page });
      backLabel = scope ? scope.name : t("catalogHeading");
      listTerms = scope ? scope.terms.slice() : allTerms.filter(function (x) { return !studyState.hidden.has(x.id); });
      if (level) listTerms = listTerms.filter(function (x) { return x.level === level; });
      if (videoOnly) listTerms = listTerms.filter(function (x) { return hasVideo(x); });
      if (diagramOnly) listTerms = listTerms.filter(function (x) { return hasDiagram(x.id); });
      if (codeOnly) listTerms = listTerms.filter(function (x) { return hasCodeExample(x.id); });
      if (q) listTerms = searchTerms(listTerms, q);
    } else {
      // Direct URL: use the term's own category
      var catLoc = window.ITLanguage.getCategoryLocale(term.category);
      backHref = buildHash("catalog", { category: term.category });
      backLabel = catLoc.name;
      listTerms = getVisibleTermsForCategory(term.category);
    }

    var idx = -1;
    for (var i = 0; i < listTerms.length; i++) {
      if (listTerms[i].id === term.id) {
        idx = i;
        break;
      }
    }

    var carryParams = {
      from: from || undefined,
      q: q || undefined,
      category: category || undefined,
      level: level || undefined,
      video: videoOnly ? "1" : undefined,
      diagram: diagramOnly ? "1" : undefined,
      code: codeOnly ? "1" : undefined,
      mode: studyMode || undefined,
      answer: studyAnswer || undefined,
      page: page || undefined
    };

    return {
      backHref: backHref,
      backLabel: backLabel,
      listTerms: listTerms,
      index: idx,
      prevTerm: idx > 0 ? listTerms[idx - 1] : null,
      nextTerm: idx >= 0 && idx < listTerms.length - 1 ? listTerms[idx + 1] : null,
      carryParams: carryParams
    };
  }

  function getRelatedTerms(term) {
    var peers = getVisibleTermsForCategory(term.category).filter(function (x) { return x.id !== term.id; });
    if (!peers.length) return [];
    // Pick up to 3 nearby terms in catalog order
    var pos = 0;
    for (var i = 0; i < peers.length; i++) {
      if (peers[i].catalogIndex > term.catalogIndex) {
        pos = i;
        break;
      }
    }
    var picked = [];
    var offsets = [0, -1, 1, -2, 2];
    for (var o = 0; o < offsets.length && picked.length < 3; o++) {
      var idx = pos + offsets[o];
      if (idx >= 0 && idx < peers.length && picked.indexOf(peers[idx]) === -1) {
        picked.push(peers[idx]);
      }
    }
    return picked;
  }

  function renderTermDetailView(container, params) {
    var id = String(params.get("id") || "").trim();
    var term = termsById[id];
    if (!term) {
      renderNotFoundView(container, true);
      return;
    }

    var content = window.ITLanguage.getTermContent(term);
    var catLoc = window.ITLanguage.getCategoryLocale(term.category);
    var ctx = resolveTermNavigationContext(term, params);
    var bookmarked = studyState.bookmarks.has(term.id);
    var learned = isTermLearned(term.id);
    var isHidden = studyState.hidden.has(term.id);
    var related = getRelatedTerms(term);

    document.title = content.name + t("appTitleSuffix");

    var prevHref = ctx.prevTerm ? buildHash("term", Object.assign({ id: ctx.prevTerm.id }, ctx.carryParams)) : "";
    var nextHref = ctx.nextTerm ? buildHash("term", Object.assign({ id: ctx.nextTerm.id }, ctx.carryParams)) : "";
    var slideClass = lastTermSlideDir === "next" ? " slide-next" : (lastTermSlideDir === "prev" ? " slide-prev" : "");
    lastTermSlideDir = "";

    var levelBadge = term.level === "advanced"
      ? '<span class="badge badge-advanced">' + escapeHtml(t("levelAdvanced")) + "</span>"
      : '<span class="badge badge-standard">' + escapeHtml(t("levelIntermediate")) + "</span>";

    var studyTargetCategory = ctx.carryParams.category || term.category;
    var studyTargetInfo = getScopeInfo(studyTargetCategory);
    var studyTargetName = studyTargetInfo ? studyTargetInfo.name : catLoc.name;

    var relatedHtml = related.length
      ? '<section class="term-section">' +
          '<h2 class="term-section-title">' + escapeHtml(t("sectionRelated")) + "</h2>" +
          '<div class="related-grid">' +
            related.map(function (rel) {
              var rc = window.ITLanguage.getTermContent(rel);
              return (
                '<a class="related-card" href="' + buildHash("term", { id: rel.id }) + '">' +
                  '<span class="related-card-name">' + escapeHtml(rc.name) + "</span>" +
                  '<span class="related-card-def">' + escapeHtml(rc.definition) + "</span>" +
                "</a>"
              );
            }).join("") +
          "</div>" +
        "</section>"
      : "";

    container.innerHTML =
      '<div class="term-detail-wrap" id="term-detail-wrap">' +
        '<div class="term-nav-bar">' +
          '<nav class="breadcrumbs" aria-label="Breadcrumb">' +
            '<a href="#home">' + escapeHtml(t("navHome")) + "</a>" +
            '<span aria-hidden="true">/</span>' +
            '<a href="' + escapeHtml(ctx.backHref) + '">' + escapeHtml(ctx.backLabel) + "</a>" +
            '<span aria-hidden="true">/</span>' +
            '<span aria-current="page">' + escapeHtml(content.name) + "</span>" +
          "</nav>" +
          '<div class="term-pager">' +
            (ctx.index >= 0
              ? '<span class="pagination-info">' + escapeHtml(t("positionLabel", { current: ctx.index + 1, total: ctx.listTerms.length })) + "</span>"
              : "") +
            '<button type="button" class="btn btn-sm" id="term-prev-btn"' + (!prevHref ? " disabled" : "") + ">" +
              '<span class="ui-icon ui-icon-sm" data-icon="arrow-left" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(t("prevTerm")) + "</span>" +
            "</button>" +
            '<button type="button" class="btn btn-sm" id="term-next-btn"' + (!nextHref ? " disabled" : "") + ">" +
              "<span>" + escapeHtml(t("nextTerm")) + "</span>" +
              '<span class="ui-icon ui-icon-sm" data-icon="arrow-right" aria-hidden="true"></span>' +
            "</button>" +
          "</div>" +
        "</div>" +
        (isHidden
          ? '<div class="notice-banner is-warning" style="margin-bottom:14px">' +
              "<span>" + escapeHtml(t("termHiddenBanner")) + "</span>" +
              '<button type="button" class="btn btn-sm btn-soft" id="term-unhide-btn">' + escapeHtml(t("termUnhideBtn")) + "</button>" +
            "</div>"
          : "") +
        '<article class="term-card' + slideClass + '" id="term-card">' +
          '<header class="term-header">' +
            "<div>" +
              '<div class="term-meta-badges">' +
                '<a class="badge badge-neutral" href="' + buildHash("catalog", { category: term.category }) + '">' +
                  '<span class="ui-icon ui-icon-sm" data-icon="' + term.category + '" aria-hidden="true"></span>' +
                  "<span>" + escapeHtml(catLoc.name) + "</span>" +
                "</a>" +
                levelBadge +
              "</div>" +
              '<h1 class="term-title">' + escapeHtml(content.name) + "</h1>" +
              (content.alternate ? '<p class="term-alternate">' + escapeHtml(content.alternate) + "</p>" : "") +
            "</div>" +
            '<div class="term-header-actions">' +
              '<button type="button" class="btn btn-sm' + (bookmarked ? " btn-soft" : "") + '" id="detail-bookmark-btn" aria-pressed="' +
                (bookmarked ? "true" : "false") + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="' + (bookmarked ? "bookmark-filled" : "bookmark") + '" aria-hidden="true"></span>' +
                "<span>" + escapeHtml(bookmarked ? t("bookmarkRemove") : t("bookmarkAdd")) + "</span>" +
              "</button>" +
              '<button type="button" class="btn btn-sm' + (learned ? " btn-success-soft" : "") + '" id="detail-learned-btn" aria-pressed="' +
                (learned ? "true" : "false") + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="check-circle" aria-hidden="true"></span>' +
                "<span>" + escapeHtml(learned ? t("badgeLearned") : t("learnedMark")) + "</span>" +
              "</button>" +
            "</div>" +
          "</header>" +
          renderTermBodySectionsHtml(term) +
          relatedHtml +
          '<div class="term-footer-cta">' +
            '<a class="btn btn-primary" href="' + buildHash("study", { category: studyTargetCategory, play: "1" }) + '">' +
              '<span class="ui-icon" data-icon="study" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(t("studyCategoryBtn", { name: studyTargetName })) + "</span>" +
            "</a>" +
            (!isHidden
              ? '<button type="button" class="btn btn-sm" id="term-hide-btn">' +
                  '<span class="ui-icon ui-icon-sm" data-icon="eye-off" aria-hidden="true"></span>' +
                  "<span>" + escapeHtml(t("termHideBtn")) + "</span>" +
                "</button>"
              : "") +
          "</div>" +
        "</article>" +
      "</div>";

    function goPrev() {
      if (!prevHref) return;
      lastTermSlideDir = "prev";
      navigate(prevHref);
    }

    function goNext() {
      if (!nextHref) return;
      lastTermSlideDir = "next";
      navigate(nextHref);
    }

    document.getElementById("term-prev-btn").addEventListener("click", goPrev);
    document.getElementById("term-next-btn").addEventListener("click", goNext);

    document.getElementById("detail-bookmark-btn").addEventListener("click", function () {
      var added = !studyState.bookmarks.has(term.id);
      if (added) studyState.bookmarks.add(term.id);
      else studyState.bookmarks.delete(term.id);
      saveStudyState();
      showToast(added ? t("toastBookmarkAdded") : t("toastBookmarkRemoved"));
      renderTermDetailView(container, params);
    });

    document.getElementById("detail-learned-btn").addEventListener("click", function () {
      var added = !studyState.learned.has(term.id);
      if (added) {
        studyState.learned.add(term.id);
        studyState.review.delete(term.id);
      } else {
        studyState.learned.delete(term.id);
      }
      saveStudyState();
      showToast(added ? t("toastLearnedAdded") : t("toastLearnedRemoved"));
      renderTermDetailView(container, params);
    });

    var hideBtn = document.getElementById("term-hide-btn");
    if (hideBtn) {
      hideBtn.addEventListener("click", function () {
        studyState.hidden.add(term.id);
        saveStudyState();
        showToast(t("toastHiddenSingle"));
        renderTermDetailView(container, params);
      });
    }

    var unhideBtn = document.getElementById("term-unhide-btn");
    if (unhideBtn) {
      unhideBtn.addEventListener("click", function () {
        studyState.hidden.delete(term.id);
        saveStudyState();
        showToast(t("toastUnhiddenSingle"));
        renderTermDetailView(container, params);
      });
    }

    bindTermUtilityButtons(container, term, function () {
      renderTermDetailView(container, params);
    });

    // Swipe navigation on Term Card (ignoring scrollable code/diagram & inputs)
    var cardEl = document.getElementById("term-card");
    var touchStart = null;
    cardEl.addEventListener("touchstart", function (ev) {
      if (ev.touches.length !== 1) return;
      if (ev.target.closest("[data-no-swipe], pre, code, input, select, textarea, button, a")) return;
      touchStart = { x: ev.touches[0].clientX, y: ev.touches[0].clientY };
    }, { passive: true });

    cardEl.addEventListener("touchend", function (ev) {
      if (!touchStart || !ev.changedTouches.length) return;
      var dx = ev.changedTouches[0].clientX - touchStart.x;
      var dy = ev.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }, { passive: true });

    // Store handlers for global arrow key listener
    activeTermKeyNav = { goPrev: goPrev, goNext: goNext };
  }

  function bindTermUtilityButtons(rootEl, term, onReRender) {
    var sig = rootEl.id === "main-content" ? resetViewAbort() : undefined;
    if (window.ITVideos && hasVideo(term)) {
      var content = window.ITLanguage.getTermContent(term);
      var diagram = window.ITLanguage.getDiagramContent(term.id);
      var codeExample = hasCodeExample(term.id) ? window.IT_CODE_EXAMPLES[term.id] : null;
      window.ITVideos.mountIn(rootEl, {
        term: term,
        content: content,
        diagram: diagram,
        codeExample: codeExample,
        lang: lang(),
        t: t
      });
    }
    rootEl.addEventListener("click", function (ev) {
      var copyBtn = ev.target.closest("[data-copy-target]");
      if (copyBtn) {
        var box = copyBtn.closest(".code-example-box, .diagram-mermaid-body");
        var pre = box ? box.querySelector("pre") : null;
        if (pre) {
          copyTextWithFallback(pre.textContent || "", pre);
        }
        return;
      }

      var runTransBtn = ev.target.closest("[data-run-translation]");
      if (runTransBtn) {
        runTransBtn.disabled = true;
        runTransBtn.textContent = t("translateLoading");
        window.ITLanguage.translateTerm(term).then(function () {
          showToast(t("translateDone"));
          stopAllVideos();
          onReRender();
        }).catch(function () {
          showToast(t("translateError"));
          stopAllVideos();
          onReRender();
        });
        return;
      }

      var togTransBtn = ev.target.closest("[data-toggle-translation]");
      if (togTransBtn) {
        window.ITLanguage.toggleCachedTranslation(term.id);
        stopAllVideos();
        onReRender();
      }
    }, sig ? { signal: sig } : false);
  }

  var activeTermKeyNav = null;
  var activeStudyKeyNav = null;

  // 5. STUDY VIEW
  function getScenariosForScope(categoryParam) {
    var scope = categoryParam ? getScopeInfo(categoryParam) : null;
    return scenariosAll.filter(function (sc) {
      // Exclude if referenced term is hidden
      if (studyState.hidden.has(sc.termId)) return false;
      if (!scope) return true;
      if (scope.type === "exam") {
        return sc.examCodes.indexOf(scope.examCode) !== -1;
      }
      var refTerm = termsById[sc.termId];
      return Boolean(refTerm && refTerm.category === scope.id);
    });
  }

  function buildStudyDeck(categoryParam, answerType) {
    var scope = categoryParam ? getScopeInfo(categoryParam) : null;
    var scopeTerms = scope
      ? scope.terms.slice()
      : allTerms.filter(function (term) { return !studyState.hidden.has(term.id); });
    var scopeScenarios = getScenariosForScope(categoryParam);

    var termQuestions = [];
    if (answerType !== "scenario") {
      var n = scopeTerms.length;
      var offset = Math.floor(n / 2);
      for (var i = 0; i < n; i++) {
        termQuestions.push({ kind: "meaning", id: scopeTerms[i].id, term: scopeTerms[i] });
        var idTerm = scopeTerms[(i + offset) % n];
        termQuestions.push({ kind: "identification", id: idTerm.id, term: idTerm });
      }
    }

    var scenarioQuestions = answerType === "choice"
      ? []
      : scopeScenarios.map(function (sc) {
          return { kind: "scenario", id: sc.id, scenario: sc, term: termsById[sc.termId] };
        });

    if (answerType === "scenario") return { questions: scenarioQuestions, scopeTerms: scopeTerms, scopeScenarios: scopeScenarios };
    if (answerType === "choice" || !scenarioQuestions.length) return { questions: termQuestions, scopeTerms: scopeTerms, scopeScenarios: scopeScenarios };
    if (!termQuestions.length) return { questions: scenarioQuestions, scopeTerms: scopeTerms, scopeScenarios: scopeScenarios };

    // Evenly interleave scenarios across term questions
    var combined = [];
    var step = termQuestions.length / scenarioQuestions.length;
    var nextScIdx = 0;
    for (var ti = 0; ti < termQuestions.length; ti++) {
      combined.push(termQuestions[ti]);
      while (nextScIdx < scenarioQuestions.length && ti + 1 >= Math.round((nextScIdx + 1) * step)) {
        combined.push(scenarioQuestions[nextScIdx++]);
      }
    }
    while (nextScIdx < scenarioQuestions.length) {
      combined.push(scenarioQuestions[nextScIdx++]);
    }
    return { questions: combined, scopeTerms: scopeTerms, scopeScenarios: scopeScenarios };
  }

  function getQuestionStatus(q) {
    if (q.kind === "meaning") {
      if (studyState.learned.has(q.id)) return "passed";
      if (studyState.review.has(q.id)) return "review";
      return "unanswered";
    }
    if (q.kind === "identification") {
      if (studyState.identificationPassed.has(q.id)) return "passed";
      if (studyState.identificationReview.has(q.id)) return "review";
      return "unanswered";
    }
    if (studyState.scenarioPassed.has(q.id)) return "passed";
    if (studyState.scenarioReview.has(q.id)) return "review";
    return "unanswered";
  }

  function shuffleArray(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function resolveTermContentLang(content) {
    if (!content) return "ja";
    if (content.source === "bundled-en") return "en";
    if (content.source === "browser-translated") return lang();
    return "ja";
  }

  function buildTermQuestionChoices(question, scope) {
    var target = question.term;
    var isMeaning = question.kind === "meaning";
    var getDisplayInfo = function (tm) {
      var c = window.ITLanguage.getTermContent(tm);
      return {
        text: isMeaning ? c.definition : c.name,
        source: c.source,
        lang: resolveTermContentLang(c)
      };
    };

    var targetInfo = getDisplayInfo(target);
    var usedTexts = Object.create(null);
    usedTexts[targetInfo.text] = true;
    var chosen = [{ text: targetInfo.text, lang: targetInfo.lang, isCorrect: true, origIndex: 0 }];

    // Priority pools per Section 5
    var pools = [];
    if (scope && scope.type === "exam") {
      pools.push(scope.terms.filter(function (x) { return x.category === target.category; }));
      pools.push(scope.terms);
    }
    pools.push(getVisibleTermsForCategory(target.category));
    pools.push(allTerms.filter(function (x) { return !studyState.hidden.has(x.id); }));

    // In non-Japanese UIs only some terms have bundled translations. Prefer distractors shown in the
    // same source language as the correct answer so the answer does not stand out by its language.
    var targetSource = lang() === "ja" ? "" : targetInfo.source;
    var passes = targetSource ? [true, false] : [false];

    for (var pass = 0; pass < passes.length && chosen.length < 4; pass++) {
      var sameSourceOnly = passes[pass];
      for (var p = 0; p < pools.length && chosen.length < 4; p++) {
        var candidates = shuffleArray(pools[p]);
        for (var c = 0; c < candidates.length && chosen.length < 4; c++) {
          var cand = candidates[c];
          if (cand.id === target.id || studyState.hidden.has(cand.id)) continue;
          var info = getDisplayInfo(cand);
          if (sameSourceOnly && info.source !== targetSource) continue;
          if (!info.text || usedTexts[info.text]) continue;
          usedTexts[info.text] = true;
          chosen.push({ text: info.text, lang: info.lang, isCorrect: false, origIndex: chosen.length });
        }
      }
    }

    return shuffleArray(chosen);
  }

  function buildScenarioQuestionChoices(scenario) {
    var indexed = scenario.choices.map(function (text, idx) {
      return {
        text: text,
        lang: "ja",
        origIndex: idx,
        isCorrect: idx === scenario.correct
      };
    });
    return shuffleArray(indexed);
  }

  // Study Speech (Text-to-Speech) Helpers
  function getSpeechApi() {
    return window.ITSpeech || null;
  }

  function stopStudySpeech() {
    var api = getSpeechApi();
    if (api) api.stop();
  }

  function getStudyContentLang(card) {
    if (!card || !card.question) return lang();
    if (card.question.kind === "scenario") return "ja";
    var content = card.question.term ? window.ITLanguage.getTermContent(card.question.term) : null;
    return resolveTermContentLang(content);
  }

  function buildQuestionSpeechSegments(card) {
    var api = getSpeechApi();
    if (!api || !card || !card.question) return [];
    var prefs = api.getPrefs();
    var q = card.question;
    var isScenario = q.kind === "scenario";
    var uiLang = lang();
    var contentLang = getStudyContentLang(card);
    var termContent = q.term ? window.ITLanguage.getTermContent(q.term) : null;
    var segments = [];

    if (q.kind === "meaning") {
      segments.push({ text: t("studyTypeMeaning"), lang: uiLang, target: "question" });
      if (termContent && termContent.name) {
        segments.push({ text: termContent.name, lang: contentLang, target: "question" });
      }
    } else if (q.kind === "identification") {
      segments.push({ text: t("studyTypeIdentification"), lang: uiLang, target: "question" });
      if (termContent && termContent.definition) {
        segments.push({ text: termContent.definition, lang: contentLang, target: "question" });
      }
    } else if (isScenario && q.scenario && q.scenario.prompt) {
      segments.push({ text: q.scenario.prompt, lang: "ja", target: "question" });
    }

    if (prefs.readChoices && Array.isArray(card.choices)) {
      for (var i = 0; i < card.choices.length; i++) {
        var ch = card.choices[i];
        var chLang = isScenario ? "ja" : (ch.lang || contentLang);
        var prefix = api.getChoicePrefix(chLang, i + 1);
        segments.push({
          text: prefix + ch.text,
          lang: chLang,
          target: "choice-" + i
        });
      }
    }
    return segments;
  }

  function buildFeedbackSpeechSegments(card) {
    if (!card || !card.answered || !card.question) return [];
    var q = card.question;
    var isScenario = q.kind === "scenario";
    var uiLang = lang();
    var contentLang = getStudyContentLang(card);
    var termContent = q.term ? window.ITLanguage.getTermContent(q.term) : null;
    var segments = [];

    var fbTitle = card.wasCorrect
      ? t("studyCorrect")
      : (card.skipped ? t("studySkipped") : t("studyIncorrect"));
    segments.push({ text: fbTitle, lang: uiLang, target: "feedback" });

    if (!card.wasCorrect) {
      var correctChoice = card.choices.find(function (c) { return c.isCorrect; });
      if (correctChoice) {
        var ansLang = isScenario ? "ja" : (correctChoice.lang || contentLang);
        if (uiLang === ansLang) {
          segments.push({
            text: t("studyCorrectAnswerLabel") + correctChoice.text,
            lang: ansLang,
            target: "feedback"
          });
        } else {
          segments.push({ text: t("studyCorrectAnswerLabel"), lang: uiLang, target: "feedback" });
          segments.push({ text: correctChoice.text, lang: ansLang, target: "feedback" });
        }
      }
    }

    var explanationText = isScenario
      ? (q.scenario ? q.scenario.explanation : "")
      : (termContent ? termContent.mechanism : "");
    if (explanationText) {
      segments.push({ text: explanationText, lang: contentLang, target: "feedback" });
    }
    return segments;
  }

  function speakStudyQuestion(card, opts) {
    var api = getSpeechApi();
    opts = opts || {};
    if (!api || !api.isSupported()) {
      if (!opts.isAuto) showToast(t("studyTtsUnsupported"));
      return false;
    }
    if (!card) return false;
    var segments = buildQuestionSpeechSegments(card);
    if (!segments.length) return false;
    return api.speakSegments(segments, {
      kind: "question",
      cardKey: card.key,
      silentError: Boolean(opts.isAuto),
      onError: function () { showToast(t("studyTtsError")); }
    });
  }

  function speakStudyFeedback(card, opts) {
    var api = getSpeechApi();
    opts = opts || {};
    if (!api || !api.isSupported()) {
      if (!opts.isAuto) showToast(t("studyTtsUnsupported"));
      return false;
    }
    if (!card || !card.answered) return false;
    var segments = buildFeedbackSpeechSegments(card);
    if (!segments.length) return false;
    return api.speakSegments(segments, {
      kind: "feedback",
      cardKey: card.key,
      silentError: Boolean(opts.isAuto),
      onError: function () { showToast(t("studyTtsError")); }
    });
  }

  function formatSpeechRate(rate) {
    var num = Number(rate);
    if (!isFinite(num)) return "1x";
    return (Math.round(num * 100) / 100) + "x";
  }

  function buildVoiceOptionsHtml(voiceLang) {
    var api = getSpeechApi();
    if (!api || !api.isSupported()) return { html: "", count: 0 };
    var list = api.getVoicesForLang(voiceLang);
    var prefs = api.getPrefs();
    var selectedUri = prefs.voices[api.normalizeLangKey(voiceLang)] || "";
    var html = '<option value="">' + escapeHtml(t("studyTtsVoiceAuto")) + "</option>";
    for (var i = 0; i < list.length; i++) {
      var v = list[i];
      var label = v.name + (v.lang ? " (" + v.lang + ")" : "");
      html += '<option value="' + escapeHtml(v.voiceURI) + '"' +
        (v.voiceURI === selectedUri ? " selected" : "") + ">" +
        escapeHtml(label) + "</option>";
    }
    return { html: html, count: list.length };
  }

  function syncStudyTtsVoiceSelect() {
    var api = getSpeechApi();
    var row = document.getElementById("study-tts-voice-row");
    var select = document.getElementById("study-tts-voice");
    if (!api || !row || !select) return;
    var voiceLang = select.dataset.voiceLang || getStudyContentLang(activeStudyCard);
    var opts = buildVoiceOptionsHtml(voiceLang);
    select.innerHTML = opts.html;
    row.hidden = opts.count === 0;
  }

  function syncStudyTtsPrefsUi() {
    var api = getSpeechApi();
    if (!api || !api.isSupported()) return;
    var prefs = api.getPrefs();

    var chips = document.querySelectorAll("[data-tts-toggle]");
    for (var i = 0; i < chips.length; i++) {
      var key = chips[i].dataset.ttsToggle;
      var on = Boolean(prefs[key]);
      chips[i].classList.toggle("is-active", on);
      chips[i].setAttribute("aria-pressed", on ? "true" : "false");
    }

    var rateBtns = document.querySelectorAll("[data-tts-rate]");
    for (var r = 0; r < rateBtns.length; r++) {
      var rv = Number(rateBtns[r].dataset.ttsRate);
      var active = Math.abs(rv - prefs.rate) < 0.01;
      rateBtns[r].classList.toggle("is-active", active);
      rateBtns[r].setAttribute("aria-pressed", active ? "true" : "false");
    }

    var rateSelect = document.getElementById("study-tts-setup-rate");
    if (rateSelect) {
      rateSelect.value = String(prefs.rate);
    }

    var settingsBtn = document.getElementById("study-tts-settings-btn");
    if (settingsBtn) {
      settingsBtn.classList.toggle("has-auto", Boolean(prefs.autoRead));
    }

    syncStudyTtsVoiceSelect();
  }

  function syncStudyTtsUi() {
    var api = getSpeechApi();
    if (!api || !api.isSupported()) return;
    var st = api.getState();
    var cardKey = activeStudyCard ? activeStudyCard.key : "";
    var isCurrentCard = Boolean(st.speaking && cardKey && st.cardKey === cardKey);
    var isReadingQuestion = isCurrentCard && st.kind === "question";
    var isReadingFeedback = isCurrentCard && st.kind === "feedback";

    var qBtn = document.getElementById("study-tts-btn");
    if (qBtn) {
      qBtn.classList.toggle("is-speaking", isReadingQuestion);
      qBtn.setAttribute("aria-pressed", isReadingQuestion ? "true" : "false");
      var qAria = isReadingQuestion ? t("studyTtsStopAria") : t("studyTtsReadQuestionAria");
      qBtn.setAttribute("aria-label", qAria);
      qBtn.setAttribute("title", qAria + " (R)");
      var qIcon = qBtn.querySelector(".ui-icon");
      if (qIcon) qIcon.setAttribute("data-icon", isReadingQuestion ? "stop" : "volume");
      var qLabel = qBtn.querySelector(".study-tts-btn-label");
      if (qLabel) qLabel.textContent = isReadingQuestion ? t("studyTtsStop") : t("studyTtsRead");
    }

    var fbBtn = document.getElementById("study-tts-feedback-btn");
    if (fbBtn) {
      fbBtn.classList.toggle("is-speaking", isReadingFeedback);
      fbBtn.setAttribute("aria-pressed", isReadingFeedback ? "true" : "false");
      var fbAria = isReadingFeedback ? t("studyTtsStopAria") : t("studyTtsReadFeedbackAria");
      fbBtn.setAttribute("aria-label", fbAria);
      fbBtn.setAttribute("title", fbAria + " (R)");
      var fbIcon = fbBtn.querySelector(".ui-icon");
      if (fbIcon) fbIcon.setAttribute("data-icon", isReadingFeedback ? "stop" : "volume");
      var fbLabel = fbBtn.querySelector(".study-tts-btn-label");
      if (fbLabel) fbLabel.textContent = isReadingFeedback ? t("studyTtsStop") : t("studyTtsReadFeedback");
    }

    var targets = document.querySelectorAll("[data-tts-target]");
    for (var i = 0; i < targets.length; i++) {
      var active = Boolean(isCurrentCard && st.activeTarget && targets[i].dataset.ttsTarget === st.activeTarget);
      targets[i].classList.toggle("is-tts-active", active);
    }
  }

  function renderStudyTtsPanelHtml(voiceLang, isOpen) {
    var api = getSpeechApi();
    if (!api || !api.isSupported()) return "";
    var prefs = api.getPrefs();
    var toggles = [
      { key: "autoRead", label: t("studyTtsAutoRead") },
      { key: "readChoices", label: t("studyTtsReadChoices") },
      { key: "readFeedback", label: t("studyTtsReadFeedbackAuto") }
    ];
    var togglesHtml = toggles.map(function (item) {
      var on = Boolean(prefs[item.key]);
      return (
        '<button type="button" class="study-tts-chip' + (on ? " is-active" : "") +
          '" data-tts-toggle="' + item.key + '" aria-pressed="' + (on ? "true" : "false") + '">' +
          escapeHtml(item.label) +
        "</button>"
      );
    }).join("");

    var ratesHtml = api.RATES.map(function (rateVal) {
      var active = Math.abs(rateVal - prefs.rate) < 0.01;
      return (
        '<button type="button" class="study-tts-rate-btn' + (active ? " is-active" : "") +
          '" data-tts-rate="' + rateVal + '" aria-pressed="' + (active ? "true" : "false") + '">' +
          escapeHtml(formatSpeechRate(rateVal)) +
        "</button>"
      );
    }).join("");

    var voiceOpts = buildVoiceOptionsHtml(voiceLang);
    return (
      '<div class="study-tts-panel" id="study-tts-panel"' + (isOpen ? "" : " hidden") + ">" +
        '<div class="study-tts-panel-row study-tts-toggle-row">' + togglesHtml + "</div>" +
        '<div class="study-tts-panel-row study-tts-rate-row">' +
          '<span class="study-tts-panel-label">' + escapeHtml(t("studyTtsRateLabel")) + "</span>" +
          '<div class="study-tts-rate-group" role="group" aria-label="' + escapeHtml(t("studyTtsRateLabel")) + '">' +
            ratesHtml +
          "</div>" +
        "</div>" +
        '<div class="study-tts-panel-row study-tts-voice-row" id="study-tts-voice-row"' + (voiceOpts.count === 0 ? " hidden" : "") + ">" +
          '<label class="study-tts-panel-label" for="study-tts-voice">' + escapeHtml(t("studyTtsVoiceLabel")) + "</label>" +
          '<select class="field-select study-tts-voice-select" id="study-tts-voice" data-voice-lang="' + escapeHtml(voiceLang) + '">' +
            voiceOpts.html +
          "</select>" +
        "</div>" +
      "</div>"
    );
  }

  function bindStudyTtsControlEvents(rootEl) {
    var api = getSpeechApi();
    if (!api || !api.isSupported() || !rootEl) return;

    var toggleBtns = rootEl.querySelectorAll("[data-tts-toggle]");
    for (var i = 0; i < toggleBtns.length; i++) {
      toggleBtns[i].addEventListener("click", function () {
        var key = this.dataset.ttsToggle;
        if (!key) return;
        var current = api.getPrefs();
        var patch = {};
        patch[key] = !current[key];
        api.updatePrefs(patch);
      });
    }

    var rateBtns = rootEl.querySelectorAll("[data-tts-rate]");
    for (var r = 0; r < rateBtns.length; r++) {
      rateBtns[r].addEventListener("click", function () {
        api.updatePrefs({ rate: Number(this.dataset.ttsRate) });
      });
    }

    var rateSelect = rootEl.querySelector("#study-tts-setup-rate");
    if (rateSelect) {
      rateSelect.addEventListener("change", function () {
        api.updatePrefs({ rate: Number(this.value) });
      });
    }

    var voiceSelect = rootEl.querySelector("#study-tts-voice");
    if (voiceSelect) {
      voiceSelect.addEventListener("change", function () {
        api.updatePrefs({
          voiceLang: this.dataset.voiceLang || getStudyContentLang(activeStudyCard),
          voiceURI: this.value
        });
      });
    }
  }

  function prepareActiveCard(question, scope) {
    if (!question) return null;
    if (question.kind === "scenario") {
      return {
        key: question.kind + ":" + question.id,
        question: question,
        choices: buildScenarioQuestionChoices(question.scenario),
        answered: false,
        skipped: false,
        selectedOrigIndex: -1,
        wasCorrect: false
      };
    }
    return {
      key: question.kind + ":" + question.id,
      question: question,
      choices: buildTermQuestionChoices(question, scope),
      answered: false,
      skipped: false,
      selectedOrigIndex: -1,
      wasCorrect: false
    };
  }

  function recordAnswer(question, isCorrect) {
    if (question.kind === "meaning") {
      if (isCorrect) {
        studyState.learned.add(question.id);
        studyState.review.delete(question.id);
      } else {
        studyState.review.add(question.id);
      }
    } else if (question.kind === "identification") {
      if (isCorrect) {
        studyState.identificationPassed.add(question.id);
        studyState.identificationReview.delete(question.id);
      } else {
        studyState.identificationReview.add(question.id);
      }
    } else {
      if (isCorrect) {
        studyState.scenarioPassed.add(question.id);
        studyState.scenarioReview.delete(question.id);
      } else {
        studyState.scenarioReview.add(question.id);
      }
    }
    saveStudyState();
  }

  function resetDeckProgress(deck) {
    if (!deck || !Array.isArray(deck.questions)) return;
    for (var i = 0; i < deck.questions.length; i++) {
      var q = deck.questions[i];
      if (q.kind === "meaning") {
        studyState.learned.delete(q.id);
        studyState.review.delete(q.id);
      } else if (q.kind === "identification") {
        studyState.identificationPassed.delete(q.id);
        studyState.identificationReview.delete(q.id);
      } else {
        studyState.scenarioPassed.delete(q.id);
        studyState.scenarioReview.delete(q.id);
      }
    }
    saveStudyState();
    showToast(t("studyResetDone"));
  }

  function renderStudyCompletedView(deck, category, answerType, pageParam) {
    var html = "";
    var showTerms = answerType !== "scenario";
    var showScenarios = answerType !== "choice";

    if (showTerms) {
      var passedTerms = deck.scopeTerms.filter(function (term) {
        return answerType === "choice" ? isTermAnyPassed(term.id) : isTermLearned(term.id);
      });
      var totalPages = Math.max(1, Math.ceil(passedTerms.length / PAGE_SIZE));
      var page = sanitizePageParam(pageParam, totalPages);
      var slice = passedTerms.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

      html += '<section style="margin-bottom:20px">';
      html += '<h2 class="section-title" style="margin-bottom:10px">' +
        escapeHtml(t("studyCompletedTermsHeading", { count: passedTerms.length })) + "</h2>";

      if (!passedTerms.length) {
        html += '<div class="empty-state"><p class="empty-state-desc" style="margin:0">' +
          escapeHtml(t("studyCompletedEmpty")) + "</p></div>";
      } else {
        html += '<div class="term-list">' + slice.map(function (term) {
          var content = window.ITLanguage.getTermContent(term);
          var termHref = buildHash("term", {
            id: term.id,
            from: "study",
            category: category,
            mode: "learned",
            answer: answerType,
            page: page > 1 ? page : ""
          });
          return (
            '<div class="term-row" style="grid-template-columns:auto minmax(0,1fr) auto">' +
              '<span class="term-row-icon" aria-hidden="true"><span class="ui-icon" data-icon="' + term.category + '"></span></span>' +
              '<div class="term-row-main">' +
                '<a class="term-row-link" href="' + termHref + '">' + escapeHtml(content.name) + "</a>" +
                '<p class="term-row-def">' + escapeHtml(content.definition) + "</p>" +
              "</div>" +
              '<span class="badge badge-success">' + escapeHtml(t("badgeLearned")) + "</span>" +
            "</div>"
          );
        }).join("") + "</div>";

        if (passedTerms.length > PAGE_SIZE) {
          var prevH = buildHash("study", { category: category, mode: "learned", answer: answerType, page: page > 1 ? page - 1 : 1 });
          var nextH = buildHash("study", { category: category, mode: "learned", answer: answerType, page: page < totalPages ? page + 1 : totalPages });
          html +=
            '<nav class="pagination">' +
              '<a class="btn btn-sm"' + (page <= 1 ? ' aria-disabled="true" tabindex="-1"' : ' href="' + prevH + '"') + ">" + escapeHtml(t("pagePrev")) + "</a>" +
              '<span class="pagination-info">' + escapeHtml(t("pageIndicator", { page: page, totalPages: totalPages })) + "</span>" +
              '<a class="btn btn-sm"' + (page >= totalPages ? ' aria-disabled="true" tabindex="-1"' : ' href="' + nextH + '"') + ">" + escapeHtml(t("pageNext")) + "</a>" +
            "</nav>";
        }
      }
      html += "</section>";
    }

    if (showScenarios) {
      var passedScenarios = deck.scopeScenarios.filter(function (sc) {
        return studyState.scenarioPassed.has(sc.id);
      });
      html += '<section>';
      html += '<div class="section-header" style="margin-top:0">' +
        '<h2 class="section-title">' + escapeHtml(t("studyCompletedScenariosHeading", { count: passedScenarios.length })) + "</h2>" +
        (answerType === "" && passedScenarios.length > 0
          ? '<a class="section-link" href="' + buildHash("study", { category: category, mode: "learned", answer: "scenario" }) + '">' +
              escapeHtml(t("studyAnswerScenario")) + "</a>"
          : "") +
      "</div>";

      if (!passedScenarios.length) {
        html += '<div class="empty-state"><p class="empty-state-desc" style="margin:0">' +
          escapeHtml(t("studyCompletedEmpty")) + "</p></div>";
      } else {
        html += '<div class="scenario-completed-list">' + passedScenarios.map(function (sc) {
          var formulaCls = sc.choiceStyle === "formula" ? " study-formula" : "";
          var refTerm = termsById[sc.termId];
          var refContent = refTerm ? window.ITLanguage.getTermContent(refTerm) : null;
          return (
            '<details class="scenario-item">' +
              '<summary class="scenario-item-summary">' +
                "<span>" + formatInlineCode(sc.prompt) + "</span>" +
                '<span class="badge badge-success">' + escapeHtml(t("studyModePassed")) + "</span>" +
              "</summary>" +
              '<div class="scenario-item-body">' +
                '<p style="margin:0 0 8px"><strong>' + escapeHtml(t("studyCorrectAnswerLabel")) + '</strong><span class="' +
                  formulaCls + '">' + (sc.choiceStyle === "formula" ? escapeHtml(sc.choices[sc.correct]) : formatInlineCode(sc.choices[sc.correct])) + "</span></p>" +
                '<p style="margin:0 0 10px">' + formatInlineCode(sc.explanation) + "</p>" +
                (refContent
                  ? '<a class="btn btn-sm btn-soft" href="' + buildHash("term", { id: sc.termId }) + '">' +
                      escapeHtml(t("studyOpenTermPage")) + "（" + escapeHtml(refContent.name) + "）</a>"
                  : "") +
              "</div>" +
            "</details>"
          );
        }).join("") + "</div>";
      }
      html += "</section>";
    }

    return html;
  }

  function readStudyParams(params) {
    var rawMode = String(params.get("mode") || "").trim().toLowerCase();
    var mode = rawMode === "review" || rawMode === "learned" ? rawMode : "";
    var rawAnswer = String(params.get("answer") || "").trim().toLowerCase();
    var answerType = rawAnswer === "choice" || rawAnswer === "written"
      ? "choice"
      : (rawAnswer === "scenario" ? "scenario" : "");
    return {
      category: sanitizeCategoryParam(params.get("category")),
      mode: mode,
      answerType: answerType,
      wasLegacyWritten: rawAnswer === "written",
      pageParam: params.get("page") || "",
      playing: params.get("play") === "1" && mode !== "learned"
    };
  }

  function isStudyFocusRoute(parsed) {
    return parsed.route === "study" && readStudyParams(parsed.params).playing;
  }

  function splitStudyDeck(deck) {
    var unansweredList = [];
    var reviewList = [];
    var passedCount = 0;
    for (var i = 0; i < deck.questions.length; i++) {
      var st = getQuestionStatus(deck.questions[i]);
      if (st === "passed") passedCount++;
      else if (st === "review") reviewList.push(deck.questions[i]);
      else unansweredList.push(deck.questions[i]);
    }
    return { unansweredList: unansweredList, reviewList: reviewList, passedCount: passedCount };
  }

  function getAnswerTypeLabel(answerType) {
    if (answerType === "choice") return t("studyAnswerChoice");
    if (answerType === "scenario") return t("studyAnswerScenario");
    return t("studyAnswerAll");
  }

  function renderStudyView(container, params, keepCard) {
    document.title = t("studyHeading") + t("appTitleSuffix");
    var sp = readStudyParams(params);
    var isBareStudy = !params.has("category") && !params.has("answer") && !params.has("mode") && !params.has("play");
    if (isBareStudy && lastStudyPrefs) {
      sp.category = sanitizeCategoryParam(lastStudyPrefs.category);
      sp.answerType = lastStudyPrefs.answerType === "choice" || lastStudyPrefs.answerType === "scenario"
        ? lastStudyPrefs.answerType
        : "";
    }
    if (sp.playing) {
      saveLastStudy(sp.category, sp.answerType);
      renderStudySession(container, params, sp, keepCard);
    } else {
      activeStudyCard = null;
      studyExpandedDetail = false;
      studyTtsSettingsOpen = false;
      lastAutoReadCardKey = "";
      stopStudySpeech();
      renderStudySetup(container, sp);
    }
  }

  // 5a. Study setup: choose scope & question type, then enter the question-only study mode
  function renderStudySetup(container, sp) {
    var category = sp.category;
    var answerType = sp.answerType;
    var deck = buildStudyDeck(category, answerType);
    var split = splitStudyDeck(deck);
    var totalQuestions = deck.questions.length;
    var pct = totalQuestions ? Math.round((split.passedCount / totalQuestions) * 100) : 0;
    var learnedLabel = answerType === "" ? t("studyModeLearned") : t("studyModePassed");
    var showLearned = sp.mode === "learned";

    var choiceCount = deck.scopeTerms.length * 2;
    var scenarioCount = deck.scopeScenarios.length;
    var allCount = choiceCount + scenarioCount;

    var startHref = buildHash("study", { category: category, answer: answerType, play: "1" });
    var reviewHref = buildHash("study", { category: category, answer: answerType, mode: "review", play: "1" });
    var learnedHref = buildHash("study", { category: category, answer: answerType, mode: showLearned ? "" : "learned" });

    var unansweredCount = split.unansweredList.length;
    var reviewCount = split.reviewList.length;
    var hasProgress = split.passedCount > 0 || reviewCount > 0;
    if (!hasProgress) studyResetConfirmOpen = false;

    var startBtnHtml = unansweredCount > 0
      ? '<a class="btn btn-primary btn-lg study-start-btn" href="' + startHref + '">' +
          '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(t("studyStartUnanswered")) + "</span>" +
          '<span class="btn-count">' + unansweredCount.toLocaleString() + "</span>" +
        "</a>"
      : '<span class="btn btn-primary btn-lg study-start-btn is-disabled" aria-disabled="true">' +
          '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(t("studyStartUnanswered")) + "</span>" +
          '<span class="btn-count">0</span>' +
        "</span>";

    var reviewBtnHtml = reviewCount > 0
      ? '<a class="btn btn-lg study-start-btn study-review-btn" href="' + reviewHref + '">' +
          '<span class="ui-icon ui-icon-sm" data-icon="reset" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(t("studyStartReview")) + "</span>" +
          '<span class="btn-count">' + reviewCount.toLocaleString() + "</span>" +
        "</a>"
      : '<span class="btn btn-lg study-start-btn study-review-btn is-disabled" aria-disabled="true">' +
          '<span class="ui-icon ui-icon-sm" data-icon="reset" aria-hidden="true"></span>' +
          "<span>" + escapeHtml(t("studyStartReview")) + "</span>" +
          '<span class="btn-count">0</span>' +
        "</span>";

    var emptyScenarioNotice = answerType === "scenario" && scenarioCount === 0
      ? '<div class="notice-banner is-info" style="margin:0">' + escapeHtml(t("studyNoScenarioInScope")) + "</div>"
      : "";

    var typePills = [
      { value: "", label: t("studyAnswerAll"), count: allCount },
      { value: "scenario", label: t("studyAnswerScenario"), count: scenarioCount },
      { value: "choice", label: t("studyAnswerChoice"), count: choiceCount }
    ];

    var typePillsHtml = typePills.map(function (item) {
      var active = answerType === item.value;
      var emptyCls = item.value === "scenario" && item.count === 0 ? " is-empty" : "";
      return (
        '<button type="button" class="study-type-pill' + (active ? " is-active" : "") + emptyCls +
          '" data-answer-pill="' + escapeHtml(item.value) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
          "<span>" + escapeHtml(item.label) + "</span>" +
          '<span class="study-type-pill-count">' + item.count.toLocaleString() + "</span>" +
        "</button>"
      );
    }).join("");

    var speechApi = getSpeechApi();
    var ttsSetupHtml = "";
    if (speechApi && speechApi.isSupported()) {
      var ttsPrefs = speechApi.getPrefs();
      var setupToggles = [
        { key: "autoRead", label: t("studyTtsAutoRead") },
        { key: "readChoices", label: t("studyTtsReadChoices") },
        { key: "readFeedback", label: t("studyTtsReadFeedbackAuto") }
      ];
      var setupTogglesHtml = setupToggles.map(function (item) {
        var on = Boolean(ttsPrefs[item.key]);
        return (
          '<button type="button" class="study-tts-chip' + (on ? " is-active" : "") +
            '" data-tts-toggle="' + item.key + '" aria-pressed="' + (on ? "true" : "false") + '">' +
            escapeHtml(item.label) +
          "</button>"
        );
      }).join("");
      var setupRateOptions = speechApi.RATES.map(function (rateVal) {
        var selected = Math.abs(rateVal - ttsPrefs.rate) < 0.01 ? " selected" : "";
        return '<option value="' + rateVal + '"' + selected + ">" + escapeHtml(formatSpeechRate(rateVal)) + "</option>";
      }).join("");
      ttsSetupHtml =
        '<div class="study-tts-setup" id="study-tts-setup">' +
          '<div class="study-tts-setup-head">' +
            '<span class="control-label study-tts-setup-title">' +
              '<span class="ui-icon ui-icon-sm" data-icon="volume" aria-hidden="true"></span>' +
              "<span>" + escapeHtml(t("studyTtsLabel")) + "</span>" +
            "</span>" +
            '<label class="study-tts-setup-rate-wrap">' +
              '<span class="study-tts-setup-rate-label">' + escapeHtml(t("studyTtsRateLabel")) + "</span>" +
              '<select id="study-tts-setup-rate" class="field-select study-tts-setup-rate-select" aria-label="' + escapeHtml(t("studyTtsRateLabel")) + '">' +
                setupRateOptions +
              "</select>" +
            "</label>" +
          "</div>" +
          '<div class="study-tts-toggle-row">' + setupTogglesHtml + "</div>" +
        "</div>";
    }

    var resetAreaHtml = "";
    if (hasProgress) {
      if (studyResetConfirmOpen) {
        resetAreaHtml =
          '<div class="study-reset-confirm" role="group" aria-label="' + escapeHtml(t("studyResetConfirmPrompt")) + '">' +
            '<span class="study-reset-confirm-text">' + escapeHtml(t("studyResetConfirmPrompt")) + "</span>" +
            '<button type="button" class="btn btn-sm btn-danger-soft" id="study-reset-confirm-btn">' +
              escapeHtml(t("studyResetConfirmBtn")) +
            "</button>" +
            '<button type="button" class="btn btn-sm" id="study-reset-cancel-btn">' +
              escapeHtml(t("studyResetCancelBtn")) +
            "</button>" +
          "</div>";
      } else {
        resetAreaHtml =
          '<button type="button" class="btn btn-sm study-reset-trigger" id="study-reset-trigger">' +
            '<span class="ui-icon ui-icon-sm" data-icon="reset" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(t("studyResetScope")) + "</span>" +
          "</button>";
      }
    }

    container.innerHTML =
      '<div class="study-wrap study-setup">' +
        '<div class="page-header page-header-compact">' +
          '<div class="page-header-text">' +
            '<h1 class="page-title">' + escapeHtml(t("studyHeading")) + "</h1>" +
          "</div>" +
        "</div>" +
        (sp.wasLegacyWritten
          ? '<div class="notice-banner is-info" style="margin:0 0 12px">' + escapeHtml(t("studyLegacyWrittenNotice")) + "</div>"
          : "") +
        '<section class="study-setup-card">' +
          '<div class="study-controls-stack">' +
            '<div class="control-group">' +
              '<label class="control-label" for="study-scope">' + escapeHtml(t("studyScopeLabel")) + "</label>" +
              '<select id="study-scope" class="field-select">' + buildCategoryOptionsHtml(category) + "</select>" +
            "</div>" +
            '<div class="control-group">' +
              '<span class="control-label" id="study-answer-label">' + escapeHtml(t("studyAnswerLabel")) + "</span>" +
              '<div class="study-type-pills" role="group" aria-labelledby="study-answer-label">' +
                typePillsHtml +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="study-progress">' +
            '<div class="study-progress-top">' +
              '<span class="study-progress-meta">' +
                escapeHtml(t("studyStats", { passed: split.passedCount, total: totalQuestions, review: reviewCount })) +
              "</span>" +
              '<span class="study-progress-pct">' + pct + "%</span>" +
            "</div>" +
            '<div class="progress-track" aria-hidden="true"><span class="progress-fill" style="width:' + pct + '%"></span></div>' +
          "</div>" +
          '<dl class="study-stat-grid">' +
            '<div class="study-stat"><dt>' + escapeHtml(t("studyModeUnanswered")) + "</dt><dd>" + unansweredCount.toLocaleString() + "</dd></div>" +
            '<div class="study-stat is-review"><dt>' + escapeHtml(t("studyModeReview")) + "</dt><dd>" + reviewCount.toLocaleString() + "</dd></div>" +
            '<div class="study-stat is-passed"><dt>' + escapeHtml(learnedLabel) + "</dt><dd>" + split.passedCount.toLocaleString() + "</dd></div>" +
          "</dl>" +
          ttsSetupHtml +
          emptyScenarioNotice +
          '<div class="study-start-actions">' +
            startBtnHtml +
            reviewBtnHtml +
          "</div>" +
          '<div class="study-setup-footer">' +
            '<a class="study-learned-link" href="' + learnedHref + '" aria-expanded="' + (showLearned ? "true" : "false") + '">' +
              "<span>" + escapeHtml(showLearned ? t("studyHideLearned") : t("studyShowLearned")) + "</span>" +
              '<span class="ui-icon ui-icon-sm" data-icon="' + (showLearned ? "chevron-down" : "chevron-right") + '" aria-hidden="true"></span>' +
            "</a>" +
            resetAreaHtml +
          "</div>" +
        "</section>" +
        (showLearned
          ? '<div class="study-learned-panel" id="study-learned-panel">' +
              renderStudyCompletedView(deck, category, answerType, sp.pageParam) +
            "</div>"
          : "") +
      "</div>";

    var scopeSelect = document.getElementById("study-scope");
    function updateSetupRoute(nextCategory, nextAnswer) {
      studyResetConfirmOpen = false;
      saveLastStudy(nextCategory, nextAnswer);
      var targetHash = buildHash("study", {
        category: nextCategory || undefined,
        answer: nextAnswer || undefined,
        mode: showLearned ? "learned" : undefined
      });
      // When selecting "All categories" + "All questions", keep explicit query so bare #study doesn't restore old scope
      if (!nextCategory && !nextAnswer && !showLearned) {
        targetHash = "#study?category=";
      }
      navigate(targetHash);
    }

    scopeSelect.addEventListener("change", function () {
      updateSetupRoute(scopeSelect.value, answerType);
    });

    var pillBtns = container.querySelectorAll("[data-answer-pill]");
    for (var pi = 0; pi < pillBtns.length; pi++) {
      pillBtns[pi].addEventListener("click", function () {
        updateSetupRoute(scopeSelect.value, this.dataset.answerPill || "");
      });
    }

    bindStudyTtsControlEvents(container);

    var resetTrigger = document.getElementById("study-reset-trigger");
    if (resetTrigger) {
      resetTrigger.addEventListener("click", function () {
        studyResetConfirmOpen = true;
        renderStudySetup(container, sp);
      });
    }

    var resetCancel = document.getElementById("study-reset-cancel-btn");
    if (resetCancel) {
      resetCancel.addEventListener("click", function () {
        studyResetConfirmOpen = false;
        renderStudySetup(container, sp);
      });
    }

    var resetConfirm = document.getElementById("study-reset-confirm-btn");
    if (resetConfirm) {
      resetConfirm.addEventListener("click", function () {
        studyResetConfirmOpen = false;
        resetDeckProgress(deck);
        renderStudySetup(container, sp);
      });
    }
  }

  // 5b. Study session: question-only focus mode
  function renderStudySession(container, params, sp, keepCard) {
    var category = sp.category;
    var mode = sp.mode;
    var answerType = sp.answerType;
    var scope = category ? getScopeInfo(category) : null;
    var deck = buildStudyDeck(category, answerType);
    var split = splitStudyDeck(deck);
    var activeList = mode === "review" ? split.reviewList : split.unansweredList;
    var totalQuestions = deck.questions.length;
    var pct = totalQuestions ? Math.round((split.passedCount / totalQuestions) * 100) : 0;

    if (!keepCard) {
      stopStudySpeech();
      lastAutoReadCardKey = "";
      activeStudyCard = activeList.length ? prepareActiveCard(activeList[0], scope) : null;
      studyExpandedDetail = false;
    }

    document.body.classList.add("is-study-focus");

    var setupHref = buildHash("study", { category: category, answer: answerType });
    var scopeName = scope ? scope.name : t("filterCategoryAll");
    var modeLabel = mode === "review" ? t("studyModeReview") : t("studyModeUnanswered");
    var remainingCount = activeList.length;
    var speechApi = getSpeechApi();
    var ttsSupported = Boolean(speechApi && speechApi.isSupported());

    var bookmarkBtnHtml = "";
    if (activeStudyCard && activeStudyCard.question.term) {
      var bmTermId = activeStudyCard.question.term.id;
      var isBookmarked = studyState.bookmarks.has(bmTermId);
      bookmarkBtnHtml =
        '<button type="button" class="icon-btn study-bookmark-btn' + (isBookmarked ? " is-active" : "") +
          '" id="study-bookmark-btn" aria-pressed="' + (isBookmarked ? "true" : "false") +
          '" aria-label="' + escapeHtml(isBookmarked ? t("bookmarkRemove") : t("bookmarkAdd")) +
          '" title="' + escapeHtml(isBookmarked ? t("bookmarkRemove") : t("bookmarkAdd")) + ' (B)">' +
          '<span class="ui-icon ui-icon-sm" data-icon="' + (isBookmarked ? "bookmark-filled" : "bookmark") + '" aria-hidden="true"></span>' +
        "</button>";
    }

    var bodyHtml = "";
    if (!activeStudyCard) {
      lastAutoReadCardKey = "";
      stopStudySpeech();
      var noScenariosInScope = answerType === "scenario" && deck.scopeScenarios.length === 0;
      var emptyMsg = noScenariosInScope
        ? t("studyNoScenarioInScope")
        : (mode === "review" ? t("studyNoReview") : t("studyNoUnanswered"));
      var reviewAvailable = mode !== "review" && split.reviewList.length > 0;
      var canRestart = !noScenariosInScope && totalQuestions > 0 && (split.passedCount > 0 || split.reviewList.length > 0);
      bodyHtml =
        '<div class="study-card study-card-empty">' +
          '<div class="empty-state">' +
            '<h2 class="empty-state-title">' + escapeHtml(t("studyNoQuestionsTitle")) + "</h2>" +
            '<p class="empty-state-desc">' + escapeHtml(emptyMsg) + "</p>" +
            '<div class="empty-state-actions">' +
              (reviewAvailable
                ? '<a class="btn btn-primary" href="' + buildHash("study", { category: category, answer: answerType, mode: "review", play: "1" }) + '">' +
                    '<span class="ui-icon ui-icon-sm" data-icon="reset" aria-hidden="true"></span>' +
                    "<span>" + escapeHtml(t("studyStartReview")) + " (" + split.reviewList.length + ")</span>" +
                  "</a>"
                : "") +
              (canRestart
                ? '<button type="button" class="btn' + (reviewAvailable ? "" : " btn-primary") + '" id="study-restart-scope-btn">' +
                    '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
                    "<span>" + escapeHtml(t("studyRestartScope")) + "</span>" +
                  "</button>"
                : "") +
              (noScenariosInScope
                ? '<a class="btn btn-primary" href="' + buildHash("study", { category: category, play: "1" }) + '">' +
                    escapeHtml(t("studyBackToAllQuestions")) + "</a>"
                : "") +
              '<a class="btn" href="' + setupHref + '">' + escapeHtml(t("studyBackToSetup")) + "</a>" +
            "</div>" +
          "</div>" +
        "</div>";
    } else {
      var q = activeStudyCard.question;
      var isScenario = q.kind === "scenario";
      var isFormula = isScenario && q.scenario.choiceStyle === "formula";
      var termContent = q.term ? window.ITLanguage.getTermContent(q.term) : null;
      var contentLang = getStudyContentLang(activeStudyCard);

      var typeBadgeText = q.kind === "meaning"
        ? t("studyTypeMeaning")
        : (q.kind === "identification" ? t("studyTypeIdentification") : t("studyTypeScenario"));
      var typeBadgeHtml = '<span class="badge badge-standard study-type-badge">' + escapeHtml(typeBadgeText) + "</span>";
      var domainBadgeHtml = isScenario && q.scenario.domain
        ? '<span class="badge badge-domain study-domain-badge">' + escapeHtml(q.scenario.domain) + "</span>"
        : "";
      var promptHelper = q.kind === "meaning"
        ? t("studyPromptMeaning")
        : (q.kind === "identification" ? t("studyPromptIdentification") : "");
      var mainQuestionText = q.kind === "meaning"
        ? termContent.name
        : (q.kind === "identification" ? termContent.definition : q.scenario.prompt);

      var jaScenarioNotice = lang() !== "ja" && isScenario
        ? '<div class="notice-banner is-info study-inline-notice">' + escapeHtml(t("studyScenarioJaNotice")) + "</div>"
        : "";

      var ttsControlsHtml = "";
      var ttsPanelHtml = "";
      if (ttsSupported) {
        var ttsSt = speechApi.getState();
        var ttsPrefs = speechApi.getPrefs();
        var isReadingQ = ttsSt.speaking && ttsSt.cardKey === activeStudyCard.key && ttsSt.kind === "question";
        var qAria = isReadingQ ? t("studyTtsStopAria") : t("studyTtsReadQuestionAria");
        ttsControlsHtml =
          '<div class="study-tts-bar">' +
            '<button type="button" class="btn btn-sm study-tts-btn' + (isReadingQ ? " is-speaking" : "") +
              '" id="study-tts-btn" aria-pressed="' + (isReadingQ ? "true" : "false") +
              '" aria-label="' + escapeHtml(qAria) +
              '" title="' + escapeHtml(qAria) + ' (R)">' +
              '<span class="ui-icon ui-icon-sm" data-icon="' + (isReadingQ ? "stop" : "volume") + '" aria-hidden="true"></span>' +
              '<span class="study-tts-btn-label">' + escapeHtml(isReadingQ ? t("studyTtsStop") : t("studyTtsRead")) + "</span>" +
            "</button>" +
            '<button type="button" class="icon-btn study-tts-settings-btn' +
              (ttsPrefs.autoRead ? " has-auto" : "") +
              (studyTtsSettingsOpen ? " is-open" : "") +
              '" id="study-tts-settings-btn" aria-expanded="' + (studyTtsSettingsOpen ? "true" : "false") +
              '" aria-controls="study-tts-panel" aria-label="' + escapeHtml(t("studyTtsSettings")) +
              '" title="' + escapeHtml(t("studyTtsSettings")) + '">' +
              '<span class="ui-icon ui-icon-sm" data-icon="sliders" aria-hidden="true"></span>' +
            "</button>" +
          "</div>";
        ttsPanelHtml = renderStudyTtsPanelHtml(contentLang, studyTtsSettingsOpen);
      }

      var choicesHtml = activeStudyCard.choices.map(function (ch, idx) {
        var cls = "study-choice-btn";
        if (activeStudyCard.answered) {
          if (ch.isCorrect) cls += " is-correct";
          else if (ch.origIndex === activeStudyCard.selectedOrigIndex) cls += " is-wrong";
        }
        return (
          '<button type="button" class="' + cls + '" data-choice-orig="' + ch.origIndex + '" data-tts-target="choice-' + idx + '"' +
            (activeStudyCard.answered ? " disabled" : "") + ">" +
            '<span class="study-choice-index">' + (idx + 1) + "</span>" +
            '<span class="study-choice-text' + (isFormula ? " study-formula" : "") + '">' +
              (isScenario && !isFormula ? formatInlineCode(ch.text) : escapeHtml(ch.text)) +
            "</span>" +
          "</button>"
        );
      }).join("");

      var feedbackHtml = "";
      if (activeStudyCard.answered) {
        var correctChoice = activeStudyCard.choices.find(function (c) { return c.isCorrect; });
        var explanationText = isScenario ? q.scenario.explanation : termContent.mechanism;
        var fbClass = activeStudyCard.wasCorrect
          ? "is-correct"
          : (activeStudyCard.skipped ? "is-skipped" : "is-wrong");
        var fbIcon = activeStudyCard.wasCorrect
          ? "check-circle"
          : (activeStudyCard.skipped ? "info" : "warning");
        var fbTitle = activeStudyCard.wasCorrect
          ? t("studyCorrect")
          : (activeStudyCard.skipped ? t("studySkipped") : t("studyIncorrect"));
        var fbTtsBtnHtml = "";
        if (ttsSupported) {
          var fbTtsSt = speechApi.getState();
          var isReadingFb = fbTtsSt.speaking && fbTtsSt.cardKey === activeStudyCard.key && fbTtsSt.kind === "feedback";
          var fbAria = isReadingFb ? t("studyTtsStopAria") : t("studyTtsReadFeedbackAria");
          fbTtsBtnHtml =
            '<button type="button" class="btn btn-sm study-tts-btn study-tts-feedback-btn' + (isReadingFb ? " is-speaking" : "") +
              '" id="study-tts-feedback-btn" aria-pressed="' + (isReadingFb ? "true" : "false") +
              '" aria-label="' + escapeHtml(fbAria) +
              '" title="' + escapeHtml(fbAria) + ' (R)">' +
              '<span class="ui-icon ui-icon-sm" data-icon="' + (isReadingFb ? "stop" : "volume") + '" aria-hidden="true"></span>' +
              '<span class="study-tts-btn-label">' + escapeHtml(isReadingFb ? t("studyTtsStop") : t("studyTtsReadFeedback")) + "</span>" +
            "</button>";
        }
        feedbackHtml =
          '<div class="study-feedback ' + fbClass + '" id="study-feedback" role="status" data-tts-target="feedback">' +
            '<div class="study-feedback-head">' +
              '<div class="study-feedback-title">' +
                '<span class="ui-icon ui-icon-sm" data-icon="' + fbIcon + '" aria-hidden="true"></span>' +
                "<span>" + escapeHtml(fbTitle) + "</span>" +
              "</div>" +
              fbTtsBtnHtml +
            "</div>" +
            (!activeStudyCard.wasCorrect && correctChoice
              ? '<p class="study-feedback-answer"><strong>' + escapeHtml(t("studyCorrectAnswerLabel")) + '</strong><span class="' +
                  (isFormula ? "study-formula" : "") + '">' +
                  (isScenario && !isFormula ? formatInlineCode(correctChoice.text) : escapeHtml(correctChoice.text)) +
                "</span></p>"
              : "") +
            '<p class="study-feedback-body">' + (isScenario ? formatInlineCode(explanationText) : escapeHtml(explanationText)) + "</p>" +
          "</div>";
      }

      var expandedHtml = "";
      if (activeStudyCard.answered && studyExpandedDetail && q.term) {
        expandedHtml =
          '<section class="study-expanded-detail" id="study-expanded-detail">' +
            '<div class="study-expanded-head">' +
              '<h2 class="study-expanded-title">' + escapeHtml(termContent.name) + "</h2>" +
              '<a class="btn btn-sm btn-soft" href="' + buildHash("term", { id: q.term.id }) + '">' +
                escapeHtml(t("studyOpenTermPage")) + "</a>" +
            "</div>" +
            renderTermBodySectionsHtml(q.term) +
          "</section>";
      }

      bodyHtml =
        '<div class="study-card" id="study-card">' +
          '<div class="study-card-scroll" id="study-card-scroll">' +
            jaScenarioNotice +
            '<div class="study-question-top">' +
              '<div class="study-question-tags">' + typeBadgeHtml + domainBadgeHtml + "</div>" +
              ttsControlsHtml +
            "</div>" +
            ttsPanelHtml +
            (promptHelper
              ? '<p class="study-question-prompt">' + escapeHtml(promptHelper) + "</p>"
              : "") +
            '<h2 class="study-question-main' + (q.kind === "meaning" ? "" : " is-long") + '" data-tts-target="question">' +
              (isScenario ? formatInlineCode(mainQuestionText) : escapeHtml(mainQuestionText)) +
            "</h2>" +
            '<div class="study-choices">' + choicesHtml + "</div>" +
            feedbackHtml +
            expandedHtml +
          "</div>" +
          '<div class="study-card-footer' + (activeStudyCard.answered ? "" : " is-idle") + '">' +
            (activeStudyCard.answered
              ? '<button type="button" class="btn btn-sm" id="study-toggle-detail" aria-expanded="' +
                  (studyExpandedDetail ? "true" : "false") + '"' + (q.term ? "" : " hidden") + ">" +
                  escapeHtml(studyExpandedDetail ? t("studyCloseDetail") : t("studyReadDetail")) +
                "</button>" +
                '<button type="button" class="btn btn-primary" id="study-next-btn">' +
                  "<span>" + escapeHtml(t("studyNextQuestion")) + "</span>" +
                  '<span class="ui-icon ui-icon-sm" data-icon="arrow-right" aria-hidden="true"></span>' +
                "</button>"
              : '<button type="button" class="btn btn-sm study-dontknow-btn" id="study-dontknow-btn">' +
                  escapeHtml(t("studyDontKnow")) +
                "</button>" +
                '<span class="study-footer-keys">' + escapeHtml(t("studyKeyHint")) + "</span>") +
          "</div>" +
        "</div>";
    }

    container.innerHTML =
      '<div class="study-session" id="study-session">' +
        '<header class="study-session-bar">' +
          '<a class="icon-btn study-exit-btn" href="' + setupHref + '" aria-label="' + escapeHtml(t("studyExitAria")) + '" title="' + escapeHtml(t("studyExit")) + '">' +
            '<span class="ui-icon" data-icon="close" aria-hidden="true"></span>' +
          "</a>" +
          '<div class="study-session-title">' +
            '<span class="study-session-scope">' + escapeHtml(scopeName) + "</span>" +
            '<span class="study-session-meta">' + escapeHtml(modeLabel + " · " + getAnswerTypeLabel(answerType)) + "</span>" +
          "</div>" +
          bookmarkBtnHtml +
          '<span class="count-badge study-session-remaining">' + escapeHtml(t("studyQuestionRemaining", { count: remainingCount.toLocaleString() })) + "</span>" +
        "</header>" +
        '<div class="progress-track study-session-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + totalQuestions +
          '" aria-valuenow="' + split.passedCount + '" aria-label="' +
          escapeHtml(t("studyStats", { passed: split.passedCount, total: totalQuestions, review: split.reviewList.length })) + '">' +
          '<span class="progress-fill" style="width:' + pct + '%"></span>' +
        "</div>" +
        (sp.wasLegacyWritten
          ? '<div class="notice-banner is-info study-inline-notice">' + escapeHtml(t("studyLegacyWrittenNotice")) + "</div>"
          : "") +
        bodyHtml +
      "</div>";

    function exitSession() {
      studyTtsSettingsOpen = false;
      lastAutoReadCardKey = "";
      stopStudySpeech();
      stopAllVideos();
      navigate(setupHref);
    }

    function revealFeedbackScroll() {
      var scrollBox = document.getElementById("study-card-scroll");
      var fbEl = document.getElementById("study-feedback");
      if (scrollBox && fbEl) {
        var overflow = fbEl.offsetTop + fbEl.offsetHeight - (scrollBox.scrollTop + scrollBox.clientHeight);
        if (overflow > 0) scrollBox.scrollTop += overflow + 8;
      }
      var nextBtnEl = document.getElementById("study-next-btn");
      if (nextBtnEl) {
        try { nextBtnEl.focus({ preventScroll: true }); } catch (_e) { nextBtnEl.focus(); }
      }
    }

    function maybeAutoReadFeedback() {
      var api = getSpeechApi();
      if (api && api.isSupported() && api.getPrefs().readFeedback && activeStudyCard && activeStudyCard.answered) {
        speakStudyFeedback(activeStudyCard, { isAuto: true });
      }
    }

    function answerChoice(origIdx) {
      if (!activeStudyCard || activeStudyCard.answered) return;
      var chosenObj = activeStudyCard.choices.find(function (c) { return c.origIndex === origIdx; });
      if (!chosenObj) return;
      var isCorrect = Boolean(chosenObj.isCorrect);

      stopStudySpeech();
      activeStudyCard.answered = true;
      activeStudyCard.skipped = false;
      activeStudyCard.selectedOrigIndex = origIdx;
      activeStudyCard.wasCorrect = isCorrect;
      recordAnswer(activeStudyCard.question, isCorrect);
      updateGlobalProgress();

      renderStudyView(container, params, true);
      revealFeedbackScroll();
      maybeAutoReadFeedback();
    }

    function markDontKnow() {
      if (!activeStudyCard || activeStudyCard.answered) return false;
      stopStudySpeech();
      activeStudyCard.answered = true;
      activeStudyCard.skipped = true;
      activeStudyCard.selectedOrigIndex = -1;
      activeStudyCard.wasCorrect = false;
      recordAnswer(activeStudyCard.question, false);
      updateGlobalProgress();

      renderStudyView(container, params, true);
      revealFeedbackScroll();
      maybeAutoReadFeedback();
      return true;
    }

    function toggleStudyDetail() {
      if (!activeStudyCard || !activeStudyCard.answered || !activeStudyCard.question.term) return false;
      stopAllVideos();
      studyExpandedDetail = !studyExpandedDetail;
      renderStudyView(container, params, true);
      var detailEl = document.getElementById("study-expanded-detail");
      var scrollBox = document.getElementById("study-card-scroll");
      if (detailEl && scrollBox) {
        scrollBox.scrollTop = Math.max(0, detailEl.offsetTop - 8);
      }
      return true;
    }

    function toggleStudyBookmark() {
      if (!activeStudyCard || !activeStudyCard.question.term) return false;
      var tid = activeStudyCard.question.term.id;
      var added = !studyState.bookmarks.has(tid);
      if (added) studyState.bookmarks.add(tid);
      else studyState.bookmarks.delete(tid);
      saveStudyState();
      showToast(added ? t("toastBookmarkAdded") : t("toastBookmarkRemoved"));
      renderStudyView(container, params, true);
      return true;
    }

    function toggleStudyQuestionSpeech() {
      if (!activeStudyCard) return false;
      var api = getSpeechApi();
      if (!api || !api.isSupported()) {
        showToast(t("studyTtsUnsupported"));
        return true;
      }
      var st = api.getState();
      if (st.speaking && st.kind === "question" && st.cardKey === activeStudyCard.key) {
        stopStudySpeech();
      } else {
        speakStudyQuestion(activeStudyCard, { isAuto: false });
      }
      return true;
    }

    function toggleStudyFeedbackSpeech() {
      if (!activeStudyCard || !activeStudyCard.answered) return false;
      var api = getSpeechApi();
      if (!api || !api.isSupported()) {
        showToast(t("studyTtsUnsupported"));
        return true;
      }
      var st = api.getState();
      if (st.speaking && st.kind === "feedback" && st.cardKey === activeStudyCard.key) {
        stopStudySpeech();
      } else {
        speakStudyFeedback(activeStudyCard, { isAuto: false });
      }
      return true;
    }

    function toggleStudyReadShortcut() {
      if (!activeStudyCard) return false;
      var api = getSpeechApi();
      if (!api || !api.isSupported()) {
        showToast(t("studyTtsUnsupported"));
        return true;
      }
      var st = api.getState();
      if (st.speaking) {
        stopStudySpeech();
        return true;
      }
      if (activeStudyCard.answered) {
        speakStudyFeedback(activeStudyCard, { isAuto: false });
      } else {
        speakStudyQuestion(activeStudyCard, { isAuto: false });
      }
      return true;
    }

    function setTtsSettingsOpen(open) {
      studyTtsSettingsOpen = Boolean(open);
      var panel = document.getElementById("study-tts-panel");
      var btn = document.getElementById("study-tts-settings-btn");
      if (panel) panel.hidden = !studyTtsSettingsOpen;
      if (btn) {
        btn.classList.toggle("is-open", studyTtsSettingsOpen);
        btn.setAttribute("aria-expanded", studyTtsSettingsOpen ? "true" : "false");
      }
      if (studyTtsSettingsOpen) {
        syncStudyTtsVoiceSelect();
      }
    }

    function goNextQuestion() {
      if (!activeStudyCard || !activeStudyCard.answered) return;
      stopStudySpeech();
      stopAllVideos();
      lastAutoReadCardKey = "";
      studyExpandedDetail = false;
      var nextDeck = buildStudyDeck(category, answerType);
      var nextPool = nextDeck.questions.filter(function (qItem) {
        var st = getQuestionStatus(qItem);
        return mode === "review" ? st === "review" : st === "unanswered";
      });
      // If reviewing and the same question stayed in review (answered wrong again), rotate it to the end
      var nextQuestion = null;
      if (nextPool.length > 0) {
        if (nextPool.length > 1 && (nextPool[0].kind + ":" + nextPool[0].id) === activeStudyCard.key) {
          nextQuestion = nextPool[1];
        } else {
          nextQuestion = nextPool[0];
        }
      }
      activeStudyCard = nextQuestion ? prepareActiveCard(nextQuestion, scope) : null;
      renderStudyView(container, params, true);
      var scrollBox = document.getElementById("study-card-scroll");
      if (scrollBox) scrollBox.scrollTop = 0;
    }

    var choiceBtns = container.querySelectorAll("[data-choice-orig]");
    for (var ci = 0; ci < choiceBtns.length; ci++) {
      choiceBtns[ci].addEventListener("click", function () {
        answerChoice(parseInt(this.dataset.choiceOrig, 10));
      });
    }

    var dontKnowBtn = document.getElementById("study-dontknow-btn");
    if (dontKnowBtn) {
      dontKnowBtn.addEventListener("click", markDontKnow);
    }

    var bmBtn = document.getElementById("study-bookmark-btn");
    if (bmBtn) {
      bmBtn.addEventListener("click", toggleStudyBookmark);
    }

    var ttsBtn = document.getElementById("study-tts-btn");
    if (ttsBtn) {
      ttsBtn.addEventListener("click", toggleStudyQuestionSpeech);
    }

    var ttsFbBtn = document.getElementById("study-tts-feedback-btn");
    if (ttsFbBtn) {
      ttsFbBtn.addEventListener("click", toggleStudyFeedbackSpeech);
    }

    var ttsSettingsBtn = document.getElementById("study-tts-settings-btn");
    if (ttsSettingsBtn) {
      ttsSettingsBtn.addEventListener("click", function () {
        setTtsSettingsOpen(!studyTtsSettingsOpen);
      });
    }

    bindStudyTtsControlEvents(container);

    var restartBtn = document.getElementById("study-restart-scope-btn");
    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        stopStudySpeech();
        lastAutoReadCardKey = "";
        resetDeckProgress(deck);
        navigate(buildHash("study", { category: category, answer: answerType, play: "1" }));
      });
    }

    var toggleDetailBtn = document.getElementById("study-toggle-detail");
    if (toggleDetailBtn) {
      toggleDetailBtn.addEventListener("click", toggleStudyDetail);
    }

    var nextBtn = document.getElementById("study-next-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", goNextQuestion);
    }

    var expandedEl = document.getElementById("study-expanded-detail");
    if (expandedEl && activeStudyCard && activeStudyCard.question.term) {
      bindTermUtilityButtons(expandedEl, activeStudyCard.question.term, function () {
        renderStudyView(container, params, true);
      });
    }

    syncStudyTtsUi();

    if (
      activeStudyCard &&
      !activeStudyCard.answered &&
      ttsSupported &&
      speechApi.getPrefs().autoRead &&
      lastAutoReadCardKey !== activeStudyCard.key
    ) {
      lastAutoReadCardKey = activeStudyCard.key;
      speakStudyQuestion(activeStudyCard, { isAuto: true });
    }

    activeStudyKeyNav = {
      answerByPosition: function (pos) {
        if (!activeStudyCard || activeStudyCard.answered) return false;
        var ch = activeStudyCard.choices[pos];
        if (!ch) return false;
        answerChoice(ch.origIndex);
        return true;
      },
      dontKnow: markDontKnow,
      next: function () {
        if (!activeStudyCard || !activeStudyCard.answered) return false;
        goNextQuestion();
        return true;
      },
      toggleDetail: toggleStudyDetail,
      toggleBookmark: toggleStudyBookmark,
      toggleRead: toggleStudyReadShortcut,
      exit: function () {
        if (studyTtsSettingsOpen) {
          setTtsSettingsOpen(false);
          return;
        }
        exitSession();
      }
    };
  }

  // 6. NOT FOUND VIEW
  function renderNotFoundView(container, isTerm) {
    document.title = t("notFoundHeading") + t("appTitleSuffix");
    container.innerHTML =
      '<div class="empty-state">' +
        '<h1 class="page-title" style="margin-bottom:8px">' +
          escapeHtml(isTerm ? t("notFoundTermHeading") : t("notFoundHeading")) + "</h1>" +
        '<p class="empty-state-desc">' + escapeHtml(t("notFoundDesc")) + "</p>" +
        '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">' +
          '<a class="btn btn-primary" href="#home">' + escapeHtml(t("goHome")) + "</a>" +
          '<a class="btn" href="#catalog">' + escapeHtml(t("goCatalog")) + "</a>" +
        "</div>" +
      "</div>";
  }

  // Main Route Dispatcher
  function renderCurrentRoute(options) {
    stopStudySpeech();
    stopAllVideos();
    resetViewAbort();
    closeDrawer(false);
    closeSearchDropdown();
    activeTermKeyNav = null;
    activeStudyKeyNav = null;

    var parsed = parseHash();
    if (!isStudyFocusRoute(parsed)) {
      document.body.classList.remove("is-study-focus");
      studyTtsSettingsOpen = false;
      lastAutoReadCardKey = "";
    }
    renderChrome(parsed);

    var main = document.getElementById("main-content");
    if (parsed.route === "home") {
      renderHomeView(main);
    } else if (parsed.route === "videos") {
      renderVideosView(main, parsed.params);
    } else if (parsed.route === "exams") {
      renderExamsView(main, parsed.params);
    } else if (parsed.route === "catalog" || parsed.route === "bookmarks" || parsed.route === "learned" || parsed.route === "hidden") {
      renderTermListView(main, parsed.route, parsed.params);
    } else if (parsed.route === "term") {
      renderTermDetailView(main, parsed.params);
    } else if (parsed.route === "study") {
      renderStudyView(main, parsed.params, false);
    } else {
      renderNotFoundView(main, false);
    }

    if (options && options.scrollTop) {
      window.scrollTo(0, 0);
    }
  }

  // Global Event Bindings
  function bindGlobalEvents() {
    // Sidebar drawer
    document.getElementById("menu-toggle").addEventListener("click", openDrawer);
    document.getElementById("sidebar-close").addEventListener("click", function () { closeDrawer(true); });
    document.getElementById("sidebar-backdrop").addEventListener("click", function () { closeDrawer(true); });

    // Language switcher
    var langSelectEl = document.getElementById("lang-select");
    langSelectEl.innerHTML = window.ITLanguage.getLanguages().map(function (info) {
      return '<option value="' + escapeHtml(info.code) + '" lang="' + escapeHtml(info.code) + '">' + escapeHtml(info.label) + "</option>";
    }).join("");
    langSelectEl.value = lang();
    langSelectEl.addEventListener("change", function () {
      window.ITLanguage.setLang(langSelectEl.value);
    });
    window.ITLanguage.onChange(function () {
      stopStudySpeech();
      stopAllVideos();
      renderCurrentRoute();
    });

    // Global Search
    var searchForm = document.getElementById("global-search-form");
    var searchInput = document.getElementById("global-search-input");
    var searchClearBtn = document.getElementById("global-search-clear");
    var searchResults = document.getElementById("global-search-results");

    function syncSearchClearBtn() {
      if (searchClearBtn) {
        searchClearBtn.hidden = !searchInput.value;
      }
    }
    syncSearchClearBtn();

    if (searchClearBtn) {
      searchClearBtn.addEventListener("click", function () {
        searchInput.value = "";
        syncSearchClearBtn();
        closeSearchDropdown();
        searchInput.focus();
      });
    }

    searchInput.addEventListener("input", function () {
      syncSearchClearBtn();
      updateSearchDropdown(searchInput.value);
    });

    searchInput.addEventListener("focus", function () {
      syncSearchClearBtn();
      if (searchInput.value.trim()) {
        updateSearchDropdown(searchInput.value);
      }
    });

    searchInput.addEventListener("keydown", function (ev) {
      if (ev.isComposing || ev.keyCode === 229) return;
      if (ev.key === "ArrowDown") {
        if (searchDropdownState.open) {
          ev.preventDefault();
          setSearchActiveIndex(searchDropdownState.activeIndex + 1);
        }
      } else if (ev.key === "ArrowUp") {
        if (searchDropdownState.open) {
          ev.preventDefault();
          setSearchActiveIndex(searchDropdownState.activeIndex - 1);
        }
      } else if (ev.key === "Escape") {
        if (searchDropdownState.open) {
          ev.preventDefault();
          closeSearchDropdown();
        } else if (searchInput.value) {
          ev.preventDefault();
          searchInput.value = "";
          syncSearchClearBtn();
        }
      }
    });

    searchForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = sanitizeQueryParam(searchInput.value);
      if (searchDropdownState.open && searchDropdownState.activeIndex >= 0 && searchDropdownState.items[searchDropdownState.activeIndex]) {
        var picked = searchDropdownState.items[searchDropdownState.activeIndex];
        closeSearchDropdown();
        searchInput.blur();
        navigate(buildHash("term", { id: picked.id }));
        return;
      }
      closeSearchDropdown();
      searchInput.blur();
      navigate(buildHash("catalog", { q: q }));
    });

    searchResults.addEventListener("mousedown", function (ev) {
      if (ev.target.closest(".search-option")) {
        ev.preventDefault();
      }
    });

    searchResults.addEventListener("click", function (ev) {
      var opt = ev.target.closest(".search-option");
      if (!opt) return;
      if (opt.dataset.searchAll) {
        var q = sanitizeQueryParam(searchInput.value);
        closeSearchDropdown();
        searchInput.blur();
        navigate(buildHash("catalog", { q: q }));
        return;
      }
      var idx = parseInt(opt.dataset.searchIdx, 10);
      var term = searchDropdownState.items[idx];
      if (term) {
        closeSearchDropdown();
        searchInput.blur();
        navigate(buildHash("term", { id: term.id }));
      }
    });

    document.addEventListener("click", function (ev) {
      if (!ev.target.closest("#global-search")) {
        closeSearchDropdown();
      }
    });

    // HisatorNotebook Ad Popup & Ad-free Modal Controls
    document.querySelectorAll("[data-open-ad]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        showAdPopupDialog({ manual: true, openerEl: btn });
      });
    });

    document.querySelectorAll("[data-open-license]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal("adfree", btn);
      });
    });

    var adPopupLicenseBtn = document.getElementById("ad-popup-license-btn");
    if (adPopupLicenseBtn) {
      adPopupLicenseBtn.addEventListener("click", function () {
        closeModal({ restoreFocus: false, suppressPendingAd: true });
        openModal("adfree", document.getElementById("sidebar-adfree-btn"));
      });
    }

    ["adfree"].forEach(function (modalKey) {
      var overlay = getModalOverlay(modalKey);
      if (!overlay) return;
      var pressStartedOnOverlay = false;
      overlay.addEventListener("pointerdown", function (ev) {
        pressStartedOnOverlay = ev.target === overlay;
      });
      overlay.addEventListener("click", function (ev) {
        var startedOnOverlay = pressStartedOnOverlay;
        pressStartedOnOverlay = false;
        if (ev.target === overlay && startedOnOverlay) {
          closeModal({ restoreFocus: true });
        }
      });
      overlay.querySelectorAll("[data-dialog-close]").forEach(function (closeBtn) {
        closeBtn.addEventListener("click", function () {
          closeModal({ restoreFocus: true });
        });
      });
    });

    // Global Keyboard Shortcuts, Modal & Drawer Focus Trap
    document.addEventListener("keydown", function (ev) {
      // Active modal: handle Escape and Tab trap, block background shortcuts
      if (activeModalName) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          closeModal({ restoreFocus: true });
          return;
        }
        if (ev.key === "Tab") {
          var activeOverlay = getModalOverlay(activeModalName);
          if (activeOverlay) {
            var modalFocusables = getFocusableIn(activeOverlay);
            if (modalFocusables.length) {
              var mFirst = modalFocusables[0];
              var mLast = modalFocusables[modalFocusables.length - 1];
              if (ev.shiftKey && (document.activeElement === mFirst || !activeOverlay.contains(document.activeElement))) {
                ev.preventDefault();
                mLast.focus();
              } else if (!ev.shiftKey && (document.activeElement === mLast || !activeOverlay.contains(document.activeElement))) {
                ev.preventDefault();
                mFirst.focus();
              }
            }
          }
        }
        return;
      }

      // Drawer Escape & Tab trap
      if (drawerOpen) {
        if (ev.key === "Escape") {
          ev.preventDefault();
          closeDrawer(true);
          return;
        }
        if (ev.key === "Tab") {
          var sidebar = document.getElementById("sidebar");
          var focusables = getFocusableIn(sidebar);
          if (focusables.length) {
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (ev.shiftKey && document.activeElement === first) {
              ev.preventDefault();
              last.focus();
            } else if (!ev.shiftKey && document.activeElement === last) {
              ev.preventDefault();
              first.focus();
            }
          }
          return;
        }
      }

      // Do not hijack global Study / Term shortcuts when cinema video overlay is open
      if (document.body.classList.contains("video-modal-open")) {
        return;
      }

      var insideVideoPlayer = Boolean(document.activeElement && document.activeElement.closest && document.activeElement.closest("[data-video-player]"));

      // Study mode shortcuts: 1-4 answer, 0/? reveal, R read aloud, Enter/Space/ArrowRight next, D detail, B bookmark, Escape exit
      if (activeStudyKeyNav && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        if (ev.isComposing || ev.keyCode === 229) return;
        var focusTag = document.activeElement ? document.activeElement.tagName : "";
        if (focusTag === "INPUT" || focusTag === "TEXTAREA" || focusTag === "SELECT") return;
        if (insideVideoPlayer && (ev.key === "ArrowLeft" || ev.key === "ArrowRight" || ev.key === " " || ev.key === "Enter")) return;
        if (/^[1-9]$/.test(ev.key)) {
          if (activeStudyKeyNav.answerByPosition(parseInt(ev.key, 10) - 1)) ev.preventDefault();
          return;
        }
        if (ev.key === "0" || ev.key === "?") {
          if (activeStudyKeyNav.dontKnow && activeStudyKeyNav.dontKnow()) ev.preventDefault();
          return;
        }
        if (ev.key === "r" || ev.key === "R") {
          if (activeStudyKeyNav.toggleRead && activeStudyKeyNav.toggleRead()) ev.preventDefault();
          return;
        }
        if (ev.key === "Enter" || ev.key === "ArrowRight" || ev.key === " ") {
          // Let a focused button/link handle Enter/Space natively to avoid double activation
          if ((ev.key === "Enter" || ev.key === " ") && (focusTag === "BUTTON" || focusTag === "A")) return;
          if (activeStudyKeyNav.next()) ev.preventDefault();
          return;
        }
        if (ev.key === "d" || ev.key === "D") {
          if (activeStudyKeyNav.toggleDetail && activeStudyKeyNav.toggleDetail()) ev.preventDefault();
          return;
        }
        if (ev.key === "b" || ev.key === "B") {
          if (activeStudyKeyNav.toggleBookmark && activeStudyKeyNav.toggleBookmark()) ev.preventDefault();
          return;
        }
        if (ev.key === "Escape") {
          ev.preventDefault();
          activeStudyKeyNav.exit();
          return;
        }
      }

      // Term Detail Left/Right navigation
      if (activeTermKeyNav && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        var tag = document.activeElement ? document.activeElement.tagName : "";
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || insideVideoPlayer) return;
        if (ev.key === "ArrowLeft") {
          ev.preventDefault();
          activeTermKeyNav.goPrev();
        } else if (ev.key === "ArrowRight") {
          ev.preventDefault();
          activeTermKeyNav.goNext();
        }
      }
    });

    // Cross-tab storage sync
    window.addEventListener("storage", function (ev) {
      if (ev.key === STUDY_STORAGE_KEY) {
        loadStudyState();
        renderCurrentRoute();
      } else if (ev.key === LAYOUT_STORAGE_KEY) {
        loadExamLayout();
        renderCurrentRoute();
      } else if (ev.key === LAST_STUDY_KEY) {
        loadLastStudy();
      } else if (ev.key === HOME_GROUP_KEY) {
        loadHomeGroup();
        renderCurrentRoute();
      }
    });

    window.addEventListener("hashchange", function () {
      renderCurrentRoute({ scrollTop: true });
    });
  }

  function bootstrap() {
    storageAvailable = checkStorageAvailable();
    initData();
    loadStudyState();
    loadExamLayout();
    loadLastStudy();
    loadHomeGroup();
    bindGlobalEvents();

    var speechApi = getSpeechApi();
    if (speechApi) {
      speechApi.onStateChange(function () {
        syncStudyTtsUi();
      });
      speechApi.onPrefsChange(function () {
        syncStudyTtsPrefsUi();
      });
      speechApi.onVoicesChange(function () {
        syncStudyTtsVoiceSelect();
      });
    }

    renderCurrentRoute();

    var licenseApi = getLicenseApi();
    if (licenseApi) {
      licenseApi.onChange(function () {
        applyLicenseUi();
      });
    }
    applyLicenseUi();
  }

  window.ITApp = {
    examScopes: examScopes,
    EXAM_GROUPS: EXAM_GROUPS,
    CATEGORY_ORDER: CATEGORY_ORDER,
    getStats: function () {
      return {
        terms: allTerms.length,
        scenarios: scenariosAll.length,
        exams: examScopes.length,
        groups: EXAM_GROUPS.length,
        videos: allTerms.filter(hasVideo).length,
        customVideos: window.ITVideos ? window.ITVideos.getCustomCount() : 0
      };
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
