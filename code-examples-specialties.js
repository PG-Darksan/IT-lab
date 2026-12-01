(function () {
  window.IT_CODE_EXAMPLES = window.IT_CODE_EXAMPLES || {};
  Object.assign(window.IT_CODE_EXAMPLES, {
    "hexagonal-architecture": [
      "typescript",
      "// Domain Port (outbound interface owned by domain)\ninterface OrderRepository {\n  save(order: { id: string; totalYen: number }): Promise<void>;\n}\n\n// Application Service (depends only on Port, never on DB)\nclass PlaceOrderService {\n  constructor(private readonly repo: OrderRepository) {}\n  async execute(id: string, totalYen: number) {\n    if (totalYen <= 0) throw new Error(\"totalYen must be positive\");\n    await this.repo.save({ id, totalYen });\n  }\n}\n\n// Secondary Adapter (swappable in-memory or PostgreSQL implementation)\nclass InMemoryOrderRepo implements OrderRepository {\n  readonly items = new Map<string, number>();\n  async save(order: { id: string; totalYen: number }) {\n    this.items.set(order.id, order.totalYen);\n  }\n}\n\nconst repo = new InMemoryOrderRepo();\nawait new PlaceOrderService(repo).execute(\"ord-1\", 4800);\nconsole.log(repo.items.get(\"ord-1\")); // 4800",
      "ドメイン層が定義したPort（インターフェース）にのみ依存し、永続化Adapterを差し替えられるヘキサゴナル構造を再現します。",
      "Demonstrates Hexagonal Architecture where the application service depends only on an outbound Port interface with a swappable Adapter."
    ],
    "cqrs": [
      "typescript",
      "// Write Model (Command side: enforces business invariants)\nclass AccountWriteStore {\n  private balances = new Map<string, number>();\n  deposit(accountId: string, amount: number): { accountId: string; balance: number } {\n    if (amount <= 0) throw new Error(\"Invalid deposit\");\n    const next = (this.balances.get(accountId) ?? 0) + amount;\n    this.balances.set(accountId, next);\n    return { accountId, balance: next };\n  }\n}\n\n// Read Model (Query side: denormalized projection optimized for reads)\nclass AccountSummaryProjection {\n  private summaries = new Map<string, { balance: number; txCount: number }>();\n  onDeposited(ev: { accountId: string; balance: number }) {\n    const prev = this.summaries.get(ev.accountId) ?? { balance: 0, txCount: 0 };\n    this.summaries.set(ev.accountId, { balance: ev.balance, txCount: prev.txCount + 1 });\n  }\n  getSummary(accountId: string) {\n    return this.summaries.get(accountId);\n  }\n}\n\nconst writer = new AccountWriteStore();\nconst reader = new AccountSummaryProjection();\nreader.onDeposited(writer.deposit(\"acc-1\", 5000));\nreader.onDeposited(writer.deposit(\"acc-1\", 2500));\nconsole.log(reader.getSummary(\"acc-1\")); // { balance: 7500, txCount: 2 }",
      "更新責務（Write Model）と参照最適化された投影（Read Model）を分離し、コマンド結果からクエリ側を更新するCQRSの基本形を確認できます。",
      "Separates write-side invariant enforcement from a denormalized read-side summary projection in CQRS."
    ],
    "event-sourcing": [
      "python",
      "from dataclasses import dataclass\n\n@dataclass(frozen=True)\nclass Event:\n    kind: str\n    amount: int\n\nclass BankAccount:\n    def __init__(self) -> None:\n        self.balance = 0\n\n    def apply(self, ev: Event) -> None:\n        if ev.kind == \"Deposited\":\n            self.balance += ev.amount\n        elif ev.kind == \"Withdrawn\":\n            self.balance -= ev.amount\n\n    @classmethod\n    def replay(cls, events: list[Event]) -> \"BankAccount\":\n        acc = cls()\n        for ev in events:\n            acc.apply(ev)\n        return acc\n\nevent_store = [Event(\"Deposited\", 10000), Event(\"Withdrawn\", 3200), Event(\"Deposited\", 1500)]\ncurrent = BankAccount.replay(event_store)\nat_v2 = BankAccount.replay(event_store[:2])\nprint(f\"current={current.balance}, at_v2={at_v2.balance}\")  # current=8300, at_v2=6800",
      "追記専用イベントストアからイベント列を再生（replay）して現在状態と過去時点の状態を復元するイベントソーシングを確認できます。",
      "Reconstructs both current and historical account state by replaying an append-only event stream."
    ],
    "saga-pattern": [
      "typescript",
      "type Step = { name: string; run: () => Promise<void>; compensate: () => Promise<void> };\n\nasync function runSaga(steps: Step[]) {\n  const completed: Step[] = [];\n  for (const step of steps) {\n    try {\n      await step.run();\n      completed.push(step);\n    } catch (err) {\n      console.error(`Failed at ${step.name}, compensating...`);\n      for (const done of completed.reverse()) {\n        await done.compensate();\n      }\n      throw err;\n    }\n  }\n}\n\nawait runSaga([\n  { name: \"reserveInventory\", run: async () => console.log(\"Inventory reserved\"), compensate: async () => console.log(\"Inventory released\") },\n  { name: \"chargePayment\", run: async () => { throw new Error(\"Card declined\"); }, compensate: async () => console.log(\"Payment refunded\") },\n]).catch(() => console.log(\"Saga rolled back cleanly\"));",
      "複数サービスの処理途中で失敗した際、完了済みステップを逆順に補償実行するオーケストレーション型サーガを再現します。",
      "Orchestration Saga executing steps sequentially and running compensating actions in reverse order upon failure."
    ],
    "transactional-outbox": [
      "sql",
      "-- 1. Single ACID transaction: persist domain row + outbox event together\nBEGIN;\nINSERT INTO orders (order_id, customer_id, total_yen)\nVALUES ('ord-101', 'cust-9', 12000);\n\nINSERT INTO outbox_events (id, aggregate_id, event_type, payload)\nVALUES (gen_random_uuid(), 'ord-101', 'OrderCreated', '{\"total_yen\":12000}'::jsonb);\nCOMMIT;\n\n-- 2. Background relay worker claims unsent rows safely across replicas\nWITH batch AS (\n  SELECT id, event_type, payload\n  FROM outbox_events\n  WHERE published_at IS NULL\n  ORDER BY created_at\n  LIMIT 50\n  FOR UPDATE SKIP LOCKED\n)\nUPDATE outbox_events o\nSET published_at = NOW()\nFROM batch b\nWHERE o.id = b.id\nRETURNING b.id, b.event_type, b.payload;",
      "業務テーブル更新とoutbox_events登録を同一トランザクションで確定し、FOR UPDATE SKIP LOCKEDで安全にイベント配送する構成です。",
      "Atomically writes business data and an outbox event in one transaction, then claims rows concurrently with FOR UPDATE SKIP LOCKED."
    ],
    "inbox-pattern": [
      "sql",
      "-- Deduplicate incoming broker messages inside the same DB transaction\nCREATE TABLE IF NOT EXISTS inbox_messages (\n  message_id TEXT PRIMARY KEY,\n  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n);\n\nBEGIN;\nWITH inserted AS (\n  INSERT INTO inbox_messages (message_id)\n  VALUES ('msg-8f3a-001')\n  ON CONFLICT (message_id) DO NOTHING\n  RETURNING message_id\n)\nUPDATE wallets\nSET balance = balance + 5000\nWHERE user_id = 'u-42'\n  AND EXISTS (SELECT 1 FROM inserted);\nCOMMIT;",
      "受信済みメッセージIDをON CONFLICT DO NOTHINGで記録し、初回受信時のみ残高更新を適用するインボックスパターンをSQLで再現します。",
      "Ensures at-most-once state updates by recording processed message IDs with ON CONFLICT DO NOTHING in the same transaction."
    ],
    "idempotent-consumer": [
      "python",
      "import sqlite3\n\nconn = sqlite3.connect(\":memory:\")\nconn.execute(\"CREATE TABLE processed_events (event_id TEXT PRIMARY KEY)\")\nconn.execute(\"CREATE TABLE ledger (user_id TEXT PRIMARY KEY, balance INT)\")\nconn.execute(\"INSERT INTO ledger VALUES ('u1', 1000)\")\n\ndef handle_credit(event_id: str, user_id: str, amount: int) -> bool:\n    with conn:\n        cur = conn.execute(\"INSERT OR IGNORE INTO processed_events VALUES (?)\", (event_id,))\n        if cur.rowcount == 0:\n            return False  # Duplicate delivery ignored\n        conn.execute(\"UPDATE ledger SET balance = balance + ? WHERE user_id = ?\", (amount, user_id))\n        return True\n\nprint(handle_credit(\"evt-77\", \"u1\", 500))  # True  (applied)\nprint(handle_credit(\"evt-77\", \"u1\", 500))  # False (duplicate ignored)\nprint(conn.execute(\"SELECT balance FROM ledger WHERE user_id='u1'\").fetchone()[0])  # 1500",
      "同一イベントIDが重複配送されても2回目以降を安全に無視し、二重計上を防ぐべき等コンシューマーの動作をSQLiteで確認できます。",
      "Demonstrates an idempotent consumer using SQLite to ignore duplicate event deliveries and prevent double crediting."
    ],
    "compensating-transaction": [
      "python",
      "class BookingError(Exception):\n    pass\n\nledger: list[str] = []\n\ndef reserve_flight(trip_id: str) -> None:\n    ledger.append(f\"flight_reserved:{trip_id}\")\n\ndef cancel_flight(trip_id: str) -> None:\n    ledger.append(f\"flight_cancelled:{trip_id}\")\n\ndef reserve_hotel(trip_id: str, fail: bool = False) -> None:\n    if fail:\n        raise BookingError(\"No rooms available\")\n    ledger.append(f\"hotel_reserved:{trip_id}\")\n\ndef book_trip(trip_id: str, fail_hotel: bool = False) -> None:\n    reserve_flight(trip_id)\n    try:\n        reserve_hotel(trip_id, fail=fail_hotel)\n    except BookingError:\n        cancel_flight(trip_id)  # Semantic undo instead of DB rollback\n        raise\n\ntry:\n    book_trip(\"T-01\", fail_hotel=True)\nexcept BookingError:\n    print(ledger)  # ['flight_reserved:T-01', 'flight_cancelled:T-01']",
      "DBロールバック不可の外部予約確定後に後続処理が失敗した際、逆操作（キャンセル）で整合性を回復する補償トランザクションを確認できます。",
      "Demonstrates a semantic compensating action (cancelling a committed flight reservation) when a downstream hotel booking fails."
    ],
    "anti-corruption-layer": [
      "typescript",
      "// Legacy ERP payload with cryptic codes and string dates\ntype LegacyCustDto = { CUST_CD: string; STAT_FLG: \"0\" | \"1\" | \"9\"; REG_DT: string };\n\n// Clean internal domain model\ninterface Customer {\n  readonly id: string;\n  readonly status: \"pending\" | \"active\" | \"suspended\";\n  readonly registeredAt: Date;\n}\n\n// Anti-Corruption Layer (ACL) isolates domain from legacy quirks\nfunction translateLegacyCustomer(dto: LegacyCustDto): Customer {\n  const statusMap = { \"0\": \"pending\", \"1\": \"active\", \"9\": \"suspended\" } as const;\n  const iso = `${dto.REG_DT.slice(0, 4)}-${dto.REG_DT.slice(4, 6)}-${dto.REG_DT.slice(6, 8)}T00:00:00Z`;\n  return {\n    id: dto.CUST_CD.trim(),\n    status: statusMap[dto.STAT_FLG],\n    registeredAt: new Date(iso),\n  };\n}\n\nconsole.log(translateLegacyCustomer({ CUST_CD: \" C0042 \", STAT_FLG: \"1\", REG_DT: \"20250401\" }));",
      "レガシーシステムの独自コード体系や文字列日付を境界の変換層（ACL）で吸収し、内部ドメインモデルを汚染から守る実装例です。",
      "Translates cryptic legacy ERP codes and date formats into a clean domain model via an Anti-Corruption Layer."
    ],
    "strangler-fig-pattern": [
      "nginx",
      "upstream legacy_monolith {\n    server monolith.internal:8080;\n}\n\nupstream orders_microservice {\n    server orders-svc.internal:3000;\n}\n\nserver {\n    listen 80;\n    server_name api.example.com;\n\n    # Migrated slice routed to new microservice\n    location /api/v2/orders {\n        proxy_pass http://orders_microservice;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    }\n\n    # Unmigrated endpoints continue hitting legacy monolith\n    location / {\n        proxy_pass http://legacy_monolith;\n    }\n}",
      "Nginxリバースプロキシをファサードとし、移行済みエンドポイント（/api/v2/orders）のみ新サービスへ段階切替するストラングラー構成です。",
      "Nginx reverse proxy facade incrementally routing migrated /api/v2/orders traffic to a new service while legacy paths stay on the monolith."
    ],
    "sidecar-pattern": [
      "yaml",
      "apiVersion: v1\nkind: Pod\nmetadata:\n  name: checkout-api\nspec:\n  volumes:\n    - name: shared-logs\n      emptyDir: {}\n  containers:\n    - name: app\n      image: myorg/checkout-api:1.4.0\n      ports:\n        - containerPort: 8080\n      volumeMounts:\n        - name: shared-logs\n          mountPath: /var/log/app\n    - name: log-shipper-sidecar\n      image: fluent/fluent-bit:3.1\n      args: [\"-i\", \"tail\", \"-p\", \"path=/var/log/app/*.log\", \"-o\", \"stdout\"]\n      volumeMounts:\n        - name: shared-logs\n          mountPath: /var/log/app\n          readOnly: true",
      "アプリ本体とFluent Bitサイドカーを同一Podに同居させ、共有ボリューム経由でログ収集責務を分離するKubernetesマニフェストです。",
      "Kubernetes Pod running an application container alongside a Fluent Bit log-shipping sidecar sharing an emptyDir volume."
    ],
    "entity-vs-value-object": [
      "typescript",
      "// Value Object: immutable, compared by attributes\nclass Money {\n  constructor(readonly amount: number, readonly currency: \"JPY\" | \"USD\") {\n    if (amount < 0) throw new Error(\"Negative amount\");\n    Object.freeze(this);\n  }\n  equals(other: Money): boolean {\n    return this.amount === other.amount && this.currency === other.currency;\n  }\n  add(other: Money): Money {\n    if (this.currency !== other.currency) throw new Error(\"Currency mismatch\");\n    return new Money(this.amount + other.amount, this.currency);\n  }\n}\n\n// Entity: mutable attributes, identity determined strictly by id\nclass User {\n  constructor(readonly id: string, public email: string) {}\n  equals(other: User): boolean { return this.id === other.id; }\n}\n\nconsole.log(new Money(500, \"JPY\").equals(new Money(500, \"JPY\"))); // true\nconsole.log(new User(\"u-1\", \"a@x.jp\").equals(new User(\"u-1\", \"b@x.jp\"))); // true",
      "属性値で同一性を判定する不変な値オブジェクト（Money）と、識別子IDで同一性を判定するエンティティ（User）の違いを確認できます。",
      "Contrasts an immutable Money Value Object (value equality) with a User Entity (ID-based identity equality)."
    ],
    "repository-pattern": [
      "python",
      "from dataclasses import dataclass\nfrom typing import Protocol\nimport sqlite3\n\n@dataclass\nclass Product:\n    sku: str\n    price: int\n\nclass ProductRepository(Protocol):\n    def save(self, product: Product) -> None: ...\n    def find_by_sku(self, sku: str) -> Product | None: ...\n\nclass SqliteProductRepository:\n    def __init__(self, conn: sqlite3.Connection) -> None:\n        self.conn = conn\n        conn.execute(\"CREATE TABLE IF NOT EXISTS products (sku TEXT PRIMARY KEY, price INT)\")\n\n    def save(self, product: Product) -> None:\n        with self.conn:\n            self.conn.execute(\"INSERT OR REPLACE INTO products VALUES (?, ?)\", (product.sku, product.price))\n\n    def find_by_sku(self, sku: str) -> Product | None:\n        row = self.conn.execute(\"SELECT sku, price FROM products WHERE sku = ?\", (sku,)).fetchone()\n        return Product(*row) if row else None\n\nrepo: ProductRepository = SqliteProductRepository(sqlite3.connect(\":memory:\"))\nrepo.save(Product(\"KB-01\", 19800))\nprint(repo.find_by_sku(\"KB-01\"))  # Product(sku='KB-01', price=19800)",
      "コレクション風のインターフェース（Protocol）背後にSQL詳細を隠蔽し、ドメイン層から永続化を抽象化するリポジトリ実装例です。",
      "Encapsulates SQLite persistence behind a collection-like ProductRepository Protocol to decouple domain logic from SQL."
    ],
    "domain-event": [
      "typescript",
      "type OrderPlaced = {\n  readonly type: \"OrderPlaced\";\n  readonly orderId: string;\n  readonly totalYen: number;\n  readonly occurredAt: string;\n};\n\ntype Handler<E> = (event: E) => void;\n\nclass EventBus {\n  private handlers = new Map<string, Handler<any>[]>();\n  subscribe<E extends { type: string }>(type: E[\"type\"], fn: Handler<E>) {\n    this.handlers.set(type, [...(this.handlers.get(type) ?? []), fn]);\n  }\n  publish<E extends { type: string }>(event: E) {\n    for (const fn of this.handlers.get(event.type) ?? []) fn(event);\n  }\n}\n\nconst bus = new EventBus();\nbus.subscribe<OrderPlaced>(\"OrderPlaced\", (e) => console.log(`Notify warehouse: ${e.orderId}`));\nbus.subscribe<OrderPlaced>(\"OrderPlaced\", (e) => console.log(`Add points: ${Math.floor(e.totalYen / 100)}`));\nbus.publish<OrderPlaced>({ type: \"OrderPlaced\", orderId: \"ord-9\", totalYen: 4500, occurredAt: new Date().toISOString() });",
      "過去形で表現される不変なドメインイベント（OrderPlaced）を発行し、在庫・ポイントなど複数購読者を疎結合に連携させる例です。",
      "Publishes an immutable OrderPlaced domain event to decouple warehouse notification and loyalty point subscribers."
    ],
    "ddd-aggregate": [
      "typescript",
      "type OrderLine = { sku: string; qty: number; unitPrice: number };\n\nclass OrderAggregate {\n  private lines: OrderLine[] = [];\n  private status: \"DRAFT\" | \"CONFIRMED\" = \"DRAFT\";\n  constructor(readonly id: string, private readonly creditLimit: number) {}\n\n  addLine(line: OrderLine) {\n    if (this.status !== \"DRAFT\") throw new Error(\"Cannot modify confirmed order\");\n    const nextTotal = this.total() + line.qty * line.unitPrice;\n    if (nextTotal > this.creditLimit) throw new Error(\"Exceeds credit limit\");\n    this.lines.push(line);\n  }\n\n  confirm() {\n    if (this.lines.length === 0) throw new Error(\"Cannot confirm empty order\");\n    this.status = \"CONFIRMED\";\n  }\n\n  total(): number {\n    return this.lines.reduce((sum, l) => sum + l.qty * l.unitPrice, 0);\n  }\n}\n\nconst order = new OrderAggregate(\"ord-5\", 10000);\norder.addLine({ sku: \"BOOK-1\", qty: 2, unitPrice: 3000 });\norder.confirm();\nconsole.log(order.total()); // 6000",
      "集約ルート（OrderAggregate）経由でのみ明細追加や確定を許可し、与信上限・確定後変更禁止の不変条件を一貫して保証する例です。",
      "Enforces aggregate invariants (credit limit, non-empty confirmation, immutability after confirmation) strictly through the Aggregate Root."
    ],
    "api-composition": [
      "typescript",
      "// Parallel fan-out API Composer aggregating independent microservices\nasync function fetchJson<T>(url: string): Promise<T> {\n  const res = await fetch(url, { signal: AbortSignal.timeout(1500) });\n  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);\n  return res.json() as Promise<T>;\n}\n\nasync function getOrderDashboard(userId: string) {\n  const [profile, orders, recommendations] = await Promise.allSettled([\n    fetchJson<{ name: string }>(`http://users.internal/users/${userId}`),\n    fetchJson<Array<{ id: string }>>(`http://orders.internal/orders?userId=${userId}`),\n    fetchJson<string[]>(`http://recs.internal/recs/${userId}`),\n  ]);\n\n  if (profile.status === \"rejected\") throw profile.reason; // Critical dependency\n  return {\n    user: profile.value,\n    orders: orders.status === \"fulfilled\" ? orders.value : [],\n    recommendations: recommendations.status === \"fulfilled\" ? recommendations.value : [],\n  };\n}",
      "複数マイクロサービスへタイムアウト付きで並列問い合わせし、非必須サービス失敗時は空配列へ縮退しつつ統合レスポンスを組み立てます。",
      "Aggregates responses from multiple microservices in parallel with timeouts and graceful fallback for non-critical dependencies."
    ],
    "bulkhead-isolation": [
      "python",
      "import asyncio\n\n# Separate concurrency pools prevent slow billing calls from starving search\nsearch_pool = asyncio.Semaphore(10)\nbilling_pool = asyncio.Semaphore(2)\n\nasync def call_service(pool: asyncio.Semaphore, name: str, delay: float) -> str:\n    try:\n        async with asyncio.timeout(0.2):\n            async with pool:\n                await asyncio.sleep(delay)\n                return f\"{name}:ok\"\n    except TimeoutError:\n        return f\"{name}:rejected_bulkhead_full\"\n\nasync def main() -> None:\n    tasks = [call_service(billing_pool, \"billing\", 0.5) for _ in range(4)]\n    tasks += [call_service(search_pool, \"search\", 0.05) for _ in range(3)]\n    print(await asyncio.gather(*tasks))\n\nasyncio.run(main())",
      "依存先ごとに独立したSemaphoreプール（隔壁）を設け、遅延する決済処理が検索処理のスレッド・並列枠を枯渇させないことを再現します。",
      "Uses isolated asyncio Semaphores per downstream dependency so slow billing calls cannot exhaust search concurrency."
    ],
    "throttling": [
      "python",
      "import time\n\nclass TokenBucket:\n    def __init__(self, rate_per_sec: float, capacity: float) -> None:\n        self.rate = rate_per_sec\n        self.capacity = capacity\n        self.tokens = capacity\n        self.last = time.monotonic()\n\n    def allow(self, cost: float = 1.0) -> bool:\n        now = time.monotonic()\n        self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)\n        self.last = now\n        if self.tokens >= cost:\n            self.tokens -= cost\n            return True\n        return False\n\nlimiter = TokenBucket(rate_per_sec=5.0, capacity=3.0)\nresults = [limiter.allow() for _ in range(5)]\nprint(results)  # [True, True, True, False, False]",
      "トークンバケット方式で瞬間バーストを3件まで許容しつつ超過リクエストを拒否するスロットリング実装を単体で実行・検証できます。",
      "Implements a runnable Token Bucket rate limiter permitting short bursts up to capacity while throttling excess requests."
    ],
    "load-shedding": [
      "typescript",
      "// Priority-aware load shedding middleware for HTTP servers\nlet inFlight = 0;\nconst SOFT_LIMIT = 80;\nconst HARD_LIMIT = 100;\n\nfunction shouldShed(priority: \"critical\" | \"normal\" | \"low\"): boolean {\n  if (inFlight >= HARD_LIMIT) return true;\n  if (inFlight >= SOFT_LIMIT && priority === \"low\") return true;\n  return false;\n}\n\nasync function handleRequest(priority: \"critical\" | \"normal\" | \"low\", work: () => Promise<string>) {\n  if (shouldShed(priority)) {\n    return { status: 503, body: \"Service overloaded; retry later\" };\n  }\n  inFlight++;\n  try {\n    return { status: 200, body: await work() };\n  } finally {\n    inFlight--;\n  }\n}",
      "同時処理数がソフト上限を超えたら低優先度リクエストから503で優先廃棄し、重要リクエストの応答性を守るロードシェディング実装です。",
      "Sheds low-priority traffic with HTTP 503 once in-flight concurrency crosses a soft threshold while preserving critical requests."
    ],
    "request-hedging": [
      "python",
      "import asyncio\n\nasync def fetch_replica(name: str, latency: float) -> str:\n    await asyncio.sleep(latency)\n    return f\"response_from_{name}\"\n\nasync def hedged_get(hedge_delay: float = 0.05) -> str:\n    primary = asyncio.create_task(fetch_replica(\"primary\", 0.25))  # Slow tail latency\n    done, _ = await asyncio.wait({primary}, timeout=hedge_delay)\n    if primary in done:\n        return primary.result()\n\n    backup = asyncio.create_task(fetch_replica(\"replica\", 0.03))\n    done, pending = await asyncio.wait({primary, backup}, return_when=asyncio.FIRST_COMPLETED)\n    for task in pending:\n        task.cancel()\n    return next(iter(done)).result()\n\nprint(asyncio.run(hedged_get()))  # response_from_replica",
      "プライマリ応答が閾値（50ms）を超えた時点でレプリカへ複製リクエストを投げ、先に返った結果を採用してp99遅延を削減する実装です。",
      "Launches a backup replica request after a 50ms hedge delay, returns the fastest response, and cancels the slower task."
    ],
    "shuffle-sharding": [
      "python",
      "import hashlib, itertools\n\ndef assign_shard(tenant_id: str, total_workers: int = 8, shard_size: int = 2) -> tuple[int, ...]:\n    combos = list(itertools.combinations(range(total_workers), shard_size))\n    digest = int(hashlib.sha256(tenant_id.encode()).hexdigest(), 16)\n    return combos[digest % len(combos)]\n\nassignments = {f\"tenant-{i}\": assign_shard(f\"tenant-{i}\") for i in range(6)}\nfor tenant, workers in assignments.items():\n    print(f\"{tenant} -> workers {workers}\")\n# 8 workers with shard_size=2 yields C(8,2)=28 distinct virtual shards",
      "8ワーカーからテナントごとに2台の組み合わせ（28通り）をハッシュ割当し、ノイジーネイバーの影響範囲を局所化するシャッフルシャーディングです。",
      "Deterministically assigns each tenant to a unique subset of workers (C(8,2)=28 virtual shards) to minimize blast radius."
    ],
    "expand-contract-migration": [
      "sql",
      "-- Phase 1 (Expand): add new column without locking reads/writes\nALTER TABLE users ADD COLUMN full_name TEXT;\n\n-- Dual-write trigger keeps old & new columns synchronized during rollout\nCREATE OR REPLACE FUNCTION sync_full_name() RETURNS TRIGGER AS $$\nBEGIN\n  NEW.full_name := COALESCE(NEW.full_name, NEW.name);\n  NEW.name := COALESCE(NEW.name, NEW.full_name);\n  RETURN NEW;\nEND;\n$$ LANGUAGE plpgsql;\n\nCREATE TRIGGER trg_sync_full_name\nBEFORE INSERT OR UPDATE ON users FOR EACH ROW EXECUTE FUNCTION sync_full_name();\n\n-- Phase 2 (Backfill in batches): UPDATE users SET full_name = name WHERE full_name IS NULL;\n-- Phase 3 (Contract after app switches reads/writes):\n-- DROP TRIGGER trg_sync_full_name ON users;\n-- ALTER TABLE users DROP COLUMN name;",
      "新列追加とデュアルライトトリガーによるExpand、バックフィル、旧列削除（Contract）の3段階で無停止カラム変更を実現するSQL手順です。",
      "Three-phase Expand-Contract PostgreSQL migration using a dual-write trigger for zero-downtime column renaming."
    ],
    "materialized-view-pattern": [
      "sql",
      "CREATE MATERIALIZED VIEW mv_daily_sales AS\nSELECT\n  date_trunc('day', ordered_at)::date AS sales_date,\n  category_id,\n  COUNT(*) AS order_count,\n  SUM(total_yen) AS revenue_yen\nFROM orders\nGROUP BY 1, 2;\n\n-- Unique index enables non-blocking concurrent refreshes\nCREATE UNIQUE INDEX idx_mv_daily_sales_pk\n  ON mv_daily_sales (sales_date, category_id);\n\n-- Refresh without blocking concurrent SELECT readers\nREFRESH MATERIALIZED VIEW CONCURRENTLY mv_daily_sales;",
      "集計結果を物理化するマテリアライズドビューを作成し、一意インデックスとCONCURRENTLY指定で読み取りを止めずに再計算するSQLです。",
      "Creates a PostgreSQL materialized view with a unique index so REFRESH MATERIALIZED VIEW CONCURRENTLY never blocks readers."
    ],
    "vector-clock-lamport-timestamp": [
      "python",
      "class VectorClock:\n    def __init__(self, clocks: dict[str, int] | None = None) -> None:\n        self.c = dict(clocks or {})\n\n    def tick(self, node: str) -> \"VectorClock\":\n        self.c[node] = self.c.get(node, 0) + 1\n        return self\n\n    def merge(self, other: \"VectorClock\") -> \"VectorClock\":\n        keys = set(self.c) | set(other.c)\n        return VectorClock({k: max(self.c.get(k, 0), other.c.get(k, 0)) for k in keys})\n\n    def happens_before(self, other: \"VectorClock\") -> bool:\n        keys = set(self.c) | set(other.c)\n        return all(self.c.get(k, 0) <= other.c.get(k, 0) for k in keys) and self.c != other.c\n\na = VectorClock().tick(\"A\")\nb = VectorClock().tick(\"B\")\nc = a.merge(b).tick(\"A\")\nprint(\"a<b:\", a.happens_before(b), \"b<a:\", b.happens_before(a))  # Concurrent (False, False)\nprint(\"a<c:\", a.happens_before(c), \"b<c:\", b.happens_before(c))  # Causal (True, True)",
      "ノードごとの論理時計を更新・マージし、イベント間の因果順序（happens-before）と並行競合（concurrent）を判定するベクタークロック実装です。",
      "Runnable VectorClock demonstrating causal ordering (happens-before) vs concurrent conflict detection across distributed nodes."
    ],
    "crdt-replicated-data": [
      "python",
      "class GCounter:\n    def __init__(self, counts: dict[str, int] | None = None) -> None:\n        self.counts = dict(counts or {})\n\n    def increment(self, replica_id: str, n: int = 1) -> None:\n        self.counts[replica_id] = self.counts.get(replica_id, 0) + n\n\n    def value(self) -> int:\n        return sum(self.counts.values())\n\n    def merge(self, other: \"GCounter\") -> \"GCounter\":\n        keys = set(self.counts) | set(other.counts)\n        return GCounter({k: max(self.counts.get(k, 0), other.counts.get(k, 0)) for k in keys})\n\nr1, r2 = GCounter(), GCounter()\nr1.increment(\"tokyo\", 3)\nr2.increment(\"osaka\", 5)\n# Commutative, associative, and idempotent merge converges without locks\nmerged = r1.merge(r2).merge(r2)\nprint(merged.counts, \"total=\", merged.value())  # {'tokyo': 3, 'osaka': 5} total= 8",
      "要素別maxによる結合律・交換律・べき等性を満たすG-Counter CRDTにより、ロックなしで複数レプリカの集計値が収束することを確認できます。",
      "State-based G-Counter CRDT converging across replicas via element-wise max merge without distributed locks."
    ],
    "fan-out-fan-in": [
      "go",
      "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc worker(jobs <-chan int, results chan<- int, wg *sync.WaitGroup) {\n\tdefer wg.Done()\n\tfor n := range jobs {\n\t\tresults <- n * n\n\t}\n}\n\nfunc main() {\n\tjobs, results := make(chan int, 5), make(chan int, 5)\n\tvar wg sync.WaitGroup\n\tfor w := 0; w < 3; w++ { // Fan-out to 3 workers\n\t\twg.Add(1)\n\t\tgo worker(jobs, results, &wg)\n\t}\n\tfor i := 1; i <= 5; i++ { jobs <- i }\n\tclose(jobs)\n\tgo func() { wg.Wait(); close(results) }()\n\tfor r := range results { fmt.Println(r) } // Fan-in merged results\n}",
      "Goのチャネルと3つのワーカーgoroutineで入力ジョブを並列分散（Fan-Out）し、結果を単一チャネルに集約（Fan-In）する実装例です。",
      "Go goroutine worker pool fanning out jobs across 3 workers and fanning results back into a single output channel."
    ],
    "caching-layer-strategy": [
      "python",
      "import json\nimport redis\n\nr = redis.Redis(host=\"localhost\", port=6379, decode_responses=True)\n\ndef get_product(product_id: str, db_fetch) -> dict:\n    key = f\"product:{product_id}\"\n    cached = r.get(key)\n    if cached is not None:\n        return json.loads(cached)  # Cache Hit\n    item = db_fetch(product_id)    # Cache Miss -> read from DB\n    r.setex(key, 300, json.dumps(item))  # Populate with 5-min TTL\n    return item\n\ndef update_product(product_id: str, new_data: dict, db_update) -> None:\n    db_update(product_id, new_data)\n    r.delete(f\"product:{product_id}\")  # Invalidate stale cache entry",
      "読み取り時はRedis参照→ミス時DB取得＋TTL保存、更新時はDB確定後にキャッシュ削除を行う標準的なCache-Aside戦略の実装です。",
      "Implements the Cache-Aside pattern with Redis TTL population on read miss and explicit invalidation after database writes."
    ],
    "evolutionary-architecture": [
      "python",
      "import ast, pathlib\n\n# Architectural Fitness Function: domain/ must never import infrastructure/\ndef test_domain_has_no_infrastructure_imports() -> None:\n    violations: list[str] = []\n    for path in pathlib.Path(\"src/domain\").rglob(\"*.py\"):\n        tree = ast.parse(path.read_text(encoding=\"utf-8\"))\n        for node in ast.walk(tree):\n            if isinstance(node, ast.ImportFrom) and node.module and node.module.startswith(\"src.infrastructure\"):\n                violations.append(f\"{path}:{node.lineno} imports {node.module}\")\n            elif isinstance(node, ast.Import):\n                for alias in node.names:\n                    if alias.name.startswith(\"src.infrastructure\"):\n                        violations.append(f\"{path}:{node.lineno} imports {alias.name}\")\n    assert not violations, f\"Architecture boundary violated: {violations}\"",
      "PythonのAST解析を用いて、ドメイン層からインフラ層への禁止インポートをCIテストで自動検知する適応度関数（Fitness Function）の実装です。",
      "Automated architectural fitness function using Python AST to assert that domain modules never import infrastructure code."
    ],
    "ios-swiftui": [
      "swift",
      "import SwiftUI\n\nstruct TaskListView: View {\n    @State private var tasks = [\"Review PR\", \"Write tests\"]\n    @State private var newTask = \"\"\n\n    var body: some View {\n        NavigationStack {\n            VStack {\n                HStack {\n                    TextField(\"New task\", text: $newTask)\n                        .textFieldStyle(.roundedBorder)\n                    Button(\"Add\") {\n                        guard !newTask.isEmpty else { return }\n                        tasks.append(newTask)\n                        newTask = \"\"\n                    }\n                    .buttonStyle(.borderedProminent)\n                }\n                .padding()\n                List(tasks, id: \\.self) { Text($0) }\n            }\n            .navigationTitle(\"Tasks\")\n        }\n    }\n}",
      "@Stateによる単方向状態管理と宣言的レイアウトで、入力追加に応じてリストを自動再描画するSwiftUIの基本画面実装です。",
      "Declarative SwiftUI view using @State to bind TextField input and automatically re-render a NavigationStack List."
    ],
    "android-jetpack-compose": [
      "kotlin",
      "import androidx.compose.foundation.layout.*\nimport androidx.compose.foundation.lazy.LazyColumn\nimport androidx.compose.foundation.lazy.items\nimport androidx.compose.material3.*\nimport androidx.compose.runtime.*\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun TaskListScreen() {\n    var input by remember { mutableStateOf(\"\") }\n    val tasks = remember { mutableStateListOf(\"Design API\", \"Profile UI\") }\n\n    Column(Modifier.fillMaxSize().padding(16.dp)) {\n        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {\n            OutlinedTextField(value = input, onValueChange = { input = it }, modifier = Modifier.weight(1f))\n            Button(onClick = { if (input.isNotBlank()) { tasks.add(input); input = \"\" } }) {\n                Text(\"Add\")\n            }\n        }\n        LazyColumn(Modifier.padding(top = 12.dp)) {\n            items(tasks) { task -> ListItem(headlineContent = { Text(task) }) }\n        }\n    }\n}",
      "Jetpack Composeのremember/mutableStateOfとLazyColumnを組み合わせ、状態変化に合わせて差分再コンポーズするAndroid UI実装です。",
      "Jetpack Compose screen managing state with remember/mutableStateListOf and rendering items efficiently with LazyColumn."
    ],
    "progressive-web-app": [
      "json",
      "{\n  \"name\": \"IT Lab Offline Reference\",\n  \"short_name\": \"IT Lab\",\n  \"start_url\": \"/index.html\",\n  \"display\": \"standalone\",\n  \"background_color\": \"#0f172a\",\n  \"theme_color\": \"#2563eb\",\n  \"icons\": [\n    { \"src\": \"/icons/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" },\n    { \"src\": \"/icons/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"maskable\" }\n  ]\n}",
      "ホーム画面追加・スタンドアロン起動・マスカブルアイコンを定義し、WebアプリをPWAとしてインストール可能にするWeb App Manifestです。",
      "Web App Manifest (manifest.webmanifest) enabling standalone installation, theme colors, and maskable icons for a PWA."
    ],
    "deep-linking-universal-links": [
      "json",
      "{\n  \"applinks\": {\n    \"details\": [\n      {\n        \"appIDs\": [\"TEAMID1234.com.example.shop\"],\n        \"components\": [\n          { \"/\": \"/products/*\", \"comment\": \"Route product detail URLs into iOS app\" },\n          { \"/\": \"/orders/*\", \"exclude\": false }\n        ]\n      }\n    ]\n  }\n}",
      "Webサイトの/.well-known/apple-app-site-associationに配置し、HTTPSリンクをiOSアプリへ直接ルーティングするUniversal Links設定です。",
      "Apple App Site Association (AASA) JSON hosted under /.well-known/ to route matching HTTPS URLs directly into an iOS app."
    ],
    "android-app-links": [
      "json",
      "[\n  {\n    \"relation\": [\"delegate_permission/common.handle_all_urls\"],\n    \"target\": {\n      \"namespace\": \"android_app\",\n      \"package_name\": \"com.example.shop\",\n      \"sha256_cert_fingerprints\": [\n        \"14:6D:E9:83:C5:73:06:50:D8:EE:B9:95:2F:34:FC:64:16:A0:83:42:E6:1D:BE:A8:8A:04:96:B2:3F:CF:44:E5\"\n      ]\n    }\n  }\n]",
      "/.well-known/assetlinks.jsonに署名証明書のSHA-256フィンガープリントを宣言し、選択ダイアログなしでAndroidアプリを開くApp Links検証設定です。",
      "Digital Asset Links (assetlinks.json) verifying domain ownership via signing certificate SHA-256 for Android App Links."
    ],
    "push-notification-apns-fcm": [
      "bash",
      "curl -X POST \"https://fcm.googleapis.com/v1/projects/$FIREBASE_PROJECT_ID/messages:send\" \\\n  -H \"Authorization: Bearer $(gcloud auth print-access-token)\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"message\": {\n      \"token\": \"'\"$DEVICE_FCM_TOKEN\"'\",\n      \"notification\": { \"title\": \"Order Shipped\", \"body\": \"Package #4821 is on the way.\" },\n      \"data\": { \"orderId\": \"4821\", \"screen\": \"order_detail\" },\n      \"apns\": { \"payload\": { \"aps\": { \"sound\": \"default\", \"badge\": 1 } } }\n    }\n  }'",
      "OAuth2トークンを用いてFCM HTTP v1 APIへ通知ペイロードとiOS向けAPNs上書き設定を送信する実践的なプッシュ通知リクエストです。",
      "Sends a push notification via FCM HTTP v1 API with custom data payload and APNs badge/sound overrides."
    ],
    "mobile-local-persistence": [
      "kotlin",
      "import androidx.room.*\nimport kotlinx.coroutines.flow.Flow\n\n@Entity(tableName = \"notes\")\ndata class NoteEntity(\n    @PrimaryKey(autoGenerate = true) val id: Long = 0,\n    val title: String,\n    val updatedAt: Long\n)\n\n@Dao\ninterface NoteDao {\n    @Query(\"SELECT * FROM notes ORDER BY updated_at DESC\")\n    fun observeAll(): Flow<List<NoteEntity>>\n\n    @Upsert\n    suspend fun upsert(note: NoteEntity)\n}\n\n@Database(entities = [NoteEntity::class], version = 1)\nabstract class AppDatabase : RoomDatabase() {\n    abstract fun noteDao(): NoteDao\n}",
      "Android RoomでSQLiteテーブル・Upsert・リアクティブなFlowクエリをコンパイル時検証付きで定義するローカル永続化実装です。",
      "Android Room SQLite persistence defining an Entity, reactive Flow DAO query, Upsert operation, and RoomDatabase."
    ],
    "mobile-secure-storage": [
      "swift",
      "import Foundation\nimport Security\n\nfunc saveTokenToKeychain(service: String, account: String, token: String) -> OSStatus {\n    let data = Data(token.utf8)\n    let query: [String: Any] = [\n        kSecClass as String: kSecClassGenericPassword,\n        kSecAttrService as String: service,\n        kSecAttrAccount as String: account,\n        kSecValueData as String: data,\n        kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly\n    ]\n    SecItemDelete(query as CFDictionary)\n    return SecItemAdd(query as CFDictionary, nil)\n}",
      "認証トークンをUserDefaultsではなくiOS Keychainへ端末限定・初回ロック解除後アクセス可能ポリシーで暗号化保存する実装です。",
      "Stores an auth token securely in the iOS Keychain using kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly."
    ],
    "mobile-biometric-auth": [
      "swift",
      "import LocalAuthentication\n\nfunc authenticateWithBiometrics() async throws -> Bool {\n    let context = LAContext()\n    var authError: NSError?\n    guard context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &authError) else {\n        throw authError ?? NSError(domain: \"Biometric\", code: -1)\n    }\n    return try await context.evaluatePolicy(\n        .deviceOwnerAuthenticationWithBiometrics,\n        localizedReason: \"Confirm identity to authorize payment\"\n    )\n}",
      "LocalAuthenticationフレームワークでFace ID / Touch ID利用可否を事前確認し、非同期で生体認証を実行するiOS実装例です。",
      "Checks biometric availability and performs async Face ID / Touch ID authentication with iOS LocalAuthentication."
    ],
    "mobile-background-sync": [
      "kotlin",
      "import android.content.Context\nimport androidx.work.*\nimport java.util.concurrent.TimeUnit\n\nclass SyncOrdersWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {\n    override suspend fun doWork(): Result = runCatching {\n        // Upload locally queued orders to backend API\n        Result.success()\n    }.getOrElse { Result.retry() }\n}\n\nfun schedulePeriodicSync(context: Context) {\n    val constraints = Constraints.Builder()\n        .setRequiredNetworkType(NetworkType.CONNECTED)\n        .setRequiresBatteryNotLow(true)\n        .build()\n    val request = PeriodicWorkRequestBuilder<SyncOrdersWorker>(15, TimeUnit.MINUTES)\n        .setConstraints(constraints)\n        .build()\n    WorkManager.getInstance(context)\n        .enqueueUniquePeriodicWork(\"order-sync\", ExistingPeriodicWorkPolicy.KEEP, request)\n}",
      "ネットワーク接続かつバッテリー残量十分の制約付きで、15分間隔のバックグラウンド同期をWorkManagerへ登録するAndroid実装です。",
      "Schedules a network- and battery-constrained periodic background sync task using Android WorkManager."
    ],
    "swift-concurrency-actor": [
      "swift",
      "actor TokenCache {\n    private var token: String?\n    private var refreshTask: Task<String, Error>?\n\n    func validToken(fetcher: @escaping () async throws -> String) async throws -> String {\n        if let token { return token }\n        if let existing = refreshTask { return try await existing.value }\n\n        let task = Task { try await fetcher() }\n        refreshTask = task\n        defer { refreshTask = nil }\n        let fresh = try await task.value\n        token = fresh\n        return fresh\n    }\n}",
      "Swiftのactorで可変状態をデータ競合から隔離し、並列リクエスト発生時にもトークン更新通信を1回に集約する実装例です。",
      "Uses a Swift actor to isolate mutable cache state from data races and coalesce concurrent token refresh calls."
    ],
    "jetpack-viewmodel-stateflow": [
      "kotlin",
      "import androidx.lifecycle.ViewModel\nimport androidx.lifecycle.viewModelScope\nimport kotlinx.coroutines.flow.*\nimport kotlinx.coroutines.launch\n\ndata class ProfileUiState(val loading: Boolean = false, val name: String = \"\", val error: String? = null)\n\nclass ProfileViewModel(private val fetchName: suspend () -> String) : ViewModel() {\n    private val _uiState = MutableStateFlow(ProfileUiState(loading = true))\n    val uiState: StateFlow<ProfileUiState> = _uiState.asStateFlow()\n\n    fun load() {\n        viewModelScope.launch {\n            _uiState.update { it.copy(loading = true, error = null) }\n            runCatching { fetchName() }\n                .onSuccess { name -> _uiState.update { it.copy(loading = false, name = name) } }\n                .onFailure { e -> _uiState.update { it.copy(loading = false, error = e.message) } }\n        }\n    }\n}",
      "ViewModel内部のMutableStateFlowを不変StateFlowとして公開し、画面回転に耐える単方向データフローを構築するKotlin実装です。",
      "Exposes an immutable StateFlow from an Android ViewModel and updates UI state safely inside viewModelScope."
    ],
    "flutter-widget-impeller": [
      "dart",
      "import 'package:flutter/material.dart';\n\nclass FeedList extends StatelessWidget {\n  final List<String> items;\n  const FeedList({super.key, required this.items});\n\n  @override\n  Widget build(BuildContext context) {\n    return ListView.builder(\n      itemCount: items.length,\n      itemExtent: 64, // Fixed extent avoids extra layout passes\n      itemBuilder: (context, index) => _FeedTile(title: items[index]),\n    );\n  }\n}\n\nclass _FeedTile extends StatelessWidget {\n  final String title;\n  const _FeedTile({required this.title});\n\n  @override\n  Widget build(BuildContext context) {\n    return ListTile(leading: const Icon(Icons.article), title: Text(title));\n  }\n}",
      "constコンストラクタとitemExtent指定のListView.builderにより不要な再ビルドとレイアウト計算を抑え、高フレームレートを保つFlutter実装です。",
      "Optimizes Flutter rendering with const widgets and fixed itemExtent in ListView.builder to avoid redundant rebuilds."
    ],
    "react-native-fabric-jsi": [
      "typescript",
      "import type { TurboModule } from \"react-native\";\nimport { TurboModuleRegistry } from \"react-native\";\n\n// Codegen spec compiled to C++ JSI bindings (synchronous, no JSON bridge)\nexport interface Spec extends TurboModule {\n  readonly getDeviceModel: () => string;\n  computeSha256(input: string): Promise<string>;\n}\n\nexport default TurboModuleRegistry.getEnforcing<Spec>(\"NativeCryptoModule\");",
      "React Native新アーキテクチャのCodegen向けTurboModule仕様を定義し、JSONブリッジを介さずJSI経由でネイティブ機能を直接呼び出す型定義です。",
      "TypeScript TurboModule spec for React Native's JSI/Fabric New Architecture enabling direct C++ native bindings without JSON serialization."
    ],
    "kotlin-multiplatform": [
      "kotlin",
      "// commonMain/kotlin/Platform.kt\nexpect class PlatformInfo() {\n    val osName: String\n}\n\nfun buildUserAgent(): String = \"ITLabApp/2.0 (${PlatformInfo().osName})\"\n\n// androidMain/kotlin/Platform.android.kt\nactual class PlatformInfo {\n    actual val osName: String = \"Android ${android.os.Build.VERSION.SDK_INT}\"\n}\n\n// iosMain/kotlin/Platform.ios.kt\nactual class PlatformInfo {\n    actual val osName: String = platform.UIKit.UIDevice.currentDevice.systemName()\n}",
      "共通ロジックをcommonMainに置き、OS固有APIのみexpect/actualでAndroidとiOSに実装分割するKotlin Multiplatform（KMP）の基本構造です。",
      "Shares business logic in Kotlin Multiplatform commonMain while delegating OS-specific details via expect/actual declarations."
    ],
    "mobile-dependency-injection": [
      "kotlin",
      "import dagger.Module\nimport dagger.Provides\nimport dagger.hilt.InstallIn\nimport dagger.hilt.android.lifecycle.HiltViewModel\nimport dagger.hilt.components.SingletonComponent\nimport javax.inject.Inject\nimport javax.inject.Singleton\n\ninterface OrderApi { suspend fun count(): Int }\n\n@Module\n@InstallIn(SingletonComponent::class)\nobject NetworkModule {\n    @Provides @Singleton\n    fun provideOrderApi(): OrderApi = object : OrderApi {\n        override suspend fun count() = 42\n    }\n}\n\n@HiltViewModel\nclass OrdersViewModel @Inject constructor(private val api: OrderApi) : androidx.lifecycle.ViewModel()",
      "Android Hiltの@Module/@Providesでシングルトン依存を提供し、@HiltViewModelへコンストラクタ注入するDI構成例です。",
      "Configures Android Hilt dependency injection providing a singleton API dependency into a @HiltViewModel."
    ],
    "safe-area-notch-handling": [
      "kotlin",
      "import androidx.compose.foundation.layout.*\nimport androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Modifier\n\n@Composable\nfun EdgeToEdgeScreen() {\n    // Automatically insets content away from status bar, camera notch, and gesture bar\n    Column(\n        modifier = Modifier\n            .fillMaxSize()\n            .windowInsetsPadding(WindowInsets.safeDrawing)\n    ) {\n        Text(\"Safe from camera cutout and navigation bar\")\n    }\n}",
      "Jetpack ComposeのWindowInsets.safeDrawingを適用し、ノッチ・パンチホール・システムバーとの重なりを回避するセーフエリア対応例です。",
      "Applies WindowInsets.safeDrawing in Jetpack Compose so UI content never overlaps camera cutouts or system bars."
    ],
    "widgetkit-glance-widgets": [
      "swift",
      "import WidgetKit\nimport SwiftUI\n\nstruct StatusEntry: TimelineEntry { let date: Date; let openTickets: Int }\n\nstruct StatusProvider: TimelineProvider {\n    func placeholder(in context: Context) -> StatusEntry { StatusEntry(date: .now, openTickets: 0) }\n    func getSnapshot(in context: Context, completion: @escaping (StatusEntry) -> Void) {\n        completion(StatusEntry(date: .now, openTickets: 3))\n    }\n    func getTimeline(in context: Context, completion: @escaping (Timeline<StatusEntry>) -> Void) {\n        let nextRefresh = Calendar.current.date(byAdding: .minute, value: 30, to: .now)!\n        completion(Timeline(entries: [StatusEntry(date: .now, openTickets: 3)], policy: .after(nextRefresh)))\n    }\n}",
      "iOS WidgetKitのTimelineProviderで30分ごとの更新スケジュール（policy: .after）を定義し、ホーム画面ウィジェットを省電力に更新する実装です。",
      "Implements an iOS WidgetKit TimelineProvider scheduling power-efficient widget refreshes every 30 minutes."
    ],
    "mobile-accessibility-vo-tb": [
      "swift",
      "import SwiftUI\n\nstruct CartIconButton: View {\n    let itemCount: Int\n    let action: () -> Void\n\n    var body: some View {\n        Button(action: action) {\n            Image(systemName: \"cart\")\n                .overlay(alignment: .topTrailing) { Text(\"\\(itemCount)\").font(.caption2) }\n        }\n        .accessibilityLabel(\"Shopping cart\")\n        .accessibilityValue(\"\\(itemCount) items\")\n        .accessibilityHint(\"Double tap to view your cart\")\n        .accessibilityAddTraits(.isButton)\n    }\n}",
      "アイコンボタンへVoiceOver用のラベル・件数・操作ヒントを付与し、スクリーンリーダー利用者が意味と操作を正確に把握できるSwiftUI実装です。",
      "Adds VoiceOver accessibilityLabel, accessibilityValue, and accessibilityHint to an icon-only SwiftUI button."
    ],
    "mobile-certificate-pinning": [
      "xml",
      "<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<network-security-config>\n  <domain-config cleartextTrafficPermitted=\"false\">\n    <domain includeSubdomains=\"true\">api.example.com</domain>\n    <pin-set expiration=\"2027-01-01\">\n      <!-- Primary leaf/intermediate SPKI SHA-256 pin -->\n      <pin digest=\"SHA-256\">47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU=</pin>\n      <!-- Mandatory backup pin for safe certificate rotation -->\n      <pin digest=\"SHA-256\">YLh1dUR9y6Kja30RrAn7JKnbQG/uEtLMkBgFF2Fuihg=</pin>\n    </pin-set>\n  </domain-config>\n</network-security-config>",
      "Androidのnetwork_security_config.xmlで平文通信を禁止し、主証明書とローテーション用バックアップのSPKI SHA-256ピンを固定する設定です。",
      "Android Network Security Config disabling cleartext HTTP and pinning primary plus backup SPKI SHA-256 hashes."
    ],
    "mobile-code-obfuscation": [
      "proguard",
      "# Keep Retrofit/Kotlinx Serialization DTOs from being renamed\n-keepattributes Signature, InnerClasses, EnclosingMethod\n-keep @kotlinx.serialization.Serializable class ** { *; }\n-keep class com.example.app.api.dto.** { *; }\n\n# Strip debug/verbose Log calls in release APK/AAB builds\n-assumenosideeffects class android.util.Log {\n    public static int d(...);\n    public static int v(...);\n}",
      "Android R8/ProGuardでシリアライズ対象のDTOクラスを難読化から保護しつつ、リリースビルドからデバッグログ呼び出しを自動除去するルールです。",
      "R8/ProGuard rules preserving serializable API DTOs while stripping debug Log.d/Log.v calls in release builds."
    ],
    "mobile-cicd-fastlane": [
      "ruby",
      "default_platform(:ios)\n\nplatform :ios do\n  desc \"Build, sign with Match, and upload beta to TestFlight\"\n  lane :beta do\n    setup_ci\n    match(type: \"appstore\", readonly: true)\n    increment_build_number(build_number: ENV[\"GITHUB_RUN_NUMBER\"])\n    build_app(scheme: \"ITLabApp\", export_method: \"app-store\")\n    upload_to_testflight(skip_waiting_for_build_processing: true)\n  end\nend",
      "FastlaneのFastfileで証明書同期（match）・ビルド番号自動採番・アーカイブ・TestFlight配信までをCI上で自動化する定義例です。",
      "Fastlane Fastfile automating readonly certificate syncing via Match, CI build numbering, archiving, and TestFlight upload."
    ],
    "mobile-memory-leak-retain-cycle": [
      "swift",
      "final class ProfileLoader {\n    var onComplete: (() -> Void)?\n    let userId = \"u-42\"\n\n    func startSafe() {\n        // [weak self] prevents ProfileLoader <-> closure strong retain cycle\n        onComplete = { [weak self] in\n            guard let self else { return }\n            print(\"Loaded profile for \\(self.userId)\")\n        }\n    }\n\n    deinit { print(\"ProfileLoader deallocated cleanly\") }\n}\n\nvar loader: ProfileLoader? = ProfileLoader()\nloader?.startSafe()\nloader = nil // Triggers deinit; omitting [weak self] leaks memory",
      "クロージャが強参照でselfを捕捉する循環参照（Retain Cycle）を[weak self]で断ち切り、deinitが正しく呼ばれることを確認できます。",
      "Prevents a strong reference cycle between an object and its stored closure using [weak self] so deinit runs cleanly."
    ],
    "offline-first-architecture": [
      "typescript",
      "type PendingMutation = { id: string; payload: { title: string }; synced: boolean };\n\nclass OfflineNoteStore {\n  private notes: Array<{ id: string; title: string }> = [];\n  private outbox: PendingMutation[] = [];\n\n  // 1. Write locally immediately for zero-latency offline UX\n  addNote(id: string, title: string) {\n    this.notes.push({ id, title });\n    this.outbox.push({ id, payload: { title }, synced: false });\n  }\n\n  // 2. Flush queued mutations when network connectivity returns\n  async sync(sendToServer: (m: PendingMutation) => Promise<void>) {\n    for (const m of this.outbox.filter((x) => !x.synced)) {\n      await sendToServer(m);\n      m.synced = true;\n    }\n  }\n}\n\nconst store = new OfflineNoteStore();\nstore.addNote(\"n-1\", \"Offline draft\");\nawait store.sync(async (m) => console.log(\"Synced:\", m.id, m.payload.title));",
      "オフライン時にローカル保存と送信キュー蓄積を即時完了し、オンライン復帰時に未同期ミューテーションを順次フラッシュする設計例です。",
      "Writes changes locally first and queues mutations in an outbox to flush asynchronously once connectivity is restored."
    ],
    "linear-regression": [
      "python",
      "import numpy as np\nfrom sklearn.linear_model import LinearRegression\n\n# Square meters -> Monthly rent (10k JPY)\nX = np.array([[20], [25], [30], [40], [50]])\ny = np.array([7.2, 8.5, 9.8, 12.6, 15.1])\n\nmodel = LinearRegression().fit(X, y)\npred_35 = model.predict([[35]])[0]\nprint(f\"coef={model.coef_[0]:.3f}, intercept={model.intercept_:.3f}, R2={model.score(X, y):.4f}\")\nprint(f\"Predicted rent for 35m2: {pred_35:.2f}\")",
      "scikit-learnで単回帰モデルを学習し、傾き・切片・決定係数R²と未知入力の予測値を確認する最小実行例です。",
      "Fits an OLS LinearRegression model with scikit-learn, printing slope, intercept, R², and a new prediction."
    ],
    "logistic-regression": [
      "python",
      "from sklearn.datasets import make_classification\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\n\nX, y = make_classification(n_samples=300, n_features=6, random_state=42)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)\n\nclf = LogisticRegression(C=1.0).fit(X_tr, y_tr)\nprobs = clf.predict_proba(X_te[:3])[:, 1]\nprint(\"Accuracy:\", round(clf.score(X_te, y_te), 4))\nprint(\"Positive class probs:\", probs.round(3))",
      "二値分類データにロジスティック回帰を適用し、正例確率（predict_proba）とテスト精度を算出する実行例です。",
      "Trains a binary LogisticRegression classifier and inspects predicted positive-class probabilities and test accuracy."
    ],
    "decision-tree": [
      "python",
      "from sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier, export_text\n\niris = load_iris()\ntree = DecisionTreeClassifier(max_depth=3, criterion=\"gini\", random_state=42)\ntree.fit(iris.data, iris.target)\n\nprint(export_text(tree, feature_names=iris.feature_names))",
      "深さ上限3の決定木をIrisデータで学習し、人間が読めるif-then分岐ルール（export_text）を出力します。",
      "Trains a depth-3 DecisionTreeClassifier on Iris and prints the learned human-readable splitting rules."
    ],
    "random-forest": [
      "python",
      "from sklearn.datasets import load_wine\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\n\nwine = load_wine()\nX_tr, X_te, y_tr, y_te = train_test_split(wine.data, wine.target, test_size=0.25, random_state=42)\n\nrf = RandomForestClassifier(n_estimators=200, max_features=\"sqrt\", oob_score=True, random_state=42)\nrf.fit(X_tr, y_tr)\ntop3 = sorted(zip(wine.feature_names, rf.feature_importances_), key=lambda x: -x[1])[:3]\nprint(f\"OOB={rf.oob_score_:.3f}, Test={rf.score(X_te, y_te):.3f}, Top3={top3}\")",
      "ランダムフォレストでOOB（Out-of-Bag）精度・テスト精度・上位3つの特徴量重要度を算出する実行例です。",
      "Trains a RandomForestClassifier with out-of-bag scoring and prints OOB accuracy, test accuracy, and top 3 feature importances."
    ],
    "gradient-boosting": [
      "python",
      "import lightgbm as lgb\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\n\nX, y = load_breast_cancer(return_X_y=True)\nX_tr, X_va, y_tr, y_va = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)\n\nmodel = lgb.LGBMClassifier(n_estimators=500, learning_rate=0.05, num_leaves=31, random_state=42, verbose=-1)\nmodel.fit(X_tr, y_tr, eval_set=[(X_va, y_va)], callbacks=[lgb.early_stopping(30, verbose=False)])\nprint(f\"Best iteration: {model.best_iteration_}, Valid accuracy: {model.score(X_va, y_va):.4f}\")",
      "LightGBMの勾配ブースティング決定木にearly_stoppingを組み込み、過学習を抑えつつ最適反復回数で学習を止める例です。",
      "Trains a LightGBM gradient boosting classifier with validation early stopping to prevent overfitting."
    ],
    "support-vector-machine": [
      "python",
      "from sklearn.datasets import make_moons\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nX, y = make_moons(n_samples=200, noise=0.15, random_state=42)\nsvm_rbf = make_pipeline(StandardScaler(), SVC(kernel=\"rbf\", C=2.0, gamma=\"scale\"))\nsvm_rbf.fit(X, y)\nprint(f\"Support vectors per class: {svm_rbf['svc'].n_support_}\")\nprint(f\"Train accuracy: {svm_rbf.score(X, y):.4f}\")",
      "非線形分離が必要な三日月データに対し、特徴量標準化とRBFカーネルSVMをパイプラインで適用しサポートベクター数を確認します。",
      "Applies a StandardScaler + RBF-kernel SVC pipeline to non-linearly separable moon data and reports support vector counts."
    ],
    "k-nearest-neighbors": [
      "python",
      "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nX, y = load_iris(return_X_y=True)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)\n\nknn = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5, weights=\"distance\"))\nknn.fit(X_tr, y_tr)\nprint(f\"k-NN (k=5, distance-weighted) accuracy: {knn.score(X_te, y_te):.4f}\")",
      "距離計算がスケールに敏感なk近傍法でStandardScalerと距離重み付きk=5分類を組み合わせた標準実装です。",
      "Combines feature scaling with distance-weighted 5-nearest-neighbors classification on the Iris dataset."
    ],
    "k-means-clustering": [
      "python",
      "from sklearn.cluster import KMeans\nfrom sklearn.datasets import make_blobs\nfrom sklearn.metrics import silhouette_score\n\nX, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.8, random_state=42)\nfor k in [2, 3, 4, 5]:\n    km = KMeans(n_clusters=k, n_init=\"auto\", random_state=42).fit(X)\n    sil = silhouette_score(X, km.labels_)\n    print(f\"k={k}: inertia={km.inertia_:.1f}, silhouette={sil:.3f}\")",
      "クラスタ数k=2〜5でk-Meansを実行し、SSE（inertia）とシルエット係数から適切なkの選定を確認できます。",
      "Evaluates K-Means across k=2..5 using inertia and silhouette score to select the optimal cluster count."
    ],
    "principal-component-analysis": [
      "python",
      "from sklearn.datasets import load_digits\nfrom sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\n\nX, _ = load_digits(return_X_y=True)  # 64-dimensional images\nX_scaled = StandardScaler().fit_transform(X)\n\npca = PCA(n_components=10, random_state=42).fit(X_scaled)\ncum_var = pca.explained_variance_ratio_.cumsum()\nprint(\"Top-3 explained variance:\", pca.explained_variance_ratio_[:3].round(3))\nprint(f\"Cumulative variance (10 PCs / 64 dims): {cum_var[-1]:.3f}\")",
      "64次元データを標準化後にPCAで10次元へ圧縮し、各主成分の寄与率と累積寄与率を確認する実行例です。",
      "Standardizes 64-D digit features, reduces them to 10 principal components with PCA, and reports explained variance ratios."
    ],
    "naive-bayes": [
      "python",
      "from sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.naive_bayes import MultinomialNB\nfrom sklearn.pipeline import make_pipeline\n\ntexts = [\n    \"free prize claim now click link\", \"urgent winner cash reward\",\n    \"quarterly budget review meeting tomorrow\", \"deploy release notes attached\"\n]\nlabels = [\"spam\", \"spam\", \"ham\", \"ham\"]\n\nclf = make_pipeline(TfidfVectorizer(), MultinomialNB(alpha=1.0)).fit(texts, labels)\nprint(clf.predict([\"claim free reward now\", \"meeting agenda attached\"]))  # ['spam', 'ham']",
      "TF-IDF特徴量とラプラス平滑化（alpha=1.0）付き多項ナイーブベイズで高速なスパム分類器を構築する実行例です。",
      "Builds a fast TF-IDF + Multinomial Naive Bayes text classifier with Laplace smoothing (alpha=1.0)."
    ],
    "regularization-l1-l2": [
      "python",
      "import numpy as np\nfrom sklearn.linear_model import Lasso, Ridge\n\nrng = np.random.default_rng(0)\nX = rng.normal(size=(120, 10))\ntrue_w = np.array([3.0, -2.0, 0, 0, 0, 0, 0, 0, 0, 0])\ny = X @ true_w + rng.normal(scale=0.5, size=120)\n\nl1 = Lasso(alpha=0.2).fit(X, y)\nl2 = Ridge(alpha=10.0).fit(X, y)\nprint(\"Lasso (L1) non-zero weights:\", np.sum(np.abs(l1.coef_) > 1e-4), l1.coef_.round(2))\nprint(\"Ridge (L2) non-zero weights:\", np.sum(np.abs(l2.coef_) > 1e-4), l2.coef_.round(2))",
      "L1正則化（Lasso）が不要特徴量の係数を厳密に0へスパース化する一方、L2正則化（Ridge）は全係数を滑らかに縮小することを数値比較します。",
      "Demonstrates L1 (Lasso) driving irrelevant coefficients to exact zero while L2 (Ridge) shrinks all weights smoothly."
    ],
    "cross-validation": [
      "python",
      "from sklearn.datasets import load_breast_cancer\nfrom sklearn.ensemble import GradientBoostingClassifier\nfrom sklearn.model_selection import StratifiedKFold, cross_validate\n\nX, y = load_breast_cancer(return_X_y=True)\ncv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)\nres = cross_validate(\n    GradientBoostingClassifier(random_state=42),\n    X, y, cv=cv, scoring=[\"accuracy\", \"roc_auc\"], return_train_score=True\n)\nprint(f\"Train AUC: {res['train_roc_auc'].mean():.4f} | Valid AUC: {res['test_roc_auc'].mean():.4f}\")",
      "クラス比率を保つ層化5分割交差検証（StratifiedKFold）で学習スコアと検証スコアを同時に算出し、過学習の有無を点検します。",
      "Runs stratified 5-fold cross-validation returning both train and validation ROC-AUC to detect overfitting."
    ],
    "confusion-matrix": [
      "python",
      "from sklearn.metrics import classification_report, confusion_matrix\n\ny_true = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]\ny_pred = [1, 1, 0, 1, 0, 0, 0, 1, 0, 0]\n\ntn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\nprint(f\"TP={tp}, FP={fp}, FN={fn}, TN={tn}\")\nprint(classification_report(y_true, y_pred, digits=3))",
      "混同行列からTP/FP/FN/TNの4象限とクラス別Precision/Recall/F1を一括出力する評価コードです。",
      "Computes TP/FP/FN/TN from a confusion matrix alongside a per-class precision, recall, and F1 report."
    ],
    "precision-and-recall": [
      "python",
      "import numpy as np\nfrom sklearn.metrics import precision_recall_curve\n\ny_true = np.array([0, 0, 1, 0, 1, 1, 0, 1])\ny_prob = np.array([0.1, 0.35, 0.4, 0.55, 0.65, 0.8, 0.2, 0.9])\n\nprec, rec, thr = precision_recall_curve(y_true, y_prob)\nfor p, r, t in zip(prec[:-1], rec[:-1], thr):\n    print(f\"threshold={t:.2f} -> precision={p:.2f}, recall={r:.2f}\")",
      "分類しきい値を変化させたときの適合率（Precision）と再現率（Recall）のトレードオフを一覧出力します。",
      "Sweeps decision thresholds with precision_recall_curve to inspect the precision-recall tradeoff."
    ],
    "f1-score": [
      "python",
      "from sklearn.metrics import f1_score\n\n# Imbalanced 3-class predictions (class 2 is rare)\ny_true = [0, 0, 0, 0, 0, 0, 1, 1, 2, 2]\ny_pred = [0, 0, 0, 0, 0, 0, 1, 0, 0, 0]\n\nprint(\"Micro F1   :\", round(f1_score(y_true, y_pred, average=\"micro\"), 3))\nprint(\"Macro F1   :\", round(f1_score(y_true, y_pred, average=\"macro\"), 3))\nprint(\"Weighted F1:\", round(f1_score(y_true, y_pred, average=\"weighted\"), 3))",
      "不均衡データでMicro/Macro/Weighted F1が大きく乖離し、少数クラスの見逃しをMacro F1が敏感に捉えることを数値で確認できます。",
      "Compares micro, macro, and weighted F1 on imbalanced multiclass labels to show how macro F1 penalizes missed minority classes."
    ],
    "roc-auc": [
      "python",
      "from sklearn.datasets import make_classification\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import roc_auc_score, roc_curve\nfrom sklearn.model_selection import train_test_split\n\nX, y = make_classification(n_samples=400, weights=[0.85, 0.15], random_state=42)\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, stratify=y, random_state=42)\nprobs = LogisticRegression().fit(X_tr, y_tr).predict_proba(X_te)[:, 1]\n\nfpr, tpr, thresholds = roc_curve(y_te, probs)\nbest_idx = (tpr - fpr).argmax()  # Youden's J statistic\nprint(f\"ROC-AUC={roc_auc_score(y_te, probs):.4f}, optimal_threshold={thresholds[best_idx]:.3f}\")",
      "ROC曲線からROC-AUCとYouden指標（TPR−FPR最大）に基づく最適しきい値を算出する実行例です。",
      "Computes ROC-AUC and selects the optimal operating threshold maximizing Youden's J statistic (TPR - FPR)."
    ],
    "mse-rmse-mae": [
      "python",
      "import numpy as np\n\ny_true = np.array([10.0, 12.0, 15.0, 20.0, 22.0])\ny_pred = np.array([10.5, 11.5, 14.5, 20.5, 32.0])  # Single +10 outlier error\n\nerr = y_true - y_pred\nmse = np.mean(err ** 2)\nrmse = np.sqrt(mse)\nmae = np.mean(np.abs(err))\nprint(f\"MSE={mse:.2f}, RMSE={rmse:.2f}, MAE={mae:.2f}\")  # RMSE >> MAE due to outlier",
      "1件の大きな外れ誤差があるときに二乗誤差系のMSE/RMSEがMAEより強くペナルティを与える特性を数値で再現します。",
      "Computes MSE, RMSE, and MAE in NumPy to illustrate how squared metrics penalize a single large outlier far more than MAE."
    ],
    "cross-entropy-loss": [
      "python",
      "import torch\nimport torch.nn.functional as F\n\nlogits = torch.tensor([[2.1, 0.5, -1.0], [0.2, 1.8, 0.4]])\ntargets = torch.tensor([0, 1])\n\n# Built-in numerically stable Cross-Entropy\nce_builtin = F.cross_entropy(logits, targets)\n\n# Manual verification: -mean(log(softmax(logits)[target]))\nlog_probs = logits - torch.logsumexp(logits, dim=-1, keepdim=True)\nce_manual = -log_probs[torch.arange(len(targets)), targets].mean()\nprint(f\"builtin={ce_builtin.item():.6f}, manual={ce_manual.item():.6f}\")",
      "PyTorchのF.cross_entropyとlogsumexpによる手計算−log(softmax)が一致することを確認し、交差エントロピー損失の定義を検証します。",
      "Verifies PyTorch F.cross_entropy against a manual logsumexp negative log-likelihood calculation."
    ],
    "gradient-descent": [
      "python",
      "import numpy as np\n\n# Minimize L(w) = mean((w * x - y)^2) where true slope is 3.5\nx = np.linspace(0, 10, 50)\ny = 3.5 * x + 1.0\nw, b, lr = 0.0, 0.0, 0.01\n\nfor step in range(400):\n    err = (w * x + b) - y\n    w -= lr * (2.0 / len(x)) * np.dot(err, x)\n    b -= lr * (2.0 / len(x)) * np.sum(err)\n\nprint(f\"Learned: w={w:.3f}, b={b:.3f}\")  # Converges near w=3.500, b=1.000",
      "フレームワークを使わずNumPyのみで勾配計算とパラメータ更新を反復し、真の係数（w=3.5, b=1.0）へ収束する勾配降下法を確認できます。",
      "Pure NumPy batch gradient descent converging to the true linear slope and intercept without ML frameworks."
    ],
    "adam-optimizer": [
      "python",
      "import torch\nimport torch.nn as nn\n\nmodel = nn.Linear(8, 2)\noptimizer = torch.optim.AdamW(model.parameters(), lr=3e-3, weight_decay=1e-2)\nscheduler = torch.optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=20)\n\nfor epoch in range(20):\n    loss = nn.functional.cross_entropy(model(torch.randn(16, 8)), torch.randint(0, 2, (16,)))\n    optimizer.zero_grad()\n    loss.backward()\n    optimizer.step()\n    scheduler.step()\nprint(f\"Final LR: {scheduler.get_last_lr()[0]:.6f}, Loss: {loss.item():.4f}\")",
      "分離型Weight Decayを備えたAdamWオプティマイザとコサインアニーリング学習率スケジューラを組み合わせたPyTorch学習ループです。",
      "Combines AdamW (decoupled weight decay) with CosineAnnealingLR in a standard PyTorch training loop."
    ],
    "backpropagation": [
      "python",
      "import torch\n\nx = torch.tensor(2.0, requires_grad=True)\nw = torch.tensor(3.0, requires_grad=True)\nloss = (w * x + 1.0) ** 2  # d(loss)/dw = 2*(w*x + 1)*x = 2*7*2 = 28\nloss.backward()\n\n# Compare analytical autograd gradient against finite-difference check\neps = 1e-4\nnum_grad_w = (((w + eps) * x + 1.0) ** 2 - ((w - eps) * x + 1.0) ** 2) / (2 * eps)\nprint(f\"autograd dw={w.grad.item():.4f}, numeric dw={num_grad_w.item():.4f}\")",
      "PyTorchのautograd（誤差逆伝播）が算出する解析的勾配と中心差分による数値勾配が一致することを検証する実行例です。",
      "Compares PyTorch autograd backpropagation gradients against a numerical finite-difference gradient check."
    ],
    "activation-function": [
      "python",
      "import numpy as np\n\nz = np.array([-2.0, 0.0, 1.5, 4.0])\nrelu = np.maximum(0.0, z)\nsigmoid = 1.0 / (1.0 + np.exp(-z))\ntanh = np.tanh(z)\nshifted = z - np.max(z)  # Subtract max for numerical stability\nsoftmax = np.exp(shifted) / np.sum(np.exp(shifted))\n\nprint(\"ReLU   :\", relu.round(3))\nprint(\"Sigmoid:\", sigmoid.round(3))\nprint(\"Tanh   :\", tanh.round(3))\nprint(\"Softmax:\", softmax.round(3), \"sum=\", round(softmax.sum(), 3))",
      "ReLU・Sigmoid・Tanhおよびオーバーフロー対策を施したSoftmaxをNumPyで計算し、出力レンジと確率和1の性質を確認できます。",
      "Computes ReLU, Sigmoid, Tanh, and numerically stable Softmax in NumPy to inspect their output ranges."
    ],
    "multi-layer-perceptron": [
      "python",
      "import torch\nimport torch.nn as nn\n\nclass ModernMLP(nn.Module):\n    def __init__(self, in_dim: int, hidden: int, num_classes: int) -> None:\n        super().__init__()\n        self.net = nn.Sequential(\n            nn.Linear(in_dim, hidden),\n            nn.LayerNorm(hidden),\n            nn.GELU(),\n            nn.Dropout(0.1),\n            nn.Linear(hidden, num_classes),\n        )\n\n    def forward(self, x: torch.Tensor) -> torch.Tensor:\n        return self.net(x)\n\nlogits = ModernMLP(16, 64, 4)(torch.randn(8, 16))\nprint(\"Output shape:\", tuple(logits.shape))  # (8, 4)",
      "Linear・LayerNorm・GELU・Dropoutで構成された実用的な多層パーセプトロン（MLP）のPyTorch実装とテンソル形状確認です。",
      "Defines a PyTorch Multi-Layer Perceptron with LayerNorm, GELU, and Dropout and verifies output tensor shape."
    ],
    "convolutional-neural-network": [
      "python",
      "import torch\nimport torch.nn as nn\n\nclass SimpleCNN(nn.Module):\n    def __init__(self, num_classes: int = 10) -> None:\n        super().__init__()\n        self.features = nn.Sequential(\n            nn.Conv2d(3, 16, kernel_size=3, padding=1),\n            nn.BatchNorm2d(16),\n            nn.ReLU(),\n            nn.MaxPool2d(2),  # 32x32 -> 16x16\n            nn.Conv2d(16, 32, kernel_size=3, padding=1),\n            nn.ReLU(),\n            nn.AdaptiveAvgPool2d((1, 1)),\n        )\n        self.head = nn.Linear(32, num_classes)\n\n    def forward(self, x: torch.Tensor) -> torch.Tensor:\n        return self.head(self.features(x).flatten(1))\n\nprint(tuple(SimpleCNN()(torch.randn(4, 3, 32, 32)).shape))  # (4, 10)",
      "Conv2d・BatchNorm2d・MaxPool2d・AdaptiveAvgPool2dを連結した画像分類CNNの順伝播と出力形状を確認できます。",
      "Minimal PyTorch CNN using Conv2d, BatchNorm2d, MaxPool2d, and AdaptiveAvgPool2d for 32x32 RGB classification."
    ],
    "lstm": [
      "python",
      "import torch\nimport torch.nn as nn\n\nclass SequenceClassifier(nn.Module):\n    def __init__(self, input_dim: int, hidden_dim: int, num_classes: int) -> None:\n        super().__init__()\n        self.lstm = nn.LSTM(input_dim, hidden_dim, num_layers=2, batch_first=True, dropout=0.2)\n        self.fc = nn.Linear(hidden_dim, num_classes)\n\n    def forward(self, x: torch.Tensor) -> torch.Tensor:\n        _, (h_n, _) = self.lstm(x)  # h_n: (num_layers, batch, hidden_dim)\n        return self.fc(h_n[-1])     # Classify from final layer's last hidden state\n\nlogits = SequenceClassifier(12, 32, 3)(torch.randn(5, 20, 12))\nprint(\"Sequence logits shape:\", tuple(logits.shape))  # (5, 3)",
      "2層LSTMで系列長20の時系列テンソルを処理し、最終層の隠れ状態h_n[-1]からクラス分類するPyTorch実装です。",
      "Processes a batch of 20-step sequences with a 2-layer PyTorch LSTM and classifies from the final hidden state."
    ],
    "scaled-dot-product-attention": [
      "python",
      "import math, torch\nimport torch.nn.functional as F\n\ndef scaled_dot_product_attention(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor, causal: bool = False):\n    d_k = q.size(-1)\n    scores = (q @ k.transpose(-2, -1)) / math.sqrt(d_k)\n    if causal:\n        mask = torch.triu(torch.ones_like(scores, dtype=torch.bool), diagonal=1)\n        scores = scores.masked_fill(mask, float(\"-inf\"))\n    weights = F.softmax(scores, dim=-1)\n    return weights @ v, weights\n\nB, T, D = 2, 4, 16\nq = k = v = torch.randn(B, T, D)\nout, attn = scaled_dot_product_attention(q, k, v, causal=True)\nprint(\"out:\", tuple(out.shape), \"row0_sum:\", attn[0, 0].sum().item())",
      "Softmax(QKᵀ/√d_k)Vの式と因果マスクをPyTorchで直接実装し、アテンション重みの正規化と出力形状を確認できます。",
      "Implements Scaled Dot-Product Attention with optional causal masking from scratch in PyTorch."
    ],
    "multi-head-attention": [
      "python",
      "import torch\nimport torch.nn as nn\n\nmha = nn.MultiheadAttention(embed_dim=64, num_heads=8, dropout=0.1, batch_first=True)\nx = torch.randn(2, 10, 64)  # (batch=2, seq_len=10, embed_dim=64)\n\nattn_out, attn_weights = mha(x, x, x, average_attn_weights=False)\nprint(\"Output shape :\", tuple(attn_out.shape))      # (2, 10, 64)\nprint(\"Weights shape:\", tuple(attn_weights.shape))  # (2, 8, 10, 10) per head",
      "8ヘッド並列のMultiheadAttentionを実行し、各ヘッドごとに(10, 10)の独立したアテンション重み行列が得られることを確認します。",
      "Runs an 8-head PyTorch MultiheadAttention layer and inspects per-head (10x10) attention weight tensors."
    ],
    "masked-self-attention": [
      "python",
      "import torch\nimport torch.nn.functional as F\n\nT, D = 4, 8\nq = k = torch.randn(T, D)\nscores = (q @ k.T) / (D ** 0.5)\n\n# Upper-triangular -inf mask blocks every token from attending to future positions\ncausal_mask = torch.triu(torch.full((T, T), float(\"-inf\")), diagonal=1)\nweights = F.softmax(scores + causal_mask, dim=-1)\nprint(weights.round(decimals=3))  # Strictly lower-triangular probability matrix",
      "上三角行列に−∞マスクを加算してSoftmaxを通すことで、未来トークンへの注意重みが厳密に0になる因果自己注意を確認できます。",
      "Applies an upper-triangular -inf causal mask before Softmax to verify zero attention weight on future tokens."
    ],
    "positional-encoding": [
      "python",
      "import math, torch\n\ndef sinusoidal_positional_encoding(max_len: int, d_model: int) -> torch.Tensor:\n    pe = torch.zeros(max_len, d_model)\n    pos = torch.arange(max_len, dtype=torch.float32).unsqueeze(1)\n    div = torch.exp(torch.arange(0, d_model, 2, dtype=torch.float32) * (-math.log(10000.0) / d_model))\n    pe[:, 0::2] = torch.sin(pos * div)\n    pe[:, 1::2] = torch.cos(pos * div)\n    return pe\n\npe = sinusoidal_positional_encoding(max_len=16, d_model=8)\nprint(\"PE shape:\", tuple(pe.shape), \"pos=1:\", pe[1].round(decimals=3).tolist())",
      "Transformer原論文の正弦・余弦（sin/cos）位置エンコーディング行列を生成し、トークン位置ごとの固有ベクトルを確認できます。",
      "Generates the Vaswani et al. sinusoidal positional encoding matrix in PyTorch."
    ],
    "rotary-position-embedding": [
      "python",
      "import torch\n\ndef apply_rope(x: torch.Tensor, base: float = 10000.0) -> torch.Tensor:\n    # x shape: (seq_len, head_dim) where head_dim is even\n    T, D = x.shape\n    theta = base ** (-torch.arange(0, D, 2, dtype=torch.float32) / D)\n    freqs = torch.outer(torch.arange(T, dtype=torch.float32), theta)\n    x_complex = torch.view_as_complex(x.float().reshape(T, D // 2, 2))\n    rot = torch.polar(torch.ones_like(freqs), freqs)\n    return torch.view_as_real(x_complex * rot).reshape(T, D)\n\nq = torch.randn(6, 16)\nq_rot = apply_rope(q)\n# RoPE preserves vector norm while encoding relative position in dot products\nprint(\"Norm preserved:\", torch.allclose(q.norm(dim=-1), q_rot.norm(dim=-1), atol=1e-5))",
      "複素回転によりQuery/Keyへ相対位置を埋め込むRoPE（Rotary Position Embedding）を実装し、ベクトルノルムが保存されることを検証します。",
      "Implements Rotary Position Embedding (RoPE) via complex rotation and verifies that vector norms are preserved."
    ],
    "layer-norm-rmsnorm": [
      "python",
      "import torch\nimport torch.nn as nn\n\nclass RMSNorm(nn.Module):\n    def __init__(self, dim: int, eps: float = 1e-6) -> None:\n        super().__init__()\n        self.eps = eps\n        self.weight = nn.Parameter(torch.ones(dim))\n\n    def forward(self, x: torch.Tensor) -> torch.Tensor:\n        rms = torch.rsqrt(x.pow(2).mean(dim=-1, keepdim=True) + self.eps)\n        return x * rms * self.weight\n\nx = torch.randn(2, 4, 8)\nln_out = nn.LayerNorm(8)(x)\nrms_out = RMSNorm(8)(x)\nprint(\"LayerNorm mean~0:\", ln_out.mean(-1).abs().max().item() < 1e-5, \"| RMSNorm RMS~1:\", rms_out.pow(2).mean(-1).sqrt().mean().item())",
      "平均引き算を省き二乗平均平方根のみで正規化するRMSNorm（Llama等で採用）を実装し、LayerNormとの挙動差を比較します。",
      "Implements RMSNorm (used in modern LLMs like Llama) and compares its normalization invariant against LayerNorm."
    ],
    "residual-connection": [
      "python",
      "import torch\nimport torch.nn as nn\n\nclass PreNormResidualBlock(nn.Module):\n    def __init__(self, dim: int) -> None:\n        super().__init__()\n        self.norm = nn.LayerNorm(dim)\n        self.ffn = nn.Sequential(nn.Linear(dim, dim * 4), nn.GELU(), nn.Linear(dim * 4, dim))\n\n    def forward(self, x: torch.Tensor) -> torch.Tensor:\n        return x + self.ffn(self.norm(x))  # Skip connection preserves gradient highway\n\nx = torch.randn(2, 8, 32, requires_grad=True)\ny = PreNormResidualBlock(32)(x)\ny.sum().backward()\nprint(\"Input grad norm:\", round(x.grad.norm().item(), 3))",
      "Pre-LN残差接続（x + F(LN(x))）により深いネットワークでも入力側へ安定した勾配が逆伝播することを確認できるPyTorch実装です。",
      "Demonstrates a Pre-LN residual block (x + F(LN(x))) preserving healthy gradient flow back to the input."
    ],
    "transformer-architecture": [
      "python",
      "import torch\nimport torch.nn as nn\n\nlayer = nn.TransformerEncoderLayer(\n    d_model=64, nhead=4, dim_feedforward=256,\n    activation=\"gelu\", batch_first=True, norm_first=True\n)\nencoder = nn.TransformerEncoder(layer, num_layers=3)\n\ntokens = torch.randn(2, 12, 64)  # (batch=2, seq_len=12, d_model=64)\nencoded = encoder(tokens)\nprint(\"Encoded shape:\", tuple(encoded.shape))  # (2, 12, 64)",
      "Pre-Norm・4ヘッド注意・GELU FFNを備えた3層TransformerエンコーダをPyTorchで組み立て、系列テンソルの変換を確認します。",
      "Builds a 3-layer Pre-Norm Transformer encoder in PyTorch with 4 attention heads and GELU feed-forward layers."
    ],
    "mixture-of-experts": [
      "python",
      "import torch\nimport torch.nn as nn\nimport torch.nn.functional as F\n\nclass Top2MoE(nn.Module):\n    def __init__(self, dim: int, num_experts: int = 4) -> None:\n        super().__init__()\n        self.gate = nn.Linear(dim, num_experts)\n        self.experts = nn.ModuleList([nn.Sequential(nn.Linear(dim, dim * 2), nn.ReLU(), nn.Linear(dim * 2, dim)) for _ in range(num_experts)])\n\n    def forward(self, x: torch.Tensor) -> torch.Tensor:\n        probs = F.softmax(self.gate(x), dim=-1)\n        top2_w, top2_idx = torch.topk(probs, k=2, dim=-1)\n        top2_w = top2_w / top2_w.sum(dim=-1, keepdim=True)\n        out = torch.zeros_like(x)\n        for k in range(2):\n            for e_idx, expert in enumerate(self.experts):\n                mask = top2_idx[..., k] == e_idx\n                if mask.any():\n                    out[mask] += top2_w[..., k][mask].unsqueeze(-1) * expert(x[mask])\n        return out\n\nprint(tuple(Top2MoE(16, num_experts=4)(torch.randn(2, 5, 16)).shape))  # (2, 5, 16)",
      "ルーター（gate）が各トークンごとに上位2エキスパートのみを選択・加重合成するスパースTop-2 MoE層のPyTorch実装です。",
      "Implements a sparse Top-2 gated Mixture of Experts layer routing each token to only 2 of 4 expert FFNs."
    ],
    "kv-cache": [
      "python",
      "import math, torch\nimport torch.nn.functional as F\n\ndef decode_step_with_kv_cache(q_new, k_new, v_new, past_kv=None):\n    # Append only the newest token's K/V instead of recomputing full history\n    if past_kv is not None:\n        k = torch.cat([past_kv[0], k_new], dim=1)\n        v = torch.cat([past_kv[1], v_new], dim=1)\n    else:\n        k, v = k_new, v_new\n    scores = (q_new @ k.transpose(-2, -1)) / math.sqrt(q_new.size(-1))\n    out = F.softmax(scores, dim=-1) @ v\n    return out, (k, v)\n\npast = None\nfor step in range(3):\n    q, k, v = torch.randn(1, 1, 16), torch.randn(1, 1, 16), torch.randn(1, 1, 16)\n    out, past = decode_step_with_kv_cache(q, k, v, past)\n    print(f\"step={step}, cached_len={past[0].size(1)}, out={tuple(out.shape)}\")",
      "自己回帰デコード時に過去トークンのKey/Valueテンソルをキャッシュ連結し、毎ステップ1トークン分だけ計算するKVキャッシュの仕組みです。",
      "Caches and concatenates past K/V tensors across autoregressive decode steps to avoid recomputing prefix projections."
    ],
    "flash-attention": [
      "python",
      "import torch\nimport torch.nn.functional as F\nfrom torch.nn.attention import SDPBackend, sdpa_kernel\n\n# PyTorch 2+ dispatches to FlashAttention / Memory-Efficient fused kernels on GPU\ndevice = \"cuda\" if torch.cuda.is_available() else \"cpu\"\ndtype = torch.bfloat16 if device == \"cuda\" else torch.float32\nq = torch.randn(2, 8, 512, 64, device=device, dtype=dtype)\nk = torch.randn_like(q)\nv = torch.randn_like(q)\n\nbackends = [SDPBackend.FLASH_ATTENTION, SDPBackend.EFFICIENT_ATTENTION, SDPBackend.MATH]\nwith sdpa_kernel(backends):\n    out = F.scaled_dot_product_attention(q, k, v, is_causal=True)\nprint(\"Fused SDPA output:\", tuple(out.shape), \"device:\", device)",
      "PyTorch標準のF.scaled_dot_product_attention(is_causal=True)でFlashAttention融合カーネルを呼び出し、O(N²)の中間行列確保を回避します。",
      "Uses PyTorch F.scaled_dot_product_attention with sdpa_kernel to invoke FlashAttention without materializing the N x N matrix."
    ],
    "token-and-tokenization": [
      "python",
      "import tiktoken\n\nenc = tiktoken.get_encoding(\"cl100k_base\")\ntext = \"Transformer models process subword tokens, not raw characters.\"\ntoken_ids = enc.encode(text)\npieces = [enc.decode([tid]) for tid in token_ids]\n\nprint(f\"chars={len(text)}, tokens={len(token_ids)}\")\nprint(\"IDs   :\", token_ids[:8])\nprint(\"Pieces:\", pieces[:8])",
      "tiktoken（BPEトークナイザー）で文字列をサブワード単位のトークンID列へ符号化・復元し、文字数とトークン数の違いを確認できます。",
      "Encodes and decodes text with tiktoken's BPE tokenizer to inspect subword token boundaries and token counts."
    ],
    "llm-temperature": [
      "python",
      "import numpy as np\n\nlogits = np.array([2.5, 2.0, 1.0, 0.2])\n\ndef softmax_with_temp(z: np.ndarray, temp: float) -> np.ndarray:\n    scaled = z / temp\n    shifted = scaled - np.max(scaled)\n    exp = np.exp(shifted)\n    return exp / exp.sum()\n\nfor T in [0.2, 1.0, 2.0]:\n    print(f\"T={T}: probs={softmax_with_temp(logits, T).round(3)}\")",
      "ロジットを温度Tで割ってからSoftmaxを取ることで、低温度（T=0.2）では最上位に集中し高温度（T=2.0）では平坦化することを確認できます。",
      "Scales logits by temperature T before Softmax to compare peaked (T=0.2) vs flatter (T=2.0) token probability distributions."
    ],
    "top-p-top-k-sampling": [
      "python",
      "import numpy as np\n\nprobs = np.array([0.45, 0.25, 0.15, 0.08, 0.05, 0.02])\n\ndef sample_top_k_top_p(p: np.ndarray, top_k: int = 4, top_p: float = 0.85) -> np.ndarray:\n    order = np.argsort(-p)[:top_k]\n    sorted_p = p[order]\n    cum = np.cumsum(sorted_p)\n    cutoff = np.searchsorted(cum, top_p) + 1\n    kept_idx, kept_p = order[:cutoff], sorted_p[:cutoff]\n    renorm = np.zeros_like(p)\n    renorm[kept_idx] = kept_p / kept_p.sum()\n    return renorm\n\nprint(\"Filtered & renormalized:\", sample_top_k_top_p(probs, top_k=4, top_p=0.85).round(3))",
      "Top-kで上位候補を絞り、さらに累積確率がTop-p（0.85）に達する最小核集合のみを残して再正規化するサンプリング実装です。",
      "Filters token probabilities by Top-k and Nucleus (Top-p) cumulative mass, then renormalizes the surviving distribution."
    ],
    "beam-search": [
      "python",
      "import math\n\n# Toy next-token probability table per decoding step\nstep_probs = [\n    {\"A\": 0.6, \"B\": 0.4},\n    {\"A\": {\"X\": 0.2, \"Y\": 0.8}, \"B\": {\"X\": 0.9, \"Y\": 0.1}},\n]\n\ndef beam_search(beam_width: int = 2):\n    beams = [(\"\", 0.0)]  # (sequence, cumulative log-prob)\n    # Step 0\n    beams = sorted([(tok, math.log(p)) for tok, p in step_probs[0].items()], key=lambda x: -x[1])[:beam_width]\n    # Step 1\n    candidates = []\n    for seq, score in beams:\n        for tok, p in step_probs[1][seq].items():\n            candidates.append((seq + tok, score + math.log(p)))\n    return sorted(candidates, key=lambda x: -x[1])[:beam_width]\n\nfor seq, lp in beam_search(beam_width=2):\n    print(f\"seq={seq}, prob={math.exp(lp):.3f}\")",
      "各ステップで対数確率和の上位beam_width個の候補系列を保持・展開するビームサーチの動作を確認できます。",
      "Maintains the top-k highest log-probability hypotheses across decoding steps in a runnable Beam Search."
    ],
    "perplexity": [
      "python",
      "import torch\nimport torch.nn.functional as F\n\n# Next-token logits for a 4-token sequence over vocab_size=5\nlogits = torch.tensor([\n    [3.0, 0.5, -1.0, 0.0, 0.2],\n    [0.1, 2.8, 0.4, -0.5, 0.0],\n    [-0.2, 0.3, 2.5, 0.1, 0.0],\n    [0.0, 0.1, 0.2, 2.2, 0.4],\n])\ntarget_ids = torch.tensor([0, 1, 2, 3])\n\nnll = F.cross_entropy(logits, target_ids)\nppl = torch.exp(nll)\nprint(f\"Cross-Entropy NLL={nll.item():.4f}, Perplexity={ppl.item():.3f}\")",
      "言語モデルの平均負の対数尤度（交差エントロピー損失）の指数exp(NLL)としてパープレキシティを算出する計算例です。",
      "Computes language model perplexity as exp(cross_entropy_loss) over next-token prediction logits."
    ],
    "structured-outputs": [
      "python",
      "import json\nfrom anthropic import Anthropic\nfrom pydantic import BaseModel\n\nclass IncidentReport(BaseModel):\n    severity: str\n    service: str\n    summary: str\n\nclient = Anthropic()\nmsg = client.messages.create(\n    model=\"claude-sonnet-4-20250514\",\n    max_tokens=256,\n    tools=[{\n        \"name\": \"emit_incident\",\n        \"description\": \"Emit a structured incident report\",\n        \"input_schema\": IncidentReport.model_json_schema(),\n    }],\n    tool_choice={\"type\": \"tool\", \"name\": \"emit_incident\"},\n    messages=[{\"role\": \"user\", \"content\": \"Checkout API returned 502 errors for 10 minutes (high severity).\"}],\n)\nreport = IncidentReport.model_validate(msg.content[0].input)\nprint(report.model_dump_json(indent=2))",
      "Pydanticから生成したJSON Schemaをtool_choiceで強制指定し、型安全な構造化出力を受け取って検証するClaude API実装です。",
      "Enforces schema-conformant JSON extraction from Claude using Pydantic's JSON Schema, tool_choice, and model_validate."
    ],
    "tool-use-function-calling": [
      "python",
      "from anthropic import Anthropic\n\nclient = Anthropic()\ntools = [{\n    \"name\": \"get_stock_price\",\n    \"description\": \"Get latest stock price in USD for a ticker symbol\",\n    \"input_schema\": {\"type\": \"object\", \"properties\": {\"ticker\": {\"type\": \"string\"}}, \"required\": [\"ticker\"]},\n}]\n\nmessages = [{\"role\": \"user\", \"content\": \"What is the price of AAPL?\"}]\nresp = client.messages.create(model=\"claude-sonnet-4-20250514\", max_tokens=256, tools=tools, messages=messages)\n\nif resp.stop_reason == \"tool_use\":\n    call = next(b for b in resp.content if b.type == \"tool_use\")\n    tool_output = {\"ticker\": call.input[\"ticker\"], \"price_usd\": 227.50}\n    messages += [\n        {\"role\": \"assistant\", \"content\": resp.content},\n        {\"role\": \"user\", \"content\": [{\"type\": \"tool_result\", \"tool_use_id\": call.id, \"content\": str(tool_output)}]},\n    ]\n    final = client.messages.create(model=\"claude-sonnet-4-20250514\", max_tokens=256, tools=tools, messages=messages)\n    print(final.content[0].text)",
      "Claude APIでツールスキーマを宣言し、モデルが返したtool_useブロックを実行してtool_resultを返却する一連のフローです。",
      "Full Claude Tool Use round-trip: declaring tool JSON Schema, handling tool_use, and returning tool_result."
    ],
    "prompt-caching": [
      "python",
      "from anthropic import Anthropic\n\nclient = Anthropic()\nlarge_handbook = open(\"docs/architecture-handbook.md\", encoding=\"utf-8\").read()\n\nresp = client.messages.create(\n    model=\"claude-sonnet-4-20250514\",\n    max_tokens=512,\n    system=[{\n        \"type\": \"text\",\n        \"text\": large_handbook,\n        \"cache_control\": {\"type\": \"ephemeral\"},  # Cache static prefix across calls\n    }],\n    messages=[{\"role\": \"user\", \"content\": \"Summarize the disaster recovery RTO/RPO targets.\"}],\n)\nprint(\"cache_creation:\", resp.usage.cache_creation_input_tokens, \"cache_read:\", resp.usage.cache_read_input_tokens)",
      "長大なシステム文書にcache_control: ephemeralを付与し、2回目以降の推論でcache_read_input_tokensによるコスト・遅延削減を確認します。",
      "Marks a large static system prompt with cache_control: ephemeral and inspects cache creation vs cache read token usage."
    ],
    "extended-thinking-models": [
      "python",
      "from anthropic import Anthropic\n\nclient = Anthropic()\nresp = client.messages.create(\n    model=\"claude-sonnet-4-20250514\",\n    max_tokens=4096,\n    thinking={\"type\": \"enabled\", \"budget_tokens\": 2048},\n    messages=[{\"role\": \"user\", \"content\": \"Prove that sqrt(2) is irrational in 5 concise steps.\"}],\n)\n\nfor block in resp.content:\n    if block.type == \"thinking\":\n        print(\"[Thinking]\", block.thinking[:200], \"...\")\n    elif block.type == \"text\":\n        print(\"[Answer]\\n\", block.text)",
      "thinkingパラメータで推論トークン予算（budget_tokens）を有効化し、思考過程ブロックと最終回答ブロックを分けて取得する実装です。",
      "Enables Extended Thinking with a token budget on Claude and separates thinking blocks from the final text answer."
    ],
    "llm-batch-api": [
      "python",
      "from anthropic import Anthropic\n\nclient = Anthropic()\nprompts = [(\"doc-1\", \"Classify sentiment: Great battery life!\"), (\"doc-2\", \"Classify sentiment: App crashed twice.\")]\n\nbatch = client.messages.batches.create(\n    requests=[\n        {\n            \"custom_id\": doc_id,\n            \"params\": {\n                \"model\": \"claude-haiku-4-5-20251001\",\n                \"max_tokens\": 64,\n                \"messages\": [{\"role\": \"user\", \"content\": text}],\n            },\n        }\n        for doc_id, text in prompts\n    ]\n)\nprint(f\"Batch ID: {batch.id}, status: {batch.processing_status}\")",
      "非同期バッチAPI（messages.batches.create）へ複数リクエストを一括投入し、オフライン大量処理のコストを削減する実装例です。",
      "Submits multiple prompts asynchronously via the Anthropic Message Batches API with custom_id correlation."
    ],
    "model-context-protocol": [
      "python",
      "# pip install mcp\nfrom mcp.server.fastmcp import FastMCP\n\nmcp = FastMCP(\"inventory-server\")\n\nSTOCK = {\"SKU-100\": 24, \"SKU-200\": 0}\n\n@mcp.tool()\ndef check_stock(sku: str) -> dict:\n    \"\"\"Return current warehouse stock count for a SKU.\"\"\"\n    return {\"sku\": sku, \"qty\": STOCK.get(sku, 0)}\n\n@mcp.resource(\"inventory://catalog\")\ndef list_catalog() -> str:\n    return \"\\n\".join(f\"{k}: {v}\" for k, v in STOCK.items())\n\nif __name__ == \"__main__\":\n    mcp.run(transport=\"stdio\")",
      "Python公式MCP SDK（FastMCP）でToolとResourceを公開し、stdio経由で任意のMCP対応AIクライアントから接続できる最小サーバーです。",
      "Minimal Python FastMCP server exposing an inventory tool and resource over stdio for any MCP-compatible host."
    ],
    "mcp-server-client-primitives": [
      "typescript",
      "import { Client } from \"@modelcontextprotocol/sdk/client/index.js\";\nimport { StdioClientTransport } from \"@modelcontextprotocol/sdk/client/stdio.js\";\n\nconst transport = new StdioClientTransport({ command: \"python3\", args: [\"server.py\"] });\nconst client = new Client({ name: \"it-lab-client\", version: \"1.0.0\" });\n\nawait client.connect(transport);\nconst { tools } = await client.listTools();\nconsole.log(\"Discovered tools:\", tools.map((t) => t.name));\n\nconst result = await client.callTool({ name: \"check_stock\", arguments: { sku: \"SKU-100\" } });\nconsole.log(\"Tool result:\", result.content);\nawait client.close();",
      "TypeScript公式MCPクライアントがStdioClientTransportでMCPサーバーを起動し、tools/listで発見したツールをtools/callで実行する例です。",
      "Official TypeScript MCP client connecting over stdio, discovering server tools via listTools, and invoking callTool."
    ],
    "rag": [
      "python",
      "import numpy as np\n\n# Minimal end-to-end RAG: retrieve top-k chunks by cosine similarity -> build grounded prompt\ndocs = [\n    \"PostgreSQL VACUUM reclaims storage occupied by dead tuples.\",\n    \"Redis AOF logs every write operation for durability.\",\n    \"Kubernetes Readiness Probes control Service traffic routing.\",\n]\n# Toy unit-normalized embeddings (replace with real embedding API in production)\ndoc_vecs = np.array([[0.95, 0.2, 0.1], [0.2, 0.95, 0.1], [0.1, 0.1, 0.98]])\nquery = \"How does PostgreSQL reclaim dead tuples?\"\nq_vec = np.array([0.96, 0.15, 0.05])\n\nscores = (doc_vecs @ q_vec) / (np.linalg.norm(doc_vecs, axis=1) * np.linalg.norm(q_vec))\ntop_k = [docs[i] for i in np.argsort(-scores)[:2]]\nprompt = f\"Answer using ONLY context:\\n- \" + \"\\n- \".join(top_k) + f\"\\nQuestion: {query}\"\nprint(prompt)",
      "クエリと文書チャンクのコサイン類似度で上位文書を検索し、根拠コンテキスト付きプロンプトを構築するRAGの最小パイプラインです。",
      "End-to-end minimal RAG pipeline retrieving top-k chunks via cosine similarity and injecting them into a grounded prompt."
    ],
    "embedding-cosine-similarity": [
      "python",
      "import numpy as np\n\ndef cosine_similarity_matrix(query: np.ndarray, corpus: np.ndarray) -> np.ndarray:\n    q_norm = query / np.linalg.norm(query)\n    c_norm = corpus / np.linalg.norm(corpus, axis=1, keepdims=True)\n    return c_norm @ q_norm\n\nq = np.array([1.0, 2.0, 0.5])\ndocs = np.array([[2.0, 4.0, 1.0], [-1.0, -2.0, -0.5], [0.0, 1.0, 3.0]])\nsims = cosine_similarity_matrix(q, docs)\nprint(\"Cosine similarities:\", sims.round(4))  # [1.0, -1.0, 0.4835]",
      "L2正規化後の内積としてコサイン類似度をベクトル化計算し、方向が同一なら1.0・逆向きなら-1.0となる性質を確認します。",
      "Computes vectorized cosine similarity via L2-normalized dot products, showing scale invariance (1.0, -1.0)."
    ],
    "hybrid-search-bm25-vector": [
      "python",
      "# Reciprocal Rank Fusion (RRF) merging lexical BM25 and dense vector search rankings\nbm25_rank = [\"doc-C\", \"doc-A\", \"doc-D\", \"doc-B\"]\nvector_rank = [\"doc-A\", \"doc-B\", \"doc-C\", \"doc-E\"]\n\ndef rrf_fuse(rankings: list[list[str]], k: int = 60) -> list[tuple[str, float]]:\n    scores: dict[str, float] = {}\n    for ranking in rankings:\n        for rank, doc_id in enumerate(ranking, start=1):\n            scores[doc_id] = scores.get(doc_id, 0.0) + 1.0 / (k + rank)\n    return sorted(scores.items(), key=lambda x: -x[1])\n\nfor doc_id, score in rrf_fuse([bm25_rank, vector_rank]):\n    print(f\"{doc_id}: {score:.5f}\")  # doc-A ranks #1 by scoring high in both",
      "スコア尺度が異なるBM25順位とベクトル検索順位をRRF（1/(k+rank)）で統合するハイブリッド検索の標準アルゴリズムです。",
      "Merges BM25 lexical ranks and dense vector ranks using Reciprocal Rank Fusion (RRF) without scale calibration."
    ],
    "chunking-strategy": [
      "python",
      "def chunk_text(text: str, chunk_size: int = 120, overlap: int = 25) -> list[str]:\n    chunks, start = [], 0\n    while start < len(text):\n        end = min(len(text), start + chunk_size)\n        if end < len(text):\n            split = text.rfind(\" \", start, end)\n            end = split if split > start else end\n        chunks.append(text[start:end].strip())\n        if end >= len(text):\n            break\n        start = max(end - overlap, start + 1)\n    return chunks\n\nsample = \"Retrieval-Augmented Generation improves factual accuracy by grounding LLMs in external knowledge bases. Good chunking preserves semantic boundaries.\"\nfor i, c in enumerate(chunk_text(sample, chunk_size=70, overlap=15)):\n    print(f\"[{i}] ({len(c)} chars): {c}\")",
      "単語境界を壊さない位置で分割しつつ隣接チャンク間にオーバーラップを持たせるRAG向けスライディングチャンキング実装です。",
      "Splits text near word boundaries with configurable chunk size and overlap to preserve context across RAG chunks."
    ],
    "ann-hnsw-search": [
      "python",
      "import faiss, numpy as np\n\nrng = np.random.default_rng(42)\ndim, n = 128, 10_000\nxb = rng.random((n, dim), dtype=\"float32\")\nxq = rng.random((3, dim), dtype=\"float32\")\n\n# Build HNSW graph index (M=32 links per node)\nindex = faiss.IndexHNSWFlat(dim, 32)\nindex.hnsw.efConstruction = 100\nindex.hnsw.efSearch = 64\nindex.add(xb)\n\ndistances, indices = index.search(xq, k=5)\nprint(\"Top-5 neighbor IDs for query 0:\", indices[0], \"L2 dists:\", distances[0].round(2))",
      "FAISSのIndexHNSWFlatで1万件の128次元ベクトルに階層ナビゲーション小世界グラフを構築し、高速な近似最近傍検索を実行します。",
      "Builds a FAISS HNSW index over 10k 128-D vectors with tuned efConstruction/efSearch and queries top-5 neighbors."
    ],
    "lora-adaptation": [
      "python",
      "from peft import LoraConfig, get_peft_model\nfrom transformers import AutoModelForCausalLM\n\nbase = AutoModelForCausalLM.from_pretrained(\"Qwen/Qwen2.5-0.5B\")\nlora_cfg = LoraConfig(\n    r=8,\n    lora_alpha=16,\n    lora_dropout=0.05,\n    target_modules=[\"q_proj\", \"v_proj\"],\n    task_type=\"CAUSAL_LM\",\n)\nmodel = get_peft_model(base, lora_cfg)\nmodel.print_trainable_parameters()  # Typically <1% of total parameters trainable",
      "PEFTのLoraConfigでAttentionのq_proj/v_projのみに低ランク行列（r=8）を挿入し、学習対象パラメータを1%未満に削減する実装です。",
      "Injects rank-8 LoRA adapters into q_proj/v_proj layers using Hugging Face PEFT and prints the trainable parameter ratio."
    ],
    "qlora": [
      "python",
      "import torch\nfrom peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training\nfrom transformers import AutoModelForCausalLM, BitsAndBytesConfig\n\nbnb_cfg = BitsAndBytesConfig(\n    load_in_4bit=True,\n    bnb_4bit_quant_type=\"nf4\",\n    bnb_4bit_use_double_quant=True,\n    bnb_4bit_compute_dtype=torch.bfloat16,\n)\nmodel = AutoModelForCausalLM.from_pretrained(\"meta-llama/Llama-3.1-8B\", quantization_config=bnb_cfg, device_map=\"auto\")\nmodel = prepare_model_for_kbit_training(model)\nmodel = get_peft_model(model, LoraConfig(r=16, lora_alpha=32, target_modules=[\"q_proj\", \"k_proj\", \"v_proj\", \"o_proj\"]))\nmodel.print_trainable_parameters()",
      "4-bit NF4＋二重量子化（BitsAndBytesConfig）でベースモデルを凍結ロードし、BF16計算でLoRAアダプタのみを微調整するQLoRA構成です。",
      "Loads a 4-bit NF4 double-quantized base model with bitsandbytes and attaches trainable BF16 LoRA adapters (QLoRA)."
    ],
    "dpo-preference-optimization": [
      "python",
      "from datasets import Dataset\nfrom trl import DPOConfig, DPOTrainer\nfrom transformers import AutoModelForCausalLM, AutoTokenizer\n\nmodel_id = \"Qwen/Qwen2.5-0.5B-Instruct\"\ntokenizer = AutoTokenizer.from_pretrained(model_id)\nmodel = AutoModelForCausalLM.from_pretrained(model_id)\n\nprefs = Dataset.from_list([{\n    \"prompt\": \"How do I prevent SQL injection?\",\n    \"chosen\": \"Use parameterized queries (prepared statements) instead of string concatenation.\",\n    \"rejected\": \"Just strip single quotes with replace().\",\n}])\ntrainer = DPOTrainer(\n    model=model,\n    args=DPOConfig(output_dir=\"./dpo-out\", beta=0.1, per_device_train_batch_size=2, max_steps=10),\n    train_dataset=prefs,\n    processing_class=tokenizer,\n)\ntrainer.train()",
      "報酬モデルなしで(prompt, chosen, rejected)の選好ペアから直接アライメント学習を行うTRL DPOTrainerの標準設定です。",
      "Configures Hugging Face TRL DPOTrainer to optimize an LLM directly on (prompt, chosen, rejected) preference pairs."
    ],
    "model-quantization": [
      "python",
      "import io, torch\nimport torch.nn as nn\n\nfp32_model = nn.Sequential(nn.Linear(512, 512), nn.ReLU(), nn.Linear(512, 128)).eval()\nint8_model = torch.ao.quantization.quantize_dynamic(fp32_model, {nn.Linear}, dtype=torch.qint8)\n\ndef size_kb(m: nn.Module) -> float:\n    buf = io.BytesIO()\n    torch.save(m.state_dict(), buf)\n    return buf.tell() / 1024\n\nprint(f\"FP32: {size_kb(fp32_model):.1f} KB -> INT8: {size_kb(int8_model):.1f} KB\")",
      "PyTorchの動的INT8量子化をLinear層へ適用し、シリアライズ後のモデルサイズが約1/4へ圧縮されることを実測確認できます。",
      "Applies PyTorch dynamic INT8 quantization to Linear layers and measures the ~4x model size reduction."
    ],
    "knowledge-distillation": [
      "python",
      "import torch\nimport torch.nn.functional as F\n\ndef distillation_loss(student_logits, teacher_logits, hard_labels, T: float = 4.0, alpha: float = 0.7):\n    soft_loss = F.kl_div(\n        F.log_softmax(student_logits / T, dim=-1),\n        F.softmax(teacher_logits / T, dim=-1),\n        reduction=\"batchmean\",\n    ) * (T * T)\n    hard_loss = F.cross_entropy(student_logits, hard_labels)\n    return alpha * soft_loss + (1.0 - alpha) * hard_loss\n\ns_logits = torch.randn(8, 10, requires_grad=True)\nt_logits = torch.randn(8, 10)\nlabels = torch.randint(0, 10, (8,))\nloss = distillation_loss(s_logits, t_logits, labels)\nloss.backward()\nprint(\"Distillation loss:\", round(loss.item(), 4))",
      "温度Tで平滑化した教師モデルのソフト確率分布へのKLダイバージェンス損失と正解ラベル損失を結合する知識蒸留の損失関数です。",
      "Implements Hinton's knowledge distillation loss combining temperature-scaled KL divergence from teacher logits with hard-label CE."
    ],
    "llm-as-a-judge": [
      "python",
      "import json\nfrom anthropic import Anthropic\n\nclient = Anthropic()\n\ndef judge_answer(question: str, reference: str, candidate: str) -> dict:\n    prompt = (\n        f\"Grade the candidate answer from 1 (incorrect) to 5 (complete & accurate) against the reference.\\n\"\n        'Return JSON only: {\"score\": int, \"reason\": str}\\n'\n        f\"Question: {question}\\nReference: {reference}\\nCandidate: {candidate}\"\n    )\n    resp = client.messages.create(\n        model=\"claude-sonnet-4-20250514\", max_tokens=200, temperature=0,\n        messages=[{\"role\": \"user\", \"content\": prompt}],\n    )\n    return json.loads(resp.content[0].text)\n\nprint(judge_answer(\"What is ACID?\", \"Atomicity, Consistency, Isolation, Durability.\", \"Atomicity and Durability.\"))",
      "参照回答と評価ルーブリックをLLMへ渡し、temperature=0で再現性高くスコアと根拠JSONを自動採点するLLM-as-a-Judge実装です。",
      "Automated LLM-as-a-Judge evaluator grading a candidate response against a reference answer at temperature=0."
    ],
    "agentic-loop": [
      "python",
      "from anthropic import Anthropic\n\nclient = Anthropic()\nTOOLS = [{\"name\": \"calc\", \"description\": \"Evaluate arithmetic expression\", \"input_schema\": {\"type\": \"object\", \"properties\": {\"expr\": {\"type\": \"string\"}}, \"required\": [\"expr\"]}}]\n\ndef run_agent(goal: str, max_steps: int = 5) -> str:\n    messages = [{\"role\": \"user\", \"content\": goal}]\n    for _ in range(max_steps):\n        resp = client.messages.create(model=\"claude-sonnet-4-20250514\", max_tokens=512, tools=TOOLS, messages=messages)\n        if resp.stop_reason != \"tool_use\":\n            return \"\".join(b.text for b in resp.content if b.type == \"text\")\n        messages.append({\"role\": \"assistant\", \"content\": resp.content})\n        results = []\n        for b in resp.content:\n            if b.type == \"tool_use\":\n                val = str(eval(b.input[\"expr\"], {\"__builtins__\": {}}, {}))  # Sandboxed arithmetic\n                results.append({\"type\": \"tool_result\", \"tool_use_id\": b.id, \"content\": val})\n        messages.append({\"role\": \"user\", \"content\": results})\n    raise RuntimeError(\"Agent exceeded max_steps\")",
      "stop_reasonがtool_useである間ツール実行→結果返却を繰り返し、max_steps上限付きで最終回答へ到達するエージェンティックループです。",
      "Bounded agentic loop dispatching tool calls until stop_reason != 'tool_use', guarded by a max_steps safety limit."
    ],
    "react-pattern": [
      "python",
      "# Minimal ReAct (Reason + Act) loop executing registered tools from structured steps\nTOOLS = {\n    \"lookup_tax\": lambda country: {\"JP\": 0.10, \"US\": 0.08}.get(country, 0.0),\n    \"multiply\": lambda a, b: round(float(a) * float(b), 2),\n}\n\ntrace = [\n    (\"Thought\", \"Need Japan consumption tax rate first.\"),\n    (\"Action\", (\"lookup_tax\", [\"JP\"])),\n    (\"Thought\", \"Multiply 4500 JPY by (1 + tax_rate).\"),\n    (\"Action\", (\"multiply\", [4500, 1.10])),\n]\n\nfor kind, content in trace:\n    if kind == \"Thought\":\n        print(f\"Thought: {content}\")\n    else:\n        fn_name, args = content\n        obs = TOOLS[fn_name](*args)\n        print(f\"Action: {fn_name}{tuple(args)} -> Observation: {obs}\")",
      "推論（Thought）→ツール呼び出し（Action）→結果観測（Observation）を交互に記録し、外部情報で回答根拠を補うReActの制御構造です。",
      "Demonstrates the ReAct Thought -> Action -> Observation execution loop invoking external deterministic tools."
    ],
    "q-learning": [
      "python",
      "import numpy as np\n\n# 5-state 1D corridor: reach state 4 (+10 reward), actions: 0=left, 1=right\nQ = np.zeros((5, 2))\nalpha, gamma, eps = 0.2, 0.9, 0.2\nrng = np.random.default_rng(7)\n\nfor _ in range(200):\n    s = 0\n    while s < 4:\n        a = int(rng.integers(2)) if rng.random() < eps else int(np.argmax(Q[s]))\n        s_next = max(0, min(4, s + (1 if a == 1 else -1)))\n        r = 10.0 if s_next == 4 else -0.1\n        Q[s, a] += alpha * (r + gamma * np.max(Q[s_next]) - Q[s, a])\n        s = s_next\n\nprint(\"Learned Q-table (Left, Right):\\n\", Q.round(2))",
      "ε-グリーディ探索とベルマン最適方程式によるテーブル型Q学習を実行し、ゴールへ向かう右行動のQ値が大きく学習されることを確認します。",
      "Tabular Q-learning with epsilon-greedy exploration converging on optimal action values in a 5-state corridor."
    ],
    "multi-armed-bandit": [
      "python",
      "import math, numpy as np\n\nrng = np.random.default_rng(0)\ntrue_ctr = [0.05, 0.12, 0.08]  # Arm 1 is best\ncounts = np.zeros(3)\nvalues = np.zeros(3)\n\nfor t in range(1, 501):\n    # UCB1 balances exploitation (values) and exploration (confidence bonus)\n    arm = int(np.argmin(counts)) if 0 in counts else int(np.argmax(values + np.sqrt(2 * math.log(t) / counts)))\n    reward = float(rng.random() < true_ctr[arm])\n    counts[arm] += 1\n    values[arm] += (reward - values[arm]) / counts[arm]\n\nprint(\"Pull counts:\", counts.astype(int), \"Estimated CTR:\", values.round(3))",
      "UCB1アルゴリズムで未試行腕の探索と高CTR腕の活用を自動調整し、500試行で最良アーム（CTR=0.12）へ集中する様子を確認できます。",
      "UCB1 multi-armed bandit balancing exploration and exploitation, concentrating pulls on the highest-CTR arm."
    ],
    "mixed-precision-training": [
      "python",
      "import torch\nimport torch.nn as nn\n\ndevice = \"cuda\" if torch.cuda.is_available() else \"cpu\"\namp_dtype = torch.bfloat16 if device == \"cuda\" else torch.float32\nmodel = nn.Linear(128, 10).to(device)\noptimizer = torch.optim.AdamW(model.parameters(), lr=1e-3)\nscaler = torch.amp.GradScaler(device, enabled=(device == \"cuda\" and amp_dtype == torch.float16))\n\nx, y = torch.randn(32, 128, device=device), torch.randint(0, 10, (32,), device=device)\noptimizer.zero_grad()\nwith torch.amp.autocast(device_type=device, dtype=amp_dtype):\n    loss = nn.functional.cross_entropy(model(x), y)\nscaler.scale(loss).backward()\nscaler.step(optimizer)\nscaler.update()\nprint(f\"AMP step complete (device={device}, dtype={amp_dtype}, loss={loss.item():.4f})\")",
      "torch.amp.autocastとGradScalerを組み合わせ、BF16/FP16で計算を高速化しつつFP32マスター重みと勾配安定性を維持する混合精度学習です。",
      "PyTorch Automatic Mixed Precision (AMP) training step using autocast and GradScaler for faster, memory-efficient GPU training."
    ],
    "gradient-accumulation": [
      "python",
      "import torch\nimport torch.nn as nn\n\nmodel = nn.Linear(16, 2)\noptimizer = torch.optim.SGD(model.parameters(), lr=0.05)\naccum_steps = 4  # Effective batch size = micro_batch(8) * 4 = 32\n\noptimizer.zero_grad()\nfor step in range(accum_steps):\n    x, y = torch.randn(8, 16), torch.randint(0, 2, (8,))\n    loss = nn.functional.cross_entropy(model(x), y) / accum_steps\n    loss.backward()  # Gradients accumulate in .grad buffers\n\noptimizer.step()\noptimizer.zero_grad()\nprint(\"Updated weights with effective batch size 32 using micro-batch 8\")",
      "損失をaccum_stepsで割ってbackward()を4回累積してからoptimizer.step()を1回呼ぶことで、少ないVRAMで大規模バッチ学習を再現します。",
      "Simulates a batch size of 32 with micro-batches of 8 by dividing loss by accum_steps and stepping every 4 iterations."
    ],
    "mean-median-mode": [
      "python",
      "import numpy as np\nfrom scipy import stats\n\n# Right-skewed salaries (million JPY) with one executive outlier\nsalaries = np.array([4.0, 4.5, 4.5, 5.0, 5.5, 6.0, 35.0])\nmean_val = np.mean(salaries)\nmedian_val = np.median(salaries)\nmode_val = stats.mode(salaries, keepdims=False).mode\nprint(f\"Mean={mean_val:.2f}, Median={median_val:.2f}, Mode={mode_val:.2f}\")",
      "外れ値（35.0）を含む右裾の重いデータでは平均値が大きく引き上げられる一方、中央値・最頻値が代表的傾向を保つことを確認できます。",
      "Compares mean, median, and mode on right-skewed data to show the mean's sensitivity to a single extreme outlier."
    ],
    "variance-and-standard-deviation": [
      "python",
      "import numpy as np\n\nsample = np.array([12, 15, 14, 10, 19], dtype=float)\npop_var, pop_std = np.var(sample, ddof=0), np.std(sample, ddof=0)\nunbiased_var, unbiased_std = np.var(sample, ddof=1), np.std(sample, ddof=1)\nprint(f\"Population (ddof=0): var={pop_var:.2f}, std={pop_std:.2f}\")\nprint(f\"Unbiased   (ddof=1): var={unbiased_var:.2f}, std={unbiased_std:.2f}\")",
      "NumPyのddof=0（母分散）とddof=1（n−1で割る不偏分散）の違いを実計算し、標本からの母標準偏差推定を確認できます。",
      "Contrasts population (ddof=0) vs Bessel-corrected sample (ddof=1) variance and standard deviation in NumPy."
    ],
    "z-score": [
      "python",
      "import numpy as np\nfrom scipy.stats import zscore\n\nlatencies_ms = np.array([42, 45, 44, 46, 43, 45, 41, 47, 190])\nz = zscore(latencies_ms, ddof=1)\nanomalies = latencies_ms[np.abs(z) > 2.5]\nprint(\"Z-scores:\", z.round(2))\nprint(\"Flagged anomalies (|z|>2.5):\", anomalies.tolist())",
      "応答遅延データを平均0・標準偏差1のZスコアへ標準化し、|z|>2.5の異常レイテンシ（190ms）を自動検出する実行例です。",
      "Standardizes API latencies into Z-scores via scipy.stats.zscore and flags outliers exceeding |z| > 2.5."
    ],
    "bayes-theorem": [
      "python",
      "# Disease screening: prevalence=1%, sensitivity=99%, false positive rate=5%\np_disease = 0.01\np_pos_given_disease = 0.99\np_pos_given_healthy = 0.05\n\np_pos = p_pos_given_disease * p_disease + p_pos_given_healthy * (1 - p_disease)\nposterior = (p_pos_given_disease * p_disease) / p_pos\nprint(f\"P(Disease | Positive test) = {posterior:.2%}\")  # 16.67% despite 99% sensitivity!",
      "事前確率1%・感度99%・偽陽性率5%の検査で陽性が出たときの事後確率が約16.7%にとどまるベイズの定理の直感に反する結果を再現します。",
      "Applies Bayes' theorem to show why a 99%-sensitive test on a 1%-prevalence condition yields only a 16.7% posterior probability."
    ],
    "pearson-correlation-coefficient": [
      "python",
      "from scipy.stats import pearsonr\n\nad_spend = [10, 20, 30, 40, 50, 60]\nsignups = [120, 210, 295, 415, 480, 610]\n\nr, p_val = pearsonr(ad_spend, signups)\nprint(f\"Pearson r={r:.4f}, p-value={p_val:.2e}\")",
      "広告費と登録数の間のピアソン積率相関係数rおよび無相関検定のp値をscipy.stats.pearsonrで算出します。",
      "Computes the Pearson correlation coefficient r and two-sided p-value between ad spend and signups."
    ],
    "t-test": [
      "python",
      "from scipy.stats import ttest_ind\n\n# Checkout latency (ms) before vs after query index optimization\nbefore = [210, 225, 198, 240, 215, 230, 205, 220]\nafter  = [165, 172, 158, 180, 169, 175, 160, 170]\n\nstat, p_val = ttest_ind(before, after, equal_var=False)  # Welch's t-test\nprint(f\"Welch t={stat:.3f}, p={p_val:.2e}, significant={p_val < 0.05}\")",
      "等分散を仮定しないウェルチの2標本t検定（equal_var=False）により、DB最適化前後の平均レイテンシ差が統計的に有意か判定します。",
      "Runs Welch's two-sample t-test (equal_var=False) to test whether query optimization significantly reduced mean latency."
    ],
    "chi-square-test": [
      "python",
      "import numpy as np\nfrom scipy.stats import chi2_contingency\n\n# Contingency table: [[converted, not_converted]] for Variant A and Variant B\ntable = np.array([[120, 880], [155, 845]])\nchi2, p_val, dof, expected = chi2_contingency(table, correction=False)\nprint(f\"chi2={chi2:.3f}, dof={dof}, p={p_val:.4f}\")",
      "2×2分割表に対しカイ二乗独立性検定を実行し、バリアントA/B間でコンバージョン率に有意差があるかを検証します。",
      "Performs a Pearson chi-square test of independence on a 2x2 A/B conversion contingency table."
    ],
    "anova": [
      "python",
      "from scipy.stats import f_oneway\n\n# Session duration (seconds) across 3 onboarding designs\ndesign_a = [45, 50, 48, 52, 47]\ndesign_b = [60, 65, 58, 63, 61]\ndesign_c = [51, 55, 53, 49, 54]\n\nf_stat, p_val = f_oneway(design_a, design_b, design_c)\nprint(f\"One-way ANOVA: F={f_stat:.3f}, p={p_val:.2e}\")",
      "3群以上の平均値差を一元配置分散分析（ANOVA）で一括検定し、多重t検定による偽陽性増大を防ぎます。",
      "Runs one-way ANOVA (f_oneway) across 3 onboarding designs to test for differences among group means."
    ],
    "ab-testing": [
      "python",
      "from statsmodels.stats.proportion import proportions_ztest, proportion_confint\n\n# Control: 210 / 2000 (10.5%), Treatment: 260 / 2000 (13.0%)\nsuccesses = [260, 210]\ntrials = [2000, 2000]\n\nz_stat, p_val = proportions_ztest(successes, trials)\nlift = (260 / 2000 - 210 / 2000) / (210 / 2000)\nci_treat = proportion_confint(260, 2000, method=\"wilson\")\nprint(f\"z={z_stat:.3f}, p={p_val:.4f}, relative_lift={lift:.1%}, treatment_95%_CI={tuple(round(x, 4) for x in ci_treat)}\")",
      "2標本比率のZ検定とWilson 95%信頼区間により、A/Bテストの相対リフトと統計的有意性を算出する実務コードです。",
      "Computes two-proportion z-test p-value, relative lift, and Wilson 95% CI for an A/B conversion experiment."
    ],
    "bayesian-ab-testing": [
      "python",
      "import numpy as np\n\nrng = np.random.default_rng(42)\n# Beta(1,1) uniform prior updated with observed conversions/non-conversions\nsamples_a = rng.beta(1 + 210, 1 + 1790, size=100_000)\nsamples_b = rng.beta(1 + 260, 1 + 1740, size=100_000)\n\nprob_b_beats_a = np.mean(samples_b > samples_a)\nexpected_loss_choosing_b = np.mean(np.maximum(samples_a - samples_b, 0.0))\nprint(f\"P(B > A) = {prob_b_beats_a:.2%}, Expected loss choosing B = {expected_loss_choosing_b:.5f}\")",
      "Beta-Binomial共役事後分布から10万回サンプリングし、BがAを上回る確率P(B>A)とB選択時の期待損失を算出するベイズ流A/Bテストです。",
      "Bayesian Beta-Binomial A/B test estimating P(B > A) and expected loss via 100,000 Monte Carlo posterior draws."
    ],
    "statistical-power-analysis": [
      "python",
      "from statsmodels.stats.proportion import proportion_effectsize\nfrom statsmodels.stats.power import NormalIndPower\n\n# Detect lift from 10% baseline to 12% (+2pp) with alpha=0.05 and 80% power\neffect_size = proportion_effectsize(0.10, 0.12)\nn_per_arm = NormalIndPower().solve_power(effect_size=effect_size, alpha=0.05, power=0.80, ratio=1.0)\nprint(f\"Required sample size per variant: {round(n_per_arm):,} users\")",
      "基準CVR 10%→12%の差をα=0.05・検出力80%で検出するために必要な1群あたりのサンプルサイズを実験前に見積もります。",
      "Calculates the required sample size per A/B variant for 80% power at alpha=0.05 using statsmodels NormalIndPower."
    ],
    "multiple-testing-bonferroni": [
      "python",
      "from statsmodels.stats.multitest import multipletests\n\nraw_pvals = [0.008, 0.031, 0.045, 0.220, 0.610]\nrej_bonf, p_bonf, _, _ = multipletests(raw_pvals, alpha=0.05, method=\"bonferroni\")\nrej_fdr,  p_fdr,  _, _ = multipletests(raw_pvals, alpha=0.05, method=\"fdr_bh\")\n\nprint(\"Bonferroni adj p:\", p_bonf.round(4), \"reject:\", rej_bonf.tolist())\nprint(\"BH-FDR     adj p:\", p_fdr.round(4),  \"reject:\", rej_fdr.tolist())",
      "5指標同時検定のp値へBonferroni補正（FWER制御）とBenjamini-Hochberg法（FDR制御）を適用し、偽陽性抑制の厳格さを比較します。",
      "Applies Bonferroni and Benjamini-Hochberg FDR multiple-testing corrections to raw p-values using statsmodels."
    ],
    "confidence-interval": [
      "python",
      "import numpy as np\nfrom scipy import stats\n\ndata = np.array([52.1, 49.8, 53.4, 51.0, 48.9, 54.2, 50.5, 52.8])\nmean = np.mean(data)\nse = stats.sem(data)\nlow, high = stats.t.interval(confidence=0.95, df=len(data) - 1, loc=mean, scale=se)\nprint(f\"Mean={mean:.2f}, 95% CI=[{low:.2f}, {high:.2f}]\")",
      "母分散未知の小標本からt分布を用いて母平均の95%信頼区間を算出する標準的な統計計算です。",
      "Computes a 95% Student-t confidence interval for the population mean from a small sample."
    ],
    "non-parametric-mann-whitney": [
      "python",
      "from scipy.stats import mannwhitneyu\n\n# Heavily skewed page load times (ms) violating normality assumption\ngroup_a = [120, 135, 140, 150, 980, 130, 145]\ngroup_b = [95, 102, 110, 108, 420, 99, 105]\n\nu_stat, p_val = mannwhitneyu(group_a, group_b, alternative=\"two-sided\")\nprint(f\"Mann-Whitney U={u_stat:.1f}, p={p_val:.4f}\")",
      "正規性を満たさない歪んだレイテンシ分布に対し、順位に基づくノンパラメトリック検定（マン・ホイットニーU検定）を適用します。",
      "Runs the non-parametric Mann-Whitney U test on heavily skewed latency distributions without assuming normality."
    ],
    "spearman-kendall-correlation": [
      "python",
      "from scipy.stats import kendalltau, pearsonr, spearmanr\n\n# Monotonic but non-linear exponential relationship\nx = [1, 2, 3, 4, 5, 6]\ny = [2, 4, 9, 25, 80, 300]\n\nprint(f\"Pearson  r={pearsonr(x, y).statistic:.3f}\")\nprint(f\"Spearman rho={spearmanr(x, y).statistic:.3f}\")  # 1.000 (perfect monotonic)\nprint(f\"Kendall  tau={kendalltau(x, y).statistic:.3f}\")  # 1.000",
      "非線形だが単調増加するデータではピアソン相関が下がる一方、スピアマン・ケンドール順位相関が1.0となる特性を確認できます。",
      "Contrasts Pearson r against Spearman rho and Kendall tau (=1.0) on a non-linear strictly monotonic curve."
    ],
    "moving-average": [
      "python",
      "import pandas as pd\n\ns = pd.Series([100, 112, 105, 130, 128, 140, 135, 150, 148, 162])\ndf = pd.DataFrame({\n    \"raw\": s,\n    \"sma_3\": s.rolling(window=3).mean(),\n    \"ewma_3\": s.ewm(span=3, adjust=False).mean(),\n})\nprint(df.round(2).tail(5))",
      "pandasで3期単純移動平均（SMA）と直近データに重みを置く指数平滑移動平均（EWMA）を算出して平滑化挙動を比較します。",
      "Computes 3-period Simple Moving Average (rolling) and Exponentially Weighted Moving Average (ewm) in pandas."
    ],
    "arima-sarima": [
      "python",
      "import numpy as np\nfrom statsmodels.tsa.statespace.sarimax import SARIMAX\n\n# Monthly demand with trend + 12-month seasonality\nt = np.arange(48)\ny = 100 + 1.5 * t + 15 * np.sin(2 * np.pi * t / 12) + np.random.default_rng(0).normal(0, 2, 48)\n\nfit = SARIMAX(y, order=(1, 1, 1), seasonal_order=(1, 0, 1, 12)).fit(disp=False)\nforecast = fit.forecast(steps=3)\nprint(\"Next 3 months forecast:\", forecast.round(1))",
      "トレンドと12か月周期を持つ時系列へSARIMAX(1,1,1)(1,0,1,12)を当てはめ、先3期を予測する実装例です。",
      "Fits a seasonal SARIMAX(1,1,1)(1,0,1,12) model with statsmodels and forecasts the next 3 monthly periods."
    ],
    "exponential-smoothing": [
      "python",
      "import numpy as np\nfrom statsmodels.tsa.holtwinters import ExponentialSmoothing\n\nt = np.arange(36)\ny = 50 + 2.0 * t + 10 * np.cos(2 * np.pi * t / 12)\n\nmodel = ExponentialSmoothing(y, trend=\"add\", seasonal=\"add\", seasonal_periods=12).fit()\nprint(\"Holt-Winters 3-step forecast:\", model.forecast(3).round(2))",
      "水準・トレンド・12期季節性を加法分解するHolt-Winters三重指数平滑法で需要予測を行うPythonコードです。",
      "Applies additive Holt-Winters triple exponential smoothing to forecast a series with trend and 12-period seasonality."
    ],
    "autocorrelation-acf-pacf": [
      "python",
      "import numpy as np\nfrom statsmodels.tsa.stattools import acf, pacf\n\n# AR(1) process: x_t = 0.8 * x_{t-1} + noise\nrng = np.random.default_rng(42)\nx = np.zeros(200)\nfor i in range(1, 200):\n    x[i] = 0.8 * x[i - 1] + rng.normal()\n\nprint(\"ACF  lags 0..5:\", acf(x, nlags=5).round(2))   # Decays exponentially\nprint(\"PACF lags 0..5:\", pacf(x, nlags=5).round(2))  # Cuts off sharply after lag 1",
      "AR(1)時系列のACF（指数減衰）とPACF（ラグ1以降で急落）を計算し、ARIMAの次数p/q識別ルールを実データで確認できます。",
      "Computes ACF and PACF on an AR(1) series showing exponential ACF decay vs sharp PACF cutoff after lag 1."
    ],
    "anomaly-detection": [
      "python",
      "import numpy as np\nfrom sklearn.ensemble import IsolationForest\n\nrng = np.random.default_rng(0)\nnormal = rng.normal(loc=[50, 0.5], scale=[5, 0.1], size=(100, 2))  # [latency_ms, err_rate]\nanomalies = np.array([[220, 4.5], [190, 3.8]])\nX = np.vstack([normal, anomalies])\n\npreds = IsolationForest(contamination=0.02, random_state=42).fit_predict(X)\nprint(\"Detected anomaly indices:\", np.where(preds == -1)[0].tolist())  # [100, 101]",
      "ラベル不要の教師なしIsolationForestでレイテンシ・エラー率の2次元データから異常スパイク点（-1）を自動検知します。",
      "Detects anomalous latency/error spikes in unlabeled telemetry using scikit-learn's IsolationForest."
    ],
    "missing-value-imputation": [
      "python",
      "import numpy as np\nfrom sklearn.impute import KNNImputer, SimpleImputer\n\nX = np.array([[10.0, 200.0], [12.0, 240.0], [np.nan, 220.0], [20.0, 400.0]])\n\nmed = SimpleImputer(strategy=\"median\").fit_transform(X)\nknn = KNNImputer(n_neighbors=2).fit_transform(X)\nprint(\"Median imputed row 2:\", med[2].round(1))\nprint(\"KNN    imputed row 2:\", knn[2].round(1))  # Uses correlated 2nd column",
      "単変量の中央値補完（SimpleImputer）と近傍特徴量相関を活かすKNNImputerの欠損値補完結果を数値比較します。",
      "Compares univariate median imputation against multivariate KNNImputer on correlated missing tabular data."
    ],
    "outlier-detection": [
      "python",
      "import pandas as pd\n\ns = pd.Series([18, 21, 22, 23, 24, 25, 26, 27, 29, 95])\nq1, q3 = s.quantile(0.25), s.quantile(0.75)\niqr = q3 - q1\nlow, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr\n\noutliers = s[(s < low) | (s > high)]\nprint(f\"IQR={iqr:.1f}, fences=[{low:.1f}, {high:.1f}], outliers={outliers.tolist()}\")",
      "四分位範囲（IQR）に基づくTukeyフェンス[Q1−1.5·IQR, Q3+1.5·IQR]で外れ値（95）を頑健に抽出するpandas実装です。",
      "Uses Tukey's 1.5 * IQR fence in pandas to robustly detect outliers without relying on mean or standard deviation."
    ],
    "feature-scaling-minmax-robust": [
      "python",
      "import numpy as np\nfrom sklearn.preprocessing import MinMaxScaler, RobustScaler, StandardScaler\n\nX = np.array([[10.0], [12.0], [14.0], [16.0], [200.0]])  # Extreme outlier 200\nprint(\"Standard:\", StandardScaler().fit_transform(X).ravel().round(2))\nprint(\"MinMax  :\", MinMaxScaler().fit_transform(X).ravel().round(2))  # Normal values squashed near 0\nprint(\"Robust  :\", RobustScaler().fit_transform(X).ravel().round(2))  # Median/IQR stays resilient",
      "外れ値（200）があるときにMinMaxScalerが正常値を0付近へ圧縮するのに対し、RobustScaler（中央値/IQR）が頑健に機能することを比較します。",
      "Compares StandardScaler, MinMaxScaler, and RobustScaler to show RobustScaler's resilience to extreme outliers."
    ],
    "one-hot-encoding": [
      "python",
      "from sklearn.preprocessing import OneHotEncoder\n\nenc = OneHotEncoder(sparse_output=False, handle_unknown=\"ignore\")\ntrain = [[\"tokyo\"], [\"osaka\"], [\"fukuoka\"]]\ntest = [[\"osaka\"], [\"sapporo\"]]  # Unseen category handled safely as all-zeros\n\nenc.fit(train)\nprint(\"Columns:\", enc.get_feature_names_out().tolist())\nprint(\"Encoded test:\\n\", enc.transform(test))",
      "handle_unknown='ignore'を指定したOneHotEncoderにより、推論時の未知カテゴリ（sapporo）で例外を出さず安全に符号化します。",
      "Encodes categorical values with OneHotEncoder(handle_unknown='ignore') so unseen inference categories map safely to zeros."
    ],
    "numpy-vectorized-computation": [
      "python",
      "import time, numpy as np\n\na = np.random.default_rng(0).random(500_000)\nb = np.random.default_rng(1).random(500_000)\n\nt0 = time.perf_counter()\npy_sum = sum(x * y for x, y in zip(a, b))\nt1 = time.perf_counter()\nnp_sum = float(np.dot(a, b))\nt2 = time.perf_counter()\n\nprint(f\"Python loop: {(t1-t0)*1e3:.1f}ms | NumPy BLAS dot: {(t2-t1)*1e3:.2f}ms | match={np.isclose(py_sum, np_sum)}\")",
      "50万要素の内積計算でPythonループとNumPyベクトル化（BLAS）の実行時間差を実測し、計算結果の一致を確認できます。",
      "Benchmarks a 500k-element Python loop dot product against vectorized NumPy BLAS np.dot and checks numeric equality."
    ],
    "numpy-broadcasting": [
      "python",
      "import numpy as np\n\n# Normalize each row independently without explicit Python loops\nX = np.array([[10.0, 20.0, 30.0], [100.0, 200.0, 300.0]])  # shape (2, 3)\nrow_mean = X.mean(axis=1, keepdims=True)                   # shape (2, 1)\nrow_std = X.std(axis=1, keepdims=True)                     # shape (2, 1)\n\nZ = (X - row_mean) / row_std  # (2, 3) broadcast against (2, 1)\nprint(\"Row-standardized:\\n\", Z.round(3))",
      "keepdims=Trueで(2, 1)形状を保ち、(2, 3)行列に対してメモリコピーなしで自動拡張演算するNumPyブロードキャスティングの典型例です。",
      "Standardizes each matrix row using NumPy broadcasting between (2, 3) and (2, 1) shapes via keepdims=True."
    ],
    "dataframe-groupby-pivot-merge": [
      "python",
      "import pandas as pd\n\norders = pd.DataFrame({\"order_id\": [1, 2, 3, 4], \"cust_id\": [\"c1\", \"c2\", \"c1\", \"c2\"], \"cat\": [\"Book\", \"Tech\", \"Tech\", \"Book\"], \"yen\": [2000, 15000, 8000, 3000]})\ncustomers = pd.DataFrame({\"cust_id\": [\"c1\", \"c2\"], \"tier\": [\"Gold\", \"Silver\"]})\n\njoined = orders.merge(customers, on=\"cust_id\", how=\"left\")\npivot = joined.pivot_table(index=\"tier\", columns=\"cat\", values=\"yen\", aggfunc=\"sum\", fill_value=0)\nprint(pivot)",
      "pandasのmerge（左外部結合）とpivot_table（クロス集計）を連結し、顧客ランク×カテゴリ別売上マトリクスを生成する実行例です。",
      "Joins orders with customer tiers via pandas merge and cross-tabulates revenue by tier and category with pivot_table."
    ],
    "cohort-analysis": [
      "sql",
      "WITH cohorts AS (\n  SELECT user_id, DATE_TRUNC('month', created_at)::date AS cohort_month\n  FROM users\n),\nactivity AS (\n  SELECT\n    c.cohort_month,\n    (EXTRACT(YEAR FROM AGE(DATE_TRUNC('month', e.event_at), c.cohort_month)) * 12\n     + EXTRACT(MONTH FROM AGE(DATE_TRUNC('month', e.event_at), c.cohort_month)))::int AS month_num,\n    COUNT(DISTINCT e.user_id) AS active_users\n  FROM cohorts c\n  JOIN events e ON e.user_id = c.user_id\n  GROUP BY 1, 2\n)\nSELECT\n  cohort_month,\n  month_num,\n  active_users,\n  ROUND(100.0 * active_users / FIRST_VALUE(active_users) OVER (PARTITION BY cohort_month ORDER BY month_num), 1) AS retention_pct\nFROM activity\nORDER BY cohort_month, month_num;",
      "登録月コホート別に経過月数（month_num）ごとのアクティブユーザー数と残存率（%）をウィンドウ関数で算出するPostgreSQLクエリです。",
      "PostgreSQL cohort retention query computing monthly active users and retention percentage using FIRST_VALUE()."
    ],
    "funnel-analysis": [
      "sql",
      "WITH user_steps AS (\n  SELECT\n    user_id,\n    MAX(CASE WHEN event_name = 'view_item'      THEN 1 ELSE 0 END) AS s1_view,\n    MAX(CASE WHEN event_name = 'add_to_cart'    THEN 1 ELSE 0 END) AS s2_cart,\n    MAX(CASE WHEN event_name = 'start_checkout' THEN 1 ELSE 0 END) AS s3_checkout,\n    MAX(CASE WHEN event_name = 'purchase'       THEN 1 ELSE 0 END) AS s4_purchase\n  FROM product_events\n  WHERE event_at >= CURRENT_DATE - INTERVAL '30 days'\n  GROUP BY user_id\n)\nSELECT\n  SUM(s1_view) AS viewers,\n  SUM(s2_cart) AS cart_users,\n  SUM(s3_checkout) AS checkout_users,\n  SUM(s4_purchase) AS buyers,\n  ROUND(100.0 * SUM(s4_purchase) / NULLIF(SUM(s1_view), 0), 2) AS overall_cvr_pct\nFROM user_steps;",
      "閲覧→カート→決済開始→購入の各ファネル到達ユーザー数と総合CVRを1パスの条件付き集計で算出するSQLです。",
      "Computes 4-stage conversion funnel counts and overall CVR in a single pass using conditional SQL aggregation."
    ],
    "rfm-analysis": [
      "sql",
      "WITH metrics AS (\n  SELECT\n    customer_id,\n    CURRENT_DATE - MAX(order_date) AS recency_days,\n    COUNT(*) AS frequency,\n    SUM(amount_yen) AS monetary\n  FROM orders\n  GROUP BY customer_id\n)\nSELECT\n  customer_id,\n  NTILE(5) OVER (ORDER BY recency_days DESC) AS r_score,\n  NTILE(5) OVER (ORDER BY frequency ASC)     AS f_score,\n  NTILE(5) OVER (ORDER BY monetary ASC)      AS m_score\nFROM metrics;",
      "最新購入経過日数（R）・購入回数（F）・累計購入額（M）をNTILE(5)で5段階スコアリングするRFM顧客セグメンテーションSQLです。",
      "Scores customers 1-5 on Recency, Frequency, and Monetary value using PostgreSQL NTILE(5) window functions."
    ],
    "star-schema": [
      "sql",
      "CREATE TABLE dim_date     (date_key INT PRIMARY KEY, full_date DATE, fiscal_quarter TEXT);\nCREATE TABLE dim_product  (product_key INT PRIMARY KEY, sku TEXT, category TEXT);\nCREATE TABLE fact_sales   (\n  sale_id BIGSERIAL PRIMARY KEY,\n  date_key INT REFERENCES dim_date(date_key),\n  product_key INT REFERENCES dim_product(product_key),\n  units INT NOT NULL,\n  revenue_yen NUMERIC(12,2) NOT NULL\n);\n\nSELECT d.fiscal_quarter, p.category, SUM(f.revenue_yen) AS total_sales\nFROM fact_sales f\nJOIN dim_date d ON f.date_key = d.date_key\nJOIN dim_product p ON f.product_key = p.product_key\nGROUP BY 1, 2\nORDER BY 1, total_sales DESC;",
      "中央の数値ファクトテーブル（fact_sales）と周辺ディメンション（dim_date/dim_product）を代理キーで結合するスタースキーマ定義と集計例です。",
      "Defines a star schema with fact_sales joined to dim_date and dim_product and runs a quarterly category sales rollup."
    ],
    "scd-type-2": [
      "sql",
      "-- Slowly Changing Dimension Type 2: close previous version & insert new row\nBEGIN;\nUPDATE dim_customer\nSET valid_to = CURRENT_DATE - 1,\n    is_current = FALSE\nWHERE customer_nk = 'CUST-100'\n  AND is_current = TRUE\n  AND city <> 'Osaka';\n\nINSERT INTO dim_customer (customer_nk, city, valid_from, valid_to, is_current)\nSELECT 'CUST-100', 'Osaka', CURRENT_DATE, DATE '9999-12-31', TRUE\nWHERE NOT EXISTS (\n  SELECT 1 FROM dim_customer\n  WHERE customer_nk = 'CUST-100' AND is_current = TRUE AND city = 'Osaka'\n);\nCOMMIT;",
      "顧客属性変更時に現行レコードの有効終了日とis_current=FALSEを閉じ、新バージョン行を追記して履歴を完全保持するSCD Type 2 SQLです。",
      "Maintains full historical attribute versions in SCD Type 2 by expiring the old current row and inserting a new active record."
    ],
    "medallion-architecture": [
      "sql",
      "-- Bronze: raw append-only ingestion table\nCREATE TABLE bronze_orders (raw_payload JSONB, ingested_at TIMESTAMPTZ DEFAULT NOW());\n\n-- Silver: cleaned, typed, deduplicated records\nCREATE TABLE silver_orders AS\nSELECT DISTINCT ON ((raw_payload->>'order_id'))\n  (raw_payload->>'order_id') AS order_id,\n  (raw_payload->>'amount')::NUMERIC(12,2) AS amount_yen,\n  (raw_payload->>'ordered_at')::TIMESTAMPTZ AS ordered_at\nFROM bronze_orders\nWHERE (raw_payload->>'amount')::NUMERIC > 0\nORDER BY (raw_payload->>'order_id'), ingested_at DESC;\n\n-- Gold: business-ready daily KPI mart\nCREATE TABLE gold_daily_revenue AS\nSELECT DATE(ordered_at) AS sales_date, COUNT(*) AS orders, SUM(amount_yen) AS revenue_yen\nFROM silver_orders\nGROUP BY 1;",
      "生JSON格納（Bronze）→重複排除・型変換（Silver）→BI向け日次KPI集計（Gold）の3層メダリオンアーキテクチャをSQLで再現します。",
      "Illustrates Bronze (raw JSON), Silver (typed & deduplicated), and Gold (daily KPI mart) Medallion Architecture layers."
    ],
    "delta-lake-iceberg": [
      "python",
      "from delta.tables import DeltaTable\nfrom pyspark.sql import SparkSession\n\nspark = SparkSession.builder.appName(\"delta-demo\").getOrCreate()\npath = \"/tmp/delta_orders\"\n\n# Write initial version (v0)\nspark.createDataFrame([(1, \"PENDING\", 5000)], [\"id\", \"status\", \"yen\"]).write.format(\"delta\").mode(\"overwrite\").save(path)\n\n# ACID MERGE upsert creates version 1\nupdates = spark.createDataFrame([(1, \"PAID\", 5000), (2, \"PENDING\", 3000)], [\"id\", \"status\", \"yen\"])\nDeltaTable.forPath(spark, path).alias(\"t\").merge(updates.alias(\"s\"), \"t.id = s.id\") \\\n    .whenMatchedUpdateAll().whenNotMatchedInsertAll().execute()\n\n# Time Travel query reads historical snapshot v0\nspark.read.format(\"delta\").option(\"versionAsOf\", 0).load(path).show()",
      "Delta LakeでACID MERGEアップサートを実行し、versionAsOf=0のタイムトラベルで更新前スナップショットを再現するPySparkコードです。",
      "Performs an ACID Delta Lake MERGE upsert in PySpark and queries the previous snapshot using versionAsOf time travel."
    ],
    "parquet-orc-columnar": [
      "python",
      "import pyarrow as pa\nimport pyarrow.parquet as pq\n\ntable = pa.table({\n    \"order_id\": [1, 2, 3, 4],\n    \"region\": [\"east\", \"west\", \"east\", \"north\"],\n    \"amount\": [1200, 4500, 3100, 800],\n})\npq.write_table(table, \"/tmp/orders.parquet\", compression=\"zstd\")\n\n# Column projection + row-group predicate pushdown avoids scanning unused columns\nsubset = pq.read_table(\"/tmp/orders.parquet\", columns=[\"order_id\", \"amount\"], filters=[(\"region\", \"==\", \"east\")])\nprint(subset.to_pydict())",
      "ZSTD圧縮Parquetファイルを書き出し、必要列のみを読むカラム射影とフィルタプッシュダウンでI/Oを最小化するPyArrow実装です。",
      "Writes a ZSTD-compressed Parquet file and reads only selected columns with filter pushdown via PyArrow."
    ],
    "apache-arrow": [
      "python",
      "import pyarrow as pa\nimport pyarrow.ipc as ipc\n\nbatch = pa.record_batch([pa.array([1, 2, 3]), pa.array([\"a\", \"b\", \"c\"])], names=[\"id\", \"tag\"])\nsink = pa.BufferOutputStream()\nwith ipc.new_stream(sink, batch.schema) as writer:\n    writer.write_batch(batch)\n\n# Deserialize Arrow columnar IPC buffer without row-wise parsing overhead\nreader = ipc.open_stream(sink.getvalue())\nrestored = reader.read_all()\nprint(restored.schema, \"-> rows:\", restored.num_rows)",
      "Apache Arrowの列指向メモリ表現をIPCストリームとしてシリアライズ・復元し、言語・エンジン間でゼロコピーに近い高速データ交換を確認します。",
      "Serializes and reads a columnar PyArrow RecordBatch via Arrow IPC stream format without row-wise parsing."
    ],
    "apache-spark-rdd-dataframe": [
      "python",
      "from pyspark.sql import SparkSession, functions as F, Window\n\nspark = SparkSession.builder.master(\"local[*]\").appName(\"sales-rank\").getOrCreate()\ndf = spark.createDataFrame(\n    [(\"east\", \"p1\", 500), (\"east\", \"p2\", 900), (\"west\", \"p1\", 700), (\"west\", \"p3\", 400)],\n    [\"region\", \"product\", \"sales\"],\n)\n\nw = Window.partitionBy(\"region\").orderBy(F.desc(\"sales\"))\ntop_by_region = df.withColumn(\"rank\", F.dense_rank().over(w)).filter(F.col(\"rank\") == 1)\ntop_by_region.show()",
      "PySpark DataFrameとWindow関数でリージョン別売上1位の商品を分散集計する宣言的なSpark実装です。",
      "Uses PySpark DataFrame API and dense_rank() over a partitioned Window to find the top product per region."
    ],
    "spark-shuffle-partitioning": [
      "python",
      "from pyspark.sql import SparkSession, functions as F\n\nspark = SparkSession.builder.master(\"local[*]\").appName(\"join-opt\").getOrCreate()\nlarge_facts = spark.range(0, 100_000).withColumn(\"dept_id\", (F.col(\"id\") % 5).cast(\"int\"))\nsmall_dim = spark.createDataFrame([(0, \"Eng\"), (1, \"Sales\"), (2, \"Ops\")], [\"dept_id\", \"dept_name\"])\n\n# Broadcast hash join ships small_dim to every executor, eliminating wide shuffle\njoined = large_facts.join(F.broadcast(small_dim), on=\"dept_id\", how=\"inner\")\njoined.explain(mode=\"simple\")  # Look for BroadcastHashJoin in Physical Plan",
      "小規模ディメンション表をF.broadcast()で全Executorへ配布し、コストの高いシャッフル（Exchange）を回避するBroadcastHashJoinを物理実行計画で確認します。",
      "Uses PySpark F.broadcast() for a BroadcastHashJoin and prints the physical plan confirming shuffle elimination."
    ],
    "streaming-watermark-windowing": [
      "python",
      "from pyspark.sql import SparkSession, functions as F\n\nspark = SparkSession.builder.appName(\"stream-window\").getOrCreate()\nevents = spark.readStream.format(\"rate\").load().withColumnRenamed(\"timestamp\", \"event_time\")\n\n# Allow up to 10 min late data via watermark, then aggregate in 5-min tumbling windows\nwindowed = (\n    events\n    .withWatermark(\"event_time\", \"10 minutes\")\n    .groupBy(F.window(\"event_time\", \"5 minutes\"))\n    .count()\n)\nquery = windowed.writeStream.outputMode(\"update\").format(\"console\").start()",
      "PySpark Structured Streamingで遅延データ許容幅（10分ウォーターマーク）と5分タンブリングウィンドウ集計を定義する実装です。",
      "PySpark Structured Streaming pipeline combining a 10-minute event-time watermark with 5-minute tumbling windows."
    ],
    "dbt-concepts": [
      "yaml",
      "# models/marts/schema.yml — declarative data quality tests executed via `dbt build`\nversion: 2\n\nmodels:\n  - name: fct_orders\n    description: \"Cleaned order-level fact table\"\n    columns:\n      - name: order_id\n        data_tests: [unique, not_null]\n      - name: customer_id\n        data_tests:\n          - not_null\n          - relationships:\n              to: ref('dim_customers')\n              field: customer_id\n      - name: status\n        data_tests:\n          - accepted_values:\n              values: ['pending', 'paid', 'refunded']",
      "dbtのschema.ymlで一意性・非NULL・参照整合性・許容値テストを宣言し、dbt buildで変換と品質検証を一括実行する構成です。",
      "Declarative dbt schema.yml defining unique, not_null, referential integrity, and accepted_values tests for dbt build."
    ],
    "data-contract": [
      "yaml",
      "# Data Contract YAML enforced in CI between producer and analytics consumers\napiVersion: v3.0.0\nkind: DataContract\nid: orders-v1\nstatus: active\nschema:\n  - name: orders\n    properties:\n      - name: order_id\n        logicalType: string\n        primaryKey: true\n        required: true\n      - name: total_yen\n        logicalType: integer\n        minimum: 0\n      - name: customer_email\n        logicalType: string\n        classification: pii\nslaProperties:\n  - property: freshness\n    value: 15\n    unit: minutes",
      "生産者・消費者間でスキーマ型・制約（minimum: 0）・PII分類・15分鮮度SLAを明文化してCI検証するデータコントラクト定義です。",
      "Machine-readable YAML Data Contract specifying primary key, value bounds, PII classification, and a 15-minute freshness SLA."
    ],
    "singular-value-decomposition": [
      "python",
      "import numpy as np\n\n# Low-rank matrix approximation using Truncated SVD (rank k=2)\nA = np.array([[5, 3, 0, 1], [4, 0, 0, 1], [1, 1, 0, 5], [1, 0, 0, 4], [0, 1, 5, 4]], dtype=float)\nU, s, Vt = np.linalg.svd(A, full_matrices=False)\n\nk = 2\nA_approx = (U[:, :k] * s[:k]) @ Vt[:k, :]\nrel_err = np.linalg.norm(A - A_approx) / np.linalg.norm(A)\nprint(\"Singular values:\", s.round(2), f\"| Rank-2 relative error: {rel_err:.3f}\")",
      "特異値分解（np.linalg.svd）で上位2特異値のみから行列を低ランク近似し、元行列との相対フロベニウス誤差を算出します。",
      "Computes a rank-2 matrix approximation via NumPy SVD and measures its relative Frobenius reconstruction error."
    ],
    "eigenvalue-eigenvector": [
      "python",
      "import numpy as np\n\ncov = np.array([[2.0, 0.8], [0.8, 1.0]])\neigvals, eigvecs = np.linalg.eigh(cov)  # Symmetric matrix eigendecomposition\n\n# Verify A @ v == lambda * v for principal eigenvector\nidx = np.argmax(eigvals)\nv = eigvecs[:, idx]\nprint(\"Principal eigenvalue:\", round(eigvals[idx], 4), \"eigenvector:\", v.round(4))\nprint(\"Verified A@v == lam*v:\", np.allclose(cov @ v, eigvals[idx] * v))",
      "対称共分散行列をnp.linalg.eighで固有値分解し、主固有ベクトルでAv=λvが成り立つことを数値検証します。",
      "Eigendecomposes a symmetric covariance matrix with np.linalg.eigh and verifies A @ v == lambda * v."
    ],
    "monte-carlo-simulation": [
      "python",
      "import numpy as np\n\n# Simulate 100,000 runs of 3 sequential project tasks with uncertain durations (days)\nrng = np.random.default_rng(42)\nn = 100_000\ndesign = rng.triangular(3, 5, 10, n)\nbuild  = rng.triangular(8, 12, 22, n)\nqa     = rng.triangular(2, 4, 9, n)\n\ntotal_days = design + build + qa\np50, p90 = np.percentile(total_days, [50, 90])\nprint(f\"Expected median (P50)={p50:.1f}d, Safe commitment (P90)={p90:.1f}d\")",
      "不確実な3工程の所要日数を三角分布から10万回サンプリングし、中央値（P50）と90%達成見込み日数（P90）を算出するモンテカルロ法です。",
      "Runs 100,000 vectorized Monte Carlo trials over triangular task durations to estimate P50 and P90 project completion."
    ],
    "statistical-bootstrapping": [
      "python",
      "import numpy as np\n\nrng = np.random.default_rng(0)\nsample = np.array([12, 15, 14, 18, 22, 19, 45, 16, 17, 21], dtype=float)\n\n# 10,000 resamples with replacement -> non-parametric 95% CI for the median\nidx = rng.integers(0, len(sample), size=(10_000, len(sample)))\nboot_medians = np.median(sample[idx], axis=1)\nlow, high = np.percentile(boot_medians, [2.5, 97.5])\nprint(f\"Sample median={np.median(sample):.1f}, Bootstrap 95% CI=[{low:.1f}, {high:.1f}]\")",
      "分布仮定を置かずに元標本から復元抽出を1万回行い、中央値の95%信頼区間を推定するノンパラメトリック・ブートストラップ法です。",
      "Computes a distribution-free 95% confidence interval for the sample median using 10,000 bootstrap resamples."
    ],
    "kl-divergence": [
      "python",
      "import numpy as np\nfrom scipy.stats import entropy\n\n# Compare training feature distribution P against production serving distribution Q\np_train = np.array([0.40, 0.35, 0.15, 0.10])\nq_prod  = np.array([0.20, 0.30, 0.25, 0.25])\n\nkl_pq = entropy(p_train, q_prod)  # D_KL(P || Q) in nats\nkl_qp = entropy(q_prod, p_train)  # Asymmetric: D_KL(Q || P) != D_KL(P || Q)\nprint(f\"D_KL(P||Q)={kl_pq:.4f}, D_KL(Q||P)={kl_qp:.4f}\")",
      "学習時分布Pと本番推論分布Qの乖離をKLダイバージェンスで計測し、D_KL(P||Q)とD_KL(Q||P)の非対称性を確認できます。",
      "Measures training-vs-production distribution drift with scipy.stats.entropy and illustrates KL divergence asymmetry."
    ],
    "difference-in-differences": [
      "python",
      "import pandas as pd\nimport statsmodels.formula.api as smf\n\n# Panel data: treated region (1) vs control region (0), before (post=0) & after (post=1)\ndf = pd.DataFrame({\n    \"treated\": [0, 0, 0, 0, 1, 1, 1, 1],\n    \"post\":    [0, 0, 1, 1, 0, 0, 1, 1],\n    \"sales\":   [100, 104, 110, 114, 120, 124, 145, 149],  # +15 true causal lift\n})\n\nmodel = smf.ols(\"sales ~ treated + post + treated:post\", data=df).fit()\nprint(f\"DID Causal Effect (treated:post) = {model.params['treated:post']:.2f} (p={model.pvalues['treated:post']:.4f})\")",
      "処置群×導入後フラグの交差項（treated:post）をOLS回帰で推定し、共通トレンドを除去した純粋な施策効果（+15）を求める差分の差分法です。",
      "Estimates the Difference-in-Differences causal treatment effect via the treated:post interaction term in statsmodels OLS."
    ],
    "pii-redaction-pipelines": [
      "python",
      "import hashlib, hmac, re\n\nSECRET_PEPPER = b\"rotate-via-kms-secret\"\nEMAIL_RE = re.compile(r\"[\\w.+-]+@[\\w-]+\\.[\\w.-]+\")\n\ndef pseudonymize_email(email: str) -> str:\n    token = hmac.new(SECRET_PEPPER, email.lower().encode(), hashlib.sha256).hexdigest()[:12]\n    return f\"user_{token}@redacted.invalid\"\n\ndef sanitize_record(record: dict) -> dict:\n    clean = dict(record)\n    clean[\"email\"] = pseudonymize_email(clean[\"email\"])\n    clean[\"notes\"] = EMAIL_RE.sub(\"[REDACTED_EMAIL]\", clean[\"notes\"])\n    return clean\n\nprint(sanitize_record({\"email\": \"Alice@Example.com\", \"notes\": \"Contact alice@example.com ASAP\"}))",
      "DWH投入前パイプラインでメールアドレスをHMAC-SHA256で結合可能な仮名IDへ変換しつつ、自由記述内のPIIを正規表現でマスクする実装です。",
      "Deterministically pseudonymizes emails with HMAC-SHA256 for joinability while regex-redacting PII from free-text notes."
    ],
    "unit-testing": [
      "python",
      "import pytest\n\ndef calc_discount_price(price: int, pct: float) -> int:\n    if price < 0 or not (0.0 <= pct <= 1.0):\n        raise ValueError(\"Invalid price or discount rate\")\n    return round(price * (1.0 - pct))\n\n@pytest.mark.parametrize(\"price,pct,expected\", [(1000, 0.0, 1000), (1000, 0.15, 850), (1000, 1.0, 0)])\ndef test_discount_valid(price: int, pct: float, expected: int) -> None:\n    assert calc_discount_price(price, pct) == expected\n\ndef test_discount_rejects_invalid_rate() -> None:\n    with pytest.raises(ValueError):\n        calc_discount_price(1000, 1.2)",
      "pytestのparametrizeとpytest.raisesを使い、純粋関数の正常系ケースと異常系例外を高速かつ独立に検証する単体テストです。",
      "Parametrized pytest unit tests covering valid discount rates and ValueError handling on invalid input."
    ],
    "integration-testing": [
      "python",
      "import psycopg\nfrom testcontainers.postgres import PostgresContainer\n\ndef test_user_repository_roundtrip() -> None:\n    # Spins up a real ephemeral PostgreSQL container for authentic SQL verification\n    with PostgresContainer(\"postgres:16-alpine\") as pg:\n        url = pg.get_connection_url().replace(\"postgresql+psycopg2://\", \"postgresql://\")\n        with psycopg.connect(url) as conn:\n            conn.execute(\"CREATE TABLE users (id INT PRIMARY KEY, email TEXT UNIQUE NOT NULL)\")\n            conn.execute(\"INSERT INTO users VALUES (1, 'dev@example.com')\")\n            row = conn.execute(\"SELECT email FROM users WHERE id = 1\").fetchone()\n            assert row == (\"dev@example.com\",)",
      "Testcontainersで使い捨てのPostgreSQLコンテナを起動し、モックでは検証できない実SQLと制約の結合テストを行います。",
      "Integration test spinning up a real ephemeral PostgreSQL container via Testcontainers to verify SQL behavior."
    ],
    "e2e-testing": [
      "typescript",
      "import { test, expect } from \"@playwright/test\";\n\ntest(\"user completes checkout flow end-to-end\", async ({ page }) => {\n  await page.goto(\"https://shop.example.com/products/keyboard\");\n  await page.getByRole(\"button\", { name: \"Add to cart\" }).click();\n  await page.getByRole(\"link\", { name: \"Cart (1)\" }).click();\n  await page.getByRole(\"button\", { name: \"Checkout\" }).click();\n\n  await expect(page.getByRole(\"heading\", { name: \"Order Confirmed\" })).toBeVisible();\n});",
      "Playwrightのロールベースロケータで商品追加からカート遷移・注文確定表示まで実ブラウザ操作を自動検証するE2Eテストです。",
      "Playwright end-to-end browser test verifying add-to-cart through checkout confirmation using accessible role locators."
    ],
    "equivalence-partitioning": [
      "python",
      "import pytest\n\ndef shipping_fee(total_yen: int) -> int:\n    if total_yen <= 0:\n        raise ValueError(\"Order total must be positive\")\n    return 0 if total_yen >= 5000 else 600\n\n# One representative value per equivalence class: invalid (<=0), paid (1..4999), free (>=5000)\n@pytest.mark.parametrize(\"amount,expected\", [(2500, 600), (8000, 0)])\ndef test_valid_partitions(amount: int, expected: int) -> None:\n    assert shipping_fee(amount) == expected\n\ndef test_invalid_partition() -> None:\n    with pytest.raises(ValueError):\n        shipping_fee(-100)",
      "送料計算の仕様を無効・有料・無料の3つの同値クラスに分割し、各代表値で網羅的に検証する同値分割テストです。",
      "Tests one representative input from each equivalence partition (invalid <=0, paid 1..4999, free >=5000)."
    ],
    "boundary-value-analysis": [
      "java",
      "import org.junit.jupiter.params.ParameterizedTest;\nimport org.junit.jupiter.params.provider.CsvSource;\nimport static org.junit.jupiter.api.Assertions.assertEquals;\n\nclass AdultEligibilityTest {\n    static boolean isWorkingAge(int age) { return age >= 18 && age <= 64; }\n\n    // Probe exact boundary values and immediate +/-1 off-by-one neighbors\n    @ParameterizedTest\n    @CsvSource({\"17,false\", \"18,true\", \"19,true\", \"63,true\", \"64,true\", \"65,false\"})\n    void checksExactBoundaries(int age, boolean expected) {\n        assertEquals(expected, isWorkingAge(age));\n    }\n}",
      "JUnit 5の@ParameterizedTestで18〜64歳の境界値とその±1（17/18/19および63/64/65）を重点検証し、off-by-oneバグを防ぎます。",
      "JUnit 5 parameterized test probing exact boundaries (18, 64) and +/-1 neighbors to catch off-by-one defects."
    ],
    "decision-table-testing": [
      "python",
      "import pytest\n\ndef discount_rate(is_member: bool, has_coupon: bool, total_yen: int) -> float:\n    if is_member and has_coupon:\n        return 0.25\n    if is_member or (has_coupon and total_yen >= 10000):\n        return 0.15\n    return 0.0\n\n# Complete condition combinations from the business decision table\n@pytest.mark.parametrize(\"member,coupon,total,expected\", [\n    (True,  True,  5000,  0.25),\n    (True,  False, 5000,  0.15),\n    (False, True,  12000, 0.15),\n    (False, True,  5000,  0.00),\n    (False, False, 12000, 0.00),\n])\ndef test_discount_decision_table(member, coupon, total, expected) -> None:\n    assert discount_rate(member, coupon, total) == expected",
      "会員・クーポン・購入額の条件組み合わせを決定表としてpytest.mark.parametrizeに落とし込み、分岐漏れを防ぎます。",
      "Encodes every rule in a multi-condition discount decision table directly as a parametrized pytest suite."
    ],
    "state-transition-testing": [
      "python",
      "import pytest\n\nTRANSITIONS = {\"DRAFT\": {\"SUBMITTED\"}, \"SUBMITTED\": {\"APPROVED\", \"REJECTED\"}, \"APPROVED\": {\"SHIPPED\"}}\n\nclass OrderWorkflow:\n    def __init__(self) -> None:\n        self.state = \"DRAFT\"\n    def move_to(self, next_state: str) -> None:\n        if next_state not in TRANSITIONS.get(self.state, set()):\n            raise ValueError(f\"Illegal transition: {self.state} -> {next_state}\")\n        self.state = next_state\n\ndef test_valid_and_invalid_transitions() -> None:\n    wf = OrderWorkflow()\n    wf.move_to(\"SUBMITTED\")\n    wf.move_to(\"APPROVED\")\n    assert wf.state == \"APPROVED\"\n    with pytest.raises(ValueError):\n        OrderWorkflow().move_to(\"SHIPPED\")  # Skipped states must be rejected",
      "状態遷移表に従う正常遷移（DRAFT→SUBMITTED→APPROVED）と禁止遷移（DRAFT→SHIPPED）の拒否を検証するテストです。",
      "Verifies both valid state transitions and explicit rejection of illegal state jumps in a workflow state machine."
    ],
    "pairwise-testing": [
      "python",
      "# pip install allpairspy\nfrom allpairspy import AllPairs\n\nparameters = [\n    [\"Linux\", \"macOS\", \"Windows\"],\n    [\"Chrome\", \"Firefox\", \"Safari\"],\n    [\"ja-JP\", \"en-US\"],\n    [\"OAuth\", \"Passkey\"],\n]\n\ncases = list(AllPairs(parameters))\nprint(f\"Full cartesian: {3*3*2*2} cases -> Pairwise 2-way: {len(cases)} cases\")\nfor i, c in enumerate(cases, 1):\n    print(f\"{i:2d}: {c}\")",
      "allpairspyで3×3×2×2=36通りの全組み合わせを、任意の2因子ペアをすべて網羅する最小テストケース集合へ圧縮します。",
      "Generates a 2-way pairwise covering array with allpairspy, cutting 36 full combinations down to a minimal matrix."
    ],
    "code-coverage": [
      "bash",
      "# Measure both line AND branch coverage and fail CI if below 85%\npytest \\\n  --cov=src \\\n  --cov-branch \\\n  --cov-report=term-missing \\\n  --cov-report=xml:coverage.xml \\\n  --cov-fail-under=85",
      "pytest-covで命令網羅だけでなく分岐網羅（--cov-branch）も計測し、未到達行表示と85%未満時のCI失敗ゲートを設定するコマンドです。",
      "Runs pytest-cov with branch coverage, missing-line reporting, XML output, and an 85% minimum CI gate."
    ],
    "test-driven-development": [
      "typescript",
      "// 1. RED: write failing test first -> 2. GREEN: minimal implementation -> 3. REFACTOR\nimport { describe, expect, it } from \"vitest\";\n\nexport function isStrongPassword(pw: string): boolean {\n  return pw.length >= 12 && /[A-Z]/.test(pw) && /[0-9]/.test(pw);\n}\n\ndescribe(\"isStrongPassword (TDD)\", () => {\n  it(\"rejects short passwords\", () => expect(isStrongPassword(\"Abc123\")).toBe(false));\n  it(\"requires uppercase and digit\", () => expect(isStrongPassword(\"alllowercase12\")).toBe(false));\n  it(\"accepts valid strong password\", () => expect(isStrongPassword(\"SecurePass2026\")).toBe(true));\n});",
      "小さな仕様ごとにテスト先行（Red→Green→Refactor）で段階的に条件を実装・検証するVitestのTDDサイクル例です。",
      "Vitest TDD specification driving a password strength validator through incremental Red-Green-Refactor assertions."
    ],
    "behavior-driven-development": [
      "gherkin",
      "Feature: Account withdrawal\n  Scenario: Reject withdrawal exceeding account balance\n    Given an account with balance 10000 JPY\n    When the user requests a withdrawal of 15000 JPY\n    Then the withdrawal is rejected with error \"INSUFFICIENT_FUNDS\"\n    And the account balance remains 10000 JPY",
      "業務担当者と開発者が共通言語で仕様合意し、Cucumber/pytest-bddでそのまま自動テスト化できるGherkin（Given-When-Then）仕様です。",
      "Executable Gherkin Given-When-Then scenario aligning business stakeholders and automated BDD step definitions."
    ],
    "mock-stub-spy-fake": [
      "typescript",
      "import { expect, test, vi } from \"vitest\";\n\n// Fake: lightweight working in-memory implementation\nclass FakeRepo {\n  private map = new Map<string, number>();\n  save(id: string, val: number) { this.map.set(id, val); }\n  get(id: string) { return this.map.get(id); }\n}\n\ntest(\"contrasts stub, spy, and fake test doubles\", () => {\n  const rateStub = vi.fn().mockReturnValue(150);        // Stub: canned answer\n  const logger = { info: (m: string) => m };\n  const logSpy = vi.spyOn(logger, \"info\");              // Spy: records real calls\n  const repo = new FakeRepo();                          // Fake: working in-memory store\n\n  repo.save(\"usd\", 10 * rateStub());\n  logger.info(\"saved\");\n\n  expect(repo.get(\"usd\")).toBe(1500);\n  expect(logSpy).toHaveBeenCalledWith(\"saved\");\n});",
      "固定値を返すStub・実呼び出しを記録するSpy・軽量動作するFakeの3種のテストダブルをVitestで使い分ける実行例です。",
      "Contrasts a Stub (canned return), Spy (call verification), and in-memory Fake repository in Vitest."
    ],
    "test-fixture": [
      "python",
      "import sqlite3, pytest\n\n@pytest.fixture\ndef db_conn():\n    conn = sqlite3.connect(\":memory:\")\n    conn.execute(\"CREATE TABLE items (id INT PRIMARY KEY, name TEXT)\")\n    yield conn          # Provide clean isolated DB to test\n    conn.close()        # Guaranteed teardown after test completes\n\ndef test_insert_item(db_conn: sqlite3.Connection) -> None:\n    db_conn.execute(\"INSERT INTO items VALUES (1, 'Keyboard')\")\n    assert db_conn.execute(\"SELECT COUNT(*) FROM items\").fetchone()[0] == 1",
      "pytest.fixtureのyield構文で各テスト前に独立したインメモリDBを初期化し、テスト終了後に確実に後片付けするパターンです。",
      "Pytest yield fixture provisioning an isolated in-memory SQLite database per test with guaranteed teardown."
    ],
    "static-code-analysis": [
      "bash",
      "# Run lint, strict static type checking, and security AST scan in CI\nruff check src/ tests/\nmypy --strict src/\nbandit -r src/ -ll",
      "コードを実行せずにRuff（静的解析）・mypy --strict（型検証）・Bandit（セキュリティ脆弱性検査）をCIで一括実行するコマンドです。",
      "CI static analysis command chaining Ruff linting, strict mypy type checking, and Bandit security AST scanning."
    ],
    "linter": [
      "javascript",
      "// eslint.config.mjs (ESLint v9 Flat Config)\nimport js from \"@eslint/js\";\nimport tseslint from \"typescript-eslint\";\n\nexport default tseslint.config(\n  js.configs.recommended,\n  ...tseslint.configs.recommendedTypeChecked,\n  {\n    rules: {\n      \"@typescript-eslint/no-floating-promises\": \"error\",\n      \"no-console\": [\"warn\", { allow: [\"warn\", \"error\"] }],\n    },\n  }\n);",
      "ESLint v9フラット設定でawait漏れのPromise（no-floating-promises）をエラーとして検出する型情報付きリンター構成です。",
      "ESLint v9 flat config enabling type-checked rules including no-floating-promises to catch unhandled async errors."
    ],
    "code-formatting": [
      "toml",
      "# pyproject.toml — deterministic auto-formatting enforced via `ruff format --check`\n[tool.ruff]\nline-length = 100\ntarget-version = \"py312\"\n\n[tool.ruff.format]\nquote-style = \"double\"\nindent-style = \"space\"\ndocstring-code-format = true",
      "pyproject.tomlでRuffフォーマッタの行長・クォート規約を固定し、CIのruff format --checkでスタイル差分を自動防止する設定です。",
      "Standardizes Python formatting in pyproject.toml for Ruff, verifiable in CI with `ruff format --check`."
    ],
    "performance-load-testing": [
      "javascript",
      "// Run with: k6 run load-test.js\nimport http from \"k6/http\";\nimport { check, sleep } from \"k6\";\n\nexport const options = {\n  stages: [\n    { duration: \"1m\", target: 50 },  // Ramp up to 50 virtual users\n    { duration: \"3m\", target: 50 },  // Steady load\n    { duration: \"30s\", target: 0 },  // Ramp down\n  ],\n  thresholds: {\n    http_req_duration: [\"p(95)<250\"],\n    http_req_failed: [\"rate<0.01\"],\n  },\n};\n\nexport default function () {\n  const res = http.get(\"https://api.example.com/v1/products\");\n  check(res, { \"status is 200\": (r) => r.status === 200 });\n  sleep(1);\n}",
      "k6で50仮想ユーザーまで段階負荷をかけ、p95レイテンシ250ms未満・エラー率1%未満のSLO閾値を自動合否判定する負荷テストです。",
      "k6 load test ramping to 50 VUs with automated pass/fail thresholds on p95 latency (<250ms) and error rate (<1%)."
    ],
    "spike-testing": [
      "javascript",
      "// Run with: k6 run spike-test.js\nimport http from \"k6/http\";\nimport { check } from \"k6\";\n\nexport const options = {\n  stages: [\n    { duration: \"30s\", target: 20 },   // Baseline traffic\n    { duration: \"10s\", target: 400 },  // Sudden 20x flash-sale spike\n    { duration: \"1m\",  target: 400 },  // Hold peak\n    { duration: \"15s\", target: 20 },   // Verify clean recovery to baseline\n  ],\n  thresholds: { http_req_failed: [\"rate<0.05\"] },\n};\n\nexport default function () {\n  const res = http.get(\"https://api.example.com/v1/flash-sale\");\n  check(res, { \"not 5xx\": (r) => r.status < 500 });\n}",
      "平常20VUから10秒で400VUへ急増・急減させ、オートスケーリングと障害回復性を検証するk6スパイクテストスクリプトです。",
      "k6 spike test jumping 20x in 10 seconds to validate autoscaling behavior and clean post-spike recovery."
    ],
    "soak-endurance-testing": [
      "javascript",
      "// Run with: k6 run soak-test.js\nimport http from \"k6/http\";\nimport { check, sleep } from \"k6\";\n\nexport const options = {\n  scenarios: {\n    soak: {\n      executor: \"constant-arrival-rate\",\n      rate: 30,             // Sustained 30 req/s\n      timeUnit: \"1s\",\n      duration: \"4h\",       // Long run exposes memory leaks & DB pool exhaustion\n      preAllocatedVUs: 50,\n    },\n  },\n  thresholds: { http_req_duration: [\"p(99)<500\"], http_req_failed: [\"rate<0.001\"] },\n};\n\nexport default function () {\n  check(http.get(\"https://api.example.com/v1/orders\"), { \"200 OK\": (r) => r.status === 200 });\n  sleep(0.1);\n}",
      "毎秒30リクエストを4時間連続印加し、短時間テストでは顕在化しないメモリリークやDBコネクション枯渇を検出するk6ソークテストです。",
      "k6 4-hour constant-arrival-rate soak test designed to uncover slow memory leaks and connection pool exhaustion."
    ],
    "contract-testing-pact": [
      "typescript",
      "import { PactV3, MatchersV3 } from \"@pact-foundation/pact\";\n\nconst provider = new PactV3({ consumer: \"WebFrontend\", provider: \"UserService\" });\n\ntest(\"consumer contract for GET /users/42\", async () => {\n  provider\n    .given(\"user 42 exists\")\n    .uponReceiving(\"a request for user 42\")\n    .withRequest({ method: \"GET\", path: \"/users/42\" })\n    .willRespondWith({\n      status: 200,\n      headers: { \"Content-Type\": \"application/json\" },\n      body: { id: MatchersV3.integer(42), email: MatchersV3.string(\"a@example.com\") },\n    });\n\n  await provider.executeTest(async (mockServer) => {\n    const res = await fetch(`${mockServer.url}/users/42`);\n    const user = await res.json();\n    expect(user.id).toBe(42);\n  });\n});",
      "PactV3でコンシューマーが期待するAPIスキーマ契約を検証し、プロバイダー側CIで再利用できるPact契約JSONを自動生成します。",
      "PactV3 consumer contract test verifying expected GET /users/42 response shapes and generating a pact file for the provider."
    ],
    "property-based-testing": [
      "python",
      "from hypothesis import given, strategies as st\n\n@given(st.lists(st.integers()))\ndef test_sort_invariants(xs: list[int]) -> None:\n    result = sorted(xs)\n    assert len(result) == len(xs)                                     # Length preserved\n    assert sorted(result) == result                                   # Idempotent\n    assert all(result[i] <= result[i + 1] for i in range(len(result) - 1))  # Non-decreasing",
      "Hypothesisがランダム入力と境界ケース（空配列・重複・負数）を自動生成・最小化（Shrinking）し、ソートの不変条件を検証します。",
      "Hypothesis property-based test automatically generating and shrinking integer lists to verify sorting invariants."
    ],
    "mutation-testing": [
      "json",
      "{\n  \"$schema\": \"./node_modules/@stryker-mutator/core/schema/stryker-schema.json\",\n  \"testRunner\": \"vitest\",\n  \"mutate\": [\"src/**/*.ts\", \"!src/**/*.test.ts\"],\n  \"reporters\": [\"progress\", \"clear-text\", \"html\"],\n  \"thresholds\": { \"high\": 85, \"low\": 70, \"break\": 65 }\n}",
      "Stryker Mutatorでソースコードに意図的な変異（条件反転など）を自動注入し、既存テストが65%以上のミュータントを検出できるか測定する設定です。",
      "Stryker mutation testing configuration for Vitest enforcing a minimum 65% killed-mutant score."
    ],
    "snapshot-testing": [
      "typescript",
      "import { expect, test } from \"vitest\";\n\nfunction formatInvoice(id: string, totalYen: number) {\n  return { invoiceId: id, currency: \"JPY\", total: totalYen, taxIncluded: true };\n}\n\ntest(\"invoice payload structure remains stable\", () => {\n  expect(formatInvoice(\"INV-01\", 11000)).toMatchInlineSnapshot(`\n    {\n      \"currency\": \"JPY\",\n      \"invoiceId\": \"INV-01\",\n      \"taxIncluded\": true,\n      \"total\": 11000,\n    }\n  `);\n});",
      "VitestのtoMatchInlineSnapshotで出力オブジェクト構造をテスト内に固定記録し、意図しないシリアライズ形式の破壊的変更を検知します。",
      "Vitest inline snapshot test locking a serialized invoice object structure against unintended schema regressions."
    ],
    "visual-regression-testing": [
      "typescript",
      "import { test, expect } from \"@playwright/test\";\n\ntest(\"pricing page matches visual baseline\", async ({ page }) => {\n  await page.setViewportSize({ width: 1280, height: 800 });\n  await page.goto(\"https://app.example.com/pricing\");\n\n  await expect(page).toHaveScreenshot(\"pricing-desktop.png\", {\n    fullPage: true,\n    maxDiffPixelRatio: 0.01,\n    mask: [page.locator(\"[data-testid='live-clock']\")], // Mask dynamic widgets\n  });\n});",
      "PlaywrightのtoHaveScreenshotで動的時刻要素をマスクしつつ、基準スクリーンショットとのピクセル差分1%超を自動検知するVRTです。",
      "Playwright visual regression test masking dynamic elements and failing if pixel diff exceeds 1%."
    ],
    "accessibility-testing-axe": [
      "typescript",
      "import { test, expect } from \"@playwright/test\";\nimport AxeBuilder from \"@axe-core/playwright\";\n\ntest(\"checkout page has zero WCAG 2.1 AA violations\", async ({ page }) => {\n  await page.goto(\"https://app.example.com/checkout\");\n  const results = await new AxeBuilder({ page })\n    .withTags([\"wcag2a\", \"wcag2aa\", \"wcag21aa\"])\n    .analyze();\n\n  expect(results.violations).toEqual([]);\n});",
      "Playwrightと@axe-core/playwrightを連携させ、コントラスト不足・ARIA不備などのWCAG 2.1 AA違反ゼロをCIで自動検証します。",
      "Automated WCAG 2.1 AA accessibility test combining Playwright and @axe-core/playwright to assert zero violations."
    ],
    "chaos-testing-fault-injection": [
      "yaml",
      "apiVersion: chaos-mesh.org/v1alpha1\nkind: NetworkChaos\nmetadata:\n  name: payment-latency-injection\n  namespace: staging\nspec:\n  action: delay\n  mode: one\n  selector:\n    labelSelectors:\n      app: payment-service\n  delay:\n    latency: \"300ms\"\n    jitter: \"50ms\"\n    correlation: \"50\"\n  duration: \"2m\"",
      "Chaos MeshのNetworkChaosでステージング環境のpayment-service Pod 1台に2分間300ms遅延を注入し、タイムアウト・リトライ耐性を検証します。",
      "Chaos Mesh NetworkChaos manifest injecting 300ms +/- 50ms latency into one payment-service pod for 2 minutes."
    ],
    "smart-contract": [
      "solidity",
      "// SPDX-License-Identifier: MIT\npragma solidity ^0.8.24;\n\ncontract SimpleEscrow {\n    address public immutable buyer;\n    address public immutable seller;\n    bool public released;\n\n    event Released(address indexed to, uint256 amount);\n\n    constructor(address _seller) payable {\n        buyer = msg.sender;\n        seller = _seller;\n    }\n\n    function release() external {\n        require(msg.sender == buyer, \"Only buyer\");\n        require(!released, \"Already released\");\n        released = true; // Checks-Effects-Interactions prevents reentrancy\n        uint256 amount = address(this).balance;\n        (bool ok, ) = seller.call{value: amount}(\"\");\n        require(ok, \"Transfer failed\");\n        emit Released(seller, amount);\n    }\n}",
      "Solidity 0.8.24でChecks-Effects-Interactionsパターンによりリエントランシー攻撃を防ぎつつ、購入者承認で送金するエスクローコントラクトです。",
      "Minimal Solidity 0.8.24 escrow smart contract following Checks-Effects-Interactions to prevent reentrancy."
    ],
    "mqtt-for-iot": [
      "python",
      "# pip install paho-mqtt\nimport json, paho.mqtt.client as mqtt\n\ndef on_message(client, userdata, msg):\n    print(f\"Topic={msg.topic} QoS={msg.qos} Payload={msg.payload.decode()}\")\n\nclient = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)\nclient.on_message = on_message\nclient.connect(\"test.mosquitto.org\", 1883, keepalive=60)\nclient.subscribe(\"itlab/factory/+/temp\", qos=1)\nclient.publish(\"itlab/factory/line1/temp\", json.dumps({\"celsius\": 24.6}), qos=1)\nclient.loop_start()",
      "paho-mqttでQoS 1（少なくとも1回配送）とワイルドカードトピック（+）を使い、IoTセンサーJSONをPub/Sub送受信する実装です。",
      "Publishes and subscribes IoT JSON telemetry over MQTT using QoS 1 delivery and single-level topic wildcards (+)."
    ],
    "quantum-circuit-gates": [
      "python",
      "# pip install qiskit qiskit-aer\nfrom qiskit import QuantumCircuit\nfrom qiskit_aer import AerSimulator\n\nqc = QuantumCircuit(2, 2)\nqc.h(0)            # Hadamard gate puts qubit 0 into superposition\nqc.cx(0, 1)        # CNOT gate entangles qubit 0 and qubit 1\nqc.measure([0, 1], [0, 1])\n\ncounts = AerSimulator().run(qc, shots=1024).result().get_counts()\nprint(qc.draw(output=\"text\"))\nprint(\"Measurement counts:\", counts)  # ~50% '00', ~50% '11'",
      "Qiskitでアダマールゲート（H）とCNOTゲート（CX）の2量子ビット回路を組み、AerSimulatorで1024回測定した確率分布を確認します。",
      "Builds a 2-qubit H + CNOT quantum circuit in Qiskit and simulates 1024 measurement shots with AerSimulator."
    ],
    "quantum-entanglement": [
      "python",
      "from qiskit import QuantumCircuit\nfrom qiskit.quantum_info import Statevector\n\n# Construct Bell state |Phi+> = (|00> + |11>) / sqrt(2)\nqc = QuantumCircuit(2)\nqc.h(0)\nqc.cx(0, 1)\n\nsv = Statevector.from_instruction(qc)\nprobs = sv.probabilities_dict()\nprint(\"Statevector amplitudes:\", sv.data.round(4))\nprint(\"Exact probabilities   :\", {k: round(float(v), 4) for k, v in probs.items()})  # {'00': 0.5, '11': 0.5}",
      "ベル状態(|00⟩+|11⟩)/√2の状態ベクトルを厳密計算し、01・10の出現確率が0で2量子ビットが完全相関する量子もつれを検証します。",
      "Computes the exact Bell-state statevector in Qiskit showing 50/50 correlated |00> and |11> outcomes with zero |01>/|10>."
    ],
    "blockchain": [
      "python",
      "import hashlib, json\n\ndef mine_block(index: int, prev_hash: str, data: str, difficulty: int = 3) -> dict:\n    nonce = 0\n    prefix = \"0\" * difficulty\n    while True:\n        payload = json.dumps({\"index\": index, \"prev\": prev_hash, \"data\": data, \"nonce\": nonce}, sort_keys=True)\n        h = hashlib.sha256(payload.encode()).hexdigest()\n        if h.startswith(prefix):\n            return {\"index\": index, \"prev\": prev_hash, \"data\": data, \"nonce\": nonce, \"hash\": h}\n        nonce += 1\n\nb0 = mine_block(0, \"0\" * 64, \"Genesis\")\nb1 = mine_block(1, b0[\"hash\"], \"Alice->Bob:10\")\nprint(b0[\"hash\"][:12], \"<- linked ->\", b1[\"prev\"][:12], \"| b1 hash:\", b1[\"hash\"][:12])",
      "前ブロックのSHA-256ハッシュ連鎖と先頭0探索（Proof-of-Work）をPython標準ライブラリのみで再現する最小ブロックチェーン実装です。",
      "Minimal runnable SHA-256 hash-chained Proof-of-Work blockchain in pure Python demonstrating tamper-evident linking."
    ],
    "zero-knowledge-proof": [
      "circom",
      "pragma circom 2.1.6;\n\n// Proves knowledge of private factors (a, b) such that a * b == c without revealing a or b\ntemplate MultiplierProof() {\n    signal input a;        // Private witness\n    signal input b;        // Private witness\n    signal output c;       // Public output\n\n    c <== a * b;\n}\n\ncomponent main = MultiplierProof();",
      "秘密の因数a・bを公開せずにa×b=cを知っていることを証明するCircomゼロ知識回路（R1CS制約）の最小定義です。",
      "Minimal Circom zero-knowledge circuit proving knowledge of private factors (a, b) satisfying c === a * b."
    ],
    "post-quantum-ml-kem": [
      "python",
      "# pip install liboqs-python (NIST FIPS 203 ML-KEM-768)\nimport oqs\n\nwith oqs.KeyEncapsulation(\"ML-KEM-768\") as receiver, oqs.KeyEncapsulation(\"ML-KEM-768\") as sender:\n    public_key = receiver.generate_keypair()\n    ciphertext, shared_secret_sender = sender.encap_secret(public_key)\n    shared_secret_receiver = receiver.decap_secret(ciphertext)\n\n    assert shared_secret_sender == shared_secret_receiver\n    print(f\"ML-KEM-768 OK: pk={len(public_key)}B, ct={len(ciphertext)}B, secret={len(shared_secret_sender)}B\")",
      "NIST FIPS 203標準の耐量子鍵カプセル化（ML-KEM-768）で鍵生成・カプセル化・復元を行い、共有鍵一致と鍵サイズを確認します。",
      "Runs NIST FIPS 203 ML-KEM-768 keygen, encapsulation, and decapsulation via liboqs-python and checks shared secret equality."
    ],
    "edge-ai-tinyml": [
      "python",
      "import numpy as np, tensorflow as tf\n\nmodel = tf.keras.Sequential([tf.keras.layers.Input((16,)), tf.keras.layers.Dense(32, activation=\"relu\"), tf.keras.layers.Dense(4)])\n\ndef rep_dataset():\n    for _ in range(50):\n        yield [np.random.randn(1, 16).astype(np.float32)]\n\nconverter = tf.lite.TFLiteConverter.from_keras_model(model)\nconverter.optimizations = [tf.lite.Optimize.DEFAULT]\nconverter.representative_dataset = rep_dataset\nconverter.target_spec.supported_ops = [tf.lite.OpsSet.TFLITE_BUILTINS_INT8]\ntflite_int8 = converter.convert()\nprint(f\"TinyML INT8 flatbuffer size: {len(tflite_int8):,} bytes\")",
      "代表データセットによるキャリブレーションでKerasモデルを完全INT8量子化TFLiteへ変換し、マイコン向けサイズを確認する実装です。",
      "Converts a Keras model to a full-integer INT8 TensorFlow Lite flatbuffer for microcontroller TinyML deployment."
    ],
    "robotics-ros": [
      "python",
      "import rclpy\nfrom rclpy.node import Node\nfrom geometry_msgs.msg import Twist\n\nclass VelocityPublisher(Node):\n    def __init__(self) -> None:\n        super().__init__(\"velocity_publisher\")\n        self.pub = self.create_publisher(Twist, \"/cmd_vel\", 10)\n        self.create_timer(0.1, self.tick)  # 10 Hz control loop\n\n    def tick(self) -> None:\n        msg = Twist()\n        msg.linear.x = 0.25   # Forward 0.25 m/s\n        msg.angular.z = 0.10  # Gentle turn rad/s\n        self.pub.publish(msg)",
      "ROS 2（rclpy）で/cmd_velトピックへ10Hz周期で並進・角速度コマンド（Twist）を配信するロボット制御ノードの基本実装です。",
      "Minimal ROS 2 rclpy node publishing geometry_msgs/Twist velocity commands to /cmd_vel at 10 Hz."
    ],
    "ipfs-distributed-storage": [
      "bash",
      "# Add content to IPFS using CIDv1, pin it locally, and retrieve by content hash\necho \"Content-addressed immutable payload\" > payload.txt\nCID=$(ipfs add --cid-version=1 --quieter payload.txt)\necho \"Stored CID: $CID\"\n\nipfs pin ls --type=recursive | grep \"$CID\"\nipfs cat \"$CID\"",
      "IPFS CLI（Kubo）でファイル内容の暗号ハッシュからCIDv1を生成して登録し、場所ではなく内容識別子（CID）で取得・ピン確認する手順です。",
      "Adds a file to IPFS with CIDv1, verifies its recursive pin, and retrieves it by cryptographic content identifier."
    ],
    "earned-value-management": [
      "python",
      "# Earned Value Management (EVM) health metrics\nBAC = 10_000_000  # Budget at Completion (JPY)\nPV  = 5_000_000   # Planned Value at reporting date\nEV  = 4_200_000   # Earned Value (completed work value)\nAC  = 4_800_000   # Actual Cost spent\n\nCV, SV = EV - AC, EV - PV\nCPI, SPI = EV / AC, EV / PV\nEAC = BAC / CPI   # Forecast total cost at current cost efficiency\n\nprint(f\"CV={CV:+,} JPY, SV={SV:+,} JPY\")\nprint(f\"CPI={CPI:.3f} (<1 over budget), SPI={SPI:.3f} (<1 behind schedule)\")\nprint(f\"Forecast EAC={EAC:,.0f} JPY (Variance at Completion={BAC - EAC:+,.0f} JPY)\")",
      "PV・EV・ACからコスト差異（CV）・スケジュール差異（SV）・CPI/SPI・完成時総コスト予測（EAC）を一括計算するEVMスクリプトです。",
      "Calculates EVM metrics (CV, SV, CPI, SPI, EAC, VAC) in Python to diagnose budget and schedule variance."
    ],
    "pert-cpm": [
      "python",
      "import math\n\n# PERT 3-point estimates: (Optimistic, Most Likely, Pessimistic) in days\ntasks = {\n    \"A_Design\": (2, 4, 9),\n    \"B_API\":    (4, 6, 11),\n    \"C_UI\":     (3, 5, 7),\n    \"D_Test\":   (2, 3, 7),\n}\ndeps = {\"A_Design\": [], \"B_API\": [\"A_Design\"], \"C_UI\": [\"A_Design\"], \"D_Test\": [\"B_API\", \"C_UI\"]}\n\nexp = {k: (o + 4 * m + p) / 6 for k, (o, m, p) in tasks.items()}\nvar = {k: ((p - o) / 6) ** 2 for k, (o, m, p) in tasks.items()}\n\nef: dict[str, float] = {}\nfor t in [\"A_Design\", \"B_API\", \"C_UI\", \"D_Test\"]:\n    es = max((ef[d] for d in deps[t]), default=0.0)\n    ef[t] = es + exp[t]\n\ncrit_path = [\"A_Design\", \"B_API\", \"D_Test\"]\nprint(f\"Project duration (Critical Path): {ef['D_Test']:.2f}d +/- {math.sqrt(sum(var[k] for k in crit_path)):.2f}d (1 sigma)\")",
      "3点見積もりからPERT期待日数(O+4M+P)/6と分散を求め、依存グラフのフォワードパスでクリティカルパス所要日数と標準偏差を算出します。",
      "Computes PERT expected task durations, variances, and forward-pass critical path duration with standard deviation."
    ],
    "lead-time-vs-cycle-time": [
      "sql",
      "SELECT\n  DATE_TRUNC('week', completed_at)::date AS week,\n  COUNT(*) AS throughput,\n  ROUND(PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY EXTRACT(EPOCH FROM (completed_at - created_at)) / 3600)::numeric, 1) AS lead_time_p50_hrs,\n  ROUND(PERCENTILE_CONT(0.85) WITHIN GROUP (ORDER BY EXTRACT(EPOCH FROM (completed_at - started_at)) / 3600)::numeric, 1) AS cycle_time_p85_hrs\nFROM issues\nWHERE completed_at IS NOT NULL\nGROUP BY 1\nORDER BY 1 DESC;",
      "起票→完了のリードタイム中央値（p50）と着手→完了のサイクルタイム85パーセンタイル（p85）を週次で集計するPostgreSQLクエリです。",
      "PostgreSQL query computing weekly throughput, p50 Lead Time (created->done), and p85 Cycle Time (started->done)."
    ],
    "documentation-as-code": [
      "yaml",
      "# .github/workflows/docs.yml — lint Markdown & deploy MkDocs on every merge to main\nname: Docs-as-Code CI\non:\n  push:\n    branches: [main]\n    paths: [\"docs/**\", \"mkdocs.yml\"]\njobs:\n  build-and-deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npx --yes markdownlint-cli2 \"docs/**/*.md\"\n      - uses: actions/setup-python@v5\n        with: { python-version: \"3.12\" }\n      - run: pip install mkdocs-material && mkdocs build --strict",
      "ドキュメントをコードと同じGitリポジトリで管理し、PR/マージ時にMarkdown構文検査とmkdocs --strictビルドを自動化するGitHub Actions設定です。",
      "GitHub Actions workflow linting Markdown and running strict MkDocs builds whenever docs change."
    ],
    "npv-irr": [
      "python",
      "# Initial capex -10M JPY, followed by 4 years of net cash inflows\ncash_flows = [-10_000_000, 3_200_000, 3_600_000, 4_000_000, 4_200_000]\ndiscount_rate = 0.08\n\ndef npv(rate: float, cfs: list[float]) -> float:\n    return sum(cf / ((1.0 + rate) ** t) for t, cf in enumerate(cfs))\n\n# Bisection search for IRR where NPV(irr) == 0\nlo, hi = 0.0, 1.0\nfor _ in range(60):\n    mid = (lo + hi) / 2\n    if npv(mid, cash_flows) > 0: lo = mid\n    else: hi = mid\n\nprint(f\"NPV @ {discount_rate:.0%} = {npv(discount_rate, cash_flows):+,.0f} JPY | IRR = {(lo + hi)/2:.2%}\")",
      "IT投資キャッシュフローに対し割引率8%での正味現在価値（NPV）と二分探索による内部収益率（IRR）を算出するPython計算例です。",
      "Computes Net Present Value (NPV) at an 8% hurdle rate and solves for Internal Rate of Return (IRR) via bisection."
    ],
    "roi": [
      "python",
      "# 3-year automation investment ROI & Payback Period calculation\ninitial_cost = 6_000_000\nannual_ops_cost = 800_000\nannual_savings = 3_800_000\nyears = 3\n\ntotal_cost = initial_cost + annual_ops_cost * years\ntotal_benefit = annual_savings * years\nnet_profit = total_benefit - total_cost\nroi_pct = (net_profit / total_cost) * 100\npayback_years = initial_cost / (annual_savings - annual_ops_cost)\n\nprint(f\"3Y Net Profit={net_profit:,} JPY | ROI={roi_pct:.1f}% | Payback={payback_years:.2f} years\")",
      "初期構築費・年間運用費・年間削減効果から3年間総コスト・純利益・ROI（%）および投資回収期間を定量評価する計算コードです。",
      "Calculates 3-year total cost, net profit, ROI percentage, and simple payback period for an IT automation project."
    ],
    "break-even-point": [
      "python",
      "fixed_cost_monthly = 4_500_000  # Infra + engineering salaries (JPY)\nprice_per_seat = 3_000          # Monthly SaaS seat price\nvariable_cost_per_seat = 500    # Payment fees + per-user compute\n\ncontribution_margin = price_per_seat - variable_cost_per_seat\nbep_seats = fixed_cost_monthly / contribution_margin\nbep_revenue = bep_seats * price_per_seat\n\nprint(f\"Contribution margin/seat = {contribution_margin:,} JPY\")\nprint(f\"Break-Even Point = {bep_seats:,.0f} seats ({bep_revenue:,.0f} JPY/month)\")",
      "固定費・単価・変動費から限界利益と損益分岐点（必要契約席数・月商）を算出するSaaS採算シミュレーションです。",
      "Computes SaaS per-seat contribution margin and monthly Break-Even Point in both seats and revenue."
    ],
    "saas-metrics": [
      "sql",
      "WITH monthly AS (\n  SELECT\n    DATE_TRUNC('month', billing_month)::date AS m,\n    SUM(mrr_yen) AS mrr,\n    COUNT(DISTINCT account_id) AS active_accounts,\n    SUM(CASE WHEN status = 'churned' THEN mrr_yen ELSE 0 END) AS churned_mrr,\n    SUM(CASE WHEN status = 'expansion' THEN mrr_yen ELSE 0 END) AS expansion_mrr\n  FROM subscription_snapshots\n  GROUP BY 1\n)\nSELECT\n  m,\n  mrr,\n  mrr * 12 AS arr,\n  ROUND(100.0 * (mrr - churned_mrr + expansion_mrr) / NULLIF(mrr, 0), 2) AS nrr_pct,\n  ROUND(100.0 * churned_mrr / NULLIF(mrr, 0), 2) AS gross_mrr_churn_pct\nFROM monthly\nORDER BY m DESC;",
      "月次サブスクリプションスナップショットからMRR・ARR・純売上継続率（NRR）・MRRチャーン率を一括集計するSQLです。",
      "PostgreSQL query deriving monthly MRR, ARR, Net Revenue Retention (NRR %), and gross MRR churn %."
    ],
    "unit-economics-cac-ltv": [
      "python",
      "sales_marketing_spend = 6_000_000  # Monthly S&M spend (JPY)\nnew_customers = 120\narpu_monthly = 15_000\ngross_margin = 0.80\nmonthly_churn = 0.03\n\ncac = sales_marketing_spend / new_customers\nltv = (arpu_monthly * gross_margin) / monthly_churn\nltv_cac_ratio = ltv / cac\ncac_payback_months = cac / (arpu_monthly * gross_margin)\n\nprint(f\"CAC={cac:,.0f} JPY | LTV={ltv:,.0f} JPY | LTV:CAC={ltv_cac_ratio:.1f}x | Payback={cac_payback_months:.1f} mo\")",
      "マーケティング費・新規獲得数・ARPU・粗利率・月次チャーン率からCAC・LTV・LTV:CAC比率・CAC回収月数を算出します。",
      "Computes SaaS unit economics: CAC, gross-margin-adjusted LTV, LTV:CAC ratio, and CAC payback months."
    ]
  });
})();
