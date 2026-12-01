(function () {
  window.IT_CATALOG_PARTS = window.IT_CATALOG_PARTS || [];
  window.IT_CATALOG_PARTS.push({
    software: [
      [
        "sw-excel-365",
        "Microsoft Excel 365",
        "クラウド連携スプレッドシート・表計算ソフト",
        "intermediate",
        "表計算・関数計算・データ集計・グラフ可視化・自動化の標準業務ソフトで、Microsoft 365によりリアルタイム共同編集と最新関数を提供する。",
        "ワークブック内の複数ワークシートに構造化テーブル、動的配列関数、Power Query、ピボットテーブル、Officeスクリプト/VBAを統合し、OneDrive/SharePoint経由で複数人が同時編集・版履歴管理できる。",
        "部門別の予実管理シートをテーブル化してSharePoint上で共有し、各拠点担当者が入力した数値をリアルタイムに全社集計ダッシュボードへ反映する。",
        "excel|microsoft excel|excel 365|エクセル|表計算|mos excel|スプレッドシート"
      ],
      [
        "sw-excel-xlookup-index-match",
        "Excel XLOOKUP / INDEX-MATCH",
        "柔軟な表検索・参照関数",
        "intermediate",
        "検索値に一致する別列の値を抽出する参照関数群で、VLOOKUPの左方向検索不可や列挿入ズレの弱点を解消する。",
        "XLOOKUPは検索範囲と戻り範囲を独立指定でき、既定の完全一致・左方向検索・見つからない場合の代替値・末尾からの逆順検索を1関数で処理する。旧版互換が必要な環境ではINDEXとMATCHを組み合わせて同等の柔軟参照を行う。",
        "商品コードから単価マスタを検索して見積書へ自動転記する際、マスタの列順変更に強くエラー処理も組み込めるXLOOKUPを採用する。",
        "xlookup|index match|index-match|vlookup|参照関数|検索関数|mos excel"
      ],
      [
        "sw-excel-pivottable-pivotchart",
        "Excel PivotTable & PivotChart",
        "クロス集計表・連動グラフ分析機能",
        "intermediate",
        "大量の明細データから関数を書かずにドラッグ操作だけで軸を切り替え、多角的に集計・可視化できる分析機能。",
        "元データをキャッシュし、行・列・値・フィルターの4領域へ項目を配置して合計・平均・構成比・前年比などを即時再計算する。スライサーやタイムライン、ピボットグラフと連動させ、データ更新1クリックでレポート全体を再集計できる。",
        "数万行の受注明細テーブルから地域×月別の売上推移をピボットテーブルで集計し、営業担当者別スライサー付きピボットグラフで会議資料を作成する。",
        "pivottable|pivotchart|ピボットテーブル|ピボットグラフ|クロス集計|スライサー|mos excel"
      ],
      [
        "sw-excel-power-query",
        "Excel Power Query",
        "ノーコードETL・データ取得と変換エンジン",
        "intermediate",
        "CSV・複数ブック・DB・Web APIからデータを取り込み、整形・結合手順を記録して1クリックで再現できるExcel内蔵ETL機能。",
        "GUIで行った列分割・不要行削除・ピボット解除・テーブル結合などの操作を内部的にM言語（Power Query Formula Language）のステップ列として保存し、元ファイル更新時に同じ前処理を自動再実行してワークシートやデータモデルへ読み込む。",
        "毎月フォルダーへ届く各支店のCSV売上ファイルをPower Queryで自動結合・日付型変換・重複除去し、手作業コピペなしでピボット集計を更新する。",
        "power query|パワークエリ|m言語|etl|データ変換|ピボット解除|mos excel expert"
      ],
      [
        "sw-excel-conditional-validation",
        "Excel Conditional Formatting & Data Validation",
        "条件付き書式＆データの入力規則",
        "intermediate",
        "セルの値や数式に応じて自動で色・アイコンを付ける視覚強調機能と、許可値やドロップダウンリストで誤入力を防ぐ統制機能。",
        "条件付き書式は上位/下位、データバー、カラースケール、数式ベースルールで異常値や期限超過を即座に強調する。データの入力規則はリスト・整数範囲・日付制限とエラーメッセージを設定し、集計破綻の元となる表記ゆれを入口で遮断する。",
        "経費精算テンプレートで勘定科目をドロップダウン入力規則に限定し、上限金額を超えた明細行を条件付き書式で自動赤色ハイライトする。",
        "conditional formatting|data validation|条件付き書式|データの入力規則|ドロップダウン|入力制御|mos excel"
      ],
      [
        "sw-excel-macros-vba",
        "Excel Macros & VBA",
        "定型作業自動化マクロ・Visual Basic for Applications",
        "intermediate",
        "Excel上の反復操作を記録・プログラム化し、ボタン1つで複数シート処理や外部ファイル出力を自動実行できる開発環境。",
        "マクロの記録で生成した手順やVBAエディターで記述したSub/Functionプロシージャを、Workbook・Worksheet・Rangeオブジェクトモデル経由で制御する。イベントプロシージャやユーザーフォームを用いた簡易業務アプリも構築できる。",
        "月次締めの請求データから取引先ごとに請求書シートを複製・PDF出力・保存先振り分けする一連の定型処理をVBAマクロ化して作業時間を数十分から数秒へ短縮する。",
        "vba|excel macro|マクロ|visual basic for applications|自動化|mos excel expert|xlsm"
      ],
      [
        "sw-excel-dynamic-arrays",
        "Excel Dynamic Arrays (FILTER / SORT / UNIQUE)",
        "スピル対応・動的配列関数群",
        "intermediate",
        "1つのセルに入力した数式が結果の行数・列数に応じて隣接セルへ自動展開（スピル）されるExcel 365のモダン関数体系。",
        "FILTERで条件一致行を動的抽出し、SORT/SORTBYで並べ替え、UNIQUEで重複除去リストを生成する。先頭セル参照に#演算子を付けることで、元データの増減に自動追従する範囲参照を数式や入力規則へそのまま渡せる。",
        "受注一覧から未納かつ金額10万円以上の案件だけをFILTERとSORTで自動抽出し、元表に行を追加してもコピーし直し不要で最新リストを維持する。",
        "dynamic arrays|動的配列|スピル|spill|filter関数|sort関数|unique関数|mos excel"
      ],
      [
        "sw-excel-what-if-analysis",
        "Excel What-If Analysis (Goal Seek / Solver)",
        "仮説分析（ゴールシーク・シナリオ・データテーブル・ソルバー）",
        "intermediate",
        "目標結果を得るための入力値を逆算したり、複数変数の制約下で利益最大化・コスト最小化を求めたりする意思決定支援機能。",
        "ゴールシークは1変数を変化させて数式セルを目標値へ一致させ、データテーブルは1〜2変数の感度分析表を一括生成する。ソルバーアドインは線形計画法や非線形最適化アルゴリズムで複数制約条件を満たす最適解を探索する。",
        "利益目標1,000万円を達成する販売単価をゴールシークで逆算し、生産能力と在庫上限の制約下で総利益を最大化する製品生産配分をソルバーで算出する。",
        "what-if analysis|goal seek|solver|ゴールシーク|ソルバー|シナリオ管理|感度分析|mos excel expert"
      ],
      [
        "sw-word-365",
        "Microsoft Word 365",
        "クラウド連携文書作成・編集ソフト",
        "intermediate",
        "企画書・仕様書・契約書・マニュアルなど構造化ビジネス文書の作成・校正・共同レビューを行うMicrosoft 365標準ワープロソフト。",
        "スタイル階層、セクション区切り、ヘッダー/フッター、表・図表番号、変更履歴・コメント機能を統合し、OneDrive/SharePoint上のリアルタイム共同編集やアクセシビリティチェック、PDF/Word標準形式での厳密なレイアウト出力に対応する。",
        "複数メンバーで提案書を同時執筆し、見出しスタイルとセクション設定で表紙・目次・本文のページ番号書式を整えたうえで顧客向けPDFを発行する。",
        "word|microsoft word|word 365|ワード|文書作成|mos word"
      ],
      [
        "sw-word-styles-navigation",
        "Word Styles & Navigation Pane",
        "スタイル階層管理＆ナビゲーションウィンドウ",
        "intermediate",
        "見出しや本文の書式を名前付きルールとして統一管理し、文書全体の構造把握とセクション移動を高速化する基本機能。",
        "「見出し1」「見出し2」などの組み込み・カスタムスタイルを適用すると、デザインの一括変更が可能になるだけでなく、ナビゲーションウィンドウにアウトラインが自動生成され、ドラッグによる章の並べ替えや自動目次生成の基盤となる。",
        "100ページの業務マニュアルで見出しスタイルを徹底適用し、スタイル定義1箇所の修正で全章のフォント・余白を統一しつつナビゲーションから瞬時に該当章へ移動する。",
        "word styles|navigation pane|スタイル|見出しスタイル|ナビゲーションウィンドウ|アウトライン|mos word"
      ],
      [
        "sw-word-mail-merge",
        "Word Mail Merge（差し込み印刷）",
        "外部データ連携による個別文書・メール一括生成",
        "intermediate",
        "Wordの雛形文書にExcelやCSVの宛先リストを差し込み、顧客別の通知書・案内状・宛名ラベル・個別メールを大量生成する機能。",
        "メイン文書に差し込みフィールド（氏名・住所・金額等）やIFルールを配置し、データソースの各レコードを順に流し込んで個別文書または電子メールへ出力する。事前プレビューとレコード抽出フィルターで誤送信を防止できる。",
        "Excelの顧客名簿から契約更新対象者だけを抽出し、顧客名・契約プラン・更新期限を自動差し込みした更新案内書200通を一括作成する。",
        "mail merge|差し込み印刷|差し込みフィールド|宛名ラベル|一括作成|mos word expert"
      ],
      [
        "sw-word-track-changes-comments",
        "Word Track Changes & Comments",
        "変更履歴の記録・承諾＆コメントレビュー機能",
        "intermediate",
        "文書の挿入・削除・書式変更を編集者ごとに記録し、承認・却下とコメント議論を通じて安全に共同校正するレビュー機能。",
        "変更履歴の記録を有効にすると元の文面を破壊せずマークアップ差分として保持し、シンプル/すべての変更履歴表示の切替、変更箇所ごとの承諾・元に戻す、文書比較（2ファイルの差分統合）、スレッド形式のコメント解決を行える。",
        "契約書ドラフトを法務部と取引先へ回覧する際、変更履歴をオンにして修正箇所とコメント根拠を明確化し、最終合意後にすべての変更を承諾して確定版を作成する。",
        "track changes|変更履歴|コメント|校正|文書比較|承認|mos word"
      ],
      [
        "sw-word-toc-references",
        "Word Table of Contents & References",
        "自動目次・図表番号・相互参照・引用文献管理",
        "intermediate",
        "長文ドキュメントの目次・図表目次・脚注・相互参照を文書構造から自動生成し、ページズレや番号不整合を防ぐ参考資料機能。",
        "見出しスタイルを基に自動目次フィールドを生成し、図表番号と相互参照を組み合わせることで図の追加・削除後も「フィールド更新」1回で全番号と参照先ページ番号を正確に再同期できる。索引や引用文献リストの自動整形にも対応する。",
        "技術仕様書へ新たなアーキテクチャ図を途中に挿入した際、図表番号・本文中の「図3参照」リンク・冒頭目次を全選択＋F9更新で一括整合させる。",
        "table of contents|目次|図表番号|相互参照|脚注|引用文献|mos word expert"
      ],
      [
        "sw-word-master-doc-forms",
        "Word Master Document & Forms",
        "グループ文書管理＆コンテンツコントロール入力フォーム",
        "intermediate",
        "複数章ファイルを1つの大作へ統合するグループ文書と、チェックボックスや日付選択で構造化入力させるフォーム作成機能。",
        "グループ文書（アウトライン表示）は親文書から各章のサブ文書をリンク管理して分担執筆と通しページ番号を両立する。コンテンツコントロールと編集制限を組み合わせれば、指定欄だけ入力可能な申請書・アンケートテンプレートを作成できる。",
        "複数担当者で分担執筆する大型提案書をグループ文書で統合管理し、社内の備品申請書はドロップダウンと日付ピッカーを配置した保護付きWordフォームとして配布する。",
        "master document|グループ文書|サブ文書|コンテンツコントロール|フォーム|編集制限|mos word expert"
      ],
      [
        "sw-powerpoint-365",
        "Microsoft PowerPoint 365",
        "プレゼンテーション資料作成・発表ソフト",
        "intermediate",
        "スライド構成・図解・グラフ・アニメーションを用いて企画提案や講演資料を作成・発表するMicrosoft 365標準プレゼンソフト。",
        "スライドマスター、SmartArt、3Dモデル、動画埋め込み、デザイナー自動レイアウト、リアルタイム共同編集、PDF/MP4動画書き出しを備え、Teamsライブ発表やオンデマンド共有まで一貫対応する。",
        "四半期業績報告会に向けてExcel連動グラフと統一デザインテンプレートを用いたスライドを共同編集し、配布用PDFと録画付き説明動画を書き出す。",
        "powerpoint|microsoft powerpoint|powerpoint 365|パワーポイント|パワポ|プレゼン|mos powerpoint"
      ],
      [
        "sw-powerpoint-slide-master",
        "PowerPoint Slide Master & Layouts",
        "スライドマスター＆カスタムレイアウト設計",
        "intermediate",
        "全スライド共通のロゴ・フォント・配色・フッター・プレースホルダー配置を一元定義し、資料全体のデザイン統一を担保する仕組み。",
        "最上位のスライドマスターがテーマフォントや背景・共通要素を継承させ、配下の個別レイアウト（表紙・2段組・比較等）が配置枠を提供する。マスター修正だけで数十枚のスライド書式が一括反映され、スライドサイズ変更時の崩れも抑えられる。",
        "企業ブランドガイドラインに沿った配色・ロゴ・ページ番号位置をスライドマスターに設定したテンプレートを配布し、誰でも統一感のある提案書を作成できるようにする。",
        "slide master|スライドマスター|レイアウト|プレースホルダー|テンプレート|テーマ|mos powerpoint"
      ],
      [
        "sw-powerpoint-morph-animations",
        "PowerPoint Morph Transition & Animations",
        "変形（モーフ）画面切り替え＆オブジェクトアニメーション",
        "intermediate",
        "連続スライド間で同一オブジェクトの位置・大きさ・角度を滑らかに補間する「変形」と、段階的な要素出現を制御する演出機能。",
        "変形（Morph）は前後スライドに存在する共通オブジェクト（!!接頭辞での明示対応も可）を自動追跡して移動・拡大縮小を補間する。アニメーションウィンドウでは開始タイミング（クリック時/直前と同時/直後）と軌跡・トリガーを緻密に制御する。",
        "全体システム構成図から特定マイクロサービス部分だけを次スライドで拡大表示する際、変形切り替えを使って聴衆の視線を自然に誘導する。",
        "morph|変形|画面切り替え|アニメーション|アニメーションウィンドウ|mos powerpoint"
      ],
      [
        "sw-powerpoint-presenter-view",
        "PowerPoint Presenter View & Rehearse",
        "発表者ツール＆リハーサル・タイミング記録機能",
        "intermediate",
        "投影画面にはスライドのみを映しつつ、手元画面で発表者ノート・次スライド・経過時間を確認できる本番支援と事前練習機能。",
        "デュアルディスプレイ時に発表者ツールでカンペ確認・レーザーポインター・特定スライドへのジャンプ・画面ブラックアウトを行える。リハーサル（Presenter Coach含む）で各スライド所要時間の計測や話す速度・フィラー語のフィードバックを得られる。",
        "15分厳守の顧客プレゼン前にリハーサル機能で時間配分を調整し、本番では発表者ツールで想定問答メモと残り時間を確認しながらスムーズに登壇する。",
        "presenter view|発表者ツール|発表者ノート|リハーサル|presenter coach|mos powerpoint"
      ],
      [
        "sw-m365-copilot",
        "Microsoft 365 Copilot",
        "Microsoft Graph統合型エンタープライズAIアシスタント",
        "intermediate",
        "Word・Excel・PowerPoint・Outlook・Teamsに統合され、社内メールや会議・ファイルを横断参照して業務文書や分析を支援する生成AI。",
        "Microsoft Graph経由でユーザー本人の閲覧権限範囲内のSharePoint文書・Teams会議文字起こし・メールをグラウンディング情報として取得し、テナント境界内でLLM推論を行う。入力や出力が基盤モデルの学習に利用されない企業向け保護を備える。",
        "Teamsの定例会議後にCopilotで議事録と宿題一覧を自動作成し、関連するWord企画書を基にPowerPoint提案スライドのたたき台を数分で生成する。",
        "microsoft 365 copilot|m365 copilot|copilot|コパイロット|microsoft graph|オフィスai"
      ],
      [
        "sw-teams-sharepoint",
        "Microsoft Teams & SharePoint",
        "企業向けチャット・会議＆イントラネット文書管理基盤",
        "intermediate",
        "リアルタイムのチャット・オンライン会議を担うTeamsと、ドキュメントライブラリ・版管理・権限統制の土台となるSharePointの統合基盤。",
        "Teamsのチャネルに共有されたファイルは裏側のSharePointサイトライブラリに保存され、チェックイン/アウト、バージョン履歴、メタデータ列、Entra ID連動のアクセス制御、Power Automate承認フローと一体化して動作する。",
        "プロジェクトごとにTeamsチームを作成して日常連絡とWeb会議を行い、設計書は紐づくSharePointライブラリで版管理と閲覧権限を統制しながら共同編集する。",
        "microsoft teams|sharepoint|チームズ|シェアポイント|ドキュメントライブラリ|共同編集|microsoft 365"
      ],
      [
        "sw-salesforce-platform",
        "Salesforce Platform",
        "マルチテナント型エンタープライズCRM・ローコードPaaS",
        "intermediate",
        "顧客管理（CRM）から独自業務アプリ構築までをメタデータ駆動のクラウド基盤上で統合提供するSalesforceの中核プラットフォーム。",
        "マルチテナント環境でガバナー制限により資源の公平性を保ちつつ、標準/カスタムオブジェクト、項目、検証ルール、ページレイアウト、自動化フロー、Apexコード、REST/Bulk APIをすべてメタデータとして管理し年3回の無停止バージョンアップを行う。",
        "営業管理の標準オブジェクトに加え、自社独自の保守契約カスタムオブジェクトと承認ワークフローをノーコード中心で構築し数週間で全社展開する。",
        "salesforce|salesforce platform|セールスフォース|crm|paas|マルチテナント|メタデータ駆動"
      ],
      [
        "sw-salesforce-app-builder",
        "Salesforce Lightning App Builder",
        "ドラッグ＆ドロップUI画面構成・動的フォーム設計ツール",
        "intermediate",
        "標準コンポーネントやカスタムLWCをキャンバスへ配置し、コードを書かずにレコードページ・ホームページ・アプリページを設計するツール。",
        "Dynamic Formsやコンポーネント表示条件（Component Visibility）により、項目値・ユーザープロファイル・デバイス種別に応じて表示項目やパネルを動的に切り替え、デスクトップとモバイル双方へ即座に割り当てられる。",
        "商談レコードページ上で「受注確度70%以上」のときだけ承認申請パネルと契約チェックリストを表示するようLightning App Builderの表示条件を設定する。",
        "lightning app builder|app builder|dynamic forms|レコードページ|画面設計|salesforce app builder"
      ],
      [
        "sw-salesforce-sales-cloud",
        "Salesforce Sales Cloud",
        "営業支援（SFA）・パイプライン管理クラウド",
        "intermediate",
        "見込み客（リード）獲得から取引先・商談フェーズ管理・見積・売上予測まで、営業プロセス全体を可視化・標準化するCRM製品。",
        "リード変換によって取引先・取引先責任者・商談を自動関連付けし、セールスパス（Sales Path）で各フェーズの必須項目とガイダンスを提示する。商品・価格表・見積（Quotes）・売上予測（Forecasts）・テリトリー管理を連携させる。",
        "展示会で獲得したリードを自動割り当てし、商談フェーズごとの受注確度と四半期売上予測を営業マネージャーとリアルタイム共有して案件停滞を防ぐ。",
        "sales cloud|セールスクラウド|sfa|リード|商談|opportunity|パイプライン|売上予測"
      ],
      [
        "sw-salesforce-service-cloud",
        "Salesforce Service Cloud",
        "カスタマーサポート・コンタクトセンター統合CRM",
        "intermediate",
        "電話・メール・チャット・Webからの顧客問い合わせをケースとして一元管理し、SLA遵守と初回解決率向上を支えるサポート基盤。",
        "Service Consoleのマルチタブ画面で顧客履歴・ナレッジ記事・エンタイトルメント（保守契約）・マイルストーン（応答期限）を並列表示し、エスカレーションルールやWeb-to-Case/Email-to-Case、セルフサービスポータルと統合運用する。",
        "重要顧客から障害メールが届くと自動で高優先度ケースを起票し、2時間以内の一次回答マイルストーン監視と関連ナレッジ候補の自動提示で迅速解決を図る。",
        "service cloud|サービスクラウド|ケース管理|service console|ナレッジ|sla|エンタイトルメント"
      ],
      [
        "sw-salesforce-agentforce",
        "Salesforce Agentforce",
        "自律型AIエージェント構築・実行プラットフォーム",
        "intermediate",
        "CRMデータと業務アクションを安全に連携させ、顧客対応・営業支援・社内業務を自律遂行するSalesforceのAIエージェント基盤。",
        "Atlas Reasoning Engineがユーザー意図を分析してTopic（業務領域）とInstructions（手順・制約）を選択し、Flow・Apex・Prompt Template・Data Cloud検索などのActionを反復実行する。Einstein Trust Layer経由で権限遵守と監査を保証する。",
        "ECサイトの問い合わせ窓口にAgentforceエージェントを配置し、注文状況照会から返品要件の確認、条件を満たす返品ケース作成と返送ラベル案内までを自律完了させる。",
        "agentforce|エージェントフォース|atlas reasoning engine|topic|agent builder|salesforce ai"
      ],
      [
        "sw-salesforce-data-cloud",
        "Salesforce Data Cloud",
        "リアルタイム顧客データ基盤（CDP）・統合プロファイル",
        "intermediate",
        "複数CRM・EC・ERP・データレイクに分散した顧客データを統合し、単一の顧客像（Unified Profile）とリアルタイムセグメントを作る基盤。",
        "Data Streamsで外部データを取り込み、標準データモデル（DMO）へマッピングしたうえでIdentity Resolution（名寄せルール）により重複人物を統合する。Zero Copy連携でSnowflake/Databricks等と複製なし参照でき、AgentforceやRAGの根拠データにもなる。",
        "Web閲覧履歴、店舗購買履歴、コールセンター履歴をData Cloudで名寄せし、解約リスクが高い顧客セグメントへ即座にフォロー施策とパーソナライズ提案を発火させる。",
        "data cloud|salesforce data cloud|cdp|unified profile|identity resolution|dmo|zero copy"
      ],
      [
        "sw-salesforce-flow",
        "Salesforce Flow (Record-Triggered / Screen)",
        "宣言的業務プロセス自動化・対話画面ビルダー",
        "intermediate",
        "レコード更新契機のバックグラウンド処理から対話型ウィザード画面までをノーコード/ローコードで構築するSalesforce標準自動化基盤。",
        "Record-Triggered Flow（保存前高速項目更新/保存後関連処理）、Screen Flow（ユーザー対話入力）、Schedule-Triggered Flow、Autolaunched Flowを使い分け、分岐・ループ・サブフロー・エラーパスを視覚的に設計できる。",
        "商談がClosed Wonへ更新された際にRecord-Triggered Flowで契約レコード作成と営業チームへのSlack/タスク通知を自動実行し、定型手続きはScreen Flowで案内する。",
        "salesforce flow|flow builder|record-triggered flow|screen flow|フロー|自動化|ノーコード"
      ],
      [
        "sw-salesforce-apex",
        "Salesforce Apex",
        "Salesforce独自オブジェクト指向サーバーサイド言語",
        "advanced",
        "Javaに似た強い型付け構文を持ち、複雑な業務ロジック・トリガー・バッチ処理・外部API連携をSalesforceサーバー上で実行する言語。",
        "マルチテナント保護のためSOQL発行回数やDML回数などのガバナー制限が厳格に適用される。複数レコードの一括処理（バルク化）、共有設定を尊重するwith sharing宣言、非同期実行（Queueable/Batch/Future）、本番デプロイ時のテストカバレッジ75%以上が必須となる。",
        "大量データインポート時にもガバナー制限を超えないよう、トリガー内でループSOQLを避けMap/Setで一括集計して親取引先の最新取引金額を更新するハンドラクラスを実装する。",
        "apex|エイペックス|apex trigger|ガバナー制限|バルク化|with sharing|salesforce developer"
      ],
      [
        "sw-salesforce-soql-sosl",
        "Salesforce SOQL & SOSL",
        "オブジェクト照会言語（SOQL）＆横断全文検索言語（SOSL）",
        "intermediate",
        "Salesforceデータベースから条件一致レコードを構造取得するSOQLと、複数オブジェクトを横断して全文検索するSOSLの2つのクエリ言語。",
        "SOQLは単一オブジェクトと親子リレーション（ドット記法・サブクエリ）を対象に厳密な絞り込み・集計を行い、WITH USER_MODEで権限を強制できる。SOSLはFIND句で取引先・取引先責任者・リード等の複数オブジェクトにまたがるテキスト検索を高速実行する。",
        "特定取引先に紐づくオープン商談の合計金額を取得するにはSOQLの集計クエリを使い、電話番号や社名断片から顧客関連レコードを横断検索する画面にはSOSLを採用する。",
        "soql|sosl|salesforce query|リレーションクエリ|with user_mode|全文検索|salesforce developer"
      ],
      [
        "sw-salesforce-lwc",
        "Salesforce Lightning Web Components (LWC)",
        "Web標準ベースのモダンUIコンポーネントフレームワーク",
        "advanced",
        "Custom Elements・Shadow DOM・ES ModulesなどのWeb標準技術に準拠し、高速で再利用性の高いSalesforceカスタム画面を開発する仕組み。",
        "HTMLテンプレート、JavaScriptコントローラー、CSS、メタXMLのバンドルで構成され、@apiによる親からの公開プロパティ、@wireによるLightning Data Service/Apexキャッシュ連携、カスタムイベントによる親子間通信で軽量かつ安全に動作する。",
        "標準レコード画面では表現できない多段階の見積シミュレーション表をLWCで実装し、Lightning App Builderから商談ページへ配置して入力値をリアルタイム計算・保存する。",
        "lwc|lightning web components|ライトニングwebコンポーネント|@wire|@api|lds|shadow dom"
      ],
      [
        "sw-salesforce-permission-sets",
        "Salesforce Permission Sets & Profiles",
        "機能・オブジェクト・項目レベルの権限管理モデル",
        "intermediate",
        "ユーザーに割り当てる基本構成（プロファイル）と、最小権限原則で機能・オブジェクト・項目アクセスを積み上げる権限セットの仕組み。",
        "1ユーザーに1つ必須のプロファイルでログイン時間・IP制限・既定アプリを定め、オブジェクト/項目/カスタム権限の付与は権限セットと権限セットグループへ集約するのがベストプラクティスである。ミュート権限セットで特定権限のみ例外除外もできる。",
        "全営業メンバーに最小権限の共通プロファイルを割り当てたうえで、見積承認権限やレポートエクスポート権限は役割別の権限セットグループで柔軟に付与・剥奪する。",
        "permission sets|profiles|権限セット|プロファイル|権限セットグループ|fls|最小権限|salesforce admin"
      ],
      [
        "sw-salesforce-sharing-owd",
        "Salesforce Sharing Rules & OWD",
        "組織の共有設定（OWD）・ロール階層・共有ルールによるレコードアクセス制御",
        "intermediate",
        "どのレコードを誰が閲覧・編集できるかを、最も厳格なベースライン（OWD）から段階的に広げて設計するレコードレベルセキュリティ。",
        "組織の共有設定（非公開/公開参照のみ/公開参照・更新可能）で全レコードの最低アクセス水準を決め、ロール階層による上位者への自動開放、条件/所有者ベースの共有ルール、チーム共有、手動共有で例外的にアクセス権を拡張する。",
        "商談のOWDを「非公開」に設定して担当営業と上長ロールのみ閲覧可能としつつ、大型案件（1,000万円以上）だけは条件ベース共有ルールで経営企画グループへ参照共有する。",
        "owd|sharing rules|組織の共有設定|共有ルール|ロール階層|レコードアクセス|salesforce admin"
      ],
      [
        "sw-salesforce-reports-dashboards",
        "Salesforce Reports & Dashboards",
        "リアルタイムCRMレポート・KPIダッシュボード可視化",
        "intermediate",
        "Salesforce上の営業・サポートデータを条件抽出・グルーピング集計し、グラフやゲージで経営・現場KPIを可視化する分析機能。",
        "レポートタイプで対象オブジェクト結合を定義し、表形式・サマリー・マトリックス・結合レポートを作成できる。ダッシュボードは最大20コンポーネントを配置でき、動的ダッシュボードや実行ユーザー設定により閲覧者権限に沿った集計を表示する。",
        "営業部長向けダッシュボードに「今期目標達成率ゲージ」「フェーズ別商談パイプライン」「停滞案件リスト」を並べ、毎朝の定期購読メールで自動配信する。",
        "salesforce reports|dashboards|レポート|ダッシュボード|レポートタイプ|動的ダッシュボード|kpi"
      ],
      [
        "sw-salesforce-omni-channel",
        "Salesforce Omni-Channel & Case Assignment",
        "問い合わせ自動振り分け・リアルタイム負荷分散ルーティング",
        "intermediate",
        "ケースやチャット・通話などの対応業務を、オペレーターの稼働状態・スキル・対応容量に応じて最適な担当者へ自動配分する機能。",
        "Case Assignment Rulesで初期キューや所有者を決定し、Omni-Channelがキューベース・スキルベース・外部ルーティングにより、オンライン状態かつキャパシティに空きのあるエージェントへ優先度順にプッシュ配信する。",
        "英語対応と製品Aの専門スキルを要する緊急ケースが発生した際、Omni-Channelのスキルベースルーティングで該当スキルを持ち現在対応件数に余裕がある担当者へ自動着信させる。",
        "omni-channel|オムニチャネル|case assignment|スキルベースルーティング|キュー|service cloud"
      ],
      [
        "sw-salesforce-einstein-trust",
        "Salesforce Einstein Trust Layer",
        "生成AI向けセキュリティ・PIIマスキング・ゼロデータ保持ゲートウェイ",
        "intermediate",
        "Salesforceから外部・内部LLMへプロンプトを送受信する際、個人情報保護・権限検査・毒性検知・監査記録を強制する安全層。",
        "動的グラウンディング時にユーザー権限を遵守し、プロンプト送信前に氏名・メール等のPIIをトークンへ自動マスクする。外部LLMプロバイダーとのゼロデータ保持（Zero Data Retention）契約のもと、応答受信後にデマスク・有害性スコア評価・監査ログ記録を行う。",
        "顧客サポート担当がAIで返信案を生成する際、顧客の氏名やクレジットカード番号が外部LLMへ生データのまま送信されないようEinstein Trust Layerで自動マスクして保護する。",
        "einstein trust layer|トラストレイヤー|piiマスキング|zero data retention|llmセキュリティ|agentforce"
      ],
      [
        "sw-salesforce-sandbox-changesets",
        "Salesforce Sandbox & Change Sets",
        "開発・検証分離環境＆リリース変更管理",
        "intermediate",
        "本番環境へ影響を与えずに開発・結合テスト・UATを行う複製環境（Sandbox）と、メタデータ構成を環境間移行する変更セットの仕組み。",
        "SandboxにはDeveloper・Developer Pro・Partial Copy・Fullの4種があり、データ容量や更新間隔に応じて開発〜性能試験に使い分ける。変更セットまたはSalesforce CLI/DevOps Centerを用いて検証済みメタデータを本番へ安全にデプロイする。",
        "新機能フローとApexをDeveloper Sandboxで単体実装し、Partial Copy Sandboxで業務担当者UATを実施した後に変更セットの事前検証を経て本番リリースする。",
        "salesforce sandbox|change sets|サンドボックス|変更セット|full sandbox|devops center|リリース管理"
      ],
      [
        "sw-sap-s4hana-cloud",
        "SAP S/4HANA Cloud Public Edition",
        "SaaS型インメモリ次世代クラウドERP",
        "intermediate",
        "SAP HANAインメモリDBを基盤に、財務会計・調達・販売・製造などの基幹業務を標準ベストプラクティスで迅速導入・自動更新するクラウドERP。",
        "財務会計と管理会計を単一仕訳テーブル（Universal Journal / ACDOCA）へ統合してリアルタイム決算を実現する。Clean Core原則のもとコア改変を行わず、標準構成とアップグレード安全な拡張で年2回のリリース更新を継続適用する。",
        "複数拠点の受発注・在庫・請求・財務仕訳をSAP S/4HANA Cloud Public Editionへ統合し、月次決算を待たずに日次で部門別収益をリアルタイム把握する。",
        "sap s/4hana cloud|s4hana|public edition|universal journal|acdoca|clean core|クラウドerp"
      ],
      [
        "sw-sap-fiori-launchpad",
        "SAP Fiori Launchpad",
        "ロールベースSAP業務アプリ統合ポータル画面",
        "intermediate",
        "SAP S/4HANAなどの業務アプリをユーザーの担当ロールに応じてタイル・スペース・ページ形式で一元表示する標準Web UI入口。",
        "ビジネスロールに紐づくスペース・ページ・カタログによって、財務担当や購買担当それぞれに必要なアプリとリアルタイムKPI数値タイルのみを表示する。グローバル検索、通知センター、画面バリアントのパーソナライズにも対応する。",
        "購買担当者がSAP Fiori Launchpadにログインすると、承認待ち購買発注件数がタイルに即時表示され、1クリックで発注承認アプリへ遷移して処理できる。",
        "sap fiori|fiori launchpad|フィオリ|ラウンチパッド|ビジネスロール|スペース|タイル|sap ui"
      ],
      [
        "sw-sap-btp",
        "SAP Business Technology Platform (SAP BTP)",
        "SAP統合クラウド開発・データ・連携・AIプラットフォーム",
        "intermediate",
        "Clean Coreを保ったままSAP S/4HANAのサイドバイサイド拡張、システム間連携、データ分析、業務自動化、AI活用を実現するPaaS基盤。",
        "Global Account・Directory・Subaccountの階層で環境や権限を分離し、Cloud Foundry・Kyma（Kubernetes）・ABAP Environmentの実行基盤とSAP HANA Cloud、Connectivity/Destination、XSUAA認証サービスを統合提供する。",
        "S/4HANA本体をカスタマイズせず、SAP BTP上に取引先向け出荷確認Webアプリをサイドバイサイド構築し、Destination経由で安全にS/4HANA OData APIと連携させる。",
        "sap btp|business technology platform|サブアカウント|cloud foundry|kyma|clean core|サイドバイサイド拡張"
      ],
      [
        "sw-sap-abap-cloud-rap",
        "SAP ABAP Cloud & RAP (RESTful ABAP Programming)",
        "クラウド対応ABAP開発モデル＆Fiori/ODataアプリ基盤",
        "advanced",
        "リリース済み公開APIのみを利用するアップグレード安全なABAP Cloudと、ODataサービスおよびFioriアプリを効率構築するRAP開発モデル。",
        "ABAP Cloudは制限構文と公開済みオブジェクト（Released APIs）のみを許可しClean Coreを保証する。RAPはCDSデータモデル、Behavior Definition/Implementation（検証・決定・ドラフト制御）、Service Definition/Bindingの3層でトランザクション対応Web APIを自動生成する。",
        "S/4HANA Cloud上の開発者拡張（Developer Extensibility）として、CDSビューとRAPビジネスオブジェクトで社内承認付きカスタム出荷指示Fioriアプリを構築する。",
        "abap cloud|rap|restful abap programming|behavior definition|released api|clean core|sap開発"
      ],
      [
        "sw-sap-cds-views",
        "SAP Core Data Services (CDS Views)",
        "SAP HANA最適化セマンティックデータモデル定義層",
        "intermediate",
        "SAPデータベース層で複雑な結合・集計・権限チェック・UI注釈を宣言的に定義し、コードプッシュダウンで高速実行するデータモデリング基盤。",
        "SQLをベースにアソシエーション（関連定義）、アクセス制御（DCL）、分析・UI用アノテーション（@UI、@Analytics等）を付与してビューエンティティを構築する。VDM（Virtual Data Model）の基本/コンポジット/消費ビューの階層で再利用性を高める。",
        "販売伝票ヘッダーと明細テーブルを結合し通貨換算と金額集計を行うCDS View Entityを定義し、そのままFiori一覧レポートやSAP Analytics Cloudのデータソースとして公開する。",
        "cds views|core data services|view entity|vdm|アノテーション|コードプッシュダウン|sap hana"
      ],
      [
        "sw-sap-cloud-alm",
        "SAP Cloud ALM",
        "クラウドSAP向け導入・テスト・運用統合ライフサイクル管理",
        "intermediate",
        "SAP Activate手法に沿った導入プロジェクト管理、テスト実行、変更移送から、本番稼働後の監視・障害対応までを一元管理するクラウドALM基盤。",
        "導入（Implementation）領域でベストプラクティス業務プロセス、Fit-to-Standard要件、タスク、テストケースを管理し、運用（Operations）領域でジョブ監視・連携監視・リアルユーザー監視・異常アラート自動化をSaaSとして追加ライセンス不要で提供する。",
        "S/4HANA Cloud導入時にSAP Cloud ALMで業務プロセスごとのFit-to-Standardギャップ要件と受入テスト進捗を追跡し、稼働後は夜間バッチとAPI連携エラーを常時監視する。",
        "sap cloud alm|cloud alm|calm|sap activate|fit-to-standard|ライフサイクル管理|運用監視"
      ],
      [
        "sw-sap-cbc",
        "SAP Central Business Configuration (CBC)",
        "S/4HANA Cloud向け一元スコープ設定・組織構造構成基盤",
        "intermediate",
        "SAP S/4HANA Cloud Public Editionの導入範囲（スコープ）選定、国別要件、会社コード等の組織構造、各種業務設定を一元管理する構成ツール。",
        "業務シナリオの選択（Scoping）から組織構造（Org Structure）の視覚的定義、アクティビティ一覧によるパラメータ設定、開発・テスト・本番の3システムランドスケープへの設定展開までをガイド付きワークフローで標準化する。",
        "新規海外子会社をS/4HANA Cloudへ追加展開する際、SAP CBCで該当国の法要件スコープと会社コード・購買組織を追加設定し、検証環境経由で本番へ安全反映する。",
        "sap cbc|central business configuration|スコープ設定|組織構造|s/4hana cloud|導入設定"
      ],
      [
        "sw-sap-integration-suite",
        "SAP Integration Suite",
        "SAP BTP上のエンタープライズiPaaS・API連携基盤",
        "intermediate",
        "SAP製品間や外部SaaS・オンプレミス業務システム同士を、事前定義連携パッケージとAPI管理で安全・高速に接続する統合基盤。",
        "Cloud Integration（連携フロー設計・データ変換・ルーティング）、API Management（認証・流量制御・公開）、Event Mesh（イベント駆動連携）、Integration Advisorを統合し、SAP Business Accelerator Hubの標準テンプレートを活用できる。",
        "Salesforceで受注確定した商談データをSAP Integration Suiteの連携フローで変換・認証し、SAP S/4HANA Cloudの受注伝票APIへリアルタイム連携する。",
        "sap integration suite|cloud integration|cpi|ipaas|api management|event mesh|システム連携"
      ],
      [
        "sw-sap-build-process-automation",
        "SAP Build Process Automation",
        "ローコード承認ワークフロー＆RPA業務自動化サービス",
        "intermediate",
        "承認プロセス設計、ビジネスルール判定、画面操作RPAボット、AI文書抽出を組み合わせてSAP周辺業務を自動化するBTPサービス。",
        "ドラッグ＆ドロップのビジュアルエディタで多段階承認フローと決定表（Decision Table）を定義し、Document Information ExtractionやデスクトップRPAエージェントを組み込んで、S/4HANAへの伝票登録や例外承認を無人化・省力化する。",
        "取引先から届く請求書PDFをAIで自動読み取りし、金額に応じた承認ルートをSAP Build Process Automationで回覧したうえでS/4HANAへ自動計上する。",
        "sap build process automation|sbpa|rpa|ワークフロー|承認フロー|ローコード|sap build"
      ],
      [
        "sw-sap-joule",
        "SAP Joule (Business AI)",
        "SAPアプリケーション横断型ビジネスAIコパイロット",
        "intermediate",
        "SAP S/4HANA・SuccessFactors・Ariba等の画面に組み込まれ、自然言語で業務照会・画面遷移・分析・処理実行を支援するSAP公式AIアシスタント。",
        "SAPのビジネスデータ構造とユーザー権限・ロールを理解したうえで、ナビゲーション支援、トランザクション要約、例外原因の解説、さらに複数業務にまたがるJoule Agentsによる協調タスク実行をSAP AI Coreの統制基盤上で提供する。",
        "購買マネージャーがFiori画面からJouleへ「今月納期遅延している主要仕入先の発注一覧を出して」と尋ね、該当発注の抽出と督促アクション画面へ即座に遷移する。",
        "sap joule|joule|ジュール|sap business ai|ビジネスai|aiコパイロット|joule agents"
      ],
      [
        "sw-sap-analytics-cloud",
        "SAP Analytics Cloud (SAC)",
        "BI・経営計画（Planning）・予測分析統合クラウド",
        "intermediate",
        "経営ダッシュボード可視化（BI）、予算策定・シミュレーション（Planning）、機械学習による将来予測を1画面で統合提供する分析SaaS。",
        "S/4HANA CloudやSAP Datasphereへのライブデータ接続によりデータ複製なしで最新実績を分析でき、ストーリー画面上で予算のトップダウン配賦・バージョニング・What-Ifシミュレーションと予測シナリオを同一モデル上で実行できる。",
        "CFOや事業部長がSAP Analytics Cloudのストーリーでリアルタイム売上実績と予算差異を確認し、為替変動シナリオを反映した下期着地見込みをその場で試算する。",
        "sap analytics cloud|sac|bi|経営計画|ライブ接続|ストーリー|予測分析|datasphere"
      ],
      [
        "sw-sap-ariba",
        "SAP Ariba / Procurement",
        "クラウド調達・購買・サプライヤーネットワーク基盤",
        "intermediate",
        "購買依頼・見積比較・契約管理・発注・請求照合まで（Source-to-Pay）をサプライヤー企業とオンライン連携して効率化する調達SaaS。",
        "世界最大級の企業間取引網SAP Business Networkと直結し、カタログ購買（Guided Buying）、電子入札（Sourcing）、サプライヤーリスク評価、三点照合（発注・入庫・請求書）をS/4HANA財務会計と密連携して不正・コスト漏出を防ぐ。",
        "間接材の発注をSAP Aribaのカタログ購買へ統一し、承認後の発注書送信から仕入先の電子請求書受領・S/4HANA自動照合までをペーパーレス化する。",
        "sap ariba|ariba|アリバ|調達|購買管理|source-to-pay|sap business network|guided buying"
      ],
      [
        "sw-sap-successfactors",
        "SAP SuccessFactors",
        "クラウド人事・タレントマネジメント（HCM）スイート",
        "intermediate",
        "人事マスタ・採用・オンボーディング・目標評価・育成・報酬管理まで、従業員ライフサイクル全体を支えるSAPのクラウド人事基盤。",
        "Employee Centralを中核データモデルとし、組織階層・役職・就業情報をグローバル基準で一元管理しながら、Performance & GoalsやLearning、Recruitingモジュール、さらにS/4HANAの原価センター・給与・ID管理とリアルタイム同期する。",
        "新入社員の採用確定からEmployee Centralへの自動登録、入社前オンボーディング手続き、配属部署の権限プロビジョニング、初年度目標設定までを一貫管理する。",
        "sap successfactors|successfactors|サクセスファクターズ|hcm|人事システム|employee central|タレントマネジメント"
      ],
      [
        "sw-slack",
        "Slack",
        "チャネル型ビジネスチャット・ワークフロー連携ハブ",
        "intermediate",
        "プロジェクトや部署ごとのチャネルとスレッドで社内外の会話を整理し、各種SaaS通知や自動化ボットを集約する業務コミュニケーション基盤。",
        "公開/非公開チャネル、スレッド返信、ハドルミーティング、検索演算子に加え、Block KitによるリッチUIメッセージ、Incoming Webhooks、Bolt SDK、Workflow Builderにより障害検知・承認・デプロイ通知の操作ハブとして機能する。",
        "本番監視アラートを専用の障害対応チャネルへ自動通知し、Block Kitボタンからインシデントチケット起票と対応担当者アサインをSlack上で完結させる。",
        "slack|スラック|ビジネスチャット|チャネル|block kit|webhook|workflow builder"
      ],
      [
        "sw-notion",
        "Notion",
        "ブロック型オールインワンWiki・ドキュメント・軽量DBワークスペース",
        "intermediate",
        "テキスト・表・コード・埋め込みをブロック単位で柔軟に組み合わせ、社内Wiki・議事録・タスク管理データベースを統合できるコラボレーション基盤。",
        "すべてのページとリレーショナルデータベース項目が統一ブロックモデルで構成され、同一DBをテーブル・カンバン・カレンダー・タイムラインなど複数ビューで切り替え表示できる。権限共有、テンプレート、API連携、Notion AI要約も備える。",
        "開発チームの仕様書Wiki、スプリント課題データベース、定例議事録をNotion上でリレーション紐づけし、新メンバーのオンボーディング資料を一元管理する。",
        "notion|ノーション|社内wiki|ナレッジベース|データベースビュー|ドキュメント管理"
      ],
      [
        "sw-jira-confluence",
        "Jira / Confluence",
        "Atlassian アジャイル課題追跡＆チームドキュメント基盤",
        "intermediate",
        "スクラム/カンバンによる開発チケット管理のJiraと、要件定義書・設計書・運用手順書を蓄積するConfluenceの連携スイート。",
        "Jiraはエピック・ストーリー・バグなどの課題階層、ワークフロー遷移、JQL高度検索、Gitブランチ/PR自動連動を提供する。Confluenceはスペース・ページ階層と共同編集を備え、仕様ページからJira課題を直接起票・進捗埋め込みできる。",
        "Confluenceの要件定義ページから開発タスクをJiraスプリントへ起票し、GitHubのPRマージに連動してJiraステータスを自動完了させ、リリースノートをConfluenceへ自動出力する。",
        "jira|confluence|ジラ|コンフルエンス|atlassian|jql|アジャイル|チケット管理|スクラム"
      ]
    ]
  });

  window.IT_CODE_EXAMPLES = window.IT_CODE_EXAMPLES || {};

  window.IT_CODE_EXAMPLES["sw-excel-xlookup-index-match"] = [
    "Excel Formula",
    "=XLOOKUP(A2, 商品マスタ!$A$2:$A$500, 商品マスタ!$D$2:$D$500, \"未登録\", 0)\n\n' 旧版Excel互換（INDEX + MATCHによる完全一致検索）\n=IFERROR(INDEX(商品マスタ!$D$2:$D$500, MATCH(A2, 商品マスタ!$A$2:$A$500, 0)), \"未登録\")",
    "商品コード（A2）をキーに単価列を完全一致検索し、該当なし時に「未登録」を返すXLOOKUPと旧版互換のINDEX/MATCH式です。",
    "Exact-match lookup with a fallback label using XLOOKUP alongside the legacy-compatible INDEX/MATCH equivalent."
  ];

  window.IT_CODE_EXAMPLES["sw-excel-power-query"] = [
    "Power Query M",
    "let\n    Source = Csv.Document(File.Contents(\"C:\\Data\\sales_2025.csv\"), [Delimiter=\",\", Encoding=65001, QuoteStyle=QuoteStyle.None]),\n    PromotedHeaders = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),\n    Typed = Table.TransformColumnTypes(PromotedHeaders, {{\"OrderDate\", type date}, {\"Region\", type text}, {\"Amount\", Int64.Type}}),\n    Filtered = Table.SelectRows(Typed, each [Amount] > 0),\n    Grouped = Table.Group(Filtered, {\"Region\"}, {{\"TotalSales\", each List.Sum([Amount]), type number}, {\"OrderCount\", each Table.RowCount(_), Int64.Type}})\nin\n    Grouped",
    "UTF-8のCSVを読み込み、見出し昇格・型変換・有効金額抽出・地域別集計までを再現可能な手順として記録したPower Query Mスクリプトです。",
    "Power Query M script that loads a UTF-8 CSV, promotes headers, casts types, filters positive rows, and groups sales by region."
  ];

  window.IT_CODE_EXAMPLES["sw-excel-macros-vba"] = [
    "VBA",
    "Option Explicit\n\nPublic Sub BuildRegionSummary()\n    Dim wsSrc As Worksheet, wsOut As Worksheet\n    Dim lastRow As Long, i As Long\n    Dim regions As Variant\n\n    Set wsSrc = ThisWorkbook.Worksheets(\"Sales\")\n    Set wsOut = ThisWorkbook.Worksheets(\"Summary\")\n    lastRow = wsSrc.Cells(wsSrc.Rows.Count, \"A\").End(xlUp).Row\n    regions = Array(\"関東\", \"関西\", \"中部\", \"九州\")\n\n    wsOut.Range(\"A1:B1\").Value = Array(\"地域\", \"売上合計\")\n    For i = LBound(regions) To UBound(regions)\n        wsOut.Cells(i + 2, 1).Value = regions(i)\n        wsOut.Cells(i + 2, 2).Value = Application.WorksheetFunction.SumIfs( _\n            wsSrc.Range(\"C2:C\" & lastRow), wsSrc.Range(\"B2:B\" & lastRow), regions(i))\n    Next i\nEnd Sub",
    "Option Explicitで変数宣言を強制し、明細シートの最終行を動的取得してSUMIFS集計結果をサマリーシートへ転記するVBAマクロです。",
    "VBA macro with Option Explicit that detects the last data row and populates a regional summary sheet using WorksheetFunction.SumIfs."
  ];

  window.IT_CODE_EXAMPLES["sw-excel-dynamic-arrays"] = [
    "Excel Formula",
    "' 関東エリアかつ売上10万円以上の明細を金額降順（4列目）で動的抽出\n=SORT(FILTER(SalesTbl, (SalesTbl[Region]=\"関東\") * (SalesTbl[Amount]>=100000), \"該当なし\"), 4, -1)\n\n' 重複を除いた担当者一覧を昇順スピル生成（例: F2セル）\n=SORT(UNIQUE(SalesTbl[Owner]))\n\n' スピル範囲（F2#）を参照して担当者別売上合計を一括計算\n=SUMIFS(SalesTbl[Amount], SalesTbl[Owner], F2#)",
    "構造化テーブルに対してFILTER・SORT・UNIQUEとスピル参照演算子（#）を組み合わせ、元表の増減に自動追従する動的集計式です。",
    "Dynamic array formulas combining FILTER, SORT, UNIQUE, and the spill range operator (#) for auto-expanding Excel 365 summaries."
  ];

  window.IT_CODE_EXAMPLES["sw-salesforce-apex"] = [
    "Apex",
    "public with sharing class OpportunityTriggerHandler {\n    public static void syncAccountLatestAmount(List<Opportunity> newList, Map<Id, Opportunity> oldMap) {\n        Map<Id, Decimal> accountAmounts = new Map<Id, Decimal>();\n        for (Opportunity opp : newList) {\n            Opportunity prev = oldMap != null ? oldMap.get(opp.Id) : null;\n            Boolean closedWonNow = opp.StageName == 'Closed Won' && (prev == null || prev.StageName != 'Closed Won');\n            if (closedWonNow && opp.AccountId != null && opp.Amount != null) {\n                accountAmounts.put(opp.AccountId, opp.Amount);\n            }\n        }\n        if (accountAmounts.isEmpty()) return;\n\n        List<Account> updates = new List<Account>();\n        for (Id accId : accountAmounts.keySet()) {\n            updates.add(new Account(Id = accId, Latest_Won_Amount__c = accountAmounts.get(accId)));\n        }\n        update as user updates;\n    }\n}",
    "with sharingとupdate as userで権限を遵守し、ループ外で一括DML更新（バルク化）を行うSalesforce Apexトリガーハンドラの実装例です。",
    "Bulkified Salesforce Apex trigger handler enforcing sharing and user-mode DML outside loops to respect governor limits."
  ];

  window.IT_CODE_EXAMPLES["sw-salesforce-soql-sosl"] = [
    "SOQL / SOSL",
    "-- SOQL: 取引先別の受注済み商談件数と合計金額をユーザー権限モードで集計\nSELECT Account.Name, COUNT(Id) wonCount, SUM(Amount) totalWon\nFROM Opportunity\nWHERE StageName = 'Closed Won' AND CloseDate = THIS_FISCAL_YEAR\nWITH USER_MODE\nGROUP BY Account.Name\nHAVING SUM(Amount) >= 1000000\nORDER BY SUM(Amount) DESC\nLIMIT 20\n\n-- SOSL: 複数オブジェクト横断の全文検索\nFIND 'Cloud*' IN ALL FIELDS RETURNING Account(Id, Name), Contact(Id, Name, Email LIMIT 10)",
    "WITH USER_MODE付きのSOQL集計クエリと、取引先・取引先責任者を横断検索するSOSLクエリの使い分け例です。",
    "Contrasting a user-mode SOQL aggregate query on Opportunity with a cross-object SOSL full-text search."
  ];

  window.IT_CODE_EXAMPLES["sw-salesforce-lwc"] = [
    "JavaScript (LWC)",
    "import { LightningElement, api, wire } from 'lwc';\nimport getOpenCases from '@salesforce/apex/CaseSummaryController.getOpenCases';\n\nexport default class AccountOpenCases extends LightningElement {\n  @api recordId;\n  cases = [];\n  error;\n\n  @wire(getOpenCases, { accountId: '$recordId' })\n  wiredCases({ data, error }) {\n    if (data) {\n      this.cases = data;\n      this.error = undefined;\n    } else if (error) {\n      this.error = error.body?.message || '読み込みエラー';\n      this.cases = [];\n    }\n  }\n}",
    "@apiでレコードIDを受け取り、@wireのリアクティブ引数（$recordId）経由でApexからオープンケース一覧を自動取得するLWC実装例です。",
    "Lightning Web Component using @api recordId and reactive @wire Apex binding to load open cases for the current Account."
  ];

  window.IT_CODE_EXAMPLES["sw-sap-btp"] = [
    "YAML (SAP BTP mta.yaml)",
    "_schema-version: \"3.3.0\"\nID: sales-extension-app\nversion: 1.0.0\nmodules:\n  - name: sales-ext-srv\n    type: nodejs\n    path: srv\n    requires:\n      - name: sales-ext-auth\n      - name: sales-ext-dest\n    provides:\n      - name: srv-api\n        properties:\n          srv-url: ${default-url}\nresources:\n  - name: sales-ext-auth\n    type: org.cloudfoundry.managed-service\n    parameters:\n      service: xsuaa\n      service-plan: application\n  - name: sales-ext-dest\n    type: org.cloudfoundry.managed-service\n    parameters:\n      service: destination\n      service-plan: lite",
    "SAP BTP Cloud FoundryへデプロイするMulti-Target Application（mta.yaml）で、アプリモジュールにXSUAA認証とDestinationサービスをバインドする構成です。",
    "SAP BTP Multi-Target Application descriptor (mta.yaml) binding a Node.js extension module to XSUAA authentication and Destination services."
  ];

  window.IT_CODE_EXAMPLES["sw-sap-abap-cloud-rap"] = [
    "ABAP RAP (BDEF)",
    "managed implementation in class zbp_r_travel_order unique;\nstrict ( 2 );\nwith draft;\n\ndefine behavior for ZR_TravelOrder alias TravelOrder\npersistent table ztravel_order\ndraft table ztravel_order_d\nlock master total etag LastChangedAt\nauthorization master ( instance )\n{\n  create;\n  update;\n  delete;\n  field ( readonly, numbering : managed ) OrderUUID;\n  validation validateBudget on save { create; field TotalAmount; }\n  determination setInitialStatus on modify { create; }\n  action approveOrder result [1] $self;\n}",
    "ABAP Cloud RAPのManaged Behavior Definitionで、UUID自動採番・ドラフト対応・保存時バリデーション・承認アクションを宣言する例です。",
    "Managed ABAP RAP Behavior Definition declaring UUID numbering, draft handling, save validation, determination, and an approval action."
  ];

  window.IT_CODE_EXAMPLES["sw-sap-cds-views"] = [
    "ABAP CDS",
    "@AccessControl.authorizationCheck: #CHECK\n@EndUserText.label: 'Sales Order Net Value Summary'\ndefine view entity ZI_SalesOrderSummary\n  as select from I_SalesOrderItem\n  association [1..1] to I_SalesOrder as _SalesOrder\n    on $projection.SalesOrder = _SalesOrder.SalesOrder\n{\n  key SalesOrder,\n      _SalesOrder.SoldToParty          as Customer,\n      TransactionCurrency,\n      @Semantics.amount.currencyCode: 'TransactionCurrency'\n      sum(NetAmount)                   as TotalNetAmount,\n      _SalesOrder\n}\ngroup by\n  SalesOrder,\n  _SalesOrder.SoldToParty,\n  TransactionCurrency",
    "公開済み標準ビュー（I_SalesOrderItem等）からClean Core準拠で受注明細金額を集計し、権限チェックと通貨セマンティクスを付与したCDS View Entityです。",
    "Clean-core ABAP CDS View Entity aggregating net sales order values from released SAP views with authorization check and currency semantics."
  ];

  window.IT_CODE_EXAMPLES["sw-slack"] = [
    "Bash / JSON (Slack API)",
    "curl -X POST https://slack.com/api/chat.postMessage \\\n  -H \"Authorization: Bearer $SLACK_BOT_TOKEN\" \\\n  -H \"Content-Type: application/json; charset=utf-8\" \\\n  -d '{\n    \"channel\": \"C0123456789\",\n    \"text\": \"本番デプロイ完了: v2.4.0\",\n    \"blocks\": [\n      {\n        \"type\": \"section\",\n        \"text\": {\"type\": \"mrkdwn\", \"text\": \"*本番デプロイ完了* (`v2.4.0`)\\n環境: `prod-ap-northeast-1` / ステータス: 正常\"}\n      }\n    ]\n  }'",
    "Slackのchat.postMessage APIへBlock Kit形式の構造化通知を送信するコマンド例です（フォールバック用textも併用）。",
    "Posting a structured Block Kit deployment notification with fallback text via Slack's chat.postMessage Web API."
  ];

  window.IT_CODE_EXAMPLES["sw-jira-confluence"] = [
    "JQL / Bash",
    "# JQL: 現在スプリント内の未完了かつ優先度High以上の障害・タスクを優先順抽出\nproject = \"PLAT\" AND sprint in openSprints() AND statusCategory != Done AND priority in (Highest, High) ORDER BY priority DESC, updated ASC\n\n# Jira REST API v3 で同じJQLを検索\ncurl -G \"https://example.atlassian.net/rest/api/3/search/jql\" \\\n  -u \"$JIRA_EMAIL:$JIRA_API_TOKEN\" \\\n  --data-urlencode 'jql=project = \"PLAT\" AND sprint in openSprints() AND statusCategory != Done' \\\n  --data-urlencode 'fields=summary,status,assignee,priority'",
    "進行中スプリントの優先対応チケットを抽出するJQLクエリと、Jira Cloud REST API v3から自動取得するコマンド例です。",
    "JQL filter for high-priority unfinished issues in active sprints paired with a Jira Cloud REST API v3 search command."
  ];
})();
