(function () {
  window.IT_CODE_EXAMPLES = window.IT_CODE_EXAMPLES || {};
  Object.assign(window.IT_CODE_EXAMPLES, {
    "cpu-cache": [
      "python",
      "import time\n\n# 2048x2048 の行列走査で行優先(空間局所性あり)と列優先(キャッシュミス多発)を比較\nN = 2048\nmatrix = [bytearray(N) for _ in range(N)]\n\nt0 = time.perf_counter()\nrow_sum = sum(sum(row) for row in matrix)\nt1 = time.perf_counter()\ncol_sum = sum(matrix[r][c] for c in range(N) for r in range(N))\nt2 = time.perf_counter()\n\nprint(f\"row-major: {(t1 - t0)*1000:.1f} ms | col-major: {(t2 - t1)*1000:.1f} ms (same={row_sum == col_sum})\")",
      "連続メモリを順に読む行優先アクセスと、ストライドが大きくL1/L2キャッシュミスを誘発する列優先アクセスの速度差を再現できます。",
      "Demonstrates spatial locality by comparing cache-friendly row-major traversal against cache-missing column-major traversal."
    ],
    "virtual-memory": [
      "bash",
      "# 自プロセスの仮想アドレス空間 (VSZ) と実物理メモリ (RSS) の内訳を確認\npmap -x $$ | tail -n 10\n\n# ヒープ・共有ライブラリ・スタックの仮想メモリマッピングを表示\nhead -n 20 /proc/$$/maps\n\n# システム全体の仮想メモリ統計 (ページイン/ページアウト/スワップ)\nvmstat -s | grep -E \"total memory|used memory|pages paged|swap\"",
      "プロセスに割り当てられた仮想アドレス空間と実際に物理RAMへマップされたRSSの違い、およびページング統計を確認できます。",
      "Inspects a process's virtual address mappings (VSZ vs physical RSS) and system-wide paging statistics via pmap, /proc, and vmstat."
    ],
    "process": [
      "bash",
      "# メモリ消費(RSS)上位プロセスと親子関係・状態(S/R/Z)・Nice値を一覧表示\nps -eo pid,ppid,user,stat,ni,pcpu,rss,comm --sort=-rss | head -n 15\n\n# プロセスツリーで親プロセス(PPID)と子プロセスの階層を可視化\npstree -p -a $$ | head -n 20\n\n# 特定PIDのメモリ・FD上限・スレッド数をprocfsから直接確認\ngrep -E '^(Name|Pid|PPid|State|Threads|VmRSS):' /proc/$$/status",
      "プロセスの親子階層、実行状態、RSSメモリ使用量、スレッド数をps・pstree・/proc/<pid>/statusで正確に確認するコマンド群です。",
      "Inspects process hierarchy, execution state, RSS usage, and thread counts using ps, pstree, and /proc/<pid>/status."
    ],
    "thread": [
      "python",
      "import os, threading\n\ndef worker(name: str) -> None:\n    print(f\"{name}: PID={os.getpid()} TID={threading.get_native_id()}\")\n\nthreads = [threading.Thread(target=worker, args=(f\"worker-{i}\",)) for i in range(3)]\nfor t in threads:\n    t.start()\nfor t in threads:\n    t.join()",
      "同一プロセス(同じPID)内で複数スレッドがそれぞれ固有のOSスレッドID(TID)を持ち、アドレス空間を共有して並列動作することを確認できます。",
      "Verifies that multiple threads share the same OS process ID (PID) while receiving distinct native thread IDs (TID)."
    ],
    "context-switch": [
      "bash",
      "# 1秒間隔で5回、システム全体のコンテキストスイッチ数(cs)と割り込み数(in)を観測\nvmstat 1 5\n\n# プロセス単位で自発的(cswch/s: I/O待ち)と非自発的(nvcswch/s: CPU奪取)を切り分け\n# (sysstatパッケージ導入環境で実行)\npidstat -w 1 3",
      "vmstatのcs列とpidstat -wにより、I/O待ちによる自発的スイッチとCPU競合による非自発的プリエンプションを区別して診断できます。",
      "Measures system-wide context switches with vmstat and separates voluntary (I/O) vs involuntary (CPU contention) switches with pidstat."
    ],
    "deadlock": [
      "python",
      "import threading, time\n\nlock_a, lock_b = threading.Lock(), threading.Lock()\n\ndef transfer_safe(first: threading.Lock, second: threading.Lock, name: str) -> None:\n    # ロック取得順序をメモリアドレス(id)昇順に統一して循環待機を防止\n    ordered = sorted([first, second], key=id)\n    with ordered[0]:\n        time.sleep(0.05)\n        with ordered[1]:\n            print(f\"{name}: acquired both locks safely without deadlock\")\n\nt1 = threading.Thread(target=transfer_safe, args=(lock_a, lock_b, \"T1\"))\nt2 = threading.Thread(target=transfer_safe, args=(lock_b, lock_a, \"T2\"))\nt1.start(); t2.start()\nt1.join(); t2.join()",
      "複数ロックの取得順序を全スレッドで一定(id昇順)に揃えることで、循環待機条件を崩してデッドロックを確実に防ぐ実装例です。",
      "Prevents deadlock by enforcing a global lock acquisition order (sorted by object id), breaking the circular-wait condition."
    ],
    "semaphore": [
      "python",
      "import threading, time\n\n# 同時実行数を最大2スレッドに制限するカウンティングセマフォ\ndb_pool_sem = threading.Semaphore(2)\n\ndef run_query(job_id: int) -> None:\n    with db_pool_sem:\n        print(f\"start job-{job_id} at {time.strftime('%H:%M:%S')}\")\n        time.sleep(0.3)\n        print(f\"end   job-{job_id} at {time.strftime('%H:%M:%S')}\")\n\nthreads = [threading.Thread(target=run_query, args=(i,)) for i in range(5)]\nfor t in threads: t.start()\nfor t in threads: t.join()",
      "カウンティングセマフォで同時アクセス可能なリソース枠(ここでは2)を制御し、過剰な同時実行による枯渇を防ぐ挙動を確認できます。",
      "Uses a counting Semaphore(2) to cap concurrent worker slots, modeling bounded access to shared resources like DB connections."
    ],
    "mutex": [
      "python",
      "import threading\n\nbalance = 0\nmutex = threading.Lock()\n\ndef deposit(times: int) -> None:\n    global balance\n    for _ in range(times):\n        with mutex:  # クリティカルセクションを排他保護\n            balance += 1\n\nthreads = [threading.Thread(target=deposit, args=(50_000,)) for _ in range(4)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(\"Expected=200000, Actual=\", balance)",
      "ミューテックス(threading.Lock)で共有変数の読み取り・加算・書き戻しを排他制御し、並列更新時のロストアップデートを防ぎます。",
      "Protects a shared counter's read-modify-write critical section with a mutex (threading.Lock) to eliminate lost updates."
    ],
    "system-call": [
      "bash",
      "# コマンド実行時に呼び出されたシステムコールの回数・実行時間サマリを集計\nstrace -c ls /tmp >/dev/null\n\n# ファイルオープンと読み書き関連のシステムコールだけを引数付きで追跡\nstrace -e trace=openat,read,write,close cat /etc/hostname >/dev/null",
      "ユーザー空間のコマンドがカーネルへ発行するopenat/read/writeなどのシステムコールと所要時間をstraceで可視化できます。",
      "Profiles syscall counts and execution times with strace -c, and traces specific file syscalls (openat, read, write) at runtime."
    ],
    "ext4": [
      "bash",
      "# ブロックサイズ・iノード総数・ジャーナル有無などext4のスーパーブロック情報を確認\nsudo dumpe2fs -h /dev/sda1 | grep -E \"Filesystem features|Block size|Inode count|Journal\"\n\n# マウント済みext4の予約ブロック割合(デフォルト5%)をデータ専用ボリューム向けに1%へ調整\nsudo tune2fs -m 1 /dev/sdb1\n\n# テスト用イメージファイルでext4を作成・検証\ntruncate -s 64M /tmp/test_ext4.img && mkfs.ext4 -L appdata /tmp/test_ext4.img",
      "ext4ファイルシステムのスーパーブロック情報・ジャーナル機能の確認と、mkfs.ext4/tune2fsによる作成・予約領域チューニング例です。",
      "Inspects ext4 superblock metadata and features via dumpe2fs, tunes reserved blocks with tune2fs, and creates a test ext4 image."
    ],
    "inode": [
      "bash",
      "# ファイルのiノード番号・リンク数・サイズ・3種のタイムスタンプを確認\nstat /etc/hosts\n\n# 各ファイルシステムのディスク容量(df -h)とiノード消費率(df -i)を比較\ndf -h / && df -i /\n\n# ディレクトリ内の全エントリのiノード番号を先頭に表示\nls -li /etc/hosts",
      "ディスク空き容量が十分でも大量の小ファイルでiノードが枯渇する現象をdf -iで点検し、statでiノードのメタデータを確認します。",
      "Checks inode metadata with stat and compares block usage (df -h) against inode exhaustion (df -i)."
    ],
    "raid": [
      "bash",
      "# 4台のブロックデバイスからRAID 10アレイを構築(ストライピング+ミラーリング)\nsudo mdadm --create /dev/md0 --level=10 --raid-devices=4 /dev/sdb /dev/sdc /dev/sdd /dev/sde\n\n# アレイの同期進捗・劣化状態(degraded)をカーネルから確認\ncat /proc/mdstat\nsudo mdadm --detail /dev/md0\n\n# 再起動後も自動構成されるよう設定ファイルへ永続化\nsudo mdadm --detail --scan | sudo tee -a /etc/mdadm/mdadm.conf",
      "LinuxソフトウェアRAID(mdadm)によるRAID 10アレイ作成、/proc/mdstatでのリビルド監視、構成永続化までの標準手順です。",
      "Creates a 4-disk Linux RAID 10 array with mdadm, monitors sync health via /proc/mdstat, and persists the array config."
    ],
    "binary-hex": [
      "python",
      "# パーミッションやステータスフラグのビットマスク操作 (2進数 / 16進数)\nREAD, WRITE, EXEC = 0b100, 0b010, 0b001\nperm = READ | WRITE  # 0b110 (6)\n\nprint(f\"perm = {perm:#05b} (dec={perm}, hex={perm:#x})\")\nprint(\"has WRITE:\", bool(perm & WRITE))\nprint(\"has EXEC :\", bool(perm & EXEC))\n\n# IPv4アドレスを32bit整数および16進数に変換\noctets = (192, 168, 1, 10)\nip_int = (octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]\nprint(f\"IPv4 hex = {ip_int:#010x}\")",
      "ビットフラグのOR/AND判定と、IPv4オクテットのビットシフトによる32ビット整数・16進数表現への変換を確認できます。",
      "Demonstrates bitwise flag masks in binary/hex and packs IPv4 octets into a 32-bit hexadecimal integer using bit shifts."
    ],
    "twos-complement": [
      "python",
      "def to_twos_complement_8bit(n: int) -> str:\n    if not -128 <= n <= 127:\n        raise ValueError(\"8-bit signed range is -128..127\")\n    return f\"{n & 0xFF:08b}\"\n\nfor val in (5, -5, 127, -128, -1):\n    bits = to_twos_complement_8bit(val)\n    print(f\"{val:>4} -> {bits} (unsigned={int(bits, 2)})\")\n\n# ビット反転 + 1 で符号反転できることを検証: -5 == (~5 + 1) & 0xFF\nassert ((~5 + 1) & 0xFF) == (-5 & 0xFF)",
      "8ビット符号付き整数が「ビット反転+1」の2の補数で表現され、加算回路のまま負数の計算ができる仕組みを検証します。",
      "Verifies 8-bit two's complement representation and proves that negation equals bitwise NOT plus one ((~x + 1) & 0xFF)."
    ],
    "ieee-754": [
      "python",
      "import struct\nfrom decimal import Decimal\n\n# IEEE 754倍精度(64bit)のビット列を符号(1)・指数(11)・仮数(52)へ分解\nbits = f\"{struct.unpack('!Q', struct.pack('!d', 0.1))[0]:064b}\"\nprint(f\"0.1 -> sign={bits[0]} exp={bits[1:12]} frac={bits[12:]}\")\n\n# 2進浮動小数点の丸め誤差と、金額計算向けDecimalの比較\nprint(\"float  : 0.1 + 0.2 =\", repr(0.1 + 0.2), \"equal 0.3?\", (0.1 + 0.2) == 0.3)\nprint(\"Decimal: 0.1 + 0.2 =\", Decimal(\"0.1\") + Decimal(\"0.2\"))",
      "0.1のIEEE 754倍精度ビット構成を可視化し、0.1+0.2が厳密に0.3にならない理由と金額計算でDecimalを使うべき根拠を示します。",
      "Unpacks IEEE 754 double-precision bits for 0.1, explaining why 0.1 + 0.2 != 0.3 in binary float and when to use Decimal."
    ],
    "utf-8": [
      "python",
      "samples = [\"A\", \"é\", \"あ\", \"🚀\"]\nfor ch in samples:\n    raw = ch.encode(\"utf-8\")\n    hex_bytes = \" \".join(f\"{b:02X}\" for b in raw)\n    print(f\"{ch} (U+{ord(ch):04X}) -> {len(raw)} byte(s): {hex_bytes}\")\n\n# ASCII互換性: ASCII文字はUTF-8でも完全同一の1バイト\nassert \"Hello\".encode(\"ascii\") == \"Hello\".encode(\"utf-8\")",
      "UTF-8がASCII(1バイト)から日本語(3バイト)・絵文字(4バイト)まで可変長バイト列で符号化され、ASCII上位互換であることを確認できます。",
      "Inspects UTF-8 variable-length byte encoding (1 to 4 bytes) across ASCII, Latin, Japanese, and emoji code points."
    ],
    "bash": [
      "bash",
      "#!/usr/bin/env bash\nset -euo pipefail\n\nTMP_DIR=\"$(mktemp -d)\"\ncleanup() { rm -rf \"$TMP_DIR\"; }\ntrap cleanup EXIT\n\n# 空白を含むファイル名も安全に扱う配列展開\nfiles=(\"report 2026.csv\" \"summary.json\")\nfor f in \"${files[@]}\"; do\n  touch \"$TMP_DIR/$f\"\ndone\nls -la \"$TMP_DIR\"",
      "set -euo pipefailでエラー・未定義変数・パイプ失敗を即検出し、trap EXITで一時ディレクトリを確実に後始末する本番向けBashテンプレートです。",
      "Production-safe Bash script pattern using set -euo pipefail, EXIT trap cleanup, and proper quoting for filenames with spaces."
    ],
    "unix-pipe": [
      "bash",
      "set -o pipefail\n# アクセスログからHTTP 5xxエラー上位5エンドポイントをストリーミング集計\nprintf \"200 /health\\n502 /api/pay\\n500 /api/pay\\n503 /api/search\\n500 /api/pay\\n\" \\\n  | awk '$1 >= 500 { print $2 }' \\\n  | sort \\\n  | uniq -c \\\n  | sort -nr \\\n  | head -n 5",
      "各コマンドが標準出力を次の標準入力へ逐次流すUNIXパイプラインと、途中失敗を見逃さないpipefailの活用例です。",
      "Chains small single-purpose CLI filters via UNIX pipes with pipefail to aggregate top HTTP 5xx endpoints in a single stream."
    ],
    "standard-streams": [
      "bash",
      "# 標準出力(FD 1)と標準エラー(FD 2)を別ファイルへ分離して記録\nls /etc/hostname /nonexistent_path 1>/tmp/out.log 2>/tmp/err.log\n\n# 両方をマージして画面表示とログ保存を同時に行う(順序: 先に2>&1してからpipe)\nls /etc/hostname /nonexistent_path 2>&1 | tee /tmp/combined.log\n\n# 確認後に後片付け\ncat /tmp/out.log /tmp/err.log && rm -f /tmp/out.log /tmp/err.log /tmp/combined.log",
      "標準出力(FD 1)と標準エラー(FD 2)の分離リダイレクト、2>&1による統合、teeによる画面出力とファイル保存の同時実行を確認できます。",
      "Demonstrates separating stdout (FD 1) and stderr (FD 2), merging them with 2>&1 before piping, and logging via tee."
    ],
    "chmod": [
      "bash",
      "# 新規作成ファイルの既定パーミッションを制限 (ファイル640, ディレクトリ750)\numask 0027\n\ntouch /tmp/secret.env /tmp/deploy.sh\n# 秘密情報ファイルは所有者のみ読み書き可 (600)\nchmod 0600 /tmp/secret.env\n# 実行スクリプトは所有者rwx・グループrx・その他なし (750)\nchmod u=rwx,g=rx,o= /tmp/deploy.sh\n\nstat -c \"%a %A %n\" /tmp/secret.env /tmp/deploy.sh\nrm -f /tmp/secret.env /tmp/deploy.sh",
      "8進数表記・記号表記のchmodとumaskを組み合わせ、秘密鍵やスクリプトに最小権限パーミッションを適用する手順です。",
      "Applies least-privilege permissions using octal and symbolic chmod modes alongside umask, then verifies with stat."
    ],
    "chown": [
      "bash",
      "# アプリ配置ディレクトリの所有者・グループを再帰的に変更\nsudo chown -R www-data:www-data /var/www/app\n\n# シンボリックリンク自体(リンク先ではなく)の所有者を変更する場合は -h を指定\nsudo chown -h www-data:www-data /var/www/current\n\n# 所有者・グループ・パーミッションをまとめて検証\nstat -c \"%U:%G %a %n\" /var/www/app /var/www/current",
      "ディレクトリ配下の所有者・グループ変更(-R)と、シンボリックリンク先を誤変更しないための-hオプションの使い分けを示します。",
      "Changes ownership recursively with chown -R and safely updates a symlink itself without following it via chown -h."
    ],
    "cron": [
      "conf",
      "# /etc/cron.d/db-backup\nSHELL=/bin/bash\nPATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin\nMAILTO=ops@example.com\n\n# 毎日03:15に実行。flock -nで前回ジョブが残っていれば多重起動を防止\n15 3 * * * postgres /usr/bin/flock -n /var/lock/pg_backup.lock /usr/local/bin/pg_backup.sh >> /var/log/pg_backup.log 2>&1",
      "cron実行時の最小PATH明示と、flock -nによる多重起動(オーバーラップ)防止・標準エラー含むログ収集を組み込んだ本番crontab定義です。",
      "Production crontab entry setting explicit PATH/SHELL, logging stdout+stderr, and using flock -n to prevent overlapping runs."
    ],
    "systemd": [
      "conf",
      "# /etc/systemd/system/orders-api.service\n[Unit]\nDescription=Orders HTTP API\nAfter=network-online.target\nWants=network-online.target\n\n[Service]\nType=simple\nUser=appuser\nGroup=appuser\nWorkingDirectory=/opt/orders-api\nEnvironmentFile=-/etc/orders-api/env\nExecStart=/usr/bin/node /opt/orders-api/dist/server.js\nRestart=on-failure\nRestartSec=3s\nNoNewPrivileges=true\nProtectSystem=strict\nReadWritePaths=/var/lib/orders-api\n\n[Install]\nWantedBy=multi-user.target",
      "異常終了時の自動再起動・非root実行・ProtectSystem=strictによるサンドボックス化を備えた本番systemdユニット定義です。",
      "Hardened systemd service unit featuring automatic restart on failure, dedicated non-root user, and ProtectSystem=strict sandboxing."
    ],
    "filesystem-mount": [
      "bash",
      "# 現在のマウント一覧とオプションをツリー表示で確認\nfindmnt -o TARGET,SOURCE,FSTYPE,OPTIONS\n\n# アップロード領域をセキュリティ強化オプション(実行禁止・SUID禁止・デバイス禁止)でマウント\nsudo mount -o noexec,nosuid,nodev /dev/sdb1 /srv/uploads\n\n# アンマウントできない原因プロセスを特定してから安全に解除\nsudo fuser -vm /srv/uploads\nsudo umount /srv/uploads",
      "findmntによるマウント状態の確認、noexec/nosuid/nodevの防御オプション付きマウント、使用中プロセス特定後のアンマウント手順です。",
      "Inspects mount hierarchy with findmnt, mounts with noexec/nosuid/nodev hardening flags, and checks busy handles via fuser before umount."
    ],
    "fstab": [
      "conf",
      "# /etc/fstab (デバイス名 /dev/sdX の変動を避けるため UUID を使用)\n# <file system>                           <mount point>  <type>  <options>                        <dump> <pass>\nUUID=8f9a1c2e-4b3d-4c1a-9f0e-123456789abc /              ext4    errors=remount-ro                0      1\nUUID=3c4d5e6f-7a8b-49c0-8d1e-abcdef012345 /var/lib/data  xfs     defaults,noatime,nofail          0      2\n\n# 編集後は再起動前に必ず構文・マウント検証を実行する:\n# sudo findmnt --verify --verbose && sudo mount -a",
      "起動順で変わり得る/dev/sdXではなくUUIDで指定し、外部ディスク不在時に起動不能を防ぐnofailとfindmnt --verifyによる事前検証を示します。",
      "UUID-based /etc/fstab entries using noatime and nofail to prevent boot hangs, paired with pre-reboot findmnt --verify validation."
    ],
    "swap-space": [
      "bash",
      "# 2GBのスワップファイルを作成し、所有者rootのみアクセス可能(600)に設定\nsudo fallocate -l 2G /swapfile\nsudo chmod 600 /swapfile\nsudo mkswap /swapfile\nsudo swapon /swapfile\n\n# スワップ稼働状況とスワップ傾向(vm.swappiness)を確認\nswapon --show && free -h\nsysctl vm.swappiness",
      "既存パーティションを変更せずスワップファイルを作成・有効化する手順と、chmod 600による保護およびswappiness確認コマンドです。",
      "Creates and enables a 2GB swap file with strict 600 permissions, then verifies active swap and vm.swappiness."
    ],
    "procfs": [
      "bash",
      "# CPU論理コア数・モデル名・メモリ空き/キャッシュ内訳をカーネルから直接読み取る\ngrep -m1 \"model name\" /proc/cpuinfo\ngrep -E \"^(MemTotal|MemAvailable|Cached|Buffers):\" /proc/meminfo\n\n# 自プロセスが開いているファイルディスクリプタ一覧\nls -l /proc/$$/fd\n\n# カーネルのIPv4転送設定を確認 (0=無効, 1=有効)\ncat /proc/sys/net/ipv4/ip_forward",
      "procfs(/proc)を通じてカーネルのハードウェア情報・メモリ統計・プロセスFD・ネットワーク設定をファイルとして参照する実例です。",
      "Reads live kernel metrics, process file descriptors, and sysctl parameters directly from the /proc virtual filesystem."
    ],
    "symbolic-link": [
      "bash",
      "mkdir -p /tmp/releases/v1 /tmp/releases/v2\nln -s /tmp/releases/v1 /tmp/current\nreadlink -f /tmp/current  # -> /tmp/releases/v1\n\n# 無停止デプロイ向けのアトミックなシンボリックリンク切り替え\nln -s /tmp/releases/v2 /tmp/current.next\nmv -Tf /tmp/current.next /tmp/current\nreadlink -f /tmp/current  # -> /tmp/releases/v2\n\nrm -rf /tmp/releases /tmp/current",
      "一時リンクを作成してmv -Tfでrename(2)置換することで、リンク不在の一瞬を作らずにリリースバージョンをアトミック切替できます。",
      "Performs an atomic symlink swap using a temporary symlink plus mv -Tf, avoiding race windows during zero-downtime releases."
    ],
    "hard-link": [
      "bash",
      "echo \"important data\" > /tmp/orig.txt\nln /tmp/orig.txt /tmp/link.txt\n\n# 同一iノード番号かつリンク数(Links)が2になっていることを確認\nstat -c \"inode=%i links=%h name=%n\" /tmp/orig.txt /tmp/link.txt\n\n# 元の名前を削除してもリンク数が1になるだけでデータ本体は残る\nrm /tmp/orig.txt\ncat /tmp/link.txt && rm /tmp/link.txt",
      "ハードリンクが同一iノードを指す別名であり、元ファイルを削除してもリンク数が0になるまでデータ実体が保持されることを実証します。",
      "Proves hard links share the exact same inode and that file data persists after unlinking the original path until link count hits zero."
    ],
    "grep": [
      "bash",
      "# 拡張正規表現(-E)でエラー行の前後2行(-C 2)をファイル名・行番号付きで再帰検索\ngrep -rnE -C 2 \"(ERROR|FATAL|timeout)\" /var/log/app/ --include=\"*.log\"\n\n# ヘルスチェック行を除外(-v)しつつ、IPv4アドレス部分のみ抽出(-o)\nprintf \"10.0.0.5 GET /health 200\\n192.168.1.42 POST /login 401\\n\" \\\n  | grep -v \"/health\" \\\n  | grep -oE '([0-9]{1,3}\\.){3}[0-9]{1,3}'",
      "再帰・拡張正規表現・前後文脈表示(-C)・除外(-v)・一致箇所のみ抽出(-o)を組み合わせたログ調査の実践grepパターンです。",
      "Practical log-triaging grep flags combining recursive search, extended regex, surrounding context (-C), exclusion (-v), and match-only extraction (-o)."
    ],
    "awk": [
      "bash",
      "# アクセスログ (status latency_ms path) からステータス別件数と平均レイテンシを算出\nprintf \"200 18 /items\\n200 24 /items\\n500 410 /pay\\n200 15 /search\\n500 590 /pay\\n\" \\\n  | awk '\n    { count[$1]++; sum[$1] += $2 }\n    END {\n      for (code in count) {\n        printf \"HTTP %s: count=%d avg=%.1fms\\n\", code, count[code], sum[code] / count[code]\n      }\n    }' | sort",
      "AWKの連想配列とENDブロックだけで外部ツールを使わずにHTTPステータス別の件数と平均応答時間を即時集計できます。",
      "Uses AWK associative arrays and an END block to compute per-status request counts and average latency directly from log streams."
    ],
    "sed": [
      "bash",
      "# スラッシュを含むURL置換では区切り文字を | に変えてエスケープ地獄を回避\necho \"endpoint=http://old.example.com/v1\" \\\n  | sed -E 's|http://old\\.example\\.com/v1|https://api.example.com/v2|g'\n\n# 特定の開始〜終了マーカー間の設定ブロックだけを抽出 (-n + /start/,/end/p)\nprintf \"a=1\\n# BEGIN\\nport=8080\\nhost=0.0.0.0\\n# END\\nb=2\\n\" \\\n  | sed -n '/^# BEGIN$/,/^# END$/p'",
      "代替区切り文字(|)によるURL置換と、範囲指定(/BEGIN/,/END/p)による設定ファイル一部抽出のsed実践例です。",
      "Uses alternate delimiters in sed for clean URL substitution and address ranges to extract delimited config blocks."
    ],
    "ssh": [
      "conf",
      "# ~/.ssh/config (chmod 600 ~/.ssh/config 必須)\nHost bastion\n  HostName 203.0.113.10\n  User ops\n  IdentityFile ~/.ssh/id_ed25519_prod\n  IdentitiesOnly yes\n\nHost app-prod-*\n  User deploy\n  ProxyJump bastion\n  IdentityFile ~/.ssh/id_ed25519_prod\n  IdentitiesOnly yes\n  ServerAliveInterval 30\n  ControlMaster auto\n  ControlPath ~/.ssh/cm-%r@%h:%p\n  ControlPersist 5m",
      "踏み台経由(ProxyJump)・鍵限定(IdentitiesOnly)・TCP接続再利用(ControlMaster)を備えた安全なSSHクライアント設定例です。",
      "Secure ~/.ssh/config using ProxyJump for bastion access, IdentitiesOnly to prevent key-spray auth failures, and ControlMaster multiplexing."
    ],
    "environment-variable": [
      "bash",
      "# シェル変数(子プロセスに引き継がれない) vs export環境変数(引き継がれる)\nLOCAL_ONLY=\"hidden\"\nexport APP_ENV=\"staging\"\npython3 -c 'import os; print(\"LOCAL:\", os.getenv(\"LOCAL_ONLY\"), \"EXPORT:\", os.getenv(\"APP_ENV\"))'\n\n# 1コマンド限りで環境変数を上書き(現在のシェルを汚さない)\nAPP_ENV=\"production\" LOG_LEVEL=\"warn\" python3 -c 'import os; print(os.getenv(\"APP_ENV\"), os.getenv(\"LOG_LEVEL\"))'\n\n# クリーンな環境で再現テストする env -i\nenv -i PATH=/usr/bin:/bin LANG=C.UTF-8 printenv",
      "シェルローカル変数とexport変数の継承差、1コマンド限定スコープ、env -iによるクリーン環境検証の違いを実演します。",
      "Contrasts shell-local vs exported variables, single-command scoped env overrides, and clean-environment execution via env -i."
    ],
    "shell-redirection": [
      "bash",
      "# プロセス置換で一時ファイルを作らずに2つのコマンド出力を直接diff比較\ndiff -u <(printf \"b\\na\\nc\\n\" | sort) <(printf \"a\\nc\\nd\\n\" | sort) || true\n\n# シングルクォート付きヒアドキュメントで変数展開を抑止して設定を生成\ncat <<'EOF'\nexport API_URL=\"https://api.example.com\"\necho \"Literal $HOME is not expanded\"\nEOF",
      "一時ファイル不要のプロセス置換(<(...))によるdiff比較と、変数展開を防ぐクォート付きヒアドキュメント(<<'EOF')の活用例です。",
      "Uses process substitution (<(...)) to diff two command streams without temp files and a quoted heredoc to preserve literal variables."
    ],
    "mmap": [
      "python",
      "import mmap, tempfile\n\nwith tempfile.NamedTemporaryFile() as f:\n    f.write(b\"header:ok\\n\" + b\".\" * 100_000 + b\"TARGET=42\\n\")\n    f.flush()\n    # ファイル全体をRAMへread()せず仮想アドレスへマップして直接検索\n    with mmap.mmap(f.fileno(), 0, access=mmap.ACCESS_READ) as mm:\n        pos = mm.find(b\"TARGET=\")\n        print(f\"Found at offset {pos}: {mm[pos:pos+9].decode()}\")",
      "mmapでファイルを仮想メモリ空間にマッピングし、巨大ファイル全体をヒープへコピーせずに高速なオフセット検索を行います。",
      "Maps a file into virtual memory with mmap to search for a byte pattern directly without loading the entire file into heap memory."
    ],
    "oom-killer": [
      "bash",
      "# 自プロセスのOOMスコア(高いほどメモリ枯渇時に優先強制終了)を確認\ncat /proc/$$/oom_score /proc/$$/oom_score_adj\n\n# 重要デーモン(例: sshd)をOOM Killer対象外にする調整値 (-1000〜1000)\n# sudo sh -c 'echo -1000 > /proc/<pid>/oom_score_adj'\n\n# 過去のOOM Killer発動履歴と強制終了されたプロセスをカーネルログから調査\ndmesg -T | grep -iE \"out of memory|killed process\" | tail -n 10",
      "プロセスごとのoom_score/oom_score_adjの確認方法と、OOM Killer発動後にdmesgから犠牲プロセスを特定する調査手順です。",
      "Inspects per-process OOM killer scores via /proc, explains oom_score_adj protection, and searches kernel logs for OOM events."
    ],
    "cgroups": [
      "bash",
      "# systemd-run経由でcgroups v2のメモリ上限(64MB)・CPU上限(50%)を適用してコマンド実行\nsystemd-run --user --scope -p MemoryMax=64M -p CPUQuota=50% \\\n  python3 -c 'import os; print(\"Running inside cgroup PID:\", os.getpid())'\n\n# 自プロセスが所属するcgroupパスとcgroups v2コントローラ一覧を確認\ncat /proc/$$/cgroup\ncat /sys/fs/cgroup/cgroup.controllers",
      "cgroups v2によりプロセスのメモリ上限やCPUクォータをカーネルレベルで制限する実践コマンドと、所属cgroupの確認方法です。",
      "Enforces cgroups v2 memory and CPU quotas on a process via systemd-run --scope and inspects active cgroup controllers."
    ],
    "linux-namespaces": [
      "bash",
      "# 現在システムで稼働中のLinux名前空間(mnt/pid/net/uts/ipc/user)一覧を表示\nlsns -o NS,TYPE,NPROCS,PID,COMMAND | head -n 15\n\n# 新しいUTS(ホスト名)とPID名前空間を分離してコンテナの基盤挙動を体験\n# (環境により unshare --user --map-root-user が必要)\nunshare --user --map-root-user --uts --pid --fork --mount-proc \\\n  bash -c 'hostname isolated-box && echo \"Host=$(hostname) PID=$$\"'",
      "unshareでUTS(ホスト名)とPID名前空間を独立させ、コンテナランタイムが実現するプロセス隔離の正体を1コマンドで再現できます。",
      "Uses unshare to create isolated UTS and PID namespaces, demonstrating the Linux kernel primitives underlying containers."
    ],
    "unix-signal": [
      "python",
      "import os, signal, time\n\nrunning = True\n\ndef handle_term(signum, _frame):\n    global running\n    print(f\"Received {signal.Signals(signum).name}; flushing state cleanly...\")\n    running = False\n\nsignal.signal(signal.SIGTERM, handle_term)\nsignal.signal(signal.SIGINT, handle_term)\n\n# 自分自身へSIGTERMを送信してグレースフル終了ハンドラを確認\nos.kill(os.getpid(), signal.SIGTERM)\nwhile running:\n    time.sleep(0.1)\nprint(\"Exited cleanly.\")",
      "SIGTERM/SIGINTを捕捉して後処理を行ってから終了する仕組みを示します(SIGKILLはカーネルが即座に終了させるため捕捉不可)。",
      "Installs a SIGTERM/SIGINT handler to perform clean shutdown, contrasting catchable termination signals with uncatchable SIGKILL."
    ],
    "nice-priority": [
      "bash",
      "# バックグラウンド圧縮を最低CPU優先度(nice 19)とアイドルI/Oクラス(ionice -c 3)で実行\nnice -n 19 ionice -c 3 tar -czf /tmp/logs_backup.tar.gz /var/log/dpkg.log 2>/dev/null || true\n\n# 稼働中プロセスのNice値を後から変更し、現在のNI値を確認\n# renice -n 10 -p <PID>\nps -o pid,ni,pri,comm -p $$\nrm -f /tmp/logs_backup.tar.gz",
      "重いバッチ処理にnice -n 19とionice -c 3を付与し、Webサーバなど対話型プロセスの応答性能を落とさず共存させる運用テクニックです。",
      "Runs heavy background work with low CPU priority (nice 19) and idle I/O class (ionice -c 3) to avoid starving interactive services."
    ],
    "strace-ltrace": [
      "bash",
      "# 各システムコールの所要時間(-T)とタイムスタンプ(-tt)付きでファイル・ネットワーク操作を追跡\nstrace -f -tt -T -e trace=file,network curl -sS --max-time 2 https://example.com -o /dev/null 2>&1 | head -n 25\n\n# 共有ライブラリの関数呼び出し(malloc, strcmp等)を追跡する場合は ltrace を使用\n# ltrace -C -e 'malloc+free' ./my_binary",
      "strace -Tで遅延しているファイルI/OやDNS/connect呼び出しをマイクロ秒単位で特定し、ltraceでライブラリ関数呼び出しを追跡できます。",
      "Diagnoses slow file or network calls with per-syscall timing via strace -T, and notes ltrace for userspace library calls."
    ],
    "lsof-fd": [
      "bash",
      "# LISTEN状態のTCPソケットと担当プロセスを名前解決なし(-n -P)で高速表示\nlsof -iTCP -sTCP:LISTEN -P -n 2>/dev/null || ss -tlnp\n\n# rm済みなのにプロセスが開き続けてディスクを圧迫している「削除済みオープンファイル」を検出\nlsof +L1 2>/dev/null | head -n 15\n\n# プロセスあたりのファイルディスクリプタ上限(ソフト/ハード)を確認\nulimit -Sn && ulimit -Hn",
      "ポート競合調査(lsof -iTCP)、rm後も容量が戻らない原因ファイル検出(lsof +L1)、FD上限(ulimit -n)の3大運用確認コマンドです。",
      "Identifies listening sockets, finds deleted-but-open files holding disk space (lsof +L1), and checks file descriptor ulimits."
    ],
    "lvm": [
      "bash",
      "# PV(物理ボリューム) -> VG(ボリュームグループ) -> LV(論理ボリューム) を順に作成\nsudo pvcreate /dev/sdb /dev/sdc\nsudo vgcreate vg_data /dev/sdb /dev/sdc\nsudo lvcreate -L 20G -n lv_app vg_data\nsudo mkfs.ext4 /dev/vg_data/lv_app\n\n# サービス無停止のまま論理ボリュームとファイルシステムを同時に+10GBオンライン拡張\nsudo lvextend -r -L +10G /dev/vg_data/lv_app\nsudo lvs -o lv_name,vg_name,lv_size",
      "LVMの3層構造(PV/VG/LV)構築から、lvextend -rによるオンラインでの論理ボリュームとファイルシステム同時拡張までの標準手順です。",
      "Sets up LVM layers (PV, VG, LV) and performs an online volume + filesystem expansion simultaneously with lvextend -r."
    ],
    "journald": [
      "bash",
      "# 特定ユニットの直近1時間のエラー以上(-p err)を時系列表示\njournalctl -u ssh.service --since \"1 hour ago\" -p err --no-pager\n\n# 機械解析向けに構造化JSON形式で直近5件を出力\njournalctl -n 5 -o json-pretty --no-pager\n\n# ジャーナルのディスク使用量確認と500MB上限への安全な圧縮\njournalctl --disk-usage\n# sudo journalctl --vacuum-size=500M",
      "systemd-journaldからユニット・期間・重大度で絞り込み検索し、JSON出力やディスク容量のバキューム管理を行う実践コマンドです。",
      "Queries systemd-journald by unit, time window, and severity, outputs structured JSON, and checks/vacuums journal disk usage."
    ],
    "sysctl": [
      "conf",
      "# /etc/sysctl.d/99-app-tuning.conf\n# 高トラフィックWebサーバ向けソケット待ち行列・ファイル上限・スワップ調整\nnet.core.somaxconn = 4096\nnet.ipv4.tcp_max_syn_backlog = 4096\nfs.file-max = 2097152\nvm.swappiness = 10\n\n# 永続設定を即時反映して値を検証:\n# sudo sysctl --system && sysctl net.core.somaxconn vm.swappiness",
      "/etc/sysctl.d/配下にカーネルパラメータを宣言し、sysctl --systemで再起動不要かつ永続的にネットワーク・VM挙動を調整する設定例です。",
      "Persistent kernel tuning drop-in under /etc/sysctl.d/ for socket backlogs, file descriptor limits, and swappiness."
    ],
    "cron-systemd-timer": [
      "conf",
      "# /etc/systemd/system/report-sync.timer\n[Unit]\nDescription=Run report-sync hourly with jitter\n\n[Timer]\nOnCalendar=hourly\nRandomizedDelaySec=5m\nPersistent=true\n\n[Install]\nWantedBy=timers.target\n\n# 有効化と次回実行予定の確認:\n# sudo systemctl enable --now report-sync.timer && systemctl list-timers --all",
      "cronの代替となるsystemd Timer定義です。RandomizedDelaySecで負荷集中(サンダリングハード)を避け、Persistent=trueで停止中の取りこぼしも補完します。",
      "systemd timer replacing cron with RandomizedDelaySec jitter to avoid thundering herds and Persistent=true catch-up after downtime."
    ],
    "logrotate": [
      "conf",
      "# /etc/logrotate.d/orders-api\n/var/log/orders-api/*.log {\n    daily\n    rotate 14\n    missingok\n    notifempty\n    compress\n    delaycompress\n    create 0640 appuser adm\n    sharedscripts\n    postrotate\n        systemctl reload orders-api.service >/dev/null 2>&1 || true\n    endscript\n}\n# 適用前ドライラン検証: sudo logrotate -d /etc/logrotate.d/orders-api",
      "日次ローテーション・14世代保持・1世代遅延圧縮(delaycompress)・postrotateによるFD再オープンと-dドライラン検証を備えた設定です。",
      "Production logrotate policy with daily rotation, 14-day retention, delaycompress, reload hook, and dry-run verification (-d)."
    ],
    "tar-gzip-xz": [
      "bash",
      "# .gitやnode_modulesを除外しつつgzip圧縮アーカイブを作成\ntar --exclude='.git' --exclude='node_modules' -czf /tmp/app-src.tar.gz -C /etc hostname hosts\n\n# 展開せずにアーカイブ内容と権限・サイズを一覧確認\ntar -tzvf /tmp/app-src.tar.gz\n\n# 特定の1ファイルだけを指定ディレクトリへ安全に抽出\nmkdir -p /tmp/extract_demo && tar -xzf /tmp/app-src.tar.gz -C /tmp/extract_demo hostname\nrm -rf /tmp/app-src.tar.gz /tmp/extract_demo",
      "不要ディレクトリ除外(--exclude)、展開前の事前検査(-tzvf)、指定ディレクトリへの部分抽出(-C)を組み合わせた安全なtar操作例です。",
      "Creates a filtered gzip tarball, inspects its contents before extraction (-tzvf), and extracts a single member safely into a target directory."
    ],
    "rsync": [
      "bash",
      "# 同期前に変更・削除対象を事前確認するドライラン (-n / --dry-run)\nrsync -avz --delete --partial --dry-run /tmp/src_dir/ /tmp/dst_dir/\n\n# SSH経由で権限・時刻を保持しつつ差分のみ高速ミラーリング (末尾の / の有無に注意)\n# rsync -avz --delete --exclude='*.tmp' -e \"ssh -p 22\" ./dist/ deploy@app-01:/var/www/app/",
      "末尾スラッシュの意味に注意しつつ、--dry-runで削除対象を事前確認してから差分転送・途中再開(--partial)を行う実践rsync手順です。",
      "Demonstrates safe incremental mirroring with rsync using --dry-run preview before applying --delete and --partial over SSH."
    ],
    "closure": [
      "javascript",
      "function createRateLimiter(limit) {\n  let count = 0; // レキシカルスコープに閉じ込められた非公開状態\n  return function allow(requestId) {\n    if (count >= limit) return { allowed: false, requestId, remaining: 0 };\n    count += 1;\n    return { allowed: true, requestId, remaining: limit - count };\n  };\n}\n\nconst limiter = createRateLimiter(2);\nconsole.log(limiter(\"req-1\")); // { allowed: true,  remaining: 1 }\nconsole.log(limiter(\"req-2\")); // { allowed: true,  remaining: 0 }\nconsole.log(limiter(\"req-3\")); // { allowed: false, remaining: 0 }",
      "外側の関数が終了した後も内側関数が自由変数countを参照し続け、外部から直接改変できない状態カプセル化を実現するクロージャ例です。",
      "Demonstrates a lexical closure encapsulating private counter state across calls without exposing mutable fields."
    ],
    "recursion": [
      "python",
      "def total_size(node: dict) -> int:\n    # 基底条件(ベースケース): ファイルならそのままサイズを返す\n    if node[\"type\"] == \"file\":\n        return node[\"size\"]\n    # 再帰ステップ: 子ノードの合計を積み上げる\n    return sum(total_size(child) for child in node.get(\"children\", []))\n\ntree = {\n    \"type\": \"dir\",\n    \"children\": [\n        {\"type\": \"file\", \"size\": 120},\n        {\"type\": \"dir\", \"children\": [{\"type\": \"file\", \"size\": 340}, {\"type\": \"file\", \"size\": 40}]},\n    ],\n}\nprint(\"Total bytes:\", total_size(tree))  # 500",
      "階層構造(ディレクトリ木)の合計サイズを基底条件と再帰ステップで簡潔に計算する例です。終了条件がないとスタックオーバーフローします。",
      "Recursively aggregates nested directory sizes with an explicit base case for file nodes."
    ],
    "polymorphism": [
      "java",
      "import java.util.List;\n\ninterface DiscountPolicy {\n    int apply(int priceYen);\n}\n\nrecord PercentageDiscount(int percent) implements DiscountPolicy {\n    public int apply(int priceYen) { return priceYen * (100 - percent) / 100; }\n}\n\nrecord FlatDiscount(int offYen) implements DiscountPolicy {\n    public int apply(int priceYen) { return Math.max(0, priceYen - offYen); }\n}\n\n// 呼び出し側は具象クラスを知らずに共通インターフェース経由で動的ディスパッチする\nint checkout(int basePrice, List<DiscountPolicy> policies) {\n    int price = basePrice;\n    for (DiscountPolicy p : policies) price = p.apply(price);\n    return price;\n}",
      "DiscountPolicyインターフェースを通じて異なる割引計算を統一的に扱い、新規ポリシー追加時もcheckout側の分岐変更を不要にするポリモーフィズム例です。",
      "Dispatches multiple discount strategies polymorphically through a shared interface so checkout logic needs no type switches."
    ],
    "generics": [
      "typescript",
      "interface Identifiable { id: string; }\n\nclass InMemoryRepo<T extends Identifiable> {\n  private readonly store = new Map<string, T>();\n\n  save(item: T): void { this.store.set(item.id, item); }\n  findById(id: string): T | undefined { return this.store.get(id); }\n}\n\ninterface User { id: string; email: string; }\nconst userRepo = new InMemoryRepo<User>();\nuserRepo.save({ id: \"u-1\", email: \"dev@example.com\" });\nconst found = userRepo.findById(\"u-1\"); // 戻り値は厳密に User | undefined",
      "型制約(T extends Identifiable)付きジェネリクスで共通リポジトリを実装し、型安全性と再利用性を両立させるTypeScript例です。",
      "Uses a constrained generic repository (T extends Identifiable) to preserve exact entity types across save and lookup operations."
    ],
    "immutability": [
      "typescript",
      "interface Order {\n  readonly id: string;\n  readonly items: readonly string[];\n  readonly status: \"draft\" | \"paid\";\n}\n\nfunction addItem(order: Order, sku: string): Order {\n  // 元のオブジェクトを破壊せず新しいスナップショットを返す\n  return { ...order, items: [...order.items, sku] };\n}\n\nconst v1: Order = { id: \"ord-1\", items: [\"SKU-A\"], status: \"draft\" };\nconst v2 = addItem(v1, \"SKU-B\");\nconsole.log(v1.items.length, v2.items.length); // 1, 2 (v1は不変)",
      "既存オブジェクトを書き換えず新しいコピーを返す不変設計により、共有参照による予期せぬ副作用や状態破損を防ぎます。",
      "Returns a new snapshot instead of mutating in place, preventing aliasing bugs and simplifying state diffs and concurrency."
    ],
    "higher-order-function": [
      "javascript",
      "// 関数を受け取り、新しい合成関数を返す高階関数 pipe\nconst pipe = (...fns) => (input) => fns.reduce((acc, fn) => fn(acc), input);\n\nconst normalize = (s) => s.trim().toLowerCase();\nconst stripSymbols = (s) => s.replace(/[^a-z0-9\\s-]/g, \"\");\nconst toSlug = (s) => s.replace(/\\s+/g, \"-\");\n\nconst slugify = pipe(normalize, stripSymbols, toSlug);\nconsole.log(slugify(\"  Hello, IT Lab 2026!  \")); // \"hello-it-lab-2026\"",
      "複数の小さな変換関数を引数に取って連結関数を生成する高階関数pipeにより、データ変換パイプラインを宣言的に記述できます。",
      "Builds a reusable text-processing pipeline with a higher-order pipe function that composes small single-purpose transforms."
    ],
    "generator": [
      "python",
      "from typing import Iterator\n\ndef read_error_lines(lines: list[str]) -> Iterator[str]:\n    for lineno, line in enumerate(lines, start=1):\n        if \"ERROR\" in line:\n            yield f\"L{lineno}: {line.strip()}\"\n\n# 全件をリスト化せず1件ずつ遅延評価(O(1)メモリ)で取り出せる\nsample = [\"INFO ok\", \"ERROR db timeout\", \"INFO retry\", \"ERROR auth failed\"]\ngen = read_error_lines(sample)\nprint(next(gen))  # L2: ERROR db timeout\nprint(next(gen))  # L4: ERROR auth failed",
      "yieldを使うジェネレータは結果を全件メモリに溜め込まずオンデマンドで1件ずつ生成するため、巨大ログのストリーム処理に適します。",
      "Yields matching log lines lazily one at a time, keeping memory usage O(1) even over huge streams."
    ],
    "decorator-pattern": [
      "python",
      "import functools, time\n\ndef timed(fn):\n    @functools.wraps(fn)  # 元関数の __name__ や __doc__ を保持\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        try:\n            return fn(*args, **kwargs)\n        finally:\n            elapsed = (time.perf_counter() - start) * 1000\n            print(f\"{fn.__name__} took {elapsed:.2f} ms\")\n    return wrapper\n\n@timed\ndef compute_squares(n: int) -> int:\n    return sum(i * i for i in range(n))\n\nprint(compute_squares(100_000))",
      "関数本体を変更せずに実行時間計測などの横断的関心事を付与するPythonデコレータと、メタ情報を保つfunctools.wrapsの実践例です。",
      "Wraps a function with execution timing via a Python decorator while preserving function metadata with functools.wraps."
    ],
    "list-comprehension": [
      "python",
      "orders = [\n    {\"id\": \"A1\", \"amount\": 1200, \"paid\": True},\n    {\"id\": \"A2\", \"amount\": 800,  \"paid\": False},\n    {\"id\": \"A3\", \"amount\": 3500, \"paid\": True},\n]\n\n# 条件フィルタ+変換を1式で記述するリスト内包表記と辞書内包表記\npaid_ids = [o[\"id\"] for o in orders if o[\"paid\"]]\namount_by_id = {o[\"id\"]: o[\"amount\"] for o in orders if o[\"paid\"]}\n\n# 集計だけなら中間リストを作らないジェネレータ式が省メモリ\ntotal_paid = sum(o[\"amount\"] for o in orders if o[\"paid\"])\nprint(paid_ids, amount_by_id, total_paid)",
      "リスト/辞書内包表記による簡潔な抽出・変換と、中間リストを生成せず集計できるジェネレータ式の使い分けを示します。",
      "Shows list and dict comprehensions for concise filtering/mapping alongside a memory-efficient generator expression for aggregation."
    ],
    "pure-function": [
      "typescript",
      "// 純粋関数: 同じ入力には常に同じ結果を返し、外部状態や引数を変更しない\nfunction calculateTax(subtotalYen: number, taxRate: number): number {\n  return Math.floor(subtotalYen * taxRate);\n}\n\n// テストがモック不要で決定論的になり、並列実行やキャッシュも安全\nconsole.assert(calculateTax(1000, 0.1) === 100);\nconsole.assert(calculateTax(1000, 0.1) === 100);",
      "外部状態への依存や副作用を持たない純粋関数として計算ロジックを分離することで、単体テスト・キャッシュ・並列実行を容易にします。",
      "Demonstrates a referentially transparent pure function with no external state dependencies or side effects."
    ],
    "memoization": [
      "python",
      "from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n: int) -> int:\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(\"fib(40) =\", fib(40))\nprint(\"cache stats:\", fib.cache_info())  # hits/missesで計算量削減を確認",
      "同一引数の計算結果をキャッシュするメモ化(@lru_cache)により、指数時間O(2^n)の再帰を線形時間O(n)へ高速化しヒット数も確認できます。",
      "Memoizes recursive Fibonacci with @lru_cache, collapsing O(2^n) recomputation to O(n) and exposing hit/miss telemetry."
    ],
    "null-safety": [
      "typescript",
      "interface Profile {\n  user?: { address?: { postalCode?: string } };\n}\n\nfunction getPostalCode(profile: Profile | null): string {\n  // Optional Chaining (?.) と Nullish Coalescing (??) で null/undefined を安全に処理\n  const code = profile?.user?.address?.postalCode?.trim();\n  return code && code.length > 0 ? code : \"000-0000\";\n}\n\nconsole.log(getPostalCode(null));                            // \"000-0000\"\nconsole.log(getPostalCode({ user: { address: { postalCode: \"100-0001\" } } }));",
      "Optional Chaining(?.)とNullish Coalescing(??)により、深いネストのnull/undefined参照による実行時TypeErrorをコンパイル段階から防ぎます。",
      "Uses optional chaining (?.) and nullish checks to eliminate runtime null-dereference errors in nested optional structures."
    ],
    "composition-over-inheritance": [
      "java",
      "interface Notifier { void send(String msg); }\ninterface RetryPolicy { void run(Runnable task); }\n\n// 継承階層を増やさず、通知手段とリトライ方針を部品として合成する\nclass AlertService {\n    private final Notifier notifier;\n    private final RetryPolicy retryPolicy;\n\n    AlertService(Notifier notifier, RetryPolicy retryPolicy) {\n        this.notifier = notifier;\n        this.retryPolicy = retryPolicy;\n    }\n\n    void alert(String message) {\n        retryPolicy.run(() -> notifier.send(message));\n    }\n}",
      "通知チャネル×リトライ戦略の組み合わせ爆発を継承ではなくコンポジション(委譲)で解決し、部品を独立して差し替え可能にします。",
      "Composes Notifier and RetryPolicy dependencies instead of subclassing every combination, keeping behaviors independently swappable."
    ],
    "regular-expression": [
      "python",
      "import re\n\n# 名前付きキャプチャグループと事前コンパイルでアクセスログを構造化抽出\nLOG_PATTERN = re.compile(\n    r'^(?P<ip>\\d+\\.\\d+\\.\\d+\\.\\d+)\\s+\"(?P<method>GET|POST|PUT|DELETE)\\s+(?P<path>\\S+)\"\\s+(?P<status>\\d{3})$'\n)\n\nline = '203.0.113.5 \"POST /api/orders\" 201'\nif m := LOG_PATTERN.match(line):\n    print(m.groupdict())  # {'ip': '203.0.113.5', 'method': 'POST', 'path': '/api/orders', 'status': '201'}",
      "re.compileによる事前コンパイルと名前付きグループ(?P<name>...)で、ログ行からIP・メソッド・パス・ステータスを安全に辞書化します。",
      "Uses a precompiled regex with named capture groups to parse structured fields cleanly from HTTP access log lines."
    ],
    "linked-list": [
      "python",
      "from dataclasses import dataclass\nfrom typing import Optional\n\n@dataclass\nclass Node:\n    val: int\n    next: Optional[\"Node\"] = None\n\ndef reverse_list(head: Optional[Node]) -> Optional[Node]:\n    prev, curr = None, head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev, curr = curr, nxt\n    return prev\n\nhead = Node(1, Node(2, Node(3)))\nrev = reverse_list(head)\nprint(rev.val, rev.next.val, rev.next.next.val)  # 3 2 1",
      "単方向連結リストのポインタ付け替えだけで追加メモリO(1)・計算量O(n)のインプレース反転を行う基本操作例です。",
      "Reverses a singly linked list in-place in O(n) time and O(1) extra space by rewiring next pointers."
    ],
    "stack-data-structure": [
      "python",
      "def is_balanced(expr: str) -> bool:\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack: list[str] = []\n    for ch in expr:\n        if ch in \"([{\":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return len(stack) == 0\n\nprint(is_balanced(\"({[]})\"))   # True\nprint(is_balanced(\"([)]\"))     # False",
      "LIFO(後入れ先出し)のスタックを用いて括弧の対応付けをO(n)で検証する定番アルゴリズムです。",
      "Validates nested bracket matching in O(n) time using a LIFO stack."
    ],
    "queue-data-structure": [
      "python",
      "from collections import deque\n\n# list.pop(0) は O(n) だが deque.popleft() は O(1)\njob_queue: deque[str] = deque()\njob_queue.append(\"send-email-1\")\njob_queue.append(\"generate-pdf-2\")\njob_queue.append(\"sync-crm-3\")\n\nwhile job_queue:\n    job = job_queue.popleft()\n    print(\"Processing FIFO:\", job)",
      "先頭削除がO(n)になる配列(list)ではなく双方向キュー(deque)を使うことで、O(1)のFIFOキュー処理を実現します。",
      "Uses collections.deque for O(1) FIFO enqueue/dequeue operations instead of O(n) list.pop(0)."
    ],
    "hash-table": [
      "python",
      "class SimpleHashMap:\n    def __init__(self, buckets: int = 8):\n        self._buckets: list[list[tuple[str, int]]] = [[] for _ in range(buckets)]\n\n    def put(self, key: str, value: int) -> None:\n        bucket = self._buckets[hash(key) % len(self._buckets)]\n        for i, (k, _) in enumerate(bucket):\n            if k == key:\n                bucket[i] = (key, value)\n                return\n        bucket.append((key, value))\n\n    def get(self, key: str) -> int | None:\n        for k, v in self._buckets[hash(key) % len(self._buckets)]:\n            if k == key:\n                return v\n        return None\n\nm = SimpleHashMap(); m.put(\"latency\", 42); print(m.get(\"latency\"))",
      "ハッシュ値をバケット数で剰余計算して格納位置を決め、ハッシュ衝突をチェイン法(バケット内リスト)で解決するハッシュテーブルの基本構造です。",
      "Implements a minimal separate-chaining hash table showing bucket indexing and collision handling."
    ],
    "binary-search-tree": [
      "python",
      "from dataclasses import dataclass\nfrom typing import Optional\n\n@dataclass\nclass BSTNode:\n    key: int\n    left: Optional[\"BSTNode\"] = None\n    right: Optional[\"BSTNode\"] = None\n\ndef insert(root: Optional[BSTNode], key: int) -> BSTNode:\n    if root is None:\n        return BSTNode(key)\n    if key < root.key:\n        root.left = insert(root.left, key)\n    elif key > root.key:\n        root.right = insert(root.right, key)\n    return root\n\ndef inorder(root: Optional[BSTNode]) -> list[int]:\n    return [] if root is None else inorder(root.left) + [root.key] + inorder(root.right)\n\ntree = None\nfor v in [50, 20, 70, 10, 30, 60]:\n    tree = insert(tree, v)\nprint(\"Sorted via inorder:\", inorder(tree))  # [10, 20, 30, 50, 60, 70]",
      "左部分木 < 親 < 右部分木の不変条件を保って挿入し、通りがけ順(In-order)走査で昇順ソート列が得られる二分探索木の実装です。",
      "Demonstrates BST insertion maintaining left < node < right ordering and producing sorted output via in-order traversal."
    ],
    "heap-priority-queue": [
      "python",
      "import heapq\n\n# (優先度: 小さいほど高優先, タスク名) を最小ヒープで管理\ntasks: list[tuple[int, str]] = []\nfor item in [(3, \"weekly-report\"), (1, \"payment-webhook\"), (2, \"password-reset\")]:\n    heapq.heappush(tasks, item)\n\nwhile tasks:\n    priority, name = heapq.heappop(tasks)  # O(log n) で最小要素を取得\n    print(f\"p={priority}: {name}\")",
      "最小ヒープ(heapq)により要素の追加・最高優先度タスクの取り出しをともにO(log n)で行う優先度付きキューの実装です。",
      "Implements a priority queue with heapq supporting O(log n) push and highest-priority pop."
    ],
    "breadth-first-search": [
      "python",
      "from collections import deque\n\ndef shortest_path_bfs(graph: dict[str, list[str]], start: str, goal: str) -> list[str]:\n    queue = deque([[start]])\n    visited = {start}\n    while queue:\n        path = queue.popleft()\n        node = path[-1]\n        if node == goal:\n            return path\n        for nxt in graph.get(node, []):\n            if nxt not in visited:\n                visited.add(nxt)\n                queue.append(path + [nxt])\n    return []\n\ng = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\", \"E\"], \"D\": [\"E\"], \"E\": []}\nprint(\"Shortest hops A->E:\", shortest_path_bfs(g, \"A\", \"E\"))  # ['A', 'C', 'E']",
      "キューと訪問済み集合を用いた幅優先探索(BFS)により、重みなしグラフにおける最小ホップ最短経路をO(V+E)で求めます。",
      "Finds the minimum-hop shortest path in an unweighted graph in O(V + E) time using Breadth-First Search."
    ],
    "depth-first-search": [
      "python",
      "def has_cycle_directed(graph: dict[str, list[str]]) -> bool:\n    # 0=未訪問, 1=探索中(再帰スタック上), 2=完了\n    state: dict[str, int] = {}\n\n    def dfs(u: str) -> bool:\n        state[u] = 1\n        for v in graph.get(u, []):\n            if state.get(v, 0) == 1 or (state.get(v, 0) == 0 and dfs(v)):\n                return True\n        state[u] = 2\n        return False\n\n    return any(state.get(n, 0) == 0 and dfs(n) for n in graph)\n\nprint(\"Cycle exists:\", has_cycle_directed({\"A\": [\"B\"], \"B\": [\"C\"], \"C\": [\"A\"]}))  # True",
      "3色マーキング(未訪問/探索中/完了)の深さ優先探索(DFS)により、依存関係グラフの循環参照をO(V+E)で検出します。",
      "Detects cycles in a directed dependency graph using 3-state Depth-First Search in O(V + E) time."
    ],
    "dijkstra-algorithm": [
      "python",
      "import heapq\n\ndef dijkstra(graph: dict[str, list[tuple[str, int]]], start: str) -> dict[str, int]:\n    dist = {start: 0}\n    pq: list[tuple[int, str]] = [(0, start)]\n    while pq:\n        d, u = heapq.heappop(pq)\n        if d > dist.get(u, float(\"inf\")):\n            continue  # 古いエントリをスキップ\n        for v, w in graph.get(u, []):\n            nd = d + w\n            if nd < dist.get(v, float(\"inf\")):\n                dist[v] = nd\n                heapq.heappush(pq, (nd, v))\n    return dist\n\nnet = {\"A\": [(\"B\", 4), (\"C\", 1)], \"C\": [(\"B\", 2), (\"D\", 5)], \"B\": [(\"D\", 1)], \"D\": []}\nprint(dijkstra(net, \"A\"))  # {'A': 0, 'C': 1, 'B': 3, 'D': 4}",
      "優先度付きキューを用いたダイクストラ法で、非負重みグラフにおける始点からの最短距離をO((V+E) log V)で計算します。",
      "Computes single-source shortest paths on non-negative weighted graphs using Dijkstra's algorithm with a min-heap."
    ],
    "quicksort": [
      "python",
      "def quicksort(nums: list[int], lo: int = 0, hi: int | None = None) -> None:\n    if hi is None:\n        hi = len(nums) - 1\n    if lo >= hi:\n        return\n    pivot = nums[(lo + hi) // 2]\n    i, j = lo, hi\n    while i <= j:\n        while nums[i] < pivot: i += 1\n        while nums[j] > pivot: j -= 1\n        if i <= j:\n            nums[i], nums[j] = nums[j], nums[i]\n            i += 1; j -= 1\n    quicksort(nums, lo, j)\n    quicksort(nums, i, hi)\n\narr = [38, 27, 43, 3, 9, 82, 10]\nquicksort(arr)\nprint(arr)",
      "中央要素をピボットに選ぶHoare分割インプレースクイックソートです。平均O(n log n)かつ追加配列不要で高いキャッシュ局所性を持ちます。",
      "In-place Hoare-partition Quicksort using a middle pivot, achieving O(n log n) average time with strong cache locality."
    ],
    "mergesort": [
      "python",
      "def mergesort(nums: list[int]) -> list[int]:\n    if len(nums) <= 1:\n        return nums\n    mid = len(nums) // 2\n    left, right = mergesort(nums[:mid]), mergesort(nums[mid:])\n    merged: list[int] = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:  # <= により安定ソートを保証\n            merged.append(left[i]); i += 1\n        else:\n            merged.append(right[j]); j += 1\n    return merged + left[i:] + right[j:]\n\nprint(mergesort([38, 27, 43, 3, 9, 82, 10]))",
      "最悪ケースでもO(n log n)を保証し、同値要素の相対順序を保つ(安定ソート)分割統治マージソートの実装です。",
      "Stable divide-and-conquer Mergesort guaranteeing O(n log n) worst-case time complexity."
    ],
    "binary-search": [
      "python",
      "def lower_bound(sorted_nums: list[int], target: int) -> int:\n    # target以上の要素が最初に現れるインデックスを O(log n) で探索\n    lo, hi = 0, len(sorted_nums)\n    while lo < hi:\n        mid = lo + (hi - lo) // 2\n        if sorted_nums[mid] < target:\n            lo = mid + 1\n        else:\n            hi = mid\n    return lo\n\ndata = [10, 20, 20, 35, 50]\nidx = lower_bound(data, 20)\nprint(f\"first >= 20 at index {idx} (value={data[idx]})\")",
      "半開区間[lo, hi)によるlower_bound二分探索です。境界条件のオフバイワンや無限ループを防ぎつつO(log n)で挿入位置を特定できます。",
      "Half-open interval [lo, hi) lower-bound binary search avoiding off-by-one and infinite-loop pitfalls."
    ],
    "dynamic-programming": [
      "python",
      "def min_coins(coins: list[int], amount: int) -> int:\n    # dp[a] = 金額aを作る最小コイン枚数 (ボトムアップ表埋め)\n    INF = amount + 1\n    dp = [INF] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if c <= a:\n                dp[a] = min(dp[a], dp[a - c] + 1)\n    return -1 if dp[amount] == INF else dp[amount]\n\n# 貪欲法(4+1+1=3枚)では最適解にならない {1,3,4} で金額6 -> 最適解2枚(3+3)\nprint(\"min coins for 6:\", min_coins([1, 3, 4], 6))",
      "貪欲法では誤る硬貨組み合わせ({1,3,4}で6)に対し、部分問題の最適解をテーブルに積み上げる動的計画法で真の最小枚数を求めます。",
      "Bottom-up tabular dynamic programming solving minimum coin change where a greedy approach fails ({1, 3, 4} for amount 6)."
    ],
    "greedy-algorithm": [
      "python",
      "def max_non_overlapping(intervals: list[tuple[int, int]]) -> list[tuple[int, int]]:\n    # 終了時刻が最も早い会議から選ぶ貪欲選択が最適解を保証する\n    chosen: list[tuple[int, int]] = []\n    last_end = -1\n    for start, end in sorted(intervals, key=lambda x: x[1]):\n        if start >= last_end:\n            chosen.append((start, end))\n            last_end = end\n    return chosen\n\nmeetings = [(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]\nprint(\"Max meetings:\", max_non_overlapping(meetings))  # [(1, 4), (5, 7), (8, 9)]",
      "終了時刻昇順にソートして重ならない区間を選び続ける貪欲法(区間スケジューリング問題)により、O(n log n)で最大件数を求めます。",
      "Solves interval scheduling maximization in O(n log n) by greedily selecting the earliest-finishing compatible interval."
    ],
    "trie": [
      "python",
      "class TrieNode:\n    def __init__(self):\n        self.children: dict[str, TrieNode] = {}\n        self.is_end = False\n\nclass Trie:\n    def __init__(self):\n        self.root = TrieNode()\n\n    def insert(self, word: str) -> None:\n        node = self.root\n        for ch in word:\n            node = node.children.setdefault(ch, TrieNode())\n        node.is_end = True\n\n    def starts_with(self, prefix: str) -> bool:\n        node = self.root\n        for ch in prefix:\n            if ch not in node.children:\n                return False\n            node = node.children[ch]\n        return True\n\nt = Trie()\nfor w in (\"http\", \"https\", \"html\"): t.insert(w)\nprint(t.starts_with(\"htt\"), t.starts_with(\"ftp\"))  # True False",
      "文字列の共通接頭辞を木構造で共有するTrie(プレフィックス木)の実装です。登録語数に依存せずクエリ文字数O(L)で前方一致検索できます。",
      "Prefix tree (Trie) storing shared character prefixes for O(L) prefix lookups independent of dictionary size."
    ],
    "topological-sort": [
      "python",
      "from collections import deque\n\ndef topo_sort(nodes: list[str], edges: list[tuple[str, str]]) -> list[str]:\n    indeg = {n: 0 for n in nodes}\n    adj: dict[str, list[str]] = {n: [] for n in nodes}\n    for u, v in edges:  # u を v より先に実行\n        adj[u].append(v); indeg[v] += 1\n    q = deque([n for n, d in indeg.items() if d == 0])\n    order: list[str] = []\n    while q:\n        u = q.popleft(); order.append(u)\n        for v in adj[u]:\n            indeg[v] -= 1\n            if indeg[v] == 0: q.append(v)\n    if len(order) != len(nodes):\n        raise ValueError(\"Cycle detected in DAG\")\n    return order\n\nprint(topo_sort([\"db\", \"auth\", \"api\", \"ui\"], [(\"db\", \"auth\"), (\"auth\", \"api\"), (\"api\", \"ui\")]))",
      "入次数0のノードから順に取り出すKahn法によるトポロジカルソートです。ビルド順序解決と同時に循環依存も検出できます。",
      "Kahn's BFS topological sort resolving DAG execution order while detecting dependency cycles."
    ],
    "sliding-window": [
      "python",
      "def longest_unique_substring(s: str) -> int:\n    last_seen: dict[str, int] = {}\n    left = best = 0\n    for right, ch in enumerate(s):\n        if ch in last_seen and last_seen[ch] >= left:\n            left = last_seen[ch] + 1  # 重複文字の直後へ左端を前進\n        last_seen[ch] = right\n        best = max(best, right - left + 1)\n    return best\n\nprint(longest_unique_substring(\"abcabcbb\"))  # 3 (\"abc\")\nprint(longest_unique_substring(\"pwwkew\"))    # 3 (\"wke\")",
      "左右2つのインデックスで区間を伸縮させるスライディングウィンドウにより、重複なし最長部分文字列をO(n^2)からO(n)へ高速化します。",
      "Computes the longest substring without repeating characters in O(n) time using an expanding/shrinking sliding window."
    ],
    "two-pointers": [
      "python",
      "def two_sum_sorted(nums: list[int], target: int) -> tuple[int, int] | None:\n    # ソート済み配列の両端からポインタを寄せて O(n) 時間・O(1) 空間で探索\n    left, right = 0, len(nums) - 1\n    while left < right:\n        s = nums[left] + nums[right]\n        if s == target:\n            return (left, right)\n        if s < target:\n            left += 1\n        else:\n            right -= 1\n    return None\n\nprint(two_sum_sorted([2, 7, 11, 15], 18))  # (1, 2)",
      "ソート済み配列の単調性を利用して両端からポインタを狭めることで、追加ハッシュ表なし(空間O(1))かつO(n)で合計一致ペアを探します。",
      "Finds a target sum pair in a sorted array in O(n) time and O(1) space using converging left/right pointers."
    ],
    "backtracking": [
      "python",
      "def subsets_with_sum(nums: list[int], target: int) -> list[list[int]]:\n    results: list[list[int]] = []\n    nums.sort()\n\n    def backtrack(start: int, remain: int, path: list[int]) -> None:\n        if remain == 0:\n            results.append(path.copy()); return\n        for i in range(start, len(nums)):\n            if nums[i] > remain:\n                break  # ソート済みなので以降の枝を刈り込み(Pruning)\n            path.append(nums[i])\n            backtrack(i + 1, remain - nums[i], path)\n            path.pop()  # 状態を元に戻す\n\n    backtrack(0, target, [])\n    return results\n\nprint(subsets_with_sum([2, 3, 5, 7], 7))  # [[2, 5], [7]]",
      "候補を選んで再帰し、不適なら枝刈りして直前の状態をpopで巻き戻すバックトラッキング探索の基本テンプレートです。",
      "Backtracking subset-sum solver demonstrating choose-explore-unchoose state restoration and sorted branch pruning."
    ],
    "union-find": [
      "python",
      "class UnionFind:\n    def __init__(self, n: int):\n        self.parent = list(range(n))\n        self.rank = [0] * n\n\n    def find(self, x: int) -> int:\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])  # 経路圧縮\n        return self.parent[x]\n\n    def union(self, a: int, b: int) -> bool:\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb: return False\n        if self.rank[ra] < self.rank[rb]: ra, rb = rb, ra\n        self.parent[rb] = ra\n        if self.rank[ra] == self.rank[rb]: self.rank[ra] += 1\n        return True\n\nuf = UnionFind(4)\nuf.union(0, 1); uf.union(1, 2)\nprint(\"0 & 2 connected:\", uf.find(0) == uf.find(2), \"| 0 & 3:\", uf.find(0) == uf.find(3))",
      "経路圧縮とランク併合を備えたUnion-Find(素集合データ構造)です。連結成分の統合・同グループ判定をほぼ定数時間O(α(n))で行えます。",
      "Disjoint Set Union with path compression and union-by-rank for nearly O(1) amortized connectivity queries."
    ],
    "java-record": [
      "java",
      "import java.math.BigDecimal;\n\npublic record Money(BigDecimal amount, String currency) {\n    // コンパクトコンストラクタで不変条件を強制\n    public Money {\n        if (amount == null || amount.signum() < 0) {\n            throw new IllegalArgumentException(\"amount must be >= 0\");\n        }\n        if (currency == null || currency.length() != 3) {\n            throw new IllegalArgumentException(\"ISO 4217 currency code required\");\n        }\n    }\n\n    public Money add(Money other) {\n        if (!currency.equals(other.currency)) throw new IllegalArgumentException(\"Currency mismatch\");\n        return new Money(amount.add(other.amount), currency);\n    }\n}",
      "equals/hashCode/toStringを自動生成するJava Recordにコンパクトコンストラクタで不変条件検証を組み込んだ値オブジェクト実装です。",
      "Immutable Java record value object enforcing invariants inside a compact constructor with automatic equals/hashCode/toString."
    ],
    "java-sealed-class": [
      "java",
      "public sealed interface PaymentResult permits PaymentResult.Approved, PaymentResult.Declined, PaymentResult.Pending {\n    record Approved(String txId) implements PaymentResult {}\n    record Declined(String reason) implements PaymentResult {}\n    record Pending(int retryAfterSec) implements PaymentResult {}\n\n    static String describe(PaymentResult r) {\n        // permitsで全サブタイプが閉じているため default 分岐不要で網羅性チェックされる\n        return switch (r) {\n            case Approved(var txId) -> \"Paid: \" + txId;\n            case Declined(var reason) -> \"Failed: \" + reason;\n            case Pending(var sec) -> \"Retry in \" + sec + \"s\";\n        };\n    }\n}",
      "sealed interfaceで継承先を明示制限(permits)することで、switch式にdefaultを書かずコンパイラに全ケース網羅を検証させます。",
      "Restricts type hierarchy with a sealed interface so the compiler enforces exhaustive pattern matching without a default branch."
    ],
    "java-pattern-matching": [
      "java",
      "sealed interface Event permits HttpEvent, TimeoutEvent {}\nrecord HttpEvent(int status, String path) implements Event {}\nrecord TimeoutEvent(long millis) implements Event {}\n\nstatic String classify(Event event) {\n    // レコード分解パターン + when ガード句 (Java 21+)\n    return switch (event) {\n        case HttpEvent(int s, String p) when s >= 500 -> \"SERVER_ERROR on \" + p;\n        case HttpEvent(int s, String p) when s >= 400 -> \"CLIENT_ERROR \" + s + \" on \" + p;\n        case HttpEvent(int s, _) -> \"OK \" + s;\n        case TimeoutEvent(long ms) when ms > 5000 -> \"CRITICAL_TIMEOUT\";\n        case TimeoutEvent(long ms) -> \"TRANSIENT_TIMEOUT \" + ms + \"ms\";\n    };\n}",
      "Java 21以降のレコードパターン分解、無名パターン(_)、whenガード条件を組み合わせた宣言的な分岐処理の例です。",
      "Combines Java record deconstruction patterns, unnamed patterns (_), and guarded when clauses in a switch expression."
    ],
    "java-stream-api": [
      "java",
      "import java.util.*;\nimport java.util.stream.Collectors;\n\nrecord Sale(String region, int amount) {}\n\nList<Sale> sales = List.of(\n    new Sale(\"JP\", 5000), new Sale(\"US\", 8000), new Sale(\"JP\", 7000)\n);\n\nMap<String, Integer> totalByRegion = sales.stream()\n    .filter(s -> s.amount() > 0)\n    .collect(Collectors.groupingBy(Sale::region, Collectors.summingInt(Sale::amount)));\n// => {JP=12000, US=8000}",
      "Java Stream APIのfilterとCollectors.groupingBy/summingIntにより、ミュータブルなループ集計を宣言的パイプラインへ置き換えます。",
      "Aggregates sales totals per region declaratively using Java Stream filtering and Collectors.groupingBy + summingInt."
    ],
    "java-optional": [
      "java",
      "import java.util.Optional;\n\nrecord User(String id, String email) {}\n\nString normalizeEmail(User nullableUser) {\n    // Optional.get() を使わず map / filter / orElse で安全にフォールバック\n    return Optional.ofNullable(nullableUser)\n        .map(User::email)\n        .map(String::trim)\n        .filter(e -> e.contains(\"@\"))\n        .map(String::toLowerCase)\n        .orElse(\"unknown@example.com\");\n}",
      "isPresent()+get()のアンチパターンを避け、ofNullable/map/filter/orElseチェーンでnull安全な変換パイプラインを組むJava Optional例です。",
      "Safely transforms a nullable value using Optional.ofNullable, map, filter, and orElse without unsafe .get() calls."
    ],
    "functional-interface": [
      "java",
      "import java.util.function.Predicate;\n\n@FunctionalInterface\ninterface AuditRule<T> {\n    boolean test(T value);\n\n    default AuditRule<T> and(AuditRule<T> other) {\n        return v -> this.test(v) && other.test(v);\n    }\n}\n\nPredicate<String> nonBlank = s -> s != null && !s.isBlank();\nPredicate<String> strongLen = s -> s.length() >= 12;\nPredicate<String> validSecret = nonBlank.and(strongLen);",
      "@FunctionalInterfaceで単一抽象メソッド契約を明示し、ラムダ式とPredicate.and()による検証ルール合成を実現する例です。",
      "Defines a @FunctionalInterface contract and composes validation predicates cleanly using lambda expressions."
    ],
    "try-with-resources": [
      "java",
      "import java.io.*;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.*;\n\nlong countLines(Path path) throws IOException {\n    // 宣言と逆順で自動 close() され、例外発生時も suppressed として保持される\n    try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8)) {\n        return reader.lines().count();\n    }\n}",
      "AutoCloseableなリソースをブロック終了時に確実にクローズし、close()時の例外で本体の例外を握りつぶさないtry-with-resourcesの標準形です。",
      "Automatically closes AutoCloseable resources in reverse order while preserving primary exceptions via suppressed exceptions."
    ],
    "comparable-comparator": [
      "java",
      "import java.util.*;\n\nrecord Issue(int priority, String createdAt, String title) {}\n\nList<Issue> issues = new ArrayList<>(List.of(\n    new Issue(2, \"2026-01-02\", \"UI glitch\"),\n    new Issue(1, \"2026-01-03\", \"DB lock\"),\n    new Issue(1, \"2026-01-01\", \"Auth timeout\")\n));\n\n// 優先度昇順 -> 同じ優先度なら作成日時降順 (複数条件の安全な合成)\nissues.sort(Comparator.comparingInt(Issue::priority)\n    .thenComparing(Issue::createdAt, Comparator.reverseOrder()));",
      "引き算(a - b)による整数オーバーフローを避け、Comparator.comparingIntとthenComparingで複数キーのソート順を安全に定義します。",
      "Chains multi-key sorting safely with Comparator.comparingInt and thenComparing without integer subtraction overflow bugs."
    ],
    "java-enum": [
      "java",
      "public enum OrderStatus {\n    DRAFT { public boolean canTransitionTo(OrderStatus next) { return next == PAID || next == CANCELED; } },\n    PAID  { public boolean canTransitionTo(OrderStatus next) { return next == SHIPPED || next == REFUNDED; } },\n    SHIPPED  { public boolean canTransitionTo(OrderStatus next) { return false; } },\n    CANCELED { public boolean canTransitionTo(OrderStatus next) { return false; } },\n    REFUNDED { public boolean canTransitionTo(OrderStatus next) { return false; } };\n\n    public abstract boolean canTransitionTo(OrderStatus next);\n}",
      "Java Enumの定数固有メソッド実装により、各ステータスが許可する遷移先ルールを型安全に閉じ込めたステート定義です。",
      "Encapsulates valid order state transitions directly inside a Java enum using constant-specific abstract methods."
    ],
    "java-reflection": [
      "java",
      "import java.lang.annotation.*;\nimport java.lang.reflect.Method;\n\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\n@interface HealthProbe { String name(); }\n\nclass Probes {\n    @HealthProbe(name = \"db\") boolean checkDb() { return true; }\n}\n\n// 実行時に @HealthProbe が付いたメソッドを探索して呼び出す\nfor (Method m : Probes.class.getDeclaredMethods()) {\n    HealthProbe ann = m.getAnnotation(HealthProbe.class);\n    if (ann != null) {\n        System.out.println(ann.name() + \" -> \" + m.invoke(new Probes()));\n    }\n}",
      "実行時保持(@Retention(RUNTIME))のカスタムアノテーションをリフレクションAPIで検出し、DIやテストランナーの仕組みを再現します。",
      "Discovers and invokes methods annotated with a runtime custom annotation via Java Reflection, mirroring DI/test frameworks."
    ],
    "java-string-pool": [
      "java",
      "String a = \"java\";\nString b = \"ja\" + \"va\";      // コンパイル時定数結合 -> String Pool の同一参照\nString c = new String(\"java\"); // ヒープに新規インスタンス生成\n\nSystem.out.println(a == b);        // true  (同一プール参照)\nSystem.out.println(a == c);        // false (別インスタンス)\nSystem.out.println(a.equals(c));   // true  (文字列の内容比較は必ず equals)\nSystem.out.println(a == c.intern()); // true",
      "String定数プールによるリテラル共有とnew String()の参照差異を示し、文字列比較に==ではなくequals()を使うべき理由を確認できます。",
      "Illustrates String Constant Pool interning vs heap allocation, proving why content equality must always use .equals()."
    ],
    "java-virtual-threads": [
      "java",
      "import java.time.Duration;\nimport java.util.concurrent.Executors;\nimport java.util.stream.IntStream;\n\n// Java 21+ 仮想スレッド: I/O待機時にキャリアスレッドを解放し数千タスクを軽量処理\ntry (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n    IntStream.range(0, 1_000).forEach(i -> executor.submit(() -> {\n        Thread.sleep(Duration.ofMillis(50)); // ブロッキング呼び出しでもOSスレッドを占有しない\n        return i;\n    }));\n} // try-with-resources 終了時に全仮想スレッドの完了を自動待機",
      "Executors.newVirtualThreadPerTaskExecutor()でI/Oブロッキング処理を数千並列実行してもOSスレッドを枯渇させないJava仮想スレッドの実例です。",
      "Launches 1,000 concurrent blocking tasks on Java Virtual Threads without tying up OS carrier threads."
    ],
    "structured-concurrency": [
      "java",
      "import java.util.concurrent.StructuredTaskScope;\n\n// 複数サブタスクのライフサイクルを1つのtryスコープに縛り、片方が失敗したら他方を自動キャンセル\nrecord Dashboard(String user, int orderCount) {}\n\nDashboard loadDashboard(String uid) throws Exception {\n    try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {\n        var userTask  = scope.fork(() -> fetchUser(uid));\n        var orderTask = scope.fork(() -> countOrders(uid));\n        scope.join().throwIfFailed();\n        return new Dashboard(userTask.get(), orderTask.get());\n    }\n}",
      "StructuredTaskScopeにより並列サブタスクの開始・失敗時キャンセル・完了待機を字句スコープに閉じ込め、孤立スレッドリークを防ぎます。",
      "Coordinates parallel subtasks inside a lexical StructuredTaskScope so failures immediately cancel siblings and prevent leaked threads."
    ],
    "java-scoped-values": [
      "java",
      "import java.lang.ScopedValue;\n\n// ThreadLocalより軽量・不変で仮想スレッド向けの文脈伝播 (Java 25 正式化)\nstatic final ScopedValue<String> REQUEST_ID = ScopedValue.newInstance();\n\nvoid handleRequest(String reqId) {\n    ScopedValue.where(REQUEST_ID, reqId).run(() -> {\n        auditLog(\"processing order\");\n    }); // スコープ終了と同時に自動バインド解除(メモリリークなし)\n}\n\nvoid auditLog(String msg) {\n    System.out.println(\"[\" + REQUEST_ID.get() + \"] \" + msg);\n}",
      "ScopedValueはThreadLocalと異なり不変かつスコープ限定で自動解放されるため、大量の仮想スレッドでも安全にリクエストID等を伝播できます。",
      "Binds an immutable request context with Java ScopedValue, automatically unbinding when the dynamic scope exits."
    ],
    "java-gc-tuning": [
      "bash",
      "# 低レイテンシ向け: 世代別ZGC (サブミリ秒停止) + GCログ出力\njava -Xms2g -Xmx2g \\\n  -XX:+UseZGC \\\n  -Xlog:gc*:file=/var/log/app/gc.log:time,uptime,level,tags:filecount=5,filesize=20M \\\n  -jar /opt/app/service.jar\n\n# スループット重視向け: G1GC で最大停止時間目標を100msに設定\n# java -Xms2g -Xmx2g -XX:+UseG1GC -XX:MaxGCPauseMillis=100 -jar /opt/app/service.jar",
      "ヒープ初期/最大サイズ固定(-Xms/-Xmx)、世代別ZGCとG1GCの選択、ローテーション付きGCログ(-Xlog:gc*)の基本JVMチューニング例です。",
      "Configures JVM heap bounds, Generational ZGC vs G1GC pause targets, and rotating unified GC logging (-Xlog:gc*)."
    ],
    "completable-future": [
      "java",
      "import java.util.concurrent.*;\n\nCompletableFuture<Integer> priceFuture = CompletableFuture.supplyAsync(() -> 4800);\nCompletableFuture<Integer> shippingFuture = CompletableFuture.supplyAsync(() -> 500);\n\n// 2つの非同期処理を並列実行して結合し、タイムアウトとフォールバックを設定\nint total = priceFuture\n    .thenCombine(shippingFuture, Integer::sum)\n    .orTimeout(2, TimeUnit.SECONDS)\n    .exceptionally(ex -> -1)\n    .join();",
      "CompletableFutureのthenCombineで複数の非同期I/O結果を合成し、orTimeoutとexceptionallyで障害時フォールバックを宣言的に記述します。",
      "Combines two async computations with CompletableFuture.thenCombine while enforcing timeouts and fallback error handling."
    ],
    "concurrent-hashmap": [
      "java",
      "import java.util.concurrent.ConcurrentHashMap;\nimport java.util.concurrent.atomic.LongAdder;\n\n// 誤り: if (!map.containsKey(k)) map.put(k, ...) はチェックと更新の間で競合する\n// 正解: computeIfAbsent / merge でキー単位のアトミック更新を行う\nConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();\n\nvoid recordHit(String endpoint) {\n    hits.computeIfAbsent(endpoint, k -> new LongAdder()).increment();\n}",
      "ConcurrentHashMapのcomputeIfAbsentとLongAdderを組み合わせ、複合操作の競合状態と高並行時のカウンタ競合を同時に回避します。",
      "Avoids check-then-act races with ConcurrentHashMap.computeIfAbsent paired with LongAdder for low-contention counters."
    ],
    "reentrant-lock": [
      "java",
      "import java.util.concurrent.TimeUnit;\nimport java.util.concurrent.locks.ReentrantLock;\n\nclass InventoryLock {\n    private final ReentrantLock lock = new ReentrantLock();\n    private int stock = 10;\n\n    boolean tryReserve(int qty) throws InterruptedException {\n        if (!lock.tryLock(200, TimeUnit.MILLISECONDS)) {\n            return false; // タイムアウトでデッドロックや長時間ハングを回避\n        }\n        try {\n            if (stock < qty) return false;\n            stock -= qty;\n            return true;\n        } finally {\n            lock.unlock(); // 例外発生時も必ず解放\n        }\n    }\n}",
      "synchronizedでは不可能なタイムアウト付きロック取得(tryLock)と、finallyでの確実なunlock()による安全な排他制御パターンです。",
      "Uses ReentrantLock.tryLock with a timeout and guaranteed finally unlock to prevent indefinite thread blocking."
    ],
    "java-volatile": [
      "java",
      "class WorkerLoop implements Runnable {\n    // volatile により他スレッドの書き込みがCPUキャッシュに隠れず即座に可視化される\n    private volatile boolean running = true;\n\n    public void stop() { running = false; }\n\n    @Override\n    public void run() {\n        while (running) {\n            // 定期処理を実行 (※ count++ のような複合操作のアトミック性は保証しない)\n        }\n    }\n}",
      "volatile修飾子でスレッド間のメモリ可視性(happens-before)を保証して停止フラグの反映漏れを防ぎます。複合更新にはAtomic系が必要です。",
      "Guarantees cross-thread visibility of a shutdown flag via volatile while noting it does not make compound operations atomic."
    ],
    "java-nio2": [
      "java",
      "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.*;\n\n// 一時ファイルへ書き込んでから ATOMIC_MOVE で置換し、途中破損ファイルを防ぐ\nPath target = Path.of(\"/tmp/config.json\");\nPath tmp = Files.createTempFile(target.getParent(), \"cfg-\", \".tmp\");\ntry {\n    Files.writeString(tmp, \"{\\\"mode\\\":\\\"prod\\\"}\\n\", StandardCharsets.UTF_8);\n    Files.move(tmp, target, StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);\n} finally {\n    Files.deleteIfExists(tmp);\n}",
      "Java NIO.2のFiles.writeStringとATOMIC_MOVEを組み合わせ、書き込み途中のクラッシュで設定ファイルが半端に壊れる事故を防ぎます。",
      "Writes to a sibling temp file and swaps it into place with Files.move(ATOMIC_MOVE) to prevent partial-write corruption."
    ],
    "java-datetime-api": [
      "java",
      "import java.time.*;\nimport java.time.format.DateTimeFormatter;\n\n// システム時刻はUTCのInstantで保持し、表示層でユーザーTZ(ZoneId)へ変換する\nInstant nowUtc = Instant.now();\nZonedDateTime tokyoTime = nowUtc.atZone(ZoneId.of(\"Asia/Tokyo\"));\nZonedDateTime deadline = tokyoTime.plus(Duration.ofHours(24));\n\nString iso = DateTimeFormatter.ISO_OFFSET_DATE_TIME.format(deadline);\nSystem.out.println(\"UTC=\" + nowUtc + \" | JST+24h=\" + iso);",
      "不変かつスレッド安全なjava.time APIを使い、内部表現のUTC Instantから表示用タイムゾーン(Asia/Tokyo)へ安全に変換する標準パターンです。",
      "Stores timestamps as UTC Instant and converts to Asia/Tokyo ZonedDateTime at presentation boundaries using immutable java.time APIs."
    ],
    "java-switch-expressions": [
      "java",
      "import java.time.DayOfWeek;\n\nstatic int slaResponseHours(DayOfWeek day) {\n    // アロー構文の switch 式: フォールスルーを防ぎ値を直接返す\n    return switch (day) {\n        case MONDAY, TUESDAY, WEDNESDAY, THURSDAY -> 4;\n        case FRIDAY -> {\n            int buffer = 2;\n            yield 4 + buffer; // 複数文ブロックでは yield で値を返す\n        }\n        case SATURDAY, SUNDAY -> 24;\n    };\n}",
      "break忘れによるフォールスルーバグを排除し、全Enumケースの網羅性をコンパイラが検証するJavaのswitch式(アロー構文・yield)です。",
      "Uses Java switch expressions with arrow labels and yield to return values without fall-through bugs and with exhaustiveness checks."
    ],
    "python-venv": [
      "bash",
      "# プロジェクト専用の独立したPython仮想環境を作成して有効化\npython3 -m venv .venv\nsource .venv/bin/activate\n\n# 有効なインタプリタが .venv 配下を指していることを確認してから依存を導入\nwhich python3\npython3 -m pip install --upgrade pip\npython3 -m pip freeze > requirements.lock\ndeactivate",
      "システムPythonを汚さずプロジェクト単位でパッケージバージョンを隔離するvenvの作成・有効化・依存固定(pip freeze)の標準手順です。",
      "Creates and activates an isolated Python virtual environment, verifies interpreter resolution, and freezes locked dependencies."
    ],
    "python-context-manager": [
      "python",
      "from contextlib import contextmanager\nimport time\n\n@contextmanager\ndef transaction_scope(name: str):\n    start = time.perf_counter()\n    print(f\"BEGIN {name}\")\n    try:\n        yield\n        print(f\"COMMIT {name}\")\n    except Exception:\n        print(f\"ROLLBACK {name}\")\n        raise\n    finally:\n        print(f\"END {name} ({(time.perf_counter() - start)*1000:.2f} ms)\")\n\nwith transaction_scope(\"create-order\"):\n    pass",
      "@contextmanagerとtry/except/finallyにより、正常時はCOMMIT・例外時はROLLBACKと後処理をwithブロックで確実に実行します。",
      "Builds a transactional context manager ensuring COMMIT on success, ROLLBACK on error, and timing cleanup in finally."
    ],
    "python-dunder-methods": [
      "python",
      "class SemVer:\n    def __init__(self, major: int, minor: int, patch: int):\n        self._tuple = (major, minor, patch)\n\n    def __repr__(self) -> str:\n        return f\"SemVer{self._tuple}\"\n\n    def __eq__(self, other: object) -> bool:\n        return isinstance(other, SemVer) and self._tuple == other._tuple\n\n    def __lt__(self, other: \"SemVer\") -> bool:\n        return self._tuple < other._tuple\n\nversions = [SemVer(2, 0, 0), SemVer(1, 10, 0), SemVer(1, 2, 0)]\nprint(sorted(versions))  # [SemVer(1, 2, 0), SemVer(1, 10, 0), SemVer(2, 0, 0)]",
      "__repr__・__eq__・__lt__の特殊メソッドを実装することで、独自クラスがPython組み込みのsorted()や比較演算子と自然に統合されます。",
      "Implements __repr__, __eq__, and __lt__ dunder methods so custom SemVer objects work seamlessly with Python's sorted() and comparisons."
    ],
    "python-mro": [
      "python",
      "class Base:\n    def process(self) -> list[str]:\n        return [\"Base\"]\n\nclass AuthMixin(Base):\n    def process(self) -> list[str]:\n        return [\"Auth\"] + super().process()\n\nclass AuditMixin(Base):\n    def process(self) -> list[str]:\n        return [\"Audit\"] + super().process()\n\nclass Endpoint(AuthMixin, AuditMixin):\n    pass\n\nprint(\"MRO:\", [c.__name__ for c in Endpoint.__mro__])\nprint(\"Call chain:\", Endpoint().process())  # ['Auth', 'Audit', 'Base']",
      "ダイヤモンド継承でC3線形化(MRO)が解決する探索順序を__mro__で確認し、協調的super()によりBaseが重複実行されないことを実証します。",
      "Inspects C3 Method Resolution Order (__mro__) in diamond inheritance and shows cooperative super() executing Base only once."
    ],
    "python-gil": [
      "python",
      "from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor\nimport time\n\ndef cpu_work(n: int) -> int:\n    return sum(i * i for i in range(n))\n\nif __name__ == \"__main__\":\n    inputs = [2_000_000] * 4\n    for Pool in (ThreadPoolExecutor, ProcessPoolExecutor):\n        t0 = time.perf_counter()\n        with Pool(max_workers=4) as ex:\n            list(ex.map(cpu_work, inputs))\n        print(f\"{Pool.__name__}: {(time.perf_counter() - t0):.3f}s\")",
      "CPUバウンド処理でGILによりスレッド並列が伸びない現象と、ProcessPoolExecutorでマルチコア並列化する判断根拠を実測比較できます。",
      "Benchmarks ThreadPoolExecutor vs ProcessPoolExecutor on CPU-bound work to observe CPython's GIL and when to use multiprocessing."
    ],
    "python-type-hints": [
      "python",
      "from typing import Literal, TypedDict\n\nclass ApiResponse(TypedDict):\n    status: Literal[\"ok\", \"error\"]\n    items: list[str]\n    next_cursor: str | None\n\ndef fetch_page(cursor: str | None = None) -> ApiResponse:\n    return {\"status\": \"ok\", \"items\": [\"a\", \"b\"], \"next_cursor\": cursor}\n\nresp = fetch_page(\"cur_02\")\nprint(resp[\"status\"], resp[\"next_cursor\"])",
      "TypedDict・Literal・Union構文(str | None)でJSONペイロードの構造を静的に表現し、mypy/pyrightによる事前型検証を可能にします。",
      "Annotates structured JSON payloads with TypedDict, Literal, and union syntax (str | None) for static type checkers like mypy."
    ],
    "python-dataclass": [
      "python",
      "from dataclasses import dataclass, field\n\n@dataclass(frozen=True, slots=True)\nclass CacheConfig:\n    host: str\n    port: int = 6379\n    tags: tuple[str, ...] = field(default_factory=tuple)\n\n    def __post_init__(self) -> None:\n        if not (1 <= self.port <= 65535):\n            raise ValueError(f\"Invalid port: {self.port}\")\n\ncfg = CacheConfig(\"redis.internal\", tags=(\"primary\",))\nprint(cfg)",
      "frozen=Trueで不変性、slots=Trueでメモリ削減、__post_init__でバリデーションを備えた現代的Python Dataclassの定義例です。",
      "Defines an immutable, memory-efficient dataclass using frozen=True, slots=True, and __post_init__ invariant checks."
    ],
    "python-exception-chaining": [
      "python",
      "import json\n\nclass ConfigLoadError(RuntimeError):\n    pass\n\ndef load_config(raw: str) -> dict:\n    try:\n        return json.loads(raw)\n    except json.JSONDecodeError as exc:\n        # 'from exc' で元の原因例外(__cause__)とトレースバックを保持してドメイン例外へ変換\n        raise ConfigLoadError(\"Invalid JSON configuration\") from exc\n\ntry:\n    load_config(\"{broken\")\nexcept ConfigLoadError as err:\n    print(f\"Error: {err} | Root cause: {type(err.__cause__).__name__}\")",
      "低レベル例外をドメイン例外へラップする際にraise ... from excを使うことで、根本原因(__cause__)のスタックトレースを失わずに伝播します。",
      "Wraps a low-level JSONDecodeError into a domain exception with 'raise ... from exc' to preserve the original __cause__ traceback."
    ],
    "python-walrus-operator": [
      "python",
      "import io\n\nstream = io.StringIO(\"alpha\\nbeta\\ngamma\\n\")\n# 代入式 (:=) で1行読み込みと空文字終了判定を同時に記述\nwhile line := stream.readline():\n    print(\"read:\", line.strip())\n\n# リスト内包表記内で重い関数の2重呼び出しを回避\nraw_inputs = [\"  ok  \", \"   \", \"  ready \"]\ncleaned = [s for item in raw_inputs if (s := item.strip())]\nprint(\"cleaned:\", cleaned)",
      "セイウチ演算子(:=)によりストリーム読み込みループを簡潔化し、内包表記での同じ変換関数の重複呼び出しを防ぎます。",
      "Uses the walrus operator (:=) to streamline streaming read loops and avoid duplicate function calls inside comprehensions."
    ],
    "python-asyncio": [
      "python",
      "import asyncio\n\nasync def fetch_item(sem: asyncio.Semaphore, item_id: int) -> str:\n    async with sem:  # 同時実行数を最大3に制限\n        await asyncio.sleep(0.05)\n        return f\"item-{item_id}\"\n\nasync def main() -> None:\n    sem = asyncio.Semaphore(3)\n    async with asyncio.TaskGroup() as tg:\n        tasks = [tg.create_task(fetch_item(sem, i)) for i in range(6)]\n    print([t.result() for t in tasks])\n\nasyncio.run(main())",
      "Python 3.11+のasyncio.TaskGroupによる構造化並行とSemaphoreによる同時接続数制限を組み合わせた安全な非同期I/O例です。",
      "Combines structured concurrency via asyncio.TaskGroup with asyncio.Semaphore to bound concurrent async I/O operations."
    ],
    "python-descriptors": [
      "python",
      "class BoundedInt:\n    def __init__(self, lo: int, hi: int):\n        self.lo, self.hi = lo, hi\n\n    def __set_name__(self, owner, name: str) -> None:\n        self.attr = f\"_{name}\"\n\n    def __get__(self, obj, objtype=None):\n        return self if obj is None else getattr(obj, self.attr)\n\n    def __set__(self, obj, value: int) -> None:\n        if not (self.lo <= value <= self.hi):\n            raise ValueError(f\"{self.attr[1:]} must be in {self.lo}..{self.hi}\")\n        setattr(obj, self.attr, value)\n\nclass ServerConfig:\n    workers = BoundedInt(1, 64)\n    def __init__(self, workers: int): self.workers = workers\n\ncfg = ServerConfig(8); print(\"workers =\", cfg.workers)",
      "ディスクリプタプロトコル(__set_name__/__get__/__set__)を実装し、複数属性で再利用できる範囲バリデーション機構を構築します。",
      "Implements a reusable validated attribute using Python's descriptor protocol (__set_name__, __get__, __set__)."
    ],
    "python-protocol": [
      "python",
      "from typing import Protocol\n\nclass MetricsSink(Protocol):\n    def increment(self, name: str, value: int = 1) -> None: ...\n\nclass ConsoleMetrics:  # MetricsSinkを明示継承していないが構造が一致\n    def increment(self, name: str, value: int = 1) -> None:\n        print(f\"METRIC {name} +{value}\")\n\ndef record_login(sink: MetricsSink) -> None:\n    sink.increment(\"auth.login.success\")\n\nrecord_login(ConsoleMetrics())",
      "typing.Protocolによる構造的部分型(静的ダックタイピング)を使い、基底クラスの継承を強制せずに疎結合なインターフェース契約を定義します。",
      "Defines a structural typing interface with typing.Protocol so compatible implementations work without explicit inheritance."
    ],
    "python-itertools-functools": [
      "python",
      "from itertools import batched\nfrom functools import partial\n\ndef send_bulk(endpoint: str, items: tuple[int, ...]) -> None:\n    print(f\"POST {endpoint} -> {list(items)}\")\n\n# partialで固定引数を事前束縛し、itertools.batchedで定数サイズ単位に分割送信\npush_orders = partial(send_bulk, \"/api/v1/orders/bulk\")\nfor chunk in batched(range(1, 8), 3):\n    push_orders(chunk)  # [1,2,3], [4,5,6], [7]",
      "itertools.batched(Python 3.12+)によるチャンク分割とfunctools.partialによる引数部分適用を組み合わせたバルクAPI送信パターンです。",
      "Batches items into fixed-size chunks with itertools.batched and binds fixed endpoint arguments with functools.partial."
    ],
    "python-pathlib": [
      "python",
      "from pathlib import Path\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as tmp:\n    base = Path(tmp)\n    src = base / \"logs\" / \"app.log\"\n    src.parent.mkdir(parents=True, exist_ok=True)\n    src.write_text(\"status=200\\n\", encoding=\"utf-8\")\n\n    archive = src.with_suffix(\".bak\")\n    src.rename(archive)\n    print(\"Found:\", [p.name for p in base.rglob(\"*.bak\")])",
      "OS依存の文字列パス結合を避け、pathlib.Pathの/演算子・with_suffix・rglobで読みやすく安全なファイルパス操作を行います。",
      "Uses pathlib.Path operators, mkdir(parents=True), with_suffix, and rglob for portable, readable filesystem operations."
    ],
    "python-match-case": [
      "python",
      "def route_event(event: dict) -> str:\n    match event:\n        case {\"type\": \"http\", \"status\": code} if code >= 500:\n            return f\"page on-call (HTTP {code})\"\n        case {\"type\": \"http\", \"status\": code}:\n            return f\"log normal (HTTP {code})\"\n        case {\"type\": \"deploy\", \"env\": \"prod\", \"version\": ver}:\n            return f\"notify release {ver}\"\n        case _:\n            return \"ignore unknown event\"\n\nprint(route_event({\"type\": \"http\", \"status\": 503}))\nprint(route_event({\"type\": \"deploy\", \"env\": \"prod\", \"version\": \"2.4.0\"}))",
      "Python 3.10+のmatch-case構造的パターンマッチにより、ネスト辞書のキー照合・値束縛・ガード条件(if)を宣言的に分岐します。",
      "Matches structured event dictionaries with variable binding and conditional guards using Python's match-case statement."
    ],
    "singleton-pattern": [
      "java",
      "// Initialization-on-demand holder イディオム: 遅延初期化かつ同期コストなしでスレッド安全\npublic final class AppMetricsRegistry {\n    private AppMetricsRegistry() {}\n\n    private static final class Holder {\n        private static final AppMetricsRegistry INSTANCE = new AppMetricsRegistry();\n    }\n\n    public static AppMetricsRegistry getInstance() {\n        return Holder.INSTANCE;\n    }\n}",
      "JVMのクラス初期化保証を利用したHolderイディオムにより、synchronizedなしでスレッド安全かつ遅延初期化されるSingletonを実装します。",
      "Implements a thread-safe, lazy-initialized Java Singleton via the class-loader-guaranteed Holder idiom without synchronization overhead."
    ],
    "factory-method": [
      "typescript",
      "interface StorageClient { put(key: string, body: string): void; }\n\nclass S3Storage implements StorageClient {\n  put(key: string, body: string) { console.log(\"S3:\", key, body.length); }\n}\nclass LocalStorage implements StorageClient {\n  put(key: string, body: string) { console.log(\"Disk:\", key, body.length); }\n}\n\nfunction createStorage(env: \"prod\" | \"dev\"): StorageClient {\n  return env === \"prod\" ? new S3Storage() : new LocalStorage();\n}\n\nconst client = createStorage(\"dev\");\nclient.put(\"report.csv\", \"a,b\\n1,2\");",
      "生成ロジックをファクトリ関数へ集約することで、呼び出し側を具象クラス(S3Storage/LocalStorage)から切り離します。",
      "Centralizes object instantiation in a factory function so callers depend only on the StorageClient interface."
    ],
    "builder-pattern": [
      "java",
      "import java.time.Duration;\n\npublic final class HttpClientConfig {\n    public final String baseUrl;\n    public final Duration timeout;\n    public final int maxRetries;\n\n    private HttpClientConfig(Builder b) {\n        this.baseUrl = b.baseUrl;\n        this.timeout = b.timeout;\n        this.maxRetries = b.maxRetries;\n    }\n\n    public static final class Builder {\n        private final String baseUrl;\n        private Duration timeout = Duration.ofSeconds(5);\n        private int maxRetries = 2;\n\n        public Builder(String baseUrl) { this.baseUrl = baseUrl; }\n        public Builder timeout(Duration d) { this.timeout = d; return this; }\n        public Builder maxRetries(int n) { this.maxRetries = n; return this; }\n        public HttpClientConfig build() {\n            if (maxRetries < 0) throw new IllegalStateException(\"maxRetries >= 0\");\n            return new HttpClientConfig(this);\n        }\n    }\n}",
      "必須引数と多数の任意オプションを持つ不変オブジェクトを、可読性の高いメソッドチェーンとbuild()時検証で安全に構築するBuilder例です。",
      "Constructs an immutable configuration object cleanly with required params, optional fluent setters, and build-time validation."
    ],
    "adapter-pattern": [
      "typescript",
      "// 既存レガシーSDK(インターフェース不一致)\nclass LegacyMailer {\n  sendMail(toAddr: string, subjectLine: string, textBody: string) {\n    console.log(`[Legacy] to=${toAddr} subj=${subjectLine} len=${textBody.length}`);\n  }\n}\n\n// アプリが期待する新しい統一インターフェース\ninterface NotificationPort { notify(userEmail: string, message: string): void; }\n\nclass LegacyMailerAdapter implements NotificationPort {\n  constructor(private readonly legacy: LegacyMailer) {}\n  notify(userEmail: string, message: string): void {\n    this.legacy.sendMail(userEmail, \"System Alert\", message);\n  }\n}\n\nconst port: NotificationPort = new LegacyMailerAdapter(new LegacyMailer());\nport.notify(\"ops@example.com\", \"Queue depth exceeded threshold\");",
      "変更できないレガシーSDKをAdapterクラスで包み、アプリケーション側が依存する新インターフェースへ安全に橋渡しする実装例です。",
      "Wraps an incompatible legacy mailer behind an Adapter conforming to the application's modern NotificationPort interface."
    ],
    "proxy-pattern": [
      "javascript",
      "function withReadCache(fetcher) {\n  const cache = new Map();\n  return new Proxy(fetcher, {\n    apply(target, thisArg, args) {\n      const key = JSON.stringify(args);\n      if (cache.has(key)) return cache.get(key);\n      const result = Reflect.apply(target, thisArg, args);\n      cache.set(key, result);\n      return result;\n    }\n  });\n}\n\nlet calls = 0;\nconst fetchUser = withReadCache((id) => { calls++; return { id, name: \"User-\" + id }; });\nconsole.log(fetchUser(7), fetchUser(7), \"actual calls:\", calls); // actual calls: 1",
      "ES6 Proxyで対象関数の呼び出しを透過的に横取りし、呼び出し元のコードを変えずにキャッシュ制御を追加するProxyパターンの実装です。",
      "Intercepts function calls transparently using a JavaScript Proxy to add read-through caching without altering callers."
    ],
    "observer-pattern": [
      "typescript",
      "type Listener<T> = (payload: T) => void;\n\nclass EventBus<T> {\n  private listeners = new Set<Listener<T>>();\n\n  subscribe(fn: Listener<T>): () => void {\n    this.listeners.add(fn);\n    return () => this.listeners.delete(fn); // 解除関数を返してリーク防止\n  }\n\n  emit(payload: T): void {\n    for (const fn of this.listeners) fn(payload);\n  }\n}\n\nconst orderPaid = new EventBus<{ orderId: string }>();\nconst off = orderPaid.subscribe((e) => console.log(\"Send receipt:\", e.orderId));\norderPaid.emit({ orderId: \"ORD-101\" });\noff();",
      "発行側と購読側を疎結合にし、subscribeの戻り値として解除関数(unsubscribe)を返すことでメモリリークを防ぐObserverパターン実装です。",
      "Decouples publishers from subscribers with a typed EventBus that returns an unsubscribe handle to avoid listener leaks."
    ],
    "strategy-pattern": [
      "python",
      "from typing import Callable\n\nPricingStrategy = Callable[[int], int]\n\ndef standard_price(yen: int) -> int: return yen\ndef member_discount(yen: int) -> int: return int(yen * 0.9)\ndef bulk_discount(yen: int) -> int: return yen - 500 if yen >= 5000 else yen\n\ndef checkout(subtotal: int, strategy: PricingStrategy) -> int:\n    return strategy(subtotal)\n\nprint(checkout(6000, member_discount))  # 5400\nprint(checkout(6000, bulk_discount))    # 5500",
      "条件分岐(if/elif)を増やさず計算アルゴリズムを関数オブジェクトとして外部から差し替え可能にするStrategyパターンのPython実装です。",
      "Injects interchangeable pricing algorithms as first-class functions instead of branching with growing if/elif chains."
    ],
    "command-pattern": [
      "typescript",
      "interface Command { execute(): void; undo(): void; }\n\nclass Counter { value = 0; }\nclass AddCommand implements Command {\n  constructor(private counter: Counter, private delta: number) {}\n  execute() { this.counter.value += this.delta; }\n  undo() { this.counter.value -= this.delta; }\n}\n\nconst c = new Counter();\nconst history: Command[] = [];\nconst run = (cmd: Command) => { cmd.execute(); history.push(cmd); };\n\nrun(new AddCommand(c, 10));\nrun(new AddCommand(c, 5));\nhistory.pop()?.undo();\nconsole.log(\"After undo:\", c.value); // 10",
      "操作自体をexecute()/undo()を持つオブジェクトとして表現し、履歴スタックによるUndo機能やキュー実行を可能にするCommandパターンです。",
      "Encapsulates mutations as Command objects with execute() and undo() methods to support reversible history stacks."
    ],
    "dependency-inversion": [
      "typescript",
      "// 高水準モジュール(ビジネスロジック)は低水準の時刻実装ではなく抽象(Clock)に依存する\ninterface Clock { now(): Date; }\n\nclass TokenValidator {\n  constructor(private readonly clock: Clock) {}\n  isExpired(expiresAt: Date): boolean {\n    return this.clock.now().getTime() >= expiresAt.getTime();\n  }\n}\n\n// テスト時は固定時刻のフェイクClockを注入して決定論的に検証可能\nconst fixedClock: Clock = { now: () => new Date(\"2026-06-01T00:00:00Z\") };\nconst validator = new TokenValidator(fixedClock);\nconsole.log(validator.isExpired(new Date(\"2026-05-31T23:59:59Z\"))); // true",
      "現在時刻取得(new Date())への直接依存をClockインターフェースへ逆転させ、テスト時に任意時刻を決定論的に検証できるDIP実践例です。",
      "Inverts dependency on system time behind a Clock interface so expiration logic is deterministically unit-testable."
    ],
    "thread-pool": [
      "java",
      "import java.util.concurrent.*;\n\n// 有界キュー + CallerRunsPolicy により無制限キュー膨張(OOM)を防ぎ背圧をかける\nThreadPoolExecutor pool = new ThreadPoolExecutor(\n    4, 8,\n    60L, TimeUnit.SECONDS,\n    new ArrayBlockingQueue<>(100),\n    new ThreadPoolExecutor.CallerRunsPolicy()\n);\ntry {\n    Future<String> res = pool.submit(() -> \"handled on \" + Thread.currentThread().getName());\n    System.out.println(res.get());\n} finally {\n    pool.shutdown();\n}",
      "無制限キューによるOOMを避け、有界ArrayBlockingQueueとCallerRunsPolicyで過負荷時に呼び出し元へ自然な背圧をかけるスレッドプール構成です。",
      "Configures a bounded ThreadPoolExecutor with ArrayBlockingQueue and CallerRunsPolicy backpressure to prevent unbounded queue OOM."
    ],
    "lock-free-cas": [
      "java",
      "import java.util.concurrent.atomic.AtomicInteger;\n\nclass LockFreeMaxTracker {\n    private final AtomicInteger max = new AtomicInteger(Integer.MIN_VALUE);\n\n    // CAS (Compare-And-Swap) ループでロックを取得せず最大値を安全に更新\n    public void observe(int candidate) {\n        int current;\n        do {\n            current = max.get();\n            if (candidate <= current) return;\n        } while (!max.compareAndSet(current, candidate));\n    }\n\n    public int getMax() { return max.get(); }\n}",
      "ミューテックスを使わずCPUのCAS命令(compareAndSet)の再試行ループで共有最大値をスレッド安全に更新するロックフリー実装です。",
      "Updates a shared maximum lock-free using an AtomicInteger compareAndSet retry loop."
    ],
    "race-condition": [
      "python",
      "import threading, time\n\n# 共有残高のチェックと減算(check-then-act)をロックで保護し二重出金を防止\nbalance = 100\nlock = threading.Lock()\n\ndef withdraw(amount: int) -> bool:\n    global balance\n    with lock:\n        if balance < amount:\n            return False\n        time.sleep(0.01)  # レース再現用の遅延があってもロック内で安全\n        balance -= amount\n        return True\n\nresults = []\nthreads = [threading.Thread(target=lambda: results.append(withdraw(80))) for _ in range(2)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(\"Results:\", results, \"Remaining balance:\", balance)  # 1件のみ成功, 残高20",
      "残高確認と引き落としの間のレースコンディション(TOCTOU)を防ぎ、同時出金リクエストで残高が負になるバグを排他制御で解消します。",
      "Eliminates a check-then-act (TOCTOU) withdrawal race condition so concurrent requests cannot overdraw a shared balance."
    ],
    "rust-ownership-borrow": [
      "rust",
      "fn summarize(text: &String) -> usize {\n    text.len() // 不変借用(&String): 所有権を奪わずに読み取る\n}\n\nfn append_tag(text: &mut String) {\n    text.push_str(\" [verified]\"); // 可変借用(&mut String): 同時に1つだけ許可\n}\n\nfn main() {\n    let mut msg = String::from(\"payload\");\n    let len = summarize(&msg);      // 借用後に不変参照の寿命が終了\n    append_tag(&mut msg);           // 競合する参照がないため安全に可変借用可能\n    println!(\"{msg} (orig len={len})\");\n}",
      "Rustの所有権・不変借用(&T)・排他的な可変借用(&mut T)により、GCなしでコンパイル時にデータ競合とダングリングポインタを防ぎます。",
      "Demonstrates Rust's borrow checker rules: shared immutable borrows (&T) vs exclusive mutable borrows (&mut T) verified at compile time."
    ],
    "go-goroutine-channel": [
      "go",
      "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tjobs := make(chan int, 5)\n\tresults := make(chan int, 5)\n\tvar wg sync.WaitGroup\n\n\t// 3つのワーカーゴルーチンを起動\n\tfor w := 1; w <= 3; w++ {\n\t\twg.Add(1)\n\t\tgo func() {\n\t\t\tdefer wg.Done()\n\t\t\tfor j := range jobs {\n\t\t\t\tresults <- j * j\n\t\t\t}\n\t\t}()\n\t}\n\n\tfor j := 1; j <= 5; j++ { jobs <- j }\n\tclose(jobs) // 終了通知: range ループが安全に抜ける\n\twg.Wait()\n\tclose(results)\n\tfor r := range results { fmt.Println(r) }\n}",
      "Goのゴルーチン・チャネル・sync.WaitGroup・close()によるファンアウトワーカープール実装です。共有メモリをロックせず通信で同期します。",
      "Implements a Go worker pool with goroutines, buffered channels, close() signaling, and sync.WaitGroup coordination."
    ],
    "typescript-utility-types": [
      "typescript",
      "interface User {\n  id: string;\n  email: string;\n  passwordHash: string;\n  role: \"admin\" | \"member\";\n}\n\n// 機密フィールドを除外したAPI公開型・部分更新型・ロール別マップを既存型から派生\ntype PublicUser = Omit<User, \"passwordHash\">;\ntype UserPatch = Partial<Pick<User, \"email\" | \"role\">>;\ntype RoleQuota = Record<User[\"role\"], number>;\n\nconst quota: RoleQuota = { admin: 1000, member: 100 };\nconst patch: UserPatch = { role: \"admin\" };",
      "Omit・Pick・Partial・Recordで既存モデルからAPI公開型やパッチ型を自動派生させ、型の二重定義とドリフトを防ぎます。",
      "Derives public DTOs, patch payloads, and lookup maps from a single source User type using Omit, Pick, Partial, and Record."
    ],
    "parameterized-sql-coding": [
      "python",
      "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE users (id INT, username TEXT)\")\nconn.execute(\"INSERT INTO users VALUES (1, 'alice')\")\n\n# 攻撃入力でもプレースホルダ(?)経由ならSQL構文ではなく単なる文字列リテラルとして扱われる\nuntrusted_input = \"' OR '1'='1\"\nrows = conn.execute(\n    \"SELECT id, username FROM users WHERE username = ?\",\n    (untrusted_input,),\n).fetchall()\nprint(\"Matched rows (safe=0):\", len(rows))",
      "SQL文とパラメータ値をバインド分離するプレースホルダ(?)を使い、典型的なSQLインジェクション入力(' OR '1'='1)を完全に無害化します。",
      "Uses SQLite parameterized queries (?) so SQL injection payloads are treated strictly as literal data, returning zero rows."
    ],
    "finite-state-machine": [
      "typescript",
      "type State = \"idle\" | \"running\" | \"failed\" | \"done\";\ntype Event = \"START\" | \"FAIL\" | \"SUCCEED\" | \"RETRY\";\n\nconst transitions: Record<State, Partial<Record<Event, State>>> = {\n  idle: { START: \"running\" },\n  running: { SUCCEED: \"done\", FAIL: \"failed\" },\n  failed: { RETRY: \"running\" },\n  done: {}\n};\n\nfunction step(state: State, event: Event): State {\n  const next = transitions[state][event];\n  if (!next) throw new Error(`Illegal transition: ${state} + ${event}`);\n  return next;\n}\n\nlet s: State = step(\"idle\", \"START\");\ns = step(s, \"SUCCEED\");\nconsole.log(\"Final state:\", s);",
      "状態遷移表を明示的に定義して不正な状態遷移を即座に例外検出する有限状態機械(FSM)実装です。フラグ変数の組み合わせ爆発を防ぎます。",
      "Enforces valid workflow transitions via an explicit Finite State Machine table, rejecting illegal state+event pairs immediately."
    ],
    "bloom-filter": [
      "python",
      "import hashlib\n\nclass BloomFilter:\n    def __init__(self, size: int = 128, hashes: int = 3):\n        self.size, self.hashes = size, hashes\n        self.bits = bytearray(size)\n\n    def _positions(self, item: str) -> list[int]:\n        return [\n            int(hashlib.sha256(f\"{i}:{item}\".encode()).hexdigest(), 16) % self.size\n            for i in range(self.hashes)\n        ]\n\n    def add(self, item: str) -> None:\n        for p in self._positions(item): self.bits[p] = 1\n\n    def might_contain(self, item: str) -> bool:\n        return all(self.bits[p] == 1 for p in self._positions(item))\n\nbf = BloomFilter()\nbf.add(\"user:42\")\nprint(\"exists(user:42):\", bf.might_contain(\"user:42\"), \"| exists(user:99):\", bf.might_contain(\"user:99\"))",
      "複数ハッシュでビット配列を立てるブルームフィルタの実装です。「確実に未登録(偽陰性ゼロ)」を極小メモリで高速判定できます。",
      "Implements a probabilistic Bloom Filter with k hashes: zero false negatives in tiny fixed memory, trading a small false-positive rate."
    ],
    "knapsack-problem": [
      "python",
      "def knapsack_01(weights: list[int], values: list[int], capacity: int) -> int:\n    # 1次元DP配列を逆順更新して各アイテムを最大1回だけ選択 (空間O(capacity))\n    dp = [0] * (capacity + 1)\n    for w, v in zip(weights, values):\n        for cap in range(capacity, w - 1, -1):\n            dp[cap] = max(dp[cap], dp[cap - w] + v)\n    return dp[capacity]\n\n# 容量5kgに対し (重さ2,価値3), (重さ3,価値4), (重さ4,価値5) -> 最適値 7 (2kg+3kg)\nprint(\"Max value:\", knapsack_01([2, 3, 4], [3, 4, 5], 5))",
      "0/1ナップサック問題を1次元DP配列の逆順走査で解き、メモリ使用量をO(N×W)からO(W)へ削減しつつ容量制約下の最大価値を求めます。",
      "Solves the 0/1 Knapsack problem with reverse-iterated 1D dynamic programming in O(capacity) space."
    ],
    "html5-semantic-elements": [
      "html",
      "<header>\n  <nav aria-label=\"Main navigation\">\n    <a href=\"/docs\">Docs</a>\n    <a href=\"/status\">Status</a>\n  </nav>\n</header>\n<main>\n  <article>\n    <h1>Zero-Downtime Migrations</h1>\n    <p>Published <time datetime=\"2026-04-12\">April 12, 2026</time></p>\n    <section><h2>Expand and Contract</h2><p>Add new columns before backfilling.</p></section>\n  </article>\n  <aside aria-label=\"Related guides\"><a href=\"/backups\">Backup Checklist</a></aside>\n</main>\n<footer><small>&copy; 2026 Engineering Handbook</small></footer>",
      "divの羅列ではなくheader/nav/main/article/aside/footer/timeを用いることで、スクリーンリーダーのランドマーク移動とSEO構造化を両立します。",
      "Uses semantic HTML5 landmarks (header, nav, main, article, aside, footer, time) for screen-reader navigation and search indexing."
    ],
    "dom": [
      "javascript",
      "function renderNotifications(listEl, items) {\n  // DocumentFragmentにまとめて構築し、DOM挿入時のレイアウト再計算を1回に抑える\n  const frag = document.createDocumentFragment();\n  for (const item of items) {\n    const li = document.createElement(\"li\");\n    // innerHTMLではなくtextContentを使いユーザー入力由来のXSSを防止\n    li.textContent = `[${item.level}] ${item.message}`;\n    frag.appendChild(li);\n  }\n  listEl.replaceChildren(frag);\n}",
      "DocumentFragmentとreplaceChildren()でリフロー回数を最小化し、textContentによる安全なDOM描画でXSSを防ぐ標準パターンです。",
      "Batches DOM insertions with DocumentFragment + replaceChildren() to minimize reflows while using textContent to prevent XSS."
    ],
    "css-box-model": [
      "css",
      "/* border-box に統一すると width に padding と border が含まれ計算が直感的になる */\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n.card {\n  width: 320px;        /* 実描画幅は厳密に 320px (content-box だと 320+40+4 = 364px) */\n  padding: 20px;\n  border: 2px solid #cbd5e1;\n  margin: 16px auto;\n}",
      "box-sizing: border-boxを全要素に適用することで、paddingやborderを追加しても要素幅がはみ出さない予測可能なボックスモデルを実現します。",
      "Applies box-sizing: border-box globally so declared widths include padding and borders, avoiding unexpected layout overflow."
    ],
    "flexbox": [
      "css",
      ".toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n}\n\n.toolbar-search {\n  /* grow=1, shrink=1, basis=240px で余白を伸縮しつつ狭い画面で自動折り返し */\n  flex: 1 1 240px;\n  min-width: 0; /* Flex子要素のテキスト省略(ellipsis)が効くようにする必須指定 */\n}",
      "Flexboxのflex: 1 1 240px・gap・min-width: 0を組み合わせ、メディアクエリなしでも折り返しと縮小が崩れないツールバーを組めます。",
      "Builds a self-wrapping responsive toolbar with flex: 1 1 240px, gap, and min-width: 0 to prevent flex child overflow."
    ],
    "css-grid": [
      "css",
      ".dashboard-grid {\n  display: grid;\n  /* 260px以上の列を画面幅に応じて自動増減させるレスポンシブグリッド */\n  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));\n  gap: 1.25rem;\n}\n\n.dashboard-hero {\n  grid-column: 1 / -1; /* 先頭トラックから末尾トラックまで全幅スパン */\n}",
      "repeat(auto-fit, minmax(min(260px, 100%), 1fr))により、極小画面でも横スクロールを発生させず列数を自動調整するCSS Grid定義です。",
      "Responsive CSS Grid using auto-fit with minmax(min(260px, 100%), 1fr) and a full-width hero span without media queries."
    ],
    "media-query": [
      "css",
      "/* モバイルファースト: 基本スタイルを小画面向けにして幅が広がる条件を上書き */\n.layout { display: grid; grid-template-columns: 1fr; gap: 1rem; }\n\n@media (min-width: 48rem) {\n  .layout { grid-template-columns: 260px 1fr; }\n}\n\n/* OSの「視差効果を減らす」設定を尊重するアクセシビリティ対応 */\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
      "モバイルファーストのブレイクポイント(min-width)と、視覚過敏ユーザー向けのprefers-reduced-motion配慮を組み合わせたメディアクエリ例です。",
      "Combines mobile-first min-width layout breakpoints with a prefers-reduced-motion accessibility override."
    ],
    "css-custom-properties": [
      "css",
      ":root {\n  --surface: #ffffff;\n  --ink: #0f172a;\n  --accent: #2563eb;\n}\n\n[data-theme=\"dark\"] {\n  --surface: #0f172a;\n  --ink: #f8fafc;\n  --accent: #60a5fa;\n}\n\nbody {\n  background: var(--surface, #fff);\n  color: var(--ink, #111);\n}",
      "CSSカスタムプロパティ(--*)を:rootと[data-theme='dark']で切り替えることで、再コンパイルなしに動的テーマ変更を実現できます。",
      "Drives runtime light/dark theming with CSS custom properties (:root + [data-theme='dark']) and safe var() fallbacks."
    ],
    "css-specificity": [
      "css",
      "/* 詳細度 (ID, クラス/属性/擬似クラス, 要素) の比較 */\n#header .nav a { color: crimson; }          /* (1, 1, 1) - 最も強い */\n.nav a.active  { color: navy; }             /* (0, 2, 1) */\n\n/* :where() は引数の詳細度を (0, 0, 0) にゼロ化するため安全に上書き可能 */\n:where(.btn-reset) {\n  padding: 0.5rem 1rem;\n  border: 1px solid currentColor;\n}\n.btn-primary { padding: 0.75rem 1.5rem; }   /* (0, 1, 0) で確実に勝つ */",
      "CSS詳細度(ID/クラス/要素)の優先順位と、:where()で詳細度を0に抑えてベーススタイルの詳細度インフレを防ぐ設計テクニックです。",
      "Compares CSS specificity tuples and demonstrates :where() to keep base reset rules at zero specificity for clean overrides."
    ],
    "shadow-dom": [
      "javascript",
      "const host = document.createElement(\"div\");\nconst shadow = host.attachShadow({ mode: \"open\" });\n\n// Shadow DOM内のスタイルは外部ページへ漏れず、外部CSSの衝突も受けにくい\nshadow.innerHTML = `\n  <style>\n    :host { display: inline-block; font-family: system-ui, sans-serif; }\n    .badge { padding: 2px 8px; border-radius: 999px; background: #1d4ed8; color: #fff; }\n  </style>\n  <span class=\"badge\">Scoped</span>\n`;\ndocument.body.appendChild(host);",
      "attachShadow({ mode: 'open' })によりDOMツリーとCSSスコープをカプセル化し、外部ページとのクラス名衝突を構造的に防ぎます。",
      "Encapsulates component markup and styles inside an open Shadow DOM root so rules neither leak out nor collide with global CSS."
    ],
    "web-components": [
      "javascript",
      "class StatusPill extends HTMLElement {\n  static observedAttributes = [\"state\"];\n\n  connectedCallback() { this.render(); }\n  attributeChangedCallback() { this.render(); }\n\n  render() {\n    const state = this.getAttribute(\"state\") || \"idle\";\n    this.textContent = state.toUpperCase();\n    this.dataset.state = state;\n  }\n}\n\ncustomElements.define(\"status-pill\", StatusPill);\n// HTML利用例: <status-pill state=\"healthy\"></status-pill>",
      "フレームワーク非依存のCustom Elements API(observedAttributes/connectedCallback/customElements.define)で再利用可能UI部品を定義します。",
      "Defines a framework-free custom element using observedAttributes, lifecycle callbacks, and customElements.define."
    ],
    "fetch-api": [
      "javascript",
      "async function fetchJsonWithTimeout(url, timeoutMs = 4000) {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(), timeoutMs);\n  try {\n    const res = await fetch(url, {\n      headers: { Accept: \"application/json\" },\n      signal: controller.signal\n    });\n    // fetchはHTTP 404/500ではrejectされないため res.ok の明示チェックが必須\n    if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);\n    return await res.json();\n  } finally {\n    clearTimeout(timer);\n  }\n}",
      "fetch()がHTTP 4xx/5xxで例外を投げない仕様を踏まえたres.ok検査と、AbortControllerによる確実なタイムアウト中断処理です。",
      "Wraps Fetch API with AbortController timeouts and explicit response.ok checks since fetch only rejects on network errors."
    ],
    "cors": [
      "http",
      "# ブラウザがクロスオリジンPOST送信前に自動発行するプリフライト(OPTIONS)\nOPTIONS /api/orders HTTP/1.1\nHost: api.example.com\nOrigin: https://app.example.com\nAccess-Control-Request-Method: POST\nAccess-Control-Request-Headers: Authorization, Content-Type\n\n# サーバー応答 (Credentials有効時はワイルドカード * 不可、明示オリジン + Vary必須)\nHTTP/1.1 204 No Content\nAccess-Control-Allow-Origin: https://app.example.com\nAccess-Control-Allow-Methods: GET, POST, OPTIONS\nAccess-Control-Allow-Headers: Authorization, Content-Type\nAccess-Control-Allow-Credentials: true\nAccess-Control-Max-Age: 600\nVary: Origin",
      "認証付きクロスオリジン通信におけるプリフライトOPTIONS応答の必須ヘッダーと、Vary: Originおよび明示オリジン指定のルールを示します。",
      "Shows a CORS preflight OPTIONS exchange with credentialed explicit origin matching, Access-Control-Max-Age caching, and Vary: Origin."
    ],
    "http-cookie": [
      "http",
      "HTTP/1.1 200 OK\nContent-Type: application/json\nSet-Cookie: __Host-session=9f8e7d6c5b4a; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=3600\n\n# __Host- プレフィックス: Secure必須・Domain指定不可・Path=/固定でサブドメインからのCookie固定化攻撃を防止\n# HttpOnly: document.cookie からの読み取り禁止 (XSS窃取緩和)\n# SameSite=Lax: クロスサイトPOSTでの自動送信を抑止 (CSRF対策)",
      "__Host-プレフィックス・Secure・HttpOnly・SameSite=Laxを組み合わせ、XSS窃取・CSRF・Cookie固定化を防ぐセキュアなセッションCookie設定です。",
      "Sets a hardened session cookie using the __Host- prefix, Secure, HttpOnly, and SameSite=Lax to defend against XSS and CSRF."
    ],
    "web-storage": [
      "javascript",
      "const PREF_KEY = \"ui:preferences\";\n\nfunction savePreferences(prefs) {\n  try {\n    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));\n  } catch (err) {\n    // プライベートモードや容量超過(QuotaExceededError)へのフォールバック\n    console.warn(\"Storage unavailable:\", err.name);\n  }\n}\n\n// 別タブでの変更をリアルタイム同期する storage イベント\nwindow.addEventListener(\"storage\", (e) => {\n  if (e.key === PREF_KEY && e.newValue) {\n    console.log(\"Synced preferences from another tab:\", JSON.parse(e.newValue));\n  }\n});",
      "localStorageの容量超過例外ハンドリングと、同一オリジンの別タブ間同期を行うstorageイベントの安全な利用例です(機密トークンは保存非推奨)。",
      "Wraps localStorage writes in try/catch for QuotaExceededError and listens to the storage event for cross-tab synchronization."
    ],
    "indexeddb": [
      "javascript",
      "function openNotesDb() {\n  return new Promise((resolve, reject) => {\n    const req = indexedDB.open(\"notes-app\", 1);\n    req.onupgradeneeded = () => {\n      const db = req.result;\n      const store = db.createObjectStore(\"notes\", { keyPath: \"id\" });\n      store.createIndex(\"by_updated\", \"updatedAt\");\n    };\n    req.onsuccess = () => resolve(req.result);\n    req.onerror = () => reject(req.error);\n  });\n}\n\nasync function saveNote(note) {\n  const db = await openNotesDb();\n  const tx = db.transaction(\"notes\", \"readwrite\");\n  tx.objectStore(\"notes\").put(note);\n  return new Promise((res, rej) => { tx.oncomplete = res; tx.onerror = () => rej(tx.error); });\n}",
      "大容量構造化データを非同期トランザクションとインデックス付きでクライアント永続化するIndexedDBの初期化・書き込みパターンです。",
      "Opens an IndexedDB database with an index in onupgradeneeded and performs an atomic readwrite transaction."
    ],
    "service-worker": [
      "javascript",
      "const CACHE_NAME = \"app-static-v3\";\nconst ASSETS = [\"/\", \"/styles.css\", \"/app.js\"];\n\nself.addEventListener(\"install\", (e) => {\n  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));\n});\n\nself.addEventListener(\"activate\", (e) => {\n  e.waitUntil(\n    caches.keys().then((keys) =>\n      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))\n    )\n  );\n});\n\n// Stale-While-Revalidate: キャッシュを即返しつつ裏で最新版へ更新\nself.addEventListener(\"fetch\", (e) => {\n  if (e.request.method !== \"GET\") return;\n  e.respondWith(\n    caches.open(CACHE_NAME).then(async (cache) => {\n      const cached = await cache.match(e.request);\n      const network = fetch(e.request).then((res) => {\n        if (res.ok) cache.put(e.request, res.clone());\n        return res;\n      });\n      return cached || network;\n    })\n  );\n});",
      "Service Workerのinstall時プリキャッシュ・activate時旧キャッシュ破棄・Stale-While-Revalidate戦略を一通り実装したオフライン対応例です。",
      "Implements a Service Worker lifecycle with precaching, old-cache eviction on activate, and stale-while-revalidate fetch handling."
    ],
    "js-event-loop": [
      "javascript",
      "console.log(\"1: sync start\");\n\nsetTimeout(() => console.log(\"4: macrotask (setTimeout)\"), 0);\n\nPromise.resolve().then(() => console.log(\"3: microtask (Promise.then)\"));\n\nconsole.log(\"2: sync end\");\n// 必ず 1 -> 2 -> 3 -> 4 の順で実行される:\n// 同期コールスタック完了後にマイクロタスクキューが空になるまで処理され、次にマクロタスクへ進む",
      "同期処理 -> Promise.then(マイクロタスク) -> setTimeout 0ms(マクロタスク)というJavaScriptイベントループの厳密な実行順序を再現します。",
      "Demonstrates deterministic JS Event Loop ordering: synchronous call stack, then microtask queue drains, then macrotasks."
    ],
    "js-promise": [
      "javascript",
      "async function fetchHealthAll(urls) {\n  // Promise.all は1件失敗で全体失敗するが、allSettled は全件の成功・失敗を取得できる\n  const settled = await Promise.allSettled(\n    urls.map((u) => fetch(u).then((r) => ({ url: u, status: r.status })))\n  );\n  return settled.map((res, i) =>\n    res.status === \"fulfilled\"\n      ? { ok: true, ...res.value }\n      : { ok: false, url: urls[i], error: res.reason.message }\n  );\n}",
      "1件の失敗で全体が中断するPromise.allと異なり、部分障害を許容して全エンドポイントの結果を収集するPromise.allSettledの実践例です。",
      "Uses Promise.allSettled to collect both fulfilled and rejected results across multiple endpoints without short-circuiting."
    ],
    "async-await": [
      "javascript",
      "// 遅い例(直列): awaitをループ内に書くと合計時間が N倍 になる\n// for (const id of ids) results.push(await fetchItem(id));\n\n// 速い例(並列): 独立した非同期処理は先にPromise配列を作ってから Promise.all で一括待機\nasync function loadDashboardData(userId) {\n  const [profile, notifications, billing] = await Promise.all([\n    fetch(`/api/users/${userId}`).then((r) => r.json()),\n    fetch(`/api/users/${userId}/notifications`).then((r) => r.json()),\n    fetch(`/api/users/${userId}/billing`).then((r) => r.json())\n  ]);\n  return { profile, notifications, billing };\n}",
      "互いに依存しない非同期I/Oを逐次awaitしてしまうウォーターフォール遅延を避け、Promise.allで並列実行するasync/awaitの定番改善例です。",
      "Avoids accidental sequential async/await waterfalls by launching independent fetches concurrently with Promise.all."
    ],
    "wai-aria": [
      "html",
      "<button\n  type=\"button\"\n  id=\"faq-btn-1\"\n  aria-expanded=\"false\"\n  aria-controls=\"faq-panel-1\"\n>\n  How is data encrypted?\n</button>\n<div id=\"faq-panel-1\" role=\"region\" aria-labelledby=\"faq-btn-1\" hidden>\n  All payloads use TLS 1.3 in transit and AES-256-GCM at rest.\n</div>\n<!-- 非同期の保存結果などを支援技術へ割り込まず通知するライブリージョン -->\n<p role=\"status\" aria-live=\"polite\" id=\"save-status\"></p>",
      "ネイティブbuttonにaria-expanded/aria-controlsを組み合わせたアコーディオンと、非同期更新を読み上げるaria-live='polite'の標準パターンです。",
      "Pairs a native button with aria-expanded and aria-controls for an accessible disclosure plus an aria-live polite status region."
    ],
    "open-graph": [
      "html",
      "<head>\n  <link rel=\"canonical\" href=\"https://example.com/articles/http3-quic\">\n  <meta property=\"og:type\" content=\"article\">\n  <meta property=\"og:title\" content=\"HTTP/3 & QUIC Deep Dive\">\n  <meta property=\"og:description\" content=\"How QUIC eliminates TCP head-of-line blocking over UDP.\">\n  <meta property=\"og:url\" content=\"https://example.com/articles/http3-quic\">\n  <meta property=\"og:image\" content=\"https://example.com/og/http3-1200x630.png\">\n  <meta name=\"twitter:card\" content=\"summary_large_image\">\n</head>",
      "SNSシェア時のリッチカード表示を制御するOpen Graph必須タグ(絶対URLのog:image・1200x630推奨)とcanonical URLの併用設定です。",
      "Configures Open Graph metadata, absolute og:image URL, summary_large_image Twitter card, and canonical link for rich social previews."
    ],
    "content-security-policy": [
      "http",
      "HTTP/1.1 200 OK\nContent-Security-Policy: default-src 'self'; script-src 'nonce-r4nd0mB64==' 'strict-dynamic'; style-src 'self'; img-src 'self' https://cdn.example.com data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; upgrade-insecure-requests\nX-Content-Type-Options: nosniff",
      "unsafe-inlineを禁止してリクエスト毎のnonceとstrict-dynamicで正規スクリプトのみ許可し、object-src/frame-ancestors 'none'でXSSとクリックジャッキングを防ぐ厳格なCSPです。",
      "Strict Content-Security-Policy header using per-request nonces, strict-dynamic, object-src 'none', and frame-ancestors 'none'."
    ],
    "lazy-loading": [
      "html",
      "<!-- ビューポート外画像は loading=\"lazy\" にし、CLS防止のため width/height を明示 -->\n<img\n  src=\"/images/architecture.webp\"\n  alt=\"System architecture diagram\"\n  width=\"960\"\n  height=\"540\"\n  loading=\"lazy\"\n  decoding=\"async\"\n>\n\n<script type=\"module\">\n  // 重量級チャート機能はボタン操作時にのみ動的 import() でコード分割ロード\n  document.querySelector(\"#open-chart\")?.addEventListener(\"click\", async () => {\n    const { renderChart } = await import(\"./chart-widget.js\");\n    renderChart(\"#chart-root\");\n  });\n</script>",
      "画像のネイティブ遅延読込(loading='lazy'+寸法明示によるCLS防止)と、ES Modulesの動的import()によるオンデマンドJSロードの併用例です。",
      "Combines native lazy-loaded images (with explicit dimensions to prevent CLS) and on-demand JS dynamic import()."
    ],
    "prefetch-preload": [
      "html",
      "<head>\n  <!-- 外部API/CDNへのDNS・TCP・TLSハンドシェイクを先行確立 -->\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n\n  <!-- 現ページのLCPに必須なフォント/ヒーロー画像を最優先で事前取得 -->\n  <link rel=\"preload\" href=\"/assets/hero.avif\" as=\"image\" fetchpriority=\"high\">\n  <link rel=\"preload\" href=\"/fonts/inter-var.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>\n\n  <!-- 次に遷移する確率が高いページ用チャンクをアイドル帯域で先読み -->\n  <link rel=\"prefetch\" href=\"/chunks/checkout.js\" as=\"script\">\n</head>",
      "現在ページの描画必須リソースにはpreload、外部接続にはpreconnect、次遷移ページ向けには低優先度のprefetchを使い分けるResource Hints例です。",
      "Applies Resource Hints appropriately: preconnect for early TLS setup, preload for current-page LCP assets, and prefetch for next-page chunks."
    ],
    "http-caching-etag": [
      "http",
      "# 初回応答: 60秒キャッシュ + ETag発行 + 期限切れ後も300秒間は裏で再検証しつつ即返却\nHTTP/1.1 200 OK\nCache-Control: public, max-age=60, stale-while-revalidate=300\nETag: \"v42-9c8a1f\"\n\n# 期限切れ後の条件付きリクエスト\nGET /api/catalog HTTP/1.1\nIf-None-Match: \"v42-9c8a1f\"\n\n# 未変更ならボディ転送ゼロでキャッシュ鮮度のみ延長\nHTTP/1.1 304 Not Modified\nETag: \"v42-9c8a1f\"",
      "Cache-Controlのmax-age/stale-while-revalidateとETag/If-None-Matchによる304 Not Modified再検証で帯域とレイテンシを両立します。",
      "Combines Cache-Control (max-age + stale-while-revalidate) with ETag/If-None-Match conditional requests yielding 304 Not Modified."
    ],
    "request-animation-frame": [
      "javascript",
      "function animateProgress(barEl, durationMs) {\n  let start = null;\n  let rafId = 0;\n\n  function tick(now) {\n    if (start === null) start = now;\n    // 経過時間比率で進行させ60Hz/120Hzの画面リフレッシュレート差を吸収\n    const progress = Math.min(1, (now - start) / durationMs);\n    barEl.style.transform = `scaleX(${progress})`;\n    if (progress < 1) rafId = requestAnimationFrame(tick);\n  }\n\n  rafId = requestAnimationFrame(tick);\n  return () => cancelAnimationFrame(rafId); // アンマウント時の中断関数\n}",
      "ディスプレイの描画タイミングに同期したrequestAnimationFrameと時間ベース補間(now - start)、GPU合成に優しいtransform更新の実装例です。",
      "Drives a refresh-rate-independent transform animation via requestAnimationFrame with a cleanup cancelAnimationFrame handle."
    ],
    "web-workers": [
      "javascript",
      "// main.js: 重いバイナリ処理をUIスレッドから分離しTransferableでゼロコピー転送\nconst worker = new Worker(new URL(\"./hash-worker.js\", import.meta.url), { type: \"module\" });\nconst payload = new Uint8Array(4 * 1024 * 1024);\n\nworker.onmessage = (e) => console.log(\"SHA-256 hex:\", e.data.hex);\n// 第2引数に buffer を渡すとコピーではなく所有権移譲(Zero-Copy)になる\nworker.postMessage({ buffer: payload.buffer }, [payload.buffer]);\n\n// hash-worker.js 側:\n// self.onmessage = async ({ data }) => {\n//   const digest = await crypto.subtle.digest(\"SHA-256\", data.buffer);\n//   const hex = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, \"0\")).join(\"\");\n//   self.postMessage({ hex });\n// };",
      "CPU負荷の高いハッシュ計算をWeb Workerへ逃がしてUIフリーズを防ぎ、Transferable ArrayBufferで大容量データのコピーコストも抑えます。",
      "Offloads heavy hashing to a module Web Worker using Transferable ArrayBuffer ownership transfer to avoid copying and UI jank."
    ],
    "canvas-2d-api": [
      "javascript",
      "function drawSparkline(canvas, values) {\n  const dpr = window.devicePixelRatio || 1;\n  const w = canvas.clientWidth, h = canvas.clientHeight;\n  // Retina/HiDPI 画面でぼやけないよう内部解像度を devicePixelRatio 倍に設定\n  canvas.width = Math.round(w * dpr);\n  canvas.height = Math.round(h * dpr);\n\n  const ctx = canvas.getContext(\"2d\");\n  ctx.scale(dpr, dpr);\n  ctx.clearRect(0, 0, w, h);\n\n  const max = Math.max(...values), min = Math.min(...values);\n  ctx.beginPath();\n  values.forEach((v, i) => {\n    const x = (i / (values.length - 1)) * w;\n    const y = h - ((v - min) / (max - min || 1)) * (h - 8) - 4;\n    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);\n  });\n  ctx.strokeStyle = \"#2563eb\";\n  ctx.lineWidth = 2;\n  ctx.stroke();\n}",
      "devicePixelRatioに応じてCanvas実ピクセル解像度をスケーリングし、Retinaディスプレイでも鮮明に折れ線グラフを描画する実装例です。",
      "Renders a crisp HiDPI-aware Canvas 2D sparkline by scaling backing buffer dimensions with window.devicePixelRatio."
    ],
    "svg": [
      "svg",
      "<svg viewBox=\"0 0 120 40\" width=\"120\" height=\"40\" role=\"img\" aria-labelledby=\"gauge-title\">\n  <title id=\"gauge-title\">CPU Usage 72%</title>\n  <defs>\n    <linearGradient id=\"barGrad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n      <stop offset=\"0%\" stop-color=\"#38bdf8\" />\n      <stop offset=\"100%\" stop-color=\"#2563eb\" />\n    </linearGradient>\n  </defs>\n  <rect x=\"2\" y=\"12\" width=\"116\" height=\"16\" rx=\"8\" fill=\"#e2e8f0\" />\n  <rect x=\"2\" y=\"12\" width=\"84\" height=\"16\" rx=\"8\" fill=\"url(#barGrad)\" />\n</svg>",
      "viewBoxによる解像度非依存スケーリング、グラデーション定義(<defs>)、アクセシビリティ用role='img'+<title>を備えたインラインSVG例です。",
      "Resolution-independent inline SVG progress gauge with viewBox scaling, linearGradient defs, and accessible title labeling."
    ],
    "websockets-frontend": [
      "javascript",
      "function connectWithBackoff(url, onMessage) {\n  let attempt = 0;\n  function connect() {\n    const ws = new WebSocket(url);\n    ws.onopen = () => { attempt = 0; };\n    ws.onmessage = (e) => onMessage(JSON.parse(e.data));\n    ws.onclose = () => {\n      // 切断時は指数バックオフ + 上限30秒で自動再接続\n      const delay = Math.min(30_000, 1000 * 2 ** attempt++);\n      setTimeout(connect, delay);\n    };\n  }\n  connect();\n}",
      "ブラウザのWebSocketクライアントでネットワーク瞬断時に指数バックオフ(上限30秒)で自動再接続し、サーバーへの再接続嵐を防ぐ実装です。",
      "Browser WebSocket client with capped exponential backoff reconnection to recover cleanly from transient network drops."
    ],
    "intersection-observer": [
      "javascript",
      "const observer = new IntersectionObserver((entries, obs) => {\n  for (const entry of entries) {\n    if (!entry.isIntersecting) continue;\n    entry.target.classList.add(\"is-visible\");\n    // 1回だけ発火させたい要素は監視解除してリソースを節約\n    obs.unobserve(entry.target);\n  }\n}, { rootMargin: \"120px 0px\", threshold: 0.1 });\n\ndocument.querySelectorAll(\".reveal-on-scroll\").forEach((el) => observer.observe(el));",
      "scrollイベントの毎フレーム計算を避け、要素が画面手前120pxに入った瞬間だけ非同期通知するIntersectionObserverの標準パターンです。",
      "Replaces expensive scroll listeners with IntersectionObserver (rootMargin pre-trigger + unobserve after first reveal)."
    ],
    "mutation-observer": [
      "javascript",
      "const target = document.getElementById(\"live-feed\");\nconst mo = new MutationObserver((records) => {\n  const addedCount = records.reduce((n, r) => n + r.addedNodes.length, 0);\n  if (addedCount > 0) console.log(`Inserted ${addedCount} node(s)`);\n});\n\nmo.observe(target, { childList: true, subtree: false });\n// 監視不要になったら必ず disconnect() で解放する\n// mo.disconnect();",
      "DOMツリーのノード追加や属性変更をバッチ化されたMutationRecord配列として監視し、不要時にdisconnect()で解放する実装例です。",
      "Observes direct childList DOM mutations via MutationObserver with batched records and explicit disconnect() lifecycle guidance."
    ],
    "resize-observer": [
      "javascript",
      "const panel = document.querySelector(\".chart-panel\");\nconst ro = new ResizeObserver((entries) => {\n  for (const entry of entries) {\n    const width = Math.round(entry.contentRect.width);\n    panel.dataset.compact = width < 420 ? \"true\" : \"false\";\n  }\n});\n\nro.observe(panel);\n// 要素破棄時に ro.disconnect() を呼んでメモリリークを防止",
      "window.resizeでは検知できないサイドバー開閉などによる要素単体のサイズ変化をResizeObserverで捉え、表示モードを切り替えます。",
      "Reacts to element-level dimension changes (such as sidebar toggles) via ResizeObserver rather than relying on window.resize."
    ],
    "custom-events": [
      "javascript",
      "function emitCartUpdated(targetEl, itemCount, totalYen) {\n  // composed: true を指定すると Shadow DOM 境界も越えて親へ伝播できる\n  targetEl.dispatchEvent(new CustomEvent(\"cart:updated\", {\n    detail: { itemCount, totalYen },\n    bubbles: true,\n    composed: true\n  }));\n}\n\ndocument.addEventListener(\"cart:updated\", (e) => {\n  console.log(`Cart: ${e.detail.itemCount} items (${e.detail.totalYen} JPY)`);\n});",
      "detailペイロード・bubbles・composedを備えたDOM CustomEventにより、Web Componentsや疎結合モジュール間の通知を実現します。",
      "Dispatches structured DOM CustomEvents with detail payloads, bubbling, and composed: true to cross Shadow DOM boundaries."
    ],
    "event-delegation": [
      "javascript",
      "const list = document.getElementById(\"todo-list\");\n\n// 子要素100個にリスナーを貼る代わりに親へ1つだけ登録し、動的追加要素にも対応\nlist.addEventListener(\"click\", (event) => {\n  const btn = event.target.closest(\"button[data-action]\");\n  if (!btn || !list.contains(btn)) return;\n\n  const { action, id } = btn.dataset;\n  if (action === \"delete\") console.log(\"Delete item:\", id);\n});",
      "イベントバブリングとclosest()を利用したイベント委譲により、多数の行要素や動的追加ボタンを単一リスナーで効率的に処理します。",
      "Uses event delegation with target.closest() on a parent container to handle clicks on many or dynamically inserted buttons."
    ],
    "debounce-throttle": [
      "javascript",
      "// Debounce: 連続入力が止まってから delay ms 後に1回だけ実行 (検索ボックス向け)\nfunction debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\n\n// Throttle: interval ms に最大1回まで間引き実行 (スクロール/リサイズ向け)\nfunction throttle(fn, interval) {\n  let last = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - last >= interval) { last = now; fn(...args); }\n  };\n}",
      "入力完了を待つDebounce(検索API呼び出し抑制)と、一定間隔で定期実行するThrottle(スクロール追従)の実装と用途の違いを対比します。",
      "Contrasts debounce (wait for pause, ideal for search input) and throttle (fixed cadence, ideal for scroll/resize events)."
    ],
    "shadow-dom-slots": [
      "javascript",
      "class InfoCard extends HTMLElement {\n  constructor() {\n    super();\n    const root = this.attachShadow({ mode: \"open\" });\n    root.innerHTML = `\n      <style>article { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; }</style>\n      <article>\n        <header><slot name=\"title\">Default Title</slot></header>\n        <div><slot></slot></div>\n      </article>\n    `;\n    root.querySelector(\"slot:not([name])\").addEventListener(\"slotchange\", (e) => {\n      console.log(\"Slotted nodes:\", e.target.assignedNodes().length);\n    });\n  }\n}\ncustomElements.define(\"info-card\", InfoCard);",
      "名前付き<slot name='title'>とデフォルト<slot>、slotchangeイベントにより、Shadow DOMのスタイル隔離を保ったまま外部マークアップを差し込みます。",
      "Projects light-DOM content into named and default Shadow DOM slots while monitoring changes via the slotchange event."
    ],
    "css-subgrid": [
      "css",
      ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 1.5rem;\n}\n\n.card {\n  display: grid;\n  /* 親グリッドの3行トラック(ヘッダ・本文・フッタ)を継承して隣接カードの高さを揃える */\n  grid-row: span 3;\n  grid-template-rows: subgrid;\n  gap: 0.5rem;\n}",
      "grid-template-rows: subgridにより、タイトル行数が異なる隣り合うカードの本文開始位置とフッタ位置を自動的に一直線に揃えます。",
      "Aligns card headers, bodies, and footers across sibling grid items using grid-template-rows: subgrid."
    ],
    "css-cascade-layers": [
      "css",
      "/* 先に宣言した順序でレイヤー優先度が決まる (後ろのレイヤーほど強い) */\n@layer reset, base, components, utilities;\n\n@layer base {\n  button.primary { background: #2563eb; color: #fff; } /* 詳細度は高くても base 層 */\n}\n\n@layer utilities {\n  .bg-danger { background: #dc2626; } /* 詳細度が低くても utilities 層なので !important 不要で勝つ */\n}",
      "@layerで設計レイヤーの優先順位を明示宣言することで、セレクタ詳細度の競り合いや!importantの乱用を構造的に解消します。",
      "Establishes deterministic CSS cascade priority via @layer ordering so utility classes override component rules without !important."
    ],
    "container-queries": [
      "css",
      ".card-shell {\n  container-name: card;\n  container-type: inline-size; /* ビューポートではなくこの親コンテナ幅を監視 */\n}\n\n.product-card { display: grid; gap: 0.75rem; }\n\n@container card (min-width: 420px) {\n  .product-card {\n    grid-template-columns: 140px 1fr; /* 広い領域に置かれた時だけ横並びへ切替 */\n    align-items: center;\n  }\n}",
      "画面幅ではなく親コンテナ幅(container-type: inline-size)に応じて部品レイアウトを切り替えるため、サイドバーにもメイン領域にも同じカードを再利用できます。",
      "Adapts component layout to its parent container width using container-type: inline-size and @container queries."
    ],
    "http-1-1": [
      "http",
      "# HTTP/1.1 必須の Host ヘッダと持続接続 (keep-alive)\nGET /api/v1/items?limit=2 HTTP/1.1\nHost: api.example.com\nAccept: application/json\nConnection: keep-alive\n\n# レスポンス長が事前不明なストリーム出力は Transfer-Encoding: chunked を使用\nHTTP/1.1 200 OK\nContent-Type: application/json\nTransfer-Encoding: chunked\n\n1c\n{\"items\":[\"alpha\",\"beta\"]}\n0",
      "HTTP/1.1の必須Hostヘッダ・持続接続(keep-alive)・チャンク転送エンコーディング(末尾0チャンク終端)の生プロトコル構造を示します。",
      "Illustrates raw HTTP/1.1 wire syntax with mandatory Host header, keep-alive reuse, and chunked transfer encoding."
    ],
    "http-2": [
      "bash",
      "# ALPNネゴシエーションで HTTP/2 (h2) が選択されるかを確認\ncurl --http2 -sSI https://www.cloudflare.com | head -n 8\n\n# 1本のTCP接続上で複数リクエストを多重化(Multiplexing)して並列取得\ncurl --http2 --parallel --parallel-immediate -sS \\\n  -o /dev/null -w \"%{http_version} %{url_effective} %{time_total}s\\n\" \\\n  https://www.cloudflare.com/ https://www.cloudflare.com/robots.txt",
      "curl --http2と--parallelにより、TLS ALPNでのh2確立と単一TCP接続上のリクエスト多重化動作を実測確認できます。",
      "Verifies ALPN HTTP/2 (h2) negotiation and single-connection request multiplexing using curl --http2 --parallel."
    ],
    "http-methods": [
      "http",
      "# Safe & Idempotent (副作用なし・キャッシュ可)\nGET /api/v1/orders/ord-42 HTTP/1.1\n\n# Idempotent (同じ内容で何度実行してもリソース状態が同じ)\nPUT /api/v1/orders/ord-42 HTTP/1.1\nContent-Type: application/json\n\n{\"status\":\"confirmed\",\"shippingAddress\":\"Tokyo\"}\n\n# Non-Idempotent (再送すると重複作成されるため Idempotency-Key 等が必要)\nPOST /api/v1/orders HTTP/1.1\nContent-Type: application/json\nIdempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d\n\n{\"sku\":\"BOOK-01\",\"qty\":1}",
      "安全かつべき等なGET、全体置換でべき等なPUT、非べき等なPOST(Idempotency-Key併用)の設計上の使い分けを対比します。",
      "Contrasts safe/idempotent GET, idempotent full-replacement PUT, and non-idempotent POST protected by an Idempotency-Key."
    ],
    "http-status-code": [
      "http",
      "HTTP/1.1 429 Too Many Requests\nContent-Type: application/problem+json\nRetry-After: 30\n\n{\n  \"type\": \"https://api.example.com/errors/rate-limit-exceeded\",\n  \"title\": \"Too Many Requests\",\n  \"status\": 429,\n  \"detail\": \"API key exceeded 100 requests per minute.\",\n  \"instance\": \"/api/v1/search?q=cloud\"\n}",
      "HTTP 429レスポンスにRetry-AfterヘッダとRFC 9457準拠のapplication/problem+jsonを組み合わせた機械可読エラー設計例です。",
      "Combines HTTP 429 Too Many Requests with Retry-After and RFC 9457 Problem Details (application/problem+json)."
    ],
    "rest-api": [
      "http",
      "# リソース作成時は 201 Created と新規URIを示す Location ヘッダを返す\nPOST /api/v1/projects HTTP/1.1\nHost: api.example.com\nContent-Type: application/json\n\n{\"name\":\"billing-service\"}\n\nHTTP/1.1 201 Created\nLocation: /api/v1/projects/prj_01J9X\nContent-Type: application/json\n\n{\"id\":\"prj_01J9X\",\"name\":\"billing-service\",\"createdAt\":\"2026-05-01T09:00:00Z\"}",
      "名詞ベースのリソースURI(/projects)、201 Created、Locationヘッダによる作成済みリソースの正規位置通知というREST標準設計です。",
      "Demonstrates idiomatic REST resource creation returning 201 Created with a canonical Location header."
    ],
    "idempotency": [
      "javascript",
      "const idempotencyStore = new Map();\n\nasync function chargeWithIdempotency(idemKey, payload, chargeFn) {\n  const hash = JSON.stringify(payload);\n  const existing = idempotencyStore.get(idemKey);\n  if (existing) {\n    if (existing.hash !== hash) {\n      throw Object.assign(new Error(\"Idempotency key reused with different payload\"), { status: 422 });\n    }\n    return existing.response; // ネットワーク再送時は前回の確定結果をそのまま返す\n  }\n  const response = await chargeFn(payload);\n  idempotencyStore.set(idemKey, { hash, response });\n  return response;\n}",
      "Idempotency-Keyとペイロードハッシュを保存することで、タイムアウト再送による二重課金を防ぎつつ異ペイロード再利用も422で弾きます。",
      "Prevents duplicate charges on retried requests by caching the response per Idempotency-Key and rejecting mismatched payload reuse."
    ],
    "protocol-buffers": [
      "protobuf",
      "syntax = \"proto3\";\npackage orders.v1;\n\nimport \"google/protobuf/timestamp.proto\";\n\nmessage CreateOrderRequest {\n  string customer_id = 1;\n  repeated OrderItem items = 2;\n  google.protobuf.Timestamp requested_at = 3;\n  // 削除済みフィールド番号は再利用禁止にして後方互換性を守る\n  reserved 4;\n  reserved \"legacy_coupon_code\";\n}\n\nmessage OrderItem {\n  string sku = 1;\n  int32 quantity = 2;\n}",
      "proto3のフィールド番号設計・repeated・標準Timestamp・削除フィールド番号を再利用禁止にするreserved宣言の実践スキーマ例です。",
      "Defines a proto3 schema with field tags, repeated items, Well-Known Timestamp, and reserved tags for safe schema evolution."
    ],
    "graphql": [
      "graphql",
      "# Schema SDL: クライアントが必要なフィールドだけを選択取得できる型定義\ntype User {\n  id: ID!\n  name: String!\n  orders(first: Int = 10): [Order!]!\n}\ntype Order { id: ID! totalYen: Int! status: String! }\ntype Query { user(id: ID!): User }\n\n# 変数バインドを使ったクライアントクエリ(文字列連結によるインジェクションを回避)\nquery GetUserSummary($uid: ID!, $limit: Int!) {\n  user(id: $uid) {\n    name\n    orders(first: $limit) { id totalYen }\n  }\n}",
      "GraphQLのSchema SDL定義と、変数バインド($uid/$limit)を用いて必要最小限のフィールドだけを1リクエストで取得するクエリ例です。",
      "Pairs a GraphQL SDL schema with a parameterized query fetching only the exact nested fields required in one round-trip."
    ],
    "grpc": [
      "protobuf",
      "syntax = \"proto3\";\npackage inventory.v1;\n\nservice InventoryService {\n  // 単一リクエスト/レスポンス (Unary RPC)\n  rpc GetStock(GetStockRequest) returns (GetStockResponse);\n  // サーバーストリーミング: 在庫変動をリアルタイム配信\n  rpc WatchStock(WatchStockRequest) returns (stream StockEvent);\n}\n\nmessage GetStockRequest { string sku = 1; }\nmessage GetStockResponse { string sku = 1; int32 available = 2; }\nmessage WatchStockRequest { repeated string skus = 1; }\nmessage StockEvent { string sku = 1; int32 delta = 2; }",
      "HTTP/2上の高速バイナリRPCであるgRPCで、Unary RPCとServer Streaming RPCを.protoサービス契約として宣言する例です。",
      "Declares unary and server-streaming gRPC endpoints in a .proto contract for strongly typed HTTP/2 RPC communication."
    ],
    "websocket": [
      "javascript",
      "// Node.js (ws ライブラリ) でのハートビート付き WebSocket ブロードキャストサーバ\nimport { WebSocketServer } from \"ws\";\n\nconst wss = new WebSocketServer({ port: 8080 });\nwss.on(\"connection\", (ws) => {\n  ws.isAlive = true;\n  ws.on(\"pong\", () => { ws.isAlive = true; });\n  ws.on(\"message\", (raw) => {\n    for (const client of wss.clients) {\n      if (client.readyState === 1) client.send(raw.toString());\n    }\n  });\n});\n\n// 30秒ごとにpingを送り応答のないハーフオープン接続を切断してメモリリーク防止\nsetInterval(() => {\n  for (const ws of wss.clients) {\n    if (!ws.isAlive) { ws.terminate(); continue; }\n    ws.isAlive = false;\n    ws.ping();\n  }\n}, 30_000);",
      "WebSocketサーバでping/pongハートビートを定期送信し、クライアント突然切断で残るゾンビ接続(ハーフオープン)を自動回収します。",
      "Node.js WebSocket broadcast server with periodic ping/pong heartbeats to terminate dead half-open connections."
    ],
    "server-sent-events": [
      "javascript",
      "// Node.js 標準 http モジュールによる SSE (Server-Sent Events) エンドポイント\nimport http from \"node:http\";\n\nhttp.createServer((req, res) => {\n  if (req.url !== \"/events\") return res.writeHead(404).end();\n  res.writeHead(200, {\n    \"Content-Type\": \"text/event-stream\",\n    \"Cache-Control\": \"no-cache\",\n    \"Connection\": \"keep-alive\"\n  });\n  let id = Number(req.headers[\"last-event-id\"] || 0);\n  const timer = setInterval(() => {\n    id += 1;\n    res.write(`id: ${id}\\nevent: tick\\ndata: ${JSON.stringify({ ts: Date.now() })}\\n\\n`);\n  }, 1000);\n  req.on(\"close\", () => clearInterval(timer));\n}).listen(3000);",
      "標準HTTPのままサーバーから片方向プッシュ配信でき、Last-Event-IDヘッダで自動再接続後の取りこぼし再開も可能なSSE実装です。",
      "Streams real-time server events over standard HTTP (text/event-stream) supporting Last-Event-ID resumption and cleanup on close."
    ],
    "webhook": [
      "javascript",
      "import crypto from \"node:crypto\";\n\n// 生リクエストボディ(rawBody)とタイムスタンプでHMAC-SHA256署名を定数時間検証\nfunction verifyWebhook(rawBody, timestampSec, sigHeader, secret) {\n  const ageSec = Math.abs(Math.floor(Date.now() / 1000) - Number(timestampSec));\n  if (ageSec > 300) return false; // 5分超のリプレイ攻撃を拒否\n\n  const expected = crypto\n    .createHmac(\"sha256\", secret)\n    .update(`${timestampSec}.${rawBody}`)\n    .digest(\"hex\");\n\n  const a = Buffer.from(sigHeader, \"hex\");\n  const b = Buffer.from(expected, \"hex\");\n  return a.length === b.length && crypto.timingSafeEqual(a, b);\n}",
      "Webhook受信時に生ボディのHMAC-SHA256署名をtimingSafeEqualで定数時間比較し、さらにタイムスタンプ窓(5分)でリプレイ攻撃を防ぎます。",
      "Verifies webhook authenticity with HMAC-SHA256, constant-time comparison (timingSafeEqual), and a 5-minute replay window."
    ],
    "reverse-proxy": [
      "conf",
      "# NGINX リバースプロキシ基本構成 (TLS終端・タイムアウト・転送元ヘッダ付与)\nupstream api_pool {\n    server 10.0.1.10:8080;\n    server 10.0.1.11:8080;\n    keepalive 32;\n}\n\nserver {\n    listen 443 ssl;\n    server_name api.example.com;\n\n    location /api/ {\n        proxy_pass http://api_pool;\n        proxy_http_version 1.1;\n        proxy_set_header Connection \"\";\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n        proxy_connect_timeout 3s;\n        proxy_read_timeout 15s;\n    }\n}",
      "TLS終端・バックエンド複数台への負荷分散・keepalive再利用・X-Forwarded-*転送・タイムアウト保護を備えたリバースプロキシ設定です。",
      "NGINX reverse proxy configuration with upstream keepalive pooling, X-Forwarded-* headers, and connect/read timeouts."
    ],
    "rate-limiting": [
      "python",
      "# Redis Luaスクリプトで「カウンタ増加」と「初回TTL設定」を1回の原子的操作で実行\nRATE_LIMIT_LUA = \"\"\"\nlocal current = redis.call('INCR', KEYS[1])\nif current == 1 then\n    redis.call('EXPIRE', KEYS[1], ARGV[1])\nend\nreturn current\n\"\"\"\n\n# 擬似実行イメージ (redis-py):\n# count = r.eval(RATE_LIMIT_LUA, 1, f\"rl:{client_ip}:{window}\", 60)\n# allowed = count <= 100\nprint(\"Atomic Redis Lua rate-limit script loaded, length:\", len(RATE_LIMIT_LUA))",
      "分散環境でINCRとEXPIREを別々に呼ぶと障害時にTTLなしキーが残る問題を、Redisの原子的Luaスクリプト実行で解決するパターンです。",
      "Uses an atomic Redis Lua script to increment a rate-limit counter and set its expiration window in a single race-free step."
    ],
    "api-pagination": [
      "sql",
      "-- OFFSET 100000 は先頭10万行を読み捨てるため遅く、新規挿入で行ズレも起きる\n-- キーセット(カーソル)ページネーションは複合インデックスで常に O(log N) かつ安定\nSELECT id, created_at, total_yen\nFROM orders\nWHERE (created_at, id) < ('2026-05-01T10:00:00Z', '01J9X7K2M4')\nORDER BY created_at DESC, id DESC\nLIMIT 20;\n\n-- 対応する推奨インデックス:\n-- CREATE INDEX idx_orders_created_id ON orders (created_at DESC, id DESC);",
      "大規模テーブルで遅く重複・欠落も起きるOFFSETを避け、(created_at, id)タプル比較のカーソルページネーションで高速・安定取得します。",
      "Replaces slow, drift-prone OFFSET pagination with O(log N) keyset/cursor pagination using composite tuple comparison."
    ],
    "jwt": [
      "javascript",
      "import crypto from \"node:crypto\";\n\nconst b64u = (buf) => Buffer.from(buf).toString(\"base64url\");\n\nfunction signHs256Jwt(payload, secret, ttlSec = 900) {\n  const now = Math.floor(Date.now() / 1000);\n  const header = b64u(JSON.stringify({ alg: \"HS256\", typ: \"JWT\" }));\n  const body = b64u(JSON.stringify({ ...payload, iat: now, exp: now + ttlSec }));\n  const sig = crypto.createHmac(\"sha256\", secret).update(`${header}.${body}`).digest(\"base64url\");\n  return `${header}.${body}.${sig}`;\n}\n\n// 検証時は alg 固定確認(alg=none攻撃防止)・timingSafeEqual・exp期限チェックが必須\nconsole.log(signHs256Jwt({ sub: \"user_42\", scope: \"orders:read\" }, \"super-secret-key\"));",
      "Header.Payload.Signatureの3部構成でHMAC-SHA256署名付きJWTを生成する実装です。検証時はalg固定確認とexp検査が必須です。",
      "Constructs a Base64URL-encoded HS256 JWT with iat/exp claims and notes mandatory alg pinning and constant-time verification."
    ],
    "oauth-2": [
      "bash",
      "# OAuth 2.0 認可コードフロー + PKCE (S256): code_verifier から code_challenge を生成\nCODE_VERIFIER=$(openssl rand -base64 32 | tr '+/' '-_' | tr -d '=')\nCODE_CHALLENGE=$(printf '%s' \"$CODE_VERIFIER\" | openssl dgst -sha256 -binary | openssl base64 | tr '+/' '-_' | tr -d '=')\necho \"challenge=$CODE_CHALLENGE\"\n\n# 認可コード取得後、トークンエンドポイントへ code_verifier を提示してアクセストークン交換\n# curl -X POST https://auth.example.com/oauth/token \\\n#   -d grant_type=authorization_code \\\n#   -d client_id=spa-client \\\n#   -d code=\"$AUTH_CODE\" \\\n#   -d redirect_uri=https://app.example.com/callback \\\n#   -d code_verifier=\"$CODE_VERIFIER\"",
      "SPA/モバイル向けOAuth 2.0標準であるAuthorization Code + PKCE(S256)のcode_challenge生成とトークン交換リクエストを示します。",
      "Generates a PKCE S256 code_verifier/code_challenge pair with OpenSSL and outlines the OAuth 2.0 authorization code token exchange."
    ],
    "openid-connect": [
      "json",
      "{\n  \"issuer\": \"https://auth.example.com\",\n  \"authorization_endpoint\": \"https://auth.example.com/authorize\",\n  \"token_endpoint\": \"https://auth.example.com/oauth/token\",\n  \"jwks_uri\": \"https://auth.example.com/.well-known/jwks.json\",\n  \"id_token_signing_alg_values_supported\": [\"RS256\", \"ES256\"],\n  \"scopes_supported\": [\"openid\", \"profile\", \"email\"],\n  \"claims_supported\": [\"sub\", \"iss\", \"aud\", \"exp\", \"nonce\", \"email\"]\n}",
      "OpenID Connect Discovery(/.well-known/openid-configuration)の標準ドキュメントです。RPはjwks_uriの公開鍵でIDトークンのiss/aud/exp/nonceを検証します。",
      "Standard OpenID Connect Discovery metadata showing jwks_uri and signing algorithms used to verify ID token iss, aud, exp, and nonce."
    ],
    "middleware": [
      "javascript",
      "// オニオンモデル(前後処理ラップ)のHTTPミドルウェア: リクエストID付与と所要時間計測\nfunction requestTimingMiddleware(next) {\n  return async (req, res) => {\n    const start = performance.now();\n    const reqId = req.headers[\"x-request-id\"] || crypto.randomUUID();\n    res.setHeader(\"X-Request-Id\", reqId);\n    try {\n      await next(req, res);\n    } finally {\n      const ms = (performance.now() - start).toFixed(1);\n      console.log(JSON.stringify({ reqId, method: req.method, url: req.url, status: res.statusCode, ms }));\n    }\n  };\n}",
      "ハンドラ呼び出しの前後をtry/finallyで包むミドルウェア構造により、認証・リクエストID付与・レイテンシ記録を横断的に適用します。",
      "Wraps downstream HTTP handlers in an onion-style middleware to propagate X-Request-Id and log latency even when errors occur."
    ],
    "connection-pooling": [
      "javascript",
      "// PostgreSQL (node-postgres) の本番向けコネクションプール設定\nimport { Pool } from \"pg\";\n\nconst pool = new Pool({\n  connectionString: process.env.DATABASE_URL,\n  max: 20,                       // DBのmax_connectionsを枯渇させない上限\n  idleTimeoutMillis: 30_000,     // アイドル接続を30秒で解放\n  connectionTimeoutMillis: 3_000 // プール枯渇時に無制限待機せず3秒でフェイルファスト\n});\n\nexport async function getUser(id) {\n  // pool.query は内部で借用と返却(release)を自動実行するためリークしない\n  const { rows } = await pool.query(\"SELECT id, email FROM users WHERE id = $1\", [id]);\n  return rows[0] ?? null;\n}",
      "DB接続のTCP/認証コストを再利用しつつ、max上限とconnectionTimeoutMillisで枯渇時の連鎖ハングを防ぐコネクションプール設定です。",
      "Configures a bounded PostgreSQL connection pool with idle eviction and fail-fast acquisition timeouts."
    ],
    "in-memory-caching": [
      "python",
      "import random, time\n\n# Cache-Aside パターン + TTLジッター(同時失効によるキャッシュスタンピード緩和)\ncache: dict[str, tuple[object, float]] = {}\n\ndef get_product(sku: str, db_loader, base_ttl: float = 60.0):\n    now = time.monotonic()\n    if sku in cache and cache[sku][1] > now:\n        return cache[sku][0]\n    value = db_loader(sku)\n    ttl = base_ttl + random.uniform(0, base_ttl * 0.2)  # 0〜20%のランダムジッター\n    cache[sku] = (value, now + ttl)\n    return value\n\nprint(get_product(\"SKU-1\", lambda k: {\"sku\": k, \"price\": 1980}))",
      "Cache-Asideの読み取り→ミス時DB取得→格納フローにTTLジッターを加え、大量キーの同時期限切れによるDB急負荷を防ぎます。",
      "Implements the Cache-Aside pattern with randomized TTL jitter to prevent synchronized cache expiration stampedes."
    ],
    "dead-letter-queue": [
      "javascript",
      "async function processMessage(msg, handler, dlqPublish, maxRetries = 3) {\n  try {\n    await handler(msg.body);\n  } catch (err) {\n    const attempts = (msg.attempts || 0) + 1;\n    if (attempts >= maxRetries) {\n      // 上限超過の毒メッセージ(Poison Pill)をDLQへ退避してメインキューの詰まりを防ぐ\n      await dlqPublish({\n        originalId: msg.id,\n        body: msg.body,\n        attempts,\n        error: err.message,\n        failedAt: new Date().toISOString()\n      });\n      return \"moved_to_dlq\";\n    }\n    throw err; // 上限未満なら可視性タイムアウト後に再試行\n  }\n  return \"acked\";\n}",
      "何度再試行しても失敗する毒メッセージ(Poison Pill)を上限回数でDLQへ隔離し、後続の正常メッセージ処理が滞留するのを防ぎます。",
      "Routes repeatedly failing poison messages to a Dead Letter Queue with failure metadata after maxRetries to keep the main queue flowing."
    ],
    "dependency-injection": [
      "typescript",
      "interface PaymentGateway { charge(yen: number): Promise<string>; }\ninterface OrderRepo { markPaid(orderId: string, txId: string): Promise<void>; }\n\n// コンストラクタ注入(Constructor Injection): 依存を明示しテスト時はスタブへ差し替え可能\nclass OrderService {\n  constructor(\n    private readonly gateway: PaymentGateway,\n    private readonly repo: OrderRepo\n  ) {}\n\n  async pay(orderId: string, yen: number): Promise<string> {\n    const txId = await this.gateway.charge(yen);\n    await this.repo.markPaid(orderId, txId);\n    return txId;\n  }\n}",
      "クラス内部でnewせずコンストラクタから抽象依存を注入することで、結合度を下げて単体テストと実装差し替えを容易にします。",
      "Uses constructor dependency injection so OrderService depends on PaymentGateway and OrderRepo interfaces rather than concrete implementations."
    ],
    "openapi-swagger": [
      "yaml",
      "openapi: 3.1.0\ninfo:\n  title: Orders API\n  version: 1.0.0\npaths:\n  /v1/orders/{orderId}:\n    get:\n      operationId: getOrder\n      security: [{ bearerAuth: [] }]\n      parameters:\n        - name: orderId\n          in: path\n          required: true\n          schema: { type: string }\n      responses:\n        \"200\":\n          description: Order found\n          content:\n            application/json:\n              schema: { $ref: \"#/components/schemas/Order\" }\n        \"404\": { description: Order not found }\ncomponents:\n  securitySchemes:\n    bearerAuth: { type: http, scheme: bearer, bearerFormat: JWT }\n  schemas:\n    Order:\n      type: object\n      required: [id, totalYen]\n      properties:\n        id: { type: string }\n        totalYen: { type: integer, minimum: 0 }",
      "OpenAPI 3.1仕様書でエンドポイント・Bearer認証・$refスキーマを単一ソース定義し、ドキュメント生成・型生成・契約テストに活用します。",
      "OpenAPI 3.1 contract defining bearer authentication, path parameters, and reusable $ref schemas for docs, SDK generation, and validation."
    ],
    "health-check": [
      "javascript",
      "// Liveness (/healthz): プロセス生存確認のみ(外部DBに依存させない -> 再起動連鎖を防止)\n// Readiness (/readyz): トラフィック受入可否(DB/Redis疎通を短いタイムアウトで確認)\nexport async function handleHealth(url, checkDb) {\n  if (url === \"/healthz\") {\n    return { status: 200, body: { status: \"alive\" } };\n  }\n  if (url === \"/readyz\") {\n    const dbOk = await Promise.race([\n      checkDb().then(() => true).catch(() => false),\n      new Promise((r) => setTimeout(() => r(false), 1500))\n    ]);\n    return dbOk\n      ? { status: 200, body: { status: \"ready\", db: \"up\" } }\n      : { status: 503, body: { status: \"not_ready\", db: \"down\" } };\n  }\n}",
      "Liveness(/healthz)は外部依存を含めずプロセス生死のみを返し、Readiness(/readyz)でDB疎通を検証してLB切り離しを制御する設計です。",
      "Separates dependency-free liveness (/healthz) from DB-checked readiness (/readyz) with a 1.5s timeout to prevent restart storms."
    ],
    "graceful-shutdown": [
      "javascript",
      "import http from \"node:http\";\n\nconst server = http.createServer((req, res) => res.end(\"ok\")).listen(8080);\n\nasync function shutdown(signal) {\n  console.log(`Received ${signal}: draining in-flight requests...`);\n  // 1. 新規接続受付を停止し、処理中リクエストの完了を待つ\n  server.close(async () => {\n    // 2. DBプールやキュー接続を安全にクローズ\n    console.log(\"Closed HTTP server and backing pools.\");\n    process.exit(0);\n  });\n  // 3. 10秒以内に終わらなければ強制終了してデプロイのハングを防止\n  setTimeout(() => process.exit(1), 10_000).unref();\n}\n\nprocess.on(\"SIGTERM\", () => shutdown(\"SIGTERM\"));\nprocess.on(\"SIGINT\", () => shutdown(\"SIGINT\"));",
      "SIGTERM受信時に新規受付停止→処理中リクエスト完走→DB接続解放→安全タイムアウト強制終了を順に行う無停止デプロイ必須実装です。",
      "Handles SIGTERM/SIGINT by closing the listener, draining active requests, cleaning up resources, and enforcing a hard exit deadline."
    ],
    "content-negotiation": [
      "javascript",
      "function respondNegotiated(req, res, records) {\n  const accept = req.headers[\"accept\"] || \"application/json\";\n  // キャッシュが Accept ごとにレスポンスを区別できるよう Vary: Accept を必ず付与\n  res.setHeader(\"Vary\", \"Accept\");\n\n  if (accept.includes(\"text/csv\")) {\n    const csv = [\"id,name\", ...records.map((r) => `${r.id},${r.name}`)].join(\"\\n\");\n    res.writeHead(200, { \"Content-Type\": \"text/csv; charset=utf-8\" });\n    return res.end(csv);\n  }\n  res.writeHead(200, { \"Content-Type\": \"application/json; charset=utf-8\" });\n  return res.end(JSON.stringify(records));\n}",
      "同一URIでAcceptヘッダに応じてJSONとCSVを出し分け、CDNやプロキシのキャッシュ汚染を防ぐためVary: Acceptを返す実装です。",
      "Negotiates JSON vs CSV representations from the Accept header while emitting Vary: Accept for cache correctness."
    ],
    "circuit-breaker": [
      "javascript",
      "class CircuitBreaker {\n  constructor({ failureThreshold = 3, cooldownMs = 10_000 } = {}) {\n    this.state = \"CLOSED\";\n    this.failures = 0;\n    this.openedAt = 0;\n    this.failureThreshold = failureThreshold;\n    this.cooldownMs = cooldownMs;\n  }\n\n  async exec(fn) {\n    if (this.state === \"OPEN\") {\n      if (Date.now() - this.openedAt < this.cooldownMs) throw new Error(\"Circuit OPEN (fail-fast)\");\n      this.state = \"HALF_OPEN\"; // クールダウン後に1回だけ回復プローブを許可\n    }\n    try {\n      const res = await fn();\n      this.failures = 0; this.state = \"CLOSED\";\n      return res;\n    } catch (err) {\n      this.failures += 1;\n      if (this.failures >= this.failureThreshold || this.state === \"HALF_OPEN\") {\n        this.state = \"OPEN\"; this.openedAt = Date.now();\n      }\n      throw err;\n    }\n  }\n}",
      "障害連続時にOPEN状態へ遷移して即座にフェイルファストし、冷却期間後にHALF_OPENで回復を確認するサーキットブレーカー状態機械です。",
      "Implements a Closed/Open/Half-Open Circuit Breaker to fail fast during downstream outages and probe recovery after cooldown."
    ],
    "exponential-backoff-retry": [
      "python",
      "import random, time\n\ndef retry_with_full_jitter(fn, max_attempts: int = 4, base_sec: float = 0.2, cap_sec: float = 5.0):\n    for attempt in range(1, max_attempts + 1):\n        try:\n            return fn()\n        except TimeoutError:\n            if attempt == max_attempts:\n                raise\n            # Full Jitter: [0, min(cap, base * 2^(attempt-1))] からランダム待機して同時再送を分散\n            ceil = min(cap_sec, base_sec * (2 ** (attempt - 1)))\n            sleep_sec = random.uniform(0, ceil)\n            time.sleep(sleep_sec)",
      "一時障害(TimeoutError/503等)に対し、上限付き指数バックオフとFull Jitterでリトライ時刻を分散し、復旧直後の再送嵐を防ぎます。",
      "Retries transient failures with capped exponential backoff and full jitter to spread retry waves across clients."
    ],
    "timeout-budget": [
      "go",
      "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"net/http\"\n\t\"time\"\n)\n\nfunc callDownstream(parentCtx context.Context, url string) error {\n\t// 親リクエストの残りタイムアウト予算(Deadline)を引き継ぎつつ上限2秒を課す\n\tctx, cancel := context.WithTimeout(parentCtx, 2*time.Second)\n\tdefer cancel()\n\n\treq, err := http.NewRequestWithContext(ctx, http.MethodGet, url, nil)\n\tif err != nil { return err }\n\tresp, err := http.DefaultClient.Do(req)\n\tif err != nil { return err }\n\tdefer resp.Body.Close()\n\tfmt.Println(\"Status:\", resp.StatusCode)\n\treturn nil\n}",
      "Goのcontext.WithTimeoutでリクエスト全体のデッドラインを下流HTTP呼び出しへ伝播し、親が既にタイムアウトした無駄な処理の継続を防ぎます。",
      "Propagates a bounded request timeout budget downstream via Go's context.WithTimeout so expired calls abort immediately."
    ],
    "backpressure": [
      "javascript",
      "import { Readable, Writable } from \"node:stream\";\nimport { pipeline } from \"node:stream/promises\";\n\n// 高速な生成元と低速な書込先を stream.pipeline で接続し自動背圧制御する\nconst fastSource = Readable.from(Array.from({ length: 5 }, (_, i) => `chunk-${i}\\n`));\nconst slowSink = new Writable({\n  highWaterMark: 16, // バッファ上限を超えると source の読み込みを自動一時停止\n  write(chunk, _enc, cb) {\n    setTimeout(() => { process.stdout.write(chunk); cb(); }, 30);\n  }\n});\n\nawait pipeline(fastSource, slowSink);",
      "Node.jsのstream.pipelineとhighWaterMarkにより、遅い消費者に合わせて生産者を自動減速させるバックプレッシャー(背圧)制御を実装します。",
      "Uses Node.js stream.pipeline with a low highWaterMark to apply automatic backpressure from a slow consumer to a fast producer."
    ],
    "distributed-tracing": [
      "http",
      "# W3C Trace Context 標準ヘッダ: version-traceId(32hex)-parentSpanId(16hex)-traceFlags\nGET /api/v1/inventory/SKU-42 HTTP/1.1\nHost: inventory.internal\ntraceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\ntracestate: vendorA=opaqueValue\n\n# 下流サービスは同じ traceId を引き継ぎ、新たな spanId を発行して親子スパン木を構築する",
      "マイクロサービス横断のトレース相関に使うW3C Trace Context(traceparent)のヘッダ構造と、traceId継承・spanId新規採番の仕組みを示します。",
      "Shows the W3C Trace Context traceparent header format used to link distributed microservice spans under one trace ID."
    ],
    "structured-logging": [
      "javascript",
      "function logJson(level, event, fields = {}) {\n  // 機密キーを自動マスクし、検索・集計しやすい1行JSON形式で出力\n  const safe = { ...fields };\n  for (const secretKey of [\"password\", \"authorization\", \"token\"]) {\n    if (secretKey in safe) safe[secretKey] = \"[REDACTED]\";\n  }\n  console.log(JSON.stringify({\n    ts: new Date().toISOString(),\n    level,\n    event,\n    ...safe\n  }));\n}\n\nlogJson(\"info\", \"order.created\", { traceId: \"4bf92f35\", orderId: \"ORD-9\", durationMs: 42, token: \"abc\" });",
      "人間向け自由文ではなくISO時刻・level・traceId・durationMsを持つJSON構造化ログを出力し、秘密情報の自動マスキングも行います。",
      "Emits single-line JSON structured logs with traceId and latency fields while redacting sensitive keys like tokens and passwords."
    ],
    "graphql-dataloader": [
      "javascript",
      "// DataLoader の核心: 同一イベントループティック内の個別 load(id) を1回のバッチSQLへ集約\nclass MiniDataLoader {\n  constructor(batchFn) {\n    this.batchFn = batchFn;\n    this.queue = [];\n  }\n  load(key) {\n    return new Promise((resolve, reject) => {\n      this.queue.push({ key, resolve, reject });\n      if (this.queue.length === 1) queueMicrotask(() => this.flush());\n    });\n  }\n  async flush() {\n    const batch = this.queue.splice(0);\n    const results = await this.batchFn(batch.map((b) => b.key));\n    batch.forEach((b, i) => b.resolve(results[i]));\n  }\n}\n\nconst userLoader = new MiniDataLoader(async (ids) => {\n  console.log(\"Single SQL: SELECT * FROM users WHERE id IN\", ids);\n  return ids.map((id) => ({ id, name: \"User-\" + id }));\n});\nPromise.all([userLoader.load(1), userLoader.load(2), userLoader.load(3)]).then(console.log);",
      "GraphQLリゾルバで多発するN+1クエリを、queueMicrotaskで同一ティックのload(id)を束ねて1回のWHERE id IN (...)に集約するDataLoaderの原理です。",
      "Demonstrates DataLoader's microtask batching mechanism that collapses N+1 GraphQL resolver calls into a single WHERE id IN query."
    ],
    "json-schema": [
      "json",
      "{\n  \"$schema\": \"https://json-schema.org/draft/2020-12/schema\",\n  \"title\": \"CreateUserPayload\",\n  \"type\": \"object\",\n  \"required\": [\"email\", \"role\"],\n  \"additionalProperties\": false,\n  \"properties\": {\n    \"email\": { \"type\": \"string\", \"format\": \"email\" },\n    \"role\": { \"enum\": [\"admin\", \"member\", \"viewer\"] },\n    \"age\": { \"type\": \"integer\", \"minimum\": 13, \"maximum\": 130 }\n  }\n}",
      "JSON Schema Draft 2020-12で必須項目・型・enum・範囲を定義し、additionalProperties: falseで想定外フィールド混入(Mass Assignment)を防ぎます。",
      "JSON Schema Draft 2020-12 contract validating email format, allowed enum roles, bounds, and rejecting unexpected fields."
    ],
    "json-rpc": [
      "json",
      "{\n  \"request\": {\n    \"jsonrpc\": \"2.0\",\n    \"method\": \"ledger.transfer\",\n    \"params\": { \"from\": \"acc_1\", \"to\": \"acc_2\", \"amount\": 500 },\n    \"id\": \"req-789\"\n  },\n  \"errorResponse\": {\n    \"jsonrpc\": \"2.0\",\n    \"error\": { \"code\": -32602, \"message\": \"Invalid params\", \"data\": { \"field\": \"amount\" } },\n    \"id\": \"req-789\"\n  }\n}",
      "HTTPメソッドやURIではなくmethod/params/idでRPC呼び出しと標準エラーコード(-32602等)をやり取りするJSON-RPC 2.0のメッセージ形式です。",
      "Shows a JSON-RPC 2.0 request envelope and matching standardized error response (-32602 Invalid params) correlated by id."
    ],
    "request-coalescing": [
      "javascript",
      "// Singleflight (リクエストコアレッシング): 同一キーの並列キャッシュミスを1回のDB問い合わせに統合\nconst inflight = new Map();\n\nasync function singleflight(key, fetchFn) {\n  if (inflight.has(key)) return inflight.get(key);\n  const promise = Promise.resolve().then(fetchFn).finally(() => inflight.delete(key));\n  inflight.set(key, promise);\n  return promise;\n}\n\nlet dbCalls = 0;\nconst load = () => singleflight(\"hot:item:1\", async () => ({ call: ++dbCalls, price: 980 }));\nPromise.all([load(), load(), load()]).then((res) => console.log(res, \"DB calls:\", dbCalls)); // DB calls: 1",
      "ホットキー失効時に殺到する同一リクエストのPromiseを共有し、バックエンドへの問い合わせを1回だけに抑えるSingleflightパターンです。",
      "Coalesces concurrent identical cache-miss fetches into one shared in-flight Promise (Singleflight), preventing thundering herds."
    ],
    "outbox-pattern": [
      "sql",
      "-- 1. 業務データ更新とイベント記録を同一ACIDトランザクションで確定(二重書き込み不整合を防止)\nBEGIN;\nINSERT INTO orders (id, customer_id, total_yen) VALUES ('ord_99', 'cust_7', 4200);\nINSERT INTO outbox_events (id, aggregate_id, event_type, payload)\nVALUES ('evt_99', 'ord_99', 'OrderCreated', '{\"orderId\":\"ord_99\",\"totalYen\":4200}');\nCOMMIT;\n\n-- 2. リレーワーカーが並列安全に未送信イベントをロック取得 (PostgreSQL)\nSELECT id, event_type, payload\nFROM outbox_events\nWHERE published_at IS NULL\nORDER BY created_at\nFOR UPDATE SKIP LOCKED\nLIMIT 50;",
      "DB更新とイベント発行の二重書き込み失敗をなくすTransactional Outboxと、並列ワーカー競合を防ぐFOR UPDATE SKIP LOCKEDのSQL実装です。",
      "Atomically writes business rows and outbox_events in one ACID transaction, then safely polls pending events via FOR UPDATE SKIP LOCKED."
    ],
    "token-leaky-bucket": [
      "python",
      "import time\n\nclass TokenBucket:\n    def __init__(self, capacity: float, refill_per_sec: float):\n        self.capacity = capacity\n        self.refill_per_sec = refill_per_sec\n        self.tokens = capacity\n        self.last = time.monotonic()\n\n    def allow(self, cost: float = 1.0) -> bool:\n        now = time.monotonic()\n        self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.refill_per_sec)\n        self.last = now\n        if self.tokens >= cost:\n            self.tokens -= cost\n            return True\n        return False\n\ntb = TokenBucket(capacity=3, refill_per_sec=1.0)\nprint([tb.allow() for _ in range(5)])  # [True, True, True, False, False]",
      "単調クロック(time.monotonic)で経過時間分のトークンを補充し、定常レート制限と一時的なバースト許容(capacity)を両立するToken Bucket実装です。",
      "Token Bucket rate limiter using time.monotonic() to refill at a steady rate while permitting bounded bursts up to capacity."
    ],
    "twelve-factor-config": [
      "javascript",
      "// 12-Factor App III: 設定をコードから分離し、起動時に必須環境変数を即検証(Fail Fast)\nfunction loadConfig(env = process.env) {\n  const required = [\"DATABASE_URL\", \"JWT_SECRET\"];\n  const missing = required.filter((k) => !env[k] || !env[k].trim());\n  if (missing.length > 0) {\n    throw new Error(`Missing required env vars: ${missing.join(\", \")}`);\n  }\n  const port = Number(env.PORT || 8080);\n  if (!Number.isInteger(port) || port < 1 || port > 65535) {\n    throw new Error(`Invalid PORT: ${env.PORT}`);\n  }\n  return Object.freeze({ databaseUrl: env.DATABASE_URL, jwtSecret: env.JWT_SECRET, port });\n}",
      "設定をハードコードせず環境変数から読み込み、起動直後に必須項目や型を厳密検証して不変オブジェクト化する12-Factor準拠パターンです。",
      "Loads configuration strictly from environment variables and fails fast at startup on missing secrets or invalid port values."
    ]
  });
})();
