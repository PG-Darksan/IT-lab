(function () {
  "use strict";

  // Dedicated animated video storyboards for 40 flagship difficult IT terms
  // spanning all 18 technical domains. Remaining advanced terms are rendered
  // automatically via ITVideos / ITVideoScenes using diagrams and structured data.
  window.IT_TECH_VIDEOS = {
    // === 1. fundamentals (3) ===
    "cpu-pipeline": {
      scene: "cpu-pipeline",
      accent: "#38bdf8",
      ja: {
        title: "CPU 5段パイプラインの並列実行とハザード",
        steps: [
          {
            label: "1. 命令を5段階に分割",
            caption: "1つの命令をIF（取得）・ID（解読）・EX（実行）・MEM（メモリ）・WB（書戻し）の5ステージに分解する。",
            duration: 6.0
          },
          {
            label: "2. 流れ作業で重ねて実行",
            caption: "命令1がIDに進んだ瞬間に命令2のIFを開始。工場のベルトコンベアのように複数命令を同時に処理する。",
            duration: 6.5
          },
          {
            label: "3. データハザードとストール",
            caption: "前の命令の計算結果がまだ確定しない場合、パイプラインに空き（バブル）を入れて待機する。",
            duration: 6.5
          },
          {
            label: "4. 分岐予測と高スループット",
            caption: "分岐先を先読み実行し、予測的中時は毎クロック1命令のペースで完了できる。外れると破棄してやり直す。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "5-Stage CPU Pipeline Execution & Hazards",
        steps: [
          {
            label: "1. Splitting into 5 Stages",
            caption: "Each instruction is divided into Fetch (IF), Decode (ID), Execute (EX), Memory (MEM), and Write-Back (WB).",
            duration: 6.0
          },
          {
            label: "2. Overlapped Execution",
            caption: "As Instruction 1 moves to Decode, Instruction 2 enters Fetch, overlapping work like an assembly line.",
            duration: 6.5
          },
          {
            label: "3. Data Hazards & Stalls",
            caption: "When an instruction depends on an unfinished result, the pipeline inserts a stall bubble or forwards the value.",
            duration: 6.5
          },
          {
            label: "4. Branch Prediction Throughput",
            caption: "Branch prediction keeps the pipe full at nearly one instruction per clock; a misprediction flushes speculative work.",
            duration: 6.5
          }
        ]
      }
    },

    "paging": {
      scene: "paging",
      accent: "#60a5fa",
      ja: {
        title: "仮想アドレス変換とページフォールトの仕組み",
        steps: [
          {
            label: "1. 仮想アドレスの分割",
            caption: "CPUが出す仮想アドレスは、上位の「ページ番号」と下位の「ページ内オフセット」に分けて扱われる。",
            duration: 6.0
          },
          {
            label: "2. ページテーブルで変換",
            caption: "MMUがページ番号をキーにページテーブルを検索し、対応する物理メモリのフレーム番号を取り出す。",
            duration: 6.5
          },
          {
            label: "3. 物理アドレスの合成",
            caption: "取得した物理フレーム番号にオフセットをそのまま結合し、実際のRAM上のアドレスへアクセスする。",
            duration: 6.0
          },
          {
            label: "4. ページフォールト時の補完",
            caption: "対象ページがRAMに無いとページフォールトが発生。OSがストレージから読み込み、テーブルを更新して再開する。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Virtual Address Translation & Page Faults",
        steps: [
          {
            label: "1. Splitting Virtual Addresses",
            caption: "A virtual address is split into a Page Number and an in-page Offset that stays unchanged.",
            duration: 6.0
          },
          {
            label: "2. Page Table Lookup",
            caption: "The MMU uses the page number to look up the matching physical Frame Number in the page table.",
            duration: 6.5
          },
          {
            label: "3. Physical Address Assembly",
            caption: "Combining the Frame Number with the original Offset yields the exact physical address in RAM.",
            duration: 6.0
          },
          {
            label: "4. Handling a Page Fault",
            caption: "If the page is not in RAM, a page fault triggers the OS to load it from storage and update the table.",
            duration: 7.0
          }
        ]
      }
    },

    "context-switch": {
      scene: "context-switch",
      accent: "#38bdf8",
      ja: {
        title: "OSによるプロセス切り替え（コンテキストスイッチ）",
        steps: [
          {
            label: "1. プロセスA実行と割り込み",
            caption: "CPUがプロセスAを実行中、タイムスライス満了のタイマ割り込みが発生してOSカーネルへ制御が移る。",
            duration: 6.0
          },
          {
            label: "2. 状態をPCBへ退避",
            caption: "カーネルはCPUのレジスタ値・プログラムカウンタ・スタック情報をプロセスAのPCBへ保存する。",
            duration: 6.5
          },
          {
            label: "3. 次のプロセスの状態を復元",
            caption: "スケジューラが次に実行するプロセスBを選び、PCB-Bに退避されていたレジスタとメモリ空間をCPUへ戻す。",
            duration: 6.5
          },
          {
            label: "4. 実行再開とオーバーヘッド",
            caption: "CPUはプロセスBを中断箇所から再開する。頻繁すぎる切替えはキャッシュ失効によるオーバーヘッドを増やす。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "OS Process Switching (Context Switch)",
        steps: [
          {
            label: "1. Running Process & Interrupt",
            caption: "While Process A runs on the CPU, a timer interrupt expires its time slice and traps into the OS kernel.",
            duration: 6.0
          },
          {
            label: "2. Saving State to PCB",
            caption: "The kernel saves CPU registers, program counter, and stack state into Process A's Process Control Block.",
            duration: 6.5
          },
          {
            label: "3. Restoring Next Process",
            caption: "The scheduler picks Process B and restores its saved registers and address space from PCB-B into the CPU.",
            duration: 6.5
          },
          {
            label: "4. Resume & Overhead",
            caption: "Process B resumes seamlessly. Excessive switching increases overhead due to CPU cache and TLB misses.",
            duration: 6.5
          }
        ]
      }
    },

    // === 2. programming (4) ===
    "dijkstra-algorithm": {
      scene: "dijkstra-algorithm",
      accent: "#818cf8",
      ja: {
        title: "ダイクストラ法による最短経路探索",
        steps: [
          {
            label: "1. 初期化（始点0・他∞）",
            caption: "始点Aの暫定距離を0、それ以外の全ノードを無限大（∞）に設定し、未確定ノードとして管理する。",
            duration: 5.5
          },
          {
            label: "2. 最小距離ノードを確定",
            caption: "未確定の中で距離が最小のノードを取り出して確定し、隣接ノードへの距離（現在値＋辺の重み）を緩和更新する。",
            duration: 6.5
          },
          {
            label: "3. より短い経路で上書き",
            caption: "次に最小のノードBを確定。B経由でDへ行く距離が既存の暫定値より小さければ、最短距離を書き換える。",
            duration: 6.5
          },
          {
            label: "4. 最短経路ツリーの完成",
            caption: "全ノードが確定すると、始点Aから終点Eまでの最小コスト経路が求まる。負の辺がないグラフで厳密に動作する。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Shortest Path Search with Dijkstra's Algorithm",
        steps: [
          {
            label: "1. Initialize Distances",
            caption: "Set start node A to distance 0 and all other nodes to infinity, placing them in a priority queue.",
            duration: 5.5
          },
          {
            label: "2. Pick Minimum & Relax Edges",
            caption: "Finalize the unvisited node with the smallest distance and relax outgoing edges to update neighbor estimates.",
            duration: 6.5
          },
          {
            label: "3. Improve Shorter Routes",
            caption: "Finalize the next closest node B; whenever a path through B improves a neighbor's distance, update it.",
            duration: 6.5
          },
          {
            label: "4. Optimal Path Complete",
            caption: "Once all reachable nodes settle, the shortest path tree is guaranteed optimal for non-negative edge weights.",
            duration: 6.5
          }
        ]
      }
    },

    "dynamic-programming": {
      scene: "dynamic-programming",
      accent: "#a78bfa",
      ja: {
        title: "動的計画法（DP）のテーブル計算と重複排除",
        steps: [
          {
            label: "1. 単純再帰の重複計算",
            caption: "フィボナッチ数列や経路問題を単純に再帰すると、同じ部分問題を何度も計算し指数的に時間が膨らむ。",
            duration: 6.0
          },
          {
            label: "2. 状態定義と漸化式",
            caption: "「部分問題の答え」を配列 dp[i] として定義し、小さい問題の解から次の解を導く漸化式を立てる。",
            duration: 6.0
          },
          {
            label: "3. テーブルを順に埋める",
            caption: "初期値から順に dp テーブルへ結果を記録しながら前へ進めることで、各部分問題の計算を1回だけに抑える。",
            duration: 6.5
          },
          {
            label: "4. 最適解を高速に取得",
            caption: "表の最終セルから最適解を即座に取得でき、指数時間の問題が多項式時間へと劇的に高速化される。",
            duration: 6.0
          }
        ]
      },
      en: {
        title: "Dynamic Programming Table & Overlapping Subproblems",
        steps: [
          {
            label: "1. Exponential Naive Recursion",
            caption: "Naive recursion recomputes the same subproblems repeatedly, causing exponential time blowup.",
            duration: 6.0
          },
          {
            label: "2. State & Recurrence Relation",
            caption: "Define dp[i] as the optimal answer to a subproblem and express it from smaller solved states.",
            duration: 6.0
          },
          {
            label: "3. Filling the DP Table",
            caption: "Compute each cell once in order, reusing stored values instead of repeating work.",
            duration: 6.5
          },
          {
            label: "4. Fast Optimal Solution",
            caption: "Read the final cell for the optimal answer, reducing exponential runtime to polynomial time.",
            duration: 6.0
          }
        ]
      }
    },

    "rust-ownership-borrow": {
      scene: "rust-ownership-borrow",
      accent: "#fb923c",
      ja: {
        title: "Rustの所有権移動（Move）と借用ルール",
        steps: [
          {
            label: "1. 値には唯一の所有者",
            caption: "ヒープ上の文字列データは変数 s1 が唯一所有する。所有者がスコープを抜けると自動的にメモリが解放される。",
            duration: 6.0
          },
          {
            label: "2. 代入による所有権の移動",
            caption: "s2 = s1 と代入すると所有権が s2 へ移動（Move）し、元の s1 はコンパイル時に無効化されて二重解放を防ぐ。",
            duration: 6.5
          },
          {
            label: "3. 不変借用（&T）は複数OK",
            caption: "読み取り専用の参照 &s2 は同時に何個でも作れる。データが変わらないため競合が起きない。",
            duration: 6.0
          },
          {
            label: "4. 可変借用（&mut T）は排他的",
            caption: "書き換え可能な参照 &mut s2 は同時に1つだけ。不変参照とも共存禁止のため、データ競合をコンパイル時に防ぐ。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Rust Ownership, Move, and Borrow Checker",
        steps: [
          {
            label: "1. Single Owner per Value",
            caption: "Heap data has exactly one owner (s1). When the owner leaves scope, memory is automatically dropped.",
            duration: 6.0
          },
          {
            label: "2. Ownership Move",
            caption: "Assigning s2 = s1 moves ownership to s2 and invalidates s1 at compile time, preventing double-free bugs.",
            duration: 6.5
          },
          {
            label: "3. Shared Immutable Borrows",
            caption: "Multiple read-only references (&s2) can coexist safely because nobody can mutate the data.",
            duration: 6.0
          },
          {
            label: "4. Exclusive Mutable Borrow",
            caption: "Only one mutable reference (&mut s2) is allowed at a time, eliminating data races without a garbage collector.",
            duration: 7.0
          }
        ]
      }
    },

    "lock-free-cas": {
      scene: "lock-free-cas",
      accent: "#818cf8",
      ja: {
        title: "Compare-And-Swap（CAS）によるロックフリー更新",
        steps: [
          {
            label: "1. 共有値を同時に読み込む",
            caption: "スレッドAとBが、ロックを取らずに共有カウンタの現在値「5」を同時に読み取り、次の値「6」を準備する。",
            duration: 6.0
          },
          {
            label: "2. CAS命令で不可分に比較・書換",
            caption: "スレッドAが CAS(期待値=5, 新値=6) を実行。現在値が期待通り5なので、CPUの不可分命令で6へ更新成功。",
            duration: 6.5
          },
          {
            label: "3. 競合した側は失敗を検知",
            caption: "直後にスレッドBが CAS(期待値=5, 新値=6) を実行。すでに6に変わっているため失敗し、データ破壊を防ぐ。",
            duration: 6.5
          },
          {
            label: "4. 再取得してリトライ完了",
            caption: "スレッドBは最新値6を読み直し、CAS(6→7) で更新成功。スレッドを休止させず高スループットに並列処理できる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Lock-Free Updates with Compare-And-Swap (CAS)",
        steps: [
          {
            label: "1. Concurrent Read without Locks",
            caption: "Threads A and B both read the shared counter (5) without taking a mutex and compute their target value (6).",
            duration: 6.0
          },
          {
            label: "2. Atomic CAS Succeeds",
            caption: "Thread A runs CAS(expected=5, new=6). Memory still holds 5, so the CPU atomically swaps it to 6.",
            duration: 6.5
          },
          {
            label: "3. Conflicting CAS Fails Safely",
            caption: "Thread B runs CAS(expected=5, new=6). Memory is now 6, so the CAS fails without overwriting Thread A's work.",
            duration: 6.5
          },
          {
            label: "4. Retry Loop Completes",
            caption: "Thread B re-reads 6 and succeeds with CAS(6 → 7), avoiding mutex blocking and deadlock.",
            duration: 6.5
          }
        ]
      }
    },

    // === 3. web (2) ===
    "js-event-loop": {
      scene: "js-event-loop",
      accent: "#facc15",
      ja: {
        title: "JavaScriptイベントループとマイクロタスク優先",
        steps: [
          {
            label: "1. コールスタックで同期実行",
            caption: "JavaScriptは単一スレッド。同期関数はコールスタックに積まれ、上から順に実行される。",
            duration: 5.5
          },
          {
            label: "2. 非同期処理をWeb APIへ委譲",
            caption: "setTimeoutやfetchはブラウザのWeb APIへ預けられ、完了するとマクロ／マイクロ各キューへ登録される。",
            duration: 6.5
          },
          {
            label: "3. マイクロタスクを最優先で消化",
            caption: "スタックが空になると、イベントループはまず Promise.then などのマイクロタスクキューを空になるまで処理する。",
            duration: 6.5
          },
          {
            label: "4. マクロタスクを1件ずつ実行",
            caption: "マイクロタスクが空になって初めて、setTimeout などのマクロタスクを1件取り出して実行・再描画へ進む。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "JavaScript Event Loop & Microtask Priority",
        steps: [
          {
            label: "1. Synchronous Call Stack",
            caption: "JavaScript runs on a single thread; synchronous calls push onto and pop off the Call Stack.",
            duration: 5.5
          },
          {
            label: "2. Offloading to Web APIs",
            caption: "Timers and fetch run in Web APIs, queueing callbacks into Macrotask or Microtask queues when ready.",
            duration: 6.5
          },
          {
            label: "3. Microtasks Drain First",
            caption: "Once the stack empties, the event loop drains all Microtasks (such as Promise.then) before anything else.",
            duration: 6.5
          },
          {
            label: "4. Next Macrotask & Render",
            caption: "Only after Microtasks finish does the loop run one Macrotask (like setTimeout) and allow UI painting.",
            duration: 6.5
          }
        ]
      }
    },

    "hydration": {
      scene: "hydration",
      accent: "#38bdf8",
      ja: {
        title: "SSRから操作可能になるまでのハイドレーション",
        steps: [
          {
            label: "1. サーバがHTMLを事前生成",
            caption: "サーバ側でコンポーネントを描画し、完成したHTMLをブラウザへ送るため初期表示（FCP）が非常に速い。",
            duration: 6.0
          },
          {
            label: "2. 見た目は表示・まだ操作不可",
            caption: "HTMLの描画直後はボタンや画面が見えるが、JavaScriptのイベント処理が未接続のためクリックに反応しない。",
            duration: 6.0
          },
          {
            label: "3. JS読込とイベント接続",
            caption: "ブラウザがJSバンドルを読み込み、既存DOMを再利用しながら仮想DOM・状態・イベントリスナを結び付ける。",
            duration: 6.5
          },
          {
            label: "4. インタラクティブ化完了",
            caption: "ハイドレーション完了で操作可能（TTI）になる。DOM構造がサーバと食い違うとミスマッチ警告が出る。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "From Server HTML to Interactive UI (Hydration)",
        steps: [
          {
            label: "1. Server Renders HTML",
            caption: "The server pre-renders HTML so the browser can paint visible content immediately (fast FCP).",
            duration: 6.0
          },
          {
            label: "2. Visible but Non-Interactive",
            caption: "Users see the UI right away, but buttons cannot react until client JavaScript attaches handlers.",
            duration: 6.0
          },
          {
            label: "3. Attaching State & Listeners",
            caption: "The framework downloads JS and binds state and event listeners directly onto the existing DOM nodes.",
            duration: 6.5
          },
          {
            label: "4. Fully Interactive (TTI)",
            caption: "Hydration completes and the app becomes interactive; client output must match server HTML to avoid mismatches.",
            duration: 6.5
          }
        ]
      }
    },

    // === 4. backend (2) ===
    "http-3": {
      scene: "http-3",
      accent: "#34d399",
      ja: {
        title: "HTTP/3（QUIC）がヘッドオブライン遅延を解消する仕組み",
        steps: [
          {
            label: "1. HTTP/2 over TCP の弱点",
            caption: "HTTP/2は複数ストリームを1本のTCPに載せるため、1パケット失われると全ストリームが再送待ちで止まる。",
            duration: 6.5
          },
          {
            label: "2. UDP上のQUICで独立ストリーム",
            caption: "HTTP/3はUDP上のQUICを採用。各ストリームが独立しているため、1つが損失しても他は止まらず届く。",
            duration: 6.5
          },
          {
            label: "3. 暗号化一体型の高速接続",
            caption: "TLS 1.3をQUICハンドシェイクへ統合し、初回1-RTT・再接続0-RTTで通信開始までの往復回数を削減する。",
            duration: 6.5
          },
          {
            label: "4. コネクションIDで回線切替に強い",
            caption: "IPアドレスではなくコネクションIDで接続を識別するため、Wi-Fiから5Gへ切り替わっても通信が切れにくい。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "How HTTP/3 (QUIC) Eliminates Head-of-Line Blocking",
        steps: [
          {
            label: "1. TCP Head-of-Line Blocking",
            caption: "HTTP/2 multiplexes streams over one TCP connection, so a single lost packet stalls every stream.",
            duration: 6.5
          },
          {
            label: "2. Independent QUIC Streams",
            caption: "HTTP/3 runs QUIC over UDP; each stream is independent, so packet loss affects only that single stream.",
            duration: 6.5
          },
          {
            label: "3. Faster Integrated Handshake",
            caption: "TLS 1.3 is built directly into QUIC, cutting connection setup down to 1-RTT or 0-RTT on resume.",
            duration: 6.5
          },
          {
            label: "4. Seamless Connection Migration",
            caption: "Connection IDs decouple sessions from IP addresses, keeping transfers alive across Wi-Fi to cellular switches.",
            duration: 6.5
          }
        ]
      }
    },

    "outbox-pattern": {
      scene: "outbox-pattern",
      accent: "#34d399",
      ja: {
        title: "Transactional Outboxで二重書き込み不整合を防ぐ",
        steps: [
          {
            label: "1. 二重書き込みの落とし穴",
            caption: "DB更新の直後にメッセージブローカーへ送信する構成では、途中で障害が起きると「DBだけ更新済み」の不整合が生じる。",
            duration: 6.5
          },
          {
            label: "2. 同一トランザクションでOutbox記録",
            caption: "注文テーブルの更新と、送信予定イベントのOutboxテーブルへの挿入を1つのACIDトランザクションで同時に確定する。",
            duration: 6.5
          },
          {
            label: "3. リレーが非同期に配信",
            caption: "別プロセスのリレー（またはCDC）がOutboxの未送信行を読み取り、KafkaやRabbitMQへ確実に発行する。",
            duration: 6.5
          },
          {
            label: "4. 送信済みマークと冪等な消費",
            caption: "発行後に送信済みフラグを更新。少なくとも1回配信されるため、受信側を冪等にしておけば欠損も重複障害も防げる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Preventing Dual-Write Bugs with Transactional Outbox",
        steps: [
          {
            label: "1. The Dual-Write Problem",
            caption: "Updating a database and publishing to a broker separately risks partial failure and inconsistent state.",
            duration: 6.5
          },
          {
            label: "2. Single Atomic DB Transaction",
            caption: "Write both the business row and the event record to an Outbox table inside one local ACID transaction.",
            duration: 6.5
          },
          {
            label: "3. Async Relay Publishing",
            caption: "A background relay or CDC reader tails the Outbox table and publishes events to the message broker.",
            duration: 6.5
          },
          {
            label: "4. Reliable At-Least-Once Delivery",
            caption: "Events are marked sent after broker ACK; combined with idempotent consumers, zero events are lost.",
            duration: 6.5
          }
        ]
      }
    },

    // === 5. network (3) ===
    "tcp-flow-control": {
      scene: "tcp-flow-control",
      accent: "#22d3ee",
      ja: {
        title: "TCPスライディングウィンドウによるフロー制御",
        steps: [
          {
            label: "1. 受信ウィンドウ（rwnd）を通知",
            caption: "受信側は自分のバッファ空き容量をウィンドウサイズ（rwnd）としてTCPヘッダに載せ、送信側へ伝える。",
            duration: 6.0
          },
          {
            label: "2. ACKを待たず連続送信",
            caption: "送信側はウィンドウ枠に収まる複数セグメントを、1つずつACKを待たずに連続送信して回線効率を高める。",
            duration: 6.5
          },
          {
            label: "3. ACK受信でウィンドウがスライド",
            caption: "先頭セグメントのACKが届くと、ウィンドウ枠が右へスライドし、後続の新しいセグメントを送信できるようになる。",
            duration: 6.5
          },
          {
            label: "4. バッファ満杯時は一時停止",
            caption: "受信処理が追いつかず rwnd=0 が届くと送信を停止し、空きが回復した通知を受けてから送信を再開する。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "TCP Flow Control & Sliding Window",
        steps: [
          {
            label: "1. Advertising Receive Window",
            caption: "The receiver advertises its available buffer space (rwnd) in TCP headers to pace the sender.",
            duration: 6.0
          },
          {
            label: "2. Pipelined In-Flight Segments",
            caption: "The sender transmits multiple segments up to the window limit without waiting for each individual ACK.",
            duration: 6.5
          },
          {
            label: "3. Window Slides on ACK",
            caption: "As ACKs confirm earlier segments, the window slides forward, unlocking new segments to send.",
            duration: 6.5
          },
          {
            label: "4. Backpressure on Full Buffer",
            caption: "If the receiver buffer fills (rwnd=0), the sender pauses until space reopens, preventing overflow.",
            duration: 6.5
          }
        ]
      }
    },

    "tcp-congestion-control": {
      scene: "tcp-congestion-control",
      accent: "#22d3ee",
      ja: {
        title: "TCP輻輳制御：スロースタートからAIMDまで",
        steps: [
          {
            label: "1. スロースタート（指数増加）",
            caption: "通信開始時は輻輳ウィンドウ（cwnd）を小さく始め、ACKが返るたびに1→2→4→8と倍増して帯域を探る。",
            duration: 6.5
          },
          {
            label: "2. 輻輳回避（線形増加）",
            caption: "しきい値（ssthresh）に達すると急増をやめ、1往復ごとに少しずつ直線的に増やしてネットワークを慎重に使う。",
            duration: 6.5
          },
          {
            label: "3. パケット損失で混雑を検知",
            caption: "重複ACKやタイムアウトで損失を検知すると、経路混雑と判断して ssthresh を半減し送信量を急減させる。",
            duration: 6.5
          },
          {
            label: "4. 高速リカバリとノコギリ波",
            caption: "高速再送後は半減位置から再び線形増加を繰り返す。この増減（AIMD）が通信網全体の安定を保つ。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "TCP Congestion Control: Slow Start & AIMD",
        steps: [
          {
            label: "1. Slow Start (Exponential)",
            caption: "Connections start with a small congestion window (cwnd) and double it each RTT to probe capacity.",
            duration: 6.5
          },
          {
            label: "2. Congestion Avoidance (Linear)",
            caption: "After crossing ssthresh, cwnd grows linearly by one MSS per RTT to avoid overloading routers.",
            duration: 6.5
          },
          {
            label: "3. Loss Triggers Backoff",
            caption: "Packet loss signals congestion: TCP halves ssthresh and slashes cwnd to relieve queue pressure.",
            duration: 6.5
          },
          {
            label: "4. Fast Recovery & Sawtooth",
            caption: "Fast Recovery resumes linear growth from the halved rate, forming the classic fair AIMD sawtooth.",
            duration: 6.5
          }
        ]
      }
    },

    "stp": {
      scene: "stp",
      accent: "#38bdf8",
      ja: {
        title: "スパニングツリープロトコル（STP）によるループ防止",
        steps: [
          {
            label: "1. 冗長構成のL2ループ問題",
            caption: "スイッチ同士を三角形に冗長接続すると、ブロードキャストフレームが無限に循環し通信網が麻痺する。",
            duration: 6.0
          },
          {
            label: "2. BPDU交換とルートブリッジ選出",
            caption: "各スイッチがBPDUを交換し、ブリッジIDが最小のスイッチを頂点（ルートブリッジ）に選出する。",
            duration: 6.5
          },
          {
            label: "3. 冗長ポートをブロッキング化",
            caption: "ルートへの最短経路となるポートだけ転送状態にし、ループの原因となる余剰ポートを論理的に遮断（Blocking）する。",
            duration: 6.5
          },
          {
            label: "4. 障害時の自動切り替え",
            caption: "稼働中のリンクが切断されるとBPDUの変化を検知し、遮断していた待機ポートを転送状態へ切り替えて復旧する。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Loop Prevention with Spanning Tree Protocol (STP)",
        steps: [
          {
            label: "1. Layer-2 Broadcast Storm",
            caption: "Redundant switch triangles create Layer-2 loops where broadcast frames circulate endlessly.",
            duration: 6.0
          },
          {
            label: "2. BPDU Exchange & Root Bridge",
            caption: "Switches exchange BPDUs and elect the switch with the lowest Bridge ID as the Root Bridge.",
            duration: 6.5
          },
          {
            label: "3. Blocking Redundant Links",
            caption: "STP computes shortest paths to the root and places redundant ports into Blocking state to break loops.",
            duration: 6.5
          },
          {
            label: "4. Automatic Failover",
            caption: "If an active link fails, STP reconverges and unblocks the standby port to restore connectivity.",
            duration: 6.5
          }
        ]
      }
    },

    // === 6. security (3) ===
    "tls-handshake": {
      scene: "tls-handshake",
      accent: "#f472b6",
      ja: {
        title: "TLS 1.3 ハンドシェイクと暗号通信の確立",
        steps: [
          {
            label: "1. ClientHello（暗号案＋鍵共有）",
            caption: "クライアントが対応暗号スイートと一時的な鍵交換パラメータ（Key Share）をサーバへ送信する。",
            duration: 6.0
          },
          {
            label: "2. ServerHello＋証明書提示",
            caption: "サーバが暗号方式を決定し、自身の鍵パラメータ・サーバ証明書・署名（CertificateVerify）を返す。",
            duration: 6.5
          },
          {
            label: "3. 証明書検証と共通鍵の導出",
            caption: "クライアントがCA署名でサーバの正当性を検証。双方が独立に同一のセッション共通鍵を算出する。",
            duration: 6.5
          },
          {
            label: "4. 暗号化データ通信の開始",
            caption: "Finishedメッセージで改ざん無しを確認後、以降は高速な共通鍵暗号（AES-GCM等）で安全に通信する。",
            duration: 6.0
          }
        ]
      },
      en: {
        title: "TLS 1.3 Handshake & Encrypted Channel Setup",
        steps: [
          {
            label: "1. ClientHello & Key Share",
            caption: "The client sends supported cipher suites along with its ephemeral key-exchange share.",
            duration: 6.0
          },
          {
            label: "2. ServerHello & Certificate",
            caption: "The server chooses a cipher, returns its key share, X.509 certificate, and cryptographic proof.",
            duration: 6.5
          },
          {
            label: "3. Verify & Derive Session Key",
            caption: "The client verifies the certificate chain while both sides derive the exact same shared session keys.",
            duration: 6.5
          },
          {
            label: "4. Encrypted Application Data",
            caption: "After exchanging Finished MACs, application traffic flows over fast symmetric authenticated encryption.",
            duration: 6.0
          }
        ]
      }
    },

    "diffie-hellman-ecdhe": {
      scene: "diffie-hellman-ecdhe",
      accent: "#f472b6",
      ja: {
        title: "盗聴されても安全に共通鍵を作るDiffie-Hellman / ECDHE",
        steps: [
          {
            label: "1. 共通の土台と各自の秘密鍵",
            caption: "公開の基準値（色・楕円曲線点 G）を共有し、アリスとボブは絶対に外部へ出さない秘密値 a・b を各自決める。",
            duration: 6.5
          },
          {
            label: "2. 混ぜた公開値を交換",
            caption: "公開値に秘密値を掛けた A=aG と B=bG を交換する。盗聴者イブが見ても逆算（離散対数問題）は実質不可能。",
            duration: 6.5
          },
          {
            label: "3. 相手の公開値へ自分の秘密を合成",
            caption: "アリスは B に a を、ボブは A に b を掛ける。順序が違っても双方の手元で全く同じ共有鍵 abG が完成する。",
            duration: 6.5
          },
          {
            label: "4. 一時鍵（ECDHE）で前方秘匿性",
            caption: "ECDHEでは通信ごとに秘密値 a・b を使い捨てるため、将来サーバ鍵が漏れても過去の暗号通信を復号できない。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Key Exchange on an Open Wire (Diffie-Hellman / ECDHE)",
        steps: [
          {
            label: "1. Public Base & Private Secrets",
            caption: "Alice and Bob agree on a public base (G) and each pick a private secret (a and b) never sent over the wire.",
            duration: 6.5
          },
          {
            label: "2. Exchanging Public Shares",
            caption: "They exchange A = aG and B = bG publicly. Even if Eve intercepts them, reversing a or b is infeasible.",
            duration: 6.5
          },
          {
            label: "3. Deriving Identical Shared Key",
            caption: "Alice computes aB and Bob computes bA — both arrive at the exact same secret key abG independently.",
            duration: 6.5
          },
          {
            label: "4. Ephemeral Keys & Forward Secrecy",
            caption: "ECDHE discards ephemeral keys after each session, ensuring past traffic stays safe even if server keys leak.",
            duration: 6.5
          }
        ]
      }
    },

    "kerberos": {
      scene: "kerberos",
      accent: "#fb7185",
      ja: {
        title: "Kerberosのチケット方式による相互認証",
        steps: [
          {
            label: "1. ASへ認証要求（TGT取得）",
            caption: "クライアントは認証サーバ（AS）へ要求を送り、パスワード自体は流さずに暗号化された入場券TGTを受け取る。",
            duration: 6.5
          },
          {
            label: "2. TGSへサービスチケット申請",
            caption: "利用したいサーバにアクセスするため、クライアントはTGTを提示してTGSから専用のサービスチケットを発行してもらう。",
            duration: 6.5
          },
          {
            label: "3. サービスサーバへチケット提示",
            caption: "クライアントはサービスチケットと現在時刻付き認証子をアプリサーバへ提示し、リプレイ攻撃も防ぐ。",
            duration: 6.5
          },
          {
            label: "4. 相互認証完了とSSO体験",
            caption: "サーバ側も正当性を応答して相互認証が完了。TGTの有効期間中は再ログイン不要で別サービスにもアクセスできる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Ticket-Based Mutual Authentication (Kerberos)",
        steps: [
          {
            label: "1. Requesting TGT from AS",
            caption: "The client authenticates with the AS without sending the password in cleartext and receives an encrypted TGT.",
            duration: 6.5
          },
          {
            label: "2. Obtaining a Service Ticket",
            caption: "The client presents the TGT to the TGS to obtain a service-specific ticket and session key.",
            duration: 6.5
          },
          {
            label: "3. Presenting Ticket to Server",
            caption: "The client sends the Service Ticket plus a timestamped authenticator to prove freshness and prevent replay.",
            duration: 6.5
          },
          {
            label: "4. Mutual Auth & Single Sign-On",
            caption: "The server confirms its identity back. While the TGT remains valid, the user accesses services via SSO.",
            duration: 6.5
          }
        ]
      }
    },

    // === 7. database (5) ===
    "wal": {
      scene: "wal",
      accent: "#34d399",
      ja: {
        title: "先行書き込みログ（WAL）による高速化と障害復旧",
        steps: [
          {
            label: "1. 変更をまずWALへ順次追記",
            caption: "更新要求が届くと、データ本体を書き換える前に変更内容をディスクのWALへ高速なシーケンシャル追記で永続化する。",
            duration: 6.5
          },
          {
            label: "2. メモリ上のバッファを更新",
            caption: "WALへの書込完了時点でコミット成功を応答。データ本体はメモリ上のバッファプールへ反映し応答を高速化する。",
            duration: 6.5
          },
          {
            label: "3. チェックポイントで本体へ反映",
            caption: "一定間隔のチェックポイントで、メモリ上の変更済みページ（ダーティページ）をまとめてデータファイルへ書き出す。",
            duration: 6.0
          },
          {
            label: "4. クラッシュ時はWALを再生復旧",
            caption: "本体書出し前に電源が落ちても、再起動時に最後のチェックポイント以降のWALを再生（Redo）して確定データを復元する。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Durability & Fast Recovery with Write-Ahead Logging (WAL)",
        steps: [
          {
            label: "1. Append Changes to WAL First",
            caption: "Before modifying data files, changes are appended sequentially to the durable Write-Ahead Log on disk.",
            duration: 6.5
          },
          {
            label: "2. Fast Commit via Buffer Pool",
            caption: "Once the WAL record is flushed, the transaction commits while data pages update quickly in RAM.",
            duration: 6.5
          },
          {
            label: "3. Periodic Checkpoints",
            caption: "At checkpoints, dirty pages in the buffer pool are flushed to the main table data files in batches.",
            duration: 6.0
          },
          {
            label: "4. Crash Recovery Replay",
            caption: "After an unexpected crash, the DB replays WAL entries since the last checkpoint to recover every committed write.",
            duration: 7.0
          }
        ]
      }
    },

    "two-phase-locking": {
      scene: "two-phase-locking",
      accent: "#10b981",
      ja: {
        title: "二相ロック（2PL）の成長相と縮小相",
        steps: [
          {
            label: "1. 成長相：ロック獲得のみ",
            caption: "トランザクション前半の「成長相」では、共有ロック（S）や排他ロック（X）の取得だけを行い一切解放しない。",
            duration: 6.0
          },
          {
            label: "2. 他トランザクションの競合待機",
            caption: "Tx1が資源Aの排他ロックを保持している間、Tx2のアクセスは待機させられ、ダーティリードや更新ロストを防ぐ。",
            duration: 6.5
          },
          {
            label: "3. ロックポイント到達",
            caption: "必要なロックをすべて獲得した頂点（ロックポイント）で処理を実行する。これ以降は新たなロックを取得できない。",
            duration: 6.0
          },
          {
            label: "4. 縮小相：コミット時に一括解放",
            caption: "「縮小相」に入るとロック解放のみ行う。厳格2PLではコミット時に一括解放することで直列化可能性と回復性を守る。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Growing & Shrinking Phases in Two-Phase Locking (2PL)",
        steps: [
          {
            label: "1. Growing Phase (Acquire Only)",
            caption: "In the Growing Phase, a transaction acquires shared (S) and exclusive (X) locks without releasing any.",
            duration: 6.0
          },
          {
            label: "2. Blocking Conflicting Access",
            caption: "While Tx1 holds an X-lock on row A, Tx2 waits, preventing dirty reads and lost updates.",
            duration: 6.5
          },
          {
            label: "3. Lock Point Reached",
            caption: "At the Lock Point, all required locks are held; no new locks may be requested afterward.",
            duration: 6.0
          },
          {
            label: "4. Shrinking Phase & Strict 2PL",
            caption: "Locks are released in the Shrinking Phase (at commit in Strict 2PL), guaranteeing serializability.",
            duration: 7.0
          }
        ]
      }
    },

    "consistent-hashing": {
      scene: "consistent-hashing",
      accent: "#34d399",
      ja: {
        title: "コンシステントハッシングのリング配置と最小再配置",
        steps: [
          {
            label: "1. ハッシュリング上にサーバ配置",
            caption: "ハッシュ値空間を円環（0〜360°）とみなし、ノードA・B・Cをハッシュ計算でリング上に配置する。",
            duration: 6.0
          },
          {
            label: "2. 時計回りで担当ノード決定",
            caption: "各データキーもリング上へ写像し、そこから時計回りに最初に出会うサーバが担当ノードになる。",
            duration: 6.0
          },
          {
            label: "3. ノード追加でも移動は最小限",
            caption: "新ノードDを追加しても、再配置が必要なのはDの直前区間にあるキーだけ。通常の剰余ハッシュと違い全件移動しない。",
            duration: 7.0
          },
          {
            label: "4. 仮想ノードで偏りを均一化",
            caption: "各物理サーバをリング上に複数の仮想ノードとして分散配置すると、負荷の偏りをさらに小さく抑えられる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Consistent Hashing Ring & Minimal Key Movement",
        steps: [
          {
            label: "1. Placing Nodes on a Hash Ring",
            caption: "The hash space wraps into a circle (0–360°), and servers A, B, and C are hashed onto points on the ring.",
            duration: 6.0
          },
          {
            label: "2. Clockwise Key Lookup",
            caption: "Each data key hashes onto the ring and is owned by the first server encountered moving clockwise.",
            duration: 6.0
          },
          {
            label: "3. Adding a Node Moves Few Keys",
            caption: "Adding Node D only remaps keys in the arc immediately preceding D, avoiding a full cluster reshuffle.",
            duration: 7.0
          },
          {
            label: "4. Virtual Nodes Balance Load",
            caption: "Mapping each physical server to multiple virtual nodes spreads partitions evenly across the ring.",
            duration: 6.5
          }
        ]
      }
    },

    "raft-consensus": {
      scene: "raft-consensus",
      accent: "#10b981",
      ja: {
        title: "Raft合意アルゴリズム：リーダー選出とログ複製",
        steps: [
          {
            label: "1. タイムアウトで立候補",
            caption: "リーダーからの心拍が途絶えると、フォロワーがランダム待機後に候補者（Candidate）へ昇格し投票を要請する。",
            duration: 6.5
          },
          {
            label: "2. 過半数の得票でリーダー確立",
            caption: "5台構成なら3票以上の過半数を獲得したノードが新リーダーに就任し、定期的なHeartbeat送信を開始する。",
            duration: 6.5
          },
          {
            label: "3. クライアント更新をログ複製",
            caption: "書込み要求はリーダーが受け、AppendEntries RPCで全フォロワーのログへ同じエントリを複製する。",
            duration: 6.5
          },
          {
            label: "4. 過半数ACKでコミット確定",
            caption: "過半数のノードがログを永続化した時点でコミット確定となり、全ノードの状態マシンが完全に一致する。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Raft Consensus: Leader Election & Log Replication",
        steps: [
          {
            label: "1. Election Timeout & Candidate",
            caption: "When heartbeats stop, a follower times out, becomes a Candidate, and sends RequestVote RPCs.",
            duration: 6.5
          },
          {
            label: "2. Majority Elects a Leader",
            caption: "Winning a majority (3 of 5 nodes) elects the new Leader, which maintains authority with heartbeats.",
            duration: 6.5
          },
          {
            label: "3. Log Replication via Leader",
            caption: "Client writes go to the Leader, which replicates log entries to all followers using AppendEntries.",
            duration: 6.5
          },
          {
            label: "4. Majority Commit Consistency",
            caption: "Once a majority acknowledges persistence, the entry commits and applies consistently across nodes.",
            duration: 6.5
          }
        ]
      }
    },

    "lsm-tree": {
      scene: "lsm-tree",
      accent: "#34d399",
      ja: {
        title: "LSM-Treeによる高速書き込みとコンパクション",
        steps: [
          {
            label: "1. WAL＋MemTableへ高速追記",
            caption: "書き込みはディスクへのランダム更新を避け、WALへの追記とメモリ上の整列構造（MemTable）へ即座に格納する。",
            duration: 6.5
          },
          {
            label: "2. 満杯時にSSTableへ一括書出し",
            caption: "MemTableが上限に達すると不変のファイル（SSTable）としてディスクのL0層へ高速にシーケンシャル出力する。",
            duration: 6.5
          },
          {
            label: "3. コンパクションで統合・重複除去",
            caption: "バックグラウンドで複数SSTableをマージし、古い値や削除印（トゥームストーン）を整理してL1・L2層へ圧縮する。",
            duration: 6.5
          },
          {
            label: "4. ブルームフィルタで読取り高速化",
            caption: "読取り時はMemTableから新しいSSTable順に探す。各層のブルームフィルタで不要なディスク検索を省く。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "High-Throughput Writes & Compaction in LSM-Trees",
        steps: [
          {
            label: "1. Fast Append to WAL & MemTable",
            caption: "Writes avoid random disk I/O by appending to a WAL and inserting into a sorted in-memory MemTable.",
            duration: 6.5
          },
          {
            label: "2. Flush to Immutable SSTables",
            caption: "When the MemTable fills, it flushes sequentially to disk as an immutable Level-0 SSTable file.",
            duration: 6.5
          },
          {
            label: "3. Background Compaction",
            caption: "Compaction merges overlapping SSTables into deeper levels, discarding overwritten keys and tombstones.",
            duration: 6.5
          },
          {
            label: "4. Bloom Filters Speed Up Reads",
            caption: "Reads check MemTable then SSTables from newest to oldest, skipping irrelevant files via Bloom filters.",
            duration: 6.5
          }
        ]
      }
    },

    // === 8. cloud (2) ===
    "aws-iam-policy-evaluation": {
      scene: "aws-iam-policy-evaluation",
      accent: "#fbbf24",
      ja: {
        title: "AWS IAMポリシー評価：拒否優先の判定フロー",
        steps: [
          {
            label: "1. 初期状態は暗黙的拒否",
            caption: "AWSリクエストの評価はすべて「暗黙的拒否（Implicit Deny）」から始まる。許可が無ければ実行できない。",
            duration: 6.0
          },
          {
            label: "2. 明示的拒否（Explicit Deny）最優先",
            caption: "適用ポリシーのどこかに1つでも Explicit Deny があれば、他の許可に関係なく即座に拒否で終了する。",
            duration: 6.5
          },
          {
            label: "3. SCP・バウンダリのガードレール確認",
            caption: "AWS Organizations の SCP やパーミッションバウンダリが設定されている場合、それらの上限枠内での許可が必須となる。",
            duration: 6.5
          },
          {
            label: "4. すべての層でAllowなら許可確定",
            caption: "アイデンティティポリシーやリソースポリシーで明示的許可（Allow）が揃って初めて、リクエストが許可される。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "AWS IAM Policy Evaluation: Deny-First Decision Flow",
        steps: [
          {
            label: "1. Default Implicit Deny",
            caption: "Every AWS request starts as Implicit Deny; without an explicit Allow, access is refused.",
            duration: 6.0
          },
          {
            label: "2. Explicit Deny Always Wins",
            caption: "If any applicable policy contains an Explicit Deny, evaluation stops immediately with Deny.",
            duration: 6.5
          },
          {
            label: "3. Guardrails (SCP & Boundaries)",
            caption: "Organizations SCPs and Permission Boundaries act as ceilings that must also permit the action.",
            duration: 6.5
          },
          {
            label: "4. Final Allow Decision",
            caption: "Only when guardrails pass and an identity or resource policy grants Allow is the request permitted.",
            duration: 6.5
          }
        ]
      }
    },

    "multi-region-active-active": {
      scene: "multi-region-active-active",
      accent: "#38bdf8",
      ja: {
        title: "マルチリージョン アクティブ・アクティブ構成と自動フェイルオーバー",
        steps: [
          {
            label: "1. 各地のユーザーを最寄りリージョンへ",
            caption: "グローバルDNSやAnycastが、日本ユーザーは東京リージョン、米国ユーザーはバージニアへ低遅延に振り分ける。",
            duration: 6.5
          },
          {
            label: "2. リージョン間の双方向DB複製",
            caption: "両リージョンが同時に本番トラフィックを処理し、グローバルDBが非同期・双方向でデータを同期し続ける。",
            duration: 6.5
          },
          {
            label: "3. 片系リージョン障害を即座に検知",
            caption: "東京リージョンで大規模障害が発生すると、ヘルスチェックが異常を検知しグローバルルーティングから切り離す。",
            duration: 6.5
          },
          {
            label: "4. 無停止で残存リージョンへ集約",
            caption: "全トラフィックが稼働中のバージニアへ自動迂回し、RTOほぼゼロでサービス提供を継続できる。",
            duration: 6.0
          }
        ]
      },
      en: {
        title: "Multi-Region Active-Active & Zero-Downtime Failover",
        steps: [
          {
            label: "1. Latency-Based Global Routing",
            caption: "Global DNS or Anycast routes users to the nearest active region (e.g., Tokyo or Virginia) for low latency.",
            duration: 6.5
          },
          {
            label: "2. Bi-Directional DB Replication",
            caption: "Both regions serve live read/write traffic simultaneously while global databases replicate data across regions.",
            duration: 6.5
          },
          {
            label: "3. Instant Health-Check Detection",
            caption: "If one region suffers an outage, automated health checks swiftly pull it out of global routing.",
            duration: 6.5
          },
          {
            label: "4. Seamless Traffic Failover",
            caption: "All user traffic shifts to the healthy region automatically, achieving near-zero downtime (RTO).",
            duration: 6.0
          }
        ]
      }
    },

    // === 9. devops (2) ===
    "k8s-controller-loop": {
      scene: "k8s-controller-loop",
      accent: "#60a5fa",
      ja: {
        title: "Kubernetesコントローラループ（自己修復の仕組み）",
        steps: [
          {
            label: "1. 宣言した「あるべき状態（Spec）」",
            caption: "利用者が replicas: 3 と宣言すると、kube-apiserver経由で etcd にあるべき状態が保存される。",
            duration: 6.0
          },
          {
            label: "2. Observe：実状態との差分を検知",
            caption: "コントローラが現在のPod数（2台）を監視し、Spec（3台）との差分「1台不足」を検出する。",
            duration: 6.0
          },
          {
            label: "3. Act：差分を埋める操作を実行",
            caption: "不足分のPod #3を自動作成・スケジューリングし、現在の状態を宣言通りの3台へ収束させる。",
            duration: 6.0
          },
          {
            label: "4. 障害時も継続ループで自己修復",
            caption: "稼働中にPodが1台クラッシュしても、同じ監視→比較→修復ループが即座に動き自動で新Podを立ち上げる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Kubernetes Reconciliation Loop & Self-Healing",
        steps: [
          {
            label: "1. Desired State (Spec)",
            caption: "You declare replicas: 3 in YAML; kube-apiserver stores that desired state in etcd.",
            duration: 6.0
          },
          {
            label: "2. Observe & Diff Current State",
            caption: "The controller watches live pods (2 running) and detects a drift of 1 missing pod from Spec.",
            duration: 6.0
          },
          {
            label: "3. Act to Reconcile",
            caption: "It schedules Pod #3 automatically, driving the cluster's actual Status to match Spec.",
            duration: 6.0
          },
          {
            label: "4. Continuous Self-Healing",
            caption: "If any pod crashes later, the endless Observe-Diff-Act loop immediately replaces it.",
            duration: 6.5
          }
        ]
      }
    },

    "service-mesh-mtls": {
      scene: "service-mesh-mtls",
      accent: "#38bdf8",
      ja: {
        title: "サービスメッシュ内mTLS：サイドカーによる自動暗号化",
        steps: [
          {
            label: "1. アプリは無改変でサイドカー経由",
            caption: "サービスAとBの隣にEnvoyサイドカープロキシを配置。アプリは通常の通信を送るだけでメッシュが横取り処理する。",
            duration: 6.5
          },
          {
            label: "2. Control Planeが短命証明書を自動配布",
            caption: "メッシュのCAがSPIFFE ID付きの短命X.509証明書を両サイドカーへ自動発行・定期ローテーションする。",
            duration: 6.5
          },
          {
            label: "3. 双方向（mTLS）で互いを検証",
            caption: "クライアント側だけでなくサーバ側も互いの証明書を検証し、認可ポリシーに沿ったサービス同士だけ接続を許す。",
            duration: 6.5
          },
          {
            label: "4. 透過的な暗号トンネルで通信",
            caption: "サービス間の全トラフィックが自動暗号化され、ゼロトラストなクラスタ内通信と可観測性を両立できる。",
            duration: 6.0
          }
        ]
      },
      en: {
        title: "Automatic mTLS Inside a Service Mesh",
        steps: [
          {
            label: "1. Sidecar Proxy Interception",
            caption: "Envoy sidecars sit beside Services A and B, transparently handling networking with zero app code changes.",
            duration: 6.5
          },
          {
            label: "2. Short-Lived SPIFFE Certificates",
            caption: "The mesh Control Plane CA issues and rotates short-lived X.509 identity certificates to every sidecar.",
            duration: 6.5
          },
          {
            label: "3. Mutual Authentication (mTLS)",
            caption: "Both sidecars verify each other's identity certificates and enforce service-to-service authorization rules.",
            duration: 6.5
          },
          {
            label: "4. Encrypted Zero-Trust Traffic",
            caption: "All east-west traffic flows over encrypted tunnels automatically, delivering zero-trust security and telemetry.",
            duration: 6.0
          }
        ]
      }
    },

    // === 10. architecture (2) ===
    "cqrs": {
      scene: "cqrs",
      accent: "#a78bfa",
      ja: {
        title: "CQRS（コマンドクエリ責務分離）の読み書き分離構造",
        steps: [
          {
            label: "1. 更新系と参照系を明確に分離",
            caption: "データ変更を行う「Command（書込）」と、画面表示用の「Query（読込）」を別モデル・別経路に分ける。",
            duration: 6.0
          },
          {
            label: "2. Write Modelで厳格な整合性検証",
            caption: "Commandは正規化されたWrite DBへ業務ルールを検証して書き込み、ドメインイベントを発行する。",
            duration: 6.5
          },
          {
            label: "3. 非同期プロジェクションで同期",
            caption: "発行されたイベントを購読し、検索や集計に最適化した非正規化のRead DB（ビュー）へ非同期に投影する。",
            duration: 6.5
          },
          {
            label: "4. 独立スケールと結果整合性",
            caption: "大量の参照アクセスをRead側だけで高速処理できる。反映までのわずかな遅延（結果整合性）を設計に織り込む。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Separating Reads and Writes with CQRS",
        steps: [
          {
            label: "1. Split Commands from Queries",
            caption: "CQRS divides state-changing Commands and data-fetching Queries into distinct models and paths.",
            duration: 6.0
          },
          {
            label: "2. Write Model Enforces Rules",
            caption: "Commands validate business invariants against a normalized Write DB and emit domain events.",
            duration: 6.5
          },
          {
            label: "3. Async Read Projection",
            caption: "Projectors consume events and populate denormalized Read Models tailored for fast UI queries.",
            duration: 6.5
          },
          {
            label: "4. Independent Scaling & Trade-Off",
            caption: "Read replicas scale independently for high query volume while designs handle brief eventual consistency.",
            duration: 6.5
          }
        ]
      }
    },

    "saga-pattern": {
      scene: "saga-pattern",
      accent: "#c084fc",
      ja: {
        title: "サーガパターン：分散処理と補償トランザクション",
        steps: [
          {
            label: "1. ローカル処理の連鎖で前進",
            caption: "分散ロック（2PC）を避け、注文作成→決済→在庫引当と各サービスのローカルトランザクションを順に実行する。",
            duration: 6.5
          },
          {
            label: "2. 途中のサービスで障害発生",
            caption: "注文と決済は完了したものの、次の在庫サービスで在庫不足エラーが発生し処理を続行できなくなる。",
            duration: 6.0
          },
          {
            label: "3. 補償トランザクションで逆順取消",
            caption: "DBロールバックの代わりに、決済の「返金処理」と注文の「キャンセル処理」という補償操作を逆順に実行する。",
            duration: 6.5
          },
          {
            label: "4. 結果的にシステム全体の整合を回復",
            caption: "長時間ロックを持たずにマイクロサービス間の整合性を保てる。各ステップは再実行に耐える冪等設計が要となる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Distributed Transactions & Compensations (Saga Pattern)",
        steps: [
          {
            label: "1. Chain of Local Transactions",
            caption: "Instead of distributed locks, each microservice runs its own local transaction: Order → Payment → Inventory.",
            duration: 6.5
          },
          {
            label: "2. Downstream Step Fails",
            caption: "Order and Payment succeeded, but Inventory fails due to out-of-stock, halting the workflow.",
            duration: 6.0
          },
          {
            label: "3. Reverse Compensating Actions",
            caption: "The Saga triggers compensating transactions in reverse: Refund Payment, then Cancel Order.",
            duration: 6.5
          },
          {
            label: "4. Eventual Consistency Restored",
            caption: "Services stay loosely coupled and consistent without 2PC locks, provided each action is idempotent.",
            duration: 6.5
          }
        ]
      }
    },

    // === 11. ai (3) ===
    "self-attention": {
      scene: "self-attention",
      accent: "#e879f9",
      ja: {
        title: "セルフアテンション（Q・K・V）の文脈理解メカニズム",
        steps: [
          {
            label: "1. 各トークンからQ・K・Vを生成",
            caption: "入力文の各単語ベクトルに重み行列を掛け、検索語のQuery（Q）・見出しのKey（K）・中身のValue（V）を作る。",
            duration: 6.5
          },
          {
            label: "2. QとKの内積で関連スコア計算",
            caption: "各単語のQと全単語のKの内積を取り、次元数の平方根で割って「どの単語同士が強く関係するか」を算出する。",
            duration: 6.5
          },
          {
            label: "3. Softmaxで注意重み（確率）へ変換",
            caption: "スコアをSoftmax関数で合計1の重みに正規化。たとえば代名詞「それ」が遠くの主語へ強く注目する。",
            duration: 6.5
          },
          {
            label: "4. 重み付き和で文脈ベクトルを出力",
            caption: "注意重みを各単語のVに掛けて足し合わせることで、距離の離れた単語情報まで織り込んだ文脈表現を並列計算できる。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "How Self-Attention (Q, K, V) Captures Context",
        steps: [
          {
            label: "1. Project Tokens into Q, K, V",
            caption: "Each token embedding is projected into Query (what it seeks), Key (what it offers), and Value (its content).",
            duration: 6.5
          },
          {
            label: "2. Scaled Dot-Product Scores",
            caption: "Compute dot products between Q and every K divided by √d to score pairwise relevance across the sequence.",
            duration: 6.5
          },
          {
            label: "3. Softmax Attention Weights",
            caption: "Softmax converts scores into probabilities summing to 1, letting pronouns attend strongly to distant nouns.",
            duration: 6.5
          },
          {
            label: "4. Weighted Sum of Values",
            caption: "Multiply attention weights by V vectors and sum them to produce context-aware representations in parallel.",
            duration: 7.0
          }
        ]
      }
    },

    "backpropagation": {
      scene: "backpropagation",
      accent: "#f472b6",
      ja: {
        title: "誤差逆伝播法（バックプロパゲーション）の学習サイクル",
        steps: [
          {
            label: "1. 順伝播（Forward Pass）で予測",
            caption: "入力データを各層の重みと活性化関数に通して前へ伝え、出力層で予測値 ŷ を算出する。",
            duration: 6.0
          },
          {
            label: "2. 正解との誤差（損失 Loss）を算出",
            caption: "予測値 ŷ と正解ラベル y のズレを損失関数 L で数値化する。この損失を最小にするのが学習の目標。",
            duration: 6.0
          },
          {
            label: "3. 連鎖律で勾配を後ろへ逆伝播",
            caption: "微分の連鎖律を使い、出力層から入力層へ遡りながら「各重みが誤差にどれだけ影響したか（勾配）」を効率計算する。",
            duration: 7.0
          },
          {
            label: "4. 勾配降下法で重みを更新",
            caption: "求めた勾配の逆方向へ学習率 η だけ重みを少し動かし、このサイクルを繰り返して予測精度を高めていく。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Training Neural Networks via Backpropagation",
        steps: [
          {
            label: "1. Forward Pass Prediction",
            caption: "Inputs flow forward through weighted layers and activations to produce a prediction ŷ.",
            duration: 6.0
          },
          {
            label: "2. Compute Loss against Target",
            caption: "A loss function L measures the error between prediction ŷ and the true target y.",
            duration: 6.0
          },
          {
            label: "3. Backward Gradients via Chain Rule",
            caption: "Gradients propagate backward from output to input via the chain rule, measuring each weight's blame.",
            duration: 7.0
          },
          {
            label: "4. Gradient Descent Weight Update",
            caption: "Each weight steps opposite its gradient scaled by learning rate η, steadily reducing loss over iterations.",
            duration: 6.5
          }
        ]
      }
    },

    "diffusion-model": {
      scene: "diffusion-model",
      accent: "#c084fc",
      ja: {
        title: "拡散モデル：ノイズ付加の逆操作で画像を生成",
        steps: [
          {
            label: "1. 順拡散：元画像へ段階的にノイズ付加",
            caption: "学習データとなる綺麗な画像に、t=1 から T まで少しずつガウスノイズを足していき完全な砂嵐へ変える。",
            duration: 6.5
          },
          {
            label: "2. ノイズ予測器（U-Net等）を学習",
            caption: "ノイズ混じりの画像と時刻 t（＋プロンプト条件）から「加えられたノイズ成分」を言い当てるようモデルを訓練する。",
            duration: 6.5
          },
          {
            label: "3. 逆拡散：純粋ノイズから段階除去",
            caption: "生成時はランダムなノイズから出発し、モデルが予測したノイズを少しずつ引き算して輪郭と構造を浮かび上がらせる。",
            duration: 7.0
          },
          {
            label: "4. 高精細な新画像を生成完了",
            caption: "数十ステップのデノイジングを経て、プロンプトに沿った鮮明で自然な画像が生成される。",
            duration: 6.0
          }
        ]
      },
      en: {
        title: "Diffusion Models: Generating Images by Denoising",
        steps: [
          {
            label: "1. Forward Process Adds Noise",
            caption: "During training, Gaussian noise is gradually added to clean images across steps until only static remains.",
            duration: 6.5
          },
          {
            label: "2. Training the Noise Predictor",
            caption: "A neural network (U-Net / DiT) learns to predict the added noise given the noisy image, step t, and prompt.",
            duration: 6.5
          },
          {
            label: "3. Reverse Denoising Generation",
            caption: "At inference, generation starts from pure random noise and iteratively subtracts predicted noise.",
            duration: 7.0
          },
          {
            label: "4. Crisp Generated Output",
            caption: "After repeated denoising steps, coherent details emerge matching the text conditioning.",
            duration: 6.0
          }
        ]
      }
    },

    // === 12. data (2) ===
    "bayes-theorem": {
      scene: "bayes-theorem",
      accent: "#2dd4bf",
      ja: {
        title: "ベイズの定理：証拠による確率のアップデート",
        steps: [
          {
            label: "1. 事前確率 P(H) を置く",
            caption: "観測前の段階での仮説の起こりやすさ（例：レアな故障の発生率 5%）を面積として用意する。",
            duration: 6.0
          },
          {
            label: "2. 新しい証拠（検査陽性）を観測",
            caption: "故障時に陽性となる尤度 P(E|H)=90% と、正常なのに誤検知する偽陽性 P(E|¬H)=10% を空間上に重ねる。",
            duration: 6.5
          },
          {
            label: "3. 証拠に合致した領域だけへ絞込",
            caption: "「陽性が出た」事実により、全空間から陽性領域 P(E) だけに世界を絞り込んで比較する。",
            duration: 6.5
          },
          {
            label: "4. 事後確率 P(H|E) が確定",
            caption: "陽性全体のうち真の故障が占める割合が事後確率。直感に反して約32%となり、追加観測でさらに精度を高められる。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Bayes' Theorem: Updating Beliefs with Evidence",
        steps: [
          {
            label: "1. Start with Prior P(H)",
            caption: "Begin with the base rate before new evidence — for example, a 5% rare fault prevalence.",
            duration: 6.0
          },
          {
            label: "2. Observe Evidence Likelihood",
            caption: "Overlay how often the alert fires on real faults (90% true positive) versus healthy cases (10% false positive).",
            duration: 6.5
          },
          {
            label: "3. Restrict to Observed Evidence",
            caption: "Because the alert fired, narrow the universe exclusively to the positive-evidence region P(E).",
            duration: 6.5
          },
          {
            label: "4. Compute Posterior P(H|E)",
            caption: "The true-positive share of all alerts gives the posterior (~32%), updating belief quantitatively.",
            duration: 7.0
          }
        ]
      }
    },

    "streaming-watermark-windowing": {
      scene: "streaming-watermark-windowing",
      accent: "#2dd4bf",
      ja: {
        title: "ストリーム処理のウォーターマークとウィンドウ確定",
        steps: [
          {
            label: "1. イベント時刻と処理時刻のズレ",
            caption: "モバイル回線などの遅延により、イベント発生時刻（Event Time）の順序とサーバ到着順はしばしば入れ替わる。",
            duration: 6.5
          },
          {
            label: "2. 時間ウィンドウへイベントを分類",
            caption: "到着したデータを発生時刻ごとの集計枠（例：10:00〜10:05 のウィンドウ）へ振り分けて蓄積する。",
            duration: 6.0
          },
          {
            label: "3. ウォーターマークが枠を確定",
            caption: "「この時刻より前のデータは概ね揃った」とみなす進行線（Watermark）が10:05を越えた時点でウィンドウ結果を発行する。",
            duration: 7.0
          },
          {
            label: "4. 極端な遅延データの扱い",
            caption: "確定後に届いた遅延イベントは、Allowed Latenessによる再集計かサイド出力（退避）で安全に処理する。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Watermarks & Windowing in Stream Processing",
        steps: [
          {
            label: "1. Out-of-Order Event Arrival",
            caption: "Network delays cause events to arrive out of order relative to their original Event Time.",
            duration: 6.5
          },
          {
            label: "2. Assigning Events to Windows",
            caption: "Incoming events are grouped into event-time buckets such as 10:00–10:05 regardless of arrival order.",
            duration: 6.0
          },
          {
            label: "3. Watermark Closes the Window",
            caption: "A advancing Watermark signals completeness; once it passes 10:05, the window emits its aggregate result.",
            duration: 7.0
          },
          {
            label: "4. Handling Late Data",
            caption: "Events arriving after the watermark are updated within allowed lateness or routed to a side output.",
            duration: 6.5
          }
        ]
      }
    },

    // === 13. mobile (1) ===
    "offline-first-architecture": {
      scene: "offline-first-architecture",
      accent: "#38bdf8",
      ja: {
        title: "オフラインファースト設計：即時反映と自動同期",
        steps: [
          {
            label: "1. まずローカルDBへ即座に保存",
            caption: "ユーザー操作は通信を待たず端末内のローカルDB（SQLite等）へ書き込み、UIを即座に更新（楽観的UI）する。",
            duration: 6.5
          },
          {
            label: "2. オフライン中は同期キューへ蓄積",
            caption: "地下鉄や機内など圏外の状態でもアプリは普通に動作し、未送信の変更差分がローカルの同期キューに溜まる。",
            duration: 6.5
          },
          {
            label: "3. オンライン復帰でバックグラウンド同期",
            caption: "通信復旧を検知すると同期エンジンが自動で起動し、蓄積した差分をクラウドAPIへ順番に送信する。",
            duration: 6.5
          },
          {
            label: "4. 競合解決して最新状態を反映",
            caption: "他端末の更新と衝突した場合はLWWやCRDT等のルールで自動統合し、ローカルDBと画面を最新に保つ。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Offline-First Architecture & Background Sync",
        steps: [
          {
            label: "1. Instant Local Write (Optimistic UI)",
            caption: "User edits write directly to local storage (e.g., SQLite), updating the UI with zero network wait.",
            duration: 6.5
          },
          {
            label: "2. Queue Mutations While Offline",
            caption: "Without connectivity, the app keeps working smoothly while pending deltas accumulate in a sync queue.",
            duration: 6.5
          },
          {
            label: "3. Background Sync on Reconnect",
            caption: "When the network returns, the sync engine drains queued operations to the cloud automatically.",
            duration: 6.5
          },
          {
            label: "4. Conflict Resolution",
            caption: "Concurrent edits are reconciled via timestamps, merge policies, or CRDTs, keeping all devices aligned.",
            duration: 6.5
          }
        ]
      }
    },

    // === 14. testing (1) ===
    "mutation-testing": {
      scene: "mutation-testing",
      accent: "#fbbf24",
      ja: {
        title: "ミューテーションテスト：テストの品質をテストする",
        steps: [
          {
            label: "1. 元コードに小さなバグを自動注入",
            caption: "正常なコード（例：age >= 20）に対し、演算子を書き換えた複数の変異版「ミュータント」を自動生成する。",
            duration: 6.5
          },
          {
            label: "2. 各ミュータントへ既存テストを実行",
            caption: "生成した各ミュータントに対してテストスイートを走らせ、テストが異常を検知して失敗するか検証する。",
            duration: 6.0
          },
          {
            label: "3. 撃破（Killed）と生存（Survived）",
            caption: "テストが落ちればバグ検知成功（Killed）。テストが通ってしまったら（Survived）、境界値テスト不足のサイン。",
            duration: 7.0
          },
          {
            label: "4. ミューテーションスコアで品質評価",
            caption: "撃破率（Killed ÷ 全ミュータント）を見ることで、行カバレッジ100%でも見逃す弱いアサーションを発見できる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Testing Your Tests with Mutation Testing",
        steps: [
          {
            label: "1. Inject Small Faults (Mutants)",
            caption: "The tool creates code variants (mutants) by tweaking operators such as changing >= to > or ==.",
            duration: 6.5
          },
          {
            label: "2. Run Test Suite on Each Mutant",
            caption: "Your existing unit tests run against every mutant to see whether the injected bug gets caught.",
            duration: 6.0
          },
          {
            label: "3. Killed vs. Survived Mutants",
            caption: "Failing tests 'kill' the mutant (good). A passing test lets it 'survive', exposing a missing assertion.",
            duration: 7.0
          },
          {
            label: "4. Mutation Score Quality Metric",
            caption: "The killed ratio reveals test strength far beyond line coverage, guiding targeted boundary tests.",
            duration: 6.5
          }
        ]
      }
    },

    // === 15. project (1) ===
    "earned-value-management": {
      scene: "earned-value-management",
      accent: "#60a5fa",
      ja: {
        title: "EVM（アーンドバリューマネジメント）の3曲線と指標",
        steps: [
          {
            label: "1. 基準となる計画価値（PV）",
            caption: "現時点までに完了しているはずの作業を予算換算したものが計画価値（PV）。プロジェクトの基準線になる。",
            duration: 6.0
          },
          {
            label: "2. 出来高（EV）と実コスト（AC）を計測",
            caption: "実際に完了した成果の予算価値（EV）と、これまでに費やした実費（AC）を同じ金額軸へプロットする。",
            duration: 6.5
          },
          {
            label: "3. SVとCVで遅延・超過を可視化",
            caption: "SV = EV − PV がマイナスならスケジュール遅延、CV = EV − AC がマイナスなら予算超過が一目で分かる。",
            duration: 6.5
          },
          {
            label: "4. SPI・CPIで完了時コストを予測",
            caption: "効率指数 SPI = EV/PV・CPI = EV/AC が1.0未満なら要注意。現在の効率から最終着地コスト（EAC）を早期予測できる。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Reading PV, EV, and AC in Earned Value Management (EVM)",
        steps: [
          {
            label: "1. Planned Value (PV) Baseline",
            caption: "Planned Value (PV) plots the budgeted value of work scheduled to be completed by today.",
            duration: 6.0
          },
          {
            label: "2. Earned Value (EV) & Actual Cost (AC)",
            caption: "Track the budgeted value of completed work (EV) alongside actual spend (AC) on the same cost axis.",
            duration: 6.5
          },
          {
            label: "3. Schedule & Cost Variances",
            caption: "Negative SV (EV − PV) signals schedule delay; negative CV (EV − AC) signals a budget overrun.",
            duration: 6.5
          },
          {
            label: "4. SPI, CPI & Forecast (EAC)",
            caption: "Indices SPI = EV/PV and CPI = EV/AC below 1.0 flag trouble early and forecast final Estimate at Completion.",
            duration: 7.0
          }
        ]
      }
    },

    // === 16. emerging (2) ===
    "zero-knowledge-proof": {
      scene: "zero-knowledge-proof",
      accent: "#c084fc",
      ja: {
        title: "ゼロ知識証明（ZKP）：秘密を明かさず知識を証明",
        steps: [
          {
            label: "1. 秘密の扉がある洞窟のたとえ",
            caption: "証明者（ペギー）は奥の魔法の扉を開ける合言葉を知っているが、検証者（ビクター）に合言葉自体は教えたくない。",
            duration: 6.5
          },
          {
            label: "2. 分かれ道の片方へ隠れて入る",
            caption: "検証者が外で待つ間に、証明者はAまたはBの通路へランダムに入り、奥の扉の前で待機する。",
            duration: 6.0
          },
          {
            label: "3. 検証者がランダムに出口を指定",
            caption: "検証者が入口から「Aから出てきて！」とランダムに指示。合言葉を知っていれば扉を通って確実に指定側から出られる。",
            duration: 7.0
          },
          {
            label: "4. 反復検証で不正確率をゼロへ近づける",
            caption: "1回なら運で50%当たるが、20回連続成功すれば偶然の確率は100万分の1未満。秘密を漏らさず証明が完了する。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Zero-Knowledge Proof (ZKP): Proving Without Revealing",
        steps: [
          {
            label: "1. The Secret Door Cave Analogy",
            caption: "Peggy knows the secret code to a locked door inside a loop cave, but refuses to share the code with Victor.",
            duration: 6.5
          },
          {
            label: "2. Hidden Random Path Choice",
            caption: "While Victor waits outside, Peggy enters either Path A or Path B at random up to the locked door.",
            duration: 6.0
          },
          {
            label: "3. Random Exit Challenge",
            caption: "Victor shouts a random side ('Exit from A!'). Knowing the code lets Peggy unlock the door and always succeed.",
            duration: 7.0
          },
          {
            label: "4. Repeated Rounds Defeat Cheating",
            caption: "Lucky guessing drops to (1/2)^n — under one in a million after 20 rounds — while revealing zero secret data.",
            duration: 7.0
          }
        ]
      }
    },

    "quantum-superposition": {
      scene: "quantum-superposition",
      accent: "#38bdf8",
      ja: {
        title: "量子重ね合わせと観測による状態収縮",
        steps: [
          {
            label: "1. 古典ビットは0か1の二者択一",
            caption: "従来の古典ビットは常に「0」または「1」のどちらか一方の確定した状態しか取れない。",
            duration: 5.5
          },
          {
            label: "2. 量子ビットは0と1の重ね合わせ",
            caption: "量子ビット（Qubit）はブロッホ球面上の状態 α|0⟩ + β|1⟩ を取り、0と1の複素確率振幅を同時に保持する。",
            duration: 6.5
          },
          {
            label: "3. 量子ゲートで干渉・並列操作",
            caption: "アダマールゲート等の量子操作により確率振幅を干渉させ、正解の振幅を強め不正解を打ち消す計算ができる。",
            duration: 6.5
          },
          {
            label: "4. 観測した瞬間に0か1へ収縮",
            caption: "状態を測定（観測）した瞬間、重ね合わせは崩れて |α|² の確率で0、|β|² の確率で1の確定値が得られる。",
            duration: 6.5
          }
        ]
      },
      en: {
        title: "Quantum Superposition & Measurement Collapse",
        steps: [
          {
            label: "1. Classical Bit: Either 0 or 1",
            caption: "A classical bit must strictly be in one definite state at a time: either 0 or 1.",
            duration: 5.5
          },
          {
            label: "2. Qubit Superposition State",
            caption: "A qubit sits on the Bloch sphere as α|0⟩ + β|1⟩, holding complex amplitudes for 0 and 1 simultaneously.",
            duration: 6.5
          },
          {
            label: "3. Quantum Gates & Interference",
            caption: "Quantum gates rotate amplitudes so constructive interference amplifies right answers and cancels wrong ones.",
            duration: 6.5
          },
          {
            label: "4. Collapse upon Measurement",
            caption: "Measuring collapses superposition into 0 with probability |α|² or 1 with probability |β|².",
            duration: 6.5
          }
        ]
      }
    },

    // === 17. strategy (1) ===
    "npv-irr": {
      scene: "npv-irr",
      accent: "#fbbf24",
      ja: {
        title: "NPV（正味現在価値）とIRR（内部収益率）の投資判断",
        steps: [
          {
            label: "1. 初期投資と将来のキャッシュフロー",
            caption: "0年目に −100 の初期投資を行い、1〜3年目に +40・+45・+50 のキャッシュ収入を見込む投資案を考える。",
            duration: 6.0
          },
          {
            label: "2. 割引率で現在価値へ換算",
            caption: "将来のお金は今の価値より小さいため、資本コスト r（例10%）を使い各年の収入を (1+r)^t で割り引く。",
            duration: 6.5
          },
          {
            label: "3. 合計から初期投資を引いたのがNPV",
            caption: "現在価値の合計（約111.1）から初期投資100を差し引いた +11.1 がNPV。NPV > 0 なら価値を生む投資と判断できる。",
            duration: 7.0
          },
          {
            label: "4. NPV=0となる割引率がIRR",
            caption: "割引率を上げていき NPV がちょうど0になる点（約16.1%）がIRR。資本コストを上回るIRRなら採用基準を満たす。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "Evaluating Investments with NPV and IRR",
        steps: [
          {
            label: "1. Initial Outlay & Future Cash Flows",
            caption: "Consider investing −100 at Year 0 expecting +40, +45, and +50 across Years 1 to 3.",
            duration: 6.0
          },
          {
            label: "2. Discounting to Present Value",
            caption: "Future cash is worth less today, so each inflow is discounted by (1 + r)^t using cost of capital r (10%).",
            duration: 6.5
          },
          {
            label: "3. Net Present Value (NPV > 0)",
            caption: "Subtracting initial cost (100) from total present value (111.1) yields NPV = +11.1 — positive value creation.",
            duration: 7.0
          },
          {
            label: "4. Internal Rate of Return (IRR)",
            caption: "IRR (~16.1%) is the discount rate where NPV hits zero; projects beat the hurdle when IRR exceeds cost of capital.",
            duration: 7.0
          }
        ]
      }
    },

    // === 18. software (1) ===
    "sw-argo-cd": {
      scene: "sw-argo-cd",
      accent: "#fb923c",
      ja: {
        title: "Argo CDによるGitOps自動同期とドリフト修復",
        steps: [
          {
            label: "1. Gitを唯一の真実（SSOT）にする",
            caption: "Kubernetesのマニフェスト（DeploymentやService）をGitリポジトリで管理し、変更はPull Requestでレビューする。",
            duration: 6.0
          },
          {
            label: "2. 差分（OutOfSync）を継続監視",
            caption: "クラスタ内のArgo CDコントローラがGit上の定義と本番クラスタの実状態を常時比較し、差異をOutOfSyncとして検知する。",
            duration: 6.5
          },
          {
            label: "3. Pull型でクラスタへ自動適用",
            caption: "CIから直接kubectlを叩く代わりに、Argo CDがGitからマニフェストを取得して安全にクラスタへ同期（Sync）する。",
            duration: 6.5
          },
          {
            label: "4. 手動改変もSelf-Healで元の定義へ",
            caption: "誰かが手動で設定を変更（ドリフト）しても、Self-Heal機能がGit定義へ自動復帰させ、構成の一貫性と監査性を保つ。",
            duration: 7.0
          }
        ]
      },
      en: {
        title: "GitOps Continuous Delivery & Drift Healing with Argo CD",
        steps: [
          {
            label: "1. Git as Single Source of Truth",
            caption: "Declarative Kubernetes manifests live in Git, with every production change audited via Pull Requests.",
            duration: 6.0
          },
          {
            label: "2. Detecting OutOfSync Drift",
            caption: "Argo CD continuously compares Git definitions against live cluster state and flags any diff as OutOfSync.",
            duration: 6.5
          },
          {
            label: "3. Pull-Based Automated Sync",
            caption: "Instead of pushing credentials from CI, Argo CD pulls manifests from Git and reconciles the cluster securely.",
            duration: 6.5
          },
          {
            label: "4. Self-Healing Manual Drift",
            caption: "If someone edits a resource manually, Self-Heal reverts it to match Git, preserving consistency and auditability.",
            duration: 7.0
          }
        ]
      }
    }
  };
})();
