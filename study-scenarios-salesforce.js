(function () {
  "use strict";

  window.IT_STUDY_SCENARIOS = window.IT_STUDY_SCENARIOS || [];

  var SALESFORCE_SCENARIOS = [
    // =========================================================================
    // 1. Salesforce Platform Administrator（10問）
    // =========================================================================
    {
      id: "sc-sf-admin-owd-vs-permset",
      termId: "sw-salesforce-sharing-owd",
      examCodes: ["salesforce-admin", "salesforce-app-builder", "salesforce-sales-consultant"],
      domain: "セキュリティ・共有モデル",
      prompt: "ある企業の営業部門では、商談（Opportunity）の組織の共有設定（OWD）が「非公開」になっている。今回、法務チームのメンバー（商談の所有権はなく、営業ロール階層の上位にも属さない）に対し、商談オブジェクトの閲覧権限を付与したうえで、金額が 1,000 万円以上の商談レコードだけを閲覧できるようにしたい。最も適切な設定の組み合わせはどれか。",
      choices: [
        "商談の OWD を「公開/参照のみ」に変更し、法務チームのページレイアウトから金額項目を非表示にする",
        "法務チームに商談の参照権限を持つ権限セットを割り当て、あわせて「金額 >= 1,000 万円」の条件に基づく共有ルールで法務公開グループへ参照のみアクセスを付与する",
        "法務チームに商談の「すべて表示（View All）」権限を含む権限セットを割り当て、リストビューのフィルタで 1,000 万円以上のみ表示する",
        "法務チームのロールを営業ロール階層の最上位に配置し、プロファイルで商談の編集権限を無効化する"
      ],
      correct: 1,
      explanation: "OWD が「非公開」の場合、通常のオブジェクト参照権限（権限セット／プロファイル）だけでは他者所有レコードは閲覧できません。条件に基づく共有ルールで特定条件（金額 >= 1,000 万円）のレコードアクセスだけを法務公開グループへ開放するのが最小権限に沿う正解です。OWD を公開参照のみにすると全商談が全社員に見えてしまい、「すべて表示（View All）」は共有設定をバイパスして全商談が見えてしまいます。またロール階層最上位に置くと 1,000 万円未満の配下商談もすべて閲覧可能になってしまいます。"
    },
    {
      id: "sc-sf-admin-muting-permset",
      termId: "sw-salesforce-permission-sets",
      examCodes: ["salesforce-admin", "salesforce-app-builder"],
      domain: "ユーザー・権限管理",
      prompt: "営業担当者 50 名には、取引先・商談・レポートの各種権限をまとめた権限セットグループ「Sales_Standard_PSG」が割り当てられている。今回、新入社員 5 名に対して「Sales_Standard_PSG」の権限をそのまま付与しつつ、「レポートのエクスポート」と「商談の削除」だけを例外的に無効化したい。保守性を高く保つ Salesforce 推奨の設定方法はどれか。",
      choices: [
        "「Sales_Standard_PSG」を複製し、含まれる権限セットから該当権限を外した新入社員専用の権限セットとグループを別途管理する",
        "新入社員専用のプロファイルを新規作成し、プロファイル側で該当権限をオフにすれば権限セットグループの権限を上書きして無効化できる",
        "「Sales_Standard_PSG」内の該当権限セットを直接編集して 2 つの権限を削除し、既存社員 45 名には個別に追加の権限セットを付与する",
        "新入社員用の権限セットグループを作成して既存の権限セットを割り当て、ミュート権限セット（Muting Permission Set）を追加して「レポートのエクスポート」と「商談の削除」をミュートする"
      ],
      correct: 3,
      explanation: "権限セットグループにミュート権限セットを組み合わせると、既存の構成権限セットを複製・改変せずに特定権限だけを例外的に無効化でき、保守性が飛躍的に高まります。Salesforce の権限は加算モデルのため、プロファイル側でオフにしても権限セットで付与された権限は上書き・剥奪できません。また既存グループの構成権限セットを直接変更すると既存 45 名へ影響します。"
    },
    {
      id: "sc-sf-admin-login-ip-vs-trusted-ip",
      termId: "sw-salesforce-permission-sets",
      examCodes: ["salesforce-admin"],
      domain: "組織セキュリティ・ログイン制御",
      prompt: "金融系企業のシステム管理者に対し、経営層から「営業担当者が社内ネットワーク（固定グローバル IP 範囲）以外から Salesforce にログインしようとした場合、本人確認（MFA）を通過できたとしてもログイン自体を完全に拒否してほしい」という要件が提示された。正しく要件を満たす設定はどれか。",
      choices: [
        "［ネットワークアクセス］の「信頼済み IP 範囲（Trusted IP Ranges）」に社内 IP 範囲を登録する",
        "対象プロファイルの「ログイン IP 範囲（Login IP Ranges）」に社内 IP 範囲のみを登録する",
        "［セッションの設定］で「ログインした IP アドレスにセッションをロックする」のみを有効化する",
        "［ログイン時間帯］を平日の営業時間のみに設定し、IP 範囲は組織全体で未設定のままにする"
      ],
      correct: 1,
      explanation: "プロファイルの「ログイン IP 範囲（Login IP Ranges）」は範囲外 IP からのログイン要求自体を即座にブロックします。一方、組織レベルの「信頼済み IP 範囲（Trusted IP Ranges）」は範囲内からのログイン時に ID 検証を省略するための設定であり、範囲外からのアクセスを拒否する機能ではありません。「IP アドレスにセッションをロック」はログイン後のセッション乗っ取り対策です。"
    },
    {
      id: "sc-sf-admin-fls-vs-page-layout",
      termId: "sw-salesforce-permission-sets",
      examCodes: ["salesforce-admin", "salesforce-app-builder"],
      domain: "オブジェクト・項目アクセス制御",
      prompt: "取引先オブジェクトにカスタム項目「与信スコア」を追加した。一般のサポート担当者にはこの項目をレコード詳細画面だけでなく、レポート、リストビュー、検索結果、および API 経由でも一切表示させたくない。設定すべき箇所として正しいものはどれか。",
      choices: [
        "サポート担当者用ページレイアウトから「与信スコア」項目を削除する",
        "Lightning レコードページの Dynamic Forms で「与信スコア」の表示条件を「システム管理者のみ」に設定する",
        "項目レベルセキュリティ（FLS）でサポート担当者のプロファイルおよび権限セットから「与信スコア」の参照アクセス権を外す",
        "サポート担当者用のレコードタイプを作成し、与信スコアを入力規則で編集禁止にする"
      ],
      correct: 2,
      explanation: "項目レベルセキュリティ（FLS）は UI だけでなくレポート、リストビュー、グローバル検索、API すべてに一貫して適用される唯一の項目アクセス制御です。ページレイアウトや Lightning App Builder の表示条件（Dynamic Forms）は画面表示を制御するだけであり、ユーザーがレポートやリストビューを作成すれば値を閲覧できてしまいます。"
    },
    {
      id: "sc-sf-admin-validation-vs-required",
      termId: "sw-salesforce-platform",
      examCodes: ["salesforce-admin", "salesforce-app-builder"],
      domain: "データ整合性・入力規則",
      prompt: "商談のフェーズが「失注（Closed Lost）」へ変更される際に限り、カスタム項目「失注理由（テキスト）」の入力を必須にしたい。Data Loader や API 経由の更新でも漏れなく強制したい場合、最も適切な設定はどれか。",
      choices: [
        "「失注理由」の項目定義自体で「この項目に値を常に必要とする（システム必須）」を有効にする",
        "商談ページレイアウト上で「失注理由」を必須項目にチェックする",
        "商談オブジェクトに入力規則（Validation Rule）を作成し、`ISPICKVAL(StageName, 'Closed Lost') && ISBLANK(Lost_Reason__c)` の条件でエラーを返す",
        "Dynamic Forms の表示条件でフェーズが失注のときだけ「失注理由」を表示し、UI 上で必須に設定する"
      ],
      correct: 2,
      explanation: "条件付き必須（特定フェーズ時のみ必須）を UI・Data Loader・API すべてで確実に強制するには入力規則（Validation Rule）が最適です。項目定義のシステム必須では新規作成時（初期フェーズ）から入力が必要になってしまい、ページレイアウトや Dynamic Forms の必須設定は UI 経由のみに適用され API / Data Loader 更新を止められません。"
    },
    {
      id: "sc-sf-admin-record-types-process",
      termId: "sw-salesforce-sales-cloud",
      examCodes: ["salesforce-admin", "salesforce-sales-consultant"],
      domain: "オブジェクト管理・ビジネスプロセス",
      prompt: "自社には「新規直販」と「パートナー更新」の 2 つの営業ラインがあり、商談のフェーズ選択肢と画面に表示する項目構成をそれぞれの営業ラインごとに変えたい。Salesforce 標準機能で実現する正しい手順はどれか。",
      choices: [
        "2 つのセールスプロセス（Sales Process）を作成して使用フェーズを定義し、それぞれに紐づく 2 つの商談レコードタイプとページレイアウトを割り当てる",
        "商談のフェーズ選択リストに連動項目（項目連動関係）を設定し、ユーザープロファイルを制御項目としてフェーズを絞り込む",
        "商談カスタムオブジェクトを 2 つ新規作成し、標準商談オブジェクトは廃止する",
        "プロファイルごとにフェーズ選択リストの項目レベルセキュリティを個別設定する"
      ],
      correct: 0,
      explanation: "商談のフェーズ（Stage）は特殊な標準選択リストであり、レコードタイプで直接値を選ぶのではなく、まず「セールスプロセス（Sales Process）」で使用するフェーズ値を定義し、それをレコードタイプへ紐づけます（ケースはサポートプロセス、リードはリードプロセス）。ページレイアウトはレコードタイプ×プロファイルで割り当て可能です。"
    },
    {
      id: "sc-sf-admin-import-wizard-vs-loader",
      termId: "data-quality",
      examCodes: ["salesforce-admin"],
      domain: "データ管理・インポート",
      prompt: "外部マーケティングシステムから毎月 12 万件の商談（Opportunity）データを夜間スケジュールで自動インポート・更新（Upsert）し、さらに処理結果をログファイルとして保存したい。選択すべき Salesforce 標準ツールはどれか。",
      choices: [
        "データインポートウィザード（Data Import Wizard）",
        "データローダ（Data Loader）のコマンドラインインターフェース（CLI）",
        "レポートのエクスポートと一括編集（Inline Editing）",
        "データエクスポートサービス（Weekly Export Service）"
      ],
      correct: 1,
      explanation: "データインポートウィザードは最大 5 万件までのブラウザ手動操作向けで、商談（Opportunity）オブジェクト自体をサポートしていません。5 万件超（最大 500 万件）・商談を含む全標準／カスタムオブジェクト対応・コマンドライン（CLI）による夜間自動スケジュール実行には Data Loader が必要です。"
    },
    {
      id: "sc-sf-admin-dynamic-dashboard",
      termId: "sw-salesforce-reports-dashboards",
      examCodes: ["salesforce-admin", "salesforce-sales-consultant"],
      domain: "レポート・ダッシュボード",
      prompt: "営業部のマネージャー 20 名が共通の「チーム売上進捗ダッシュボード」を開くとき、各マネージャーには自分のロール階層配下の部下が所有する商談データだけを集計して表示させたい。マネージャーごとに 20 個のダッシュボードを複製せずに実現する設定はどれか。",
      choices: [
        "ダッシュボードの［次のユーザーとしてダッシュボードを表示］を「ダッシュボード閲覧者（ログインユーザー）」に設定し、元レポートの表示範囲を「私のチームの商談」にする",
        "［次のユーザーとしてダッシュボードを表示］を「システム管理者」に固定し、ダッシュボードフォルダを全員へ共有する",
        "レポートタイプを結合レポート（Joined Report）に変更すれば閲覧者ごとに自動でデータが絞り込まれる",
        "各マネージャーに「すべてのデータの参照」権限を付与し、ダッシュボードフィルタを手動選択させる"
      ],
      correct: 0,
      explanation: "動的ダッシュボード（［ダッシュボード閲覧者］として実行）を使うと、ダッシュボードを開いた本人の共有設定・ロール階層権限でソースレポートが実行されます。ソースレポート側を「私のチームの商談」にすることで、1 つのダッシュボードで各マネージャー配下の数値だけを安全に表示できます。実行ユーザーを管理者に固定すると全社データが見えてしまいます。"
    },
    {
      id: "sc-sf-admin-before-vs-after-flow",
      termId: "sw-salesforce-flow",
      examCodes: ["salesforce-admin", "salesforce-app-builder"],
      domain: "フロー・プロセス自動化",
      prompt: "商談レコードが保存される際、「金額が 500 万円以上かつ種別が新規の場合に、同じ商談レコード上のカスタム項目『承認レベル』を『部長承認』へ自動設定する」処理だけを高速かつ効率的に実装したい。Record-Triggered Flow で選択すべき最適化モードはどれか。",
      choices: [
        "アクションと関連レコード（保存後フロー / After-Save Flow）を選び、最後に［レコードを更新］要素でトリガレコードを再更新する",
        "高速項目更新（保存前フロー / Before-Save Flow）を選び、［割り当て］またはトリガレコード更新でデータベース保存前に項目値を設定する",
        "スケジュールトリガフロー（Schedule-Triggered Flow）で 1 時間ごとに全商談をスキャンして更新する",
        "画面フロー（Screen Flow）を作成し、保存後に営業担当者がボタンを押して項目を更新する"
      ],
      correct: 1,
      explanation: "トリガとなった「同一レコードの項目値」を更新するだけであれば、保存前フロー（高速項目更新 / Fast Field Updates）が最適です。レコードが DB に書き込まれる前にメモリ上で値を変更するため追加の DML 発行が不要で、保存後フロー（After-Save）より最大 10 倍高速かつ再帰トリガのリスクも抑えられます。関連レコード作成やメール送信が必要な場合のみ保存後フローを使います。"
    },
    {
      id: "sc-sf-admin-approval-process",
      termId: "sw-salesforce-platform",
      examCodes: ["salesforce-admin", "salesforce-app-builder"],
      domain: "承認プロセス・業務統制",
      prompt: "商談で 20% 以上の値引を申請する際、「申請中は営業担当者が商談金額や値引率を編集できないようレコードをロックし、営業部長が承認したらステータスを『承認済』に自動更新してロックを維持、却下されたらロックを解除して営業担当者へ通知する」仕組みを宣言的に構築したい。最適な標準機能はどれか。",
      choices: [
        "入力規則（Validation Rule）とメールアラートのみを組み合わせて実装する",
        "標準の承認プロセス（Approval Process）を構成し、レコードのロック設定・申請時アクション・最終承認時／最終却下時アクションを定義する",
        "エスカレーションルール（Escalation Rule）を商談オブジェクトに設定する",
        "条件に基づく共有ルールで申請中だけ商談を「参照のみ」へ変更する"
      ],
      correct: 1,
      explanation: "承認申請中のレコードロック・承認者指定（上長階層やキュー）・承認／却下後の自動項目更新とロック制御を一貫して宣言的に実装できるのは「承認プロセス（Approval Process）」です。エスカレーションルールはケース専用であり、共有ルールはレコード所有者の編集権限を制限できません。"
    },

    // =========================================================================
    // 2. Salesforce Platform App Builder（10問）
    // =========================================================================
    {
      id: "sc-sf-appbuilder-md-vs-lookup",
      termId: "referential-integrity",
      examCodes: ["salesforce-app-builder", "salesforce-admin"],
      domain: "データモデリング",
      prompt: "カスタムオブジェクト「請求明細（子）」から「請求書（親）」へ既存の参照関係（Lookup）が張られているが、親の請求書上で子レコードの合計金額を集計する積み上げ集計項目（Roll-Up Summary）を作成する必要が生じた。参照関係を主従関係（Master-Detail）へ変換しようとしたが変換できない。最も考えられる原因と正しい対処手順はどれか。",
      choices: [
        "標準の参照関係から主従関係への変換機能は Salesforce に存在しないため、必ず新しいカスタムオブジェクトを作り直す必要がある",
        "一部の「請求明細」レコードで親の「請求書」参照項目が空白（NULL）になっているため、すべての既存子レコードに有効な親レコードを設定してから主従関係へ変換する",
        "「請求書」オブジェクトの OWD が「非公開」になっていると主従関係へ変換できないため、OWD を「公開/参照・更新可能」へ変更する",
        "主従関係では積み上げ集計項目を作成できないため、参照関係のままクロスオブジェクト数式で合計を計算する"
      ],
      correct: 1,
      explanation: "主従関係（Master-Detail）ではすべての子レコードに必ず親レコードが存在する必要があります。そのため既存の参照関係（Lookup）を主従関係へ変換するには、既存の子レコード全件の参照項目に値が入力されていることが前提条件です。またクロスオブジェクト数式は子→親の参照用であり、親側で複数子の合計を算出することはできません。"
    },
    {
      id: "sc-sf-appbuilder-junction-object",
      termId: "cardinality",
      examCodes: ["salesforce-app-builder"],
      domain: "データモデリング・多対多",
      prompt: "研修管理アプリで、「受講者（カスタムオブジェクト）」は複数の「講座（カスタムオブジェクト）」に申し込むことができ、1 つの「講座」にも複数の「受講者」が参加する多対多（Many-to-Many）の関係を表現したい。また、受講者または講座のどちらが削除されても申込レコードが連動削除され、両方の親から参加件数を積み上げ集計できるようにしたい。正しい設計はどれか。",
      choices: [
        "「受講者」と「講座」の双方に相手への参照関係（Lookup）項目を 1 つずつ作成する",
        "「受講者」に複数選択リスト項目を作成して受講講座名を格納する",
        "中間となる連結オブジェクト（Junction Object：「受講申込」）を作成し、「受講者」と「講座」の双方に対する 2 つの主従関係（Master-Detail）項目を定義する",
        "「受講申込」オブジェクトを作成し、「受講者」へ参照関係、「講座」へ主従関係を 1 つずつ作成する"
      ],
      correct: 2,
      explanation: "Salesforce で多対多リレーションを構築し、双方の親での積み上げ集計やカスケード削除を実現する標準パターンは「連結オブジェクト（Junction Object）」に 2 つの主従関係を作成することです。なお最初に作成した主従関係がプライマリ主となり、連結オブジェクトのルック＆フィールや所有権・共有を継承します。"
    },
    {
      id: "sc-sf-appbuilder-external-id-upsert",
      termId: "foreign-key",
      examCodes: ["salesforce-app-builder", "salesforce-admin"],
      domain: "外部連携・データ管理",
      prompt: "基幹 ERP システムから毎晩、製品マスタの CSV を Data Loader で Salesforce のカスタムオブジェクトへ同期している。新規製品は作成し、既存製品は重複作成せず更新したいが、ERP 側には Salesforce の 18 桁レコード ID が保存されていない。最も適切なデータ設計と同期手法はどれか。",
      choices: [
        "製品名（Name）の標準項目を使って Data Loader の Insert を毎回実行し、重複ルールで弾く",
        "カスタム項目「ERP製品コード」を作成して「外部 ID（External ID）」および「ユニーク（Unique）」属性を有効にし、Data Loader の Upsert 操作の照合キーとして指定する",
        "毎回 Salesforce 側の全製品レコードを削除してから Insert で全件再投入する",
        "テキストエリア（ロング）項目に ERP 製品コードを保存し、外部 ID として設定する"
      ],
      correct: 1,
      explanation: "外部システムの業務キーを「外部 ID（External ID）」かつ「ユニーク（一意）」項目（テキスト／数値／メール型）として定義すると、Data Loader や API の Upsert 操作で Salesforce ID なしに既存レコードを照合・更新し、未登録分だけを新規作成できます。テキストエリア（ロング）は外部 ID に設定できません。"
    },
    {
      id: "sc-sf-appbuilder-schema-builder",
      termId: "er-diagram",
      examCodes: ["salesforce-app-builder"],
      domain: "データモデリング・Schema Builder",
      prompt: "App Builder がスキーマビルダー（Schema Builder）を使用して新しいカスタムオブジェクト「点検履歴」と 8 個のカスタム項目、および取引先への参照関係を素早く作成した。直後にユーザーが取引先の関連リストや「点検履歴」レコード画面を開いたところ、作成した 8 個のカスタム項目がページ上に一切表示されない。原因として正しいものはどれか。",
      choices: [
        "スキーマビルダーで作成した項目は自動的に「非表示」ステータスになるため、再作成が必要である",
        "スキーマビルダーで項目を作成してもページレイアウトへは自動追加されないため、オブジェクトマネージャからページレイアウト（または Dynamic Forms）へ手動配置する必要がある",
        "スキーマビルダーではカスタム項目を最大 5 個までしか有効化できない制限がある",
        "スキーマビルダーで作成したオブジェクトは本番環境でしか画面表示できない"
      ],
      correct: 1,
      explanation: "Schema Builder はオブジェクトやリレーションを視覚的に素早く一括作成できる一方、作成したカスタム項目をページレイアウトへ自動配置しないという有名な仕様（試験頻出ポイント）があります。作成後にページレイアウトまたは Lightning App Builder（Dynamic Forms）へ配置する必要があります。"
    },
    {
      id: "sc-sf-appbuilder-rollup-limitation",
      termId: "sw-salesforce-flow",
      examCodes: ["salesforce-app-builder"],
      domain: "ビジネスロジック・集計設計",
      prompt: "取引先（親）とカスタムオブジェクト「保守契約（子）」は参照関係（Lookup）で結ばれており、保守契約には所有者や共有設定を独立して持たせる要件があるため主従関係へは変更できない。この制約のもとで、各取引先に紐づく「有効な保守契約の合計金額」を取引先レコードのカスタム項目に自動集計し、レポートでも集計値を使えるようにしたい。最も適切な宣言的実装はどれか。",
      choices: [
        "取引先オブジェクトに積み上げ集計項目（Roll-Up Summary）を作成する",
        "取引先オブジェクトにクロスオブジェクト数式項目を作成し、子レコードの金額を `SUM()` で合算する",
        "保守契約の作成・更新・削除をトリガとする Record-Triggered Flow を構築し、関連する有効な保守契約を取得・合計して親取引先のカスタム通貨項目を更新する",
        "取引先のレポートにサマリー数式を追加すれば、取引先レコードの項目値自体も自動更新される"
      ],
      correct: 2,
      explanation: "積み上げ集計項目（Roll-Up Summary）は主従関係（Master-Detail）でのみ利用可能であり（一部標準オブジェクトの例外を除く）、参照関係（Lookup）のカスタムオブジェクト間では作成できません。参照関係のまま親項目へ集計値を自動保持しレポートでも活用するには、Record-Triggered Flow（作成・更新時および削除時）で子レコードを集計して親を更新する設計が宣言的ベストプラクティスです。"
    },
    {
      id: "sc-sf-appbuilder-cross-object-formula",
      termId: "sw-salesforce-platform",
      examCodes: ["salesforce-app-builder", "salesforce-admin"],
      domain: "ビジネスロジック・数式",
      prompt: "サポート担当者がケースレコードを閲覧する際、親である取引先の「重要度（Account.Rating）」と「保守ランク（Account.Support_Tier__c）」を常に最新状態でケース画面やケースレポートに表示したい。取引先側で値が変更された瞬間にケース側にも即時反映され、余計なストレージや自動化メンテナンスを避けられる最も適切な実装はどれか。",
      choices: [
        "ケースにクロスオブジェクト数式（Cross-Object Formula）項目を作成し、親取引先の項目値を動的に参照表示する",
        "取引先更新時に全関連ケースのコピー項目を上書きする Record-Triggered Flow を構築する",
        "取引先とケースを主従関係に変更して積み上げ集計項目を作成する",
        "ケース作成時のみ親の値をコピーするデフォルト値数式を設定する"
      ],
      correct: 0,
      explanation: "クロスオブジェクト数式（例：`TEXT(Account.Rating)`）はレコード参照時に親オブジェクトの値をリアルタイム計算して表示するため、親の値が変更された瞬間に全子レコードおよびレポートに反映され、データ重複や更新フローのメンテナンスも不要です。デフォルト値数式は新規作成時にしか評価されず、親更新に追従しません。"
    },
    {
      id: "sc-sf-appbuilder-custom-permission-vr",
      termId: "sw-salesforce-permission-sets",
      examCodes: ["salesforce-app-builder", "salesforce-admin"],
      domain: "入力規則・権限設計ベストプラクティス",
      prompt: "一度「成立（Closed Won）」になった商談の金額は原則変更禁止にしたいが、今後「営業管理部の承認権限を持つ特定ユーザー」に限り例外的に修正を許可したい。将来的に例外ユーザーが増えても入力規則自体を毎回書き換えずに済む、最も保守性の高い設計はどれか。",
      choices: [
        "入力規則内で例外対象ユーザーの `$User.Id` や `$User.Username` を直接ハードコードして除外する",
        "カスタム権限（Custom Permission）を作成して権限セット経由で対象ユーザーへ付与し、入力規則で `NOT($Permission.Edit_Closed_Won_Amount)` を条件に含める",
        "例外ユーザー全員にシステム管理者プロファイルを割り当てて入力規則を回避させる",
        "入力規則は使わず、金額項目をページレイアウト上で全員参照のみにする"
      ],
      correct: 1,
      explanation: "入力規則やフローの例外制御にカスタム権限（Custom Permission）＋権限セットを用いると、ルール式にプロファイル名やユーザー ID をハードコードせずに済み、権限セットの割り当てだけで柔軟に例外対象を追加・剥奪できます。なおシステム管理者プロファイルであっても通常の入力規則はバイパスされません。"
    },
    {
      id: "sc-sf-appbuilder-dynamic-forms",
      termId: "sw-salesforce-app-builder",
      examCodes: ["salesforce-app-builder", "salesforce-admin"],
      domain: "Lightning App Builder・UI設計",
      prompt: "カスタムオブジェクト「案件申請」のレコードページには 40 個の項目があり画面が縦長で見づらい。今回「申請種別が『海外案件』のときだけ『為替・輸出管理』セクションを表示し、さらに承認者権限を持つユーザーにだけ『最終決裁メモ』項目を表示する」ようにしたい。レコードタイプやページレイアウトを増やさずに実現する最適な機能はどれか。",
      choices: [
        "プロファイル × 申請種別ごとに 6 種類のレコードタイプとページレイアウトを新規作成する",
        "Lightning App Builder の動的フォーム（Dynamic Forms）を有効化し、項目セクションと個別項目それぞれにコンポーネント表示条件（Component Visibility）を設定する",
        "Visualforce ページと Apex コントローラで画面全体をスクラッチ実装する",
        "コンパクトレイアウト（Compact Layout）に条件付きセクションを追加する"
      ],
      correct: 1,
      explanation: "Lightning App Builder の動的フォーム（Dynamic Forms）を使えば、従来のページレイアウト単体では不可能だった「項目単位・セクション単位の動的な表示条件（レコード項目値、ユーザー権限、デバイス種別など）」をノーコードで設定でき、レコードタイプやページレイアウトの乱立を防げます。"
    },
    {
      id: "sc-sf-appbuilder-quick-action",
      termId: "sw-salesforce-app-builder",
      examCodes: ["salesforce-app-builder"],
      domain: "Lightning UI・アクション設計",
      prompt: "営業担当者がモバイルアプリ（Salesforce Mobile）で取引先レコードを見ながら、わずか数タップで関連する新規「訪問記録（カスタムオブジェクト）」を作成できるようにしたい。その際、親の取引先 ID と取引先の住所を自動で初期入力（事前定義値）し、不要な項目を省いた専用フォームを出したい。最適な機能はどれか。",
      choices: [
        "グローバルアクション（Global Action）を作成して事前定義項目値に親取引先の項目を設定する",
        "取引先オブジェクトにオブジェクト固有のクイックアクション（Object-Specific Quick Action：レコードの作成）を作成し、アクションレイアウトを最小項目に絞って事前定義項目値を設定する",
        "取引先のページレイアウトにカスタムリンクを追加し、新規作成画面の URL パラメータを手動で組み立てる",
        "新しいレコードタイプを作成し、全ユーザーに強制割り当てする"
      ],
      correct: 1,
      explanation: "オブジェクト固有のクイックアクション（レコードの作成）は親レコードのコンテキストを自動的に引き継げるため、関連オブジェクト作成時に親レコードの項目値を事前定義項目値（Predefined Field Values）として自動セットでき、モバイルでも最小項目で素早く入力できます。グローバルアクションは特定レコードに紐づかないため親レコード項目を参照できません。"
    },
    {
      id: "sc-sf-appbuilder-sandbox-types",
      termId: "sw-salesforce-sandbox-changesets",
      examCodes: ["salesforce-app-builder", "salesforce-admin", "salesforce-developer"],
      domain: "アプリケーションリリース・環境管理",
      prompt: "大規模な業務アプリ改修で、(1) 業務担当者による受け入れテスト（UAT）用に本番の一部サンプルデータを含み週 1 回（5 日間隔）更新できる環境と、(2) リリース直前の全データ規模での性能・負荷テストを行う本番完全コピー環境の 2 つを整備したい。それぞれ選択すべき Sandbox 種別の組み合わせはどれか。",
      choices: [
        "(1) Developer Pro Sandbox ／ (2) Partial Copy Sandbox",
        "(1) Developer Sandbox ／ (2) Developer Pro Sandbox",
        "(1) Partial Copy Sandbox（Sandbox テンプレート使用、更新間隔 5 日） ／ (2) Full Sandbox（本番データ全コピー、更新間隔 29 日）",
        "(1) Scratch Org ／ (2) Developer Sandbox"
      ],
      correct: 2,
      explanation: "Partial Copy Sandbox は Sandbox テンプレートで選んだオブジェクトのサンプルデータ（最大 5 GB）を含み 5 日ごとに更新できるため UAT に最適です。Full Sandbox は本番データ・メタデータを丸ごと複製でき負荷試験・ステージングに最適ですが更新間隔は 29 日です。Developer / Developer Pro には本番レコードデータはコピーされません。"
    },

    // =========================================================================
    // 3. Salesforce Platform Developer（10問）
    // =========================================================================
    {
      id: "sc-sf-dev-sharing-keywords",
      termId: "sw-salesforce-apex",
      examCodes: ["salesforce-developer"],
      domain: "Apex・セキュリティと共有",
      prompt: "複数のコントローラやバッチ処理から共通して呼び出される Apex サービスクラス `OpportunityService` を設計している。通常は呼び出し元クラスの共有ルール設定（`with sharing` / `without sharing`）をそのまま引き継ぎたいが、万一 Lightning コンポーネントや Visualforce から直接呼び出された場合でも安全側（共有ルール適用）で動作させたい。クラス宣言に指定すべきキーワードはどれか。",
      choices: [
        "共有キーワードを省略する（デフォルト宣言）",
        "`without sharing` を宣言し、SOQL ごとに手動で所有者 ID を判定する",
        "`inherited sharing` を宣言する",
        "`global` アクセス修飾子を付ければ共有ルールが自動適用される"
      ],
      correct: 2,
      explanation: "`inherited sharing` を指定すると、呼び出し元が `with sharing` なら共有適用、`without sharing` なら共有バイパスと柔軟に引き継ぎつつ、エントリポイント（Aura/LWC コンポーネント、VF、REST サービス等）から直接実行された場合は安全側の `with sharing` として動作します。共有キーワードを省略した場合、直接実行時はシステムコンテキスト（共有無視）となるためセキュリティリスクになります。"
    },
    {
      id: "sc-sf-dev-order-of-execution",
      termId: "database-trigger",
      examCodes: ["salesforce-developer"],
      domain: "実行順序・Apex トリガ設計",
      prompt: "`Opportunity` レコードが更新された際、同一レコード上のカスタム項目 `Risk_Score__c` を計算して設定するロジックを Apex トリガで実装したい。余計な DML 発行やトリガの再帰実行を防ぎ、かつカスタム入力規則（Validation Rule）の評価前に値を確定させるための最適なトリガイベントはどれか。",
      choices: [
        "`before insert, before update` トリガ内で `Trigger.new` の項目を直接書き換え、明示的な `update` DML は発行しない",
        "`after update` トリガ内で `Trigger.new` を更新し、`update Trigger.new;` を実行する",
        "`after insert, after update` トリガ内で `@future` メソッドを呼び出して同一レコードを更新する",
        "`before update` トリガ内で必ず `update Trigger.new;` を呼び出して値を確定させる"
      ],
      correct: 0,
      explanation: "Salesforce の保存実行順序では、Before トリガはシステム／カスタム入力規則および DB 保存の前に実行されます。`before insert / before update` で `Trigger.new` の項目を変更すれば追加の DML 不要で保存され、入力規則の評価にも間に合います。`before` トリガ内で `Trigger.new` に対して DML を行うと例外が発生し、`after` トリガで自レコードを再更新すると余計な DML と再帰を招きます。"
    },
    {
      id: "sc-sf-dev-recursion-bulk",
      termId: "sw-salesforce-apex",
      examCodes: ["salesforce-developer"],
      domain: "トリガ再帰制御・バルク処理",
      prompt: "開発者がトリガの無限再帰を防ぐために `public static Boolean isExecuted = false;` という静的フラグを使い、1 回実行したら `true` にして後続処理をすべてスキップする実装を書いた。ところが Data Loader で 400 件の取引先を一括更新したところ、最初の 200 件しか処理されず残りの 200 件がスキップされる不具合が発生した。原因と正しい修正方法はどれか。",
      choices: [
        "Data Loader は 1 トランザクションあたり 200 件までしか更新できない仕様のため、トリガではなく Data Loader の問題である",
        "1 トランザクション内で 400 件は 200 件ずつの 2 チャンクに分けてトリガが呼ばれるが、static 変数は同一トランザクション内で保持されるため 2 チャンク目がスキップされた。単純な Boolean ではなく `Set<Id>` で処理済みレコード ID を管理するか、`Trigger.oldMap` で対象項目の変化有無を判定する",
        "`isExecuted` に `transient` キーワードを付ければチャンクごとに自動で `false` へ初期化される",
        "トリガの冒頭で `isExecuted = false;` を毎回リセットすれば再帰もチャンク問題も解決する"
      ],
      correct: 1,
      explanation: "400 件の一括 DML は同一トランザクション内で 200 件×2 回のトリガチャンクとして実行されます。Apex の static 変数はトランザクション終了まで生存するため、単純な Boolean フラグだと 2 回目の 200 件がすべて弾かれてしまいます。処理済みレコード ID を `static Set<Id>` で追跡するか、`Trigger.oldMap` と比較して実際に値が変わったレコードだけ処理するのが正しい設計です。"
    },
    {
      id: "sc-sf-dev-async-apex",
      termId: "sw-salesforce-apex",
      examCodes: ["salesforce-developer"],
      domain: "非同期 Apex 選定",
      prompt: "商談がクローズされたタイミングで、複雑なカスタムオブジェクト配列（sObject リスト）と外部計算パラメータを引数として渡し、外部 ERP の REST API をコールアウトしたあと、その結果に応じて後続の非同期ジョブを連鎖（チェイン）実行し、ジョブ ID で実行状況を監視したい。最適な非同期 Apex 機能はどれか。",
      choices: [
        "`@future(callout=true)` メソッド",
        "`Queueable` インターフェース（`Database.AllowsCallouts` を実装）",
        "`Database.Batchable` を必ず 1 件ずつ実行する構成",
        "`Schedulable` インターフェースを 1 分ごとに起動する構成"
      ],
      correct: 1,
      explanation: "`Queueable` Apex は sObject やカスタムクラスなどの非プリミティブ型を引数に取れ、`System.enqueueJob()` でジョブ ID を取得して監視でき、さらにジョブ内から次の Queueable ジョブをチェインできます。`@future` はプリミティブ型（またはそのコレクション）しか引数に取れず、ジョブ ID も返さず、`@future` から別の `@future` を呼べません。"
    },
    {
      id: "sc-sf-dev-mixed-dml",
      termId: "unit-testing",
      examCodes: ["salesforce-developer"],
      domain: "Apex テスト・Mixed DML",
      prompt: "Apex テストクラス内で、テスト用 `User`（設定オブジェクト）を挿入した直後にテスト用 `Account`（非設定オブジェクト）を挿入したところ、`MIXED_DML_OPERATION` 例外が発生してテストが失敗した。原因と正しい回避方法はどれか。",
      choices: [
        "`Account` はテストクラス内で挿入できないため `@isTest(SeeAllData=true)` で本番データを参照する",
        "設定オブジェクト（User 等）と非設定オブジェクト（Account 等）の DML を同一コンテキストで混在させられない制限のため、テスト内で `System.runAs(runningUser)` ブロックを使って DML コンテキストを分離する（本番コードでは非同期処理で分離）",
        "`Database.insert(acc, false)` に書き換えれば `MIXED_DML_OPERATION` は無視されて正常挿入される",
        "`User` の挿入直前に `Test.startTest()` を置けば同一コンテキストでも例外が出なくなる"
      ],
      correct: 1,
      explanation: "Salesforce ではセキュリティ権限の再計算整合性を保つため、同一トランザクション内で設定オブジェクト（User、Group、PermissionSetAssignment 等）と通常オブジェクト（Account、Opportunity 等）の DML を混在させると `MIXED_DML_OPERATION` 例外が発生します。テストコードでは `System.runAs` ブロックで分離し、本番処理では Queueable / `@future` で別トランザクションに分離します。"
    },
    {
      id: "sc-sf-dev-partial-dml",
      termId: "sw-salesforce-apex",
      examCodes: ["salesforce-developer"],
      domain: "DML・エラーハンドリング",
      prompt: "外部連携で受信した 150 件の `Contact` リストを Apex で一括登録する際、10 件に必須項目不足や入力規則違反があっても、正常な 140 件は確実に保存し、失敗した 10 件のエラー詳細だけをカスタムログオブジェクトへ記録したい。正しい DML 実装方法はどれか。",
      choices: [
        "`insert contacts;` を `try-catch (DmlException e)` で囲めば、エラーになった 10 件以外の 140 件は自動でコミットされる",
        "`Database.SaveResult[] results = Database.insert(contacts, false);` を実行し、各 `SaveResult` の `isSuccess()` と `getErrors()` を検査して失敗分をログ記録する",
        "`for` ループ内で 1 件ずつ `insert c;` を `try-catch` 付きで実行する",
        "`Database.insert(contacts, true);` を実行して部分成功を有効化する"
      ],
      correct: 1,
      explanation: "通常の `insert contacts;`（および第 2 引数 `allOrNone = true` の `Database.insert`）は 1 件でも失敗するとリスト全体がロールバックされます。部分成功を許可しつつ 1 回の DML でバルク処理するには `Database.insert(contacts, false)` を使い、戻り値の `Database.SaveResult` 配列から失敗レコードとエラーメッセージを取得します。ループ内 DML はガバナ制限（150 回上限）に抵触するアンチパターンです。"
    },
    {
      id: "sc-sf-dev-soql-user-mode",
      termId: "sw-salesforce-soql-sosl",
      examCodes: ["salesforce-developer"],
      domain: "SOQL / SOSL・CRUD / FLS セキュリティ",
      prompt: "LWC から呼び出される Apex メソッドで、ログインユーザー自身が閲覧権限を持つ項目・レコードだけを厳密にチェックし、オブジェクト権限（CRUD）・項目レベルセキュリティ（FLS）・共有ルールすべてを尊重して取引先レコードを照会・更新したい。モダンな Apex の推奨実装はどれか。",
      choices: [
        "クラスに `with sharing` を付ければ CRUD と FLS も自動的にすべて強制されるため追加記述は不要である",
        "SOQL に `WITH USER_MODE` を指定し、DML にも `as user`（例：`update as user accList;`）を使用して、オブジェクト・項目権限および共有設定をユーザーモードで実行する",
        "SOSL の `FIND` 句へ書き換えれば常に FLS が無視されず全件安全に更新できる",
        "`without sharing` を宣言したうえで SOQL の `WHERE OwnerId = :UserInfo.getUserId()` だけを追加する"
      ],
      correct: 1,
      explanation: "`with sharing` はレコード共有ルールのみを強制し、オブジェクト権限（CRUD）や項目レベルセキュリティ（FLS）は強制しません。SOQL の `WITH USER_MODE` と DML の `as user`（または `Database.queryWithBinds(..., AccessLevel.USER_MODE)` / `Security.stripInaccessible()`）を用いることで、CRUD・FLS・共有設定を一貫してユーザー権限で強制できます。"
    },
    {
      id: "sc-sf-dev-lwc-wire-vs-imperative",
      termId: "sw-salesforce-lwc",
      examCodes: ["salesforce-developer", "salesforce-app-builder"],
      domain: "Lightning Web Components (LWC)",
      prompt: "LWC で「承認ボタン」をクリックしたときに Apex メソッドを呼び出して対象レコードのステータスを更新（DML 実行）したい。ところが開発者がその Apex メソッドに `@AuraEnabled(cacheable=true)` を付けて `@wire` で呼び出そうとしたところエラーになった。原因と正しい実装はどれか。",
      choices: [
        "`@wire` は読み取り専用のキャッシュ可能メソッド（`cacheable=true`）向けであり DML を実行できない。Apex 側から `cacheable=true` を外し、ボタンのクリックハンドラから命令的（Imperative）に Promise として Apex メソッドを呼び出す",
        "`@wire` で DML を実行するには `@AuraEnabled(cacheable=true, dml=true)` と属性を追加すればよい",
        "LWC からは Apex で DML を実行できないため、必ず Visualforce ページを iframe で埋め込む",
        "ボタンクリック時に `window.location.reload()` を呼べば `@wire` のまま DML が成功する"
      ],
      correct: 0,
      explanation: "`@wire` アダプタと `@AuraEnabled(cacheable=true)` はリアクティブなデータ読み取りとクライアントキャッシュ専用であり、メソッド内で DML を行うと実行時エラーになります。ボタン押下などのユーザー操作による更新処理は、`cacheable=true` を付けない Apex メソッドを JS から命令的（Imperative）に `async/await` または `.then()` で呼び出し、必要に応じて `refreshApex` や `notifyRecordUpdateAvailable` で画面を同期します。"
    },
    {
      id: "sc-sf-dev-lwc-communication",
      termId: "sw-salesforce-lwc",
      examCodes: ["salesforce-developer"],
      domain: "LWC コンポーネント間通信",
      prompt: "同一の Lightning アプリケーションページ上に、親子関係のない 2 つの独立した LWC（「フィルターパネル」と「売上チャート」）が別々のリージョンに配置されている。フィルターパネルで期間を変更したとき、売上チャートをリアルタイムに再描画させたい。Salesforce 標準の推奨通信手段はどれか。",
      choices: [
        "子コンポーネントから親への `@api` プロパティ書き換え",
        "DOM ツリーをさかのぼる通常の `CustomEvent`（`bubbles: false`）",
        "Lightning Message Service（LMS）のメッセージチャネルを定義し、フィルターパネルが `publish()`、売上チャートが `subscribe()` する",
        "ブラウザの `localStorage` に値を書き込み、1 秒ごとの `setInterval` でポーリングする"
      ],
      correct: 2,
      explanation: "LWC の通信は、親→子が `@api` プロパティ／メソッド、子→親が `CustomEvent`、そして DOM 階層上で無関係なコンポーネント間（LWC 同士だけでなく Aura・Visualforce 間も含む）の疎結合通信には Lightning Message Service（LMS）を使用するのが標準ベストプラクティスです。"
    },
    {
      id: "sc-sf-dev-test-callout-async",
      termId: "mock-stub-spy-fake",
      examCodes: ["salesforce-developer"],
      domain: "Apex テスト・コールアウト＆非同期",
      prompt: "Queueable Apex の内部から外部 REST API へ HTTP コールアウトを行い、レスポンス JSON をもとに取引先項目を更新するクラスに対する単体テストを作成したい。テスト実行を成功させ、非同期処理の結果を正しくアサーションするために必須となる組み合わせはどれか。",
      choices: [
        "`@isTest(SeeAllData=true)` を付与して本番の外部エンドポイントへ実際に接続テストする",
        "`HttpCalloutMock` 実装クラスを `Test.setMock(HttpCalloutMock.class, ...)` で登録し、`Test.startTest()` と `Test.stopTest()` の間で `System.enqueueJob()` を呼び出し、`Test.stopTest()` の直後に更新結果を `Assert.areEqual` で検証する",
        "`Test.isRunningTest()` でコールアウトと更新処理を丸ごとスキップし、ダミー変数を代入してカバレッジだけ 75% を超えさせる",
        "`Test.stopTest()` の内側にアサーションを書けば非同期ジョブの完了を自動で待機する"
      ],
      correct: 1,
      explanation: "Apex テストでは実際の外部 HTTP 通信は禁止されているため `HttpCalloutMock`（または `StaticResourceCalloutMock`）と `Test.setMock` が必須です。さらに非同期 Apex（Queueable / Batch / Future）は `Test.stopTest()` が呼ばれた時点で同期的に完了するため、必ず `Test.startTest()`〜`Test.stopTest()` 内でジョブ投入し、`Test.stopTest()` の「後」で DB 結果を検証します。"
    },

    // =========================================================================
    // 4. Salesforce Agentforce Sales Consultant（10問）
    // =========================================================================
    {
      id: "sc-sf-sales-lead-mapping",
      termId: "sw-salesforce-sales-cloud",
      examCodes: ["salesforce-sales-consultant", "salesforce-admin"],
      domain: "リード管理・取引開始設計",
      prompt: "B2B 企業が Web フォーム経由のリード（Lead）にカスタム項目「導入予定時期」と「想定予算」を保持している。営業担当者がリードを取引開始（Convert）した際、これらの値を新規作成される商談（Opportunity）の対応するカスタム項目へ自動的に引き継ぎたい。設定すべき箇所はどれか。",
      choices: [
        "リードのオブジェクトマネージャにある［項目とリレーション］から［リードの項目の対応付け（Map Lead Fields）］で、商談の同一データ型のカスタム項目へマッピングする",
        "リードと商談の項目 API 参照名を同じにすれば設定なしで自動コピーされる",
        "リードの割り当てルール（Lead Assignment Rule）に項目コピー先を設定する",
        "取引開始時に商談は自動作成されないため、必ず Screen Flow で商談を手動作成させる"
      ],
      correct: 0,
      explanation: "リードのカスタム項目は取引開始（Convert）時に自動引き継ぎされません。リードオブジェクトの［リードの項目の対応付け（Map Lead Fields）］で、取引先・取引先責任者・商談の互換データ型カスタム項目へマッピングを設定する必要があります。リード割り当てルールはリードの所有者／キュー振り分け専用です。"
    },
    {
      id: "sc-sf-sales-campaign-influence",
      termId: "marketing-automation-lead-scoring",
      examCodes: ["salesforce-sales-consultant"],
      domain: "マーケティング連携・ROI 分析",
      prompt: "マーケティング部門が「展示会」「ウェビナー」「メルマガ」の複数施策を実施しており、1 つの大型商談の受注に対してこれら複数キャンペーンがどれだけ貢献したかを多角的に配分・レポートしたい。営業担当者が商談に必ず紐づけておくべき関連レコードと、有効化すべき標準機能の組み合わせはどれか。",
      choices: [
        "商談の「主キャンペーンソース」項目だけに全キャンペーン名をカンマ区切りで入力する",
        "商談に「取引先責任者の役割（Opportunity Contact Roles）」を登録し、カスタマイズ可能なキャンペーンインフルエンス（Customizable Campaign Influence）を有効化する",
        "キャンペーンメンバーを商談へ直接ルックアップ紐づけする",
        "リードを取引開始せずにキャンペーンの下にぶら下げたまま売上集計する"
      ],
      correct: 1,
      explanation: "商談の「主キャンペーンソース」は 1 件のキャンペーンしか紐づけられません。複数のキャンペーン貢献度（初回接触・均等配分・最終接触など）を計測するには、商談に関与するキーマンを「取引先責任者の役割（Contact Roles）」として登録したうえで、カスタマイズ可能なキャンペーンインフルエンスを有効化します。"
    },
    {
      id: "sc-sf-sales-etm-vs-teams",
      termId: "sw-salesforce-sharing-owd",
      examCodes: ["salesforce-sales-consultant"],
      domain: "テリトリー管理・アカウント設計",
      prompt: "全国展開するエンタープライズ企業が、地域（東日本・西日本）、業種（製造・金融・小売）、および年間売上規模の複合条件ルールで取引先を営業グループへ自動割り当てし、さらに四半期ごとのエリア再編シミュレーション（計画モデル）とテリトリー別売上予測を行いたい。最も適切な Sales Cloud 機能はどれか。",
      choices: [
        "取引先チーム（Account Teams）と商談チーム（Opportunity Teams）のみを使う",
        "ロール階層（Role Hierarchy）を地域×業種×規模のすべてで細分化し、再編のたびに全ユーザーのロールを付け替える",
        "エンタープライズテリトリー管理（Enterprise Territory Management：ETM）を有効化し、割り当てルールとモデル状態（計画→有効）を活用する",
        "取引先の条件に基づく共有ルールだけで売上予測の集計軸を構築する"
      ],
      correct: 2,
      explanation: "エンタープライズテリトリー管理（ETM）は、地域・業種・規模などの属性ルールで取引先を柔軟に複数テリトリーへ自動割り当てでき、計画モデルでの事前シミュレーション・切り替え、およびテリトリー階層ベースのコラボレーション売上予測に対応します。取引先チームは個別案件のアドホックな協業向けであり、ロール階層は組織人事構造を表すため頻繁な営業エリア再編には向きません。"
    },
    {
      id: "sc-sf-sales-account-contact-rel",
      termId: "sw-salesforce-sales-cloud",
      examCodes: ["salesforce-sales-consultant", "salesforce-admin"],
      domain: "取引先・取引先責任者設計",
      prompt: "あるコンサルティング顧客の役員（田中氏）は、親会社 A の取締役でありながら、グループ子会社 B・C の社外顧問も兼務している。田中氏の取引先責任者レコードを 3 件重複作成せずに、A・B・C すべての取引先と関連づけて各社での役割（意思決定者・顧問等）を管理したい。最適な標準機能はどれか。",
      choices: [
        "取引先責任者を 3 件作成し、名寄せルールで重複警告を無視する",
        "［取引先設定］で「取引先責任者による複数取引先への関連付けを許可（Account Contact Relationships）」を有効にし、A を直接取引先、B・C を間接取引先として役割付きで関連づける",
        "取引先責任者にカスタム参照項目「第2取引先」「第3取引先」を追加する",
        "個人取引先（Person Accounts）を有効化すれば法人兼務を自動管理できる"
      ],
      correct: 1,
      explanation: "「複数の取引先への取引先責任者（Account Contact Relationships）」を有効化すると、1 件の取引先責任者を主取引先（直接）に加えて複数社（間接）へ関連づけられ、会社ごとの役割・開始日・有効フラグまで管理できます。カスタム参照項目を増やす設計はレポート集計や兼務社数増加に弱く、個人取引先は B2C 個人顧客向け機能です。"
    },
    {
      id: "sc-sf-sales-pricebooks-quotes",
      termId: "quote-to-cash-q2c",
      examCodes: ["salesforce-sales-consultant"],
      domain: "商品・価格表・見積（Quotes）",
      prompt: "営業チームが「国内代理店向け」「直販エンタープライズ向け」の 2 種類の価格体系で商品提案を行い、1 つの商談に対して複数パターンの見積書（Quote）を作成したうえで、顧客が最終合意した 1 つの見積の明細だけを商談商品（Opportunity Products）と金額へ常に同期させたい。正しい構成要件はどれか。",
      choices: [
        "すべての商品をまず「標準価格表（Standard Price Book）」に登録したうえで 2 つのカスタム価格表を作成し、見積機能を有効化して最終合意見積に対して「同期の開始（Start Sync）」を実行する",
        "標準価格表は使わずにカスタム価格表だけへ商品を直接登録し、見積はすべて同時に 1 つの商談へ同期させる",
        "1 つの商談に対して複数の価格表を同時に混在適用し、見積機能は不要とする",
        "見積を作成すると商談商品の金額は自動的に最新見積で上書きされるため同期操作は不要である"
      ],
      correct: 0,
      explanation: "Salesforce の商品管理では、カスタム価格表へ追加する前に必ず「標準価格表」への価格登録が必要です。また 1 つの商談には複数見積を作成できますが、商談商品と双方向同期できるのは同時に 1 つの見積だけであり、明示的に「同期の開始」を行うことで商談金額・商品明細が自動一致します。"
    },
    {
      id: "sc-sf-sales-collaborative-forecasting",
      termId: "revenue-operations-revops",
      examCodes: ["salesforce-sales-consultant"],
      domain: "売上予測（Forecasting）",
      prompt: "営業本部長から「今四半期の売上予測において、『すでに受注確定（クローズ）した金額』だけでなく、『確度が高くコミット済みの商談』や『最善ケース（Best Case）を含めた累積見込額』を階層ごとにロールアップして把握し、マネージャーが必要に応じて上乗せ／下方修正の調整額（Adjustment）も記録できるようにしたい」という要望があった。最適な設定はどれか。",
      choices: [
        "商談レポートを Excel へ毎週エクスポートしてマネージャーが手動で合算する",
        "コラボレーション売上予測（Collaborative Forecasts）を有効化し、累積売上予測ロールアップ（Cumulative Forecast Rollups）とマネージャー調整（Manager Adjustments）を有効化する",
        "商談のフェーズ名に金額を追記し、リストビューで並べ替える",
        "すべての商談の売上予測分類を「パイプライン」のみに統一する"
      ],
      correct: 1,
      explanation: "コラボレーション売上予測で「累積売上予測ロールアップ」を有効化すると、クローズ→コミット（クローズ＋コミット）→最善ケース（クローズ＋コミット＋最善ケース）→オープンパイプラインと段階的な見込額を一目で把握でき、マネージャー調整機能により元の商談金額を書き換えずに予測補正値を記録できます。"
    },
    {
      id: "sc-sf-sales-eac-reporting",
      termId: "sw-salesforce-sales-cloud",
      examCodes: ["salesforce-sales-consultant"],
      domain: "営業生産性・Einstein 活動キャプチャ",
      prompt: "営業担当者の入力負荷を減らすため、Outlook / Gmail のメールとカレンダーを Salesforce へ自動連携する「Einstein 活動キャプチャ（EAC）」を導入した。導入後、営業マネージャーから「同期されたメール件数を標準の Salesforce 活動レポート（Activity Report）で集計しようとしたが、EAC で同期されたメールが表示されない」と相談を受けた。原因と正しい説明・対応はどれか。",
      choices: [
        "EAC の同期処理が壊れているため、全ユーザーの Outlook 連携を解除して手動入力へ戻す必要がある",
        "標準設定の EAC で同期されたメールは Salesforce の標準 Activity オブジェクトのストレージではなく外部（AWS 等）に保持されてタイムラインに表示されるため、分析には「活動メトリクス（Activity Metrics）」や「活動ダッシュボード（Activity 360 Reporting）」を活用する",
        "商談の OWD を「公開/参照・更新可能」に変更すれば標準レポートにメールが表示される",
        "EAC はカレンダー予定のみを同期し、メールは一切同期しない仕様である"
      ],
      correct: 1,
      explanation: "Einstein 活動キャプチャ（EAC）で取り込まれたメールデータは（標準構成では）Salesforce のコア Activity レコードとして保存されないため、標準レポートビルダーの活動レポートには直接出てこないのが Sales Cloud コンサルタント試験の超頻出ポイントです。集計・分析には活動メトリクス項目や Activity 360 / 活動ダッシュボードを利用します。"
    },
    {
      id: "sc-sf-sales-path-kanban",
      termId: "lead-to-cash-l2c",
      examCodes: ["salesforce-sales-consultant", "salesforce-admin"],
      domain: "営業プロセス標準化",
      prompt: "中途採用の営業メンバーが増えており、商談の各フェーズで「何を確認すべきか」「どの項目を埋めてから次フェーズへ進むべきか」にばらつきが出ている。商談画面の上部に進捗ステップを視覚表示し、各フェーズ固有の重要項目（最大 5 項目）と営業ノウハウ・チェックポイントを提示したい。最適な標準機能はどれか。",
      choices: [
        "商談オブジェクトの「パス（Sales Path）」を有効化し、フェーズごとの主要項目と「成功へのガイダンス（Guidance for Success）」を設定してレコードページへ配置する",
        "全項目に長いヘルプテキストを設定するだけで画面レイアウトは変更しない",
        "すべての商談項目をシステム必須項目にして新規作成時から入力を強制する",
        "商談のフェーズごとに別々のカスタムアプリを作成する"
      ],
      correct: 0,
      explanation: "セールスパス（Sales Path）はレコードタイプごとに商談フェーズの進行バーを表示し、フェーズ別の重要項目（Key Fields）と「成功へのガイダンス（チェックリストやスクリプト等）」を提示して営業プロセスを標準化できる標準機能です。カンバンビューと組み合わせればパイプライン全体の視覚管理も可能です。"
    },
    {
      id: "sc-sf-sales-agentforce-sdr-coach",
      termId: "sw-salesforce-agentforce",
      examCodes: ["salesforce-sales-consultant", "salesforce-agentforce"],
      domain: "Agentforce for Sales",
      prompt: "ある SaaS 企業では、営業時間外に Web から流入したインバウンドリードへの一次返信が遅れて機会損失が起きている一方、商談中の営業担当者に対しては商談データに基づく商談ロールプレイ・ピッチ練習のフィードバックも提供したい。それぞれに適合する Agentforce の営業向けエージェントの組み合わせはどれか。",
      choices: [
        "インバウンド一次対応・商談日程調整：Agentforce SDR Agent ／ 営業ピッチ練習・フィードバック：Agentforce Sales Coach Agent",
        "インバウンド一次対応：Agentforce Service Agent ／ ピッチ練習：Einstein 活動キャプチャ",
        "両方ともリードの自動応答ルール（Auto-Response Rule）のみで自律双方向会話と日程調整を完結させる",
        "インバウンド一次対応：Agentforce Sales Coach Agent ／ ピッチ練習：Agentforce SDR Agent"
      ],
      correct: 0,
      explanation: "Agentforce SDR Agent は 24 時間 365 日、見込み客（リード）からの質問応答・ヒアリング・異議処理・営業担当者のカレンダー参照によるミーティング予約まで自律的に実施します。一方、Agentforce Sales Coach Agent は商談ステージに応じたロールプレイ練習と客観的なフィードバックで営業スキル向上を支援します。"
    },
    {
      id: "sc-sf-sales-data-cloud-upsell",
      termId: "sw-salesforce-data-cloud",
      examCodes: ["salesforce-sales-consultant", "salesforce-agentforce"],
      domain: "Data Cloud 連携・データ戦略",
      prompt: "製造・サブスクリプション企業が、外部データウェアハウス（Snowflake）に蓄積された数億行の顧客利用ログと請求履歴を活用し、「利用率が上限 90% を超えた優良顧客」を検知して Sales Cloud 側でアップセル商談や営業アラートを自動発火させたい。CRM ストレージ容量を圧迫せず重複コピーも避ける最適なアーキテクチャはどれか。",
      choices: [
        "数億行の利用ログを毎日 Data Loader で Salesforce のカスタムオブジェクトへ全量インポートする",
        "Salesforce Data Cloud の Zero Copy 連携で Snowflake データを複製せず参照し、計算済みインサイト（Calculated Insights）とデータアクション（Data Actions）経由で Sales Cloud の Flow を起動する",
        "営業担当者が各自で Snowflake に直接 SQL を書いて毎朝確認する",
        "利用ログを CSV に圧縮して取引先レコードのファイル添付へ毎日アップロードする"
      ],
      correct: 1,
      explanation: "数億行規模の利用ログを CRM オブジェクトへ直接投入するとストレージコストと性能が破綻します。Salesforce Data Cloud の Zero Copy Data Federation を使えば Snowflake 等の外部データを物理複製せず統合参照でき、計算済みインサイトやデータアクションで閾値超過時に Sales Cloud 側の Flow／商談生成をリアルタイム発火できます。"
    },

    // =========================================================================
    // 5. Salesforce Agentforce Service Consultant（10問）
    // =========================================================================
    {
      id: "sc-sf-service-case-rules",
      termId: "sw-salesforce-service-cloud",
      examCodes: ["salesforce-service-consultant", "salesforce-admin"],
      domain: "ケース管理・自動ルール",
      prompt: "サポートセンターで「顧客が Web フォームから問い合わせを送信した直後に、(1) 製品カテゴリに応じて担当キューへ自動振り分けし、(2) 顧客へ受付番号付きの一次受領メールを自動返信し、(3) 優先度『高』のケースが 4 時間経過しても未対応ならサポートマネージャーへ自動通知・再割り当てする」要件を実現したい。使用する標準ルールの正しい組み合わせはどれか。",
      choices: [
        "(1) ケース割り当てルール ／ (2) ケース自動応答ルール ／ (3) ケースエスカレーションルール",
        "(1) ケースエスカレーションルール ／ (2) ケース割り当てルール ／ (3) ケース自動応答ルール",
        "3 つすべてを 1 つのケース自動応答ルール内に条件分岐として設定する",
        "(1) Web-to-Lead ルール ／ (2) 承認プロセス ／ (3) 共有ルール"
      ],
      correct: 0,
      explanation: "Service Cloud の 3 大標準ケースルールは役割が明確に分かれています。初期の所有者／キュー決定が「ケース割り当てルール」、顧客への初回自動返信が「ケース自動応答ルール」、経過時間（営業時間考慮）に応じた未解決ケースの上位エスカレーション・通知が「ケースエスカレーションルール」です。"
    },
    {
      id: "sc-sf-service-entitlement-milestones",
      termId: "sla-entitlement-management",
      examCodes: ["salesforce-service-consultant"],
      domain: "エンタイトルメント・SLA 管理",
      prompt: "エンタープライズ顧客と「ゴールド保守契約：初回応答 1 時間以内・解決 8 時間以内（ただし『顧客返信待ち』ステータスの間はタイマーを一時停止する）」という SLA を締結している。期限の 15 分前に警告通知を出し、超過時にマネージャーへ違反通知を送りたい。最適な Service Cloud 機能構成はどれか。",
      choices: [
        "ケースエスカレーションルールのみを使い、ステータスが顧客返信待ちの間も常にカウントし続ける",
        "エンタイトルメント管理（Entitlement Management）でエンタイトルメントプロセスとマイルストーン（初回応答・解決）を定義し、警告／違反アクションおよびケースの停止条件（Stopped）を構成する",
        "ケースにカスタム日付項目を手動入力させ、日次レポートで期限切れを確認する",
        "ナレッジ記事に SLA 時間を記載し、エージェントが各自タイマーで計測する"
      ],
      correct: 1,
      explanation: "顧客ごとの保守契約レベルに応じた複数段階の SLA（初回応答・回避策・解決）、期限前の警告アクション、超過時の違反アクション、および「顧客返信待ち」中のタイマー一時停止（IsStopped）を精密に管理できるのがエンタイトルメントプロセスとマイルストーンです。エスカレーションルールには一時停止や多段階タイマー可視化がありません。"
    },
    {
      id: "sc-sf-service-omnichannel-routing",
      termId: "sw-salesforce-omni-channel",
      examCodes: ["salesforce-service-consultant", "salesforce-admin"],
      domain: "オムニチャネル・ルーティング",
      prompt: "グローバル対応のコンタクトセンターで、ケースには「言語（日本語／英語／中国語）」と「製品専門領域（決済／認証／配送）」の組み合わせ要件がある。これら複数条件を動的に判定して該当スキルと対応余力を持つエージェントへリアルタイム配分し、さらに電話着信時にもチャット対応の負荷と合わせてキャパシティを管理したい。最適な Omni-Channel 設計はどれか。",
      choices: [
        "言語 × 製品領域のすべての組み合わせごとにキューを作成し、キューベースルーティングのみで運用する",
        "Omni-Channel フローとスキルベースルーティング（Skills-Based Routing）を組み合わせ、動的スキル要件の付与とチャネル別の割り込み可／不可キャパシティ（Capacity Model）を構成する",
        "ケース割り当てルールで全員の個人キューへランダムにプッシュする",
        "エージェントがリストビューから好きなケースを手動で引き取る（チェリーピッキング）運用にする"
      ],
      correct: 1,
      explanation: "多軸条件（言語 × 製品 × 顧客ランク等）をキューベースだけで組むとキュー数が爆発します。Omni-Channel フローとスキルベースルーティングを使えば、ケース属性や顧客ランクから必要スキルと優先度を動的に割り当て、ステータスベース／タブベースのキャパシティ管理と組み合わせて最適なエージェントへ自動配分できます。"
    },
    {
      id: "sc-sf-service-knowledge-categories",
      termId: "knowledge-management-system",
      examCodes: ["salesforce-service-consultant"],
      domain: "ナレッジ管理（Salesforce Knowledge）",
      prompt: "Salesforce Knowledge を導入し、社内エージェント向けの手順記事と、顧客向けヘルプセンターに公開する FAQ 記事を一元管理したい。さらに製品カテゴリ別（家電・PC・モバイル）に記事を整理し、担当部門ごとに閲覧できる記事範囲を制限しつつ、公開前のレビュー・承認フローも回したい。正しく活用すべき機能組み合わせはどれか。",
      choices: [
        "ナレッジのデータカテゴリ（Data Categories）とカテゴリグループ可視性設定、公開チャネル（内部アプリ／顧客）、および記事の承認プロセスを構成する",
        "ナレッジ記事ごとに OWD を個別変更し、フォルダ階層でアクセス制御する",
        "記事はすべて PDF にして取引先の添付ファイルへ保存し、エージェントが検索する",
        "データカテゴリは検索ラベル専用であり、閲覧権限の制御には一切使えない"
      ],
      correct: 0,
      explanation: "Lightning Knowledge では、データカテゴリ（Data Categories）で階層分類とプロファイル／権限セット／ロール別の可視性制御を行い、公開チャネル（内部・顧客・パートナー・公開）で対象読者を制御します。また記事ライフサイクル（ドラフト→レビュー承認→公開→アーカイブ）とケースへの記事添付を組み合わせて解決率を高めます。"
    },
    {
      id: "sc-sf-service-experience-deflection",
      termId: "customer-service-case-management",
      examCodes: ["salesforce-service-consultant"],
      domain: "セルフサービス・ケース削減",
      prompt: "サポートセンターの問い合わせ件数が急増しており、そのうち約 40% はパスワード初期化や配送状況確認などの定型質問である。顧客が問い合わせフォームを送信する直前に、入力タイトルに応じて関連する FAQ ナレッジ記事を自動提示して自己解決を促し（Case Deflection）、未解決の場合のみ自身のケース履歴をポータル上で確認できるようにしたい。最適な構成はどれか。",
      choices: [
        "全顧客に内部ユーザー用の Salesforce ライセンスを付与して Service Console へログインさせる",
        "Experience Cloud でセルフサービスサイト（ヘルプセンター）を構築し、Lightning Knowledge 検索・Case Deflection コンポーネント・Customer Community ライセンスによるケース参照を提供する",
        "Email-to-Case のメールアドレスを Web サイトから削除して電話受付のみにする",
        "FAQ を 1 本の長い PDF にまとめてトップページに貼るだけにする"
      ],
      correct: 1,
      explanation: "Experience Cloud のセルフサービスポータルに Case Deflection コンポーネントを配置すると、顧客が問い合わせ内容を入力した瞬間に該当する Knowledge 記事が動的に推薦され、起票前に自己解決へ誘導できます。さらに Customer Community ライセンスにより顧客自身が自分のケース状況を確認でき、電話・メール負荷を大幅削減できます。"
    },
    {
      id: "sc-sf-service-console-macros",
      termId: "sw-salesforce-service-cloud",
      examCodes: ["salesforce-service-consultant"],
      domain: "Service Console・エージェント生産性",
      prompt: "サポート担当者が定型ケースをクローズするたびに、「定型お詫びメールの送信」「ケースステータスのクローズ変更」「完了コメントの追加」「フォローアップタスク作成」という 4 つの画面操作を毎回手動で行っており、平均処理時間（AHT）が長くなっている。エージェントが 1 クリックでこれら一連の定型操作を実行できるようにする Service Console 標準機能はどれか。",
      choices: [
        "クイックテキスト（Quick Text）のみを設定する",
        "Service Console のマクロ（Macros）を作成し、ユーティリティバーから 1 クリックで複数ステップ（メール送信・項目更新・アクション実行）を一括実行する",
        "ワークスペースタブの並び順を変更する",
        "ケース割り当てルールでクローズ時に自動返信を送る"
      ],
      correct: 1,
      explanation: "Service Console のマクロ（Macros）は、メール送信・クイックテキスト挿入・項目更新・ケースクローズなど複数ステップの反復画面操作を 1 クリックで自動実行する機能です（クイックテキスト単体は定型文の挿入のみ）。一括マクロ（Bulk Macros）を使えばリストビュー上の複数ケースへ同時適用も可能です。"
    },
    {
      id: "sc-sf-service-field-service",
      termId: "field-service-management",
      examCodes: ["salesforce-service-consultant"],
      domain: "フィールドサービス（Salesforce Field Service）",
      prompt: "医療機器メーカーが顧客病院へ保守エンジニアを派遣する業務を Salesforce で管理したい。1 件の修理案件（作業指示）の中で複数の交換作業を管理し、エンジニアの保有資格（スキル）・担当エリア（サービステリトリー）・移動距離・顧客希望時間帯を考慮して訪問予定を自動最適化し、地下の機械室など電波が届かない場所でもモバイルで作業完了報告できるようにしたい。最適な製品・オブジェクト構成はどれか。",
      choices: [
        "標準の「行動（Event）」と「ToDo（Task）」だけでスケジュール最適化とオフライン作業報告を行う",
        "Salesforce Field Service を導入し、作業指示（Work Order）→ 作業指示品目（Work Order Line Item）→ サービス予定（Service Appointment）のデータモデル、スケジュールポリシー、およびオフライン対応 Field Service モバイルアプリを活用する",
        "商談（Opportunity）と見積（Quote）で技術者の派遣シフトを管理する",
        "Omni-Channel のチャットルーティングで現地エンジニアの移動経路を計算する"
      ],
      correct: 1,
      explanation: "オンサイト派遣保守の標準ソリューションは Salesforce Field Service です。作業指示（Work Order）・作業指示品目・サービス予定（Service Appointment）を中心に、サービステリトリー・営業時間・スキル・スケジュールポリシーで最適ディスパッチを行い、オフライン対応の専用モバイルアプリで地下や工場内でも報告・署名取得ができます。"
    },
    {
      id: "sc-sf-service-cloud-voice",
      termId: "omnichannel-routing",
      examCodes: ["salesforce-service-consultant"],
      domain: "コンタクトセンター・テレフォニー連携",
      prompt: "電話問い合わせ中心のコンタクトセンターで、通話中に顧客との会話内容をリアルタイムでテキスト文字起こしして Service Console 画面に表示し、会話中のキーワードに応じて関連ナレッジ記事や推奨アクション（Next Best Action）を即座に提示し、通話終了後の対応要約（Work Summary）作成時間も短縮したい。最も適合する構成はどれか。",
      choices: [
        "Service Cloud Voice を導入してテレフォニーを Omni-Channel と統合し、リアルタイム文字起こしと Einstein Service Replies / Work Summaries・推奨アクションを連携させる",
        "従来の Web-to-Case フォームを電話オペレーターに手動入力させる",
        "通話録音ファイルを翌日夜間に手動でケースへ添付する",
        "Email-to-Case に音声ファイルを転送すればリアルタイム文字起こしされる"
      ],
      correct: 0,
      explanation: "Service Cloud Voice はクラウドテレフォニー（Amazon Connect 等やパートナー CTI）を Service Console・Omni-Channel へネイティブ統合し、リアルタイム通話文字起こし、会話連動のナレッジ／Next Best Action 推薦、AI による通話後要約（Work Summaries）でオペレーターの対応品質と後処理時間（ACW）を劇的に改善します。"
    },
    {
      id: "sc-sf-service-kpi-fcr-aht",
      termId: "kpi-and-kgi",
      examCodes: ["salesforce-service-consultant"],
      domain: "コンタクトセンター KPI 分析",
      prompt: "あるサポートセンターで「平均処理時間（AHT）」だけを最優先目標として厳しく評価したところ、AHT は大幅に短縮された一方、顧客満足度（CSAT）が急落し、同一顧客からの再問い合わせ件数が急増した。この事象を正確に捉えるべき重要指標と、本来とるべき改善アプローチはどれか。",
      choices: [
        "AHT の目標値をさらに半分に引き下げ、1 件あたりの通話時間を強制切断する",
        "初回解決率（FCR：First Contact Resolution）と再オープン率（Case Reopen Rate）を主要 KPI に据え、エージェントが拙速に終了・たらい回しするのではなく、ナレッジ整備・適切なスキルベースルーティングで 1 回の接点で完全解決できる体制へ改善する",
        "着信放棄率（Abandonment Rate）だけを改善すれば再問い合わせは自動的にゼロになる",
        "ケースの作成自体を禁止し、件数指標を下げる"
      ],
      correct: 1,
      explanation: "AHT（平均処理時間）単独の過度な追求は、エージェントが問題を根本解決せず急いで通話終了・別部署転送を行う逆インセンティブを生み、初回解決率（FCR）と CSAT を悪化させます。Service Cloud コンサルティングでは AHT と FCR・CSAT のバランスを取り、ナレッジ・スキルベースルーティング・Service Console 効率化で本質的に解決速度を高めるのが正解です。"
    },
    {
      id: "sc-sf-service-agentforce-handoff",
      termId: "sw-salesforce-agentforce",
      examCodes: ["salesforce-service-consultant", "salesforce-agentforce"],
      domain: "Agentforce Service Agent・エスカレーション",
      prompt: "EC サイトの顧客サポートに Agentforce Service Agent を導入し、配送追跡や一般的な返品手順は AI エージェントが自律回答しつつ、「顧客がクレーム感情を示した」「高額商品の破損補償を求めた」場合には、これまでの会話要約を引き継いだ状態で即座に適切な有人サポート担当者へシームレスにエスカレーションしたい。適切な設計はどれか。",
      choices: [
        "AI エージェントにはエスカレーション機能を持たせず、顧客に電話番号を案内して最初から説明し直させる",
        "Agentforce のトピック指示（Instructions）にエスカレーション条件を明記し、標準のエスカレーションアクションと Omni-Channel フローを連携させて、会話履歴・要約付きで専門スキルを持つ有人エージェントの Service Console へ転送する",
        "すべての問い合わせを最初は必ず有人エージェントへ流し、有人対応後に AI エージェントへ引き継ぐ",
        "AI エージェントのシステムプロンプトだけでクレーム客へ一律返金処理を無制限に実行させる"
      ],
      correct: 1,
      explanation: "Agentforce Service Agent の強みは、定型問い合わせの自律解決（ケース削減）と、複雑な判断や感情的配慮が必要な場面での Human-in-the-Loop（有人転送）の両立です。トピックの指示でエスカレーション基準を定義し、Omni-Channel フロー経由で会話コンテキストと要約を添えて有人エージェントへ転送することで、顧客に同じ説明を繰り返させず解決品質を高められます。"
    },

    // =========================================================================
    // 6. Salesforce Agentforce Specialist（10問）
    // =========================================================================
    {
      id: "sc-sf-agentforce-topics-instructions",
      termId: "sw-salesforce-agentforce",
      examCodes: ["salesforce-agentforce"],
      domain: "Agentforce 設計・Topics & Instructions",
      prompt: "Agentforce エージェントに「注文状況の確認」と「注文のキャンセル」という 2 つのカスタムトピックを作成したところ、顧客がキャンセルを希望しても誤って「注文状況の確認」トピックが選ばれるケースが多発した。またキャンセル実行前に必ず「発送前ステータスであること」を確認させたい。Atlas 推論エンジンの精度を高めるための正しい修正方法はどれか。",
      choices: [
        "両トピックの分類説明（Classification Description）とスコープ（Scope）を明確に区別して重複表現を排除し、キャンセル用トピックの指示（Instructions）に『キャンセルアクションを実行する前に必ず注文ステータス確認アクションで未発送であることを検証すること』と明記する",
        "トピックを 10 個以上に細分化し、すべてのトピックに同じ汎用的な分類説明を設定する",
        "Atlas 推論エンジンをオフにして、顧客に毎回トピック API 名を手入力させる",
        "キャンセル用アクションの名前を英数字の連番（Action_01 等）に変えて説明文を空欄にする"
      ],
      correct: 0,
      explanation: "Atlas Reasoning Engine は、各トピックの「分類説明（Classification Description）」「スコープ（Scope）」およびアクションの説明文（Description）をもとに自然言語で適切なトピックとアクションを推論選択します。境界が曖昧・重複していると誤分類が起きるため、明確で排他的な説明と、実行順序・業務制約を具体的に記した Instructions が不可欠です。"
    },
    {
      id: "sc-sf-agentforce-action-selection",
      termId: "tool-use-function-calling",
      examCodes: ["salesforce-agentforce", "salesforce-developer"],
      domain: "Agent Actions 設計",
      prompt: "Agentforce エージェントに 3 つの業務アクションを追加したい。(A) 注文 ID から関連レコードを検索し条件分岐して返品ケースを作成する複数ステップ CRM 処理、(B) 外部倉庫システムの複雑な REST API を呼び出してリアルタイム在庫引当と独自署名計算を行う処理、(C) 顧客履歴を踏まえた丁寧なパーソナライズお詫び文を生成する処理。それぞれに最も適したカスタムアクション基盤の組み合わせはどれか。",
      choices: [
        "(A) Apex ／ (B) Prompt Template ／ (C) Flow",
        "(A) Flow（Autolaunched Flow） ／ (B) Apex（`@InvocableMethod`） ／ (C) Prompt Template",
        "(A) Prompt Template ／ (B) Flow ／ (C) Apex",
        "すべて Prompt Template のみで CRM 更新と外部 REST API 署名計算まで実行する"
      ],
      correct: 1,
      explanation: "Agentforce のカスタムアクションは用途別に使い分けます。CRM 内の宣言的な複数ステップ検索・更新には Autolaunched Flow、複雑な計算・独自暗号署名や外部 REST 連携などコードが必要な処理には `@InvocableMethod` 付き Apex、自然な要約・文章生成には Prompt Template を割り当てるのがベストプラクティスです。"
    },
    {
      id: "sc-sf-agentforce-user-security",
      termId: "principle-of-least-privilege",
      examCodes: ["salesforce-agentforce", "salesforce-admin"],
      domain: "Agentforce セキュリティ・実行ユーザー",
      prompt: "社外顧客向けの「Agentforce Service Agent」と、社内営業向けの「Agentforce Employee Agent（デフォルトエージェント）」の双方を構築している。それぞれのエージェントが CRM レコードへアクセスする際の権限モデルの違いと、安全な設計原則として正しいものはどれか。",
      choices: [
        "社外向け Service Agent は常にシステム管理者権限で実行されるため、権限セットの設計は不要である",
        "社外向け Service Agent は専用のエージェントユーザー（Einstein Agent User）に割り当てた最小限のカスタム権限セットの範囲内でのみ動作させ、社内向け Employee Agent は対話しているログイン社員自身の権限・共有ルールを尊重して動作させる",
        "社内向け Employee Agent はログイン社員の共有設定を無視して全社データを回答する仕様である",
        "社外向け Service Agent にもログイン社員と同じプロファイルを割り当て、全オブジェクトへの削除権限を付与する"
      ],
      correct: 1,
      explanation: "社外向け（未認証／ポータル顧客向け）の Agentforce Service Agent は専用の Agent User として動作するため、必要最小限のオブジェクト・項目・フロー実行権限だけをカスタム権限セットで付与することが極めて重要です。一方、社内向けエージェントは原則として実行ユーザー（ログイン中の社員）の権限と共有ルールを継承し、権限外データの漏洩を防ぎます。"
    },
    {
      id: "sc-sf-agentforce-prompt-template-types",
      termId: "prompt-engineering",
      examCodes: ["salesforce-agentforce"],
      domain: "Prompt Builder・テンプレート種別",
      prompt: "Prompt Builder を用いて、(1) ケースレコード画面の特定カスタム項目『顧客向け回答案』の横にある生成アイコンから 1 クリックで文面を自動入力したい、(2) 取引先・最近の注文履歴・外部テキストなど複数オブジェクトの自由入力を受け取って Flow や Agentforce から呼び出したい。それぞれ選ぶべきプロンプトテンプレート種別の組み合わせはどれか。",
      choices: [
        "(1) Sales Emails ／ (2) Field Generation",
        "(1) Field Generation（項目生成） ／ (2) Flex（フレックス）",
        "(1) Record Summary ／ (2) Sales Emails",
        "(1) Flex ／ (2) Record Summary"
      ],
      correct: 1,
      explanation: "Prompt Builder のテンプレート種別は目的に応じて明確に分かれています。Lightning レコードページ（Dynamic Forms）上の単一項目へ生成結果を直接埋めるのは「Field Generation」、営業メール作成は「Sales Emails」、複数オブジェクトや自由入力を組み合わせて Flow・Apex・Agentforce アクションから汎用的に呼ぶのが「Flex」テンプレートです。"
    },
    {
      id: "sc-sf-agentforce-dynamic-grounding",
      termId: "ai-grounding",
      examCodes: ["salesforce-agentforce"],
      domain: "Prompt Builder・動的グラウンディング",
      prompt: "Flex プロンプトテンプレートで「特定の取引先に紐づく直近 90 日以内のオープンケース一覧と、高額商談（500 万円以上）の進捗メモ」を動的にプロンプトへ注入（グラウンディング）して、営業向けの顧客ブリーフィング要約を生成したい。標準の差し込み項目（Merge Fields）だけでは条件付きの子レコード一覧を取り込めない場合、宣言的にデータを渡す最適な方法はどれか。",
      choices: [
        "プロンプト本文にすべての顧客のケースを手動でコピー＆ペーストして固定保存する",
        "テンプレートトリガプロンプトフロー（Template-Triggered Prompt Flow）を作成して条件一致する子レコードを取得・ループ整形し、［プロンプト指示を追加］要素経由でプロンプトテンプレートへ注入する",
        "モデルの temperature を 0.9 に上げて LLM に過去ケースを推測生成させる",
        "差し込み項目に SQL の `JOIN` 文を直接記述する"
      ],
      correct: 1,
      explanation: "標準の差し込み項目は主に単一レコードおよび親参照項目向けです。関連リストの条件絞り込み・件数制限・集計結果などを宣言的にプロンプトへグラウンディングするには、Prompt Builder 専用の「テンプレートトリガプロンプトフロー（Template-Triggered Prompt Flow）」でレコードを取得し、`Add Prompt Instructions` 要素でテキスト注入するのが推奨パターンです（より複雑な処理は Apex リソースも可）。"
    },
    {
      id: "sc-sf-agentforce-rag-retrievers",
      termId: "rag",
      examCodes: ["salesforce-agentforce", "salesforce-service-consultant"],
      domain: "Data Cloud・RAG と Retriever",
      prompt: "製品マニュアル（PDF 500 冊）と社内 FAQ ナレッジをもとに、Agentforce や Prompt Builder が最新仕様に根拠づけて（ハルシネーションを防いで）回答できるようにしたい。非構造化ドキュメントをチャンク分割・ベクトル化して意味検索とキーワード検索のハイブリッド検索（RAG）を行うための Data Cloud 構成要素はどれか。",
      choices: [
        "Data Cloud に非構造化データモデルを取り込み、検索インデックス（Search Index）を作成したうえで、生成された Retriever（リトリーバー）をプロンプトテンプレートまたは Agentforce アクション（Answer Questions with Knowledge）へ接続する",
        "PDF 500 冊の全文を 1 つのプロンプトテンプレート本文へすべて直接貼り付ける",
        "PDF のファイル名だけを取引先のカスタムテキスト項目に保存して SOQL で検索する",
        "Identity Resolution の名寄せルールだけで PDF 内の文章をベクトル検索する"
      ],
      correct: 0,
      explanation: "Salesforce の RAG アーキテクチャでは、Data Cloud の非構造化データ（PDF、HTML、Knowledge 記事等）に対して「検索インデックス（Search Index）」を構築し、チャンク分割と埋め込みベクトル化を行います。そこから自動／カスタム生成される「Retriever（リトリーバー）」を Prompt Builder や Agentforce から呼び出すことで、ハイブリッド検索（ベクトル＋キーワード）による高精度グラウンディングを実現します。"
    },
    {
      id: "sc-sf-agentforce-data-cloud-dmo",
      termId: "sw-salesforce-data-cloud",
      examCodes: ["salesforce-agentforce", "salesforce-sales-consultant"],
      domain: "Data Cloud・データ統合と名寄せ",
      prompt: "Sales Cloud・EC サイト・サポートポータルの 3 システムに同じ顧客が異なる ID で重複登録されている。Agentforce が全チャネル横断の単一顧客像（Unified Individual）を参照して一貫したパーソナライズ応対を行えるようにするための、Data Cloud における正しい処理パイプライン順序はどれか。",
      choices: [
        "Unified Individual → Data Stream → DMO → DLO",
        "Data Stream で取り込み（DLO：Data Lake Object へ格納） → 標準データモデル（DMO：Data Model Object）へマッピング → Identity Resolution（一致ルール・調整ルール）で統合プロファイル（Unified Individual）を生成",
        "Identity Resolution を最初に実行し、その後に Data Stream を接続する",
        "DLO から直接 Agentforce へ接続すれば重複顧客は自動的に統合される"
      ],
      correct: 1,
      explanation: "Data Cloud の標準データパイプラインは「Data Streams（外部ソース取込）→ DLO（生データ格納）→ DMO（標準化されたデータモデルへマッピング）→ Identity Resolution（一致ルールで同一人物判定、調整ルールで優先値を決定し Unified Individual を生成）」の順で動作し、この統合プロファイルが Agentforce の根拠データになります。"
    },
    {
      id: "sc-sf-agentforce-trust-layer-masking",
      termId: "sw-salesforce-einstein-trust",
      examCodes: ["salesforce-agentforce", "salesforce-service-consultant"],
      domain: "Einstein Trust Layer・データ保護",
      prompt: "金融機関が Agentforce と外部 LLM プロバイダ（OpenAI 等）を連携するにあたり、コンプライアンス部門から「顧客の氏名・電話番号・口座番号・メールアドレスが外部 LLM へ生データのまま渡らないようにし、かつ応答をユーザー画面へ戻すときには元の値へ自然に戻したい」という要件が出た。この処理を担う Einstein Trust Layer の機能はどれか。",
      choices: [
        "Toxic Language Detection（有害性検知）",
        "Data Masking（パターンベースおよび項目ベースのデータマスキングと応答時のデマスキング）",
        "Prompt Defense（プロンプト防御）のみ",
        "ログイン IP 範囲の制限"
      ],
      correct: 1,
      explanation: "Einstein Trust Layer の Data Masking は、LLM へプロンプトを送信する直前にパターンベース（メール・クレカ・電話番号等）および項目ベースの PII をプレースホルダトークンへ置換し、外部 LLM から返却された応答をユーザーへ表示する前に元の値へデマスクします。Prompt Defense はプロンプトインジェクション対策、Toxicity Detection は有害表現のスコアリング機能です。"
    },
    {
      id: "sc-sf-agentforce-zdr-audit",
      termId: "sw-salesforce-einstein-trust",
      examCodes: ["salesforce-agentforce"],
      domain: "Einstein Trust Layer・ガバナンスと監査",
      prompt: "法務・セキュリティ監査チームから「Agentforce で外部 LLM へ送信した自社の機密商談データが、LLM ベンダー側のモデル再学習に使われたり外部サーバに保存されたりしないか。また誰がいつどのようなプロンプトを送り有害性スコアがどうだったかを社内で監査追跡できるか」と確認された。Einstein Trust Layer の仕様として正しい説明はどれか。",
      choices: [
        "外部 LLM へ送られたプロンプトは 30 日間外部ベンダーに保存され、モデル改善に自動利用される",
        "Salesforce と外部 LLM パートナー間のゼロデータ保持（Zero Data Retention：ZDR）契約によりプロンプトや応答は外部に保存・再学習されず、さらに有効化した監査証跡（Audit Trail）と有害性スコア・フィードバックログは自社の Data Cloud 内でレポート監査できる",
        "ゼロデータ保持を有効にすると、自社側の Data Cloud でも監査ログを一切取得できなくなる",
        "監査ログの保存先は外部 LLM ベンダーのダッシュボードのみである"
      ],
      correct: 1,
      explanation: "Einstein Trust Layer では、ゲートウェイ経由で接続する外部 LLM プロバイダと Zero Data Retention（ZDR）契約を結んでおり、プロンプト・応答が外部保存されたりモデル学習に使われたりしません。同時に、自社側の Data Cloud に監査証跡（プロンプト・マスク前後・応答・有害性スコア・ユーザーフィードバック）を蓄積してガバナンス監査や品質改善に活用できます。"
    },
    {
      id: "sc-sf-agentforce-testing-center",
      termId: "ai-agent-architecture",
      examCodes: ["salesforce-agentforce"],
      domain: "テスト・評価・本番展開",
      prompt: "構築した Agentforce サービスエージェントを Sandbox から本番環境へリリースする前に、100 パターンの典型的な顧客発話（テストケース）を一括投入し、「期待どおりのトピックが選ばれたか」「期待されるアクションが呼ばれたか」「回答内容が期待結果と整合しているか」を定量的に自動検証したい。活用すべき Salesforce 標準機能はどれか。",
      choices: [
        "Agentforce Testing Center でテストケース（CSV アップロードまたは AI 自動生成）を作成して一括テストを実行し、トピック一致率・アクション一致率・応答品質を評価したうえで Sandbox からデプロイする",
        "Apex の `Test.startTest()` のみで自然言語の応答品質とトピック推論を 100% 検証する",
        "本番環境へ直接エージェントを公開し、顧客からの苦情件数でテストを代替する",
        "Data Loader でテスト発話をケースレコードとして一括挿入すれば自動評価される"
      ],
      correct: 0,
      explanation: "Agentforce Testing Center は、CSV 読み込みや AI 生成による多数のユーザー発話テストケースをバッチ実行し、Expected Topic・Expected Actions・Expected Outcome の 3 観点でエージェントの推論精度と応答品質を定量評価できる標準ツールです。リリース前検証やリグレッションテストに必須となります。"
    }
  ];

  for (var i = 0; i < SALESFORCE_SCENARIOS.length; i++) {
    window.IT_STUDY_SCENARIOS.push(SALESFORCE_SCENARIOS[i]);
  }
})();
