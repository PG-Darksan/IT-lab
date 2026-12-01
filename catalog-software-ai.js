(function () {
  window.IT_CATALOG_PARTS = window.IT_CATALOG_PARTS || [];
  window.IT_CATALOG_PARTS.push({
    software: [
      [
        "sw-claude",
        "Claude（Anthropic）",
        "Anthropic Claude / 生成AIアシスタント",
        "intermediate",
        "Anthropic社が開発する大規模言語モデルおよび対話型AI製品群で、長文読解・コード生成・分析と高い安全性を両立する。",
        "Constitutional AIやRLHFに基づき有害出力を抑えつつ、最大20万トークン超の長いコンテキスト窓で複数文書や大規模リポジトリを一度に処理できる。Webアプリ、デスクトップ、CLI、APIを通じて一貫した推論とツール呼び出し機能を提供する。",
        "数十ページの仕様書と既存ソースコードをまとめて入力し、整合性のチェックや設計レビューの指摘一覧を作成させる場面で利用される。",
        "claude|anthropic|クロード|アンソロピック|生成ai|llm|constitutional ai"
      ],
      [
        "sw-claude-models",
        "Claude Sonnet / Opus / Haiku",
        "Claude モデルファミリー",
        "intermediate",
        "用途・推論深度・速度・コストに応じて使い分けるAnthropic社の3階層のモデルラインアップ。",
        "最高精度の複雑な推論・設計を担うOpus、性能とコストのバランスに優れコーディングや業務の主力となるSonnet、低遅延・低コストで分類やリアルタイム応答に適したHaikuの3系統に分かれる。拡張思考（Extended Thinking）やプロンプトキャッシュと組み合わせて最適化する。",
        "定型問い合わせの分類や一次抽出にはHaiku、日常の実装やレビューにはSonnet、難解なアーキテクチャ設計や大規模障害調査にはOpusを割り当てる。",
        "claude sonnet|claude opus|claude haiku|sonnet|opus|haiku|ソネット|オーパス|ハイク|claudeモデル"
      ],
      [
        "sw-claude-code",
        "Claude Code",
        "Anthropic エージェント型コーディングCLI",
        "intermediate",
        "ターミナル上でコードベース全体を自律的に探索・編集・テスト・Git操作できるAnthropic公式のAIコーディングエージェント。",
        "ファイル読み書き・検索・シェル実行などのツールを安全確認付きで反復呼び出しし、CLAUDE.mdによるプロジェクト規約やMCPサーバー連携を取り込んで複数ファイルにまたがる改修を完結させる。対話モードに加えCI向けの非対話実行にも対応する。",
        "失敗しているユニットテストの原因を調査させ、複数モジュールのバグ修正からテスト再実行、差分要約とコミット作成までを一気通貫で任せる。",
        "claude code|クロードコード|coding agent|cli|claude.md|anthropic cli"
      ],
      [
        "sw-anthropic-messages-api",
        "Anthropic Messages API",
        "Claude REST API / Messagesエンドポイント",
        "intermediate",
        "外部アプリケーションからClaudeモデルへ対話メッセージやツール定義を送信し、応答やストリーミング結果を取得する公式HTTP API。",
        "POST /v1/messagesに対しx-api-keyとanthropic-versionヘッダーを付与し、systemプロンプト、user/assistantの交互メッセージ配列、tool_use定義、プロンプトキャッシュ指定をJSONで渡す。SSEによるストリーミング応答やバッチ処理にも対応する。",
        "社内業務システムのバックエンドからMessages APIを呼び出し、注文データ検索ツールを自律実行させたうえで顧客向け回答文を生成する。",
        "anthropic messages api|messages api|claude api|anthropic sdk|tool use|prompt caching"
      ],
      [
        "sw-anthropic-console",
        "Anthropic Console / Workbench",
        "Anthropic 開発者コンソール・プロンプト評価環境",
        "intermediate",
        "APIキー管理、利用量監視に加え、プロンプト作成・比較テスト・自動評価を行えるAnthropicの開発者向けWebポータル。",
        "Workbench上でシステムプロンプトや温度・ツール定義を調整しながら即座に挙動を検証し、プロンプトジェネレーターやテストケース表（Evaluation）で複数パターンの出力品質を定量比較できる。検証済み設定はPythonやTypeScriptコードへ書き出せる。",
        "本番アプリへ組み込む前にWorkbenchで50件の問い合わせサンプルを一括評価し、構造化JSON出力の破綻がないプロンプトを確定させる。",
        "anthropic console|anthropic workbench|workbench|コンソール|ワークベンチ|プロンプト評価"
      ],
      [
        "sw-claude-projects-artifacts",
        "Claude Projects & Artifacts",
        "プロジェクト知識ベース＆成果物プレビュー",
        "intermediate",
        "共有資料と専用指示をまとめるProjectsと、生成したコードや図表を独立パネルで即時表示・編集できるArtifactsの連携機能。",
        "Projectsは社内資料やスタイルガイドを継続的なナレッジとして保持し、複数チャット間で同一前提を共有する。ArtifactsはHTML・React・SVG・Mermaid・ドキュメントを会話ログと分離したプレビュー領域にレンダリングし、版管理しながら反復修正できる。",
        "製品仕様書とブランドガイドをProjectに登録し、チーム全員が同じ前提でLPのHTML試作やシステム構成図をArtifacts上でリアルタイム確認しながら改善する。",
        "claude projects|claude artifacts|projects|artifacts|アーティファクト|プロジェクト機能"
      ],
      [
        "sw-claude-desktop-mcp",
        "Claude Desktop & MCP Integration",
        "Claude Desktop / Model Context Protocol連携",
        "intermediate",
        "デスクトップ版ClaudeアプリからModel Context Protocol（MCP）経由でローカルファイルや外部ツール・DBへ安全に接続する仕組み。",
        "claude_desktop_config.jsonにMCPサーバーの起動コマンドや環境変数を定義すると、Claude DesktopがJSON-RPC over stdio/HTTPでツール一覧・リソース・プロンプトを動的検出し、ユーザー承認のもとで外部データ参照や操作を実行する。",
        "Claude DesktopにPostgreSQLとGitHubのMCPサーバーを接続し、障害チケットの内容と本番参照用DBの集計結果を突き合わせて原因レポートを作成する。",
        "claude desktop|mcp|model context protocol|claude_desktop_config|ローカル連携|ツール統合"
      ],
      [
        "sw-amazon-bedrock",
        "Amazon Bedrock",
        "AWS フルマネージド基盤モデルサービス",
        "intermediate",
        "Anthropic ClaudeやAmazon Novaなど複数の基盤モデルを単一APIで安全に利用できるAWSの生成AIプラットフォーム。",
        "サーバー管理不要でIAM権限・VPC PrivateLink・KMS暗号化・CloudTrail監査と統合され、入力データは基盤モデルの再学習に使われない。Knowledge BasesによるマネージドRAG、Agents、Guardrails、ファインチューニング機能を一体提供する。",
        "金融機関のAWS閉域環境内でBedrock経由のClaudeとKnowledge Basesを組み合わせ、社内規定検索チャットボットをVPC外へデータを出さずに構築する。",
        "amazon bedrock|bedrock|aws bedrock|ベッドロック|knowledge bases|guardrails"
      ],
      [
        "sw-google-vertex-ai",
        "Google Vertex AI",
        "Google Cloud 統合AI・MLプラットフォーム",
        "intermediate",
        "機械学習モデルの学習・デプロイからGeminiやパートナーLLMの活用までを一元管理するGoogle Cloudの統合AI基盤。",
        "Model GardenでGeminiやClaude、OSSモデルを選択でき、Vertex AI PipelinesによるMLOps自動化、Feature Store、Vector Search、Model Monitoring、評価機能までをGCPのIAM・VPC Service Controls配下で統一運用する。",
        "BigQueryの顧客データからVertex AI Pipelinesで需要予測モデルを定期再学習させつつ、Vertex AI経由のGeminiで分析レポートを自動生成する。",
        "google vertex ai|vertex ai|gcp vertex|model garden|ヴァーテックス|mlops"
      ],
      [
        "sw-azure-openai-service",
        "Azure OpenAI Service",
        "Microsoft Azure 企業向けOpenAI基盤",
        "intermediate",
        "OpenAIのGPT系や埋め込みモデルをMicrosoft Azureの企業向けセキュリティとコンプライアンス統制下で提供するサービス。",
        "Microsoft Entra IDによるRBAC、Private Endpointによる閉域接続、コンテンツフィルター、プロビジョンドスループット（PTU）を備え、リージョン指定でデータ居住性を担保する。Azure AI Searchと連携した企業内RAG構築が容易である。",
        "社内ポータルからAzure OpenAI ServiceとAzure AI Searchをプライベート接続で呼び出し、Entra IDの閲覧権限に沿った社内文書検索を運用する。",
        "azure openai|azure openai service|aoai|azure ai foundry|ptu|entra id"
      ],
      [
        "sw-openai-chatgpt-api",
        "OpenAI ChatGPT / API",
        "ChatGPT / OpenAI Platform API",
        "intermediate",
        "OpenAI社が提供する対話型生成AIサービスChatGPTおよび開発者向けのResponses/Chat Completions・埋め込み・音声API群。",
        "テキスト・画像・音声を扱うマルチモーダルモデルや推論特化モデルに対し、Structured OutputsによるJSON Schema厳格出力、関数呼び出し、Web検索、コード実行などのツールを組み合わせてWeb・アプリ双方から利用できる。",
        "カスタマーサポートの問い合わせ文をOpenAI APIのStructured Outputsでカテゴリ・緊急度・要約JSONに変換し、チケット管理システムへ自動登録する。",
        "openai|chatgpt|openai api|responses api|chat completions|structured outputs|チャットgpt"
      ],
      [
        "sw-google-gemini",
        "Google Gemini",
        "Gemini マルチモーダルAIモデル・アプリ",
        "intermediate",
        "テキスト・画像・音声・動画・コードをネイティブに統合理解するGoogleのマルチモーダル大規模言語モデルおよび製品群。",
        "単一モデル構造で長大なコンテキスト（最大100万トークン規模）を扱い、長尺動画や大量PDF、リポジトリ全体を一括解析できる。Google Workspace連携やGemini API / Vertex AI経由でのグラウンディング検索（Google Search連携）を備える。",
        "1時間のオンライン会議録画と議事メモをGeminiへ投入し、決定事項・担当者・未解決課題をタイムスタンプ付きで抽出する。",
        "google gemini|gemini|ジェミニ|マルチモーダル|google ai studio|gemini api"
      ],
      [
        "sw-github-copilot",
        "GitHub Copilot",
        "AIペアプログラミング・開発支援サービス",
        "intermediate",
        "IDEやGitHub上でコード補完、チャット、プルリクエスト要約、エージェント改修を支援するGitHubのAI開発プラットフォーム。",
        "編集中のファイルや開いているタブ、リポジトリ全体の文脈を解析してインライン補完（Next Edit Suggestions）や複数ファイル編集（Agent Mode）を行う。企業プランでは監査ログ、IP補償、組織内ポリシー統制やカスタム指示が利用できる。",
        "VS Codeで関数シグネチャとコメントを書いた直後にCopilotから単体テストと実装案の補完を受け、PR作成時には変更サマリーを自動生成する。",
        "github copilot|copilot|コパイロット|ai補完|ペアプログラミング|coding agent"
      ],
      [
        "sw-cursor-ide",
        "Cursor IDE",
        "AIネイティブ統合開発環境",
        "intermediate",
        "VS Codeをベースにコードベース全体のインデックス検索と複数ファイル自律編集を深く統合したAI特化型エディタ。",
        "リポジトリを埋め込みベクトル化してセマンティック検索し、Tabによる次編集予測、インライン差分編集、エージェントモードでの設計からコマンド実行・修正ループまでを単一画面でシームレスに実行できる。既存VS Code拡張機能も継承する。",
        "既存TypeScriptアプリに認証機能を追加する際、CursorのAgent機能に要件とルールファイルを渡してAPIルート・UI・テストをまとめて差分確認しながら適用する。",
        "cursor|cursor ide|カーソル|aiエディタ|vs code fork|composer"
      ],
      [
        "sw-langchain",
        "LangChain",
        "LLMアプリケーション開発フレームワーク",
        "intermediate",
        "プロンプト、LLM、リトリーバー、ツール、出力パーサーを部品化して連鎖・グラフ制御できる代表的なAIアプリ開発フレームワーク。",
        "LangChain Expression Language（LCEL）によりパイプ演算子でストリーミング・非同期・並列実行可能なチェーンを構成し、状態付きマルチステップエージェントはLangGraphで循環・分岐・人手承認（Human-in-the-loop）を制御する。",
        "問い合わせ文の意図分類、ベクトル検索による根拠取得、回答生成、出典フォーマット整形までをLCELパイプラインとして組み、各ステップを統一監視する。",
        "langchain|ラングチェーン|lcel|langgraph|llmフレームワーク|rag"
      ],
      [
        "sw-llamaindex",
        "LlamaIndex",
        "データ連携・RAG特化型AIフレームワーク",
        "intermediate",
        "PDF・DB・SaaSなどの非構造化・構造化データをインデックス化し、LLMから高精度に検索・推論させるためのデータフレームワーク。",
        "データコネクタ（LlamaHub）で多様な外部ソースを取り込み、チャンク分割・階層インデックス・知識グラフ・ハイブリッド検索・リランキングを抽象化する。ワークフロー機能により複雑なドキュメント検索エージェントも構築できる。",
        "社内Confluenceと契約書PDF群をLlamaIndexでハイブリッド検索インデックス化し、メタデータ絞り込みとリランキングを組み合わせた高精度RAGを提供する。",
        "llamaindex|ラマインデックス|gpt index|rag|llamahub|ドキュメント検索"
      ],
      [
        "sw-huggingface-transformers",
        "Hugging Face Hub & Transformers",
        "オープンモデル共有基盤・推論学習ライブラリ",
        "intermediate",
        "世界中のオープンソースAIモデル・データセットを共有するHubと、統一APIで推論・ファインチューニングを行うPythonライブラリ。",
        "AutoModelやAutoTokenizer、pipeline抽象化により、BERT・Llama・Whisper・拡散モデルなど多様なアーキテクチャを数行のコードで読み込み、PyTorch等のバックエンド上で量子化やLoRA（PEFT）・分散学習（Accelerate）と連携できる。",
        "Hugging Face Hubから日本語特化の埋め込みモデルを取得し、TransformersのpipelineとTrainerを用いて社内問い合わせ分類器をファインチューニングする。",
        "hugging face|huggingface|transformers|ハギングフェイス|auto model|peft|diffusers"
      ],
      [
        "sw-ollama",
        "Ollama",
        "ローカルLLM実行ランタイム・CLI",
        "intermediate",
        "PCやオンプレミスサーバー上でオープンウェイトのLLMを単一コマンドでダウンロード・実行できるローカル推論ツール。",
        "llama.cppを基盤にGGUF形式の量子化モデルを自動管理し、Modelfileでシステムプロンプトやパラメータをパッケージ化できる。localhost上でREST APIおよびOpenAI互換エンドポイントを公開し、完全オフラインでも動作する。",
        "機密コードの補助用途として開発者のノートPCにOllamaを導入し、外部クラウドへデータを送信せずにローカルのコーディングモデルをIDEから呼び出す。",
        "ollama|オラマ|ローカルllm|gguf|llama.cpp|modelfile|オフラインai"
      ],
      [
        "sw-vllm",
        "vLLM",
        "高スループットLLM推論・サービングエンジン",
        "advanced",
        "PagedAttentionと連続バッチ処理により、GPUメモリ効率と同時リクエスト処理性能を大幅に高めるOSSのLLM推論サーバー。",
        "OSの仮想メモリに着想を得たPagedAttentionでKVキャッシュを固定サイズブロックへ非連続配置してメモリ断片化をほぼ解消し、Continuous Batchingや投機的デコード、テンソル並列、OpenAI互換APIサーバーを提供する。",
        "自社GPUクラスタ上でオープンLLMを数百人規模の社内ユーザーへ提供する際、vLLMをOpenAI互換サーバーとして起動しスループットを数倍に向上させる。",
        "vllm|pagedattention|continuous batching|llm推論|kvキャッシュ|推論サーバー"
      ],
      [
        "sw-tensorrt-llm",
        "TensorRT-LLM",
        "NVIDIA GPU向け最適化LLM推論ライブラリ",
        "advanced",
        "NVIDIA GPUアーキテクチャに特化してLLMの計算グラフ最適化と低精度量子化を行い、極限の推論速度を引き出すSDK。",
        "モデル定義をTensorRTエンジンへコンパイルする過程でカーネル融合、In-flight Batching、FP8/INT4 AWQ・SmoothQuant量子化、マルチGPU通信最適化を適用する。Triton Inference Serverと組み合わせて本番配信されることが多い。",
        "音声対話ボットなどミリ秒単位の初回トークン遅延（TTFT）が求められる本番環境で、H100 GPU向けにFP8量子化したTensorRT-LLMエンジンを構築する。",
        "tensorrt-llm|tensorrt|nvidia|trt-llm|fp8|量子化|in-flight batching|triton"
      ],
      [
        "sw-pytorch",
        "PyTorch",
        "動的計算グラフ型ディープラーニングフレームワーク",
        "intermediate",
        "Pythonらしい直感的な記述と動的計算グラフ（Define-by-Run）を特徴とし、研究から本番LLM開発まで広く使われる深層学習フレームワーク。",
        "自動微分エンジンAutograd、GPU向けテンソル演算、nn.Moduleによる層定義に加え、PyTorch 2系のtorch.compileによるグラフ最適化やDDP/FSDPによる分散学習を備え、デバッグ容易性と高速実行を両立する。",
        "画像異常検知モデルをnn.Moduleで実装し、DataLoaderと混合精度学習（AMP）を用いて複数GPU上で高速に学習・ONNXエクスポートを行う。",
        "pytorch|パイトーチ|torch|autograd|深層学習|ディープラーニング|fsdp"
      ],
      [
        "sw-tensorflow-keras",
        "TensorFlow / Keras",
        "Google発ディープラーニング・モデル構築基盤",
        "intermediate",
        "大規模本番運用とエッジ展開に強いTensorFlowと、高水準APIで直感的にニューラルネットを構築できるKerasの組み合わせ。",
        "TensorFlowはXLAコンパイラ、SavedModel形式、TF Serving、LiteRT（旧TF Lite）によるモバイル・組み込み推論まで一貫対応する。Keras 3はTensorFlowだけでなくPyTorchやJAXバックエンドでも同一モデルコードを動かせる。",
        "製造ラインのエッジ端末で外観検査を行うため、Kerasで学習したCNNモデルをINT8量子化してモバイル・エッジ向け推論ランタイムへ変換する。",
        "tensorflow|keras|テンソルフロー|ケラス|tf lite|savedmodel|litert"
      ],
      [
        "sw-scikit-learn",
        "scikit-learn",
        "Python標準の古典的機械学習ライブラリ",
        "intermediate",
        "分類・回帰・クラスタリング・次元削減・前処理・交差検証を統一インターフェースで提供するPythonの定番機械学習ライブラリ。",
        "すべての推定器と変換器がfit・transform・predictの統一APIに従うため、PipelineやColumnTransformerで欠損補完・標準化・モデル学習を連結でき、データリークを防ぎながらハイパーパラメータ探索やモデル比較ができる。",
        "顧客解約予測のベースライン構築として、カテゴリ変数エンコーディングとロジスティック回帰・ランダムフォレストをPipelineで交差検証比較する。",
        "scikit-learn|sklearn|サイキットラーン|機械学習|pipeline|交差検証|分類|回帰"
      ],
      [
        "sw-xgboost",
        "XGBoost",
        "Extreme Gradient Boosting 勾配ブースティング木",
        "intermediate",
        "正則化と並列処理を備え、表形式データの予測タスクで高い精度を発揮する代表的な勾配ブースティング決定木ライブラリ。",
        "前段の決定木の予測誤差を修正する木を逐次構築する際、二階微分（勾配とヘッセ行列）とL1/L2正則化を用いて過学習を抑え、欠損値の最適分岐方向の自動学習、ブロック構造による並列分岐探索、GPU学習に対応する。",
        "金融与信スコアリングや需要予測など表形式データの本番モデルとして、特徴量重要度やSHAP値と併用しながら高精度な予測器を構築する。",
        "xgboost|エックスジーブースト|gbdt|勾配ブースティング|決定木|テーブルデータ"
      ],
      [
        "sw-lightgbm",
        "LightGBM",
        "Microsoft 高速勾配ブースティング決定木",
        "intermediate",
        "ヒストグラムベース分割と葉優先（Leaf-wise）成長により、大規模表形式データを高速・省メモリで学習できる勾配ブースティングライブラリ。",
        "連続値をビンへ離散化するヒストグラム法、損失減少が最大の葉から分割するLeaf-wise成長、GOSSおよびEFBによる計算削減、カテゴリ特徴量の直接処理により、数百万行級データでもXGBoost以上に高速な学習を実現しやすい。",
        "ECサイトのクリック率（CTR）予測で数千万件のログを扱う際、LightGBMでカテゴリ特徴量を直接投入し短時間でモデルを反復改善する。",
        "lightgbm|lgbm|ライトジービーエム|leaf-wise|ヒストグラム|gbdt|勾配ブースティング"
      ],
      [
        "sw-mlflow",
        "MLflow",
        "オープンソースMLOps・実験管理プラットフォーム",
        "intermediate",
        "機械学習や生成AIの実験パラメータ・評価指標・モデル成果物・デプロイ版を一元管理するオープンソースのMLOps基盤。",
        "Trackingによる学習ログ記録、Modelsによる統一パッケージング、Model Registryでのバージョン・エイリアス管理（Staging/Production）、さらにLLMトレース・プロンプト評価機能を備え、フレームワーク非依存で再現性を担保する。",
        "複数メンバーが試した特徴量とハイパーパラメータの結果をMLflow Trackingに集約し、最高スコアのモデルをRegistryで本番エイリアスへ昇格させる。",
        "mlflow|エムエルフロー|mlops|実験管理|model registry|tracking|再現性"
      ],
      [
        "sw-wandb",
        "Weights & Biases (W&B)",
        "ML・LLM実験可視化＆ライフサイクル管理SaaS",
        "intermediate",
        "学習曲線、GPU使用率、データセット版、LLMトレースをリアルタイム可視化・チーム共有できる開発者向けMLOpsプラットフォーム。",
        "数行のSDK組み込みでlossや評価指標、ハイパーパラメータ探索（Sweeps）、Artifactsによるデータ・モデルの系譜管理、WeaveによるLLM入出力トレースと評価ダッシュボードをクラウドまたは自社VPC上で一元管理する。",
        "分散GPU環境でのLLMファインチューニング中にW&Bのダッシュボードで勾配ノルムと損失推移を監視し、発散兆候を早期検知して設定を調整する。",
        "weights and biases|wandb|w&b|ウェイツアンドバイアシーズ|sweeps|weave|実験可視化"
      ],
      [
        "sw-databricks-lakehouse",
        "Databricks Lakehouse Platform",
        "データレイクハウス統合データ・AI基盤",
        "intermediate",
        "データレイクの柔軟性とデータウェアハウスのACID整合性・高速SQLを統合し、BIからAI開発までを単一基盤で担うプラットフォーム。",
        "Delta Lake形式によるACIDトランザクション・タイムトラベル、Apache SparkとPhotonエンジンによる高速分散処理、Unity Catalogによるデータ・モデル・権限の横断ガバナンスを組み合わせ、データ分断と二重管理を解消する。",
        "生ログの取り込みからブロンズ・シルバー・ゴールド層の変換、BIダッシュボード公開、機械学習用特徴量生成までを単一のDatabricksワークスペースで運用する。",
        "databricks|データブリックス|lakehouse|レイクハウス|delta lake|unity catalog|spark"
      ],
      [
        "sw-databricks-mosaic-ai",
        "Databricks Mosaic AI",
        "レイクハウス統合型生成AI・エージェント開発基盤",
        "advanced",
        "自社データに基づくRAG、エージェント構築、モデルファインチューニング、品質評価、ゲートウェイ統制を一貫提供するDatabricksのAI製品群。",
        "Unity Catalogの権限管理を引き継ぎつつ、Vector Search、Model Serving、AI Gateway（レート制限・PII監査）、Agent Framework、Agent Evaluation（LLM-as-a-Judge）を連携させ、本番品質の生成AIシステムを安全に運用する。",
        "Deltaテーブル更新に連動するVector SearchとAgent Frameworkで社内問い合わせエージェントを構築し、AI Gateway経由で外部・自社LLMの利用統制を行う。",
        "databricks mosaic ai|mosaic ai|モザイクai|ai gateway|agent framework|agent evaluation"
      ],
      [
        "sw-vector-search",
        "Vector Search (Databricks / Pinecone)",
        "マネージドベクトル検索エンジン",
        "intermediate",
        "テキストや画像を数値ベクトルへ変換した埋め込みに対し、意味的類似度による高速な近似最近傍検索を提供するクラウドサービス。",
        "HNSWやIVFなどの近似最近傍探索（ANN）インデックスをマネージド運用し、コサイン類似度や内積で上位K件をミリ秒単位で抽出する。Databricks Vector SearchはDeltaテーブル変更の自動同期、Pineconeはサーバーレス自動スケールが強み。",
        "FAQ記事を埋め込みベクトルとして登録しておき、ユーザー質問の意味に近い記事上位5件と部署メタデータ一致分を瞬時に検索してRAGプロンプトへ渡す。",
        "vector search|ベクトル検索|databricks vector search|ann|近似最近傍探索|rag|埋め込み検索"
      ],
      [
        "sw-pinecone",
        "Pinecone",
        "フルマネージド・サーバーレスベクトルデータベース",
        "intermediate",
        "インフラ運用不要で大規模な高次元ベクトルの登録・メタデータフィルタリング・低遅延検索を行えるクラウド専用ベクトルDB。",
        "ストレージとコンピュートを分離したサーバーレスアーキテクチャを採用し、Namespaceによるマルチテナント分離、密ベクトルと疎ベクトルを組み合わせたハイブリッド検索、リアルタイムupsertと高可用性レプリケーションを提供する。",
        "SaaS型AIチャットで顧客企業ごとにNamespaceを分離し、数千万チャンクの社内マニュアルから特定テナントの文書だけを低遅延で検索する。",
        "pinecone|パインコーン|ベクトルdb|vector database|namespace|サーバーレス|ハイブリッド検索"
      ],
      [
        "sw-weaviate",
        "Weaviate",
        "AIネイティブ・ハイブリッド検索ベクトルDB",
        "intermediate",
        "ベクトル検索とBM25キーワード検索を融合したハイブリッド検索と、組み込みベクトル化モジュールを備えるOSSベクトルデータベース。",
        "Go言語製でHNSWインデックスと転置インデックスを同時保持し、GraphQL/REST/gRPC API経由で密検索とBM25スコアの合成（alpha調整）やマルチテナンシー、PQ/BQ量子化によるメモリ圧縮を行える。",
        "製品型番のような完全一致語と自然文の曖昧な質問の両方に対応するため、Weaviateのハイブリッド検索で型番検索精度と意味検索を両立させる。",
        "weaviate|ウィービエイト|ベクトルdb|bm25|ハイブリッド検索|hnsw|oss"
      ],
      [
        "sw-qdrant",
        "Qdrant",
        "Rust製高性能ベクトル検索エンジン",
        "intermediate",
        "Rustで実装された高スループット・省メモリなベクトルデータベースで、高度なペイロードフィルタリングと量子化機能に優れる。",
        "フィルタ条件を考慮したフィルタブルHNSWアルゴリズムにより、カテゴリや権限条件を掛けても検索再現率と速度が落ちにくい。スカラー/バイナリ量子化、オンディスク検索、疎ベクトル（SPLADE等）と密ベクトルの併用にも対応する。",
        "アクセス権IDや有効期限をペイロードに格納し、Qdrantのフィルタ付きベクトル検索とバイナリ量子化で大規模文書検索のメモリコストを大幅に削減する。",
        "qdrant|キュードラント|rust|ベクトルdb|payload filtering|量子化|hnsw"
      ],
      [
        "sw-chroma",
        "Chroma",
        "開発者向け軽量オープンソース・ベクトルDB",
        "intermediate",
        "Python/TypeScriptから数行で組み込み実行でき、ローカル試作からサーバー運用まで手軽に始められるAI向けベクトルデータベース。",
        "インメモリ・ローカル永続化・クライアント/サーバー構成をシームレスに切り替えられ、コレクション単位でドキュメント本文・メタデータ・埋め込みベクトルを管理する。デフォルト埋め込み関数やLangChain/LlamaIndex連携も充実している。",
        "RAGプロトタイプをローカル環境で素早く検証する際、外部インフラを立てずにChromaの永続ディレクトリへ資料を投入して検索精度を確認する。",
        "chroma|chromadb|クロマ|ベクトルdb|軽量|プロトタイプ|埋め込み"
      ],
      [
        "sw-faiss",
        "FAISS",
        "Meta製 高速類似度検索・クラスタリングライブラリ",
        "advanced",
        "Meta AIが開発したC++/Pythonライブラリで、数十億規模の高次元ベクトルに対するCPU/GPU高速類似度検索と圧縮を実現する。",
        "データベースサーバーではなくライブラリとして動作し、厳密検索（IndexFlat）からIVF、Product Quantization（PQ）、HNSWまで多様なインデックス構造を細かく設計・組み合わせられ、CUDA GPUによる超高速バッチ検索に対応する。",
        "推薦システムや画像類似検索のバックエンドで、数億件の商品埋め込みをIVF+PQで圧縮しGPUメモリ上へ載せて超低遅延の近傍候補抽出を行う。",
        "faiss|フェイス|meta ai|ivf|product quantization|pq|ann|gpu検索"
      ],
      [
        "sw-pgvector",
        "pgvector",
        "PostgreSQL向けベクトル類似度検索拡張機能",
        "intermediate",
        "既存のPostgreSQLデータベースにベクトル型と近似最近傍インデックスを追加し、SQLとトランザクションのまま意味検索を実現する拡張。",
        "vector/halfvec/sparsevecデータ型とL2距離・内積・コサイン距離演算子（<=>等）を提供し、HNSWおよびIVFFlatインデックスで高速化する。通常のテーブルとJOINやACID整合性、行レベルセキュリティ（RLS）をそのまま共有できる。",
        "専用ベクトルDBを新設せず既存のPostgreSQLにpgvectorを導入し、商品マスタの在庫数・価格フィルタと説明文の類似度検索を1本のSQLで実行する。",
        "pgvector|ピージーベクター|postgresql|hnsw|ivfflat|ベクトル検索|拡張機能"
      ],
      [
        "sw-opensearch",
        "OpenSearch",
        "オープンソース分散検索・分析・ベクトル検索エンジン",
        "intermediate",
        "Apache 2.0ライセンスで開発される分散全文検索・ログ分析エンジンで、k-NNベクトル検索やハイブリッド検索パイプラインも備える。",
        "Apache Luceneを基盤にシャード分散とレプリケーションを行い、転置インデックスによる高速な全文・集計検索に加え、FAISS/NMSLIB/Luceneバックエンドを用いたk-NN検索やSearch Pipelineによるスコア正規化・リランキングを実行できる。",
        "ECサイトの検索基盤とアプリケーションログ監視基盤をOpenSearchで構築し、キーワード検索とベクトル検索を統合した商品検索を提供する。",
        "opensearch|オープンサーチ|lucene|全文検索|k-nn|aws opensearch|ログ分析"
      ],
      [
        "sw-ray",
        "Ray",
        "Python向け分散コンピューティング・AIスケーリング基盤",
        "intermediate",
        "単一マシンのPythonコードを最小限の変更で大規模クラスタへ並列・分散実行できる汎用分散フレームワーク。",
        "タスク（@ray.remote関数）と状態を持つアクター（分散オブジェクト）をスケジューラと共有メモリオブジェクトストアで高速連携させる。Ray Data・Ray Train・Ray Tune・Ray Serveなどのライブラリ群でAI前処理から分散学習・推論配信までを一貫構築できる。",
        "大規模LLMの分散前処理やハイパーパラメータ並列探索、さらにvLLMのマルチノード推論オーケストレーション基盤としてRayクラスタを運用する。",
        "ray|レイ|分散処理|ray serve|ray train|ray tune|python分散"
      ],
      [
        "sw-dask",
        "Dask",
        "Pythonエコシステム向け並列・アウトオブコア計算基盤",
        "intermediate",
        "NumPy・Pandas・scikit-learn互換のAPIを保ったまま、メモリに収まらない大規模データをマルチコアやクラスタで並列処理するライブラリ。",
        "巨大な配列やデータフレームを小さなチャンク（パーティション）へ分割し、遅延評価によるタスクグラフ（DAG）を構築してローカルスレッドや分散ワーカーへスケジュール実行する。",
        "100GB超のCSV・Parquetログを単一サーバーで集計する際、PandasからDask DataFrameへ最小限の書き換えで移行しメモリ不足を回避して処理する。",
        "dask|ダスク|並列計算|分散データフレーム|遅延評価|dag|out-of-core"
      ],
      [
        "sw-polars",
        "Polars",
        "Rust製・Apache Arrow基盤の超高速データフレームライブラリ",
        "intermediate",
        "マルチスレッド並列実行とクエリ最適化を備え、Pandasより桁違いに高速かつ省メモリで動作する次世代データフレームライブラリ。",
        "メモリ表現にApache Arrow列指向フォーマットを採用し、LazyFrame APIによってフィルタプッシュダウン・射影プッシュダウン・並列ストリーミング実行などのクエリ計画最適化を自動適用する。GILに制約されず全CPUコアを活用する。",
        "数千万行のParquet売上データをPolarsのscan_parquetとLazyFrameで集計し、従来数分かかっていた前処理バッチを数秒へ短縮する。",
        "polars|ポーラーズ|rust|apache arrow|lazyframe|データフレーム|高速etl"
      ],
      [
        "sw-pandas",
        "Pandas",
        "Python標準のデータ分析・表形式データ操作ライブラリ",
        "intermediate",
        "DataFrameとSeriesを中心に、表形式データの読み込み・クレンジング・結合・集計・時系列処理を行うPythonデータ分析の基盤ライブラリ。",
        "NumPy配列やPyArrowバックエンド上にラベル付き2次元表構造を構築し、欠損値処理、groupby集計、pivot、リサンプリング、CSV/Excel/Parquet/SQL入出力を豊富なメソッド群で直感的に操作できる。",
        "複数のCSV売上ファイルとマスタ表をPandasで結合し、欠損補完と月次コホート集計を行って可視化や機械学習モデル入力用の特徴量テーブルを作成する。",
        "pandas|パンダス|dataframe|series|データ分析|前処理|python"
      ],
      [
        "sw-numpy",
        "NumPy",
        "Python数値計算・多次元配列（ndarray）基盤ライブラリ",
        "intermediate",
        "C/Fortran最適化された高速な多次元配列演算と線形代数・乱数・統計関数を提供する、Python科学技術・AIエコシステムの土台。",
        "連続メモリ領域に同一型データを配置するndarray構造とブロードキャスティング、ベクトル化演算（ufunc）により、Pythonループのオーバーヘッドを排除して高速な行列計算を行う。Pandas・scikit-learn・PyTorch等の基盤でもある。",
        "センサー時系列データの正規化、コサイン類似度行列の一括計算、モンテカルロシミュレーションなどをPythonのfor文を使わずNumPyのベクトル演算で高速化する。",
        "numpy|ナムパイ|ndarray|ブロードキャスティング|線形代数|数値計算|ベクトル化"
      ],
      [
        "sw-jupyter",
        "Jupyter Notebook / JupyterLab",
        "対話型計算ノートブック・データ分析IDE",
        "intermediate",
        "実行可能コード、Markdown解説、数式、グラフ出力をセル単位で1文書にまとめ、対話的に分析・検証できる標準環境。",
        "ブラウザーUIとバックエンドのカーネル（Python/R/Julia等）がZeroMQ/WebSocketで通信し、セルごとの部分実行と状態保持を行う。JupyterLabは複数ノートブック・ターミナル・ファイルブラウザ・拡張機能を統合した次世代ワークベンチである。",
        "探索的データ分析（EDA）の過程で、前処理コードと可視化グラフ、仮説メモをJupyterLab上にまとめて分析レポート兼再現手順としてチームへ共有する。",
        "jupyter|jupyter notebook|jupyterlab|ジュピター|ipynb|カーネル|eda|ノートブック"
      ],
      [
        "sw-apache-airflow",
        "Apache Airflow",
        "DAGベースのデータパイプライン・オーケストレーター",
        "intermediate",
        "データ収集・変換・学習などのバッチ処理ワークフローをPythonコードでDAGとして定義し、スケジュール実行・監視する標準基盤。",
        "有向非巡回グラフ（DAG）上でタスク間の依存関係、リトライ、バックフィル、SLA監視を宣言し、SchedulerがExecutor（Celery/Kubernetes等）を通じてワーカーへジョブを配分する。Web UIで実行履歴と失敗ログを一元追跡できる。",
        "毎朝4時に外部APIからデータ取得、データ品質チェック、dbt変換、予測モデル推論、Slack完了通知までを依存関係付きDAGとして自動実行・再試行管理する。",
        "apache airflow|airflow|エアフロー|dag|ワークフロー|オーケストレーション|etl"
      ],
      [
        "sw-dagster",
        "Dagster",
        "ソフトウェア定義アセット中心のデータオーケストレーター",
        "intermediate",
        "タスク手順ではなく「生成されるデータ資産（Asset）」を中心にデータパイプラインの依存関係・系譜・品質を管理するモダン基盤。",
        "PythonデコレータでSoftware-Defined Assetsを宣言すると、上流から下流までのデータリネージグラフが自動構築され、パーティション単位の増分更新、ローカル単体テスト、型検証、dbtやSparkとのネイティブ統合を一体的に運用できる。",
        "売上テーブルや特徴量テーブルをAssetとして定義し、上流データ更新時に関連する下流テーブルとMLモデルだけを選択的にマテリアライズする。",
        "dagster|ダグスター|software-defined assets|データリネージ|オーケストレーター|dataops"
      ],
      [
        "sw-dbt",
        "dbt (data build tool)",
        "SQLベースのAnalytics Engineering変換フレームワーク",
        "intermediate",
        "データウェアハウス内のSQLデータ変換（ELTのT）に、バージョン管理・依存解決・自動テスト・ドキュメント生成を導入するツール。",
        "SELECT文とJinjaマクロ（ref/source）でモデルを記述すると、dbtがモデル間DAGを自動解決してテーブル・ビュー・増分モデルをDWH上で構築する。YAMLでnot_nullやunique等のデータテストと自動リネージ文書を一元管理できる。",
        "BigQueryやSnowflake上の生ログテーブルから集計用マートをdbtモデルで段階構築し、PRごとにCIでSQLビルドと主キー一意性テストを自動検証する。",
        "dbt|data build tool|ディービーティー|analytics engineering|elt|sql変換|jinja"
      ],
      [
        "sw-great-expectations",
        "Great Expectations",
        "宣言的データ品質テスト・バリデーションフレームワーク",
        "intermediate",
        "データセットが満たすべきスキーマ・値範囲・欠損率などのルール（Expectation）を宣言し、パイプライン実行時に自動検証するツール。",
        "Expectation Suiteとして期待条件をコードやJSONで定義し、Pandas・Spark・SQL DWHに対しCheckpointを実行して合否判定と異常行の検出を行う。検証結果はHTML形式のData Docsとして自動生成され、データ仕様書を兼ねる。",
        "日次売上データ取り込み直後に「注文金額が負でない」「顧客IDのNULL率が1%未満」をGreat Expectationsで検証し、異常時は下流BI更新を停止して通知する。",
        "great expectations|gx|データ品質|データバリデーション|expectation|data docs|dataops"
      ],
      [
        "sw-langsmith",
        "LangSmith",
        "LLMアプリ向けオブザーバビリティ・評価プラットフォーム",
        "intermediate",
        "LLM呼び出しやエージェントの実行トレース可視化、データセット評価、プロンプト管理を提供するLangChain社の運用支援基盤。",
        "SDKや環境変数設定によりチェーン・ツール呼び出し・検索結果・トークン数・遅延を階層トレースとして収集する。本番ログからテストデータセットを作成し、プロンプトやモデル変更前後で自動評価スコアを回帰比較できる。",
        "RAGボットの誤回答をLangSmithのトレース画面で辿り、検索チャンク不足かプロンプト指示不備かを特定したうえで回帰テストセットに追加する。",
        "langsmith|ラングスミス|llmトレース|オブザーバビリティ|llm評価|prompt hub"
      ],
      [
        "sw-guardrails-ai",
        "Guardrails AI",
        "LLM入出力の安全性・構造検証フレームワーク",
        "intermediate",
        "LLMのプロンプト入力と生成出力に対し、PII漏えい・有害表現・禁止話題・JSONスキーマ違反をリアルタイム検証・補正するツール。",
        "Guardオブジェクトに複数のValidator（正規表現、PII検出、毒性判定、JSON構造検証など）を連結し、違反検知時に自動再質問（reask）、マスク処理、例外送出などの緩和アクションを実行する。Guardrails Hubから検証器を再利用できる。",
        "顧客向け生成AIチャットの出力前にGuardrails AIを通し、クレジットカード番号や競合他社名の混入、指定JSON形式からの逸脱を自動ブロック・再生成させる。",
        "guardrails ai|guardrails|ガードレール|llmセキュリティ|pii検出|構造化出力検証"
      ],
      [
        "sw-promptfoo",
        "Promptfoo",
        "CLI・CI/CD向けプロンプト評価＆AIレッドチーミングツール",
        "intermediate",
        "複数プロンプトと複数LLMモデルの出力品質をテスト行列で自動比較し、プロンプトインジェクション等の脆弱性診断も行えるOSSツール。",
        "YAML設定ファイルにプロンプト候補、対象プロバイダー、テストケース、アサーション（完全一致・JSON妥当性・LLM採点・コスト/遅延上限）を定義し、CLIやGitHub Actionsで自動回帰テストとRed Teaming攻撃試験を実行する。",
        "モデルを新バージョンへ切り替える前にPromptfooをCIで実行し、100件の業務ケースで精度低下やジェイルブレイク耐性の劣化がないかを数値検証する。",
        "promptfoo|プロンプトフー|llm評価|プロンプトテスト|red teaming|ci/cd|回帰テスト"
      ],
      [
        "sw-notebooklm",
        "NotebookLM",
        "ソース限定・根拠引用型AIリサーチノート",
        "intermediate",
        "ユーザーがアップロードしたPDF・Webページ・動画・音声だけを根拠として要約・質問応答・音声解説生成を行うGoogleのAIツール。",
        "投入された資料群を専用ソースとしてグラウンディングし、回答ごとに該当箇所へのインライン引用リンクを付与することでハルシネーションを大幅に抑制する。Audio Overview機能により資料内容を対話型ポッドキャスト音声へ変換することもできる。",
        "資格試験の公式シラバスPDFと学習メモをNotebookLMへ登録し、出典箇所を確認しながら重要論点の比較表や復習用音声解説を作成する。",
        "notebooklm|ノートブックlm|google|グラウンディング|出典引用|audio overview|リサーチai"
      ],
      [
        "sw-perplexity",
        "Perplexity",
        "リアルタイムWeb検索統合型AIアンサーエンジン",
        "intermediate",
        "最新のWeb検索結果や学術論文をリアルタイムに収集・統合し、出典URL付きで簡潔な回答を提示するAI検索サービス。",
        "ユーザーの質問を複数の検索クエリへ分解してリアルタイム検索を実行し、取得したWebページの本文をコンテキストとしてLLMが統合回答とインライン引用番号を生成する。Deep Research機能では多段階の自律調査レポートも作成できる。",
        "最新クラウドサービスの料金改定や新フレームワークの仕様変更を調べる際、Perplexityで一次情報URL付きの比較サマリーを取得し公式ページを直接検証する。",
        "perplexity|パープレキシティ|ai検索|アンサーエンジン|deep research|出典付き検索"
      ]
    ]
  });

  window.IT_CODE_EXAMPLES = window.IT_CODE_EXAMPLES || {};

  window.IT_CODE_EXAMPLES["sw-anthropic-messages-api"] = [
    "Bash / curl",
    "curl https://api.anthropic.com/v1/messages \\\n  -H \"x-api-key: $ANTHROPIC_API_KEY\" \\\n  -H \"anthropic-version: 2023-06-01\" \\\n  -H \"content-type: application/json\" \\\n  -d '{\n    \"model\": \"claude-sonnet-4-20250514\",\n    \"max_tokens\": 512,\n    \"system\": \"簡潔な技術解説を日本語で返してください。\",\n    \"messages\": [\n      {\"role\": \"user\", \"content\": \"プロンプトキャッシュの利点を3点で説明してください。\"}\n    ]\n  }'",
    "Anthropic Messages APIへ必須ヘッダー（x-api-key・anthropic-version）とsystem/messages配列を送信して応答を得る基本リクエストです。",
    "Basic request to the Anthropic Messages API with required headers (x-api-key, anthropic-version), system prompt, and messages array."
  ];

  window.IT_CODE_EXAMPLES["sw-claude-desktop-mcp"] = [
    "JSON",
    "{\n  \"mcpServers\": {\n    \"filesystem\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@modelcontextprotocol/server-filesystem\", \"/workspace/docs\"]\n    },\n    \"postgres\": {\n      \"command\": \"npx\",\n      \"args\": [\"-y\", \"@modelcontextprotocol/server-postgres\", \"postgresql://readonly@localhost:5432/app\"]\n    }\n  }\n}",
    "claude_desktop_config.jsonにMCPサーバーを登録し、Claude Desktopからローカル文書と参照専用PostgreSQLへ安全にアクセスさせる設定例です。",
    "Example claude_desktop_config.json registering filesystem and read-only PostgreSQL MCP servers for Claude Desktop."
  ];

  window.IT_CODE_EXAMPLES["sw-langchain"] = [
    "Python",
    "from langchain_anthropic import ChatAnthropic\nfrom langchain_core.output_parsers import StrOutputParser\nfrom langchain_core.prompts import ChatPromptTemplate\n\nprompt = ChatPromptTemplate.from_messages([\n    (\"system\", \"あなたは{domain}の専門家です。根拠を明示して回答してください。\"),\n    (\"human\", \"{question}\")\n])\nmodel = ChatAnthropic(model=\"claude-sonnet-4-20250514\", temperature=0)\nchain = prompt | model | StrOutputParser()\n\nanswer = chain.invoke({\n    \"domain\": \"データベース設計\",\n    \"question\": \"正規化と非正規化の使い分けを説明してください。\"\n})",
    "LCEL（パイプ演算子）でプロンプトテンプレート・Claudeモデル・文字列パーサーを連結し、再現性の高いチェーンとして呼び出す実装例です。",
    "Composing a prompt template, Claude model, and string output parser using LangChain Expression Language (LCEL)."
  ];

  window.IT_CODE_EXAMPLES["sw-huggingface-transformers"] = [
    "Python",
    "import torch\nfrom transformers import AutoModelForSequenceClassification, AutoTokenizer\n\nmodel_id = \"cl-tohoku/bert-base-japanese-v3\"\ntokenizer = AutoTokenizer.from_pretrained(model_id)\nmodel = AutoModelForSequenceClassification.from_pretrained(model_id, num_labels=3)\nmodel.eval()\n\ninputs = tokenizer(\"請求書の再発行手順を教えてください\", return_tensors=\"pt\", truncation=True)\nwith torch.no_grad():\n    probs = torch.softmax(model(**inputs).logits, dim=-1)\nprint(probs.tolist())",
    "Hugging Face Hubから日本語BERTモデルとトークナイザーを取得し、推論モードで分類確率を計算するTransformersの基本実装です。",
    "Loading a Japanese BERT tokenizer and sequence classification model from Hugging Face Hub and computing class probabilities."
  ];

  window.IT_CODE_EXAMPLES["sw-ollama"] = [
    "Bash",
    "# モデルを取得してローカル推論サーバー経由で対話APIを呼び出す\nollama pull llama3.2:3b\n\ncurl http://localhost:11434/api/chat \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"model\": \"llama3.2:3b\",\n    \"stream\": false,\n    \"messages\": [\n      {\"role\": \"user\", \"content\": \"SQLインジェクション対策を1文で述べてください。\"}\n    ]\n  }'",
    "Ollamaで量子化済みオープンモデルを取得し、外部通信不要なlocalhostのREST APIからチャット推論を実行するコマンド例です。",
    "Pulling a quantized open-weight model with Ollama and querying its local chat REST API offline."
  ];

  window.IT_CODE_EXAMPLES["sw-vllm"] = [
    "Bash",
    "# OpenAI互換APIサーバーとしてvLLMを起動（2GPUテンソル並列・メモリ上限90%）\nvllm serve meta-llama/Llama-3.1-8B-Instruct \\\n  --tensor-parallel-size 2 \\\n  --gpu-memory-utilization 0.90 \\\n  --max-model-len 8192 \\\n  --port 8000\n\n# 起動後のOpenAI互換エンドポイント呼び出し\ncurl http://localhost:8000/v1/chat/completions \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"model\":\"meta-llama/Llama-3.1-8B-Instruct\",\"messages\":[{\"role\":\"user\",\"content\":\"Hello\"}]}'",
    "vLLMでテンソル並列・GPUメモリ使用率・最大コンテキスト長を指定してOpenAI互換の高速推論サーバーを起動する実践コマンドです。",
    "Launching vLLM as an OpenAI-compatible inference server with tensor parallelism, GPU memory utilization cap, and max sequence length."
  ];

  window.IT_CODE_EXAMPLES["sw-pytorch"] = [
    "Python",
    "import torch\nimport torch.nn as nn\n\nclass MLP(nn.Module):\n    def __init__(self, in_dim: int, out_dim: int):\n        super().__init__()\n        self.net = nn.Sequential(nn.Linear(in_dim, 64), nn.ReLU(), nn.Linear(64, out_dim))\n\n    def forward(self, x: torch.Tensor) -> torch.Tensor:\n        return self.net(x)\n\nmodel = MLP(10, 2)\noptimizer = torch.optim.AdamW(model.parameters(), lr=1e-3)\ncriterion = nn.CrossEntropyLoss()\n\nx = torch.randn(32, 10)\ny = torch.randint(0, 2, (32,))\noptimizer.zero_grad()\nloss = criterion(model(x), y)\nloss.backward()\noptimizer.step()",
    "PyTorchのnn.Module定義から順伝播・損失計算・勾配初期化・逆伝播・パラメータ更新までの標準学習ステップを示します。",
    "Standard PyTorch training step: nn.Module definition, forward pass, loss computation, zero_grad, backward, and optimizer step."
  ];

  window.IT_CODE_EXAMPLES["sw-scikit-learn"] = [
    "Python",
    "from sklearn.datasets import load_breast_cancer\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import StratifiedKFold, cross_val_score\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nX, y = load_breast_cancer(return_X_y=True)\npipe = Pipeline([\n    (\"scaler\", StandardScaler()),\n    (\"clf\", LogisticRegression(max_iter=1000))\n])\ncv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)\nscores = cross_val_score(pipe, X, y, cv=cv, scoring=\"roc_auc\")\nprint(f\"ROC-AUC: {scores.mean():.4f} +/- {scores.std():.4f}\")",
    "標準化とロジスティック回帰をPipelineに組み込むことで、交差検証の各分割でデータリークを防ぎながらROC-AUCを評価する例です。",
    "Preventing data leakage during stratified 5-fold cross-validation by wrapping StandardScaler and LogisticRegression in a scikit-learn Pipeline."
  ];

  window.IT_CODE_EXAMPLES["sw-mlflow"] = [
    "Python",
    "import mlflow\nimport mlflow.sklearn\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import f1_score\n\nmlflow.set_experiment(\"churn-prediction\")\nwith mlflow.start_run(run_name=\"rf-depth-8\"):\n    params = {\"n_estimators\": 200, \"max_depth\": 8, \"random_state\": 42}\n    model = RandomForestClassifier(**params).fit(X_train, y_train)\n    f1 = f1_score(y_valid, model.predict(X_valid))\n\n    mlflow.log_params(params)\n    mlflow.log_metric(\"valid_f1\", f1)\n    mlflow.sklearn.log_model(model, artifact_path=\"model\", registered_model_name=\"ChurnRF\")",
    "MLflowのstart_run内でハイパーパラメータ・検証F1スコア・学習済みモデルを紐づけて記録し、Model Registryへ登録する例です。",
    "Logging hyperparameters, validation F1 score, and a trained scikit-learn model to MLflow Tracking and Model Registry."
  ];

  window.IT_CODE_EXAMPLES["sw-pgvector"] = [
    "SQL",
    "CREATE EXTENSION IF NOT EXISTS vector;\n\nCREATE TABLE documents (\n  id BIGSERIAL PRIMARY KEY,\n  category TEXT NOT NULL,\n  content TEXT NOT NULL,\n  embedding vector(1536) NOT NULL\n);\n\nCREATE INDEX idx_documents_embedding_hnsw\n  ON documents USING hnsw (embedding vector_cosine_ops);\n\nSELECT id, content, 1 - (embedding <=> $1::vector) AS cosine_similarity\nFROM documents\nWHERE category = 'security'\nORDER BY embedding <=> $1::vector\nLIMIT 5;",
    "pgvector拡張を有効化し、HNSWインデックスの作成とメタデータ条件付きコサイン類似度検索を通常のPostgreSQLクエリで実行する例です。",
    "Enabling pgvector in PostgreSQL, building an HNSW cosine index, and running a metadata-filtered top-5 semantic search."
  ];

  window.IT_CODE_EXAMPLES["sw-polars"] = [
    "Python",
    "import polars as pl\n\nresult = (\n    pl.scan_parquet(\"data/orders/*.parquet\")\n    .filter(pl.col(\"order_date\") >= pl.date(2025, 1, 1))\n    .group_by(\"region\")\n    .agg([\n        pl.len().alias(\"order_count\"),\n        pl.col(\"amount\").sum().alias(\"total_sales\"),\n        pl.col(\"amount\").mean().alias(\"avg_ticket\"),\n    ])\n    .sort(\"total_sales\", descending=True)\n    .collect()\n)\nprint(result)",
    "PolarsのLazyFrame（scan_parquet）により、必要列のみを読み込みフィルタプッシュダウン最適化を効かせて並列集計する例です。",
    "Using Polars LazyFrame with scan_parquet to apply projection/predicate pushdown and parallel aggregation over Parquet files."
  ];

  window.IT_CODE_EXAMPLES["sw-dbt"] = [
    "SQL (dbt / Jinja)",
    "{{ config(\n    materialized='incremental',\n    unique_key='order_id',\n    incremental_strategy='merge'\n) }}\n\nSELECT\n    o.order_id,\n    o.customer_id,\n    o.order_amount,\n    o.updated_at\nFROM {{ ref('stg_orders') }} AS o\n{% if is_incremental() %}\nWHERE o.updated_at > (SELECT COALESCE(MAX(updated_at), '1970-01-01') FROM {{ this }})\n{% endif %}",
    "dbtの増分モデル設定（incremental）とref()/is_incremental()マクロを使い、更新分だけを効率的にマージするモデル定義です。",
    "A dbt incremental model using config(), ref(), and is_incremental() to merge only newly updated records."
  ];
})();
