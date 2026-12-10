(function () {
  window.IT_CODE_EXAMPLES = window.IT_CODE_EXAMPLES || {};
  Object.assign(window.IT_CODE_EXAMPLES, {
    "primary-key": [
      "sql",
      "CREATE TABLE users (\n  user_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email   TEXT NOT NULL UNIQUE\n);\n\nINSERT INTO users (email) VALUES ('alice@example.com');\n-- Duplicate primary key fails with unique_violation (23505):\nINSERT INTO users (user_id, email)\nOVERRIDING SYSTEM VALUE VALUES (1, 'bob@example.com');",
      "PostgreSQLで主キー制約を持つテーブルを作成し、重複する主キーの挿入が一意制約違反で拒否される動作を確認できる。",
      "Creates a PostgreSQL table with a PRIMARY KEY and demonstrates duplicate-key rejection."
    ],
    "foreign-key": [
      "sql",
      "CREATE TABLE customers (\n  customer_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  name        TEXT NOT NULL\n);\n\nCREATE TABLE orders (\n  order_id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  customer_id BIGINT NOT NULL\n    REFERENCES customers(customer_id)\n    ON UPDATE CASCADE\n    ON DELETE RESTRICT,\n  total_yen   INTEGER NOT NULL CHECK (total_yen >= 0)\n);",
      "親テーブル customers を参照する外部キー制約を定義し、参照元が存在する親レコードの誤削除を ON DELETE RESTRICT で防ぐ構成。",
      "Defines a FOREIGN KEY referencing customers with ON DELETE RESTRICT to prevent orphan orders."
    ],
    "composite-key": [
      "sql",
      "CREATE TABLE order_items (\n  order_id   BIGINT NOT NULL,\n  product_id BIGINT NOT NULL,\n  quantity   INTEGER NOT NULL CHECK (quantity > 0),\n  unit_price INTEGER NOT NULL CHECK (unit_price >= 0),\n  PRIMARY KEY (order_id, product_id)\n);\n\n-- Same order_id with different product_id succeeds; same pair fails:\nINSERT INTO order_items VALUES (1001, 501, 2, 1200), (1001, 502, 1, 3500);",
      "注文IDと商品IDの2列を組み合わせた複合主キーで、同一注文内の同一商品の重複行をスキーマレベルで防止するDDL。",
      "Enforces uniqueness across (order_id, product_id) using a composite primary key."
    ],
    "surrogate-key": [
      "sql",
      "CREATE EXTENSION IF NOT EXISTS pgcrypto;\n\nCREATE TABLE invoices (\n  invoice_id   UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  invoice_no   TEXT NOT NULL UNIQUE,\n  issued_date  DATE NOT NULL DEFAULT CURRENT_DATE\n);\n\nINSERT INTO invoices (invoice_no) VALUES ('INV-2026-0001')\nRETURNING invoice_id, invoice_no;",
      "業務番号（invoice_no）とは独立したUUIDサロゲートキーを自動生成し、業務キー変更時でも外部キー参照に影響しない設計を再現できる。",
      "Uses a generated UUID surrogate key decoupled from mutable business invoice numbers."
    ],
    "sql-command-categories": [
      "sql",
      "-- DDL: define schema object\nCREATE TABLE accounts (id INT PRIMARY KEY, balance INT NOT NULL);\n-- DML: manipulate rows\nINSERT INTO accounts VALUES (1, 10000), (2, 5000);\n-- TCL: atomic transaction control\nBEGIN;\n  UPDATE accounts SET balance = balance - 2000 WHERE id = 1;\n  UPDATE accounts SET balance = balance + 2000 WHERE id = 2;\nCOMMIT;\n-- DCL: grant least-privilege access\nGRANT SELECT ON accounts TO readonly_role;",
      "DDL・DML・TCL・DCLの4分類それぞれの代表SQLを、口座残高テーブルの作成・振替・権限付与の一連の流れで確認できる。",
      "Demonstrates DDL, DML, TCL, and DCL statements in a single end-to-end PostgreSQL workflow."
    ],
    "sql-query-clauses": [
      "sql",
      "SELECT department,\n       COUNT(*) AS headcount,\n       ROUND(AVG(salary)) AS avg_salary\nFROM employees\nWHERE active = TRUE\nGROUP BY department\nHAVING COUNT(*) >= 5\nORDER BY avg_salary DESC\nLIMIT 5;",
      "WHEREで抽出、GROUP BYで部署別集計、HAVINGで集計後フィルタ、ORDER BYとLIMITで上位5部署を取得する標準SQLクエリ。",
      "Combines WHERE, GROUP BY, HAVING, ORDER BY, and LIMIT to rank active departments by average salary."
    ],
    "inner-join": [
      "sql",
      "SELECT o.order_id,\n       c.name AS customer_name,\n       o.total_yen,\n       o.ordered_at\nFROM orders AS o\nINNER JOIN customers AS c\n  ON c.customer_id = o.customer_id\nWHERE o.status = 'paid'\nORDER BY o.ordered_at DESC;",
      "ordersとcustomersをcustomer_idで内部結合し、両テーブルに一致する支払済み注文のみを取得するSQL。",
      "Joins orders and customers via INNER JOIN to return only matched paid orders."
    ],
    "outer-join": [
      "sql",
      "-- Find customers who have never placed an order (anti-join pattern)\nSELECT c.customer_id, c.name\nFROM customers AS c\nLEFT OUTER JOIN orders AS o\n  ON o.customer_id = c.customer_id\nWHERE o.order_id IS NULL\nORDER BY c.customer_id;",
      "LEFT OUTER JOINとIS NULL条件を組み合わせ、注文履歴が1件も存在しない顧客を抽出する実務頻出パターン。",
      "Uses LEFT OUTER JOIN with IS NULL to identify customers with zero orders."
    ],
    "cross-join": [
      "sql",
      "WITH sizes(size_code) AS (VALUES ('S'), ('M'), ('L')),\n     colors(color_name) AS (VALUES ('Black'), ('White'), ('Navy'))\nSELECT s.size_code,\n       c.color_name,\n       s.size_code || '-' || UPPER(c.color_name) AS sku_suffix\nFROM sizes AS s\nCROSS JOIN colors AS c\nORDER BY s.size_code, c.color_name;",
      "サイズ3種×色3種の直積をCROSS JOINで生成し、全9通りのSKU組み合わせ一覧を1クエリで作成できる。",
      "Generates a 3x3 Cartesian product of sizes and colors to build SKU combinations."
    ],
    "self-join": [
      "sql",
      "SELECT e.emp_id,\n       e.name       AS employee_name,\n       m.name       AS manager_name\nFROM employees AS e\nLEFT JOIN employees AS m\n  ON m.emp_id = e.manager_id\nORDER BY e.emp_id;",
      "同一テーブル employees に別名 e と m を付けて自己結合し、各社員とその直属上司の名前を一覧表示するSQL。",
      "Self-joins the employees table to pair each employee with their direct manager."
    ],
    "subquery": [
      "sql",
      "SELECT c.customer_id, c.name\nFROM customers AS c\nWHERE EXISTS (\n  SELECT 1\n  FROM orders AS o\n  WHERE o.customer_id = c.customer_id\n    AND o.total_yen >= 50000\n    AND o.ordered_at >= CURRENT_DATE - INTERVAL '30 days'\n);",
      "相関サブクエリとEXISTSを用い、直近30日以内に5万円以上の注文がある顧客を重複なしで効率的に抽出するSQL。",
      "Uses a correlated EXISTS subquery to find customers with recent high-value orders."
    ],
    "cte": [
      "sql",
      "WITH RECURSIVE org_tree AS (\n  SELECT id, name, parent_id, 0 AS depth, name::TEXT AS path\n  FROM departments\n  WHERE parent_id IS NULL\n  UNION ALL\n  SELECT d.id, d.name, d.parent_id, t.depth + 1, t.path || ' / ' || d.name\n  FROM departments AS d\n  JOIN org_tree AS t ON d.parent_id = t.id\n)\nSELECT depth, path FROM org_tree ORDER BY path;",
      "WITH RECURSIVEによる再帰CTEで、親子構造の部署テーブルから階層深さとフルパスを展開するクエリ。",
      "Traverses a hierarchical departments table using a PostgreSQL WITH RECURSIVE CTE."
    ],
    "window-function": [
      "sql",
      "SELECT department,\n       name,\n       salary,\n       DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank,\n       SUM(salary)  OVER (PARTITION BY department)                      AS dept_total\nFROM employees\nORDER BY department, dept_rank;",
      "行を集約せずに部署内の給与順位（DENSE_RANK）と部署合計（SUM OVER）を同時に算出するウィンドウ関数クエリ。",
      "Computes per-department salary rankings and totals without collapsing rows via window functions."
    ],
    "sql-set-operations": [
      "sql",
      "-- Users active in Q1 but churned in Q2 (EXCEPT)\nSELECT user_id FROM logins WHERE logged_at >= '2026-01-01' AND logged_at < '2026-04-01'\nEXCEPT\nSELECT user_id FROM logins WHERE logged_at >= '2026-04-01' AND logged_at < '2026-07-01';\n\n-- Combined deduplicated contact emails (UNION vs UNION ALL)\nSELECT email FROM web_leads\nUNION\nSELECT email FROM event_attendees;",
      "EXCEPTで第1四半期のみ利用した離脱ユーザーを抽出し、UNIONで重複除去した結合結果を得る集合演算SQL。",
      "Demonstrates EXCEPT for churn analysis and UNION for deduplicated set combination."
    ],
    "database-view": [
      "sql",
      "CREATE OR REPLACE VIEW v_active_customer_sales AS\nSELECT c.customer_id,\n       c.name,\n       COUNT(o.order_id) AS order_count,\n       COALESCE(SUM(o.total_yen), 0) AS total_spent\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.customer_id AND o.status = 'paid'\nWHERE c.deleted_at IS NULL\nGROUP BY c.customer_id, c.name;\n\nSELECT * FROM v_active_customer_sales WHERE total_spent >= 100000;",
      "複雑な結合と集計ロジックを論理ビューにカプセル化し、参照側クエリを簡潔かつ一貫した条件で保てるDDL。",
      "Encapsulates active customer revenue aggregation in a reusable SQL VIEW."
    ],
    "materialized-view": [
      "sql",
      "CREATE MATERIALIZED VIEW mv_daily_revenue AS\nSELECT DATE_TRUNC('day', ordered_at) AS sales_day,\n       COUNT(*)                      AS order_count,\n       SUM(total_yen)                AS revenue_yen\nFROM orders\nWHERE status = 'paid'\nGROUP BY 1;\n\nCREATE UNIQUE INDEX idx_mv_daily_revenue_day ON mv_daily_revenue (sales_day);\n-- Refresh without blocking concurrent readers:\nREFRESH MATERIALIZED VIEW CONCURRENTLY mv_daily_revenue;",
      "集計結果を物理保持するマテリアライズドビューを作成し、一意インデックスを張ることで参照を止めずに CONCURRENTLY 更新する手順。",
      "Creates a PostgreSQL materialized view with a unique index enabling non-blocking concurrent refreshes."
    ],
    "stored-procedure": [
      "sql",
      "CREATE OR REPLACE PROCEDURE transfer_funds(\n  src_id BIGINT, dst_id BIGINT, amount INTEGER\n)\nLANGUAGE plpgsql AS $$\nBEGIN\n  IF amount <= 0 THEN\n    RAISE EXCEPTION 'Transfer amount must be positive: %', amount;\n  END IF;\n  UPDATE accounts SET balance = balance - amount WHERE id = src_id;\n  UPDATE accounts SET balance = balance + amount WHERE id = dst_id;\nEND;\n$$;\n\nCALL transfer_funds(1, 2, 3000);",
      "PostgreSQLのPL/pgSQLストアドプロシージャで金額バリデーションと送金処理をDB側へ集約し、CALLで実行する例。",
      "Defines and invokes a PostgreSQL PL/pgSQL stored procedure for validated fund transfers."
    ],
    "database-trigger": [
      "sql",
      "CREATE OR REPLACE FUNCTION set_updated_at()\nRETURNS TRIGGER LANGUAGE plpgsql AS $$\nBEGIN\n  NEW.updated_at := NOW();\n  RETURN NEW;\nEND;\n$$;\n\nCREATE TRIGGER trg_orders_updated_at\nBEFORE UPDATE ON orders\nFOR EACH ROW\nEXECUTE FUNCTION set_updated_at();",
      "ordersテーブルの行更新前に自動で updated_at カラムへ現在時刻を設定するBEFORE UPDATEトリガの実装。",
      "Automatically stamps updated_at on every row update using a PostgreSQL BEFORE UPDATE trigger."
    ],
    "database-index": [
      "sql",
      "-- Create an index without blocking writes on a live table\nCREATE INDEX CONCURRENTLY idx_orders_customer_id\n  ON orders (customer_id);\n\n-- Inspect index size and definition in psql\nSELECT indexname,\n       pg_size_pretty(pg_relation_size(indexrelid)) AS index_size\nFROM pg_stat_user_indexes\nWHERE relname = 'orders';",
      "本番テーブルの書き込みをブロックせず CONCURRENTLY でインデックスを作成し、pg_stat_user_indexes でサイズを確認するSQL。",
      "Builds a PostgreSQL index concurrently without write locks and checks its disk size."
    ],
    "b-tree-index": [
      "sql",
      "CREATE INDEX idx_orders_ordered_at\n  ON orders USING btree (ordered_at DESC);\n\n-- B-Tree accelerates equality, range predicates, and ORDER BY:\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT order_id, total_yen\nFROM orders\nWHERE ordered_at >= NOW() - INTERVAL '7 days'\nORDER BY ordered_at DESC\nLIMIT 20;",
      "B-Treeインデックスにより範囲検索と降順ソートをインデックススキャンだけで高速処理する構成と検証クエリ。",
      "Demonstrates a B-Tree index accelerating both range filtering and DESC ordering."
    ],
    "hash-index": [
      "sql",
      "CREATE INDEX idx_sessions_token_hash\n  ON user_sessions USING hash (session_token);\n\n-- Hash index supports exact equality (=) only, not range (<, >)\nEXPLAIN (ANALYZE)\nSELECT user_id, expires_at\nFROM user_sessions\nWHERE session_token = 'tok_9f8e7d6c5b4a';",
      "長いトークン文字列の完全一致検索向けにPostgreSQLのHashインデックスを作成し、等価検索の実行計画を確認するSQL。",
      "Creates a PostgreSQL HASH index optimized for exact-match token lookups."
    ],
    "composite-index": [
      "sql",
      "CREATE INDEX idx_events_tenant_created\n  ON audit_events (tenant_id, created_at DESC);\n\n-- Uses both columns (leading tenant_id + range/sort on created_at):\nSELECT event_id, action, created_at\nFROM audit_events\nWHERE tenant_id = 42\n  AND created_at >= NOW() - INTERVAL '24 hours'\nORDER BY created_at DESC\nLIMIT 50;",
      "等価条件列 tenant_id を先頭、範囲・ソート列 created_at を2列目に配置する複合インデックス設計と適合クエリ。",
      "Demonstrates Equality-then-Range column ordering in a PostgreSQL composite index."
    ],
    "covering-index": [
      "sql",
      "CREATE INDEX idx_orders_cust_covering\n  ON orders (customer_id, ordered_at DESC)\n  INCLUDE (total_yen, status);\n\n-- All requested columns exist in the index -> Index Only Scan\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT ordered_at, total_yen, status\nFROM orders\nWHERE customer_id = 1001\nORDER BY ordered_at DESC\nLIMIT 10;",
      "PostgreSQLのINCLUDE句で非キー列をリーフに格納し、テーブル本体アクセスを省くIndex Only Scanを発動させる例。",
      "Uses PostgreSQL INCLUDE columns to achieve an Index Only Scan without heap fetches."
    ],
    "query-execution-plan": [
      "sql",
      "EXPLAIN (COSTS, VERBOSE, FORMAT TEXT)\nSELECT c.name, COUNT(o.order_id)\nFROM customers AS c\nJOIN orders AS o ON o.customer_id = c.customer_id\nWHERE o.ordered_at >= '2026-01-01'\nGROUP BY c.name;",
      "クエリを実際には実行せず、オプティマイザが選択したスキャン方式（Seq/Index Scan）・結合方式（Hash/Nested Loop）・推定コストを確認する。",
      "Inspects the optimizer's chosen scan, join strategy, and cost estimates via EXPLAIN."
    ],
    "explain-analyze": [
      "sql",
      "EXPLAIN (ANALYZE, BUFFERS, TIMING)\nSELECT order_id, total_yen\nFROM orders\nWHERE customer_id = 42\nORDER BY ordered_at DESC\nLIMIT 20;\n-- Check: \"actual rows\" vs \"rows\" (estimate accuracy) and \"shared hit/read\"",
      "EXPLAIN (ANALYZE, BUFFERS)でクエリを実測実行し、推定行数と実測行数の乖離、共有バッファヒット数、実処理時間を診断する。",
      "Runs EXPLAIN (ANALYZE, BUFFERS) to measure actual execution time, row accuracy, and buffer I/O."
    ],
    "transaction-isolation-levels": [
      "sql",
      "-- Repeatable Read: consistent snapshot throughout the transaction\nBEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ;\n  SELECT SUM(balance) FROM accounts;\n  -- Concurrent committed updates by other sessions are not visible here\n  SELECT SUM(balance) FROM accounts;\nCOMMIT;\n\n-- Serializable: detects write skew and aborts with SQLSTATE 40001\nBEGIN TRANSACTION ISOLATION LEVEL SERIALIZABLE;\n  SELECT COUNT(*) FROM oncall_shifts WHERE shift_date = '2026-05-01';\nCOMMIT;",
      "REPEATABLE READによる一貫スナップショット取得と、SERIALIZABLEによるライトスキュー検知（SQLSTATE 40001）の違いを確認するSQL。",
      "Compares REPEATABLE READ snapshots and SERIALIZABLE isolation in PostgreSQL."
    ],
    "db-lock": [
      "sql",
      "-- Session A: acquire exclusive row lock (FOR UPDATE)\nBEGIN;\nSELECT id, stock FROM products WHERE id = 10 FOR UPDATE;\n\n-- Session B: acquire shared row lock (blocks until Session A commits)\n-- SELECT id, stock FROM products WHERE id = 10 FOR SHARE;\n\nUPDATE products SET stock = stock - 1 WHERE id = 10;\nCOMMIT;",
      "SELECT ... FOR UPDATEによる排他行ロックとFOR SHAREによる共有行ロックの競合動作を確認できるトランザクション例。",
      "Demonstrates exclusive (FOR UPDATE) vs shared (FOR SHARE) row-level locking."
    ],
    "optimistic-locking": [
      "sql",
      "-- 1. Read current balance and version without holding a DB lock\nSELECT id, balance, version FROM accounts WHERE id = 1;\n-- Assume application read version = 7\n\n-- 2. Conditional update succeeds only if version is unchanged\nUPDATE accounts\nSET balance = balance - 1000,\n    version = version + 1\nWHERE id = 1\n  AND version = 7\nRETURNING id, balance, version;\n-- If 0 rows returned, another transaction modified it -> retry in app",
      "version列を用いた条件付きUPDATEで競合を検知し、ロックを長時間保持せずに同時更新を制御する楽観的ロックの実装。",
      "Implements optimistic concurrency control using a version column and conditional UPDATE."
    ],
    "pessimistic-locking": [
      "sql",
      "BEGIN;\n-- Lock the target row immediately; fail fast if already locked\nSELECT stock\nFROM inventory\nWHERE sku = 'GPU-4090'\nFOR UPDATE NOWAIT;\n\nUPDATE inventory\nSET stock = stock - 1\nWHERE sku = 'GPU-4090' AND stock >= 1;\nCOMMIT;",
      "FOR UPDATE NOWAITで在庫行を即座に排他ロックし、他トランザクションと競合した場合は待たずにエラー返却する悲観的ロック例。",
      "Uses FOR UPDATE NOWAIT to fail fast on contended inventory updates under pessimistic locking."
    ],
    "db-deadlock": [
      "sql",
      "-- Session 1: BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1;\n-- Session 2: BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 2;\n-- Session 1: UPDATE accounts SET balance = balance + 100 WHERE id = 2; -- waits\n-- Session 2: UPDATE accounts SET balance = balance + 100 WHERE id = 1; -- DEADLOCK (40P01)\n\n-- Inspect blocked queries and blocking PIDs in PostgreSQL:\nSELECT pid, pg_blocking_pids(pid) AS blocked_by, state, query\nFROM pg_stat_activity\nWHERE cardinality(pg_blocking_pids(pid)) > 0;",
      "逆順ロックによるデッドロック再現手順と、pg_blocking_pids()でブロッキング中セッションを即座に特定する運用クエリ。",
      "Shows a two-session deadlock scenario and the pg_stat_activity query to detect blocking PIDs."
    ],
    "wal": [
      "sql",
      "-- Inspect PostgreSQL WAL configuration and current LSN\nSHOW wal_level;\nSHOW synchronous_commit;\n\nSELECT pg_current_wal_lsn() AS current_lsn,\n       pg_walfile_name(pg_current_wal_lsn()) AS current_wal_segment;\n\n-- Force a WAL segment switch (requires superuser / pg_checkpoint)\nSELECT pg_switch_wal();",
      "PostgreSQLのWALレベル設定、現在のLSNとWALセグメントファイル名の確認、および手動WALスイッチを行う管理SQL。",
      "Inspects PostgreSQL WAL settings, current LSN/segment file, and triggers a WAL switch."
    ],
    "pitr": [
      "bash",
      "# 1. Take a physical base backup with WAL streaming\npg_basebackup -h 127.0.0.1 -U replicator -D /var/lib/postgresql/pitr_base -Fp -Xs -P\n\n# 2. Configure Point-in-Time Recovery target in postgresql.auto.conf\ncat <<'EOF' >> /var/lib/postgresql/pitr_base/postgresql.auto.conf\nrestore_command = 'cp /var/lib/postgresql/wal_archive/%f %p'\nrecovery_target_time = '2026-05-01 14:29:55+09'\nrecovery_target_action = 'promote'\nEOF\ntouch /var/lib/postgresql/pitr_base/recovery.signal",
      "pg_basebackupのベースバックアップとWALアーカイブを組み合わせ、誤操作直前の指定時刻へ復旧するPITR設定手順。",
      "Configures PostgreSQL Point-in-Time Recovery using pg_basebackup, archived WAL, and recovery.signal."
    ],
    "backup-types": [
      "bash",
      "# Logical custom-format full dump (compressed, parallel-restorable)\npg_dump -h localhost -U postgres -Fc -f /backups/app_20260501.dump appdb\n\n# Restore a single table selectively from custom dump\npg_restore -h localhost -U postgres -d appdb_staging -t orders /backups/app_20260501.dump\n\n# Physical base backup (PostgreSQL 17+ also supports --incremental=backup_manifest)\npg_basebackup -U replicator -D /backups/base_20260501 -Ft -z -Xs",
      "pg_dumpによる論理フルバックアップ・単一テーブル復元と、pg_basebackupによる物理ベースバックアップの実行コマンド。",
      "Demonstrates logical pg_dump/pg_restore and physical pg_basebackup workflows in PostgreSQL."
    ],
    "null-three-valued-logic": [
      "sql",
      "-- NULL = NULL evaluates to UNKNOWN (not TRUE), so use IS NULL / IS DISTINCT FROM\nSELECT\n  (NULL = NULL)                AS eq_null,          -- NULL (UNKNOWN)\n  (NULL IS NULL)               AS is_null_check,    -- true\n  (NULL IS NOT DISTINCT FROM NULL) AS null_safe_eq, -- true\n  COALESCE(NULL, 'fallback')   AS coalesced;        -- 'fallback'",
      "SQLの3値論理で NULL = NULL が UNKNOWN になる挙動と、IS NULL・IS DISTINCT FROM・COALESCEによる安全な比較を確認できる。",
      "Illustrates SQL three-valued logic with NULL comparisons, IS NOT DISTINCT FROM, and COALESCE."
    ],
    "db-collation": [
      "sql",
      "-- Create a case-insensitive ICU collation in PostgreSQL\nCREATE COLLATION IF NOT EXISTS ci_en (\n  provider = icu,\n  locale = 'und-u-ks-level2',\n  deterministic = false\n);\n\nCREATE TABLE tags (\n  tag_name TEXT COLLATE ci_en PRIMARY KEY\n);\nINSERT INTO tags VALUES ('Kubernetes');\n-- Fails as duplicate under case-insensitive collation:\n-- INSERT INTO tags VALUES ('kubernetes');",
      "PostgreSQLのICU照合順序で大文字小文字を区別しない非決定的Collationを定義し、一意制約やソートへ適用する例。",
      "Defines a PostgreSQL case-insensitive ICU collation and applies it to a primary key column."
    ],
    "db-constraints": [
      "sql",
      "CREATE TABLE products (\n  product_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  sku        TEXT NOT NULL UNIQUE,\n  price_yen  INTEGER NOT NULL CHECK (price_yen > 0),\n  discount   INTEGER NOT NULL DEFAULT 0 CHECK (discount >= 0 AND discount < price_yen),\n  status     TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived'))\n);",
      "NOT NULL・UNIQUE・DEFAULT・単一列および複数列CHECK制約を組み合わせ、不正な価格や割引額の登録をDB層で防ぐDDL。",
      "Enforces domain invariants with NOT NULL, UNIQUE, DEFAULT, and multi-column CHECK constraints."
    ],
    "sequence-auto-increment": [
      "sql",
      "CREATE SEQUENCE invoice_seq START WITH 1000 INCREMENT BY 1 CACHE 20;\n\nSELECT nextval('invoice_seq') AS first_no;\nSELECT nextval('invoice_seq') AS second_no;\nSELECT currval('invoice_seq') AS last_in_session;\n\n-- Sync sequence after bulk data import to avoid PK collisions:\nSELECT setval('invoice_seq', (SELECT COALESCE(MAX(id), 1000) FROM invoices));",
      "シーケンスの作成・採番（nextval/currval）と、バルクインポート後の主キー衝突を防ぐsetvalによる現在値同期手順。",
      "Creates and advances a PostgreSQL sequence and resynchronizes it via setval after bulk loads."
    ],
    "mvcc": [
      "sql",
      "-- Inspect PostgreSQL MVCC tuple metadata (ctid, xmin, xmax)\nINSERT INTO accounts (id, balance) VALUES (99, 5000);\nSELECT ctid, xmin, xmax, id, balance FROM accounts WHERE id = 99;\n\n-- Updating creates a new row version with a new ctid and xmin:\nUPDATE accounts SET balance = 6000 WHERE id = 99;\nSELECT ctid, xmin, xmax, id, balance FROM accounts WHERE id = 99;",
      "PostgreSQLの隠しシステム列 ctid・xmin・xmax を参照し、UPDATE時に旧版を残して新タプル版が作られるMVCCの挙動を観察できる。",
      "Inspects PostgreSQL hidden columns (ctid, xmin, xmax) to observe MVCC tuple versioning."
    ],
    "vacuum-autovacuum": [
      "sql",
      "-- Check dead tuple ratio and last autovacuum timestamp per table\nSELECT relname,\n       n_live_tup,\n       n_dead_tup,\n       ROUND(100.0 * n_dead_tup / NULLIF(n_live_tup + n_dead_tup, 0), 2) AS dead_pct,\n       last_autovacuum\nFROM pg_stat_user_tables\nORDER BY n_dead_tup DESC\nLIMIT 10;\n\n-- Manually reclaim dead tuples and refresh planner statistics:\nVACUUM (VERBOSE, ANALYZE) orders;",
      "pg_stat_user_tablesで不要タプル（n_dead_tup）の蓄積率を確認し、VACUUM (VERBOSE, ANALYZE)で回収と統計更新を実行するSQL。",
      "Monitors dead tuple bloat in pg_stat_user_tables and runs VACUUM (VERBOSE, ANALYZE)."
    ],
    "table-partitioning": [
      "sql",
      "CREATE TABLE access_logs (\n  log_id     BIGINT GENERATED ALWAYS AS IDENTITY,\n  logged_at  TIMESTAMPTZ NOT NULL,\n  status     SMALLINT NOT NULL,\n  path       TEXT NOT NULL,\n  PRIMARY KEY (log_id, logged_at)\n) PARTITION BY RANGE (logged_at);\n\nCREATE TABLE access_logs_2026_05 PARTITION OF access_logs\n  FOR VALUES FROM ('2026-05-01 00:00:00+00') TO ('2026-06-01 00:00:00+00');\n\nCREATE TABLE access_logs_2026_06 PARTITION OF access_logs\n  FOR VALUES FROM ('2026-06-01 00:00:00+00') TO ('2026-07-01 00:00:00+00');",
      "月単位の宣言的レンジパーティショニングを定義し、パーティションプルーニングや古い月の高速DROPを可能にするDDL。",
      "Defines a PostgreSQL declarative range-partitioned table with monthly child partitions."
    ],
    "logical-physical-replication": [
      "sql",
      "-- On Publisher (requires wal_level = logical):\nCREATE PUBLICATION pub_orders FOR TABLE orders, order_items;\n\n-- On Subscriber:\nCREATE SUBSCRIPTION sub_orders\n  CONNECTION 'host=10.0.1.10 port=5432 dbname=appdb user=rep_user password=secret'\n  PUBLICATION pub_orders;\n\n-- Monitor replication lag on Publisher:\nSELECT application_name, state,\n       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS lag_bytes\nFROM pg_stat_replication;",
      "PostgreSQLの論理レプリケーション（PUBLICATION/SUBSCRIPTION）の設定と、pg_stat_replicationによる遅延バイト数監視SQL。",
      "Sets up PostgreSQL logical replication and queries pg_stat_replication for lag in bytes."
    ],
    "key-value-store": [
      "bash",
      "# String with TTL (cache entry expiring in 300s)\nredis-cli SET session:u42 '{\"role\":\"admin\"}' EX 300\nredis-cli TTL session:u42\n\n# Hash for structured object fields\nredis-cli HSET user:42 name \"Alice\" plan \"pro\"\nredis-cli HGETALL user:42\n\n# Sorted Set for real-time leaderboard\nredis-cli ZADD leaderboard 1500 \"alice\" 2100 \"bob\"\nredis-cli ZREVRANGE leaderboard 0 4 WITHSCORES",
      "redis-cliでTTL付きキャッシュ、Hashによる属性保存、Sorted Setによるランキング取得といったKVSの基本操作を再現できる。",
      "Demonstrates Redis TTL strings, hashes, and sorted-set leaderboards using redis-cli."
    ],
    "document-database": [
      "javascript",
      "// Run in mongosh: insert nested document, create index, and aggregate\ndb.orders.insertOne({\n  customerId: \"c-1001\",\n  status: \"paid\",\n  items: [\n    { sku: \"KB-01\", qty: 1, price: 14800 },\n    { sku: \"MS-02\", qty: 2, price: 4200 }\n  ],\n  createdAt: new Date()\n});\n\ndb.orders.createIndex({ customerId: 1, createdAt: -1 });\n\ndb.orders.aggregate([\n  { $match: { status: \"paid\" } },\n  { $unwind: \"$items\" },\n  { $group: { _id: \"$items.sku\", totalQty: { $sum: \"$items.qty\" } } },\n  { $sort: { totalQty: -1 } }\n]);",
      "MongoDBのmongoshでネスト配列を持つドキュメント登録、複合インデックス作成、AggregationパイプラインによるSKU別集計を行う例。",
      "Inserts nested JSON documents, adds an index, and runs an aggregation pipeline in mongosh."
    ],
    "time-series-database": [
      "sql",
      "-- TimescaleDB extension on PostgreSQL\nCREATE EXTENSION IF NOT EXISTS timescaledb;\n\nCREATE TABLE cpu_metrics (\n  ts       TIMESTAMPTZ NOT NULL,\n  host     TEXT NOT NULL,\n  cpu_pct  DOUBLE PRECISION NOT NULL\n);\n\nSELECT create_hypertable('cpu_metrics', by_range('ts'));\n\nSELECT time_bucket('5 minutes', ts) AS bucket,\n       host,\n       ROUND(AVG(cpu_pct)::numeric, 2) AS avg_cpu,\n       MAX(cpu_pct)                    AS max_cpu\nFROM cpu_metrics\nWHERE ts >= NOW() - INTERVAL '1 hour'\nGROUP BY bucket, host\nORDER BY bucket DESC;",
      "TimescaleDBのHypertableとtime_bucket関数を使い、1時間分のCPU時系列メトリクスを5分間隔で集計するSQL。",
      "Creates a TimescaleDB hypertable and aggregates CPU telemetry in 5-minute time buckets."
    ],
    "vector-database": [
      "sql",
      "CREATE EXTENSION IF NOT EXISTS vector;\n\nCREATE TABLE doc_chunks (\n  id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  content   TEXT NOT NULL,\n  embedding VECTOR(1536) NOT NULL\n);\n\nCREATE INDEX idx_doc_chunks_hnsw\n  ON doc_chunks USING hnsw (embedding vector_cosine_ops)\n  WITH (m = 16, ef_construction = 64);\n\n-- Approximate nearest neighbor (ANN) search by cosine distance (<=>)\nSELECT id, content, 1 - (embedding <=> '[0.012,-0.034,...]'::vector) AS cosine_sim\nFROM doc_chunks\nORDER BY embedding <=> '[0.012,-0.034,...]'::vector\nLIMIT 5;",
      "PostgreSQLのpgvector拡張で1536次元ベクトル列とHNSWインデックスを作成し、コサイン類似度で上位5件を近傍検索するSQL。",
      "Builds an HNSW index with pgvector and runs top-5 cosine similarity nearest-neighbor search."
    ],
    "in-memory-database": [
      "bash",
      "# Inspect Redis memory usage, eviction policy, and persistence status\nredis-cli INFO memory | grep -E 'used_memory_human|maxmemory_human|maxmemory_policy'\nredis-cli CONFIG GET maxmemory maxmemory-policy save appendonly\n\n# Configure LRU eviction cap and trigger non-blocking RDB snapshot\nredis-cli CONFIG SET maxmemory 512mb\nredis-cli CONFIG SET maxmemory-policy allkeys-lru\nredis-cli BGSAVE",
      "Redisのメモリ消費量・退避ポリシー（allkeys-lru）・永続化設定を確認し、非同期スナップショット（BGSAVE）を実行するコマンド。",
      "Inspects Redis memory/eviction settings, sets an LRU cap, and triggers a background RDB save."
    ],
    "gin-gist-index": [
      "sql",
      "CREATE TABLE api_events (\n  id      BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  payload JSONB NOT NULL\n);\n\nCREATE INDEX idx_api_events_payload_gin\n  ON api_events USING gin (payload jsonb_path_ops);\n\n-- Containment operator (@>) uses the GIN index\nSELECT id, payload->>'event_type' AS event_type\nFROM api_events\nWHERE payload @> '{\"service\":\"billing\",\"level\":\"error\"}';",
      "JSONB列にjsonb_path_ops指定のGINインデックスを作成し、包含演算子（@>）による高速なキー値検索を再現するSQL。",
      "Accelerates JSONB containment (@>) queries using a PostgreSQL GIN jsonb_path_ops index."
    ],
    "full-text-search-index": [
      "sql",
      "ALTER TABLE articles\n  ADD COLUMN search_tsv TSVECTOR\n  GENERATED ALWAYS AS (\n    setweight(to_tsvector('english', COALESCE(title, '')), 'A') ||\n    setweight(to_tsvector('english', COALESCE(body,  '')), 'B')\n  ) STORED;\n\nCREATE INDEX idx_articles_tsv ON articles USING gin (search_tsv);\n\nSELECT id, title,\n       ts_rank(search_tsv, websearch_to_tsquery('english', 'postgres index')) AS rank\nFROM articles\nWHERE search_tsv @@ websearch_to_tsquery('english', 'postgres index')\nORDER BY rank DESC LIMIT 10;",
      "生成列tsvectorとGINインデックスを構築し、タイトルに高い重み（A）を付けた全文検索とスコア順ソートを実行するSQL。",
      "Creates a weighted generated tsvector column with a GIN index for ranked full-text search."
    ],
    "partial-index": [
      "sql",
      "-- Index only active/unprocessed rows instead of millions of completed rows\nCREATE INDEX idx_jobs_pending_created\n  ON background_jobs (created_at)\n  WHERE status = 'pending';\n\n-- Planner uses the small partial index when WHERE matches the predicate:\nSELECT id, payload\nFROM background_jobs\nWHERE status = 'pending'\nORDER BY created_at ASC\nLIMIT 10;",
      "WHERE status = 'pending' の未処理行のみを対象とした部分インデックスを作成し、インデックスサイズと更新負荷を大幅削減する例。",
      "Indexes only pending jobs with a partial index to keep index size small and writes fast."
    ],
    "connection-multiplexing": [
      "conf",
      "# /etc/pgbouncer/pgbouncer.ini\n[databases]\nappdb = host=10.0.1.20 port=5432 dbname=appdb\n\n[pgbouncer]\nlisten_addr = 0.0.0.0\nlisten_port = 6432\nauth_type = scram-sha-256\nauth_file = /etc/pgbouncer/userlist.txt\npool_mode = transaction\nmax_client_conn = 2000\ndefault_pool_size = 40\nreserve_pool_size = 10\nserver_idle_timeout = 300",
      "PgBouncerのtransactionプーリング設定例。2000クライアント接続をPostgreSQL側の40実接続へ多重化してメモリ消費を抑える。",
      "PgBouncer configuration multiplexing 2,000 client connections onto 40 PostgreSQL server connections."
    ],
    "db-prepared-statement": [
      "sql",
      "PREPARE find_customer_orders (BIGINT, TEXT) AS\n  SELECT order_id, total_yen, ordered_at\n  FROM orders\n  WHERE customer_id = $1 AND status = $2\n  ORDER BY ordered_at DESC\n  LIMIT 20;\n\nEXECUTE find_customer_orders(1001, 'paid');\nEXECUTE find_customer_orders(2048, 'paid');\nDEALLOCATE find_customer_orders;",
      "PREPAREでパラメータ化クエリを事前解析し、EXECUTEで値のみ差し替えて安全（SQLインジェクション防止）かつ高速に反復実行する例。",
      "Prepares, executes with bound parameters, and deallocates a PostgreSQL prepared statement."
    ],
    "slow-query-log": [
      "sql",
      "-- Log queries taking >= 250ms in PostgreSQL\nALTER SYSTEM SET log_min_duration_statement = '250ms';\nSELECT pg_reload_conf();\n\n-- Top 10 slowest queries by total execution time (pg_stat_statements)\nSELECT calls,\n       ROUND(total_exec_time::numeric, 1) AS total_ms,\n       ROUND(mean_exec_time::numeric, 2)  AS mean_ms,\n       LEFT(query, 80)                    AS query_snippet\nFROM pg_stat_statements\nORDER BY total_exec_time DESC\nLIMIT 10;",
      "250ms超のクエリをスロークエリログへ記録する設定と、pg_stat_statementsから総実行時間上位10件を抽出する診断SQL。",
      "Enables PostgreSQL slow-query logging (250ms) and queries pg_stat_statements for top bottlenecks."
    ],
    "change-data-capture": [
      "json",
      "{\n  \"name\": \"pg-orders-cdc-connector\",\n  \"config\": {\n    \"connector.class\": \"io.debezium.connector.postgresql.PostgresConnector\",\n    \"database.hostname\": \"10.0.1.20\",\n    \"database.port\": \"5432\",\n    \"database.user\": \"debezium\",\n    \"database.dbname\": \"appdb\",\n    \"topic.prefix\": \"prod\",\n    \"plugin.name\": \"pgoutput\",\n    \"slot.name\": \"debezium_orders_slot\",\n    \"table.include.list\": \"public.orders,public.order_items\",\n    \"snapshot.mode\": \"initial\"\n  }\n}",
      "PostgreSQLの論理デコーディング（pgoutput）からWAL変更イベントをKafkaへストリーミングするDebeziumコネクタ設定JSON。",
      "Debezium PostgreSQL CDC connector config streaming WAL changes via pgoutput to Kafka."
    ],
    "row-level-security": [
      "sql",
      "ALTER TABLE tenant_invoices ENABLE ROW LEVEL SECURITY;\n\nCREATE POLICY tenant_isolation_policy ON tenant_invoices\n  USING (tenant_id = current_setting('app.current_tenant_id')::BIGINT)\n  WITH CHECK (tenant_id = current_setting('app.current_tenant_id')::BIGINT);\n\n-- Application sets tenant context per transaction:\nBEGIN;\n  SET LOCAL app.current_tenant_id = '42';\n  SELECT invoice_id, total_yen FROM tenant_invoices;\nCOMMIT;",
      "PostgreSQLの行レベルセキュリティ（RLS）とSET LOCAL変数で、マルチテナントテーブルの他社データ参照・書込をDB層で遮断する構成。",
      "Enforces multi-tenant row isolation in PostgreSQL using RLS policies and SET LOCAL context."
    ],
    "db-data-masking": [
      "sql",
      "CREATE EXTENSION IF NOT EXISTS pgcrypto;\n\nCREATE OR REPLACE VIEW v_customers_masked AS\nSELECT customer_id,\n       -- Mask local part of email: a***@example.com\n       regexp_replace(email, '(^.)[^@]*(@.*$)', '\\1***\\2') AS masked_email,\n       -- Mask all but last 4 digits of phone\n       regexp_replace(phone, '.(?=.{4})', '*', 'g')          AS masked_phone,\n       -- Deterministic pseudonym for analytics joins\n       encode(digest(email || 'salt-v1', 'sha256'), 'hex')   AS email_pseudonym\nFROM customers;",
      "分析・検証担当者向けにメールアドレスと電話番号をマスキングし、結合用のSHA-256仮名IDを返す動的マスキングビュー。",
      "Masks PII emails and phone numbers in a SQL view while providing a deterministic SHA-256 pseudonym."
    ],
    "vlan": [
      "ios",
      "configure terminal\nvlan 20\n name ENGINEERING\nexit\ninterface GigabitEthernet0/1\n switchport mode access\n switchport access vlan 20\n no shutdown\nend\nshow vlan brief",
      "Cisco IOSスイッチでVLAN 20を作成し、アクセスポートGi0/1へ割り当てて show vlan brief で反映を確認する設定例。",
      "Creates VLAN 20 and assigns an access switchport on Cisco IOS."
    ],
    "trunk-802-1q": [
      "ios",
      "configure terminal\ninterface GigabitEthernet0/24\n description UPLINK-TO-CORE\n switchport trunk encapsulation dot1q\n switchport mode trunk\n switchport trunk native vlan 999\n switchport trunk allowed vlan 10,20,30\n no shutdown\nend\nshow interfaces trunk",
      "IEEE 802.1Qトランクポートで許可VLANを10,20,30に限定し、ネイティブVLANを未使用の999へ変更してVLANホッピングを防ぐ設定。",
      "Configures an IEEE 802.1Q trunk with explicit allowed VLANs and a dedicated native VLAN."
    ],
    "stp": [
      "ios",
      "configure terminal\nspanning-tree mode rapid-pvst\nspanning-tree vlan 10,20 priority 4096\nend\nshow spanning-tree vlan 10 summary",
      "Cisco IOSでRapid-PVST+を有効化し、VLAN 10・20のブリッジプライオリティを4096へ下げてルートブリッジに選出させる設定。",
      "Enables Rapid-PVST+ and lowers bridge priority to elect the root bridge for VLANs 10 and 20."
    ],
    "etherchannel-lacp": [
      "ios",
      "configure terminal\ninterface range GigabitEthernet0/1 - 2\n channel-protocol lacp\n channel-group 1 mode active\nexit\ninterface Port-channel 1\n switchport mode trunk\n switchport trunk allowed vlan 10,20\nend\nshow etherchannel summary",
      "2本の物理ポートをLACP（active）でPort-channel 1へ束ね、帯域拡張とリンク冗長化を構成するCisco IOS設定。",
      "Bundles two physical ports into an LACP Port-channel trunk on Cisco IOS."
    ],
    "arp": [
      "bash",
      "# Display current IPv4/IPv6 neighbor (ARP/NDP) table\nip -4 neigh show\n\n# Send 3 ARP requests to verify L2 reachability and detect IP conflicts\narping -I eth0 -c 3 192.168.1.1\n\n# Flush stale ARP entries on eth0\nsudo ip neigh flush dev eth0",
      "LinuxでARPテーブル確認（ip neigh）、arpingによるL2到達性・IP重複確認、キャッシュクリアを実行するコマンド群。",
      "Inspects Linux ARP cache with ip neigh, probes L2 reachability via arping, and flushes entries."
    ],
    "ping": [
      "bash",
      "# Standard reachability check (4 ICMP echo packets)\nping -c 4 -W 2 1.1.1.1\n\n# Path MTU check: 1472 payload + 20 IP + 8 ICMP = 1500 bytes, DF bit set\nping -c 3 -M do -s 1472 1.1.1.1",
      "ICMP疎通確認に加え、DFビット（-M do）と1472バイトペイロード指定で1500バイトMTUがフラグメントなしで通るか検証するコマンド。",
      "Tests basic ICMP reachability and probes 1500-byte Path MTU with the Don't Fragment flag."
    ],
    "traceroute": [
      "bash",
      "# Numeric hop-by-hop trace using ICMP echo (avoids slow DNS lookups)\ntraceroute -n -I 8.8.8.8\n\n# Continuous combined ping + traceroute report (10 cycles)\nmtr -n -r -c 10 8.8.8.8",
      "tracerouteで経由ルータを特定し、mtrのレポートモードで各ホップのパケットロス率と平均遅延を定量診断するコマンド。",
      "Traces hop-by-hop routing with traceroute and collects per-hop loss/latency stats via mtr."
    ],
    "routing-table": [
      "bash",
      "# Show main IPv4 routing table\nip -4 route show\n\n# Query exact egress interface, gateway, and source IP for a destination\nip route get 8.8.8.8\n\n# Add a static route to 10.20.0.0/16 via 192.168.1.254\nsudo ip route add 10.20.0.0/16 via 192.168.1.254 dev eth0",
      "Linuxルーティングテーブルの確認、特定宛先への出力IF判定（ip route get）、静的ルート追加を行うiproute2コマンド。",
      "Inspects Linux routes, resolves the exact path to 8.8.8.8, and adds a static route."
    ],
    "static-routing": [
      "ios",
      "configure terminal\n! Primary static route (default AD = 1)\nip route 10.50.0.0 255.255.0.0 192.0.2.1\n! Floating backup static route via secondary WAN (AD = 250)\nip route 10.50.0.0 255.255.0.0 198.51.100.1 250\nend\nshow ip route static",
      "プライマリ経路（AD値1）とバックアップ経路（AD値250のフローティングスタティックルート）を定義するCisco IOS設定。",
      "Configures a primary static route and a floating backup static route (AD 250) on Cisco IOS."
    ],
    "ospf": [
      "ios",
      "configure terminal\nrouter ospf 1\n router-id 1.1.1.1\n passive-interface default\n no passive-interface GigabitEthernet0/0\n network 10.0.0.0 0.0.0.3 area 0\n network 192.168.10.0 0.0.0.255 area 0\nend\nshow ip ospf neighbor\nshow ip route ospf",
      "Cisco IOSでOSPFプロセス1を設定し、デフォルトで全IFをpassive化しつつ隣接ルータ接続IFのみネイバー確立させる安全な構成。",
      "Configures OSPF on Cisco IOS with passive-interface default and verifies adjacencies."
    ],
    "ospf-area": [
      "ios",
      "configure terminal\nrouter ospf 1\n router-id 2.2.2.2\n network 10.0.0.0 0.0.0.255 area 0\n network 10.10.0.0 0.0.255.255 area 10\n ! Configure Area 10 on ABR as Totally Stubby (blocks Type 3/4/5 LSAs)\n area 10 stub no-summary\nend\nshow ip ospf database",
      "エリア境界ルータ（ABR）でArea 10をTotally Stubbyエリア化し、外部・他エリア経路をデフォルトルート1本へ集約するOSPF設定。",
      "Configures OSPF Area 10 as a Totally Stubby Area on an ABR to shrink the LSDB."
    ],
    "default-route": [
      "ios",
      "configure terminal\nip route 0.0.0.0 0.0.0.0 203.0.113.1\nrouter ospf 1\n ! Advertise default route into OSPF only while 0.0.0.0/0 exists in RIB\n default-information originate\nend\nshow ip route 0.0.0.0",
      "エッジルータにデフォルトルート（0.0.0.0/0）を設定し、OSPFドメイン全体へ動的に広報するCisco IOS設定。",
      "Configures a default gateway route and originates it conditionally into OSPF."
    ],
    "napt-pat": [
      "ios",
      "configure terminal\naccess-list 10 permit 192.168.10.0 0.0.0.255\ninterface GigabitEthernet0/0\n ip nat outside\ninterface GigabitEthernet0/1\n ip nat inside\nexit\nip nat inside source list 10 interface GigabitEthernet0/0 overload\nend\nshow ip nat translations",
      "内部LAN（192.168.10.0/24）の全端末を外部IFの単一グローバルIPへポート変換（overload）するPAT設定。",
      "Configures Cisco IOS PAT (NAT overload) mapping an internal subnet to the outside interface IP."
    ],
    "dns": [
      "bash",
      "# Trace full delegation path from root servers to authoritative NS\ndig +trace example.com A\n\n# Query a specific public resolver with concise output\ndig @1.1.1.1 example.com A +noall +answer +stats",
      "dig +traceでルートDNSから権威DNSまでの委任解決過程を可視化し、特定リゾルバの応答時間とTTLを確認するコマンド。",
      "Traces full DNS delegation from root servers and queries a specific resolver with timing stats."
    ],
    "dns-records": [
      "bash",
      "# Query common record types for a domain\ndig +short example.com A\ndig +short example.com AAAA\ndig +short example.com MX\ndig +short example.com TXT\ndig +short example.com NS\ndig +short example.com SOA",
      "A・AAAA・MX・TXT・NS・SOAの各DNSレコードをdigで個別に照会し、IP・メール配送先・SPF/TXT設定を確認するコマンド。",
      "Queries A, AAAA, MX, TXT, NS, and SOA records using dig."
    ],
    "dhcp": [
      "conf",
      "# /etc/dhcp/dhcpd.conf (ISC DHCP server)\ndefault-lease-time 3600;\nmax-lease-time 86400;\nauthoritative;\n\nsubnet 192.168.20.0 netmask 255.255.255.0 {\n  range 192.168.20.100 192.168.20.200;\n  option routers 192.168.20.1;\n  option domain-name-servers 192.168.20.2, 1.1.1.1;\n}\n\nhost app-server-01 {\n  hardware ethernet 52:54:00:12:34:56;\n  fixed-address 192.168.20.50;\n}",
      "動的払出レンジ（.100〜.200）、デフォルトゲートウェイ・DNS通知、およびMACアドレス固定予約を定義したDHCPサーバ設定。",
      "ISC DHCP configuration defining a dynamic address pool, gateway/DNS options, and a static reservation."
    ],
    "dhcp-relay": [
      "ios",
      "configure terminal\ninterface Vlan20\n ip address 192.168.20.1 255.255.255.0\n ! Forward client DHCP broadcasts as unicast to central DHCP server\n ip helper-address 10.100.0.10\n no shutdown\nend",
      "VLAN 20のSVIに ip helper-address を設定し、ブロードキャストのDHCP要求を別セグメントのDHCPサーバへユニキャスト転送する例。",
      "Configures Cisco IOS DHCP relay (ip helper-address) on an SVI to reach a central DHCP server."
    ],
    "http": [
      "bash",
      "curl -sS -i -X POST https://httpbin.org/post \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -d '{\"service\":\"inventory\",\"action\":\"check\"}' \\\n  -w '\\nDNS:%{time_namelookup}s TLS:%{time_appconnect}s TTFB:%{time_starttransfer}s Total:%{time_total}s\\n'",
      "curlでJSONボディ付きHTTP POSTリクエストを送信し、レスポンスヘッダとDNS/TLS/TTFB各フェーズの所要時間を計測するコマンド。",
      "Sends a JSON HTTP POST with curl and prints DNS, TLS, TTFB, and total request timings."
    ],
    "https": [
      "bash",
      "# Inspect TLS 1.3 handshake, cipher suite, and certificate chain/expiry\necho | openssl s_client -connect example.com:443 -servername example.com -tls1_3 2>/dev/null \\\n  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName",
      "openssl s_clientでSNI指定のTLS 1.3接続を行い、サーバ証明書の主体者・発行者・有効期限・SANを直接検証するコマンド。",
      "Performs a TLS 1.3 handshake via openssl s_client and inspects certificate subject, expiry, and SANs."
    ],
    "ssh-protocol": [
      "conf",
      "# ~/.ssh/config\nHost bastion\n  HostName 203.0.113.10\n  User ops\n  IdentityFile ~/.ssh/id_ed25519\n  IdentitiesOnly yes\n\nHost prod-db\n  HostName 10.0.2.15\n  User admin\n  ProxyJump bastion\n  ServerAliveInterval 30\n  ServerAliveCountMax 3",
      "踏み台サーバ経由のProxyJump多段SSH接続、鍵ファイル明示、およびKeepaliveによる無通信切断防止をまとめた ~/.ssh/config 設定。",
      "SSH client configuration using ProxyJump through a bastion host with Ed25519 keys and keepalives."
    ],
    "ntp": [
      "conf",
      "# /etc/chrony/chrony.conf\npool ntp.nict.jp iburst maxsources 4\ndriftfile /var/lib/chrony/chrony.drift\nmakestep 1.0 3\nrtcsync\n\n# Verify sync offset and stratum in shell:\n# chronyc tracking && chronyc sources -v",
      "LinuxのchronyでNICT NTPプールと時刻同期し、chronyc tracking/sourcesでStratumとオフセット精度を確認する構成。",
      "Linux chrony NTP client config using pool servers with makestep and chronyc verification commands."
    ],
    "snmp": [
      "bash",
      "# SNMPv3 authenticated & encrypted walk of system MIB and interface counters\nsnmpwalk -v3 -l authPriv \\\n  -u netmon -a SHA-256 -A 'AuthPass123!' -x AES -X 'PrivPass123!' \\\n  192.168.1.1 1.3.6.1.2.1.1\n\n# Query interface inbound/outbound octets (IF-MIB::ifHCInOctets)\nsnmpwalk -v3 -l authPriv \\\n  -u netmon -a SHA-256 -A 'AuthPass123!' -x AES -X 'PrivPass123!' \\\n  192.168.1.1 1.3.6.1.2.1.31.1.1.1.6",
      "認証・暗号化付きのSNMPv3（authPriv）でネットワーク機器のSystem情報と64bitインターフェース受信カウンタを取得するコマンド。",
      "Queries system MIB and 64-bit interface octet counters securely over SNMPv3 authPriv."
    ],
    "syslog": [
      "conf",
      "# /etc/rsyslog.d/50-remote.conf — forward logs over TCP with disk-assisted queue\naction(\n  type=\"omfwd\"\n  target=\"syslog.internal.example\"\n  port=\"6514\"\n  protocol=\"tcp\"\n  queue.type=\"LinkedList\"\n  queue.filename=\"fwd_remote\"\n  action.resumeRetryCount=\"-1\"\n)\n\n# Send a test message from shell:\n# logger -p local0.warn -t deploy-check \"Health check latency exceeded 500ms\"",
      "rsyslogでディスク補助キュー付きTCP転送を設定し、loggerコマンドで任意のファシリティ・重大度のテストログを送信する例。",
      "Configures reliable rsyslog TCP forwarding with a disk-assisted queue and tests via logger."
    ],
    "port-forwarding": [
      "bash",
      "# Local port forward: access private DB (10.0.2.15:5432) via localhost:15432\nssh -N -L 127.0.0.1:15432:10.0.2.15:5432 ops@bastion.example.com\n\n# Remote port forward: expose local dev server (:3000) on remote port 8080\nssh -N -R 8080:127.0.0.1:3000 ops@bastion.example.com\n\n# Dynamic SOCKS5 proxy on localhost:1080\nssh -N -D 127.0.0.1:1080 ops@bastion.example.com",
      "SSHのローカル（-L）・リモート（-R）・ダイナミックSOCKS（-D）の3種のポートフォワーディング実行コマンド。",
      "Demonstrates SSH local (-L), remote (-R), and dynamic SOCKS5 (-D) port forwarding."
    ],
    "wireguard": [
      "conf",
      "# /etc/wireguard/wg0.conf (VPN Gateway)\n[Interface]\nAddress = 10.66.0.1/24\nListenPort = 51820\nPrivateKey = <SERVER_PRIVATE_KEY>\n\n[Peer]\n# Client laptop\nPublicKey = <CLIENT_PUBLIC_KEY>\nAllowedIPs = 10.66.0.2/32\nPersistentKeepalive = 25\n\n# Bring tunnel up and inspect handshake:\n# sudo wg-quick up wg0 && sudo wg show",
      "WireGuardの最小構成 wg0.conf。公開鍵認証とAllowedIPsによるCrypto-key Routingを定義し、wg-quickで即座に起動できる。",
      "WireGuard gateway configuration defining interface address, peer public key, and AllowedIPs."
    ],
    "ipsec": [
      "conf",
      "# /etc/swanctl/swanctl.conf (strongSwan IKEv2 site-to-site VPN)\nconnections {\n  hq-to-branch {\n    local_addrs = 203.0.113.10\n    remote_addrs = 198.51.100.20\n    version = 2\n    proposals = aes256gcm16-prfsha384-ecp384\n    local { auth = pubkey; certs = hq-cert.pem }\n    remote { auth = pubkey; id = \"branch.example.com\" }\n    children {\n      net-tunnel {\n        local_ts = 10.10.0.0/16\n        remote_ts = 10.20.0.0/16\n        esp_proposals = aes256gcm16-ecp384\n        start_action = trap\n      }\n    }\n  }\n}",
      "strongSwanのswanctl.confでIKEv2・AES-256-GCM・証明書認証を用いた拠点間IPsecトンネルを定義する設定例。",
      "strongSwan IKEv2 site-to-site IPsec configuration using AES-256-GCM and certificate auth."
    ],
    "network-acl": [
      "ios",
      "configure terminal\nip access-list extended WEB_DMZ_IN\n permit tcp any 192.0.2.0 0.0.0.255 eq 443\n permit tcp any 192.0.2.0 0.0.0.255 established\n deny   ip any any log\nexit\ninterface GigabitEthernet0/0\n ip access-group WEB_DMZ_IN in\nend\nshow access-lists WEB_DMZ_IN",
      "Cisco IOSの拡張名前付きACLでHTTPS（443）と確立済み戻り通信のみ許可し、その他の不正通信をログ付きで拒否する設定。",
      "Configures a Cisco IOS extended named ACL permitting HTTPS and logging denied packets."
    ],
    "bgp-routing": [
      "ios",
      "configure terminal\nrouter bgp 65001\n bgp router-id 192.0.2.1\n neighbor 198.51.100.2 remote-as 65002\n address-family ipv4 unicast\n  network 203.0.113.0 mask 255.255.255.0\n  neighbor 198.51.100.2 activate\n exit-address-family\nend\nshow bgp ipv4 unicast summary",
      "AS 65001とAS 65002間でeBGPピアを張り、IPv4プレフィックス203.0.113.0/24を広報してピア状態を確認するCisco IOS設定。",
      "Configures an eBGP peering between AS 65001 and AS 65002 and advertises an IPv4 prefix."
    ],
    "bgp-path-attributes": [
      "ios",
      "configure terminal\nroute-map INBOUND_PREF permit 10\n ! Prefer this upstream for outbound traffic (default is 100)\n set local-preference 200\nroute-map OUTBOUND_BACKUP permit 10\n ! Deprioritize inbound return path via AS-PATH prepending\n set as-path prepend 65001 65001 65001\nrouter bgp 65001\n neighbor 198.51.100.2 route-map INBOUND_PREF in\n neighbor 198.51.100.6 route-map OUTBOUND_BACKUP out\nend",
      "LOCAL_PREF（出力経路制御）とAS-PATH Prepend（入力経路制御）をroute-mapで適用する実務的なBGPパス制御設定。",
      "Uses BGP route-maps to tune outbound traffic with LOCAL_PREF and inbound traffic with AS-PATH prepend."
    ],
    "bgp-route-reflector": [
      "ios",
      "configure terminal\nrouter bgp 65001\n bgp cluster-id 10.0.0.1\n neighbor 10.0.0.11 remote-as 65001\n neighbor 10.0.0.11 update-source Loopback0\n neighbor 10.0.0.11 route-reflector-client\n neighbor 10.0.0.12 remote-as 65001\n neighbor 10.0.0.12 update-source Loopback0\n neighbor 10.0.0.12 route-reflector-client\nend",
      "iBGPフルメッシュ要件を緩和するため、ルートリフレクタとして2台のクライアントへ経路反射するCisco IOS設定。",
      "Configures a Cisco IOS iBGP Route Reflector with Loopback0 peering for two RR clients."
    ],
    "vrf-routing": [
      "ios",
      "configure terminal\nvrf definition TENANT_A\n address-family ipv4\n exit-address-family\nexit\ninterface GigabitEthernet0/1\n vrf forwarding TENANT_A\n ip address 10.10.1.1 255.255.255.0\n no shutdown\nend\nshow ip route vrf TENANT_A",
      "1台のルータ内に独立したルーティングテーブル（VRF TENANT_A）を作成し、重複IPレンジを持つテナントを論理分離する設定。",
      "Creates an isolated VRF routing table on Cisco IOS and binds GigabitEthernet0/1 to it."
    ],
    "gre-tunnel": [
      "bash",
      "# Create a point-to-point GRE tunnel on Linux\nsudo ip tunnel add gre1 mode gre \\\n  local 203.0.113.10 remote 198.51.100.20 ttl 64\nsudo ip addr add 172.16.0.1/30 dev gre1\nsudo ip link set gre1 mtu 1476 up\nsudo ip route add 10.20.0.0/16 dev gre1",
      "Linuxのiproute2で拠点間GREトンネルを作成し、GREヘッダ24バイトを考慮したMTU 1476と対向サブネット経路を設定するコマンド。",
      "Creates a Linux GRE tunnel with adjusted 1476-byte MTU and routes a remote subnet through it."
    ],
    "vxlan": [
      "bash",
      "# Create VXLAN VNI 100 interface over UDP 4789 on underlay eth0\nsudo ip link add vxlan100 type vxlan \\\n  id 100 dev eth0 dstport 4789 \\\n  local 10.0.0.10 remote 10.0.0.11\nsudo ip addr add 192.168.100.1/24 dev vxlan100\nsudo ip link set vxlan100 up\nbridge fdb show dev vxlan100",
      "Linuxカーネル標準機能でVNI 100のVXLANオーバーレイIFを作成し、L3アンダーレイ越しにL2延伸する設定コマンド。",
      "Creates a Linux VXLAN VNI 100 overlay interface over UDP 4789 and inspects its FDB."
    ],
    "hsrp-protocol": [
      "ios",
      "configure terminal\ninterface Vlan10\n ip address 192.168.10.2 255.255.255.0\n standby version 2\n standby 10 ip 192.168.10.1\n standby 10 priority 110\n standby 10 preempt\n standby 10 track 1 decrement 20\nend\nshow standby brief",
      "HSRPv2で仮想ゲートウェイ192.168.10.1を冗長化し、アップリンク障害時（track 1）にプライオリティを自動降格させる設定。",
      "Configures HSRPv2 active gateway with preemption and uplink object tracking."
    ],
    "vrrp-protocol": [
      "conf",
      "# /etc/keepalived/keepalived.conf (VRRPv3 Master Router)\nvrrp_instance VI_LAN {\n  state MASTER\n  interface eth0\n  virtual_router_id 51\n  priority 120\n  advert_int 1\n  virtual_ipaddress {\n    192.168.10.1/24\n  }\n}",
      "標準プロトコルVRRPで仮想IP（192.168.10.1/24）を冗長化し、Master障害時にBackupへ自動フェイルオーバーさせる設定。",
      "VRRP master configuration advertising virtual gateway 192.168.10.1/24 with priority 120."
    ],
    "portfast-bpdu-guard": [
      "ios",
      "configure terminal\ninterface range GigabitEthernet0/1 - 20\n switchport mode access\n spanning-tree portfast\n spanning-tree bpduguard enable\nend\nshow spanning-tree interface GigabitEthernet0/1 detail",
      "端末接続ポートでPortFastにより即座にForwardingへ遷移させつつ、不正スイッチ接続時のBPDU受信で即err-disabled化する保護設定。",
      "Enables PortFast and BPDU Guard on access ports to prevent rogue switches from altering STP."
    ],
    "dhcp-snooping": [
      "ios",
      "configure terminal\nip dhcp snooping\nip dhcp snooping vlan 10,20\n! Only the uplink toward the legitimate DHCP server is trusted\ninterface GigabitEthernet0/24\n ip dhcp snooping trust\nexit\ninterface range GigabitEthernet0/1 - 20\n ip dhcp snooping limit rate 15\nend\nshow ip dhcp snooping binding",
      "不正DHCPサーバからの偽IP配布を防ぐDHCPスヌーピングを有効化し、正規アップリンクのみtrust、端末ポートへレート制限を課す設定。",
      "Enables DHCP Snooping on VLANs 10 and 20 with a trusted uplink and access-port rate limiting."
    ],
    "port-security": [
      "ios",
      "configure terminal\ninterface GigabitEthernet0/5\n switchport mode access\n switchport port-security\n switchport port-security maximum 2\n switchport port-security mac-address sticky\n switchport port-security violation restrict\nend\nshow port-security interface GigabitEthernet0/5",
      "ポートあたり許可MACアドレス数を2件に制限し、超過フレームを破棄・ログ通知（restrict）するL2ポートセキュリティ設定。",
      "Limits learned MAC addresses to 2 sticky entries per port with restrict violation mode."
    ],
    "bfd-protocol": [
      "ios",
      "configure terminal\ninterface GigabitEthernet0/0\n bfd interval 50 min_rx 50 multiplier 3\nexit\nrouter ospf 1\n bfd all-interfaces\nend\nshow bfd neighbors details",
      "BFDの50ms×3回（150ms）高速リンク障害検知をOSPFと連携させ、従来のDeadタイマ40秒より劇的に高速な収束を実現する設定。",
      "Configures 150ms BFD failure detection integrated with OSPF on Cisco IOS."
    ],
    "dnssec": [
      "bash",
      "# Request DNSSEC records (RRSIG) and check Authenticated Data (ad) flag\ndig +dnssec +multi cloudflare.com A\n\n# Perform full local cryptographic chain-of-trust validation with delv\ndelv @1.1.1.1 cloudflare.com A",
      "dig +dnssecでRRSIG署名とADフラグを確認し、delvコマンドでルート鍵からの暗号署名チェーン全体をローカル検証する手順。",
      "Inspects DNSSEC RRSIG records with dig and validates the full trust chain using delv."
    ],
    "doh-dns-over-https": [
      "bash",
      "# Resolve A record over HTTPS (DoH JSON API) via Cloudflare\ncurl -sS -H 'accept: application/dns-json' \\\n  'https://cloudflare-dns.com/dns-query?name=example.com&type=A' | jq .\n\n# Query DoH using standard RFC 8484 wire format with dig (BIND 9.18+)\ndig @1.1.1.1 +https example.com A +short",
      "HTTPS経由で暗号化名前解決を行うDoHを、curlのJSON APIとBIND 9.18以降の dig +https の両方式で実行するコマンド。",
      "Queries DNS over HTTPS (DoH) via curl JSON API and dig +https (RFC 8484)."
    ],
    "tcp-keepalive": [
      "bash",
      "# Inspect Linux kernel TCP keepalive timers (seconds)\nsysctl net.ipv4.tcp_keepalive_time net.ipv4.tcp_keepalive_intvl net.ipv4.tcp_keepalive_probes\n\n# Tune for faster dead-peer detection (60s idle, 10s interval, 6 probes)\nsudo sysctl -w net.ipv4.tcp_keepalive_time=60 \\\n               net.ipv4.tcp_keepalive_intvl=10 \\\n               net.ipv4.tcp_keepalive_probes=6",
      "LinuxカーネルのTCP Keepaliveパラメータを確認し、無応答ピアを約120秒で検知するようチューニングするsysctlコマンド。",
      "Views and tunes Linux kernel TCP keepalive idle time, probe interval, and retry count."
    ],
    "tcp-time-wait": [
      "bash",
      "# Count TCP sockets grouped by state (ESTABLISHED, TIME-WAIT, CLOSE-WAIT...)\nss -tan | awk 'NR>1 {states[$1]++} END {for (s in states) print states[s], s}' | sort -nr\n\n# Inspect ephemeral port range and TIME_WAIT reuse setting\nsysctl net.ipv4.ip_local_port_range net.ipv4.tcp_tw_reuse",
      "ssコマンドでTIME-WAITソケット数の偏りを集計し、エフェメラルポート枯渇リスクと tcp_tw_reuse 設定を確認する診断コマンド。",
      "Counts TCP sockets by state via ss and checks ephemeral port range and tcp_tw_reuse."
    ],
    "syn-cookie": [
      "bash",
      "# Verify SYN cookies are enabled and inspect SYN backlog size\nsysctl net.ipv4.tcp_syncookies net.ipv4.tcp_max_syn_backlog\n\n# Check current half-open connections (SYN-RECV) during a suspected SYN flood\nss -tan state syn-recv | wc -l",
      "SYNフラッド耐性の要である tcp_syncookies・バックログ上限を確認し、半開接続（SYN-RECV）数を即座に計測するコマンド。",
      "Verifies Linux SYN cookies and backlog settings and counts current SYN-RECV sockets."
    ],
    "bbr-congestion-control": [
      "bash",
      "# Check available and active TCP congestion control algorithms\nsysctl net.ipv4.tcp_available_congestion_control net.ipv4.tcp_congestion_control\n\n# Enable FQ packet scheduler and Google BBR congestion control\nsudo sysctl -w net.core.default_qdisc=fq \\\n               net.ipv4.tcp_congestion_control=bbr",
      "LinuxカーネルでFair Queueing（fq）とBBR輻輳制御を有効化し、高遅延・軽微ロス回線でのスループットを改善する設定。",
      "Enables the fq qdisc and TCP BBR congestion control via sysctl on Linux."
    ],
    "iptables-nftables": [
      "conf",
      "# /etc/nftables.conf — modern stateful Linux firewall\nflush ruleset\n\ntable inet filter {\n  chain input {\n    type filter hook input priority 0; policy drop;\n    iif \"lo\" accept\n    ct state established,related accept\n    ct state invalid drop\n    tcp dport { 22, 80, 443 } accept\n    ip protocol icmp limit rate 10/second accept\n  }\n  chain forward { type filter hook forward priority 0; policy drop; }\n  chain output  { type filter hook output  priority 0; policy accept; }\n}",
      "IPv4/IPv6両対応（table inet）のステートフルnftables設定。デフォルトdropの上で確立済み通信とSSH/HTTP/HTTPSのみ許可する。",
      "Dual-stack nftables stateful firewall dropping unsolicited input while allowing 22, 80, and 443."
    ],
    "linux-bridge": [
      "bash",
      "# Create a software L2 bridge and attach two interfaces\nsudo ip link add name br0 type bridge stp_state 1\nsudo ip link set dev eth1 master br0\nsudo ip link set dev eth2 master br0\nsudo ip link set br0 up\n\n# Inspect bridge ports and learned MAC forwarding database\nbridge link show\nbridge fdb show br br0",
      "iproute2でLinux L2ブリッジ br0 を作成して2ポートを収容し、bridgeコマンドでポート状態とMAC学習テーブル（FDB）を確認する手順。",
      "Creates a Linux L2 bridge with STP enabled, attaches interfaces, and inspects the FDB."
    ],
    "veth-pair": [
      "bash",
      "# Create a virtual Ethernet cable connecting host and namespace ns1\nsudo ip netns add ns1\nsudo ip link add veth-host type veth peer name veth-ns1\nsudo ip link set veth-ns1 netns ns1\n\nsudo ip addr add 10.200.1.1/24 dev veth-host && sudo ip link set veth-host up\nsudo ip -n ns1 addr add 10.200.1.2/24 dev veth-ns1 && sudo ip -n ns1 link set veth-ns1 up\n\nping -c 2 10.200.1.2",
      "ホストとネットワーク名前空間 ns1 を仮想LANケーブル（vethペア）で直結し、コンテナ通信の基本原理をpingで再現する手順。",
      "Connects the host to a network namespace using a veth pair and verifies connectivity with ping."
    ],
    "network-namespace": [
      "bash",
      "# Create an isolated network stack and inspect its interfaces/routes\nsudo ip netns add sandbox\nsudo ip netns exec sandbox ip link set lo up\nsudo ip netns exec sandbox ip -br addr\nsudo ip netns exec sandbox ip route show\n# Clean up when finished:\nsudo ip netns delete sandbox",
      "ip netnsで独立したネットワークスタックを作成し、ホストとは分離されたIF・ルーティングテーブルをコマンド実行で確認する例。",
      "Creates an isolated Linux network namespace, brings up loopback, and inspects its stack."
    ],
    "iproute2": [
      "bash",
      "# Brief IP address & interface overview (replaces legacy ifconfig)\nip -br -c addr show\n\n# Show routing table and ARP neighbors (replaces route / arp)\nip route show\nip neigh show\n\n# List listening TCP/UDP sockets with process names (replaces netstat -tulpn)\nss -tulpn",
      "非推奨のnet-toolsに代わるモダンなiproute2コマンド（ip addr/route/neigh と ss -tulpn）による一括ネットワーク確認。",
      "Modern Linux iproute2 commands (ip and ss) replacing legacy ifconfig, route, arp, and netstat."
    ],
    "linux-nic-bonding": [
      "yaml",
      "# /etc/netplan/01-bond-lacp.yaml (Ubuntu Netplan 802.3ad LACP)\nnetwork:\n  version: 2\n  ethernets:\n    ens3f0: {}\n    ens3f1: {}\n  bonds:\n    bond0:\n      interfaces: [ens3f0, ens3f1]\n      addresses: [10.0.10.20/24]\n      routes:\n        - to: default\n          via: 10.0.10.1\n      parameters:\n        mode: 802.3ad\n        lacp-rate: fast\n        mii-monitor-interval: 100",
      "Ubuntu Netplanで2枚のNICを802.3ad（LACP）ボンディングし、100ms間隔のリンク監視と帯域集約を構成するYAML。",
      "Netplan YAML configuring an 802.3ad (LACP) bonded interface with fast LACP rate and MII monitoring."
    ],
    "keepalived-ha": [
      "conf",
      "# /etc/keepalived/keepalived.conf\nvrrp_script chk_haproxy {\n  script \"/usr/bin/killall -0 haproxy\"\n  interval 2\n  weight -30\n}\n\nvrrp_instance VI_LB {\n  state MASTER\n  interface eth0\n  virtual_router_id 51\n  priority 110\n  advert_int 1\n  virtual_ipaddress { 10.0.10.100/24 }\n  track_script { chk_haproxy }\n}",
      "Keepalivedのvrrp_scriptでHAProxyプロセス生存を2秒間隔監視し、停止時にプライオリティを30下げてVIPを待機系へ引き継ぐ設定。",
      "Keepalived VRRP config tracking HAProxy health to fail over a virtual IP automatically."
    ],
    "haproxy-l4-l7": [
      "conf",
      "# /etc/haproxy/haproxy.cfg — L7 HTTP reverse proxy with health checks\nfrontend http_front\n  bind *:80\n  default_backend app_servers\n\nbackend app_servers\n  balance leastconn\n  option httpchk GET /healthz\n  http-check expect status 200\n  server app1 10.0.2.11:8080 check inter 3s fall 3 rise 2\n  server app2 10.0.2.12:8080 check inter 3s fall 3 rise 2",
      "HAProxyでleastconn分散と /healthz へのHTTPヘルスチェックを行い、異常ノードを自動切り離しするL7ロードバランサ設定。",
      "HAProxy L7 load balancer using leastconn balancing and active /healthz HTTP health checks."
    ],
    "ssl-offloading": [
      "conf",
      "# /etc/nginx/conf.d/tls-offload.conf\nserver {\n  listen 443 ssl http2;\n  server_name api.example.com;\n\n  ssl_certificate     /etc/letsencrypt/live/api.example.com/fullchain.pem;\n  ssl_certificate_key /etc/letsencrypt/live/api.example.com/privkey.pem;\n  ssl_protocols       TLSv1.2 TLSv1.3;\n  add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;\n\n  location / {\n    proxy_pass http://127.0.0.1:8080;\n    proxy_set_header Host $host;\n    proxy_set_header X-Real-IP $remote_addr;\n    proxy_set_header X-Forwarded-Proto $scheme;\n  }\n}",
      "NginxでTLS 1.2/1.3終端とHSTS付与を担い、背後アプリへはHTTPプロキシしつつ元IPとプロトコルをヘッダ転送するSSLオフロード設定。",
      "Nginx TLS termination config offloading HTTPS and forwarding client metadata to an HTTP backend."
    ],
    "packet-capture-pcap": [
      "bash",
      "# Capture HTTPS traffic on eth0 with full packet payload (-s 0) to pcap file\nsudo tcpdump -i eth0 -nn -s 0 -w /tmp/https_debug.pcap 'tcp port 443 and host 10.0.2.15'\n\n# Read saved pcap offline and display TCP SYN/RST flags only\ntcpdump -nn -r /tmp/https_debug.pcap 'tcp[tcpflags] & (tcp-syn|tcp-rst) != 0'",
      "tcpdumpのBPFフィルタで特定ホストの443番通信をpcap保存し、後からSYN/RSTパケットだけを抽出解析するトラブルシュート手順。",
      "Captures filtered traffic to a pcap file with tcpdump and inspects TCP SYN/RST packets offline."
    ],
    "object-storage": [
      "bash",
      "# Create a private S3 bucket, block all public access, and sync local assets\naws s3api create-bucket --bucket my-app-assets-2026 --region ap-northeast-1 \\\n  --create-bucket-configuration LocationConstraint=ap-northeast-1\n\naws s3api put-public-access-block --bucket my-app-assets-2026 \\\n  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true\n\naws s3 sync ./dist s3://my-app-assets-2026/releases/v1.0/ --delete",
      "AWS CLIでS3バケット作成・パブリックアクセス完全遮断・ローカルディレクトリの差分同期（--delete）を実行するコマンド。",
      "Creates an S3 bucket, enforces Block Public Access, and syncs a local directory via AWS CLI."
    ],
    "storage-tiers-lifecycle": [
      "json",
      "{\n  \"Rules\": [\n    {\n      \"ID\": \"archive-and-expire-logs\",\n      \"Status\": \"Enabled\",\n      \"Filter\": { \"Prefix\": \"logs/\" },\n      \"Transitions\": [\n        { \"Days\": 30,  \"StorageClass\": \"STANDARD_IA\" },\n        { \"Days\": 90,  \"StorageClass\": \"GLACIER\" },\n        { \"Days\": 180, \"StorageClass\": \"DEEP_ARCHIVE\" }\n      ],\n      \"Expiration\": { \"Days\": 365 }\n    }\n  ]\n}",
      "S3オブジェクトを30日でStandard-IA、90日でGlacier、180日でDeep Archiveへ自動階層移動し、365日で失効削除するライフサイクルJSON。",
      "S3 Lifecycle policy JSON transitioning logs through IA, Glacier, and Deep Archive before expiring at 365 days."
    ],
    "vpc-vnet": [
      "bash",
      "# Create a VPC with CIDR 10.0.0.0/16 and enable DNS hostnames\nVPC_ID=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 \\\n  --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=prod-vpc}]' \\\n  --query 'Vpc.VpcId' --output text)\n\naws ec2 modify-vpc-attribute --vpc-id \"$VPC_ID\" --enable-dns-support '{\"Value\":true}'\naws ec2 modify-vpc-attribute --vpc-id \"$VPC_ID\" --enable-dns-hostnames '{\"Value\":true}'\necho \"Created VPC: $VPC_ID\"",
      "AWS CLIで10.0.0.0/16のVPCを作成し、内部名前解決に必要なDNSサポートおよびDNSホスト名を有効化する手順。",
      "Creates an AWS VPC with CIDR 10.0.0.0/16 and enables DNS support and hostnames via AWS CLI."
    ],
    "cloud-subnet": [
      "yaml",
      "AWSTemplateFormatVersion: '2010-09-09'\nResources:\n  PublicSubnetA:\n    Type: AWS::EC2::Subnet\n    Properties:\n      VpcId: !Ref AppVpc\n      CidrBlock: 10.0.1.0/24\n      AvailabilityZone: ap-northeast-1a\n      MapPublicIpOnLaunch: true\n  PrivateSubnetA:\n    Type: AWS::EC2::Subnet\n    Properties:\n      VpcId: !Ref AppVpc\n      CidrBlock: 10.0.11.0/24\n      AvailabilityZone: ap-northeast-1a\n      MapPublicIpOnLaunch: false",
      "CloudFormationでパブリックサブネット（自動パブリックIP付与あり）とプライベートサブネット（付与なし）をAZ内分離定義するYAML。",
      "CloudFormation snippet separating a public subnet from a private subnet within the same AZ."
    ],
    "security-group": [
      "bash",
      "# Create an app Security Group allowing traffic ONLY from the ALB Security Group\nAPP_SG=$(aws ec2 create-security-group \\\n  --group-name app-tier-sg --description \"Allow HTTP from ALB only\" \\\n  --vpc-id vpc-0123456789abcdef0 --query GroupId --output text)\n\naws ec2 authorize-security-group-ingress \\\n  --group-id \"$APP_SG\" --protocol tcp --port 8080 \\\n  --source-group sg-0alb1234567890def",
      "送信元IPではなくALBのセキュリティグループIDを参照許可（SG chaining）することで、アプリ層への直接アクセスを遮断するAWS CLI例。",
      "Creates an application Security Group permitting port 8080 solely from an ALB Security Group."
    ],
    "cloud-network-acl": [
      "bash",
      "# Deny a malicious IP block explicitly at subnet boundary (rule #50 before allow #100)\naws ec2 create-network-acl-entry \\\n  --network-acl-id acl-0123456789abcdef0 \\\n  --ingress --rule-number 50 --protocol -1 \\\n  --cidr-block 198.51.100.0/24 --rule-action deny\n\n# Stateless NACL requires explicit ephemeral-port return rules (1024-65535)\naws ec2 create-network-acl-entry \\\n  --network-acl-id acl-0123456789abcdef0 \\\n  --egress --rule-number 100 --protocol tcp \\\n  --port-range From=1024,To=65535 --cidr-block 0.0.0.0/0 --rule-action allow",
      "ステートレスなネットワークACLでルール番号50番に明示Denyを挿入し、戻り通信用エフェメラルポート（1024–65535）を許可する例。",
      "Adds an explicit subnet-level NACL deny rule and stateless ephemeral-port egress allow rule."
    ],
    "vpc-peering": [
      "bash",
      "# Request, accept, and route traffic across a VPC peering connection\nPCX_ID=$(aws ec2 create-vpc-peering-connection \\\n  --vpc-id vpc-11111111 --peer-vpc-id vpc-22222222 \\\n  --query 'VpcPeeringConnection.VpcPeeringConnectionId' --output text)\n\naws ec2 accept-vpc-peering-connection --vpc-peering-connection-id \"$PCX_ID\"\n\naws ec2 create-route --route-table-id rtb-11111111 \\\n  --destination-cidr-block 10.20.0.0/16 --vpc-peering-connection-id \"$PCX_ID\"",
      "2つのVPC間でピアリング接続を作成・承認し、ルートテーブルへ対向CIDR向けの経路を追加するAWS CLIコマンド。",
      "Creates and accepts an AWS VPC peering connection and adds a route to the peer CIDR."
    ],
    "cloud-dns": [
      "json",
      "{\n  \"Comment\": \"Canary 90/10 weighted routing in Amazon Route 53\",\n  \"Changes\": [\n    {\n      \"Action\": \"UPSERT\",\n      \"ResourceRecordSet\": {\n        \"Name\": \"api.example.com.\",\n        \"Type\": \"A\",\n        \"SetIdentifier\": \"prod-v1\",\n        \"Weight\": 90,\n        \"TTL\": 60,\n        \"ResourceRecords\": [{ \"Value\": \"203.0.113.10\" }]\n      }\n    },\n    {\n      \"Action\": \"UPSERT\",\n      \"ResourceRecordSet\": {\n        \"Name\": \"api.example.com.\",\n        \"Type\": \"A\",\n        \"SetIdentifier\": \"canary-v2\",\n        \"Weight\": 10,\n        \"TTL\": 60,\n        \"ResourceRecords\": [{ \"Value\": \"203.0.113.20\" }]\n      }\n    }\n  ]\n}",
      "aws route53 change-resource-record-sets にそのまま渡せる加重ルーティング（90:10カナリア配信）変更バッチJSON。",
      "Amazon Route 53 change-batch JSON configuring 90/10 weighted DNS routing for canary rollout."
    ],
    "managed-rdb": [
      "bash",
      "aws rds create-db-instance \\\n  --db-instance-identifier prod-pg-01 \\\n  --db-instance-class db.m7g.large \\\n  --engine postgres --engine-version 16.4 \\\n  --master-username dbadmin --manage-master-user-password \\\n  --allocated-storage 100 --storage-type gp3 --storage-encrypted \\\n  --multi-az --backup-retention-period 14 \\\n  --no-publicly-accessible",
      "Multi-AZ・暗号化・14日自動バックアップ・Secrets Manager自動パスワード管理・非公開設定を備えた本番RDS PostgreSQL作成コマンド。",
      "Provisions a Multi-AZ, encrypted, private PostgreSQL Amazon RDS instance with automated backups."
    ],
    "cloud-nosql-db": [
      "bash",
      "# Create on-demand DynamoDB table with composite key (PK + SK)\naws dynamodb create-table --table-name Orders \\\n  --attribute-definitions AttributeName=PK,AttributeType=S AttributeName=SK,AttributeType=S \\\n  --key-schema AttributeName=PK,KeyType=HASH AttributeName=SK,KeyType=RANGE \\\n  --billing-mode PAY_PER_REQUEST\n\n# Query all orders for customer c-1001 in reverse chronological order\naws dynamodb query --table-name Orders \\\n  --key-condition-expression 'PK = :pk AND begins_with(SK, :prefix)' \\\n  --expression-attribute-values '{\":pk\":{\"S\":\"CUST#1001\"},\":prefix\":{\"S\":\"ORDER#2026\"}}' \\\n  --no-scan-index-forward",
      "オンデマンド課金のDynamoDBテーブル作成と、パーティションキー＋ソートキー前方一致（begins_with）による高効率クエリ例。",
      "Creates a pay-per-request DynamoDB table and queries items by partition key and sort-key prefix."
    ],
    "serverless-compute": [
      "python",
      "import json, os, boto3\n\ntable = boto3.resource(\"dynamodb\").Table(os.environ[\"ORDERS_TABLE\"])\n\ndef lambda_handler(event, context):\n    order_id = event[\"pathParameters\"][\"id\"]\n    resp = table.get_item(Key={\"PK\": f\"ORDER#{order_id}\"})\n    item = resp.get(\"Item\")\n    if not item:\n        return {\"statusCode\": 404, \"body\": json.dumps({\"error\": \"Not found\"})}\n    return {\n        \"statusCode\": 200,\n        \"headers\": {\"Content-Type\": \"application/json\"},\n        \"body\": json.dumps(item, default=str),\n    }",
      "ハンドラ外でboto3クライアントを初期化してコールドスタート後の再利用性を高めた、API Gateway連携AWS Lambda関数。",
      "Python AWS Lambda handler reusing a global DynamoDB resource across warm invocations."
    ],
    "cloud-api-gateway": [
      "yaml",
      "# OpenAPI 3.0 snippet for Amazon API Gateway HTTP API (v2) with Lambda integration\nopenapi: 3.0.1\ninfo:\n  title: Orders HTTP API\n  version: \"1.0\"\npaths:\n  /orders/{id}:\n    get:\n      security:\n        - jwtAuthorizer: []\n      x-amazon-apigateway-integration:\n        type: aws_proxy\n        httpMethod: POST\n        uri: arn:aws:apigateway:ap-northeast-1:lambda:path/2015-03-31/functions/arn:aws:lambda:ap-northeast-1:123456789012:function:get-order/invocations\n        payloadFormatVersion: \"2.0\"",
      "JWTオーソライザとLambdaプロキシ統合（payloadFormatVersion 2.0）をOpenAPI定義で宣言したAPI Gateway HTTP API構成。",
      "OpenAPI 3.0 definition wiring an AWS API Gateway HTTP API route with JWT auth and Lambda proxy."
    ],
    "container-registry": [
      "bash",
      "ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)\nREPO=\"$ACCOUNT_ID.dkr.ecr.ap-northeast-1.amazonaws.com/orders-api\"\n\n# Authenticate Docker with ECR short-lived token, build, tag, and push\naws ecr get-login-password --region ap-northeast-1 \\\n  | docker login --username AWS --password-stdin \"$ACCOUNT_ID.dkr.ecr.ap-northeast-1.amazonaws.com\"\n\ndocker build -t \"$REPO:v1.4.2\" .\ndocker push \"$REPO:v1.4.2\"",
      "Amazon ECRの一時トークンでDockerログインし、コンテナイメージをビルド・タグ付け・プッシュする実務フロー。",
      "Authenticates Docker to Amazon ECR, builds an image, and pushes a versioned tag."
    ],
    "managed-kubernetes": [
      "bash",
      "# Generate kubeconfig context for managed Kubernetes across major clouds\n# AWS EKS:\naws eks update-kubeconfig --region ap-northeast-1 --name prod-eks\n\n# Azure AKS:\naz aks get-credentials --resource-group rg-prod --name prod-aks\n\n# Google GKE:\ngcloud container clusters get-credentials prod-gke --region asia-northeast1\n\nkubectl get nodes -o wide",
      "AWS EKS・Azure AKS・Google GKEの3大マネージドKubernetesへkubeconfigを自動設定し、kubectlでノード状態を確認するコマンド。",
      "Fetches kubeconfig credentials for AWS EKS, Azure AKS, and Google GKE clusters."
    ],
    "serverless-containers": [
      "bash",
      "gcloud run deploy orders-api \\\n  --image asia-northeast1-docker.pkg.dev/my-proj/apps/orders-api:1.4.2 \\\n  --region asia-northeast1 \\\n  --min-instances 1 --max-instances 20 \\\n  --concurrency 80 --cpu 1 --memory 512Mi \\\n  --no-allow-unauthenticated",
      "Google Cloud Runへ最小1・最大20インスタンス、同時処理数80、IAM認証必須でサーバレスコンテナをデプロイするコマンド。",
      "Deploys an authenticated, autoscaling serverless container to Google Cloud Run."
    ],
    "cloud-message-queue": [
      "bash",
      "# Create main SQS queue wired to a Dead-Letter Queue (DLQ) after 3 failures\naws sqs create-queue --queue-name orders-jobs \\\n  --attributes '{\n    \"VisibilityTimeout\":\"60\",\n    \"RedrivePolicy\":\"{\\\"deadLetterTargetArn\\\":\\\"arn:aws:sqs:ap-northeast-1:123456789012:orders-dlq\\\",\\\"maxReceiveCount\\\":\\\"3\\\"}\"\n  }'\n\n# Enqueue and long-poll (WaitTimeSeconds=20) a message\naws sqs send-message --queue-url \"$Q_URL\" --message-body '{\"orderId\":\"ord-901\"}'\naws sqs receive-message --queue-url \"$Q_URL\" --wait-time-seconds 20 --max-number-of-messages 5",
      "3回処理失敗時にDLQへ退避するSQSキュー作成と、空ポーリング課金を抑えるロングポーリング受信コマンド。",
      "Creates an SQS queue with a DLQ redrive policy and demonstrates sending and long-polling messages."
    ],
    "cloud-notification": [
      "bash",
      "TOPIC_ARN=$(aws sns create-topic --name order-events --query TopicArn --output text)\n\n# Fan-out: subscribe an SQS queue with a message filter policy\naws sns subscribe --topic-arn \"$TOPIC_ARN\" --protocol sqs \\\n  --notification-endpoint arn:aws:sqs:ap-northeast-1:123456789012:billing-q \\\n  --attributes '{\"FilterPolicy\":\"{\\\"eventType\\\":[\\\"OrderPaid\\\"]}\"}'\n\naws sns publish --topic-arn \"$TOPIC_ARN\" \\\n  --message '{\"orderId\":\"ord-901\",\"total\":12000}' \\\n  --message-attributes '{\"eventType\":{\"DataType\":\"String\",\"StringValue\":\"OrderPaid\"}}'",
      "SNSトピックからSQSへファンアウト購読し、FilterPolicyで eventType=OrderPaid のイベントだけを選択配送する例。",
      "Publishes to an Amazon SNS topic with SQS fan-out subscription and message attribute filtering."
    ],
    "cloud-event-bus": [
      "json",
      "{\n  \"source\": [\"app.orders\"],\n  \"detail-type\": [\"OrderStatusChanged\"],\n  \"detail\": {\n    \"status\": [\"PAID\", \"REFUNDED\"],\n    \"amountYen\": [{ \"numeric\": [\">=\", 10000] }]\n  }\n}",
      "Amazon EventBridgeのイベントパターンJSON。statusがPAID/REFUNDEDかつ金額1万円以上のイベントだけを数値比較フィルタでルーティングする。",
      "Amazon EventBridge event pattern matching order status transitions with numeric amount filtering."
    ],
    "cloud-workflow-orchestration": [
      "json",
      "{\n  \"Comment\": \"Order fulfillment workflow with retry and fallback\",\n  \"StartAt\": \"ChargePayment\",\n  \"States\": {\n    \"ChargePayment\": {\n      \"Type\": \"Task\",\n      \"Resource\": \"arn:aws:lambda:ap-northeast-1:123456789012:function:charge\",\n      \"Retry\": [{ \"ErrorEquals\": [\"States.TaskFailed\"], \"IntervalSeconds\": 2, \"MaxAttempts\": 3, \"BackoffRate\": 2.0 }],\n      \"Catch\": [{ \"ErrorEquals\": [\"States.ALL\"], \"Next\": \"RefundOrAlert\" }],\n      \"Next\": \"ShipOrder\"\n    },\n    \"ShipOrder\": { \"Type\": \"Task\", \"Resource\": \"arn:aws:lambda:ap-northeast-1:123456789012:function:ship\", \"End\": true },\n    \"RefundOrAlert\": { \"Type\": \"Task\", \"Resource\": \"arn:aws:lambda:ap-northeast-1:123456789012:function:compensate\", \"End\": true }\n  }\n}",
      "指数バックオフ付きリトライ（Retry）と障害時の補償アクション分岐（Catch）を備えたAWS Step FunctionsのASL定義。",
      "AWS Step Functions ASL state machine implementing exponential backoff retries and catch compensation."
    ],
    "cloud-iam": [
      "json",
      "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"ReadOnlyReportsPrefix\",\n      \"Effect\": \"Allow\",\n      \"Action\": [\"s3:GetObject\", \"s3:ListBucket\"],\n      \"Resource\": [\n        \"arn:aws:s3:::corp-analytics-bucket\",\n        \"arn:aws:s3:::corp-analytics-bucket/reports/*\"\n      ],\n      \"Condition\": {\n        \"Bool\": { \"aws:SecureTransport\": \"true\" }\n      }\n    }\n  ]\n}",
      "特定S3プレフィックス（reports/*）の読み取りのみを許可し、TLS暗号化通信（aws:SecureTransport）を条件に課す最小権限IAMポリシー。",
      "Least-privilege AWS IAM policy scoped to an S3 prefix with a mandatory TLS transport condition."
    ],
    "managed-workload-identity": [
      "json",
      "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Effect\": \"Allow\",\n      \"Principal\": {\n        \"Federated\": \"arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com\"\n      },\n      \"Action\": \"sts:AssumeRoleWithWebIdentity\",\n      \"Condition\": {\n        \"StringEquals\": {\n          \"token.actions.githubusercontent.com:aud\": \"sts.amazonaws.com\",\n          \"token.actions.githubusercontent.com:sub\": \"repo:org/app-repo:ref:refs/heads/main\"\n        }\n      }\n    }\n  ]\n}",
      "長期アクセスキーを一切発行せず、GitHub Actionsのmainブランチ実行時のみOIDCフェデレーションで一時認証を許可する信頼ポリシー。",
      "AWS IAM OIDC trust policy allowing keyless GitHub Actions authentication strictly from main."
    ],
    "cloud-kms": [
      "bash",
      "# Create symmetric KMS key and enable annual automatic rotation\nKEY_ID=$(aws kms create-key --description \"App envelope encryption key\" \\\n  --query KeyMetadata.KeyId --output text)\naws kms enable-key-rotation --key-id \"$KEY_ID\"\n\n# Encrypt small secret with encryption context (AAD) and decrypt back\nCIPHERTEXT=$(aws kms encrypt --key-id \"$KEY_ID\" \\\n  --encryption-context app=billing \\\n  --plaintext fileb://<(printf 'db-pass-2026') \\\n  --query CiphertextBlob --output text)\n\naws kms decrypt --ciphertext-blob fileb://<(echo \"$CIPHERTEXT\" | base64 -d) \\\n  --encryption-context app=billing --query Plaintext --output text | base64 -d",
      "AWS KMSで自動ローテーション付き対称鍵を作成し、Encryption Context（AAD）を紐付けた暗号化・復号をCLIで検証する手順。",
      "Creates an auto-rotating AWS KMS key and encrypts/decrypts data bound to an encryption context."
    ],
    "cloud-secrets-manager": [
      "bash",
      "# Store database credentials as JSON secret and retrieve securely at runtime\naws secretsmanager create-secret --name prod/orders/db \\\n  --secret-string '{\"username\":\"appuser\",\"password\":\"ChangeMe!2026\"}'\n\naws secretsmanager get-secret-value --secret-id prod/orders/db \\\n  --query SecretString --output text | jq -r '.username'",
      "AWS Secrets ManagerへDB認証情報を安全に登録し、実行時にCLI/SDK経由で最新シークレット値を取得するコマンド。",
      "Stores and retrieves JSON database credentials using AWS Secrets Manager CLI."
    ],
    "cloud-audit-logs": [
      "bash",
      "# Query AWS CloudTrail for recent IAM permission changes\naws cloudtrail lookup-events \\\n  --lookup-attributes AttributeKey=EventSource,AttributeValue=iam.amazonaws.com \\\n  --max-results 10 \\\n  --query 'Events[].{Time:EventTime,Event:EventName,User:Username}' \\\n  --output table",
      "AWS CloudTrailから直近のIAM操作イベント（誰が・いつ・何を実行したか）をテーブル形式で抽出する監査コマンド。",
      "Queries AWS CloudTrail for recent IAM API events formatted as an audit table."
    ],
    "cloud-monitoring": [
      "bash",
      "# Create a CloudWatch alarm when ALB 5XX count exceeds 10 over two 1-minute periods\naws cloudwatch put-metric-alarm \\\n  --alarm-name prod-alb-5xx-high \\\n  --namespace AWS/ApplicationELB --metric-name HTTPCode_Target_5XX_Count \\\n  --statistic Sum --period 60 --evaluation-periods 2 \\\n  --threshold 10 --comparison-operator GreaterThanThreshold \\\n  --dimensions Name=LoadBalancer,Value=app/prod-alb/1234567890abcdef \\\n  --alarm-actions arn:aws:sns:ap-northeast-1:123456789012:ops-alerts",
      "ALBターゲットの5XXエラーが1分間10件超を2回連続で記録した際にSNSへ通知するCloudWatchアラーム作成コマンド。",
      "Creates a CloudWatch alarm notifying SNS when ALB target 5XX errors breach threshold."
    ],
    "cloud-native-iac": [
      "bicep",
      "// main.bicep — Azure-native IaC deploying a locked-down Storage Account\nparam location string = resourceGroup().location\nparam storageName string\n\nresource stg 'Microsoft.Storage/storageAccounts@2023-05-01' = {\n  name: storageName\n  location: location\n  sku: { name: 'Standard_ZRS' }\n  kind: 'StorageV2'\n  properties: {\n    minimumTlsVersion: 'TLS1_2'\n    supportsHttpsTrafficOnly: true\n    allowBlobPublicAccess: false\n  }\n}\n\noutput blobEndpoint string = stg.properties.primaryEndpoints.blob",
      "AzureネイティブIaCのBicepで、ゾーン冗長（ZRS）・HTTPS必須・TLS 1.2以上・パブリックBlob禁止のストレージを宣言する例。",
      "Azure Bicep template provisioning a ZRS Storage Account enforcing TLS 1.2 and no public blob access."
    ],
    "bastion-session-manager": [
      "bash",
      "# Start an audited shell on a private EC2 instance (no SSH port 22 or public IP)\naws ssm start-session --target i-0123456789abcdef0\n\n# Forward a remote private RDS endpoint through SSM to localhost:15432\naws ssm start-session --target i-0123456789abcdef0 \\\n  --document-name AWS-StartPortForwardingSessionToRemoteHost \\\n  --parameters '{\"host\":[\"prod-pg.internal\"],\"portNumber\":[\"5432\"],\"localPortNumber\":[\"15432\"]}'",
      "パブリックIPやSSHポート22を一切開けずに、AWS Systems Manager Session ManagerでプライベートEC2接続とRDSポート転送を行うコマンド。",
      "Opens a keyless SSM shell and forwards a private RDS port without exposing SSH port 22."
    ],
    "cloud-waf": [
      "json",
      "{\n  \"Name\": \"RateLimitLogin\",\n  \"Priority\": 1,\n  \"Action\": { \"Block\": {} },\n  \"Statement\": {\n    \"RateBasedStatement\": {\n      \"Limit\": 300,\n      \"AggregateKeyType\": \"IP\",\n      \"ScopeDownStatement\": {\n        \"ByteMatchStatement\": {\n          \"FieldToMatch\": { \"UriPath\": {} },\n          \"PositionalConstraint\": \"STARTS_WITH\",\n          \"SearchString\": \"/api/login\",\n          \"TextTransformations\": [{ \"Priority\": 0, \"Type\": \"LOWERCASE\" }]\n        }\n      }\n    }\n  },\n  \"VisibilityConfig\": { \"SampledRequestsEnabled\": true, \"CloudWatchMetricsEnabled\": true, \"MetricName\": \"RateLimitLogin\" }\n}",
      "AWS WAFv2で /api/login への同一IPからのリクエストが5分間で300件を超えた場合に自動ブロックするレートベースルールJSON。",
      "AWS WAFv2 rate-based rule JSON blocking IPs exceeding 300 requests to /api/login."
    ],
    "tagging-strategy": [
      "json",
      "{\n  \"tags\": {\n    \"Environment\": {\n      \"tag_key\": { \"@@assign\": \"Environment\" },\n      \"tag_value\": { \"@@assign\": [\"prod\", \"staging\", \"dev\"] },\n      \"enforced_for\": { \"@@assign\": [\"ec2:instance\", \"rds:db\"] }\n    },\n    \"CostCenter\": {\n      \"tag_key\": { \"@@assign\": \"CostCenter\" }\n    }\n  }\n}",
      "AWS OrganizationsのタグポリシーJSON。Environmentタグの許可値をprod/staging/devに統制し、FinOpsコスト配分の精度を保つ。",
      "AWS Organizations Tag Policy standardizing Environment tag values for EC2 and RDS cost allocation."
    ],
    "metadata-service-imdsv2": [
      "bash",
      "# Step 1: Request a session-oriented IMDSv2 token via PUT (blocks simple SSRF GETs)\nTOKEN=$(curl -sS -X PUT \"http://169.254.169.254/latest/api/token\" \\\n  -H \"X-aws-ec2-metadata-token-ttl-seconds: 21600\")\n\n# Step 2: Query instance metadata using the token header\ncurl -sS -H \"X-aws-ec2-metadata-token: $TOKEN\" \\\n  http://169.254.169.254/latest/meta-data/placement/availability-zone",
      "SSRF対策としてPUTリクエストで一時トークンを取得してからインスタンスメタデータを参照するIMDSv2の2段階プロトコル実行例。",
      "Fetches an IMDSv2 session token via PUT and queries EC2 availability zone metadata safely."
    ],
    "presigned-url": [
      "bash",
      "# Generate a time-limited (15-minute) pre-signed URL for a private S3 object\naws s3 presign s3://private-reports-bucket/2026/q1-summary.pdf --expires-in 900\n\n# Verify download via curl without AWS credentials:\n# curl -fL \"<GENERATED_URL>\" -o q1-summary.pdf",
      "非公開S3オブジェクトに対して15分間だけ有効な署名付きURLを発行し、IAM認証情報を持たないクライアントへ安全に一時共有する手順。",
      "Generates a 15-minute pre-signed URL for temporary access to a private S3 object."
    ],
    "aws-iam-policy-evaluation": [
      "json",
      "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"ExplicitDenyOutsideTokyo\",\n      \"Effect\": \"Deny\",\n      \"Action\": \"*\",\n      \"Resource\": \"*\",\n      \"Condition\": {\n        \"StringNotEquals\": { \"aws:RequestedRegion\": [\"ap-northeast-1\", \"us-east-1\"] }\n      }\n    }\n  ]\n}",
      "IAMポリシー評価において明示的DenyがすべてのAllowより優先される性質を利用し、許可リージョン以外のAPI実行を確実に遮断する例。",
      "Demonstrates AWS IAM explicit Deny precedence by blocking actions outside approved regions."
    ],
    "aws-sts-assumerole": [
      "bash",
      "# Assume a cross-account IAM Role and export short-lived STS credentials\neval \"$(aws sts assume-role \\\n  --role-arn arn:aws:iam::222233334444:role/ProdReadOnly \\\n  --role-session-name ops-audit \\\n  --duration-seconds 3600 \\\n  --query 'Credentials.[AccessKeyId,SecretAccessKey,SessionToken]' \\\n  --output text | awk '{printf \"export AWS_ACCESS_KEY_ID=%s AWS_SECRET_ACCESS_KEY=%s AWS_SESSION_TOKEN=%s\", $1, $2, $3}')\"\n\naws sts get-caller-identity",
      "AWS STS AssumeRoleで別アカウントのロールへスイッチし、1時間限定の一時認証情報をシェル環境変数へ読み込むワンライナー。",
      "Assumes a cross-account IAM role via AWS STS, exports temporary credentials, and verifies identity."
    ],
    "aws-scp": [
      "json",
      "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [\n    {\n      \"Sid\": \"ProtectCloudTrailAndRoot\",\n      \"Effect\": \"Deny\",\n      \"Action\": [\n        \"cloudtrail:StopLogging\",\n        \"cloudtrail:DeleteTrail\",\n        \"ec2:DisableEbsEncryptionByDefault\"\n      ],\n      \"Resource\": \"*\"\n    }\n  ]\n}",
      "AWS Organizations配下の全メンバーアカウントに対し、管理者権限であってもCloudTrail停止やEBS暗号化無効化を禁止するSCPガードレール。",
      "AWS Organizations SCP guardrail preventing member accounts from disabling CloudTrail or EBS encryption."
    ],
    "aws-s3-consistency-versioning": [
      "bash",
      "# Enable versioning on S3 bucket\naws s3api put-bucket-versioning --bucket prod-config-bucket \\\n  --versioning-configuration Status=Enabled\n\n# List all versions and delete markers for a key\naws s3api list-object-versions --bucket prod-config-bucket --prefix config.json\n\n# Restore a deleted object by removing its DeleteMarker version ID\naws s3api delete-object --bucket prod-config-bucket \\\n  --key config.json --version-id \"<DELETE_MARKER_VERSION_ID>\"",
      "S3バージョニングを有効化し、誤削除時に付与されたDeleteMarkerを削除することで過去バージョンのオブジェクトを復元する手順。",
      "Enables S3 versioning, lists object versions, and restores a deleted object by removing its delete marker."
    ],
    "aws-s3-object-lock": [
      "bash",
      "# Create a bucket with Object Lock enabled (must be set at creation time)\naws s3api create-bucket --bucket audit-worm-archive-2026 \\\n  --object-lock-enabled-for-bucket\n\n# Set default 7-year COMPLIANCE mode WORM retention\naws s3api put-object-lock-configuration --bucket audit-worm-archive-2026 \\\n  --object-lock-configuration '{\n    \"ObjectLockEnabled\": \"Enabled\",\n    \"Rule\": { \"DefaultRetention\": { \"Mode\": \"COMPLIANCE\", \"Years\": 7 } }\n  }'",
      "ルートユーザーであっても保持期間中の改ざん・削除が不可能なS3 Object Lock（COMPLIANCEモード・7年間WORM保護）の設定手順。",
      "Configures S3 Object Lock with 7-year COMPLIANCE-mode WORM retention for immutable audit logs."
    ],
    "aws-athena": [
      "sql",
      "CREATE EXTERNAL TABLE alb_access_logs (\n  ts STRING, elb STRING, client_ip STRING,\n  elb_status_code INT, request_url STRING, response_time DOUBLE\n)\nPARTITIONED BY (dt STRING)\nSTORED AS PARQUET\nLOCATION 's3://corp-logs-bucket/alb-parquet/'\nTBLPROPERTIES (\n  'projection.enabled'='true',\n  'projection.dt.type'='date',\n  'projection.dt.format'='yyyy-MM-dd',\n  'projection.dt.range'='2026-01-01,NOW'\n);\n\nSELECT dt, COUNT(*) AS errors_5xx\nFROM alb_access_logs\nWHERE dt >= '2026-05-01' AND elb_status_code >= 500\nGROUP BY dt ORDER BY dt;",
      "S3上のParquetログへパーティション射影（Partition Projection）を設定し、MSCK REPAIR不要で高速・低コストにSQL集計するAthena例。",
      "Defines an Amazon Athena external Parquet table with partition projection and queries 5xx errors."
    ],
    "aws-cloudformation-drift-stacksets": [
      "bash",
      "# Trigger drift detection on a CloudFormation stack\nDRIFT_ID=$(aws cloudformation detect-stack-drift \\\n  --stack-name prod-network-stack \\\n  --query StackDriftDetectionId --output text)\n\n# Inspect exact property-level differences caused by manual console edits\naws cloudformation describe-stack-resource-drifts \\\n  --stack-name prod-network-stack \\\n  --stack-resource-drift-status-filters MODIFIED DELETED",
      "コンソール手動変更などによるIaCコードと実リソースの乖離（ドリフト）をCloudFormation CLIで検出・差分表示するコマンド。",
      "Runs CloudFormation drift detection and reports modified or deleted stack resources."
    ],
    "aws-cdk": [
      "typescript",
      "import * as cdk from 'aws-cdk-lib';\nimport * as s3 from 'aws-cdk-lib/aws-s3';\nimport * as sqs from 'aws-cdk-lib/aws-sqs';\nimport { Construct } from 'constructs';\n\nexport class IngestStack extends cdk.Stack {\n  constructor(scope: Construct, id: string, props?: cdk.StackProps) {\n    super(scope, id, props);\n    const dlq = new sqs.Queue(this, 'IngestDLQ', { retentionPeriod: cdk.Duration.days(14) });\n    new sqs.Queue(this, 'IngestQueue', {\n      deadLetterQueue: { queue: dlq, maxReceiveCount: 3 },\n    });\n    new s3.Bucket(this, 'LandingBucket', {\n      blockPublicAccess: s3.BlockPublicAccess.BLOCK_ALL,\n      enforceSSL: true,\n      versioned: true,\n    });\n  }\n}",
      "AWS CDK（TypeScript）のL2コンストラクトで、DLQ付きSQSキューとSSL強制・パブリック遮断S3バケットを型安全に定義するスタック。",
      "AWS CDK TypeScript stack provisioning an SQS queue with DLQ and a hardened S3 bucket."
    ],
    "aws-sam": [
      "yaml",
      "AWSTemplateFormatVersion: '2010-09-09'\nTransform: AWS::Serverless-2016-10-31\nResources:\n  HealthFunction:\n    Type: AWS::Serverless::Function\n    Properties:\n      Runtime: python3.12\n      Handler: app.lambda_handler\n      CodeUri: src/\n      MemorySize: 256\n      Timeout: 10\n      Events:\n        GetHealth:\n          Type: HttpApi\n          Properties:\n            Path: /health\n            Method: GET",
      "AWS SAMテンプレートでLambda関数とHTTP APIエンドポイントを簡潔に宣言し、sam local start-api や sam deploy で実行できる構成。",
      "AWS SAM template declaring a Python 3.12 Lambda function wired to an HTTP API GET route."
    ],
    "azure-resource-group": [
      "bash",
      "# Create an Azure Resource Group in Japan East and deploy a Bicep template\naz group create --name rg-orders-prod --location japaneast --tags env=prod owner=platform\n\naz deployment group what-if \\\n  --resource-group rg-orders-prod \\\n  --template-file ./main.bicep \\\n  --parameters storageName=stordersprod2026\n\naz resource list --resource-group rg-orders-prod --output table",
      "Azure CLIでリソースグループを作成し、Bicepテンプレートの差分事前確認（what-if）と配下リソース一覧確認を行う手順。",
      "Creates an Azure Resource Group, previews a Bicep deployment with what-if, and lists resources."
    ],
    "azure-policy": [
      "json",
      "{\n  \"mode\": \"Indexed\",\n  \"policyRule\": {\n    \"if\": {\n      \"not\": {\n        \"field\": \"location\",\n        \"in\": [\"japaneast\", \"japanwest\"]\n      }\n    },\n    \"then\": {\n      \"effect\": \"deny\"\n    }\n  }\n}",
      "Azure Policyでリソースデプロイ先を東日本・西日本リージョンのみに制限し、データレジデンシー違反を自動拒否するルールJSON。",
      "Azure Policy rule denying resource deployments outside japaneast and japanwest."
    ],
    "azure-monitor-log-analytics": [
      "kql",
      "AppRequests\n| where TimeGenerated > ago(1h)\n| summarize\n    TotalReqs = count(),\n    Errors5xx = countif(toint(ResultCode) >= 500),\n    P95Ms     = percentile(DurationMs, 95)\n  by bin(TimeGenerated, 5m), AppRoleName\n| extend ErrorRatePct = round(100.0 * Errors5xx / TotalReqs, 2)\n| order by TimeGenerated desc",
      "Azure Monitor Log AnalyticsのKQLクエリで、直近1時間のサービス別5xxエラー率とp95レイテンシを5分単位で集計する例。",
      "Azure Log Analytics KQL query aggregating 5xx error rates and p95 latency in 5-minute bins."
    ],
    "azure-bicep": [
      "bicep",
      "param location string = resourceGroup().location\nparam storageName string\n\nresource st 'Microsoft.Storage/storageAccounts@2023-05-01' = {\n  name: storageName\n  location: location\n  sku: { name: 'Standard_ZRS' }\n  kind: 'StorageV2'\n  properties: {\n    minimumTlsVersion: 'TLS1_2'\n    supportsHttpsTrafficOnly: true\n    allowBlobPublicAccess: false\n    allowSharedKeyAccess: false\n  }\n}",
      "ZRS冗長・TLS 1.2強制・パブリックBlob遮断・共有キー無効化を満たすストレージアカウントを宣言するAzure Bicepテンプレート。",
      "Azure Bicep template provisioning a hardened ZRS storage account with TLS 1.2 and shared-key auth disabled."
    ],
    "azure-managed-identity": [
      "python",
      "from azure.identity import DefaultAzureCredential\nfrom azure.keyvault.secrets import SecretClient\n\ncredential = DefaultAzureCredential()\nclient = SecretClient(\n    vault_url=\"https://kv-orders-prod.vault.azure.net/\",\n    credential=credential,\n)\n\ndb_password = client.get_secret(\"orders-db-password\").value",
      "DefaultAzureCredentialでマネージドID認証を行い、資格情報をコードに持たずAzure Key Vaultからシークレットを取得するPython例。",
      "Passwordless Key Vault secret retrieval using DefaultAzureCredential and Managed Identity in Python."
    ],
    "azure-resource-locks": [
      "bash",
      "# Apply a CanNotDelete lock to the production core resource group\naz lock create \\\n  --name lock-prod-vnet-keep \\\n  --lock-type CanNotDelete \\\n  --resource-group rg-network-prod \\\n  --notes \"Prevent accidental deletion of Hub VNet and ExpressRoute\"\n\n# Inspect inherited locks on resources\naz lock list --resource-group rg-network-prod --output table",
      "本番ネットワークのリソースグループへCanNotDeleteロックを付与し、誤削除を防止するAzure CLI手順。",
      "Applies a CanNotDelete resource lock to a production resource group via Azure CLI."
    ],
    "azure-storage-sas": [
      "bash",
      "# Generate a short-lived User Delegation SAS signed by Microsoft Entra ID (no account key)\nEXPIRY=$(date -u -d '+1 hour' '+%Y-%m-%dT%H:%MZ')\n\naz storage blob generate-sas \\\n  --account-name stauditprod2026 \\\n  --container-name reports \\\n  --name q4-summary.pdf \\\n  --permissions r \\\n  --expiry \"$EXPIRY\" \\\n  --https-only \\\n  --auth-mode login \\\n  --as-user",
      "ストレージアカウントキーを使わずEntra ID認証で1時間限定の読み取り専用ユーザー委任SASを発行するAzure CLIコマンド。",
      "Issues a 1-hour read-only, HTTPS-only User Delegation SAS using Entra ID authentication."
    ],
    "azure-vnet-peering-udr": [
      "bash",
      "# Force all egress traffic from Spoke subnet through Hub Azure Firewall\naz network route-table create \\\n  --name rt-spoke-to-hubfw \\\n  --resource-group rg-network-prod \\\n  --location japaneast\n\naz network route-table route create \\\n  --resource-group rg-network-prod \\\n  --route-table-name rt-spoke-to-hubfw \\\n  --name default-to-azfw \\\n  --address-prefix 0.0.0.0/0 \\\n  --next-hop-type VirtualAppliance \\\n  --next-hop-ip-address 10.0.1.4",
      "スポークサブネットからの全送信トラフィック（0.0.0.0/0）をハブVNetのAzure Firewallへ強制転送するUDRルートテーブル定義。",
      "Creates an Azure UDR route table forcing default egress traffic through a Hub Azure Firewall."
    ],
    "azure-private-link": [
      "bash",
      "# Create a Private Endpoint for Azure SQL and link a Private DNS Zone\naz network private-endpoint create \\\n  --name pe-sql-orders \\\n  --resource-group rg-app-prod \\\n  --vnet-name vnet-spoke-app \\\n  --subnet snet-private-endpoints \\\n  --private-connection-resource-id \"$SQL_SERVER_ID\" \\\n  --group-id sqlServer \\\n  --connection-name conn-sql-orders\n\naz network private-dns zone create \\\n  --resource-group rg-network-prod \\\n  --name privatelink.database.windows.net",
      "Azure SQL Server向けプライベートエンドポイントと対応するプライベートDNSゾーンを作成し閉域接続を構築するCLI例。",
      "Provisions a Private Endpoint and Private DNS Zone for private connectivity to Azure SQL."
    ],
    "azure-key-vault-hsm": [
      "bash",
      "# Provision an RBAC-enabled Key Vault with Soft-Delete and Purge Protection\naz keyvault create \\\n  --name kv-fin-prod-2026 \\\n  --resource-group rg-sec-prod \\\n  --location japaneast \\\n  --sku premium \\\n  --enable-rbac-authorization true \\\n  --enable-purge-protection true \\\n  --retention-days 90 \\\n  --public-network-access Disabled",
      "Azure RBAC認可・90日論理削除・消去保護・パブリックアクセス遮断を有効化した本番Key Vault作成コマンド。",
      "Creates a hardened Premium Key Vault with RBAC authorization, purge protection, and disabled public access."
    ],
    "azure-container-apps": [
      "bash",
      "# Deploy a containerized AI backend with KEDA Service Bus scale-to-zero and managed identity\naz containerapp create \\\n  --name ca-doc-worker \\\n  --resource-group rg-ai-prod \\\n  --environment cae-ai-prod \\\n  --image acraiprod.azurecr.io/doc-worker:v2 \\\n  --registry-server acraiprod.azurecr.io \\\n  --registry-identity system \\\n  --min-replicas 0 --max-replicas 20 \\\n  --scale-rule-name sb-queue-rule \\\n  --scale-rule-type azure-servicebus \\\n  --scale-rule-metadata queueName=ingest-jobs messageCount=5",
      "ACRからのマネージドIDプルとService Busキュー長連動のゼロスケール（0〜20）を備えたAzure Container Appsデプロイ例。",
      "Deploys an Azure Container App with managed identity ACR pull and KEDA Service Bus scale-to-zero."
    ],
    "azure-functions": [
      "python",
      "import json, logging\nimport azure.functions as func\n\napp = func.FunctionApp()\n\n@app.service_bus_queue_trigger(\n    arg_name=\"msg\",\n    queue_name=\"orders-ingest\",\n    connection=\"ServiceBusConnection\",\n)\ndef process_order(msg: func.ServiceBusMessage) -> None:\n    payload = json.loads(msg.get_body().decode(\"utf-8\"))\n    logging.info(\"Processed order=%s session=%s\", payload[\"orderId\"], msg.session_id)",
      "Python v2プログラミングモデルでAzure Service Busキューをトリガー受信し、注文イベントを処理するAzure Functions実装例。",
      "Azure Functions Python v2 Service Bus queue trigger processing incoming order messages."
    ],
    "azure-api-management": [
      "xml",
      "<policies>\n  <inbound>\n    <base />\n    <validate-azure-ad-token tenant-id=\"{{entra-tenant-id}}\" failed-validation-httpcode=\"401\" />\n    <llm-token-limit counter-key=\"@(context.Subscription.Id)\"\n      tokens-per-minute=\"20000\" estimate-prompt-tokens=\"true\"\n      remaining-tokens-header-name=\"x-ratelimit-remaining-tokens\" />\n    <set-backend-service backend-id=\"foundry-pool\" />\n  </inbound>\n  <backend><base /></backend>\n  <outbound><base /></outbound>\n</policies>",
      "Azure API ManagementのAI GatewayでEntra JWT検証・サブスクリプション別TPMトークン制限・バックエンドプール転送を適用するXMLポリシー。",
      "APIM AI Gateway policy enforcing Entra JWT validation, per-subscription TPM limits, and backend pooling."
    ],
    "azure-database-postgresql": [
      "sql",
      "CREATE EXTENSION IF NOT EXISTS vector;\n\nCREATE TABLE product_chunks (\n  id         BIGSERIAL PRIMARY KEY,\n  tenant_id  TEXT NOT NULL,\n  in_stock   BOOLEAN NOT NULL DEFAULT TRUE,\n  content    TEXT NOT NULL,\n  embedding  vector(1536) NOT NULL\n);\n\nCREATE INDEX ON product_chunks USING hnsw (embedding vector_cosine_ops);\n\nSELECT id, content, 1 - (embedding <=> $1::vector) AS similarity\nFROM product_chunks\nWHERE tenant_id = 'acme' AND in_stock = TRUE\nORDER BY embedding <=> $1::vector\nLIMIT 5;",
      "Azure Database for PostgreSQLのpgvectorとHNSWインデックスで、テナント・在庫フィルタとコサイン類似度検索を単一SQLで実行する例。",
      "PostgreSQL pgvector schema with HNSW index combining relational filtering and cosine similarity search."
    ],
    "azure-cosmosdb-consistency": [
      "json",
      "{\n  \"indexingMode\": \"consistent\",\n  \"includedPaths\": [{ \"path\": \"/*\" }],\n  \"excludedPaths\": [{ \"path\": \"/embedding/*\" }],\n  \"vectorIndexes\": [\n    {\n      \"path\": \"/embedding\",\n      \"type\": \"diskANN\"\n    }\n  ]\n}",
      "Azure Cosmos DB for NoSQLで埋め込み配列を通常インデックスから除外しつつDiskANNベクトルインデックスを定義し、RU消費を抑えるポリシーJSON。",
      "Cosmos DB for NoSQL indexing policy configuring a DiskANN vector index while excluding raw embedding paths."
    ],
    "microsoft-sentinel": [
      "kql",
      "SigninLogs\n| where TimeGenerated > ago(24h) and ResultType == 0\n| where RiskLevelDuringSignIn in (\"high\", \"medium\")\n| join kind=inner (\n    AzureActivity\n    | where TimeGenerated > ago(24h)\n    | where OperationNameValue has \"Microsoft.KeyVault/vaults/write\"\n) on $left.UserPrincipalName == $right.Caller\n| project TimeGenerated, UserPrincipalName, IPAddress, RiskLevelDuringSignIn, ResourceGroup",
      "Microsoft SentinelのKQL分析ルール例。高リスクサインイン直後にKey Vault構成変更を行ったアカウントを横断相関検知する。",
      "Microsoft Sentinel KQL correlation query detecting Key Vault changes by users with risky Entra sign-ins."
    ],
    "microsoft-foundry": [
      "python",
      "from azure.identity import DefaultAzureCredential\nfrom azure.ai.projects import AIProjectClient\n\nproject = AIProjectClient(\n    endpoint=\"https://my-foundry.services.ai.azure.com/api/projects/support-bot\",\n    credential=DefaultAzureCredential(),\n)\n\nopenai_client = project.get_openai_client()\nresp = openai_client.responses.create(\n    model=\"gpt-4.1\",\n    input=\"社内規定に基づき出張精算の申請期限を簡潔に要約して\",\n    temperature=0.1,\n)\nprint(resp.output_text)",
      "Microsoft Foundry SDKとDefaultAzureCredential（シークレットレス認証）でプロジェクト配下のデプロイ済みモデルを呼び出すPython例。",
      "Calling a deployed model in Microsoft Foundry using AIProjectClient and passwordless Entra authentication."
    ],
    "azure-ai-search": [
      "python",
      "from azure.identity import DefaultAzureCredential\nfrom azure.search.documents import SearchClient\nfrom azure.search.documents.models import VectorizedQuery\n\nclient = SearchClient(\n    endpoint=\"https://srch-corp-rag.search.windows.net\",\n    index_name=\"policies-v2\",\n    credential=DefaultAzureCredential(),\n)\n\nresults = client.search(\n    search_text=\"エラーコード E4012 復旧手順\",\n    vector_queries=[VectorizedQuery(vector=query_vec, k_nearest_neighbors=20, fields=\"contentVector\")],\n    filter=\"allowedGroups/any(g: g eq 'grp-engineering')\",\n    query_type=\"semantic\",\n    semantic_configuration_name=\"default-semantic\",\n    top=5,\n)",
      "Azure AI SearchでBM25＋ベクトルハイブリッド検索、セマンティックランカー、およびグループACLによるセキュリティトリミングを同時実行するPython例。",
      "Azure AI Search hybrid + semantic reranking query with group-based ACL security trimming in Python."
    ],
    "gcp-iam-service-accounts": [
      "bash",
      "# Create a dedicated GCP Service Account and grant least-privilege BigQuery role\ngcloud iam service-accounts create etl-runner \\\n  --display-name=\"Daily ETL Runner\"\n\ngcloud projects add-iam-policy-binding my-prod-project \\\n  --member=\"serviceAccount:etl-runner@my-prod-project.iam.gserviceaccount.com\" \\\n  --role=\"roles/bigquery.jobUser\" \\\n  --condition=\"expression=request.time < timestamp('2027-01-01T00:00:00Z'),title=AnnualReview\"",
      "GCPサービスアカウントを作成し、期限付きIAM条件（CEL式）でBigQueryジョブ実行権限のみを付与するgcloudコマンド。",
      "Creates a GCP Service Account and binds a time-bound least-privilege IAM role via gcloud."
    ],
    "gcp-bigquery-architecture": [
      "sql",
      "CREATE TABLE analytics.events (\n  event_ts   TIMESTAMP NOT NULL,\n  tenant_id  STRING    NOT NULL,\n  event_type STRING    NOT NULL,\n  revenue    NUMERIC\n)\nPARTITION BY DATE(event_ts)\nCLUSTER BY tenant_id, event_type\nOPTIONS (\n  partition_expiration_days = 365,\n  require_partition_filter  = TRUE\n);",
      "日次パーティション＋クラスタリングに加え require_partition_filter=TRUE を設定し、全件スキャンによる高額課金を防ぐBigQuery DDL。",
      "BigQuery DDL with daily partitioning, clustering, expiration, and mandatory partition filtering."
    ],
    "ci-continuous-integration": [
      "yaml",
      "# .github/workflows/ci.yml\nname: CI\non:\n  pull_request:\n  push:\n    branches: [main]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run lint\n      - run: npm test -- --ci",
      "PR・mainプッシュごとに依存関係キャッシュ付きで npm ci・lint・自動テストを実行するGitHub Actions CIワークフロー。",
      "GitHub Actions CI workflow installing cached dependencies, linting, and running tests on PRs."
    ],
    "cd-continuous-delivery-deployment": [
      "yaml",
      "# .github/workflows/cd.yml\nname: Deploy Production\non:\n  push:\n    tags: [\"v*\"]\npermissions:\n  id-token: write\n  contents: read\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    steps:\n      - uses: actions/checkout@v4\n      - uses: aws-actions/configure-aws-credentials@v4\n        with:\n          role-to-assume: arn:aws:iam::123456789012:role/github-cd-role\n          aws-region: ap-northeast-1\n      - run: aws ecs update-service --cluster prod --service api --force-new-deployment",
      "タグプッシュを起点にOIDC認証とproduction承認ゲート（environment）を経てECSへ自動デプロイするCDパイプライン。",
      "GitHub Actions CD pipeline using OIDC federation and a protected production environment."
    ],
    "git-branching": [
      "bash",
      "# Create and switch to a new feature branch from up-to-date main\ngit fetch origin\ngit switch -c feat/add-rate-limit origin/main\n\n# Commit, push, and set upstream tracking\ngit commit -am \"feat: add API rate limiting\"\ngit push -u origin feat/add-rate-limit\n\n# Delete local branch safely after merge\ngit switch main && git pull --ff-only && git branch -d feat/add-rate-limit",
      "git switchによるモダンなブランチ作成・リモート追跡プッシュ・マージ後の安全なローカルブランチ削除までの一連手順。",
      "Creates a feature branch with git switch, pushes with upstream tracking, and cleans up post-merge."
    ],
    "git-merge-vs-rebase": [
      "bash",
      "# Option A: Preserve branch history with an explicit merge commit\ngit switch main\ngit merge --no-ff feat/payment\n\n# Option B: Replay feature commits linearly on top of latest main (before sharing)\ngit switch feat/payment\ngit fetch origin && git rebase origin/main\ngit log --graph --oneline --decorate -n 10",
      "分岐履歴を残す git merge --no-ff と、直線的な履歴へ整理する git rebase の違いを git log --graph で確認するコマンド。",
      "Compares --no-ff merge commits against linear git rebase and visualizes the graph."
    ],
    "git-cherry-pick": [
      "bash",
      "# Apply a single bugfix commit from main onto the release/2.1 branch\ngit switch release/2.1\ngit cherry-pick -x a1b2c3d4\n\n# If conflicts occur, resolve files then run:\n# git add . && git cherry-pick --continue",
      "別ブランチの特定修正コミットだけを release ブランチへ取り込み、-x オプションで元コミットハッシュを履歴に記録する手順。",
      "Cherry-picks a hotfix commit onto a release branch with -x provenance tracking."
    ],
    "git-stash": [
      "bash",
      "# Stash tracked + untracked (-u) changes with a descriptive message\ngit stash push -u -m \"wip: refactor auth middleware\"\n\n# Inspect stashed entries and preview diff before restoring\ngit stash list\ngit stash show -p stash@{0}\n\n# Re-apply and remove from stash stack\ngit stash pop stash@{0}",
      "未追跡ファイルも含めて作業途中を退避（-u -m）し、一覧と差分を確認してから pop で復帰するGitスタッシュ運用。",
      "Stashes tracked and untracked work with a message, inspects its diff, and restores it."
    ],
    "git-bisect": [
      "bash",
      "# Automatically find the exact commit that broke tests using binary search\ngit bisect start HEAD v2.4.0\ngit bisect run npm test\n\n# After bisect identifies the first bad commit, return to original HEAD\ngit bisect reset",
      "正常タグ v2.4.0 から現在HEADまでの間を二分探索し、npm testの終了コードでリグレッション原因コミットを自動特定する手順。",
      "Automates binary search for a regression-introducing commit with git bisect run."
    ],
    "git-hooks": [
      "bash",
      "# .git/hooks/pre-commit (chmod +x .git/hooks/pre-commit)\n#!/usr/bin/env bash\nset -euo pipefail\n\nSTAGED=$(git diff --cached --name-only --diff-filter=ACM)\n[ -z \"$STAGED\" ] && exit 0\n\n# Block accidental commits of AWS access keys or private keys\nif git diff --cached | grep -E 'AKIA[0-9A-Z]{16}|BEGIN (RSA|EC|OPENSSH) PRIVATE KEY'; then\n  echo \"ERROR: Potential secret detected in staged changes!\" >&2\n  exit 1\nfi",
      "コミット直前にステージ差分を検査し、AWSアクセスキーや秘密鍵の誤コミットをローカルで即座にブロックするpre-commitフック。",
      "Executable Git pre-commit hook blocking staged AWS keys or private keys before commit."
    ],
    "git-submodule": [
      "bash",
      "# Pin an external repository at a specific commit under libs/shared-proto\ngit submodule add https://github.com/org/shared-proto.git libs/shared-proto\ngit commit -m \"chore: add shared-proto submodule\"\n\n# Clone a repo including all nested submodules\ngit clone --recurse-submodules https://github.com/org/app.git\n\n# Update submodule to latest upstream commit on its tracked branch\ngit submodule update --remote --merge",
      "外部リポジトリを特定コミット固定で取り込む git submodule の追加・再帰クローン・追従更新コマンド。",
      "Adds, recursively clones, and updates a Git submodule pinned to an exact commit."
    ],
    "container": [
      "bash",
      "# Run a hardened container: non-root, read-only rootfs, all Linux capabilities dropped\ndocker run -d --name orders-api \\\n  -p 127.0.0.1:8080:8080 \\\n  --read-only --tmpfs /tmp:rw,noexec,nosuid \\\n  --cap-drop ALL --security-opt no-new-privileges:true \\\n  --memory 256m --cpus 0.5 \\\n  ghcr.io/org/orders-api:1.4.2",
      "読み取り専用ルートFS・全Capability削除・メモリ/CPU制限を付与して安全にコンテナを起動する docker run コマンド。",
      "Runs a hardened Docker container with read-only rootfs, dropped capabilities, and resource caps."
    ],
    "dockerfile": [
      "dockerfile",
      "FROM node:22-alpine\nWORKDIR /app\n\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev && npm cache clean --force\n\nCOPY src/ ./src/\nUSER node\nEXPOSE 8080\n\nHEALTHCHECK --interval=30s --timeout=3s --retries=3 \\\n  CMD wget -qO- http://127.0.0.1:8080/health || exit 1\n\nCMD [\"node\", \"src/server.js\"]",
      "依存定義を先にコピーしてキャッシュ効率を高め、非rootユーザー（USER node）とHEALTHCHECKを備えた本番向けNode.js Dockerfile。",
      "Production Node.js Dockerfile with dependency caching, non-root user, and HEALTHCHECK."
    ],
    "multi-stage-build": [
      "dockerfile",
      "# Stage 1: Compile static Go binary with full toolchain\nFROM golang:1.23-alpine AS builder\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags=\"-s -w\" -o /out/server ./cmd/server\n\n# Stage 2: Minimal runtime image (~10 MB, no shell or compiler)\nFROM gcr.io/distroless/static-debian12:nonroot\nCOPY --from=builder /out/server /server\nEXPOSE 8080\nENTRYPOINT [\"/server\"]",
      "Goビルド環境（builderステージ）と実行環境（Distroless）を分離し、数百MBのイメージを約10MBかつシェル無しの高セキュリティ構成へ削減する例。",
      "Multi-stage Go Dockerfile producing a ~10 MB static binary inside a nonroot Distroless image."
    ],
    "container-layer-cache": [
      "dockerfile",
      "# syntax=docker/dockerfile:1.7\nFROM python:3.12-slim\nWORKDIR /app\n\nCOPY requirements.txt .\n# Persist pip download cache across builds via BuildKit cache mount\nRUN --mount=type=cache,target=/root/.cache/pip \\\n    pip install -r requirements.txt\n\nCOPY . .\nCMD [\"uvicorn\", \"app.main:app\", \"--host\", \"0.0.0.0\", \"--port\", \"8000\"]",
      "BuildKitの --mount=type=cache と依存ファイル先行COPYを組み合わせ、ソース変更時の再ビルドを数秒に短縮するDockerfile。",
      "Uses BuildKit cache mounts and dependency-first layering to dramatically speed up rebuilds."
    ],
    "docker-compose": [
      "yaml",
      "# compose.yaml\nservices:\n  api:\n    build: .\n    ports: [\"8080:8080\"]\n    environment:\n      DATABASE_URL: postgres://app:secret@db:5432/appdb\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_USER: app\n      POSTGRES_PASSWORD: secret\n      POSTGRES_DB: appdb\n    volumes: [\"pgdata:/var/lib/postgresql/data\"]\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U app -d appdb\"]\n      interval: 5s\n      retries: 5\nvolumes:\n  pgdata:",
      "PostgreSQLのヘルスチェック通過（service_healthy）を待ってからAPIコンテナを起動し、名前付きボリュームでデータを永続化するcompose.yaml。",
      "Docker Compose stack gating API startup on PostgreSQL readiness with persistent named volume."
    ],
    "docker-volume": [
      "bash",
      "# Create a named volume and mount it into PostgreSQL\ndocker volume create pgdata\ndocker run -d --name pg -v pgdata:/var/lib/postgresql/data -e POSTGRES_PASSWORD=secret postgres:16\n\n# Back up named volume contents to a compressed tar archive on the host\ndocker run --rm -v pgdata:/src:ro -v \"$PWD\":/backup alpine \\\n  tar czf /backup/pgdata-backup.tar.gz -C /src .",
      "名前付きDockerボリュームの作成・マウントと、使い捨てAlpineコンテナ経由で中身をtar.gzバックアップする実務コマンド。",
      "Creates a Docker named volume, mounts it, and archives its contents via an ephemeral container."
    ],
    "docker-network": [
      "bash",
      "# Create a user-defined bridge network (enables automatic container DNS)\ndocker network create --driver bridge --subnet 172.28.0.0/16 app-net\n\ndocker run -d --name redis --network app-net redis:7-alpine\ndocker run --rm --network app-net redis:7-alpine redis-cli -h redis ping\n# -> PONG (resolved by container name 'redis')",
      "ユーザー定義ブリッジネットワークを作成し、IPハードコード不要の組み込みDNS名（redis）によるコンテナ間通信を検証する手順。",
      "Creates a user-defined Docker bridge network and verifies automatic container DNS resolution."
    ],
    "k8s-pod": [
      "yaml",
      "apiVersion: v1\nkind: Pod\nmetadata:\n  name: api-debug\n  labels: { app: orders-api }\nspec:\n  securityContext:\n    runAsNonRoot: true\n    runAsUser: 1000\n    seccompProfile: { type: RuntimeDefault }\n  containers:\n    - name: app\n      image: ghcr.io/org/orders-api:1.4.2\n      ports: [{ containerPort: 8080 }]\n      securityContext:\n        allowPrivilegeEscalation: false\n        readOnlyRootFilesystem: true\n        capabilities: { drop: [\"ALL\"] }",
      "Restricted Pod Security Standardに準拠した、非root・seccomp有効・Capability全削除のKubernetes Podマニフェスト。",
      "Hardened Kubernetes Pod manifest compliant with the Restricted Pod Security Standard."
    ],
    "k8s-deployment": [
      "yaml",
      "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: orders-api\nspec:\n  replicas: 3\n  revisionHistoryLimit: 5\n  strategy:\n    type: RollingUpdate\n    rollingUpdate: { maxUnavailable: 0, maxSurge: 1 }\n  selector:\n    matchLabels: { app: orders-api }\n  template:\n    metadata:\n      labels: { app: orders-api }\n    spec:\n      containers:\n        - name: api\n          image: ghcr.io/org/orders-api:1.4.2\n          ports: [{ containerPort: 8080 }]",
      "3レプリカと maxUnavailable: 0 / maxSurge: 1 の無停止ローリング更新戦略を備えたKubernetes Deploymentマニフェスト。",
      "Kubernetes Deployment manifest with 3 replicas and zero-downtime RollingUpdate settings."
    ],
    "k8s-service": [
      "yaml",
      "apiVersion: v1\nkind: Service\nmetadata:\n  name: orders-api\nspec:\n  type: ClusterIP\n  selector:\n    app: orders-api\n  ports:\n    - name: http\n      protocol: TCP\n      port: 80\n      targetPort: 8080",
      "ラベル app: orders-api を持つPod群へクラスタ内部DNS（orders-api.default.svc.cluster.local:80）から負荷分散するClusterIP Service。",
      "Kubernetes ClusterIP Service exposing port 80 and routing to port 8080 on matching Pods."
    ],
    "k8s-ingress": [
      "yaml",
      "apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: public-api\nspec:\n  ingressClassName: nginx\n  tls:\n    - hosts: [api.example.com]\n      secretName: api-example-tls\n  rules:\n    - host: api.example.com\n      http:\n        paths:\n          - path: /orders\n            pathType: Prefix\n            backend:\n              service: { name: orders-api, port: { number: 80 } }",
      "TLS終端とホスト・パスベース（api.example.com/orders）ルーティングを定義したKubernetes Ingress（networking.k8s.io/v1）YAML。",
      "Kubernetes Ingress manifest configuring TLS termination and path-based routing to a Service."
    ],
    "k8s-configmap": [
      "yaml",
      "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: app-config\ndata:\n  LOG_LEVEL: \"info\"\n  FEATURE_FLAGS: \"checkout_v2=true\"\n  nginx.conf: |\n    server { listen 8080; location /health { return 200 \"ok\"; } }\n---\n# Reference in Pod spec via envFrom: [{ configMapRef: { name: app-config } }]",
      "環境変数用のキー値ペアと設定ファイル全文（nginx.conf）を1つのConfigMapで管理し、コンテナイメージと設定を分離するYAML。",
      "Kubernetes ConfigMap storing both key-value settings and an embedded configuration file."
    ],
    "k8s-secret": [
      "bash",
      "# Create an Opaque Secret without committing plaintext to Git\nkubectl create secret generic db-credentials \\\n  --from-literal=username=appuser \\\n  --from-literal=password='S3curePass!' \\\n  --namespace prod\n\n# Inspect Secret keys safely without printing raw values\nkubectl describe secret db-credentials -n prod",
      "平文パスワードをマニフェストへ直書きせず kubectl create secret で登録し、値を見せずにキー構成を確認する手順。",
      "Creates an Opaque Kubernetes Secret via kubectl and inspects its keys without exposing values."
    ],
    "k8s-namespace": [
      "bash",
      "# Create an isolated Namespace with Restricted Pod Security enforcement\nkubectl create namespace payments\nkubectl label namespace payments \\\n  pod-security.kubernetes.io/enforce=restricted \\\n  pod-security.kubernetes.io/warn=restricted\n\n# Set payments as the active namespace for subsequent kubectl commands\nkubectl config set-context --current --namespace=payments",
      "payments Namespaceを作成してPod Security Admission（restricted）を適用し、現在のkubectlコンテキストのデフォルト名前空間へ切替える手順。",
      "Creates a Namespace with Restricted Pod Security labels and sets it as the active context."
    ],
    "k8s-persistent-volume": [
      "yaml",
      "apiVersion: v1\nkind: PersistentVolumeClaim\nmetadata:\n  name: postgres-data-pvc\nspec:\n  accessModes: [\"ReadWriteOnce\"]\n  storageClassName: gp3-encrypted\n  resources:\n    requests:\n      storage: 50Gi",
      "StorageClass gp3-encrypted から50Giの永続ボリュームを動的プロビジョニング要求するPersistentVolumeClaimマニフェスト。",
      "Kubernetes PersistentVolumeClaim requesting a 50Gi dynamically provisioned ReadWriteOnce volume."
    ],
    "k8s-storageclass": [
      "yaml",
      "apiVersion: storage.k8s.io/v1\nkind: StorageClass\nmetadata:\n  name: gp3-encrypted\nprovisioner: ebs.csi.aws.com\nvolumeBindingMode: WaitForFirstConsumer\nallowVolumeExpansion: true\nreclaimPolicy: Retain\nparameters:\n  type: gp3\n  encrypted: \"true\"",
      "Pod配置先AZ確定までボリューム作成を待つWaitForFirstConsumer、オンライン拡張許可、Retain保護を備えたCSI StorageClass定義。",
      "AWS EBS CSI StorageClass with WaitForFirstConsumer binding, encryption, expansion, and Retain policy."
    ],
    "k8s-statefulset": [
      "yaml",
      "apiVersion: apps/v1\nkind: StatefulSet\nmetadata:\n  name: pg-cluster\nspec:\n  serviceName: pg-headless\n  replicas: 3\n  selector:\n    matchLabels: { app: pg-cluster }\n  template:\n    metadata:\n      labels: { app: pg-cluster }\n    spec:\n      containers:\n        - name: postgres\n          image: postgres:16-alpine\n          volumeMounts: [{ name: data, mountPath: /var/lib/postgresql/data }]\n  volumeClaimTemplates:\n    - metadata: { name: data }\n      spec:\n        accessModes: [\"ReadWriteOnce\"]\n        resources: { requests: { storage: 20Gi } }",
      "固定Pod名（pg-cluster-0, 1, 2）とPodごとの専用PVC（volumeClaimTemplates）を保証するステートフルワークロード向けStatefulSet。",
      "Kubernetes StatefulSet assigning stable network identities and per-replica PVCs."
    ],
    "k8s-daemonset": [
      "yaml",
      "apiVersion: apps/v1\nkind: DaemonSet\nmetadata:\n  name: node-exporter\n  namespace: monitoring\nspec:\n  selector:\n    matchLabels: { app: node-exporter }\n  template:\n    metadata:\n      labels: { app: node-exporter }\n    spec:\n      hostPID: true\n      tolerations:\n        - operator: Exists\n      containers:\n        - name: node-exporter\n          image: prom/node-exporter:v1.8.2\n          ports: [{ containerPort: 9100 }]",
      "コントロールプレーン含む全ノードへ1PodずつPrometheus node-exporterを自動配置するDaemonSetマニフェスト。",
      "Kubernetes DaemonSet deploying Prometheus node-exporter on every node including tainted ones."
    ],
    "k8s-job-cronjob": [
      "yaml",
      "apiVersion: batch/v1\nkind: CronJob\nmetadata:\n  name: nightly-db-vacuum\nspec:\n  schedule: \"0 3 * * *\"\n  timeZone: \"Asia/Tokyo\"\n  concurrencyPolicy: Forbid\n  successfulJobsHistoryLimit: 3\n  jobTemplate:\n    spec:\n      backoffLimit: 2\n      activeDeadlineSeconds: 1800\n      template:\n        spec:\n          restartPolicy: OnFailure\n          containers:\n            - name: vacuum\n              image: postgres:16-alpine\n              command: [\"psql\", \"-c\", \"VACUUM ANALYZE;\"]",
      "毎日午前3時（Asia/Tokyo）に多重起動を禁止（Forbid）してDBメンテナンスを実行するKubernetes CronJob定義。",
      "Kubernetes CronJob running nightly database maintenance with Forbid concurrency and timeouts."
    ],
    "kubectl": [
      "bash",
      "# Inspect pods across all namespaces, recent events, and live container logs\nkubectl get pods -A -o wide\nkubectl get events --sort-by='.lastTimestamp' -n prod | tail -n 15\nkubectl logs -n prod deploy/orders-api --since=10m -f\n\n# Track rollout progress and undo immediately if unhealthy\nkubectl rollout status deploy/orders-api -n prod\nkubectl rollout undo deploy/orders-api -n prod",
      "障害調査とリリース運用で頻出するkubectlコマンド群（全Pod一覧・時系列イベント・ログ追跡・ロールアウト監視と切り戻し）。",
      "Essential kubectl operational commands for inspecting pods, events, logs, and rollouts."
    ],
    "terraform-plan-apply": [
      "hcl",
      "# main.tf\nterraform {\n  required_version = \">= 1.8.0\"\n  required_providers {\n    aws = { source = \"hashicorp/aws\", version = \"~> 5.60\" }\n  }\n}\n\nprovider \"aws\" { region = \"ap-northeast-1\" }\n\nresource \"aws_s3_bucket\" \"artifacts\" {\n  bucket_prefix = \"ci-artifacts-\"\n}\n\noutput \"bucket_name\" { value = aws_s3_bucket.artifacts.bucket }\n\n# CLI workflow:\n# terraform init && terraform plan -out=tfplan && terraform apply tfplan",
      "プロバイダバージョン固定・リソース定義・output出力と、planファイル固定で安全に反映するterraform init/plan/apply手順。",
      "Terraform HCL configuration with pinned provider version and saved plan apply workflow."
    ],
    "terraform-module": [
      "hcl",
      "module \"vpc\" {\n  source  = \"terraform-aws-modules/vpc/aws\"\n  version = \"~> 5.13\"\n\n  name = \"prod-vpc\"\n  cidr = \"10.0.0.0/16\"\n  azs  = [\"ap-northeast-1a\", \"ap-northeast-1c\"]\n\n  private_subnets    = [\"10.0.1.0/24\", \"10.0.2.0/24\"]\n  public_subnets     = [\"10.0.101.0/24\", \"10.0.102.0/24\"]\n  enable_nat_gateway = true\n  single_nat_gateway = false\n}\n\noutput \"private_subnet_ids\" { value = module.vpc.private_subnets }",
      "再利用可能なTerraformレジストリモジュールをバージョン指定で呼び出し、マルチAZ構成のVPCと出力値を参照するHCL。",
      "Invokes a version-pinned Terraform VPC module and re-exports its private subnet IDs."
    ],
    "terraform-backend-state-locking": [
      "hcl",
      "terraform {\n  backend \"s3\" {\n    bucket       = \"corp-tfstate-prod\"\n    key          = \"network/vpc/terraform.tfstate\"\n    region       = \"ap-northeast-1\"\n    encrypt      = true\n    use_lockfile = true # S3 native state locking (Terraform >= 1.10)\n  }\n}",
      "Terraformステートを暗号化S3リモートバックエンドへ保管し、チーム同時applyによる破損をステートロックで防ぐ設定。",
      "Configures an encrypted S3 remote backend with native state locking in Terraform."
    ],
    "terraform-workspaces": [
      "bash",
      "# Create and switch isolated state workspaces for staging and production\nterraform workspace new staging\nterraform workspace new prod\nterraform workspace select staging\n\n# Reference workspace name in HCL:\n# instance_type = terraform.workspace == \"prod\" ? \"m7g.large\" : \"t4g.small\"\nterraform plan",
      "同一HCLコードから環境別の独立ステートを管理するTerraform Workspacesの作成・切替と、terraform.workspace参照例。",
      "Creates and switches Terraform workspaces to isolate staging and production state."
    ],
    "terraform-import-moved-blocks": [
      "hcl",
      "# Declaratively import an existing AWS resource into Terraform state (v1.5+)\nimport {\n  to = aws_s3_bucket.legacy_logs\n  id = \"corp-legacy-logs-2024\"\n}\n\n# Refactor resource address without destroying & recreating the real object\nmoved {\n  from = aws_security_group.web\n  to   = module.network.aws_security_group.web\n}",
      "既存クラウド資源をコード管理下へ取り込む import ブロックと、リソース名変更時の再作成を防ぐ moved ブロックの宣言的HCL。",
      "Uses Terraform declarative import and moved blocks for safe adoption and zero-downtime refactoring."
    ],
    "terraform-dynamic-blocks": [
      "hcl",
      "variable \"ingress_ports\" {\n  type    = list(number)\n  default = [80, 443]\n}\n\nresource \"aws_security_group\" \"web\" {\n  name   = \"web-sg\"\n  vpc_id = var.vpc_id\n\n  dynamic \"ingress\" {\n    for_each = var.ingress_ports\n    content {\n      from_port   = ingress.value\n      to_port     = ingress.value\n      protocol    = \"tcp\"\n      cidr_blocks = [\"0.0.0.0/0\"]\n    }\n  }\n}",
      "リスト変数 var.ingress_ports に応じて複数の ingress ネストブロックをDRYに自動展開するTerraform dynamicブロック例。",
      "Generates repeated security group ingress rules from a list variable using a Terraform dynamic block."
    ],
    "terraform-data-sources": [
      "hcl",
      "data \"aws_caller_identity\" \"current\" {}\n\ndata \"aws_ami\" \"al2023\" {\n  most_recent = true\n  owners      = [\"amazon\"]\n  filter {\n    name   = \"name\"\n    values = [\"al2023-ami-2023.*-arm64\"]\n  }\n}\n\nresource \"aws_instance\" \"app\" {\n  ami           = data.aws_ami.al2023.id\n  instance_type = \"t4g.small\"\n}",
      "最新のAmazon Linux 2023 ARM64 AMI IDと実行アカウントIDをハードコードせず動的照会するTerraform Data Source例。",
      "Dynamically looks up the latest Amazon Linux 2023 AMI and AWS account via Terraform data sources."
    ],
    "packer-image-builder": [
      "hcl",
      "# app.pkr.hcl — build an immutable hardened AWS AMI\npacker {\n  required_plugins {\n    amazon = { version = \">= 1.3.0\", source = \"github.com/hashicorp/amazon\" }\n  }\n}\n\nsource \"amazon-ebs\" \"ubuntu\" {\n  region        = \"ap-northeast-1\"\n  instance_type = \"t3.micro\"\n  source_ami    = \"ami-0123456789abcdef0\"\n  ssh_username  = \"ubuntu\"\n  ami_name      = \"orders-app-{{timestamp}}\"\n}\n\nbuild {\n  sources = [\"source.amazon-ebs.ubuntu\"]\n  provisioner \"shell\" {\n    inline = [\"sudo apt-get update\", \"sudo apt-get install -y nginx fail2ban\"]\n  }\n}",
      "HashiCorp PackerのHCL2テンプレートで、起動前にNginxとfail2banを焼き込んだイミュータブルAMIを自動ビルドする例。",
      "Packer HCL2 template building a pre-baked immutable AWS AMI with a shell provisioner."
    ],
    "ansible-playbook-inventory-role": [
      "yaml",
      "# deploy-nginx.yml — idempotent Ansible Playbook with handler\n- name: Configure web servers\n  hosts: webservers\n  become: true\n  tasks:\n    - name: Install nginx package\n      ansible.builtin.apt:\n        name: nginx\n        state: present\n        update_cache: true\n\n    - name: Deploy virtual host config\n      ansible.builtin.template:\n        src: templates/site.conf.j2\n        dest: /etc/nginx/sites-enabled/default\n        mode: \"0644\"\n      notify: Reload nginx\n\n  handlers:\n    - name: Reload nginx\n      ansible.builtin.service:\n        name: nginx\n        state: reloaded",
      "べき等なapt/templateモジュールでNginxを設定し、設定ファイルに変更があった時だけhandlerでリロードするAnsible Playbook。",
      "Idempotent Ansible Playbook installing Nginx and triggering a reload handler only on config change."
    ],
    "helm-chart": [
      "yaml",
      "# templates/deployment.yaml (Helm Go template snippet)\napiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: {{ include \"app.fullname\" . }}\nspec:\n  replicas: {{ .Values.replicaCount }}\n  template:\n    spec:\n      containers:\n        - name: {{ .Chart.Name }}\n          image: \"{{ .Values.image.repository }}:{{ .Values.image.tag | default .Chart.AppVersion }}\"\n\n# Install or upgrade atomically (auto-rollback on failure):\n# helm upgrade --install orders ./charts/orders -f values-prod.yaml --atomic --timeout 5m",
      "HelmチャートのGoテンプレート定義と、失敗時に自動ロールバックする --atomic 付き helm upgrade --install 実行例。",
      "Helm chart Deployment template paired with an atomic helm upgrade --install command."
    ],
    "kustomize": [
      "yaml",
      "# overlays/prod/kustomization.yaml\napiVersion: kustomize.config.k8s.io/v1beta1\nkind: Kustomization\nnamespace: prod\nresources:\n  - ../../base\nimages:\n  - name: ghcr.io/org/orders-api\n    newTag: 1.4.2\nreplicas:\n  - name: orders-api\n    count: 5\nconfigMapGenerator:\n  - name: app-env\n    literals: [\"LOG_LEVEL=warn\"]\n\n# Render and apply without templates: kubectl apply -k overlays/prod",
      "テンプレート構文を使わずbaseマニフェストへ本番固有のイメージタグ・レプリカ数・ConfigMapを合成するKustomizeオーバーレイ。",
      "Kustomize production overlay overriding image tag, replicas, and generated ConfigMap over base YAML."
    ],
    "argocd-flux": [
      "yaml",
      "apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata:\n  name: orders-prod\n  namespace: argocd\nspec:\n  project: default\n  source:\n    repoURL: https://github.com/org/gitops-manifests.git\n    targetRevision: main\n    path: apps/orders/overlays/prod\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: prod\n  syncPolicy:\n    automated:\n      prune: true\n      selfHeal: true",
      "Gitリポジトリを唯一の真実（SSOT）とし、手動変更の自動修復（selfHeal）と不要リソース自動削除（prune）を行うArgo CD定義。",
      "Argo CD Application manifest enabling automated GitOps sync with prune and selfHeal."
    ],
    "k8s-crd": [
      "yaml",
      "apiVersion: apiextensions.k8s.io/v1\nkind: CustomResourceDefinition\nmetadata:\n  name: backups.ops.example.com\nspec:\n  group: ops.example.com\n  scope: Namespaced\n  names:\n    plural: backups\n    singular: backup\n    kind: Backup\n  versions:\n    - name: v1alpha1\n      served: true\n      storage: true\n      schema:\n        openAPIV3Schema:\n          type: object\n          properties:\n            spec:\n              type: object\n              required: [targetDb, retentionDays]\n              properties:\n                targetDb: { type: string }\n                retentionDays: { type: integer, minimum: 1, maximum: 365 }",
      "OpenAPI v3スキーマ検証付きの独自リソース（Backup）をKubernetes APIへ拡張登録するCRDマニフェスト。",
      "Kubernetes CustomResourceDefinition adding a validated Backup custom resource to the API."
    ],
    "k8s-hpa": [
      "yaml",
      "apiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: orders-api-hpa\nspec:\n  scaleTargetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: orders-api\n  minReplicas: 2\n  maxReplicas: 12\n  metrics:\n    - type: Resource\n      resource:\n        name: cpu\n        target:\n          type: Utilization\n          averageUtilization: 70",
      "平均CPU使用率70%を目標にPod数を2〜12の間で自動増減させるHorizontalPodAutoscaler（autoscaling/v2）定義。",
      "Kubernetes HPA v2 scaling a Deployment between 2 and 12 replicas at 70% CPU utilization."
    ],
    "pod-disruption-budget": [
      "yaml",
      "apiVersion: policy/v1\nkind: PodDisruptionBudget\nmetadata:\n  name: orders-api-pdb\nspec:\n  minAvailable: 2\n  selector:\n    matchLabels:\n      app: orders-api",
      "ノードメンテナンス（kubectl drain）やクラスタ更新中でも最低2Podの稼働を保証し、計画停止時のサービス断を防ぐPDBマニフェスト。",
      "PodDisruptionBudget ensuring at least 2 replicas stay available during voluntary node drains."
    ],
    "k8s-requests-limits": [
      "yaml",
      "# Container resource requests (scheduling guarantee) & limits (cgroup cap)\ncontainers:\n  - name: orders-api\n    image: ghcr.io/org/orders-api:1.4.2\n    resources:\n      requests:\n        cpu: \"250m\"\n        memory: \"256Mi\"\n      limits:\n        cpu: \"1000m\"\n        memory: \"512Mi\"",
      "スケジューリング保証値（requests）とcgroup上限値（limits）を明示し、ノイジーネイバー問題や意図しないOOMKillを抑制する設定。",
      "Kubernetes container CPU/memory requests and limits defining scheduling guarantees and cgroup caps."
    ],
    "limitrange-resourcequota": [
      "yaml",
      "apiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: team-a-quota\n  namespace: team-a\nspec:\n  hard:\n    requests.cpu: \"8\"\n    requests.memory: 16Gi\n    limits.memory: 32Gi\n    pods: \"40\"\n---\napiVersion: v1\nkind: LimitRange\nmetadata:\n  name: default-container-limits\n  namespace: team-a\nspec:\n  limits:\n    - type: Container\n      defaultRequest: { cpu: \"100m\", memory: \"128Mi\" }\n      default:        { cpu: \"500m\", memory: \"512Mi\" }",
      "Namespace全体の合計リソース上限（ResourceQuota）と、未指定コンテナへの自動デフォルト値付与（LimitRange）の併用構成。",
      "Combines a Namespace ResourceQuota with a LimitRange providing default container requests/limits."
    ],
    "taint-toleration": [
      "yaml",
      "# 1. Taint GPU nodes so general workloads are not scheduled there:\n# kubectl taint nodes gpu-node-1 workload=gpu:NoSchedule\n\n# 2. Add matching Toleration on ML inference Pod:\napiVersion: v1\nkind: Pod\nmetadata:\n  name: llm-worker\nspec:\n  tolerations:\n    - key: \"workload\"\n      operator: \"Equal\"\n      value: \"gpu\"\n      effect: \"NoSchedule\"\n  containers:\n    - name: worker\n      image: ghcr.io/org/inference:latest",
      "専用GPUノードへNoSchedule Taintを付与し、対応するTolerationを持つ推論Podだけを配置許可する運用パターン。",
      "Taints a GPU node with NoSchedule and grants a matching Toleration to an inference Pod."
    ],
    "node-affinity-anti-affinity": [
      "yaml",
      "spec:\n  affinity:\n    podAntiAffinity:\n      preferredDuringSchedulingIgnoredDuringExecution:\n        - weight: 100\n          podAffinityTerm:\n            labelSelector:\n              matchLabels: { app: orders-api }\n            topologyKey: topology.kubernetes.io/zone",
      "同一アプリのレプリカを異なるアベイラビリティゾーンへ分散配置し、単一AZ障害に対する耐性を高めるPod Anti-Affinity設定。",
      "Uses Kubernetes Pod Anti-Affinity to spread application replicas across availability zones."
    ],
    "pod-topology-spread-constraints": [
      "yaml",
      "spec:\n  topologySpreadConstraints:\n    - maxSkew: 1\n      topologyKey: topology.kubernetes.io/zone\n      whenUnsatisfiable: DoNotSchedule\n      labelSelector:\n        matchLabels: { app: orders-api }",
      "ゾーン間のPod数偏りを最大1（maxSkew: 1）以内に厳密制御するPod Topology Spread Constraints設定。",
      "Enforces even Pod distribution across availability zones with maxSkew: 1."
    ],
    "init-container": [
      "yaml",
      "spec:\n  initContainers:\n    - name: wait-for-postgres\n      image: postgres:16-alpine\n      command:\n        - sh\n        - -c\n        - until pg_isready -h postgres.prod.svc -p 5432; do sleep 2; done\n  containers:\n    - name: orders-api\n      image: ghcr.io/org/orders-api:1.4.2",
      "メインコンテナ起動前にDBの疎通準備完了（pg_isready）を待機するInitコンテナの標準的な実装パターン。",
      "Uses an Init Container to wait for PostgreSQL readiness before starting the main application container."
    ],
    "sidecar-container": [
      "yaml",
      "# Kubernetes 1.29+ native sidecar container (restartPolicy: Always inside initContainers)\nspec:\n  initContainers:\n    - name: log-shipper\n      image: fluent/fluent-bit:3.1\n      restartPolicy: Always\n      volumeMounts: [{ name: logs, mountPath: /var/log/app }]\n  containers:\n    - name: orders-api\n      image: ghcr.io/org/orders-api:1.4.2\n      volumeMounts: [{ name: logs, mountPath: /var/log/app }]",
      "Kubernetesネイティブサイドカー（initContainers + restartPolicy: Always）で、アプリ起動前から終了後までログ転送を担う構成。",
      "Configures a Kubernetes native sidecar container running Fluent Bit alongside the app container."
    ],
    "ephemeral-container": [
      "bash",
      "# Attach a temporary debugging container to a distroless/minimal running Pod\nkubectl debug -it pod/orders-api-7f8d9c \\\n  --image=nicolaka/netshoot:latest \\\n  --target=orders-api \\\n  -- sh\n\n# Inside netshoot: curl, dig, tcpdump, ss share the target's network namespace",
      "シェルやツールを含まないDistroless本番Podへ、kubectl debugで一時的なnetshootエフェメラルコンテナを接続して調査する手順。",
      "Attaches an ephemeral netshoot debugging container to a running distroless Pod with kubectl debug."
    ],
    "k8s-probes": [
      "yaml",
      "containers:\n  - name: orders-api\n    image: ghcr.io/org/orders-api:1.4.2\n    startupProbe:\n      httpGet: { path: /healthz, port: 8080 }\n      failureThreshold: 30\n      periodSeconds: 5\n    readinessProbe:\n      httpGet: { path: /readyz, port: 8080 }\n      periodSeconds: 5\n    livenessProbe:\n      httpGet: { path: /healthz, port: 8080 }\n      periodSeconds: 10\n      failureThreshold: 3",
      "起動遅延を許容するstartupProbe、トラフィック切離し用のreadinessProbe、ハング自動再起動用のlivenessProbeの3種併用設計。",
      "Configures startup, readiness, and liveness HTTP probes to protect startup and traffic routing."
    ],
    "k8s-graceful-termination": [
      "yaml",
      "spec:\n  terminationGracePeriodSeconds: 60\n  containers:\n    - name: orders-api\n      image: ghcr.io/org/orders-api:1.4.2\n      lifecycle:\n        preStop:\n          exec:\n            # Wait for kube-proxy/Ingress endpoint removal before SIGTERM\n            command: [\"sh\", \"-c\", \"sleep 10\"]",
      "Pod削除時のEndpoints伝播遅延による502エラーを防ぐため、preStopで10秒待機し60秒のグレース期間内に処理中リクエストを完了させる設定。",
      "Uses a preStop sleep hook and 60s grace period for zero-502 graceful Pod termination."
    ],
    "k8s-gateway-api": [
      "yaml",
      "apiVersion: gateway.networking.k8s.io/v1\nkind: HTTPRoute\nmetadata:\n  name: orders-canary\nspec:\n  parentRefs: [{ name: prod-gateway }]\n  hostnames: [\"api.example.com\"]\n  rules:\n    - matches: [{ path: { type: PathPrefix, value: /orders } }]\n      backendRefs:\n        - name: orders-v1\n          port: 80\n          weight: 90\n        - name: orders-v2\n          port: 80\n          weight: 10",
      "Kubernetes次世代ルーティング仕様Gateway APIのHTTPRouteで、v1へ90%・v2へ10%のカナリア重み付け転送を標準宣言するYAML。",
      "Kubernetes Gateway API HTTPRoute performing 90/10 weighted canary traffic splitting."
    ],
    "traffic-splitting": [
      "yaml",
      "apiVersion: networking.istio.io/v1\nkind: VirtualService\nmetadata:\n  name: orders-vs\nspec:\n  hosts: [orders-api]\n  http:\n    - match:\n        - headers:\n            x-canary: { exact: \"true\" }\n      route:\n        - destination: { host: orders-api, subset: v2 }\n    - route:\n        - destination: { host: orders-api, subset: v1 }\n          weight: 95\n        - destination: { host: orders-api, subset: v2 }\n          weight: 5",
      "Istio VirtualServiceでテスト用ヘッダ x-canary: true をv2へ固定誘導しつつ、一般トラフィックの5%をカナリア配信する設定。",
      "Istio VirtualService combining header-based canary routing with a 95/5 weighted traffic split."
    ],
    "etcd-backup-restore": [
      "bash",
      "# Take a consistent etcd snapshot (Kubernetes control plane)\nETCDCTL_API=3 etcdctl snapshot save /backups/etcd-$(date +%F).db \\\n  --endpoints=https://127.0.0.1:2379 \\\n  --cacert=/etc/kubernetes/pki/etcd/ca.crt \\\n  --cert=/etc/kubernetes/pki/etcd/server.crt \\\n  --key=/etc/kubernetes/pki/etcd/server.key\n\n# Verify snapshot integrity and restore into a new data directory\netcdutl snapshot status /backups/etcd-$(date +%F).db --write-out=table\netcdutl snapshot restore /backups/etcd-$(date +%F).db --data-dir /var/lib/etcd-restored",
      "Kubernetesの要であるetcdのTLS認証付きスナップショット取得、整合性検証（snapshot status）、新ディレクトリへのリストア手順。",
      "Saves, verifies, and restores a Kubernetes etcd cluster snapshot using etcdctl and etcdutl."
    ],
    "distroless-images": [
      "dockerfile",
      "FROM rust:1.82-bookworm AS build\nWORKDIR /app\nCOPY . .\nRUN cargo build --release\n\n# Distroless runtime contains only glibc/ca-certs (no apt, bash, curl, or root)\nFROM gcr.io/distroless/cc-debian12:nonroot\nCOPY --from=build /app/target/release/orders-svc /usr/local/bin/orders-svc\nUSER nonroot:nonroot\nENTRYPOINT [\"/usr/local/bin/orders-svc\"]",
      "パッケージマネージャやシェルを一切含まないDistrolessイメージにRustバイナリのみ配置し、CVE数と攻撃面を最小化するDockerfile。",
      "Packages a compiled Rust binary into a nonroot Distroless image without shell or package tools."
    ],
    "prometheus-promql": [
      "promql",
      "# 5xx error ratio (%) over the last 5 minutes per service\n100 * (\n  sum by (service) (rate(http_requests_total{status=~\"5..\"}[5m]))\n  /\n  sum by (service) (rate(http_requests_total[5m]))\n)\n\n# p99 HTTP request latency from histogram buckets\nhistogram_quantile(\n  0.99,\n  sum by (le, service) (rate(http_request_duration_seconds_bucket[5m]))\n)",
      "PrometheusのCounterとHistogramから、直近5分間のサービス別5xxエラー率とp99レイテンシを算出する実務必須のPromQL。",
      "PromQL expressions calculating 5-minute 5xx error percentage and p99 histogram latency per service."
    ],
    "alertmanager": [
      "yaml",
      "# alertmanager.yml\nroute:\n  receiver: slack-ops\n  group_by: [alertname, cluster, service]\n  group_wait: 30s\n  group_interval: 5m\n  repeat_interval: 4h\n  routes:\n    - matchers: [severity=\"critical\"]\n      receiver: pagerduty-oncall\n\ninhibit_rules:\n  - source_matchers: [alertname=\"ClusterDown\"]\n    target_matchers: [severity=\"warning\"]\n    equal: [cluster]\n\nreceivers:\n  - name: slack-ops\n    slack_configs: [{ channel: \"#ops-alerts\", send_resolved: true }]\n  - name: pagerduty-oncall\n    pagerduty_configs: [{ routing_key_file: /etc/alertmanager/pd.key }]",
      "AlertmanagerでcriticalのみPagerDutyへエスカレーションし、上位障害発生時の下位アラート嵐をinhibit_rulesで抑制する設定。",
      "Alertmanager routing critical alerts to PagerDuty while suppressing cascading warnings via inhibition."
    ],
    "loki-log-aggregation": [
      "logql",
      "# Parse structured JSON logs in Grafana Loki and compute 5xx rate per pod\nsum by (pod) (\n  rate(\n    {namespace=\"prod\", app=\"orders-api\"}\n    | json\n    | status >= 500\n    | line_format \"{{.method}} {{.path}} status={{.status}} dur={{.duration_ms}}ms\"\n    [5m]\n  )\n)",
      "Grafana LokiのLogQLでJSONログをパースし、status>=500のエラーログをPod別5分間レートへメトリクス変換するクエリ。",
      "Grafana Loki LogQL query parsing JSON logs and computing per-pod 5xx error rates over 5m."
    ],
    "opentelemetry": [
      "yaml",
      "# otel-collector-config.yaml\nreceivers:\n  otlp:\n    protocols: { grpc: { endpoint: 0.0.0.0:4317 }, http: { endpoint: 0.0.0.0:4318 } }\nprocessors:\n  memory_limiter: { check_interval: 1s, limit_mib: 512 }\n  batch: { timeout: 5s, send_batch_size: 1024 }\nexporters:\n  otlp/tempo: { endpoint: tempo.monitoring.svc:4317, tls: { insecure: true } }\n  prometheusremotewrite: { endpoint: http://prometheus.monitoring.svc:9090/api/v1/write }\nservice:\n  pipelines:\n    traces:  { receivers: [otlp], processors: [memory_limiter, batch], exporters: [otlp/tempo] }\n    metrics: { receivers: [otlp], processors: [memory_limiter, batch], exporters: [prometheusremotewrite] }",
      "OTLPで受信したトレースとメトリクスをメモリ制限・バッチ処理し、TempoとPrometheusへベンダー中立に振り分けるOTel Collector設定。",
      "OpenTelemetry Collector pipeline routing OTLP traces to Tempo and metrics to Prometheus."
    ],
    "load-testing-ci": [
      "javascript",
      "// loadtest.js — run in CI with: k6 run loadtest.js\nimport http from 'k6/http';\nimport { check, sleep } from 'k6';\n\nexport const options = {\n  stages: [\n    { duration: '30s', target: 50 },\n    { duration: '1m',  target: 50 },\n    { duration: '15s', target: 0 },\n  ],\n  thresholds: {\n    http_req_failed: ['rate<0.01'],\n    http_req_duration: ['p(95)<250'],\n  },\n};\n\nexport default function () {\n  const res = http.get('https://staging.example.com/api/orders');\n  check(res, { 'status is 200': (r) => r.status === 200 });\n  sleep(0.5);\n}",
      "k6で50仮想ユーザー負荷をかけ、エラー率1%未満・p95応答250ms未満のSLO閾値（thresholds）を満たさなければCIを失敗させるスクリプト。",
      "k6 CI load-test script asserting <1% error rate and <250ms p95 latency thresholds."
    ],
    "pacemaker-corosync": [
      "bash",
      "# Create a Virtual IP and Nginx systemd resource managed together in Pacemaker\nsudo pcs resource create web_vip ocf:heartbeat:IPaddr2 \\\n  ip=192.168.10.100 cidr_netmask=24 op monitor interval=10s\n\nsudo pcs resource create web_svc systemd:nginx op monitor interval=15s\n\n# Ensure Nginx always runs on the same node as web_vip, starting VIP first\nsudo pcs constraint colocation add web_svc with web_vip INFINITY\nsudo pcs constraint order web_vip then web_svc\nsudo pcs status",
      "Pacemaker/CorosyncクラスタでVIPとNginxサービスを作成し、同一ノード配置（colocation）と起動順序（order）を定義するpcsコマンド。",
      "Creates a Pacemaker VIP and systemd Nginx resource with colocation and ordering constraints."
    ],
    "fencing-stonith": [
      "bash",
      "# Configure IPMI hardware fencing (STONITH) to prevent split-brain corruption\nsudo pcs stonith create fence_node1 fence_ipmilan \\\n  pcmk_host_list=node1 ip=10.0.99.11 username=admin password=secret lanplus=1\n\nsudo pcs stonith create fence_node2 fence_ipmilan \\\n  pcmk_host_list=node2 ip=10.0.99.12 username=admin password=secret lanplus=1\n\nsudo pcs property set stonith-enabled=true\nsudo pcs stonith status",
      "スプリットブレインによるデータ破壊を防ぐため、IPMI経由で異常ノードを強制電源断するPacemaker STONITHフェンシング設定コマンド。",
      "Configures IPMI STONITH fencing devices in Pacemaker to prevent split-brain data corruption."
    ]
  });
})();
