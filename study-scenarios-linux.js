(function () {
  "use strict";

  window.IT_STUDY_SCENARIOS = window.IT_STUDY_SCENARIOS || [];

  var LINUX_SCENARIOS = [
    // =========================================================================
    // 1. LPI Linux Essentials（6問）
    // =========================================================================
    {
      id: "sc-lnx2-le-oss-license",
      termId: "software-license",
      examCodes: ["linux-essentials", "linuc1"],
      domain: "オープンソースライセンス",
      prompt: "あるソフトウェア企業は、自社で商用販売するプロプライエタリ（ソース非公開）のデスクトップ製品に、オープンソースのライブラリを組み込んでバイナリ配布する計画を立てている。組み込んだライブラリの改変・リンクによって自社製品のソースコード全体まで公開義務が生じるコピーレフト条項を避けつつ、特許ライセンスの明示的付与も受けたい場合、採用すべきライセンス要件の判断として最も適切なものはどれか。",
      choices: [
        "GPLv3 のライブラリを静的リンクすれば、ソースコードの改変を行わない限り自社製品全体のソース公開義務は一切発生しない",
        "コピーレフトを持つ GPL 系ではなく、著作権表示・免責事項の保持などを条件にクローズドソース製品への組み込みを認める MIT や Apache License 2.0（特許条項あり）のライブラリを選定する",
        "GPLv2 と MIT はどちらもオープンソースライセンスであるため、商用利用時のソースコード公開義務に法的な違いはない",
        "Apache License 2.0 は強いコピーレフト（感染性）を持つため、社内利用のみであってもソースコードの一般公開が義務付けられる"
      ],
      correct: 1,
      explanation: "MIT ライセンスや Apache License 2.0 はパーミッシブ（寛容型）ライセンスであり、著作権表示やライセンス文の記載などの条件を満たせばプロプライエタリ製品に組み込んでも自社部分のソース公開義務は生じません。さらに Apache 2.0 は明示的な特許ライセンス条項と特許報復条項を備えています。GPLv2/v3 は強いコピーレフトを持ち、ライブラリを静的・動的リンクして二次的著作物として配布する場合は原則として結合製品全体のソースコードを同一ライセンスで公開する義務が生じます。なお GPL でも外部へ配布せず社内利用のみであれば公開義務は発生しません（AGPL のネットワーク提供を除く）。"
    },
    {
      id: "sc-lnx2-le-redirection-pipe",
      termId: "shell-redirection",
      examCodes: ["linux-essentials", "linuc1", "lpic1"],
      domain: "シェル・リダイレクトとパイプ",
      prompt: "夜間バッチ `backup.sh` の実行時、標準出力（FD 1）と標準エラー出力（FD 2）の両方をまとめて `/var/log/backup.log` に保存したうえで、同じ内容を画面（標準出力）にもリアルタイム表示させたい。担当者が `backup.sh 2>&1 > /var/log/backup.log` を実行したところ、エラーメッセージだけが画面に出てログファイルに記録されなかった。原因と要件を満たす正しいコマンドはどれか。",
      choices: [
        "リダイレクト記号 `>` は標準エラー専用であり、標準出力を保存するには必ず `1>>` と `2>>` を別ファイルに指定する必要がある",
        "パイプ `|` は標準出力と標準エラー出力の両方を自動的に次コマンドへ渡すため、`backup.sh | cat > /var/log/backup.log` と書けばよい",
        "シェルはリダイレクトを左から順に評価するため、`2>&1` を先に書くと FD 2 が元の端末（標準出力）に紐づいたままになる。要件を満たすには `backup.sh 2>&1 | tee /var/log/backup.log` を使用する",
        "`backup.sh > /var/log/backup.log 2>&1` と書けばログ保存と画面へのリアルタイム出力の両方を同時に実現できる"
      ],
      correct: 2,
      explanation: "Bash などのシェルはリダイレクトを左から右へ順に評価します。`2>&1 > /var/log/backup.log` では最初に FD 2 を「その時点の FD 1（端末）」へ複製し、次に FD 1 だけをファイルへ切り替えるため、標準エラーは端末に残ってしまいます。ログファイル保存と画面表示を両立するには、`2>&1` で標準エラーを標準出力へ合流させたうえでパイプで `tee` に渡す `backup.sh 2>&1 | tee /var/log/backup.log`（追記なら `tee -a`）が正解です。`> file 2>&1` は両方ファイルへ保存しますが画面には表示されず、通常のパイプ `|` だけでは標準出力しか次コマンドへ渡りません。"
    },
    {
      id: "sc-lnx2-le-dir-exec-perm",
      termId: "chmod",
      examCodes: ["linux-essentials", "linuc1", "lpic1"],
      domain: "ファイル・ディレクトリ権限",
      prompt: "開発用サーバで `ls -ld /srv/reports` を確認したところ `drwxr--r-- 2 root devs 4096 ... /srv/reports` となっており、内部には `-rw-r--r-- 1 root devs 1200 ... summary.txt` が置かれている。`devs` グループ所属の一般ユーザー `alice` が `cd /srv/reports` や `cat /srv/reports/summary.txt` を実行すると `Permission denied` となるが、`ls /srv/reports` ではファイル名一覧だけが見えている。原因と最小限の修正コマンドはどれか。",
      choices: [
        "ディレクトリにグループ実行権（`x`）がないためパス横断や内部ファイルへのアクセスが拒否されている。`chmod g+x /srv/reports`（権限 `754` 相当）を付与する",
        "`summary.txt` に実行権（`x`）がないため `cat` で読み取れない。`chmod g+x /srv/reports/summary.txt` を実行する",
        "ディレクトリの読み取り権（`r`）と書き込み権（`w`）の両方がないと内部ファイルの読み取りができないため、`chmod 777 /srv/reports` を実行する",
        "`summary.txt` の所有者が `root` のままではグループメンバーが読めないため、`chown alice /srv/reports/summary.txt` が必須である"
      ],
      correct: 0,
      explanation: "Linux のディレクトリにおいて、`r` 権限は「ファイル名一覧の取得（`ls`）」のみを許可し、ディレクトリ内への移動（`cd`）や配下ファイルの inode 参照・読み取り（`cat`、`ls -l`）にはディレクトリ自身の実行権（`x`：サーチ／トラバース権限）が必須です。したがって `chmod g+x /srv/reports` でグループへ `x` を付与するのが最小権限に沿う正解です。テキストファイルの読み取りにファイル側の `x` やディレクトリ側の `w` は不要であり、`summary.txt` には既にグループ `r` があるため所有者変更も不要です。"
    },
    {
      id: "sc-lnx2-le-tar-compression",
      termId: "tar-gzip-xz",
      examCodes: ["linux-essentials", "linuc1", "lpic1"],
      domain: "アーカイブと圧縮",
      prompt: "運用担当者が `/var/log/app` 配下の大量のテキストログ（約 4 GB）を長期間コールドアーカイブ保存するため、圧縮時間を多少かけてでもファイルサイズを最小化したい。さらに展開テスト時は既存の `/var/log/app` を上書きせず、事前に中身を確認したうえで `/tmp/restore` 配下に安全に展開したい。適切なコマンドの組み合わせはどれか。",
      choices: [
        "`tar -czf app.tar.gz /var/log/app` で最高圧縮率のアーカイブを作成し、`tar -xf app.tar.gz /tmp/restore` で展開先を指定する",
        "`gzip -r /var/log/app` で単一のアーカイブファイルを作成し、`tar -tvf app.gz` で中身を確認する",
        "`tar -cjf app.tar.bz2 /var/log/app` で作成すれば必ず xz より高圧縮・高速になり、`tar -df app.tar.bz2` で `/tmp/restore` に展開できる",
        "`tar -cJf app.tar.xz /var/log/app` で高圧縮な xz アーカイブを作成し、`tar -tJf app.tar.xz` で内容一覧を確認後、`tar -xJf app.tar.xz -C /tmp/restore` で指定ディレクトリへ展開する"
      ],
      correct: 3,
      explanation: "Linux の代表的な圧縮方式では、`gzip`（`-z`）が高速・標準圧縮、`bzip2`（`-j`）が中間、`xz`（`-J`）が CPU 負荷・時間は大きいものの最も高い圧縮率（特にテキストログで顕著）を実現します。また `tar -t` で展開前にファイル一覧を確認でき、展開先ディレクトリ変更には `-C <dir>` オプションを使用します。`tar -xf archive /tmp/restore` はアーカイブ内の `/tmp/restore` というメンバだけを抽出する指定になってしまい、`gzip -r` は各ファイルを個別に `.gz` 化するだけで単一アーカイブにはなりません。`tar -d` は差分比較（`--diff`）オプションです。"
    },
    {
      id: "sc-lnx2-le-passwd-shadow",
      termId: "file-permission",
      examCodes: ["linux-essentials", "linuc1", "lpic1"],
      domain: "ユーザー・グループ管理と認証ファイル",
      prompt: "Linux サーバで一般ユーザーが `grep '^www-data:' /etc/passwd` を実行したところ `www-data:x:33:33:www-data:/var/www:/usr/sbin/nologin` と表示された。一方、同じ一般ユーザーが `/etc/shadow` を開こうとすると `Permission denied` となった。この設計と出力内容に関する解釈として正しいものはどれか。",
      choices: [
        "第 2 フィールドの `x` はアカウントがロックされていることを意味し、一般ユーザーが `/etc/passwd` を読める設定は重大な設定ミスである",
        "UID/GID とユーザー名の対応解決（`ls -l` 等）のため `/etc/passwd` は全ユーザー読み取り可（`644`）とする一方、パスワードハッシュと有効期限は `/etc/shadow` に分離して特権ユーザーのみ参照可能とし、さらにログインシェル `/usr/sbin/nologin` で対話ログインを禁止している",
        "`/etc/shadow` には暗号化されていない平文パスワードが保存されているためアクセス制限が掛けられており、`www-data` の補助グループ一覧も `/etc/shadow` で管理される",
        "第 3・第 4 フィールドの `33:33` はパスワードの最小・最大有効日数であり、サービスアカウントでも `/bin/bash` を設定しないとデーモンを起動できない"
      ],
      correct: 1,
      explanation: "Linux では `ls -l` や `ps` などの一般コマンドが UID をユーザー名に変換するため `/etc/passwd` は全ユーザーから読み取り可能（`0644`）である必要があります。そのままパスワードハッシュを置くとオフライン辞書攻撃の対象になるため、第 2 フィールドにプレースホルダ `x` を置き、実際のソルト付きパスワードハッシュや有効期限を `/etc/shadow`（`0640` や `0000`）へ分離するシャドウパスワード方式を採用しています。第 3・第 4 フィールドは UID・プライマリ GID であり、補助グループは `/etc/group` で管理されます。サービスアカウントは対話ログインを防ぐため `/usr/sbin/nologin` にするのが標準であり、デーモン起動自体は可能です。"
    },
    {
      id: "sc-lnx2-le-proc-net-triage",
      termId: "process",
      examCodes: ["linux-essentials", "linuc1", "lpic1"],
      domain: "プロセス管理・ネットワーク疎通基本",
      prompt: "Web アプリのバックグラウンドプロセス（PID 4820）が応答しなくなり、クライアントから HTTP 接続できない。まずホスト上で TCP 8080 番がリッスンされているか確認し、問題が解消しない場合は開いているデータベース接続や書きかけのファイルを安全にクローズさせながらプロセスを終了させたい。最初に採るべき手順として最も適切なものはどれか。",
      choices: [
        "直ちに `kill -9 4820` を実行して強制終了したあと、`ping 127.0.0.1:8080` で TCP 8080 番のポート疎通を確認する",
        "`ip route` で 8080 番ポートのプロセス名を確認し、`kill -1 4820` でプロセスを必ず即座に終了させる",
        "`ss -tlnp`（または `ss -tlpn`）で TCP 8080 番のリッスン状態と PID を確認し、終了時はまず `kill -15 4820`（SIGTERM）を送ってアプリに終了処理の機会を与え、応答しない場合に限って `kill -9` を検討する",
        "`top` でロードアベレージが 0 になるまで待機すれば、ハングしたプロセスは自動的に SIGKILL で再起動される"
      ],
      correct: 2,
      explanation: "`ss -tlnp` はリッスン中の TCP ソケット（`-tl`）を名前解決せず数値表示（`-n`）し、該当プロセス情報（`-p`）とともに確認できる標準コマンドです。プロセス終了時はまずデフォルトシグナルの `SIGTERM`（`kill -15` / `kill 4820`）を送り、アプリケーションがトラップしてバッファフラッシュやソケット切断などのクリーンアップを完了できるようにします。`kill -9`（SIGKILL）はプロセスに捕捉させず強制終了するためデータ破損の危険があり最終手段です。また `ping` は ICMP 用であり TCP ポート番号指定はできず、`kill -1`（SIGHUP）は通常設定リロードに使われます。"
    },

    // =========================================================================
    // 2. LinuC レベル1（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l1-fstab-uuid-rescue",
      termId: "fstab",
      examCodes: ["linuc1", "lpic1"],
      domain: "ファイルシステム・起動トラブルシュート",
      prompt: "本番 Linux サーバにデータ用ディスクを追加して再起動したところ、カーネル認識順がズレて `/etc/fstab` に記述した `/dev/sdb1` のマウントに失敗し、Emergency Mode（緊急シェル）へ落ちた。現在ルートファイルシステム `/` は読み取り専用（ro）でマウントされている。安全に復旧し、再発も防ぐ手順として最も適切なものはどれか。",
      choices: [
        "Emergency Mode で直接 `/etc/fstab` を編集して `/dev/sdc1` へ書き換え、直ちに `reboot -f` を実行する",
        "`mkfs.ext4 /dev/sdb1` を再実行してファイルシステムを初期化すれば、`/etc/fstab` を変更せずに通常起動できる",
        "Emergency Mode で `rm /etc/fstab` を行って設定を削除し、起動後に毎回手動で `mount` する運用に切り替える",
        "`mount -o remount,rw /` でルートを読み書き可能にしたうえで `blkid` で対象パーティションの UUID を調べ、`/etc/fstab` を `UUID=...` 形式（必要に応じて非必須ボリュームへ `nofail` オプション付与）へ修正し、`mount -a` で検証してから再起動する"
      ],
      correct: 3,
      explanation: "デバイス名（`/dev/sdb1` 等）はディスク追加やコントローラ初期化順序で変わり得るため、`/etc/fstab` には `blkid` や `lsblk -f` で取得した不変の `UUID=`（または `LABEL=`）を使うのが原則です。Emergency Mode で `/` が読み取り専用のままでは `/etc/fstab` を保存できないため、まず `mount -o remount,rw /` で再マウントします。またデータ用など起動必須でない外部ボリュームには `nofail` を付けると欠損時でも起動停止を防げ、再起動前に `mount -a`（または `findmnt --verify`）で構文・マウント検証を行うのが鉄則です。`mkfs.ext4` は既存データを破壊します。"
    },
    {
      id: "sc-lnx2-l1-special-perm-umask",
      termId: "sticky-bit",
      examCodes: ["linuc1", "lpic1", "linux-essentials"],
      domain: "特殊権限と umask",
      prompt: "開発チーム `devteam` 専用の共有ディレクトリ `/srv/share` を設計している。要件は (1) メンバー全員が自由にファイル作成・編集できる、(2) 誰が作成したファイル・サブディレクトリも所有グループが自動的に `devteam` になる、(3) 他人が作成したファイルを誤って削除・リネームできないようにする、(4) 新規作成ファイルのグループ書き込み権を既定で有効にする、の 4 点である。最も適切な設定はどれか。",
      choices: [
        "`chgrp devteam /srv/share` のあと `chmod 3770 /srv/share`（SGID + スティッキービット）を設定し、メンバーの `umask` を `0002` に設定する",
        "`chmod 4777 /srv/share`（SUID）を設定し、メンバーの `umask` を `0022` のままにしておく",
        "`chmod 1777 /srv/share` のみを設定すれば、新規ファイルの所有グループも自動的に `devteam` へ継承される",
        "`chmod 2770 /srv/share`（SGID のみ）を設定すれば、同じ `devteam` メンバー同士による他人ファイルの削除も自動的に禁止される"
      ],
      correct: 0,
      explanation: "ディレクトリに対する SGID（`2000`）は配下に新規作成されるファイル・サブディレクトリの所有グループを親ディレクトリと同一（`devteam`）に継承させ、スティッキービット（`1000`）はディレクトリに書き込み権があっても所有者・ディレクトリ所有者・root 以外による削除やリネームを禁止します。両方を組み合わせた `3770`（`drwxrws--T` / `drwxrws--t`）に加え、既定 `umask 0022` だと新規ファイルが `644`（グループ書込不可）になるため、`umask 0002` にしてグループ書き込み可（`664`/`775`）にするのが正解です。SUID（`4000`）は Linux のディレクトリではグループ継承を行わず、`1777` 単独ではグループ継承が効きません。"
    },
    {
      id: "sc-lnx2-l1-hardlink-vs-symlink",
      termId: "hard-link",
      examCodes: ["linuc1", "lpic1", "linux-essentials"],
      domain: "リンクと inode の仕組み",
      prompt: "管理者が `/var/data/app.conf`（`/var` は独立パーティション）へのリンクを `/etc/app/app.conf`（`/` パーティション）に作ろうとして `ln /var/data/app.conf /etc/app/app.conf` を実行したところ、`ln: failed to create hard link ...: Invalid cross-device link` というエラーが出た。この現象の原因と、リンク方式の挙動差に関する正しい説明はどれか。",
      choices: [
        "ハードリンクは root 権限がないと作成できないためエラーとなった。`sudo ln` を使えば別パーティション間でもハードリンクを作成できる",
        "ハードリンクは元ファイルのコピーを自動同期する仕組みのため、`/etc` 配下では仕様上禁止されている",
        "ハードリンクは同一ファイルシステム内の inode 番号を直接共有するため別ファイルシステムを跨げない。`/var` と `/` の間ではパス文字列を参照するシンボリックリンク（`ln -s`）を使う必要があるが、元ファイルを削除するとダングリング（リンク切れ）になる点に注意する",
        "シンボリックリンク（`ln -s`）を作成すれば同一 inode を共有するため、元ファイル `/var/data/app.conf` を削除しても `/etc/app/app.conf` から引き続きデータを読み取れる"
      ],
      correct: 2,
      explanation: "inode 番号は各ファイルシステム内で一意に管理されるため、同一 inode を直接参照するハードリンクは異なるファイルシステム（マウントポイント）を跨いで作成できず `EXDEV`（Invalid cross-device link）エラーになります。別パーティション間やディレクトリへのリンクには、独立した inode に参照先パス文字列を格納するシンボリックリンク（`ln -s`）を使います。元ファイルを削除した場合、ハードリンクはリンクカウントが 0 になるまでデータが残りますが、シンボリックリンクは参照先を失いリンク切れ（dangling symlink）になります。"
    },
    {
      id: "sc-lnx2-l1-systemd-target-deps",
      termId: "systemd-target",
      examCodes: ["linuc1", "lpic1"],
      domain: "systemd ユニットとターゲット管理",
      prompt: "GUI がインストールされたサーバをヘッドレス運用へ変更するため、次回以降の起動時は恒久的に CUI（マルチユーザー）で起動するようにしたい。また自社アプリユニット `webapp.service` で `Requires=postgresql.service` と記述したのに、`postgresql.service` の起動完了を待たずに `webapp.service` が同時起動して接続エラーになっている。両方の課題を正しく解決する設定はどれか。",
      choices: [
        "`systemctl isolate multi-user.target` を実行すれば次回再起動後も恒久的に CUI 起動となり、`Requires=` を `Wants=` へ変えれば必ず起動順序が保証される",
        "`systemctl set-default multi-user.target` でデフォルトターゲットを恒久変更し、`webapp.service` の `[Unit]` セクションに `After=postgresql.service` を追加して起動順序を明示する",
        "`/etc/inittab` のデフォルトランレベルを `3` に書き換え、`webapp.service` に `Before=postgresql.service` を追加する",
        "`systemctl disable graphical.target` を実行し、`webapp.service` には `Requires=` を削除して `After=postgresql.service` だけを残せば PostgreSQL も自動起動される"
      ],
      correct: 1,
      explanation: "`systemctl set-default multi-user.target` は `/etc/systemd/system/default.target` のシンボリックリンクを書き換えて次回起動時のターゲットを永続変更します（`isolate` は現在のランタイム切替のみ）。また systemd では依存関係（`Requires=` / `Wants=`）と起動順序（`After=` / `Before=`）が意図的に分離されており、`Requires=` だけでは並列起動されてしまいます。起動順序を保証するには `After=postgresql.service` の併記が必須です。逆に `After=` だけでは対象ユニットの起動をトリガーしません。また現代の systemd 環境では `/etc/inittab` は使用されません。"
    },
    {
      id: "sc-lnx2-l1-pkg-apt-dnf",
      termId: "package-manager",
      examCodes: ["linuc1", "lpic1", "linux-essentials"],
      domain: "パッケージ管理（DEB / RPM 系）",
      prompt: "Debian/Ubuntu サーバにベンダーから提供されたローカルパッケージ `./monitoring-agent.deb` を `dpkg -i ./monitoring-agent.deb` で導入したところ、依存ライブラリ不足による `dependency problems - leaving unconfigured` エラーが発生した。また別件で不要になった `nginx` パッケージを設定ファイル（`/etc/nginx/`）ごと完全に削除したい。最も適切なコマンド操作はどれか。",
      choices: [
        "`apt install ./monitoring-agent.deb`（または直後に `apt-get -f install`）でリポジトリから不足依存関係を自動解決して導入し、不要パッケージは `apt purge nginx` で設定ファイルごと削除する",
        "`dpkg -i --force-all ./monitoring-agent.deb` で依存関係を無視して強制完了させ、`apt remove nginx` を実行すれば `/etc/nginx/` も自動削除される",
        "`rpm -Uvh ./monitoring-agent.deb` を使えば Debian 系でも依存関係を自動解決でき、`dpkg -r nginx` で設定ファイルまで完全消去できる",
        "`apt update` だけを実行すれば未設定パッケージの依存関係が自動的にダウンロードされ、設定ファイル削除には `apt autoremove` のみを行えばよい"
      ],
      correct: 0,
      explanation: "低レベルツールの `dpkg -i`（RPM 系では `rpm -ivh`）はリポジトリへのアクセス機能を持たないため、不足している依存パッケージを自動取得できません。高レベルツールの `apt install ./monitoring-agent.deb`（RHEL 系では `dnf install ./pkg.rpm`）を使うか、`dpkg -i` 失敗直後に `apt-get -f install`（`--fix-broken`）を実行することで依存関係を自動解決できます。また `apt remove` や `dpkg -r` は `/etc` 配下の設定ファイルを残すため、設定ごと完全削除するには `apt purge`（`dpkg -P`）を使います。`--force-all` は依存破損のまま導入して実行時エラーを招きます。"
    },
    {
      id: "sc-lnx2-l1-cron-vs-systemd-timer",
      termId: "cron-systemd-timer",
      examCodes: ["linuc1", "lpic1"],
      domain: "定期ジョブ管理（cron / systemd timer）",
      prompt: "開発者が `crontab -e` に `0 3 * * * /usr/local/bin/dump.sh > /var/backups/db-$(date +%F).sql` と登録したところ、手動実行では成功するのに cron 経由だと途中でコマンドエラーになる。さらにメンテナンス停止で午前 3 時をまたいだ場合でも、サーバ起動直後に未実行分を 1 回キャッチアップ実行し、出力ログも `journald` で一元管理したい。原因と改善策として最も適切なものはどれか。",
      choices: [
        "cron の時刻フィールドが 6 列必要なのに 5 列しかないことが原因であり、`crontab` に `Persistent=true` を追記すれば停止中のジョブも自動補完される",
        "`cron` は root 以外のユーザーのジョブを実行できないためエラーとなっており、`/etc/crontab` に `SHELL=/bin/sh` を書けば `%` の扱いも自動的に無効化される",
        "`$(date +%F)` のコマンド置換自体が cron では一切使用不可であり、`at` コマンドに毎日手動登録し直す以外に方法はない",
        "crontab 内の `%` は改行文字として解釈されるため `\\%` へエスケープが必要（さらに cron の最小 `PATH` にも注意）であり、停止中のキャッチアップと `journald` 統合まで満たすには `OnCalendar=*-*-* 03:00:00` と `Persistent=true` を設定した systemd `.timer` + `.service` へ移行するのが最適である"
      ],
      correct: 3,
      explanation: "Vixie cron の仕様上、コマンド行中の `%` はエスケープ（`\\%`）しない限り改行として扱われ、`date +%F` が途中で分断されて構文エラーになります（また cron は最小限の `PATH` しか持たない点も頻出の罠です）。さらに通常の cron は停止中に逃したジョブを補完しません。systemd タイマーユニットで `OnCalendar=` と `Persistent=true` を設定すれば、最終実行時刻を記録して起動後に未実行分を自動キャッチアップでき、実行結果の標準出力・標準エラーも `journalctl -u` で一元管理できます。"
    },

    // =========================================================================
    // 3. LPIC-1（6問）
    // =========================================================================
    {
      id: "sc-lnx2-lpic1-log-pipeline",
      termId: "grep",
      examCodes: ["lpic1", "linuc1", "linux-essentials"],
      domain: "テキスト処理・ログ集計パイプライン",
      prompt: "Web サーバの `/var/log/app` 配下にはスペース文字を含むファイル名（例：`access 2026-05.log`）が混在している。これら全 `.log` ファイルから HTTP ステータス `500` を含む行を抽出し、先頭フィールドにあるクライアント IP ごとの件数を集計して上位 5 件を表示したい。ファイル名の空白で誤動作せず、正確に件数集計できるコマンドはどれか。",
      choices: [
        "`find /var/log/app -name '*.log' | xargs grep ' 500 ' | awk '{print $1}' | uniq -c | head -n 5`",
        "`grep -r ' 500 ' /var/log/app/*.log | cut -d' ' -f1 | sort -u | head -n 5`",
        "`find /var/log/app -name '*.log' -print0 | xargs -0 grep -h ' 500 ' | awk '{print $1}' | sort | uniq -c | sort -rn | head -n 5`",
        "`find /var/log/app -name '*.log' -exec awk '$9==500 {print $1}' {} + | uniq -c | sort -n | tail -n 5`"
      ],
      correct: 2,
      explanation: "空白を含むファイル名を `find | xargs` へ渡すと空白で引数分割されてエラーになるため、`-print0 | xargs -0` で NULL 文字区切りにするのが鉄則です。さらに複数ファイル検索時に `grep` が行頭へ付けるファイル名プレフィックスを `-h`（`--no-filename`）で抑止して `awk '{print $1}'` で IP を抽出し、`uniq -c` は隣接する重複行しか数えないため必ず事前に `sort` してから `uniq -c | sort -rn | head -n 5` で降順上位 5 件を出します。他の選択肢は空白ファイル名で壊れる、`sort` を省略して `uniq -c` が正しく集計できない、`sort -u` で件数を失うなどの欠陥があります。"
    },
    {
      id: "sc-lnx2-lpic1-grub2-boot-param",
      termId: "grub2",
      examCodes: ["lpic1", "linuc1"],
      domain: "ブートローダ（GRUB2）運用",
      prompt: "管理者がカーネルブートパラメータに `crashkernel=auto` とシリアルコンソール出力 `console=ttyS0,115200n8` を永続追加しようとして `/etc/default/grub` の `GRUB_CMDLINE_LINUX` を編集し再起動したが、起動後に `cat /proc/cmdline` を確認しても新パラメータが一切反映されていなかった。原因と、今後の緊急時に 1 回だけレスキューモードで起動する操作の組み合わせとして正しいものはどれか。",
      choices: [
        "`/etc/default/grub` は BIOS 環境専用であり、UEFI 環境では `/proc/cmdline` を直接エディタで編集して保存する必要がある",
        "`/etc/default/grub` の編集だけでは `grub.cfg` に反映されないため `grub2-mkconfig`（または Debian 系の `update-grub`）で再生成が必要である。また 1 回限りのレスキュー起動は GRUB2 メニューで `e` を押し、`linux` 行末尾に `systemd.unit=rescue.target` を追記して `Ctrl+x` で起動する",
        "`/etc/default/grub` 編集後に `systemctl reload grub2` を実行しなかったことが原因であり、緊急起動時は GRUB2 メニューで `c` を押して `reboot` を入力する",
        "`grub.cfg` は起動時に毎回自動再生成される仕様のため、`/etc/default/grub` の書式ミスではなく `initramfs` の再構築（`dracut`）漏れだけが原因である"
      ],
      correct: 1,
      explanation: "`/etc/default/grub` は設定テンプレートに過ぎず、編集後は必ず `grub2-mkconfig -o /boot/grub2/grub.cfg`（ディストリビューションにより EFI パスまたは `update-grub`）を実行して GRUB2 実体設定へ反映する必要があります（RHEL 9 等 BLS 環境では `grubby --update-kernel=ALL --args=...` も利用可能）。また一時的に 1 回だけブートパラメータを変えるには、GRUB2 メニュー画面で対象エントリを選び `e` キーで編集画面に入り、`linux`（または `linuxefi`）行の末尾に `systemd.unit=rescue.target` などを追記して `Ctrl+x`（または `F10`）で起動します。`/proc/cmdline` は読み取り専用のカーネル情報であり編集できません。"
    },
    {
      id: "sc-lnx2-lpic1-inode-exhaustion",
      termId: "inode",
      examCodes: ["lpic1", "linuc1"],
      domain: "ファイルシステム障害切り分け",
      prompt: "バッチサーバでアプリが `No space left on device` エラーを吐いてファイルを作成できなくなった。管理者が `df -h` を実行すると `/var`（ext4）の使用率は `42%`（空き 60 GB 以上）と表示された。次に確認すべきコマンドと、考えられる最も有力な原因および対処法はどれか。",
      choices: [
        "`free -m` を確認し、スワップ領域が 100% のためファイル作成が失敗しているので `swapon` でスワップを追加する",
        "`lsblk` を確認し、ext4 は単一ファイル 4 GB 上限に達すると全書き込みを拒否するため XFS へオンライン変換する",
        "`tune2fs -O +inode /dev/sda2` をオンライン実行すれば ext4 の inode 総数を即座に倍増できる",
        "`df -i` を確認する。`IUse%` が `100%` なら大量の小ファイル（メールキューやセッションファイル等）による inode 枯渇が原因であり、ファイル数が異常に多いディレクトリを特定して不要ファイルを削除すれば空き inode が回復する"
      ],
      correct: 3,
      explanation: "ext4 などのファイルシステムでは、データブロック容量（`df -h`）に余裕があっても、ファイルごとに 1 つ消費する inode テーブルが上限に達すると新規ファイル作成が `ENOSPC`（No space left on device）で失敗します。`df -i` で `IUse% 100%` を確認し、`for d in /var/*; do echo \"$(find \"$d\" | wc -l) $d\"; done` などで大量の小ファイル（`/var/spool/postfix/maildrop` や一時セッション等）を特定・削除します。ext4 の inode 総数は `mkfs.ext4` 作成時に固定されるためオンライン増加はできず、XFS へのオンライン変換も存在しません。"
    },
    {
      id: "sc-lnx2-lpic1-ssh-key-auth",
      termId: "ssh",
      examCodes: ["lpic1", "linuc1", "linux-essentials"],
      domain: "SSH 公開鍵認証と sshd_config 堅牢化",
      prompt: "SSH のパスワード認証を廃止して公開鍵認証へ移行するため、ユーザー `ops` のホームに公開鍵を配置したが、`ssh -i ~/.ssh/id_ed25519 ops@server` を実行すると鍵が拒否されてパスワード入力を求められる。サーバ側 `/var/log/secure` には `Authentication refused: bad ownership or modes for file /home/ops/.ssh/authorized_keys` と記録されていた。正しい修正と `sshd_config` 堅牢化手順はどれか。",
      choices: [
        "`chmod 700 /home/ops/.ssh` と `chmod 600 /home/ops/.ssh/authorized_keys`（および所有者 `ops`）へ修正して公開鍵ログインの疎通を確認したあと、`sshd_config` で `PermitRootLogin no` / `PasswordAuthentication no` を設定し、`sshd -t` で構文検証してから `systemctl reload sshd` を実行する",
        "`sshd_config` で `StrictModes no` を設定し、`authorized_keys` を `chmod 666` にして誰でも読み書きできるようにする",
        "公開鍵認証を有効化する前に、まず `PasswordAuthentication no` を設定して即座に `systemctl restart sshd` を実行し、現在の SSH セッションも一旦切断して確認する",
        "`id_ed25519`（秘密鍵）の内容をサーバ側の `/home/ops/.ssh/authorized_keys` に追記すればエラーが解消される"
      ],
      correct: 0,
      explanation: "OpenSSH は既定で `StrictModes yes` が有効であり、他者が書き換えられる権限（グループ・その他への `w` 権限）がホームディレクトリ、`~/.ssh`、`authorized_keys` に付いていると鍵改ざんリスクとみなして認証を拒否します。`~/.ssh` を `700`、`authorized_keys` を `600`、所有者を本人へ修正し、公開鍵ログインが成功することを別ターミナルで検証してから `PasswordAuthentication no` 等を適用します。設定反映前に `sshd -t` で構文エラーがないか検査し、現行セッションを保ったまま `reload` するのが締め出し防止の鉄則です。秘密鍵は決してサーバへ置いてはいけません。"
    },
    {
      id: "sc-lnx2-lpic1-network-route-dns",
      termId: "iproute2",
      examCodes: ["lpic1", "linuc1"],
      domain: "ネットワーク経路・名前解決設定",
      prompt: "NetworkManager と `systemd-resolved` が稼働する Linux サーバで、別セグメント `10.20.0.0/16` への静的ルートを `ip route add 10.20.0.0/16 via 192.168.1.254` で追加し、さらに `/etc/resolv.conf` を直接編集して社内 DNS を追記した。しかし再起動すると静的ルートも DNS 設定も元に戻ってしまった。原因と正しい永続化手順はどれか。",
      choices: [
        "`ip route add` はカーネルバージョンが古いと保存されないため、`route add` コマンドを使えば自動的に再起動後も永続化される",
        "`chattr +i /etc/resolv.conf` を実行したうえで `/proc/net/route` を直接編集して保存するのが NetworkManager 標準の推奨手順である",
        "`ip route` の変更はメモリ上のみの一時設定であり、`/etc/resolv.conf` も `systemd-resolved`/NetworkManager によって動的管理されるため上書きされる。`nmcli con mod <接続名> +ipv4.routes \"10.20.0.0/16 192.168.1.254\"` と `ipv4.dns` 等を設定し `nmcli con up <接続名>` で永続反映する",
        "NetworkManager を停止せず `systemctl restart systemd-journald` を実行すれば、直前に実行した `ip route` の内容が設定ファイルへ自動保存される"
      ],
      correct: 2,
      explanation: "`ip route add`（旧 `route add` も同様）は稼働中カーネルのルーティングテーブルを変更するのみで再起動すると失われます。また `systemd-resolved` 環境では `/etc/resolv.conf` が `/run/systemd/resolve/stub-resolv.conf` 等へのシンボリックリンクとして管理されており、手動編集は上書きされます。NetworkManager 管理下では `nmcli connection modify`（または Ubuntu の `netplan`）で静的ルートと DNS を定義し、`nmcli con up` で適用することで再起動後も確実に維持されます。適用後は `ip route get 10.20.0.10` や `resolvectl status` で確認できます。"
    },
    {
      id: "sc-lnx2-lpic1-shared-libs",
      termId: "static-dynamic-linking",
      examCodes: ["lpic1", "linuc1"],
      domain: "共有ライブラリ管理",
      prompt: "独自ビルドした解析ツール `/usr/local/bin/analyzer` を実行すると、`error while loading shared libraries: libmathfast.so.2: cannot open shared object file: No such file or directory` で異常終了する。ライブラリ実体は `/opt/mathfast/lib/libmathfast.so.2` に存在する。全ユーザー・全 systemd サービスから恒久的に認識させ、依存関係も正しく確認する手順はどれか。",
      choices: [
        "`export LD_LIBRARY_PATH=/opt/mathfast/lib` を自分のシェルで 1 回実行すれば、全ユーザーおよび systemd サービスから再起動後も恒久的に参照される",
        "`ldd /usr/local/bin/analyzer` で `not found` を確認したうえで、`/etc/ld.so.conf.d/mathfast.conf` に `/opt/mathfast/lib` を記述し、root で `ldconfig` を実行して `/etc/ld.so.cache` を再構築する",
        "`/etc/ld.so.cache` をテキストエディタで直接開き、末尾に `/opt/mathfast/lib` を 1 行追記して保存する",
        "`chmod +x /opt/mathfast/lib/libmathfast.so.2` を実行して `/usr/bin` にシンボリックリンクを張れば動的リンカが自動検索する"
      ],
      correct: 1,
      explanation: "動的リンク実行ファイルが要求する共有ライブラリは `ldd <binary>` で確認できます。動的リンカ（`ld-linux.so`）のシステム全体検索パスへ独自ディレクトリを恒久追加するには、`/etc/ld.so.conf.d/*.conf` にパスを記載したあと `ldconfig` を実行してバイナリキャッシュ `/etc/ld.so.cache` を更新するのが正規手順です。`LD_LIBRARY_PATH` は実行時の個別プロセス環境変数（しかも SUID バイナリではセキュリティ上無視される）に過ぎず、`/etc/ld.so.cache` はバイナリファイルのため直接編集できません。また `/usr/bin` は実行コマンド用であり標準ライブラリ検索パスではありません。"
    },

    // =========================================================================
    // 4. LinuC レベル2（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l2-sysctl-modprobe",
      termId: "sysctl",
      examCodes: ["linuc2", "lpic2"],
      domain: "カーネルパラメータとモジュール管理",
      prompt: "Linux ルータ兼ファイアウォール構築において、(1) IPv4 パケット転送 `net.ipv4.ip_forward = 1` を再起動後も永続有効化したい、(2) セキュリティ要件として不要なファイルシステムカーネルモジュール `cramfs` が依存関係や自動ロード経由を含めて一切読み込まれないようにしたい。最も確実な設定手順はどれか。",
      choices: [
        "`/etc/sysctl.d/99-router.conf` に `net.ipv4.ip_forward = 1` を記述して `sysctl --system` で反映し、`/etc/modprobe.d/disable-cramfs.conf` に `install cramfs /bin/true`（および `blacklist cramfs`）を記述して自動・依存ロードまで完全に遮断する",
        "`sysctl -w net.ipv4.ip_forward=1` を実行すれば `/etc/sysctl.conf` へ自動保存され、`rmmod cramfs` を 1 回実行すれば再起動後も二度とロードされない",
        "`/proc/sys/net/ipv4/ip_forward` に `1` を書き込めば永続化され、`/etc/modprobe.d/` に `blacklist cramfs` だけを書けば他モジュールからの依存ロードも含め 100% ブロックできる",
        "`insmod` コマンドは `modprobe` より高機能で依存関係も自動解決するため、今後のモジュール制御はすべて `insmod` と `/boot/config-*` の直接編集で行う"
      ],
      correct: 0,
      explanation: "`sysctl -w` や `/proc/sys/` への書き込みは稼働中メモリのみの一時変更であり、永続化には `/etc/sysctl.d/*.conf` へ記述して `sysctl --system` で適用します。また `/etc/modprobe.d/` の `blacklist` 指令はハードウェア自動検出（udev 等）によるロードは防ぎますが、別モジュールやプログラムが明示的に `modprobe cramfs` を要求すると読み込まれてしまいます。`install cramfs /bin/true`（または `/bin/false`）を設定するとモジュールロード処理自体がダミーコマンドに置き換わり完全に抑止できます。なお依存関係を解決するのは `insmod` ではなく `modprobe` です。"
    },
    {
      id: "sc-lnx2-l2-bind-zone-dnssec",
      termId: "dns-records",
      examCodes: ["linuc2", "lpic2", "lpic300"],
      domain: "BIND 権威 DNS・ゾーン転送と DNSSEC",
      prompt: "BIND 9 でプライマリ／セカンダリ構成の権威 DNS サーバを運用している。プライマリ側のゾーンファイルに新規 A レコードを追加して `rndc reload` を実行したが、セカンダリ側へいつまでも更新が同期されない。またセキュリティ監査では「不特定外部からのゾーン転送（AXFR）禁止」と「DNSSEC 検証環境での `SERVFAIL` 防止」も指摘されている。原因と対策の組み合わせとして正しいものはどれか。",
      choices: [
        "セカンダリ側の `/etc/hosts` に A レコードを追記していないことが原因であり、AXFR 対策として TCP 53 番ポートをすべての通信元に対してファイアウォールで完全遮断する",
        "SOA レコードの `Refresh` 値を 0 にすれば即時同期され、DNSSEC では親ゾーンの DS レコードを削除しておくと鍵更新時の `SERVFAIL` を防げる",
        "プライマリ側で `recursion yes;` を全インターネットへ公開すればゾーン転送が再開され、TSIG 鍵は DNSSEC の RRSIG 署名を置き換えるために使用する",
        "プライマリ側ゾーンファイルの SOA レコードの `Serial` 番号を増加させ忘れたためセカンダリが変更を検知できていない。`Serial` をインクリメントしてリロードし、`allow-transfer` をセカンダリ IP＋TSIG 鍵に限定するとともに、DNSSEC 署名（RRSIG）の有効期限管理と親ゾーン DS レコードとの整合性を維持する"
      ],
      correct: 3,
      explanation: "BIND のゾーン転送（AXFR/IXFR）では、セカンダリがプライマリの SOA `Serial` 値（慣例的に `YYYYMMDDnn`）を比較し、大きい値に増えている場合のみ差分・全量を取得します。レコードを編集しても Serial を上げ忘れると同期されません。またゾーン情報漏洩を防ぐため `allow-transfer` にセカンダリの IP と TSIG 共通鍵認証を指定します（TCP 53 番を全遮断すると AXFR や大きな DNSSEC 応答が壊れます）。DNSSEC では親ゾーンの DS レコードと子ゾーンの KSK（DNSKEY）の不整合や RRSIG 期限切れが検証リゾルバでの `SERVFAIL` を引き起こします。"
    },
    {
      id: "sc-lnx2-l2-nginx-tls-xff",
      termId: "reverse-proxy",
      examCodes: ["linuc2", "lpic2", "lpic306"],
      domain: "リバースプロキシ・TLS 終端",
      prompt: "外部公開 Web システムを Nginx リバースプロキシ（IP: `10.0.1.10`、ここで HTTPS/TLS を終端）＋バックエンドアプリサーバ群（HTTP 通信）の構成へ移行した。移行後、バックエンドのアクセスログとレート制限機能で全リクエストの送信元 IP が `10.0.1.10` と記録され、さらに外部クライアントが偽装した `X-Forwarded-For` ヘッダを送りつけて IP 制限を回避できてしまう問題が発覚した。正しい対策はどれか。",
      choices: [
        "バックエンド側で `set_real_ip_from 0.0.0.0/0;` を設定し、クライアントから送られてきた `X-Forwarded-For` の先頭 IP をそのまま信用する",
        "エッジ Nginx 側でクライアント送信元の `X-Forwarded-For` を上書きまたは `$remote_addr` で明示付与（`proxy_set_header X-Real-IP $remote_addr;` / `X-Forwarded-Proto $scheme;`）し、バックエンド側では `set_real_ip_from 10.0.1.10;` のように信頼するプロキシ IP のみからヘッダを受け取る設定にする",
        "TLS 終端構成では送信元 IP をバックエンドへ伝える手段がないため、プロキシを廃止して全バックエンドサーバへ直接グローバル IP を割り当てる",
        "Nginx で `proxy_pass` の代わりに `return 301` を使えば、バックエンドが常にクライアントの実 IP を TCP レベルで直接受信できる"
      ],
      correct: 1,
      explanation: "L7 リバースプロキシ経由では TCP 接続元がプロキシ自身（`10.0.1.10`）になるため、エッジプロキシが実際の接続元 `$remote_addr` と元スキーム `$scheme` を `X-Real-IP` / `X-Forwarded-For` / `X-Forwarded-Proto` として付与して転送します。ただしクライアントは任意の `X-Forwarded-For` を偽装できるため、インターネット境界のプロキシでは外部からの偽装値を信用せず `$remote_addr` を基準にし、バックエンド側も `set_real_ip_from 10.0.1.10;`（`0.0.0.0/0` は厳禁）と信頼できるプロキシからのヘッダだけを解釈する構成が必須です。"
    },
    {
      id: "sc-lnx2-l2-nfsv4-root-squash",
      termId: "nfs",
      examCodes: ["linuc2", "lpic2", "lpic300"],
      domain: "NFSv4 ファイル共有とセキュリティ",
      prompt: "NFSv4 サーバで `/srv/shared 10.10.20.0/24(rw,sync,no_subtree_check)` とエクスポートした共有領域をクライアントにマウントした。クライアントの `root` ユーザーが共有ディレクトリ内にファイルを作成しようとすると `Permission denied` で拒否される（サーバ側の所有者は `root:appgrp`、権限 `775`）。原因とセキュリティを維持した推奨対策はどれか。",
      choices: [
        "NFSv4 では UDP 111 番（rpcbind）とランダムポート群をすべてファイアウォールで開放しないと書き込みができないため、ポート開放を行う",
        "`/etc/exports` に `*(rw,no_root_squash)` を設定すれば全ホストから root 権限で安全かつ手軽に書き込める",
        "NFS の既定オプション `root_squash` によりクライアントの root（UID 0）が `nobody` へマッピングされていることが原因。安易に `no_root_squash` を有効にすると侵害されたクライアントの root がサーバ側で root 所有 SUID ファイル等を作れる危険があるため、書き込みを行うアプリ専用 UID/グループ権限（`appgrp` 等）で操作させるか、必要最小限の特定ホスト・Kerberos 認証（`sec=krb5p`）下でのみ厳格制御する",
        "`/etc/exports` を編集したあとは NFS サーバの OS ごと再起動しない限り変更が一切反映されない"
      ],
      correct: 2,
      explanation: "NFS は既定で `root_squash` が有効になっており、クライアント側の `root` からのアクセスを非特権ユーザー（`nobody` / `nfsnobody`）へ変換します。これにより万一クライアント端末の root が乗っ取られても、NFS サーバ上の共有領域へ root 所有の悪意あるファイルを作成する権限昇格を防いでいます。`no_root_squash` はバックアップサーバなど極めて限定的な要件以外では避けるべきであり、通常の共有書き込みは一般ユーザー／グループ権限で設計します。なお NFSv4 は TCP 2049 番の単一ポートのみで動作し、設定反映は `exportfs -ra` でオンライン実行可能です。"
    },
    {
      id: "sc-lnx2-l2-pam-control-flags",
      termId: "linux-pam",
      examCodes: ["linuc2", "lpic2", "lpic300"],
      domain: "PAM 認証モジュール制御",
      prompt: "ある Linux サーバの PAM 設定（`auth` スタック）で、管理者が特定の送信元 IP 以外からのログインを拒否しようと次の順序で記述した。\n`auth sufficient pam_unix.so`\n`auth required pam_access.so`\nところが許可外 IP のユーザーでも正しいパスワードを入力するとログインできてしまう。原因と正しい修正方針はどれか。",
      choices: [
        "`sufficient` モジュールである `pam_unix.so` が成功した時点で（先行する `required` モジュールに失敗がなければ）PAM スタック評価が即座に成功終了し、後続の `pam_access.so` が実行されずにスキップされるため。アクセス制御やロックアウト判定は `pam_unix.so` より前に `requisite`（または `required`）として配置する",
        "`pam_access.so` は `required` ではなく `optional` フラグにしないと IP 拒否ルールが有効にならないため、`optional` に変更する",
        "`pam_unix.so` はパスワード検証ではなくアカウント有効期限チェック用モジュールのため、`account` スタックではなく `session` スタックへ移動する",
        "PAM 設定ファイルの変更は `sshd` だけでなくカーネル再起動を行わない限り絶対に適用されない"
      ],
      correct: 0,
      explanation: "PAM の制御フラグにおいて、`sufficient` は「先行する `required` に失敗がなければ、このモジュールが成功した時点で残りのモジュールを評価せず直ちに成功を返す」という短絡挙動を持ちます（失敗しても無視されて次へ進みます）。そのため `pam_unix.so` の後ろに置いた `pam_access.so` や `pam_faillock.so` はパスワード正解時にバイパスされてしまいます。`required`（失敗を記録しつつ最後まで実行）や `requisite`（失敗した瞬間に即座に拒否終了）を `sufficient` より前に配置するのが正しい設計です。"
    },
    {
      id: "sc-lnx2-l2-systemd-cgroups-v2",
      termId: "cgroups",
      examCodes: ["linuc2", "linuc3ps", "lpic305"],
      domain: "systemd リソース制御（cgroups v2）",
      prompt: "本番サーバ上で動作するバッチサービス `report-gen.service` が時折メモリを大量消費し、同居する重要データベースごと OOM Killer に巻き込まれる障害が起きた。パッケージ更新で設定が上書きされない方法で、このサービスのメモリ使用量を 4 GB 超過時にまず回収・スロットリングし、上限 6 GB を超えた場合は当該サービス内だけを対象に制御し、CPU も 2 コア相当に制限したい。最も適切な設定はどれか。",
      choices: [
        "`/usr/lib/systemd/system/report-gen.service` を直接編集し、`ulimit -m 6G` と `nice -n 19` を追記する",
        "`/etc/security/limits.conf` に `report-gen hard cpu 200` と記述すれば、systemd サービスの cgroups v2 CPU 上限が自動的に適用される",
        "`MemoryMax=4G` と `MemoryHigh=6G` を設定すれば、6 GB 超過時にまずスロットリングされ、4 GB で OOM Killer が発動する",
        "`systemctl edit report-gen.service` でドロップイン（`/etc/systemd/system/report-gen.service.d/override.conf`）を作成し、`[Service]` に `MemoryHigh=4G`、`MemoryMax=6G`、`CPUQuota=200%` を設定して `systemctl daemon-reload`・再適用する"
      ],
      correct: 3,
      explanation: "`systemctl edit <unit>` は `/etc/systemd/system/<unit>.d/override.conf` に差分設定を作成するため、パッケージアップデートで `/usr/lib/systemd/system/` のベンダー定義が更新されても設定が消えません。cgroups v2 の `MemoryHigh` は超過時にプロセスへメモリ回収プレッシャーとスロットリングを掛けるソフトリミット、`MemoryMax` は超過時にその cgroup 内で OOM Killer を発動させて他サービスへの波及を防ぐハードリミットです（`MemoryHigh < MemoryMax` の順で設定）。`CPUQuota=200%` は 2 論理 CPU 分に制限します。なお `/etc/security/limits.conf` は PAM セッション向けであり systemd デーモンには適用されません。"
    },

    // =========================================================================
    // 5. LPIC-2（6問）
    // =========================================================================
    {
      id: "sc-lnx2-lpic2-postfix-relay-spf",
      termId: "email-spf",
      examCodes: ["lpic2", "linuc2"],
      domain: "メールサーバ（Postfix）・SPF / STARTTLS",
      prompt: "自社ドメイン `example.jp` の Postfix メールサーバをインターネットに公開したところ、不正中継（オープンリレー）を防止しつつ、外部 MTA との通信暗号化（STARTTLS）と送信ドメイン認証（SPF）を適切に構成したい。さらに自社送信サーバ（`203.0.113.10`）以外からのなりすましメールを受信側で厳格に拒否させたい。正しい設定の組み合わせはどれか。",
      choices: [
        "`main.cf` で `mynetworks = 0.0.0.0/0` を設定し、SPF レコードに `v=spf1 +all` を公開する",
        "`smtpd_recipient_restrictions` に `permit_mynetworks, permit_sasl_authenticated, reject_unauth_destination` を設定し、ポート 25 向けに `smtpd_tls_security_level = may`（サブミッション 587 番は `encrypt`）、DNS の TXT レコードに `v=spf1 ip4:203.0.113.10 -all` を設定する",
        "ポート 25 番の `smtpd_tls_security_level` を `encrypt`（強制）に設定すれば、TLS 未対応の外部 MTA からのメールも問題なく受信できる",
        "SPF レコードはメール本文の改ざん検知を行う公開鍵署名の仕組みであるため、DKIM を設定していれば SPF やリレー制限は不要である"
      ],
      correct: 1,
      explanation: "Postfix でオープンリレーを防ぐ基本は `mynetworks` を信頼済み内部セグメントのみに限定したうえで、`smtpd_recipient_restrictions`（または `smtpd_relay_restrictions`）に `permit_mynetworks, permit_sasl_authenticated, reject_unauth_destination` を配置し、未認証の外部宛て中継を拒否することです。SMTP ポート 25 は暗号化非対応の外部 MTA とも相互接続する必要があるため日和見 TLS（`may`）を用い、クライアント送信用の 587 番では `encrypt` で暗号化を強制します。SPF は送信元 IP を TXT レコードで宣言する仕組みであり、許可外を厳格拒否（HardFail）させるには `-all` を指定します（`+all` は全 IP 許可になり逆効果）。"
    },
    {
      id: "sc-lnx2-lpic2-raid-mdadm",
      termId: "software-raid-mdadm",
      examCodes: ["lpic2", "linuc2", "lpic306"],
      domain: "ソフトウェア RAID（mdadm）と可用性設計",
      prompt: "ランダムライト（小容量の更新 I/O）が高頻度に発生するオンプレミスの業務データベースサーバに、8 TB の同一 HDD 4 本で Linux ソフトウェア RAID（`mdadm`）を構成することになった。担当者の 1 人は「容量効率が良い RAID 5 にすれば冗長化でき、誤操作によるデータ削除対策のバックアップも兼ねられる」と主張している。技術的評価と推奨構成として最も適切なものはどれか。",
      choices: [
        "RAID 5 はパリティ計算による書き込みオーバーヘッドがなくランダムライトに最適であり、リアルタイムにミラーされるため定期バックアップの代替としても十分である",
        "4 本のディスクで RAID 0 を組めば 1 本故障してもパリティから自動復旧でき、書き込み性能も最大になる",
        "RAID 5 はランダムライト時のパリティ再計算（ライトペナルティ）が大きく、大容量 HDD のリビルド中に 2 本目が故障・読取エラーを起こすリスクも高い。高ランダムライト DB には RAID 10（4 本中 2 本の同時故障に条件付き耐性、容量 50%、高書込性能）を選定し、誤削除やランサムウェア対策の外部バックアップは RAID とは別に必ず取得する",
        "RAID 6 は 4 本のディスクで 3 本同時故障まで耐えられるうえ、RAID 10 より常にランダムライト性能が高い"
      ],
      correct: 2,
      explanation: "RAID 5 はランダムライト 1 回ごとに旧データ・旧パリティ読み出しと新データ・新パリティ書き込み（計 4 I/O）のライトペナルティが発生し、さらに 8 TB クラスの大容量 HDD ではリビルドに長時間を要してその間の追加故障リスク（URE 等）が高まります。ランダムライト重視の DB ではパリティ計算不要でリビルドも高速な RAID 10 が最適です（容量効率優先かつ 2 本同時故障耐性が必要なら RAID 6）。また最も重要な原則として、RAID は物理ディスク故障への可用性対策に過ぎず、誤った `DELETE` や `rm -rf`、ランサムウェア暗号化は即座に全ディスクへ反映されるため、バックアップの代替には一切なりません。"
    },
    {
      id: "sc-lnx2-lpic2-bottleneck-triage",
      termId: "iowait",
      examCodes: ["lpic2", "linuc2"],
      domain: "パフォーマンス監視とボトルネック切り分け",
      prompt: "4 vCPU の Linux サーバでレスポンスが急激に悪化し、`uptime` の 1 分ロードアベレージが `12.8` に達した。管理者が `vmstat 1` を観測したところ `r=1, b=11, si=4200, so=3800, us=12, sy=8, id=9, wa=71` であり、続けて `iostat -xz 1` では `/dev/sda` の `%util=99.8`, `await=185.0` を示していた。この状況の正確な診断として最も適切なものはどれか。",
      choices: [
        "ロードアベレージが 4 vCPU を大きく超えているため純粋な CPU 演算能力不足が原因であり、vCPU を増設すれば即座に解決する",
        "`r=1` は実行可能プロセスが枯渇して CPU が完全にアイドルであることを示すため、ネットワーク帯域（`ss -s`）だけがボトルネックである",
        "`wa=71` はプロセスがネットワークパケット受信を待っている時間であり、ディスク負荷とは無関係である",
        "Linux のロードアベレージは実行可能（`R`）だけでなくディスク I/O 待ちの割込不可スリープ（`D`）も含む。`b=11`・`wa=71%`・高 `si/so`・`%util=99.8%` から、メモリ不足による激しいスワッピング（スラッシング）とストレージ I/O 飽和が根本原因であり、メモリ消費プロセスの特定・増設や I/O 削減を優先すべきである"
      ],
      correct: 3,
      explanation: "Linux のロードアベレージは CPU 実行待ち（`R`）だけでなく、ストレージ I/O 完了待ちなどの Uninterruptible Sleep（`D` 状態、`vmstat` の `b` 列）もカウントに含みます。本ケースでは `r=1`・`us=12%` と CPU 演算自体は余力がある一方、`b=11`、`wa=71%`（I/O 待ち CPU 時間）、`si`/`so`（大量のスワップイン／アウト）、`iostat` の `%util` 約 100% と高い `await` が観測されており、メモリ逼迫によるスラッシングがディスク I/O を飽和させている典型例です。CPU だけを増やしても改善せず、メモリ消費原因の解消や RAM 増設・ストレージ改善が必要です。"
    },
    {
      id: "sc-lnx2-lpic2-chrony-logrotate",
      termId: "lsof-fd",
      examCodes: ["lpic2", "linuc2"],
      domain: "ログローテーション・ファイル記述子と時刻同期",
      prompt: "本番サーバで `/var/log` の使用率が 98% に達したため、管理者が巨大なアプリログ `/var/log/app/service.log`（40 GB）を手動で削除（`rm`）したが、`df -h` の空き容量がまったく増えない。また `chrony` による時刻同期でも、稼働中サーバのログ時系列や DB トランザクションが逆転しないよう急激な時刻ジャンプを避けたい。障害の原因特定・恒久対策と `chrony` の挙動に関する正しい記述はどれか。",
      choices: [
        "アプリプロセスが削除済みログのファイル記述子（FD）を開いたままのため inode とブロックが解放されていない。`lsof +L1`（または `lsof | grep deleted`）で該当プロセスを特定してリロード／再起動し、恒久的には `logrotate` の `postrotate` でシグナル通知（または `copytruncate`）を設定する。また `chrony` は通常運用時は周波数を微調整する slew 方式で緩やかに補正し、時刻逆転を防ぐ",
        "ext4 はファイル削除後 24 時間経つまでゴミ箱に保持する仕様のため、`sync` を連打すれば即座に空き容量が回復し、`chrony` は毎回 `step` 方式で時刻を瞬時に戻すのがベストプラクティスである",
        "ファイル削除で空き容量が増えないのは必ずハードリンクが 2 つあるからであり、`logrotate` に `delaycompress` を追加するだけで開いた FD 問題が根本解決する",
        "`lsof` はネットワークソケット専用のツールであり、削除済みファイルを握るプロセスは `df -i` でのみ特定できる"
      ],
      correct: 0,
      explanation: "Linux ではファイルへのリンク（ディレクトリエントリ）を `rm` や `mv` で消しても、いずれかのプロセスがそのファイルの FD を開いたまま保持している限り実データブロックは解放されません。`lsof +L1` でリンク数 0 の `(deleted)` ファイルを開くプロセスを特定し、デーモンへ `SIGHUP`／`reload`（`logrotate` の `postrotate` スクリプト）を送って新ログを開き直させるのが定石です（再オープン非対応なら `copytruncate`）。また `chrony` は起動直後の大きなズレ以外はクロック周波数を微調整する slew 方式で時刻を滑らかに合わせ、ログ順序や証明書検証の破綻を防ぎます。"
    },
    {
      id: "sc-lnx2-lpic2-ssh-proxyjump-tunnel",
      termId: "port-forwarding",
      examCodes: ["lpic2", "linuc2"],
      domain: "OpenSSH ポートフォワーディングと踏み台設計",
      prompt: "インターネットから直接到達できないプライベートサブネット内の DB サーバ（`10.0.2.50:5432`）へ、公開サブネットの踏み台サーバ（`bastion.example.jp`）経由で管理端末から安全に接続したい。踏み台サーバ上には一切秘密鍵を置かず、仮に踏み台の root が侵害されても秘密鍵や SSH エージェントソケットを悪用されないようにしつつ、管理端末のローカルポート `15432` から DB へトンネル接続する最も安全な方法はどれか。",
      choices: [
        "管理者の秘密鍵を踏み台サーバの `~/.ssh/id_ed25519` にコピーし、踏み台へログインしてから DB へ多段接続する",
        "管理端末から `ssh -N -L 127.0.0.1:15432:10.0.2.50:5432 bastion.example.jp` でローカルポートフォワーディングを張り、踏み台経由の多段シェル接続時も `ssh -A`（Agent Forwarding）ではなく `ssh -J bastion.example.jp 10.0.2.50`（`ProxyJump`）を使う",
        "管理端末から `ssh -R 15432:10.0.2.50:5432 bastion.example.jp` を実行すれば、管理端末の `127.0.0.1:15432` から DB サーバへアクセスできる",
        "踏み台サーバの `sshd_config` で `GatewayPorts yes` を設定し、`ssh -L 0.0.0.0:15432:10.0.2.50:5432` で全インターフェースに公開する"
      ],
      correct: 1,
      explanation: "ローカルポートフォワーディング `-L 127.0.0.1:15432:10.0.2.50:5432` は管理端末のループバック `15432` 番への接続を SSH 暗号化トンネル経由で踏み台から `10.0.2.50:5432` へ転送します（`-R` は逆方向のリモートフォワード）。また多段 SSH 接続において `ProxyJump`（`-J`）は踏み台上で TCP 転送のみを行い、管理端末と最終宛先の間で直接エンドツーエンド認証・暗号化を確立するため、踏み台へ秘密鍵を置く必要も、侵害時に悪用され得る `ssh -A`（Agent Forwarding ソケット）を踏み台に露出させるリスクも排除できます。"
    },
    {
      id: "sc-lnx2-lpic2-backup-rsync",
      termId: "backup-types",
      examCodes: ["lpic2", "linuc2", "lpic306"],
      domain: "バックアップ戦略と rsync 世代管理",
      prompt: "毎晩 2 TB のファイルサーバ `/data/` をバックアップサーバ `/backup/` へ世代管理保存する仕組みを設計している。日次バックアップの転送量と所要時間を抑えつつ、リストア時に「フル＋最新 1 世代だけ」ではなく過去 7 日分の各時点の状態を独立ディレクトリとして即座に参照でき、しかも未変更ファイルのディスク消費を重複させたくない。また `rsync --delete` 実行時の誤消去も事前検証したい。最適なアプローチはどれか。",
      choices: [
        "増分バックアップ（Incremental）はリストア時に「最新フル＋最新増分 1 つ」だけで完結するため、差分バックアップ（Differential）より常にリストア手順が単純で速い",
        "`rsync -av /data /backup/latest` と末尾スラッシュなしで実行し、事前検証には `--delete-before` オプションを付けて実行すればファイルは削除されずに差分だけが表示される",
        "`rsync -a --delete --link-dest=/backup/prev /data/ /backup/2026-05-02/` のように `--link-dest` で未変更ファイルを前世代へのハードリンクとして共有するスナップショット型世代管理を行い、事前検証時は必ず `-n`（`--dry-run`）と `-i`（`--itemize-changes`）で確認する",
        "差分バックアップ（Differential）は前回バックアップ（前日分）からの変更のみを保存するため、週の後半でもバックアップサイズが最小に保たれる"
      ],
      correct: 2,
      explanation: "`rsync --link-dest=<前回世代ディレクトリ>` は前回世代と同一内容・同一属性のファイルをコピーせずハードリンクで参照共有するため、増分並みの小さな追加容量と高速転送で、各世代ディレクトリが独立した完全なスナップショットのように振る舞います。また `--delete` を伴う `rsync` では `-n`（`--dry-run`）で削除・上書き対象を事前確認し、転送元末尾の `/` の有無（`/data/` は中身、`/data` はディレクトリ自体）に細心の注意を払います。なお増分バックアップは「前回バックアップ以降の差分」でリストアに全増分世代の順次適用が必要、差分バックアップは「前回フル以降の全差分」でリストアはフル＋最新差分の 2 段階で済む、という対比が逆になっています。"
    },

    // =========================================================================
    // 6. LPIC-3 300 Mixed Environments（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l300-samba-ad-dc",
      termId: "samba-ad-dc",
      examCodes: ["lpic300", "linuc2", "lpic2"],
      domain: "Samba Active Directory DC 構築・ドメイン参加",
      prompt: "Linux サーバ上に Samba Active Directory Domain Controller（ドメイン `corp.example.local`）を新規構築し、Windows クライアントおよび Linux メンバーサーバをドメイン参加させようとしたところ、クライアント側から「ドメインコントローラが見つからない」というエラーで参加に失敗した。調査するとクライアントの `/etc/resolv.conf` が外部パブリック DNS（`8.8.8.8`）を向いており、さらに DC 側で旧来の `smbd` / `nmbd` サービスを個別起動していた。正しい構成手順はどれか。",
      choices: [
        "AD DC モードでは `nmbd` の NetBIOS ブロードキャストだけでドメインコントローラを探索するため、DNS サーバの設定は一切不要である",
        "`samba-tool domain provision` 後に `smbd` と `winbindd` のみを個別起動し、クライアントの `/etc/hosts` に DC の IP を 1 行書くだけで SRV レコード解決の代替になる",
        "メンバーサーバ側で `smbpasswd -a` を実行すれば Active Directory ドメインへの参加と Kerberos 鍵登録が自動的に完了する",
        "`samba-tool domain provision --use-rfc2307` で AD DC をプロビジョニングし、統合された `samba-ad-dc`（`samba`）デーモンを起動したうえで、クライアントの DNS 参照先を Samba 内蔵 DNS（または `BIND9_DLZ`）へ向けて `_ldap._tcp`・`_kerberos._tcp` の SRV レコードを解決できるようにする"
      ],
      correct: 3,
      explanation: "Samba AD DC は `samba-tool domain provision`（UNIX UID/GID 属性を使う場合は `--use-rfc2307`）で構築し、旧来の個別サービス（`smbd`/`nmbd`/`winbindd`）を無効化して統合デーモン `samba`（`samba-ad-dc.service`）を起動します。Active Directory のドメイン参加や認証では、クライアントが DNS の SRV レコード（`_ldap._tcp.dc._msdcs.<realm>`、`_kerberos._tcp.<realm>` 等）を引いて DC を発見するため、外部 DNS や `/etc/hosts` では解決できず、必ず Samba 内部 DNS または `BIND9_DLZ` 連携 DNS を参照させる必要があります。"
    },
    {
      id: "sc-lnx2-l300-samba-acl-xattr",
      termId: "smb-cifs",
      examCodes: ["lpic300", "linuc2", "lpic2"],
      domain: "Samba ファイル共有と POSIX / Windows ACL",
      prompt: "AD ドメインメンバーの Samba ファイルサーバ上で、Windows エクスプローラの「セキュリティ」タブから複数部署・複数グループの細かい読み書き／継承／拒否（NTFS ACL）権限をそのまま設定・保持したい。しかし従来の Unix パーミッション（`rwx`）だけでは権限表現が不足し、Windows 側から設定した ACL が意図どおり保存されない。Samba と Linux ファイルシステム側の最も適切な構成はどれか。",
      choices: [
        "共有先ファイルシステムで拡張属性（`user_xattr`）と ACL を有効にしたうえで、`smb.conf` に `vfs objects = acl_xattr` と `map acl inherit = yes`（Windows 専用共有なら `acl_xattr:ignore system acls = yes`）を設定し、Windows NT セキュリティ記述子を拡張属性に完全保持する",
        "`smb.conf` に `create mask = 0777` と `force user = root` を設定すれば、Windows 側の NTFS ACL 継承と拒否エントリがすべて自動的に再現される",
        "Linux の標準 `chmod` の 9 ビット権限だけで Windows NTFS の複雑な継承・拒否 ACE を完全に表現できるため、VFS モジュールや拡張属性は不要である",
        "共有ディレクトリを FAT32 でフォーマットしてマウントすれば、Windows 互換の NTFS ACL をネイティブに保存できる"
      ],
      correct: 0,
      explanation: "POSIX の基本 `rwx`（さらには POSIX ACL でも）には、Windows NTFS ACL が持つ「明示的な拒否（Deny）ACE」「細分化された継承フラグ」「所有権取得権限」などを完全に表現できない制約があります。Samba で `vfs objects = acl_xattr` と `map acl inherit = yes` を有効にすると、Windows の完全な NT セキュリティ記述子をファイルシステムの拡張属性（`security.NTACL`）にそのまま格納でき、RSAT やエクスプローラから Windows ファイルサーバ同等の権限管理が可能になります（Windows 専用共有で POSIX `mask` との干渉を避けるには `acl_xattr:ignore system acls = yes` も併用します）。"
    },
    {
      id: "sc-lnx2-l300-openldap-dit-slapcat",
      termId: "openldap-replication",
      examCodes: ["lpic300", "linuc2", "lpic2"],
      domain: "OpenLDAP ディレクトリ設計・ACL・バックアップ",
      prompt: "OpenLDAP（`slapd` + LMDB バックエンド、`cn=config` 動的設定）で社員ディレクトリを運用している。管理者が (1) 稼働中の `slapd` を止めずにデータディレクトリ `/var/lib/ldap/data.mdb` を単純に `cp` でバックアップしようとしており、(2) `olcAccess` に「`to * by * read`」を先頭に書いたあとに「`to attrs=userPassword by self write by anonymous auth by * none`」を追加したのにパスワード属性が一般ユーザーから見えてしまっている。両方の問題点と正しい対応はどれか。",
      choices: [
        "稼働中 `data.mdb` の `cp` は常に安全であり、パスワード属性が見えているのは `olcAccess` の評価が「最後の一致（Last-Match）」で上書きされるためである",
        "稼働中 DB ファイルの単純コピーはトランザクション不整合・破損を招くため `slapcat -n 1 -l backup.ldif`（設定は `-n 0`）で LDIF バックアップを取得し、さらに `olcAccess` は先頭から評価される「最初の一致（First-Match）」原則のため、より具体的な `attrs=userPassword` の制限ルールを `to *` より前に配置する必要がある",
        "`ldapsearch` だけで `cn=config` を含む全内部属性とパスワードハッシュを無制限に取得してそのまま `slapadd` へ流せばよく、`olcAccess` は記述順序に依存しない",
        "`slapcat` は必ず `slapd` をアンインストールしてから実行する必要があり、`userPassword` の保護には `by * read` を先頭に置くのが正しい"
      ],
      correct: 1,
      explanation: "OpenLDAP のアクセス制御（`olcAccess`）は上から順に評価され、最初にマッチした `to <対象>` 句（およびその中の最初にマッチした `by <主体>` 句）で評価が確定する First-Match 原則です（`break` 制御を使わない限り後続は読まれません）。そのため `to * by * read` が先頭にあると `userPassword` まで全ユーザーに読み取られてしまいます。より限定的な `attrs=userPassword` ルールを上位に置く必要があります。またバックアップは稼働中 DB ファイルの単純コピーではなく、`slapcat`（`-n 0` で `cn=config`、`-n 1` で DIT データ）を使って一貫した LDIF を出力し、リストア時は `slapd` 停止下で `slapadd`＋所有者修正を行います。"
    },
    {
      id: "sc-lnx2-l300-ldap-starttls-ldaps",
      termId: "ldap-active-directory",
      examCodes: ["lpic300", "linuc2", "lpic2"],
      domain: "LDAP over TLS（StartTLS / LDAPS）と証明書検証",
      prompt: "OpenLDAP サーバへの通信を暗号化するため、標準の TCP 389 番ポート上で StartTLS を必須化する構成にした。クライアントから `ldapsearch -H ldap://10.0.10.5 -ZZ -x -b dc=example,dc=com` を実行したところ、`TLS: hostname does not match CN in peer certificate` エラーで接続に失敗した。サーバ証明書には SAN（Subject Alternative Name）として `DNS:ldap01.example.com` のみが設定され、クライアント側の `/etc/openldap/ldap.conf` には `TLS_CACERT /etc/pki/ca.crt` と `TLS_REQCERT demand` が設定されている。最も適切な対処はどれか。",
      choices: [
        "`ldap.conf` の `TLS_REQCERT` を `never` に変更すれば中間者攻撃（MITM）耐性を維持したまま IP アドレス接続エラーだけを解消できる",
        "`-ZZ` を `-Z` に変えれば、TLS ハンドシェイクに失敗しても自動的に LDAPS（636 番）へ切り替わって暗号化通信が継続される",
        "`TLS_REQCERT demand` を維持したまま、接続先 URI を証明書の SAN と一致する FQDN（`ldap://ldap01.example.com`）へ修正し、DNS で正しく名前解決できるようにする（`-ZZ` により StartTLS 確立失敗時は平文へダウングレードさせず必ず中断させる）",
        "StartTLS は TCP 636 番ポート専用プロトコルであるため、`-H ldaps://10.0.10.5:389` と指定し直せば証明書検証を通過する"
      ],
      correct: 2,
      explanation: "StartTLS（TCP 389 番）でクライアントが `TLS_REQCERT demand` を設定している場合、信頼済み CA（`TLS_CACERT`）による署名検証に加えて「接続先ホスト名がサーバ証明書の SAN（または CN）と一致すること」を厳格に検証します。IP アドレス `10.0.10.5` で接続すると `DNS:ldap01.example.com` と不一致になるため、FQDN で接続して DNS 解決させるのが正解です。`TLS_REQCERT never` は証明書検証を無効化し MITM に無防備になります。また `-Z` は StartTLS 失敗時に平文のまま続行してしまう危険があるため、暗号化を強制するには `-ZZ` を使います。"
    },
    {
      id: "sc-lnx2-l300-kerberos-kdc-ntp",
      termId: "kerberos",
      examCodes: ["lpic300", "lpic303"],
      domain: "Kerberos 認証フローと時刻同期要件",
      prompt: "Kerberos 統合環境において、新規構築した Linux アプリケーションサーバから `kinit alice@EXAMPLE.COM` を実行したところ `kinit: Clock skew too great while getting initial credentials` というエラーが出て TGT（Ticket Granting Ticket）を取得できない。このエラーが発生するプロトコル上の理由と、正常時のチケット取得フローおよび正しい対処法の組み合わせはどれか。",
      choices: [
        "KDC の AS（Authentication Server）から発行される TGT の有効期限が 10 秒しかないためであり、`/etc/krb5.conf` で `clockskew = 86400`（24 時間）に緩和するのが推奨される",
        "クライアントの `/etc/krb5.keytab` が空であることが原因であり、`klist -k` を実行すれば自動的に KDC と時刻同期される",
        "Kerberos はパスワードを平文で KDC に送信するため通信遅延が大きいとタイムアウトし、`kinit` 実行前に必ず TGS から直接サービスチケットを手動発行する必要がある",
        "Kerberos はリプレイ攻撃を防ぐためオーセンティケータにタイムスタンプを含め、KDC とクライアント間の時刻差が既定 300 秒（5 分）を超えると認証を拒否する。`chrony`（NTP）で KDC・全ホストの時刻を正確に同期したうえで、AS から TGT を取得（`kinit`）→ TGS からサービスチケット取得（`klist` で確認）の流れを正常化する"
      ],
      correct: 3,
      explanation: "Kerberos では、ユーザーがまず `kinit` で KDC の AS（Authentication Server）から TGT を取得し、次にその TGT を TGS（Ticket Granting Server）へ提示して各サービス用のサービスチケットを受け取ります。チケットやオーセンティケータの盗聴・再送（リプレイ攻撃）を防ぐためタイムスタンプ検証を行っており、既定の許容ズレ（`clockskew = 300` 秒＝5 分）を超過すると `Clock skew too great` で拒否されます。`clockskew` を極端に広げるのはリプレイ耐性を損なうため厳禁であり、KDC を含めた全サーバで `chrony`/NTP による正確な時刻同期を保つのが必須要件です。"
    },
    {
      id: "sc-lnx2-l300-freeipa-sssd-cache",
      termId: "freeipa",
      examCodes: ["lpic300", "lpic303"],
      domain: "FreeIPA / SSSD 統合認証とオフラインキャッシュ",
      prompt: "FreeIPA（IdM）で全社の Linux サーバおよび開発者用ノート PC のアカウント・Kerberos・HBAC・sudo ルールを統合管理している。拠点間 WAN 回線が一時的に断絶したりノート PC を社外へ持ち出したりした状況でも、過去にログイン実績のあるユーザーが引き続き認証できるようにし、さらに権限変更後に古いグループ情報がクライアントに残ってしまった場合は即座にキャッシュをクリアしたい。SSSD の正しい設計と運用操作はどれか。",
      choices: [
        "`ipa-client-install` により設定される `/etc/sssd/sssd.conf` のドメインセクションで `cache_credentials = True` を有効化し（`/etc/nsswitch.conf` は `sss` を参照）、情報変更後にキャッシュを強制無効化する際は `sss_cache -E` を実行する",
        "`/etc/nsswitch.conf` から `sss` を削除して `ldap` を直接参照させれば、ネットワーク切断時でも自動的にローカルキャッシュ認証が機能する",
        "`cache_credentials = True` を有効にするとユーザーの平文パスワードが `/var/lib/sss/db/` に保存されるため、オフライン認証が必要な場合は `/etc/passwd` へ手動でローカルアカウントを複製するしか方法がない",
        "SSSD のキャッシュをクリアするには `/etc/ipa/default.conf` を削除して毎回 `ipa-client-install --uninstall` をやり直す必要がある"
      ],
      correct: 0,
      explanation: "FreeIPA クライアントでは SSSD（System Security Services Daemon）が NSS（`/etc/nsswitch.conf` の `sss`）と PAM（`pam_sss.so`）の橋渡しを担います。`/etc/sssd/sssd.conf` で `cache_credentials = True` を有効にしておくと、オンライン認証成功時にソルト付きハッシュ化した認証情報がローカル LDB キャッシュ（`/var/lib/sss/db/`）へ安全に保存され、FreeIPA サーバへ到達できないオフライン状態でも認証を継続できます。グループ変更や sudo ルール更新を即時反映したいときは `sss_cache -E`（全キャッシュ無効化）や `sss_cache -u <user>` を使用します。"
    },

    // =========================================================================
    // 7. LinuC レベル3 303 Security（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l3ss-pki-ca-crl-ocsp",
      termId: "certificate-authority",
      examCodes: ["linuc3ss", "lpic303", "lpic300"],
      domain: "X.509 PKI プライベート CA・失効管理",
      prompt: "自社内のプライベート PKI を設計している。セキュリティ要件は (1) ルート CA 秘密鍵の漏洩リスクを極小化する、(2) サーバ証明書発行時にサーバの秘密鍵が CA 側へ渡らないようにする、(3) 秘密鍵漏洩で証明書を失効させた際にクライアントへ低遅延かつプライバシーを損なわず失効状態を伝える、の 3 点である。最も適切な設計はどれか。",
      choices: [
        "ルート CA を常時インターネット接続した Web サーバと同居させて全サーバ証明書を直接発行し、証明書発行時は CA 側で秘密鍵を生成してメール添付で配布する",
        "失効確認は常に巨大な CRL のみをクライアントに毎リクエスト再ダウンロードさせ、OCSP Stapling は CA への問い合わせが増えるため無効化する",
        "ルート CA はオフライン保管して中間 CA（Intermediate CA）からサーバ証明書を発行する階層構造とし、各サーバ側で秘密鍵と公開鍵を含む CSR を生成して CSR のみを CA へ提出する。失効通知には CRL に加え、Web サーバ側が CA の署名済み OCSP 応答を事前取得・キャッシュして TLS ハンドシェイク時に添付する OCSP Stapling を採用する",
        "証明書に有効期限（`notAfter`）を設定しておけば、秘密鍵が漏洩した場合でも CRL や OCSP などの失効確認機構は一切不要である"
      ],
      correct: 2,
      explanation: "堅牢な PKI 運用ではルート CA をオフライン（エアギャップ）保管し、日常の証明書発行は中間 CA が担います。各サーバは自身で秘密鍵を生成して外部へ出さず、公開鍵とサブジェクト／SAN 情報のみを含む CSR（Certificate Signing Request）を CA へ渡して署名を受けます。失効確認では、CRL はサイズ肥大化や更新間隔（`nextUpdate`）の遅延が課題になり、通常の OCSP はクライアントが毎回 CA へ問い合わせるためレイテンシや閲覧先プライバシーの懸念があります。Web サーバが署名済み OCSP 応答を代理キャッシュしてハンドシェイクに添付する OCSP Stapling がこれらを一挙に解決します。"
    },
    {
      id: "sc-lnx2-l3ss-luks-dmcrypt",
      termId: "luks-dm-crypt",
      examCodes: ["linuc3ss", "lpic303", "linuc2", "lpic2"],
      domain: "ブロックデバイス暗号化（LUKS / dm-crypt）",
      prompt: "機密データを格納する 10 TB のデータボリュームが LUKS2（`dm-crypt`）で暗号化されている。今回、退職する管理者が知っていたパスフレーズ（キースロット 0）を無効化して新しい運用パスフレーズへ切り替えたい。さらに将来的なヘッダ破損による全データ喪失にも備えたい。ダウンタイムや再暗号化を最小化する正しい手順と理解はどれか。",
      choices: [
        "パスフレーズを変更すると 10 TB のディスク全体を新しい鍵で再暗号化する必要があるため、別ディスクへ全コピーして `cryptsetup luksFormat` からやり直すしかない",
        "LUKS は実データを暗号化する単一のマスターキー（ボリュームキー）を複数の独立したキースロットで保護する構造のため、`cryptsetup luksAddKey` で新パスフレーズを別スロットに追加・検証したあと `cryptsetup luksKillSlot`（または `luksRemoveKey`）で旧スロットを消去すれば再暗号化なしで即座に切替可能。さらに `cryptsetup luksHeaderBackup` でヘッダを安全な外部へ保管しておく",
        "LUKS ヘッダがディスク先頭の上書きで破損しても、パスフレーズさえ覚えていれば `cryptsetup open` で自動的にヘッダが再生成されてデータを復旧できる",
        "キースロット 0 を先に `cryptsetup luksKillSlot` で消去してから、後から `cryptsetup luksAddKey` で新しいパスフレーズを登録するのが安全な順序である"
      ],
      correct: 1,
      explanation: "LUKS（LUKS1 は最大 8 スロット、LUKS2 は最大 32 スロット）は、データ領域を暗号化するマスターキー（Volume Key）を各キースロットのパスフレーズ／鍵ファイルで二重暗号化してヘッダ内に保持しています。そのため `luksAddKey` で新鍵を追加してロック解除できることを確認したあと、旧スロットを `luksKillSlot` / `luksRemoveKey` で消去すれば 10 TB のデータ本体を再暗号化せずに瞬時にパスフレーズを更新できます（先に唯一のスロットを消すとロックアウトされます）。また LUKS ヘッダ（マスターキー暗号文・ソルト等）が破損するとパスフレーズを知っていても復号不能になるため、`luksHeaderBackup` のオフライン保管が必須です。"
    },
    {
      id: "sc-lnx2-l3ss-apparmor-vs-selinux",
      termId: "apparmor",
      examCodes: ["linuc3ss", "lpic303"],
      domain: "強制アクセス制御（AppArmor vs SELinux）",
      prompt: "Ubuntu サーバ（AppArmor 有効）と RHEL サーバ（SELinux 有効）の両方を管理している。両者のアクセス制御モデルの違いを踏まえ、AppArmor で新規導入アプリの拒否事象を調査・プロファイル調整する手順と、ファイル移動（`mv`）やハードリンク作成時の挙動差について正しく説明しているものはどれか。",
      choices: [
        "AppArmor はファイルパスベースで制御するため、別パスへハードリンクやリネームを行うとアクセス可否が変わり得る。調整時は `aa-complain` で警告のみ記録するモードにして動作させ、`aa-logprof` で対話的にプロファイルを更新したあと `aa-enforce` へ戻す。一方 SELinux は inode 拡張属性のラベル（タイプ）ベースで制御するため、同一 FS 内の `mv` では元のコンテキストが維持される",
        "AppArmor は inode 番号と拡張属性ラベルでアクセス制御を行い、SELinux はファイルパス文字列の正規表現のみで制御する",
        "AppArmor の `aa-complain` モードはすべてのアクセスを強制ブロックしてログを出さないモードであり、プロファイル確認には `setenforce 0` を使用する",
        "SELinux 環境では `cp` でも `mv` でも必ずコピー元ファイルのセキュリティコンテキストがそのまま引き継がれるため、`restorecon` が必要になることはない"
      ],
      correct: 0,
      explanation: "AppArmor はパスベースの MAC（強制アクセス制御）であり、プロファイル記述が直感的な反面、対象ファイルのパスが変わる（`mv` やハードリンク）と一致するルールが変わります。運用時は `aa-complain` でブロックせずログ記録のみ行い、`aa-logprof` で監査ログから不足ルールを精査・追加したうえで `aa-enforce` に戻します。対して SELinux は inode の拡張属性に保存されたラベル（`user:role:type:level`）に基づく Type Enforcement であり、同一ファイルシステム内の `mv` は inode ごと移動するため元のラベルを保持します（一方 `cp` は新規 inode 作成となり宛先ディレクトリの既定ラベルを継承します）。"
    },
    {
      id: "sc-lnx2-l3ss-auditd-rules",
      termId: "linux-auditd",
      examCodes: ["linuc3ss", "lpic303"],
      domain: "Linux 監査フレームワーク（auditd）",
      prompt: "セキュリティ監査要件として、本番 Linux サーバで `/etc/shadow` と `/etc/sudoers` への書き込み・属性変更を漏れなく記録し、後日のインシデント調査で検索キー `identity_mod` により実行ユーザー（ログイン元 UID `auid` を含む）やコマンドを即座に抽出できるようにしたい。また再起動後もルールを永続化し、運用中の攻撃者によるルール無効化も防ぎたい。最も適切な設定と調査手順はどれか。",
      choices: [
        "`auditctl -w /etc/shadow -p r -k identity_mod` を 1 回実行すれば再起動後も永続化され、書き込みイベントのみが記録される",
        "`/var/log/audit/audit.log` を `grep` する以外に検索ツールはないため、ルール変更時は必ず `systemctl restart auditd` で再起動して読み込む",
        "`-w /etc/shadow -p x` を設定すればファイルの書き込みと属性変更の両方を監視でき、`-e 0` を末尾に書くと監査ルールが改ざん不可（immutable）になる",
        "`/etc/audit/rules.d/50-identity.rules` に `-w /etc/shadow -p wa -k identity_mod` と `-w /etc/sudoers -p wa -k identity_mod` を記述し（必要に応じ末尾ファイルへ `-e 2` で再起動まで改ざん不可化）、`augenrules --load` で適用する。調査時は `ausearch -k identity_mod -i` や `aureport` を利用する"
      ],
      correct: 3,
      explanation: "`auditctl` で直接投入したルールは再起動で消えるため、`/etc/audit/rules.d/*.rules` に記述して `augenrules --load` で `/etc/audit/audit.rules` を生成・読み込みます（`auditd.service` は改ざん防止のため `RefuseManualStop=yes` になっている環境が多い点にも注意）。`-p wa` は書き込み（`w`）と属性変更（`a`）を監視し（`r` は読み取りでノイズ過多、`x` は実行）、末尾に `-e 2` を置くと再起動するまでルール変更・停止を禁止（immutable）できます（`-e 0` は監査無効化）。調査には生ログの人間可読変換を行う `ausearch -k <key> -i`（`auid` で `sudo`/`su` 前の元のログインユーザーも追跡可能）やサマリ出力の `aureport` を使います。"
    },
    {
      id: "sc-lnx2-l3ss-wireguard-vpn",
      termId: "wireguard",
      examCodes: ["linuc3ss", "lpic303", "linuc2", "lpic2"],
      domain: "VPN アーキテクチャ（WireGuard / OpenVPN / IPsec）",
      prompt: "クラウドとオンプレミスの Linux ゲートウェイ間を高スループット・低遅延かつ小さな攻撃面で拠点間 VPN 接続したい。さらにリモートワーカー向けには、一部のホテルや顧客先ネットワークで UDP 通信がすべて遮断され TCP 443 番のみ許可されるケースにも対応する必要がある。WireGuard と OpenVPN/IPsec の特性を踏まえた正しい設計判断はどれか。",
      choices: [
        "WireGuard はユーザ空間デーモンで動作し TCP/UDP 両対応のため、UDP 遮断環境でもそのまま TCP 443 番へフォールバックして接続できる",
        "WireGuard は各ピアが自由な古い暗号（DES や SHA-1）をネゴシエーションできるため、レガシー機器との互換性が最も高い",
        "Linux 拠点間 VPN にはカーネル空間で高速動作し、固定の最新暗号（ChaCha20-Poly1305 / Curve25519 等）・軽量コードベース・`AllowedIPs` による Cryptokey Routing・未認証パケット無応答のステルス性を持つ WireGuard を採用する。一方 WireGuard は UDP 専用のため、UDP 全遮断環境からのリモート接続フォールバックには TCP 443 番で動作可能な OpenVPN（TLS VPN）を併用する",
        "IPsec（strongSwan）と WireGuard はどちらもポート番号を使わない L2 プロトコルであり、NAT 配下では一切通信できない"
      ],
      correct: 2,
      explanation: "WireGuard は Linux カーネル標準統合（5.6+）の高速・省コード（約 4,000 行）VPN であり、暗号スイートを Noise プロトコル／ChaCha20-Poly1305／Curve25519／BLAKE2s に固定することで暗号ダウングレード攻撃を防ぎ、未認証パケットには応答しないためスキャン耐性にも優れます。また `AllowedIPs` が「許可送信元フィルタ」と「ルーティングテーブル」を兼ねる Cryptokey Routing を採用しています。ただし仕様上 UDP 専用であるため、UDP が完全遮断された企業ファイアウォール配下からの接続が必要な場合は、TCP 443 番（HTTPS 相当）でトンネリングできる OpenVPN 等の TLS VPN を併用する設計が適切です。"
    },
    {
      id: "sc-lnx2-l3ss-hids-aide-seccomp",
      termId: "seccomp",
      examCodes: ["linuc3ss", "lpic303", "lpic305"],
      domain: "カーネル強化（seccomp / Capabilities）と改ざん検知（AIDE）",
      prompt: "外部公開 Linux サーバで多層防御を強化している。設計目標は (1) Web サーバが 80/443 番ポートをバインドするためだけに root 権限全体を持つことを排除し、さらにプロセスが実行できるシステムコールも最小限に制限してカーネル脆弱性の悪用を防ぐ、(2) 万一システムバイナリ（`/usr/bin/sshd` 等）が改ざんされた場合に確実に検知できるようにする、の 2 点である。最も適切な設計はどれか。",
      choices: [
        "プロセスへ `CAP_NET_BIND_SERVICE` だけを与えて非 root で実行し、`seccomp-bpf` フィルタで不要なシステムコールをカーネル境界で遮断する。改ざん検知には AIDE を導入し、ベースライン DB（`aide.db`）は侵害された root による改ざんを防ぐため読み取り専用メディアや外部の隔離サーバに保管して検証する",
        "Fail2ban を導入すれば `/usr/bin/sshd` バイナリのハッシュ改ざんをリアルタイムに検知・自動修復できるため、AIDE は不要である",
        "AIDE のベースラインデータベースは `/var/lib/aide/aide.db` に読み書き可能でローカル保存しておけば、root 権限を奪取した攻撃者でも絶対に書き換えられない",
        "`seccomp` は外部ネットワークからの SYN Flood パケットを破棄するファイアウォール機能であり、システムコール制御には `iptables` を使用する"
      ],
      correct: 0,
      explanation: "Linux Capabilities は root の万能特権を細分化し、`CAP_NET_BIND_SERVICE` のみを付与することで非 root ユーザーのまま特権ポート（1024 未満）へバインドできます。加えて `seccomp-bpf`（systemd の `SystemCallFilter=` やコンテナプロファイル等）はプロセスが呼び出せるシステムコール自体をカーネル側でホワイトリスト制限し、ゼロデイを含むカーネル攻撃面を劇的に縮小します。AIDE（ホスト型 IDS／ファイル完全性監視）はファイルハッシュの突合で改ざんを検知しますが、ローカルに書込可能で DB を置くと root 奪取後に DB ごと書き換えられるため、外部・読み取り専用保管が鉄則です。Fail2ban はログベースのブルートフォース遮断ツールでありバイナリ改ざん検知とは役割が異なります。"
    },

    // =========================================================================
    // 8. LPIC-3 303 Security（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l303-nids-suricata",
      termId: "ids",
      examCodes: ["lpic303", "linuc3ss"],
      domain: "ネットワーク侵入検知・防御（Suricata / Snort）",
      prompt: "基幹ネットワークの DMZ 境界へ Suricata を導入する際、運用チームから「導入直後の誤検知（False Positive）や Suricata プロセス停止によって本番 Web トラフィックが全断するリスクを避けたい。一方で TLS 1.3 が主流の環境でも不審な C2 通信の兆候はできるだけ可視化したい」という要件が出た。最も適切な配備方式と分析アプローチはどれか。",
      choices: [
        "初日から全ルールを `drop` に設定したインライン IPS モード（`NFQUEUE`）で単一経路に直列挿入し、TLS 1.3 通信は暗号化されているため一切ログを取らない",
        "まずはスイッチのミラーポート（SPAN）またはネットワーク TAP からトラフィックを複製受信するパッシブ IDS モードで配備して業務への単一障害点・誤遮断リスクを排除し、TLS 1.3 のペイロード復号なしでも取得できる SNI・証明書情報・JA3/JA4 フィンガープリント・DNS クエリ・フローログ（EVE JSON）を SIEM と連携してチューニングする",
        "パッシブ IDS モードでもスイッチのミラーポートへ RST パケットを送るだけで、すべての攻撃パケットを到着前に 100% 確実に遮断できる",
        "Snort/Suricata は L2 MAC アドレスのみを監視するツールであり、HTTP や TLS・DNS のプロトコル解析機能は持たない"
      ],
      correct: 1,
      explanation: "インライン IPS モード（AF_PACKET ブリッジや `NFQUEUE`）は `drop` ルールで攻撃を即時遮断できる反面、誤検知による正常通信遮断やプロセス障害時の通信断（SPOF）リスクを伴います。そのため初期導入・チューニング段階や無停止要件が高い区間では、SPAN/TAP 経由のパッシブ IDS として配備し、誤検知を潰してから必要箇所へ IPS を適用するのが定石です。また TLS 1.3 で本文が暗号化されていても、Suricata は TLS ハンドシェイクのメタデータ（SNI、JA3/JA4 クライアント指紋、証明書発行者・有効期間）や DNS/フロー統計を EVE JSON で出力でき、C2 検知に大きく貢献します。"
    },
    {
      id: "sc-lnx2-l303-tls-hsts-acme",
      termId: "tls-1-3",
      examCodes: ["lpic303", "linuc3ss", "lpic300"],
      domain: "TLS 1.3・HSTS・ACME 証明書自動化",
      prompt: "社内専用セグメント（インターネットから TCP 80/443 番への着信は完全に遮断）にある複数 Web サーバ向けに、Let's Encrypt（ACME）でワイルドカード証明書 `*.internal.example.jp` を自動発行・更新したい。あわせて外部公開サイトでは TLS 1.3 による前方秘匿性（PFS）とダウングレード（SSL ストリッピング）対策を徹底したい。正しい組み合わせはどれか。",
      choices: [
        "ACME の `HTTP-01` チャレンジを使えば TCP 80 番が外部非公開でもワイルドカード証明書を発行でき、外部サイトは静的 RSA 鍵交換を優先して高速化する",
        "HSTS（`Strict-Transport-Security`）ヘッダを設定すれば、HTTP サーバを廃止しなくても初回アクセス時から TLS 1.0 を強制できる",
        "TLS 1.3 ではサーバの秘密鍵が将来漏洩すると過去すべてのキャプチャ済み通信が必ず復号されてしまうため、PFS を有効にするには TLS 1.1 へダウングレードする",
        "ワイルドカード証明書発行かつ外部からポート 80 番へ到達不可な環境では、権威 DNS の TXT レコード（`_acme-challenge`）を API 経由で自動更新する ACME `DNS-01` チャレンジを採用する。また外部公開サイトでは ECDHE 鍵交換を必須とする TLS 1.3（PFS 保証）と `Strict-Transport-Security`（HSTS）ヘッダを有効化して HTTP ダウングレード攻撃を防ぐ"
      ],
      correct: 3,
      explanation: "ACME プロトコルにおいて、ワイルドカード証明書（`*.example.jp`）の発行は仕様上 `DNS-01` チャレンジのみ許可されており、さらに `DNS-01` は対象サーバ自体がインターネットからポート 80 番で到達可能である必要がないため、社内閉域サーバの自動更新にも最適です（`HTTP-01` は公開ポート 80 番必須かつワイルドカード非対応）。また TLS 1.3 では静的 RSA 鍵交換や脆弱な CBC/SHA-1 等が廃止され、一時鍵交換（ECDHE）による前方秘匿性（PFS）が標準強制されます。HSTS ヘッダ（`max-age`・`includeSubDomains`・必要に応じて Preload）はブラウザに HTTPS 接続のみを強制し SSL ストリッピングを防ぎます。"
    },
    {
      id: "sc-lnx2-l303-mount-hardening",
      termId: "cis-benchmarks",
      examCodes: ["lpic303", "linuc3ss"],
      domain: "OS 堅牢化（マウントオプション・CIS ベンチマーク）",
      prompt: "CIS Linux ベンチマークに沿って公開 Web サーバを堅牢化している。攻撃者が Web アプリの脆弱性経由で `/tmp` や `/dev/shm` に不正バイナリや SUID ファイルを書き込んでも実行・悪用されにくくし、さらに一般ユーザーが `ps aux` で他ユーザーのプロセスのコマンドライン引数（設定パス等）を覗き見できないようにしたい。最も適切な設定と限界の理解はどれか。",
      choices: [
        "`/tmp`・`/var/tmp`・`/dev/shm` を独立マウントにして `nodev,nosuid,noexec` オプションを付与し、`/proc` に `hidepid=2`（または `hidepid=invisible`）を設定する。ただし `noexec` はバイナリの直接実行を防ぐものであり、`python3 /tmp/payload.py` のようなインタプリタ経由の読み込み実行までは防げない点も認識して多層防御する",
        "`/tmp` に `noexec` を設定すれば、`bash /tmp/evil.sh` や `python3 /tmp/evil.py` を含めて `/tmp` 内のスクリプトは 100% 実行不能になる",
        "`/etc/fstab` でルートファイルシステム `/` 自体に `noexec,nosuid,nodev` を設定すれば、OS 全体を最も簡単に CIS 準拠へできる",
        "`chmod 000 /proc` を実行すれば他ユーザーのプロセス閲覧を安全に禁止でき、システム監視ツールや `systemd` への悪影響も一切ない"
      ],
      correct: 0,
      explanation: "CIS ベンチマークでは全ユーザーが書き込み可能な `/tmp`、`/var/tmp`、`/dev/shm` に対し、デバイスファイル作成悪用を防ぐ `nodev`、SUID/SGID ビットを無効化する `nosuid`、バイナリの直接実行（`execve`）を拒否する `noexec` の付与を推奨しています。ただしインタプリタ（`sh` / `python3` 等）はスクリプトを単なるテキストとして `open`/`read` して実行するため `noexec` だけでは防げず、SELinux/AppArmor や最小権限と組み合わせる必要があります。また `/proc` の `hidepid=2` は一般ユーザーから他者のプロセスディレクトリを隠蔽します（`/` に `noexec` を付けると起動不能になります）。"
    },
    {
      id: "sc-lnx2-l303-vuln-container-isolation",
      termId: "linux-capabilities",
      examCodes: ["lpic303", "linuc3ss", "lpic305"],
      domain: "脆弱性管理とコンテナセキュリティ隔離",
      prompt: "本番 Kubernetes／Docker 環境で稼働する Node.js 製 Web API コンテナのセキュリティレビューを実施したところ、`--privileged` で起動されており、コンテナ内もデフォルトの `root` ユーザー、書き込み可能なルートファイルシステム、かつ古いベースイメージに高深刻度 CVE が放置されていた。コンテナがホストとカーネルを共有する特性を踏まえた改善策として最も適切なものはどれか。",
      choices: [
        "コンテナは仮想マシンと同様に独立した OS カーネルを持つため、`--privileged` のままでもホスト OS への脱出（エスケープ）リスクは構造上ゼロである",
        "イメージスキャンを年 1 回だけ手動実施すれば十分であり、コンテナ内が `root` でもホストの `root` とは無関係なので変更不要である",
        "`--privileged` を即座に廃止して `--cap-drop=ALL`（必要な最小 Capability のみ `--cap-add`）と非 root `USER`、読み取り専用ルート FS（`--read-only`＋必要箇所のみ `tmpfs`）へ移行し、CI/CD パイプラインに自動脆弱性スキャンと SBOM 生成を組み込んで CVSS・悪用実績（KEV 等）に基づきベースイメージを継続更新する",
        "コンテナ内で `iptables` を実行して通信制限すれば、`--privileged` を有効化したままでもホスト側のデバイスアクセスを完全に遮断できる"
      ],
      correct: 2,
      explanation: "コンテナはホストと同一の Linux カーネルを共有しているため、`--privileged`（全 Capabilities 付与・ホストデバイス露出・AppArmor/seccomp 無効化）や特権 `root` のまま稼働させると、アプリ脆弱性やカーネル脆弱性を突かれてホスト全体が乗っ取られるコンテナエスケープのリスクが極めて高くなります。`--cap-drop=ALL`、非 root `USER` 指定、`--read-only` ルート FS、`seccomp` 適用により実行時権限を極小化し、さらにビルド／デプロイ前の脆弱性スキャン（Trivy 等）で既知 CVE を優先度付けして修正するのが実践的なコンテナセキュリティです。"
    },
    {
      id: "sc-lnx2-l303-zero-trust-mtls",
      termId: "mutual-tls-auth",
      examCodes: ["lpic303", "linuc3ss"],
      domain: "ゼロトラスト Linux アクセス設計（mTLS）",
      prompt: "従来「社内 LAN や VPN 内にさえ入ればマイクロサービス間は平文 HTTP や IP アドレス信頼だけで自由に通信できる」という境界型モデルで運用していた Linux サーバ群を、ゼロトラストアーキテクチャへ刷新したい。侵害が社内の一台から始まった前提（Assume Breach）で横展開（ラテラルムーブメント）を封じ込める最も適切な設計はどれか。",
      choices: [
        "境界ファイアウォールのルールを厳格化するだけで社内 LAN の全通信は信頼し続け、サービス間認証は省略して処理性能を最優先する",
        "ネットワーク位置を無条件に信頼せず、サービス間通信すべてに短寿命 X.509 証明書を用いた双方向 TLS 認証（mTLS）を導入してクライアント・サーバ双方のアイデンティティを暗号検証し、ホストレベルファイアウォール（nftables/eBPF）による最小権限マイクロセグメンテーションと監査ログ集中収集を組み合わせる",
        "すべての社内マイクロサービスへ同じ 1 つの長期固定 API キー（有効期限 5 年）を共有配布し、IP アドレス制限を廃止する",
        "社内 VLAN を単一のフラットな `/16` ネットワークへ統合してルーティングを簡素化し、各 Linux サーバのホストファイアウォールは無効化する"
      ],
      correct: 1,
      explanation: "ゼロトラストの核心は「Never Trust, Always Verify（ネットワーク境界の内側であっても暗黙の信頼を与えない）」と「Assume Breach（侵害前提での最小権限・局所化）」です。サービス間で双方向 TLS 認証（mTLS）を採用して短寿命証明書（SPIFFE/SPIRE や内部 PKI による自動ローテーション）で通信相手を毎回検証し、あわせてホスト間通信を必要最小限のサービス・ポートのみ許可するマイクロセグメンテーションを適用することで、1 台が侵害されても社内全体への横展開を阻止できます。"
    },
    {
      id: "sc-lnx2-l303-mfa-ssh-ca",
      termId: "ssh-hardening",
      examCodes: ["lpic303", "linuc3ss"],
      domain: "認証強化（MFA / FIDO2 / SSH 証明書 CA）",
      prompt: "500 台の Linux サーバ群への管理者 SSH アクセスを強化したい。要件は (1) 踏み台サーバでは「公開鍵（または FIDO2 セキュリティキー `ed25519-sk`）**かつ** PAM TOTP（MFA）」の両方を通過しない限りログインを拒否する、(2) 500 台すべてに各管理者の `authorized_keys` を配布・退職時回収する運用負荷を解消し、数時間で自動失効する認証方式へ移行する、の 2 点である。最も適切な設定はどれか。",
      choices: [
        "`sshd_config` に `AuthenticationMethods publickey keyboard-interactive`（スペース区切り）と記述し、全 500 台へ共通の共有秘密鍵を配布する",
        "PAM のみで `pam_google_authenticator.so` を設定すれば `sshd_config` で `ChallengeResponseAuthentication`/`KbdInteractiveAuthentication` や `AuthenticationMethods` を変更しなくても自動的に公開鍵＋TOTP の必須 2 要素認証になる",
        "SSH 証明書 CA を使う場合も各サーバの `authorized_keys` へ全ユーザー分の公開鍵を毎回手動登録する必要があるため、規模が大きい環境ほど管理コストが増える",
        "踏み台では `AuthenticationMethods publickey,keyboard-interactive`（カンマ区切り＝AND 条件）と PAM TOTP（および必要に応じ FIDO2 鍵 `ed25519-sk`）を組み合わせ、さらに全 500 台へ `TrustedUserCAKeys` で社内 SSH CA の公開鍵のみを事前配置して管理者に短寿命（例：8 時間）の署名済み SSH ユーザー証明書を発行する"
      ],
      correct: 3,
      explanation: "OpenSSH の `AuthenticationMethods` は区切り文字の違いが極めて重要で、カンマ区切り（`publickey,keyboard-interactive`）が「両方必須（AND）」、スペース区切り（`publickey keyboard-interactive`）が「どちらか一方（OR）」を意味します。また大規模環境では各ホストへ `authorized_keys` を同期・削除する運用は破綻しやすいため、全ホストに `TrustedUserCAKeys /etc/ssh/user_ca.pub` だけを配置し、認証基盤が短寿命（例：4〜8 時間）の SSH ユーザー証明書（`ssh-keygen -s ca_key -V +8h ...`）を動的発行する SSH CA 方式が、配布不要かつ退職時の即時無効化・自動失効を実現する最適解です。"
    },

    // =========================================================================
    // 9. LinuC レベル3 304 Virtualization & High Availability（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l3ps-kvm-numa-virtio",
      termId: "numa",
      examCodes: ["linuc3ps", "lpic305"],
      domain: "KVM/QEMU パフォーマンスチューニング（virtio / NUMA）",
      prompt: "2 ソケット構成の物理サーバ（NUMA ノード 0・ノード 1 各 16 コア / 128 GB RAM）上で稼働する KVM 仮想マシン（8 vCPU / 64 GB RAM）で、データベースのメモリレイテンシのバラつきと高ディスク・ネットワーク CPU 負荷（VM Exit 多発）が発生している。仮想マシンの XML 定義を確認すると、NIC に `e1000`、ディスクに `ide` が使われ、vCPU とメモリの NUMA 配置指定はなかった。性能を大幅に改善する最適な設定はどれか。",
      choices: [
        "仮想ディスクと NIC を準仮想化ドライバ（`virtio-blk` / `virtio-scsi` および `virtio-net`）へ変更してエミュレーションによる VM Exit を削減し、さらに libvirt の `<cputune><vcpupin>` と `<numatune><memory mode='strict' nodeset='0'/>` で vCPU とメモリを同一 NUMA ノードへ固定配置（必要に応じて HugePages 併用）する",
        "NIC を `rtl8139`、ディスクを `ide` のままにし、vCPU をノード 0 に固定しつつメモリだけをノード 1 へ配置することで I/O 帯域を分散させる",
        "完全仮想化（エミュレーション）デバイスはゲスト OS にドライバ不要のため、準仮想化 `virtio` よりも常にスループットが高く低遅延である",
        "NUMA 構成のサーバでは vCPU 数を物理ソケット総コア数より多くオーバーコミットすれば、カーネルがリモートメモリアクセス遅延を自動的にゼロにできる"
      ],
      correct: 0,
      explanation: "KVM/QEMU で `e1000` や `ide` などのハードウェア完全エミュレーションを使うと、I/O 命令のたびに高コストな VM Exit と QEMU ユーザ空間処理が走ります。ゲスト側が仮想環境を認識して共有リングバッファで高速通信する準仮想化ドライバ（`virtio-net`/`virtio-blk`/`virtio-scsi`）へ切り替えると劇的に性能が向上します。さらにマルチソケット NUMA 環境では、vCPU が属する NUMA ノードとは別のノードからメモリを確保するとインターコネクト（UPI/Infinity Fabric）経由のリモートアクセス遅延が発生するため、vCPU ピニングと `numatune` で同一 NUMA ノード内へ局所化し、HugePages で TLB ミスも抑えるのが定石です。"
    },
    {
      id: "sc-lnx2-l3ps-container-netns-veth",
      termId: "veth-pair",
      examCodes: ["linuc3ps", "lpic305"],
      domain: "コンテナ仮想ネットワーク（netns / veth / VXLAN MTU）",
      prompt: "複数の Linux ノード間にまたがるコンテナ基盤で VXLAN オーバーレイネットワークを構築したところ、同一ホスト内のコンテナ間通信や小さな `ping` は正常なのに、別ホストのコンテナ間で大きな HTTPS レスポンスやファイル転送を行うと接続がハングする現象が起きた。ホスト物理 NIC の MTU は `1500`、コンテナ内仮想 NIC（`eth0`）の MTU も `1500` のままだった。ネットワーク構造と原因・対処として正しいものはどれか。",
      choices: [
        "コンテナのネットワーク隔離は `chroot` のみで実現されており、`veth` ペアは同一ホスト内の別コンテナ同士を直接つなぐためにしか使えない",
        "VXLAN は L2 フレームを圧縮して転送するため MTU 消費はゼロであり、接続ハングの原因は常にホスト側 `docker0` ブリッジの STP 無効化である",
        "各コンテナは独立した Network Namespace を持ち、`veth` ペアを介してホスト側ブリッジへ接続されている。ホスト間を跨ぐ VXLAN カプセル化（外側の Ethernet/IP/UDP/VXLAN ヘッダ）には約 50 バイトのオーバーヘッドが必要なため、物理網 MTU が `1500` ならコンテナ／オーバーレイ側の MTU を `1450` に下げる（または物理網でジャンボフレームを有効化する）必要がある",
        "VXLAN の UDP 4789 番を TCP 443 番へ変更すれば、カプセル化ヘッダサイズが増えても MTU 超過は一切起きない"
      ],
      correct: 2,
      explanation: "Linux コンテナのネットワークは独立した Network Namespace（`netns`）と、その内部（`eth0`）とホスト側ブリッジ／ルータを結ぶ仮想ケーブルである `veth` ペアで構成されます。複数ホストを L3 経由で結ぶ VXLAN（UDP 4789 番）は、元の L2 フレームに外側の IP（20B）+ UDP（8B）+ VXLAN（8B）+ 内側 Ethernet（14B）＝計 50 バイトのカプセル化ヘッダを追加します。そのため物理アンダーレイが MTU 1500 のままコンテナ側も 1500 を送ると、フラグメンテーションや ICMP Fragmentation Needed 遮断（PMTUD ブラックホール）で大きい TCP パケットだけが通らずハングします。オーバーレイ側 MTU を `1450` に調整するか物理網をジャンボフレーム（例：9000）にするのが正解です。"
    },
    {
      id: "sc-lnx2-l3ps-k8s-cni-csi",
      termId: "kubernetes-cluster",
      examCodes: ["linuc3ps", "lpic305"],
      domain: "Kubernetes クラスタ基盤と CRI / CNI / CSI 連携",
      prompt: "オンプレミスの Linux サーバ群で本番 Kubernetes クラスタを設計している。要件は (1) コントロールプレーンの `etcd` クラスタを 1 台障害に耐えられる高可用性構成にする、(2) ステートフルな DB ワークロードに対し、各 Pod が固有の安定したネットワーク名（`db-0`, `db-1`）とそれぞれ独立した永続ブロックボリュームを動的プロビジョニングで確保できるようにする、の 2 点である。最も適切な設計はどれか。",
      choices: [
        "`etcd` は 2 ノード構成にすれば 1 ノード停止してもクォーラムを維持でき、DB には `Deployment` と単一の `ReadWriteOnce` PVC を全レプリカで共有する",
        "`etcd` は Raft クォーラム維持のため奇数台の 3 ノード（または 5 ノード）で構成し、DB には `StatefulSet`＋`volumeClaimTemplates` を用いて CSI ドライバと `StorageClass` による Pod ごとの動的 PV/PVC プロビジョニングを行う（コンテナ実行は CRI、Pod 間ネットワークと NetworkPolicy は CNI プラグインが担う）",
        "Kubernetes の `kubelet` が直接ストレージアレイへ iSCSI 接続する仕様であり、CSI（Container Storage Interface）は Pod の IP 割り当てを行う規格である",
        "`DaemonSet` を使えば自動的に Pod ごとの永続ストレージと順序付き起動・安定ホスト名が提供される"
      ],
      correct: 1,
      explanation: "Kubernetes の分散 KVS である `etcd` は Raft 合意アルゴリズムの過半数（`floor(N/2)+1`）でクォーラムを判定するため、2 ノード構成では 1 台障害時に残存 1 台が過半数（2）を満たせずクラスタが停止します。1 台障害耐性には最低 3 ノードの奇数構成が必須です。また DB のようなステートフルアプリでは、`Deployment` で単一の `ReadWriteOnce`（RWO）PVC を複数ノード上の Pod から共有できないため、順序付きデプロイ・安定 DNS 名・`volumeClaimTemplates` による Pod 単位の独立 PVC を提供する `StatefulSet` と CSI＋`StorageClass` の動的プロビジョニングを組み合わせます。"
    },
    {
      id: "sc-lnx2-l3ps-ansible-iac-idempotency",
      termId: "ansible-playbook-inventory-role",
      examCodes: ["linuc3ps", "lpic305"],
      domain: "構成管理自動化（Ansible とべき等性）",
      prompt: "運用メンバーが作成した Ansible Playbook に次のタスクが含まれていた。\n1) `shell: echo 'max_connections = 500' >> /etc/postgresql/postgresql.conf`\n2) `shell: systemctl restart postgresql`\nこの Playbook を構成ドリフト確認のため定期再実行したところ、設定ファイルに同じ行が何十行も重複追記され、さらに変更がない日でも毎回 PostgreSQL が再起動して瞬間断が発生してしまった。Ansible の設計原則に沿う正しい修正はどれか。",
      choices: [
        "Ansible は初回プロビジョニング専用ツールのため、2 回目以降の再実行を禁止し、タスク 1 に `ignore_errors: true` を追加する",
        "`shell` モジュールを `command` モジュールへ書き換えるだけで、追記の重複と不要なサービス再起動が自動的に防止される",
        "`become: false` に変更すれば設定ファイルが書き換わらなくなり、再起動時の瞬間断を防げる",
        "`template`（または `lineinfile`）モジュールで「あるべき状態」を宣言的に定義してべき等性（Idempotency）を保証し、そのタスクに `notify: restart postgresql` を付けて `handlers` 側で `ansible.builtin.systemd` を実行することで「設定が実際に変更されたときのみ」再起動させる（事前確認には `--check --diff` を活用する）"
      ],
      correct: 3,
      explanation: "Ansible の中核原則は「何回再実行してもシステムが常に同じ望ましい状態に収束し、不要な変更や副作用を起こさない」べき等性（Idempotency）です。生の `shell` で `>>` 追記や無条件の `systemctl restart` を行うと、再実行のたびに重複行や不要なサービス断が発生します。`template` や `lineinfile` などの専用モジュールで宣言的に記述し、変更（`changed`）が発生したときだけ `notify` で `handlers` を呼び出す設計にすれば安全に定期再実行でき、`ansible-playbook --check --diff` で変更予定を事前ドライラン確認することも可能です。"
    },
    {
      id: "sc-lnx2-l3ps-iscsi-multipath-bonding",
      termId: "iscsi",
      examCodes: ["linuc3ps", "lpic306"],
      domain: "iSCSI 共有ストレージ冗長化（DM-Multipath vs NIC ボンディング）",
      prompt: "Linux アプリ／ハイパーバイザサーバに 2 枚の 10GbE ストレージ専用 NIC を搭載し、冗長化された 2 台のスイッチ経由でデュアルコントローラ構成の iSCSI SAN ストレージへ接続したい。片系 NIC や片系スイッチ・ストレージコントローラが故障してもブロックデバイス I/O を無停止で継続し、複数パスで I/O 帯域も有効活用したい。最も推奨される設計はどれか。",
      choices: [
        "2 枚のストレージ NIC を別々の独立したサブネット／IP に構成してそれぞれ別経路のスイッチへ接続し、`iscsiadm`（iface バインディング）で複数 iSCSI セッションを確立したうえで、Linux DM-Multipath（`multipathd`）により `/dev/mapper/mpath*` としてパス冗長化・フェイルオーバー・負荷分散を行う",
        "2 枚の NIC を同一サブネットで Active-Backup ボンディングにし、`multipathd` は二重管理になるため必ず無効化する。さらにストレージ側の全 LUN を `/dev/sdb` の生デバイス名で直接マウントする",
        "iSCSI ターゲットのディスカバリ時に `iscsiadm` で同一 LUN を 2 経路から認識させたら、`mdadm` で `/dev/sdb` と `/dev/sdc` を RAID 1 に組めばマルチパスと同一の冗長化になる",
        "NIC ボンディングの LACP（`mode=4`）はスイッチ側で一切設定変更せず、Linux 側で `mode=4` を指定するだけで常に 2 倍の単一 TCP ストリーム帯域が出る"
      ],
      correct: 0,
      explanation: "iSCSI ストレージ接続では、NIC ボンディング（単一 IP・単一 TCP セッションの制限やスイッチ跨ぎ制約がある）よりも、2 枚の NIC を独立サブネットに分離してそれぞれ別スイッチ・別ストレージコントローラへ接続し、複数の iSCSI セッションを張ってカーネルの DM-Multipath（`multipathd`）で束ねる設計が業界標準のベストプラクティスです。これにより NIC・ケーブル・スイッチ・コントローラいずれの障害でも透過的に別パスへ切り替わり、`/dev/mapper/mpath*` の不変パス名で安全にマウントできます。なお同一 LUN の 2 経路を `mdadm` RAID 1 にするのは誤った構成であり、LACP（`mode=4`）はスイッチ側でも 802.3ad 設定が必須です。"
    },
    {
      id: "sc-lnx2-l3ps-haproxy-health-graceful",
      termId: "lb-health-check",
      examCodes: ["linuc3ps", "lpic306"],
      domain: "HAProxy L7 ヘルスチェック・ドレイニング・セッション維持",
      prompt: "HAProxy 配下のバックエンド Web サーバ 4 台のうち 1 台で、アプリスレッドプールが枯渇して全 HTTP リクエストが `503 Service Unavailable` を返しているにもかかわらず、HAProxy がそのサーバを「正常（UP）」と判定し続け障害が拡大した。さらに今後、ローリングメンテナンス時に処理中リクエストを強制切断せず安全に切り離し、かつ一部レガシー画面で同一バックエンドへセッション維持させたい。最も適切な HAProxy 設計はどれか。",
      choices: [
        "デフォルトの L4 TCP ヘルスチェックのまま間隔を 1 秒に短縮すれば、HTTP 503 を返すアプリハングも確実に検知できる",
        "送信元 IP ハッシュ（`balance source`）を使えば、大規模企業プロキシや携帯キャリア NAT 配下の全ユーザーも必ず均等に分散される",
        "L4 TCP チェックではソケット接続が成立する限りアプリ異常を検知できないため、`option httpchk GET /healthz` と `http-check expect status 200` による L7 HTTP ヘルスチェックを導入する。またメンテナンス時はバックエンドを `DRAIN` 状態にして処理中セッション完了を待ち（グレースフル切り離し）、セッション維持には HAProxy の Cookie 挿入（`cookie SRVID insert indirect nocache`）を利用する",
        "メンテナンス時は即座にバックエンドの `systemctl stop` を実行し、HAProxy の `timeout client` を 0 に設定すれば既存リクエストも切断されない"
      ],
      correct: 2,
      explanation: "デフォルトの L4（TCP 3 ウェイハンドシェイク）ヘルスチェックは、カーネルの listen キューが応答できている限り、背後のアプリがデッドロックや DB 断で HTTP 500/503 を返していても UP と誤認し続けます。`option httpchk`＋`http-check expect status 200` の L7 ヘルスチェックで実アプリの健全性を検証するのが必須です。またメンテナンス時は `set server ... state drain`（またはヘルスチェック応答を意図的に落として新規振り分け停止）で既存コネクションを完了させてから停止します。セッション維持では送信元 IP ベースだと NAT 配下の多数ユーザーが 1 台へ集中するため、L7 Cookie 挿入方式が優れています。"
    },

    // =========================================================================
    // 10. LPIC-3 305 Virtualization and Containerization（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l305-kvm-libvirt-migration",
      termId: "kvm-qemu",
      examCodes: ["lpic305", "linuc3ps"],
      domain: "KVM/QEMU＋libvirt ライブマイグレーションと QCOW2",
      prompt: "2 台の KVM ホスト間で稼働中の仮想マシンを無停止移行（`virsh migrate --live`）し、さらにパッチ適用前に外部ディスクスナップショット（QCOW2 オーバーレイ）を作成して検証後に元イメージへ統合する運用を設計している。ライブマイグレーションの前提条件と、外部スナップショット統合時の注意点として正しいものはどれか。",
      choices: [
        "ライブマイグレーションでは移行元・移行先の CPU 命令セットが完全に異なっていても無条件で移行でき、外部スナップショット不要になったベースイメージ（バッキングファイル）は `rm` で即削除してよい",
        "ライブマイグレーションには両ホスト間のネットワーク疎通、互換性のある CPU モデル設定、および原則として同一パスでマウントされた共有ストレージ（NFS/iSCSI/Ceph 等、非共有時は `--copy-storage-all` が必要）が求められる。また外部スナップショット作成後は元ファイルが読み取り専用バッキングファイルとなるため、不要なオーバーレイを安全に統合するには `virsh blockcommit --active --pivot` を使う",
        "`virsh migrate --live` を実行すると自動的に移行先ホストへ永続定義 XML も必ず保存されるため、`--persistent` オプションは不要であり、再起動しても移行先に残り続ける",
        "QCOW2 外部スナップショットを 10 世代重ねてもディスク I/O 性能劣化は一切なく、内部スナップショットより常に高速にランダムリードできる"
      ],
      correct: 1,
      explanation: "`virsh migrate --live` による無停止ライブマイグレーションを成功させるには、(1) 両ホスト間の管理・移行用ネットワーク疎通、(2) CPU 機能フラグの互換性（異なる世代の CPU 間では共通ベースラインの CPU モデルを指定）、(3) 同一マウントパスでの共有ストレージアクセス（非共有時はディスク全転送の `--copy-storage-all` が必要）、および移行先でも定義を永続化するための `--persistent`（必要に応じて `--undefinesource`）が重要です。また QCOW2 外部スナップショット（`--disk-only`）は元のベースファイルを読み取り専用のバッキングファイルとして参照し続けるため、`rm` でベースを消すと VM が破損します。チェーンを安全に統合するには `virsh blockcommit --active --pivot` を実行します。"
    },
    {
      id: "sc-lnx2-l305-bridge-ovs-vxlan-sriov",
      termId: "vxlan",
      examCodes: ["lpic305", "linuc3ps"],
      domain: "仮想ネットワーク（Bridge / OVS / VLAN・VXLAN / SR-IOV）",
      prompt: "マルチテナント仮想化基盤のネットワーク要件を整理している。(A) テナント数が 5,000 を超え、L3 ルーティングされたデータセンターファブリック越しにテナント単位の L2 分離を提供したい、(B) 一部の高頻度パケット処理 NFV 仮想マシンだけはハイパーバイザの仮想スイッチ経由のオーバーヘッドを避けて物理 NIC のラインレート性能を引き出したい。要件 (A) と (B) の技術選定およびトレードオフとして最も適切なものはどれか。",
      choices: [
        "(A) は IEEE 802.1Q VLAN（12 ビット）だけで 5,000 テナントを単一ドメインに収容し、(B) は標準の Linux Bridge を使えば SR-IOV と同等のカーネルバイパス性能が得られる",
        "(A) は Open vSwitch の VLAN トランクのみで L3 越え L2 延伸を実現し、(B) の SR-IOV を採用しても通常どおり何の制約もなく標準ライブマイグレーションができる",
        "(A) は各テナントに専用の物理 NIC を 1 枚ずつ割り当て、(B) は VXLAN ソフトウェアカプセル化を有効にすることで最小レイテンシを実現する",
        "(A) は 12 ビット（最大 4,094）上限の VLAN ではなく、24 ビット VNI（約 1,677 万セグメント）を UDP カプセル化して L3 網上で L2 分離を実現する VXLAN（Open vSwitch 等と連携）を採用する。(B) は物理 NIC（PF）をハードウェア分割した VF を VM へ直接割り当てる SR-IOV を採用するが、物理ハードウェア直結のため標準ライブマイグレーションに制約が生じる点（必要に応じ virtio フェイルオーバー構成を検討）を考慮する"
      ],
      correct: 3,
      explanation: "IEEE 802.1Q VLAN ID は 12 ビット幅（実用最大 4,094 個）かつ L2 ブロードキャストドメイン内での分離に限られるため、5,000 テナント規模や L3 スパイン・リーフ網越えには 24 ビット VNI（約 1,677 万）を持つ VXLAN が不可欠です（Open vSwitch や Linux VXLAN デバイスで実装）。一方、超低遅延・高 PPS を要するワークロードには物理 NIC（Physical Function: PF）をハードウェア仮想化して Virtual Function（VF）を PCI パススルーで VM へ直接渡す SR-IOV が極めて有効ですが、ハイパーバイザの仮想スイッチを迂回する代償としてライブマイグレーションや OVS ベースの仮想ファイアウォール適用が複雑化するトレードオフがあります。"
    },
    {
      id: "sc-lnx2-l305-namespaces-cgroups-oci",
      termId: "linux-namespaces",
      examCodes: ["lpic305", "linuc3ps"],
      domain: "コンテナランタイム基盤（Namespaces / cgroups v2 / OCI）",
      prompt: "Linux コンテナ基盤のアーキテクチャ設計レビューで、若手エンジニアが「コンテナの CPU やメモリ上限は Linux Namespace で制限し、`containerd` と `runc` はどちらも単独で同じ機能を持つ競合ツールだ」と説明した。この誤解を正し、OCI コンテナランタイムと LXC/LXD システムコンテナの違いまで正確に整理した説明はどれか。",
      choices: [
        "Linux Namespace（PID/NET/MNT/UTS/IPC/USER 等）はプロセスから見えるシステム資源の「隔離（可視性分離）」を担い、CPU・メモリ・I/O 等の「リソース上限・配分制御」は cgroups v2 が担う。OCI 準拠スタックでは高レベルランタイム（`containerd` / CRI-O）がイメージ取得・スナップショット・CRI 連携を担当し、低レベルランタイム（`runc`）を呼び出して Namespace/cgroups 設定とコンテナプロセス起動を行う。なお LXC/LXD は共有カーネル上で `systemd` を含むフル OS 環境を動かすシステムコンテナである",
        "cgroups v2 がプロセス ID やネットワークインターフェースの隔離を行い、Linux Namespace が CPU コア数とメモリ上限を制限する",
        "`runc` はコンテナイメージのプル・レジストリ認証・Kubernetes CRI サーバ機能まで一手に担う常駐デーモンであり、`containerd` は不要である",
        "LXC/LXD システムコンテナは KVM と同様にゲスト専用の独立した Linux カーネルを起動して動作する Type 1 ハイパーバイザである"
      ],
      correct: 0,
      explanation: "Linux コンテナを支える二大カーネル機能は、プロセスツリー・ネットワーク・マウント空間などの「見える範囲を隔離する Linux Namespace」と、CPU・メモリ・ブロック I/O・PID 数の「消費量を制限・計測する cgroups（現行は単一階層の cgroups v2）」です。また OCI（Open Container Initiative）仕様の下では、`containerd`（高レベルランタイム）がイメージ管理やライフサイクル制御を受け持ち、実際のコンテナ生成時に低レベルランタイムの `runc` を呼び出します（`runc` はコンテナ起動後に終了）。LXC/LXD もホストカーネルを共有するコンテナ技術ですが、単一アプリではなく `systemd` を含むフル OS のように運用するシステムコンテナという位置づけです。"
    },
    {
      id: "sc-lnx2-l305-podman-rootless",
      termId: "rootless-containers",
      examCodes: ["lpic305", "linuc3ps"],
      domain: "Podman ルートレスコンテナと User Namespace",
      prompt: "セキュリティ要件の厳しい RHEL 系サーバで、root 特権で常駐する `dockerd` デーモンを排除し、一般ユーザー `appuser`（UID 1001）が Podman でルートレスコンテナを運用することにした。ルートレスコンテナの安全性の仕組みと、ホスト側 80 番ポート公開や `systemd` 自動起動に関する正しい理解はどれか。",
      choices: [
        "Podman のルートレスモードではコンテナ内でも必ず非 root ユーザーしか使えず、`/etc/subuid` の設定は不要である",
        "Podman ルートレスコンテナで `-p 80:8080` を指定すれば、カーネルパラメータを変更しなくても一般ユーザーのまま即座にホストの TCP 80 番ポートをバインドできる",
        "User Namespace と `/etc/subuid`・`/etc/subgid` の UID/GID マッピングにより、コンテナ内の UID 0（root）をホスト側の非特権ユーザー `appuser`（および下位 UID 範囲）へ対応付けることで、万一コンテナ脱出が起きてもホスト root 権限を奪われない。デーモンレスのため `systemd` ユーザーユニット（Quadlet 等）と親和性が高く、既定では特権ポート（1024 未満）へ直接バインドできないためリバースプロキシ経由か `net.ipv4.ip_unprivileged_port_start` の調整で対応する",
        "Podman は内部で必ず root 権限のバックグラウンドデーモン `podmand` を常時起動しないとコンテナを実行できない"
      ],
      correct: 2,
      explanation: "Podman は fork/exec モデルを採用したデーモンレス設計であり、ルートレス実行時には Linux の User Namespace と `/etc/subuid`・`/etc/subgid`（`newuidmap`/`newgidmap`）を利用してコンテナ内 UID 0 をホスト側の実行一般ユーザーへ、コンテナ内 UID 1 以降を割り当て済み下位 UID 範囲へマッピングします。これによりコンテナ内で root として動くアプリが脱出してもホスト上では非特権ユーザーに留まります。既定では非特権ユーザーは 1024 未満のポートを直接バインドできないため、上位ポート公開＋リバースプロキシ、または `sysctl` で `net.ipv4.ip_unprivileged_port_start=80` を設定します。自動起動には systemd Quadlet（`.container` ファイル）が推奨されます。"
    },
    {
      id: "sc-lnx2-l305-multistage-dockerfile",
      termId: "multi-stage-build",
      examCodes: ["lpic305", "linuc3ps"],
      domain: "Dockerfile 最適化・マルチステージビルドとキャッシュ",
      prompt: "Go 言語製 API サービスの Dockerfile が以下の構成になっており、「イメージサイズが 1.1 GB と肥大化」「ソースコード 1 行修正のたびに `go mod download` が毎回最初から再実行されてビルドが遅い」「本番イメージに `gcc` やソースコード・ビルド時認証トークンが残存する」という 3 つの問題が起きている。\n```dockerfile\nFROM golang:1.22\nWORKDIR /app\nCOPY . .\nRUN go mod download && go build -o server .\nCMD [\"./server\"]\n```\n3 つの問題をすべて解決する最も適切な書き換え方針はどれか。",
      choices: [
        "末尾に `RUN rm -rf /usr/local/go /app/*.go` を 1 行追加すれば、イメージレイヤー全体のサイズとビルドキャッシュ速度の両方が完全に最適化される",
        "マルチステージビルドを採用し、第 1 ステージ（`FROM golang:1.22 AS builder`）では変更頻度の低い `COPY go.mod go.sum ./` と `RUN go mod download` を `COPY . .` より先に配置してレイヤーキャッシュを活用し、第 2 ステージを `FROM gcr.io/distroless/static`（または `scratch`/`alpine`）として `COPY --from=builder /app/server /server` のように実行バイナリだけをコピーする",
        "`RUN` 命令を 1 コマンドごとに 10 行へ分割して `COPY . .` を最上部に置けば、Docker レイヤーキャッシュヒット率が最大化する",
        "ベースイメージを `ubuntu:latest` に変更してコンテナ起動後に毎回 `apt install golang && go build` を実行する `ENTRYPOINT` にすれば、イメージサイズと起動時間の両方が最小になる"
      ],
      correct: 1,
      explanation: "コンテナイメージはレイヤーの積み重ねで構築されるため、(1) 変更頻度の高い `COPY . .` を先に行うと、ソースを 1 行変えるだけで後続の `go mod download` レイヤーのキャッシュが毎回無効化されます。`go.mod`/`go.sum` だけを先にコピーして依存を取得すればキャッシュが効きビルドが高速化します。(2) 後続レイヤーで `rm` しても下位レイヤーにデータとサイズ・秘密情報が残るため、マルチステージビルドでビルド専用ステージと最小実行ステージ（`distroless`/`scratch` 等）を分離し、成果物バイナリだけを `COPY --from=builder` で持ち込むのがセキュリティ・サイズ両面の最適解です。"
    },
    {
      id: "sc-lnx2-l305-cloudinit-packer-immutable",
      termId: "immutable-infrastructure",
      examCodes: ["lpic305", "linuc3ps"],
      domain: "イミュータブルインフラ（Packer / cloud-init）",
      prompt: "オートスケーリングするクラウド上の Linux Web サーバ群で、(1) スケールアウト時に毎回起動スクリプトで大量の `dnf install` とビルドが走るため起動に 8 分も掛かり急激なトラフィック増に間に合わない、(2) 稼働中インスタンスへ担当者が SSH で手動ホットフィックスを当てた結果、台ごとに微妙に挙動が異なる「スノーフレークサーバ（構成ドリフト）」が発生した。これらを根本解決する設計はどれか。",
      choices: [
        "Packer（＋Ansible 等）を用いて OS パッチ・ランタイム・アプリまで組み込んだバージョン管理済みのゴールデンイメージを CI/CD で事前ビルドし、インスタンス起動時は `cloud-init`（User Data / メタデータ）でホスト名や接続先エンドポイントなど環境固有の最小パラメータのみを注入するイミュータブルインフラへ移行する。更新時は既存サーバへ SSH 修正せず新イメージから置換デプロイする",
        "稼働中インスタンスへの SSH 手動パッチ適用を継続しつつ、`cloud-init` を毎分 cron で再実行させて構成ドリフトを強制修復する",
        "Packer でビルドするゴールデンイメージの中に本番データベースのパスワードや各環境固有の固定 IP をすべてハードコードして焼き込む",
        "オートスケーリングを廃止し、あらかじめ最大負荷時の 10 倍のスペックを持つ単一サーバを 1 台だけ手動構築する"
      ],
      correct: 0,
      explanation: "イミュータブルインフラストラクチャでは、Packer などで共通のパッケージ・セキュリティ強化・アプリ実行環境を組み込んだゴールデンイメージ（AMI/QCOW2 等）を事前生成（ベイク）することで、スケールアウト時の起動時間を数分から数十秒レベルへ劇的に短縮できます。起動時のホスト固有情報（SSH 公開鍵、ホスト名、環境別エンドポイント取得など）だけを `cloud-init`（User Data）で注入し、機密情報はイメージに焼き込まずシークレット管理基盤から動的取得します。稼働後の手動 SSH 改変を禁止し、変更は常に新イメージの再ビルド＋インスタンス置換（ブルーグリーン／ローリング置換）で行うことで構成ドリフトを根絶できます。"
    },

    // =========================================================================
    // 11. LPIC-3 306 High Availability and Storage Clusters（6問）
    // =========================================================================
    {
      id: "sc-lnx2-l306-pacemaker-quorum-qdevice",
      termId: "pacemaker-corosync",
      examCodes: ["lpic306", "linuc3ps"],
      domain: "Pacemaker / Corosync クォーラムと Split-Brain 対策",
      prompt: "データセンター A（2 ノード）とデータセンター B（2 ノード）の計 4 ノードで Pacemaker + Corosync クラスタを構成している（既定の `no-quorum-policy=stop`）。ある日 DC 間の回線が分断され「2 ノード対 2 ノード」のパーティション状態になったところ、両 DC ともクォーラムを失いクラスタ全体でサービスが停止した。この挙動の理由と、4 ノード規模を維持しつつ DC 間分断時にも安全に片系継続させる正しい設計はどれか。",
      choices: [
        "Corosync のクォーラムは 50% 以上（4 ノードなら 2 票）で成立する仕様のため、2 対 2 分断時は本来両側とも稼働し続けるのが正常である",
        "`no-quorum-policy=ignore` を設定して STONITH も無効化すれば、2 対 2 分断時でも両 DC で安全に同一データベースを同時に読み書き継続できる",
        "4 ノードのうち 1 ノードだけに Corosync の票数を 2 票（合計 5 票）付与すれば、そのノードが属する DC が故障しても必ずもう一方の DC が過半数を取れる",
        "クォーラムは厳密な過半数 `floor(N/2)+1`（4 ノードでは 3 票）が必要なため、2 対 2 分断では双方とも過半数に届かず Split-Brain 防止のため停止する。第 3 の独立拠点（監視サイト等）に軽量な外部アービトレータ `corosync-qnetd` を配置して全ノードと `corosync-qdevice` で連携させる（あるいは 5 ノード奇数構成にする）ことで、分断時も過半数を確定できる"
      ],
      correct: 3,
      explanation: "Corosync のクォーラムは「全票の厳密な過半数（`floor(N/2) + 1`）」で判定されます。偶数ノード（4 ノードなら必要票数 3）はちょうど半分（2 対 2）に分断された際にどちらも 3 票を得られず、Split-Brain を防ぐため `no-quorum-policy=stop` により双方でリソースが停止します。これを解決するにはノード総数を奇数（5 台等）にするか、第 3 の独立障害ドメインに軽量アービトレータ `corosync-qnetd`（QDevice）を配置してタイブレーク票（合計 5 票）を提供するのが標準設計です。なお 2 ノードクラスタでやむを得ず `two_node: 1` を使う場合も `wait_for_all` と確実な STONITH が必須となります。"
    },
    {
      id: "sc-lnx2-l306-stonith-fencing",
      termId: "fencing-stonith",
      examCodes: ["lpic306", "linuc3ps"],
      domain: "STONITH / フェンシングの必須性と動作フロー",
      prompt: "共有 SAN ストレージ上の PostgreSQL を 2 ノードの Pacemaker クラスタ（Active/Standby）で運用する構築作業中、テスト環境でフェンシング設定が煩雑だとしてエンジニアが `pcs property set stonith-enabled=false` を本番へそのまま持ち込もうとしている。なぜ本番共有ストレージクラスタで STONITH（Fencing）が絶対必須なのか、その技術的理由と正しい動作フローはどれか。",
      choices: [
        "待機系ノードから稼働系ノードのハートビートが途絶えたとき、「稼働系がクラッシュした」のか「クラスタ通信網だけ切れて共有ディスクへ書き込み継続中（生きている）」のかをソフトウェア通信だけでは原理的に判別できない。STONITH は IPMI/PDU/ハイパーバイザ API/SBD 等で稼働系を確実に強制停止・隔離し、その成功確認を得てから初めて待機系でマウント・DB 起動を行うことで二重書き込みによるデータ破壊（Split-Brain）を防ぐ",
        "STONITH は障害ノードのメモリダンプを安全に保存したあと、`shutdown -h now` を SSH で送信して通常の OS シャットダウン完了を待つ機能である",
        "ハートビート用 NIC を 2 系統に冗長化（Corosync KNET マルチリンク）しておけば、カーネルハングや一時的フリーズによる二重書き込みは絶対に起こらないため STONITH は不要になる",
        "STONITH は待機系で PostgreSQL の起動と共有ディスクマウントを先に完了させてから、事後的に旧稼働系へ電源オフ要求を送る順序で動作する"
      ],
      correct: 0,
      explanation: "HA クラスタにおいて、通信途絶（ネットワーク断や高負荷による一時フリーズ・カーネルハング後の復帰）とノード完全停止はリモート側からは区別不能です。もし旧稼働系がまだ共有 LUN へ書き込み中のまま新稼働系が同じファイルシステムをマウントして DB を起動すれば、数秒で致命的なデータ破損（Split-Brain）が発生します。そのため Pacemaker は IPMI（`fence_ipmilan`）・スマート PDU・SAN スイッチ遮断・SBD（共有ディスク上のウォッチドッグ）などの帯域外経路で相手ノードを確実に強制停止（Shoot The Other Node In The Head）し、**フェンシング完了確認後に**フェイルオーバーを開始する設計が不可欠です。"
    },
    {
      id: "sc-lnx2-l306-drbd-split-brain",
      termId: "drbd-block-replication",
      examCodes: ["lpic306", "linuc3ps"],
      domain: "DRBD ブロックレプリケーションと Split-Brain 復旧",
      prompt: "共有ストレージを持たない 2 台の Linux サーバ間で DRBD（Active/Passive）を用いてブロックデバイスをリアルタイム複製している。(1) プライマリ障害時にコミット済み書き込みの損失ゼロ（RPO = 0）を保証するレプリケーションプロトコルを選びたい、(2) 万一設定不備等で双方のノードが独立して Primary に昇格し接続状態が `StandAlone`（Split-Brain）になってしまった場合、データ破棄側（Victim）ノードと保持側（Survivor）ノードで実施すべき復旧手順を整理したい。正しい組み合わせはどれか。",
      choices: [
        "RPO = 0 にはローカル書き込み完了のみで即応答する Protocol A を選定し、Split-Brain 復旧時は両ノード同時に `drbdadm primary --force` を実行する",
        "Protocol B はネットワーク送信バッファへ入れた瞬間に応答するため最も安全性が高く、Split-Brain は DRBD が自動で両方の差分ブロックをマージするため手動介入は不要である",
        "RPO = 0 にはローカルディスクおよび対向ピアのディスク双方への書き込み完了を確認してからアプリへ完了を返す同期モード Protocol C を選定する。Split-Brain 発生時はデータ破棄側（Victim）で `drbdadm disconnect <res>` → `drbdadm secondary <res>` → `drbdadm connect --discard-my-data <res>` を実行し、保持側（Survivor）で再接続（`drbdadm connect <res>`）させて再同期を行う",
        "DRBD の Split-Brain が発生したら、`mkfs.xfs` で両ノードの `/dev/drbd0` をフォーマットし直す以外に同期を再開する方法はない"
      ],
      correct: 2,
      explanation: "DRBD のレプリケーションプロトコルは 3 種類あり、Protocol A（非同期：ローカル書込＋送信バッファ格納で完了）、Protocol B（準同期：ピアのメモリ受信で完了）、Protocol C（完全同期：ローカルとピア双方のディスク書込完了後に応答）となっており、ゼロデータロス（RPO = 0）には Protocol C が必須です。Split-Brain 検知時に DRBD はデータ破損拡大を防ぐため自動切断して `StandAlone` 状態になります。復旧時はどちらのデータを採用するか判断し、破棄する Victim 側を Secondary へ降格させて `--discard-my-data` 付きで再接続し、Survivor 側からも再接続することで差分ブロックのみを安全に再同期できます。"
    },
    {
      id: "sc-lnx2-l306-ceph-osd-crush-pg",
      termId: "ceph-distributed-storage",
      examCodes: ["lpic306", "linuc3ps"],
      domain: "分散ストレージ Ceph（MON / OSD / CRUSH / PG）",
      prompt: "5 ホスト構成（各ホストに OSD 4 本、計 20 OSD、Monitor 3 台）の Ceph クラスタで、CRUSH 障害ドメインを `host`、プール設定を `size = 3`・`min_size = 2` として運用している。ある日ハードウェア障害で 2 台のホストが同時に電源断となったところ、一部の Placement Group（PG）に対するクライアント I/O がブロック（停止）した。この挙動の正しい技術的説明と Ceph の仕組みはどれか。",
      choices: [
        "Ceph クライアントは全オブジェクトの位置を中央の MON サーバへ毎回問い合わせる構造のため、2 台のホストが落ちると MON のメタデータ検索が過負荷になって停止する",
        "Ceph ではクライアントが CRUSH アルゴリズムでオブジェクト→PG→担当 OSD を直接計算し、CRUSH 障害ドメイン `host` により 3 レプリカは必ず別々の 3 ホストへ分散配置される。2 台のホスト同時停止により一部 PG で生存レプリカが 1 つとなり `min_size = 2` を下回ったため、Ceph がデータ不整合や最後の 1 コピー喪失を防ぐ目的で該当 PG の I/O を意図的に一時停止（`undersized`/`peered` 不可）している",
        "`size = 3, min_size = 2` は最大 3 台のホスト同時障害まで完全無停止で書き込み継続できる設定であるため、今回の I/O 停止は Ceph のバグである",
        "Monitor（MON）を偶数台の 4 台に増設すれば、2 ホスト同時障害時でも必ず全 PG の生存レプリカ数が 2 以上に保たれる"
      ],
      correct: 1,
      explanation: "Ceph の最大の特長は、クライアントが中央メタデータサーバに依存せず CRUSH マップと決定論的ハッシュ計算によって「オブジェクト → PG（Placement Group）→ 格納先 OSD 群」を直接特定できる高い拡張性にあります。CRUSH ルールで障害ドメインを `host` にして `size = 3` とすれば 3 レプリカは必ず異なる 3 ホストに分散されます。`min_size = 2` は「I/O を許可するための最小アクティブレプリカ数」であり、1 ホスト障害時は残り 2 コピーで `degraded` ながら I/O 継続しますが、2 ホスト同時障害で 1 コピーしか残らない PG は `min_size = 2` 未満となり、一貫性保証とデータ保護のため I/O がブロックされます（なお MON も Paxos クォーラムのため 3 台・5 台の奇数構成が必須です）。"
    },
    {
      id: "sc-lnx2-l306-gfs2-ocfs2-dlm",
      termId: "gfs2-ocfs2-cluster-fs",
      examCodes: ["lpic306", "linuc3ps"],
      domain: "クラスタファイルシステム（GFS2 / OCFS2）と DLM",
      prompt: "Active-Active 構成の Web アプリサーバ 3 台から、SAN 経由で提示された同一の共有ブロックデバイス（iSCSI LUN）を同時に読み書きマウントして共有ファイルを直接扱う案が挙がった。担当者の 1 人は「実績ある XFS でフォーマットして 3 台の `/etc/fstab` にそのまま書けばよい」と提案している。この提案の致命的な問題点と、共有ブロックを複数ノードから同時 RW マウントするための正しい技術要件はどれか。",
      choices: [
        "XFS を 3 台同時に読み書きマウントしても、Linux カーネルが自動的にネットワーク越しでページキャッシュと inode ロックを同期してくれるため問題ない",
        "ext4 に変更して `sync` マウントオプションを付ければ、クラスタロックマネージャなしでも 3 台同時 RW マウントが安全に動作する",
        "GFS2 や OCFS2 は複数ノード間でファイルシステムを共有できるため、Pacemaker の STONITH（フェンシング）を設定しなくてもノード障害時にロックが自動解放されて安全である",
        "XFS や ext4 は単一カーネルの排他所有を前提としており、複数ノードから同時 RW マウントすると各カーネルのメタデータ・ページキャッシュが不整合を起こして即座にファイルシステムが破損する。同時 RW マウントには GFS2 や OCFS2 などのクラスタファイルシステムを用い、Corosync 上の DLM（分散ロックマネージャ）と必須の STONITH フェンシング（障害ノードのロック確実回収のため）を連携させる必要がある（あるいは用途次第で NFS/CephFS を検討する）"
      ],
      correct: 3,
      explanation: "XFS や ext4 のような標準ローカルファイルシステムは「1 つの OS カーネルだけがメタデータとバッファキャッシュを管理する」前提で設計されています。同一の共有ブロックデバイスを複数ノードから同時に読み書きマウントすると、互いの inode・スーパーブロック更新を知らないまま上書きし合い、たちまちファイルシステム破損に至ります。複数ノードからの同時 RW ブロックマウントを実現するには、クラスタ対応の GFS2 または OCFS2 に加え、ノード間でブロック／inode ロックを調整する DLM（Distributed Lock Manager）と、異常停止ノードが保持したロックを安全に回収するための STONITH フェンシングが必須です。"
    },
    {
      id: "sc-lnx2-l306-keepalived-vrrp-haproxy",
      termId: "keepalived-ha",
      examCodes: ["lpic306", "linuc3ps"],
      domain: "Keepalived（VRRP）＋HAProxy 高可用ロードバランシング",
      prompt: "2 台の Linux ロードバランサ（LB1 / LB2）で Keepalived（VRRP）により仮想 IP（VIP `192.0.2.100`）を冗長化し、その上で HAProxy を稼働させている。ところが検証時に (1) LB1 の OS は正常なまま HAProxy プロセスだけを停止しても VIP が LB2 へ切り替わらず通信全断になった、(2) VIP を保持していない待機系 LB2 で HAProxy を起動しようとすると `Cannot bind socket (192.0.2.100:443)` で起動失敗した。両方の課題を正しく解決する設定はどれか。",
      choices: [
        "Keepalived は自動的に同一ホスト内の HAProxy プロセスを監視する仕様のため、VRRP の `virtual_router_id` を LB1 と LB2 で別々の数値に変更すれば解決する",
        "Keepalived に `vrrp_script chk_haproxy`（例：`killall -0 haproxy` やヘルス確認）と `track_script` を定義して HAProxy 停止時に `priority` を引き下げ VIP を自動フェイルオーバーさせ、さらに両ノードの `/etc/sysctl.d/` で `net.ipv4.ip_nonlocal_bind = 1` を有効化して非保持状態の VIP にも HAProxy がバインドできるようにする（必要に応じて `state BACKUP`＋`nopreempt` で不要な切り戻しフラッピングも防ぐ）",
        "VIP を LB1 と LB2 の両方の物理 NIC へ固定 IP として静的付与しておけば、`ip_nonlocal_bind` や Keepalived のスクリプト監視なしで常時アクティブ・アクティブ動作する",
        "VRRP は TCP 80 番ポート上で動作するため、HAProxy のポートを 8080 番へ変更すれば Keepalived が自動的にプロセス異常を検知できる"
      ],
      correct: 1,
      explanation: "Keepalived の VRRP（IP プロトコル番号 112）単体では OS や Keepalived 自身・ネットワークの死活しか判定できず、上位の HAProxy プロセスだけが落ちても MASTER が VIP を握り続けてブラックホール化します。`vrrp_script`＋`track_script` で HAProxy の稼働状態を定期チェックし、異常時に `weight` 分だけ `priority` を減算して BACKUP へ VIP を譲る設定が必須です。また Linux カーネルは既定でローカル NIC に存在しない IP への `bind()` を拒否するため、待機系でもあらかじめ HAProxy を VIP で待ち受けさせて即時切替するには `net.ipv4.ip_nonlocal_bind = 1` を設定します。さらに両ノードで `state BACKUP`＋`nopreempt` とすれば、障害復旧直後の不安定な自動切り戻し（フラッピング）も防げます。"
    }
  ];

  for (var i = 0; i < LINUX_SCENARIOS.length; i++) {
    window.IT_STUDY_SCENARIOS.push(LINUX_SCENARIOS[i]);
  }
})();
