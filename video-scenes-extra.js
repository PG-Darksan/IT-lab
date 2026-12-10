(function () {
  "use strict";

  var S = window.ITVideoScenes;
  if (!S) return;

  var C = S.COLORS;
  var FONT_SANS = S.FONT_SANS;
  var FONT_MONO = S.FONT_MONO;
  var clamp01 = S.clamp01;
  var lerp = S.lerp;
  var easeOutCubic = S.easeOutCubic;
  var segP = S.segP;
  var L = S.L;
  var hexToRgba = S.hexToRgba;
  var roundRect = S.roundRect;
  var drawWrappedText = S.drawWrappedText;
  var drawBadge = S.drawBadge;
  var drawCard = S.drawCard;
  var drawArrow = S.drawArrow;
  var drawCircleNode = S.drawCircleNode;
  var drawDbCylinder = S.drawDbCylinder;

  // 21. Raft Consensus
  S.register("raft-consensus", function (ctx, W, H, s, p, t, lang) {
    var nodes = [
      { id: "N1", x: 480, y: 158 },
      { id: "N2", x: 730, y: 248 },
      { id: "N3", x: 650, y: 428 },
      { id: "N4", x: 310, y: 428 },
      { id: "N5", x: 230, y: 248 }
    ];

    // Draw messages between N1 and followers
    for (var i = 1; i < nodes.length; i++) {
      var nb = nodes[i];
      if (s === 0) {
        drawArrow(ctx, nodes[0].x, nodes[0].y + 24, nb.x, nb.y - 24, {
          color: C.amber,
          progress: easeOutCubic(p),
          packet: (t * 0.8 + i * 0.15) % 1,
          label: i === 1 ? "RequestVote" : ""
        });
      } else if (s === 1) {
        if (i <= 3) {
          drawArrow(ctx, nb.x, nb.y - 24, nodes[0].x, nodes[0].y + 24, {
            color: C.emerald,
            progress: easeOutCubic(p),
            packet: (t * 0.9) % 1,
            label: i === 1 ? "Vote ✓" : ""
          });
        }
      } else if (s === 2) {
        drawArrow(ctx, nodes[0].x, nodes[0].y + 26, nb.x, nb.y - 24, {
          color: C.sky,
          progress: easeOutCubic(p),
          packet: (t * 0.9) % 1,
          label: i === 1 ? "AppendEntries [x=7]" : ""
        });
      } else {
        drawArrow(ctx, nb.x, nb.y - 24, nodes[0].x, nodes[0].y + 26, {
          color: C.emerald,
          dashed: true,
          packet: (t * 0.85) % 1,
          label: i === 2 ? "ACK (Quorum 5/5)" : ""
        });
      }
    }

    for (var ni = 0; ni < nodes.length; ni++) {
      var nd = nodes[ni];
      var role = ni === 0
        ? (s === 0 ? "Candidate" : "LEADER ★")
        : "Follower";
      var col = ni === 0
        ? (s === 0 ? C.amber : C.emerald)
        : (s === 3 ? C.emerald : C.sky);
      var sub = s >= 2 ? (s === 3 ? "log:[x=7] ✓" : "log:[x=7]") : role;
      drawCircleNode(ctx, nd.x, nd.y, 40, nd.id, {
        accent: col,
        active: ni === 0 || s === 3,
        sub: sub,
        subColor: col,
        font: "800 17px " + FONT_MONO
      });
    }

    var badgeText = s === 0
      ? L(lang, "Term 2: N1がタイムアウトして立候補", "Term 2: N1 times out and requests votes")
      : (s === 1
        ? L(lang, "過半数（3/5票）獲得 → N1がリーダー確立", "Majority (3/5 votes) → N1 elected Leader")
        : (s === 2
          ? L(lang, "リーダーがログ [x=7] を全フォロワーへ複製", "Leader replicates log [x=7] to followers")
          : L(lang, "過半数ACKでコミット確定 → 全ノード状態一致", "Committed on majority ACK → Consistent State")));
    drawBadge(ctx, badgeText, W / 2, 492, s === 3 ? C.emerald : C.sky, {
      align: "center",
      vCenter: true,
      solid: s === 3 || s === 1,
      height: 28
    });
  });

  // 22. LSM-Tree
  S.register("lsm-tree", function (ctx, W, H, s, p, t, lang) {
    // Write path top-left
    drawCard(ctx, 48, 108, 178, 92, {
      accent: C.sky,
      active: s === 0,
      topBar: true,
      title: "Write: PUT(k,v)",
      subtitle: L(lang, "高頻度ランダム書込", "High-rate writes"),
      center: true
    });

    // RAM: MemTable (top center)
    drawCard(ctx, 290, 96, 260, 126, {
      accent: C.emerald,
      active: s <= 1,
      topBar: true,
      radius: 14,
      title: "MemTable (RAM)",
      subtitle: "Sorted Tree: k1=10, k4=99\n" + (s === 1 ? L(lang, "満杯 → 順次フラッシュ!", "Full → Flushing!") : L(lang, "メモリへ高速追記", "Fast in-memory insert")),
      subFont: "600 12px " + FONT_MONO,
      center: true
    });

    // WAL (top right)
    drawCard(ctx, 614, 108, 286, 102, {
      accent: C.teal,
      active: s === 0,
      topBar: true,
      title: "WAL (Append-Only Disk)",
      subtitle: L(lang, "障害耐性のための順次ログ", "Crash-safe sequential log"),
      center: true
    });

    // Disk Levels (L0 -> L1 -> L2) bottom
    drawCard(ctx, 48, 268, 852, 224, {
      accent: C.indigo,
      active: s >= 1,
      fill: C.surfaceDark,
      radius: 16
    });
    drawBadge(ctx, "DISK STORAGE (Immutable SSTables)", 68, 290, C.indigo, { height: 22 });

    // L0 SSTables
    for (var l0 = 0; l0 < 3; l0++) {
      drawCard(ctx, 76 + l0 * 144, 326, 130, 56, {
        accent: s === 1 ? C.emerald : C.amber,
        active: s === 1 || s === 2,
        title: "L0 SST-" + (l0 + 1),
        subtitle: s === 3 ? "Bloom ✓" : "k1..k9",
        titleFont: "700 12.5px " + FONT_MONO,
        subFont: "600 11px " + FONT_MONO,
        center: true,
        radius: 8
      });
    }
    // L1 & L2 Compacted SSTables
    drawCard(ctx, 76, 412, 380, 58, {
      accent: C.emerald,
      active: s === 2 || s === 3,
      title: "L1 Compacted SSTables (Sorted, Deduped)",
      subtitle: L(lang, "重複キー・削除マークを統合済み", "Merged & tombstones removed"),
      titleFont: "700 12.5px " + FONT_MONO,
      center: true,
      radius: 8
    });
    drawCard(ctx, 514, 326, 362, 144, {
      accent: s === 3 ? C.sky : C.violet,
      active: s >= 2,
      topBar: true,
      title: s === 3 ? L(lang, "読取り最適化: ブルームフィルタ", "Fast Reads: Bloom Filter") : L(lang, "コンパクション（バックグラウンド）", "Background Compaction"),
      subtitle: s === 3
        ? L(lang, "存在しないSSTableを即スキップして\nディスク読取り回数を削減", "Skips SSTables without target key\nminimizing disk seeks")
        : L(lang, "複数SSTableをマージソートして\n検索効率と容量を最適化", "Merge-sorts SSTables across levels\nto reclaim space & speed reads"),
      center: true
    });

    if (s === 0) {
      drawArrow(ctx, 230, 152, 286, 152, { color: C.emerald, packet: (t * 0.9) % 1 });
      drawArrow(ctx, 554, 152, 610, 152, { color: C.teal, packet: (t * 0.9) % 1 });
    } else if (s === 1) {
      drawArrow(ctx, 370, 224, 210, 322, { color: C.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "Sequential Flush" });
    } else if (s === 2) {
      drawArrow(ctx, 250, 384, 250, 410, { color: C.amber, packet: (t * 0.95) % 1, label: "Merge" });
    }
  });

  // 23. AWS IAM Policy Evaluation
  S.register("aws-iam-policy-evaluation", function (ctx, W, H, s, p, t, lang) {
    var stages = [
      { x: 56, title: L(lang, "1. 初期状態", "1. Default"), sub: "Implicit Deny", col: C.textMuted },
      { x: 274, title: L(lang, "2. 明示的拒否?", "2. Explicit Deny?"), sub: "Any Policy Deny", col: C.rose },
      { x: 492, title: L(lang, "3. SCP / Boundary", "3. Guardrails"), sub: "Org Ceiling Check", col: C.amber },
      { x: 710, title: L(lang, "4. 明示的許可?", "4. Explicit Allow?"), sub: "Identity / Resource", col: C.emerald }
    ];

    for (var i = 0; i < stages.length; i++) {
      var st = stages[i];
      var isNow = s === i;
      var isDone = i < s;
      drawCard(ctx, st.x, 140, 192, 134, {
        accent: st.col,
        active: isNow,
        topBar: true,
        title: st.title,
        subtitle: st.sub,
        center: true,
        radius: 12
      });
      if (i < stages.length - 1) {
        drawArrow(ctx, st.x + 196, 207, stages[i + 1].x - 6, 207, {
          color: isDone ? C.sky : C.borderStrong,
          packet: isNow ? ((t * 0.9) % 1) : -1,
          label: i === 1 ? "No" : (i === 2 ? "Pass" : "")
        });
      }
    }

    // Bottom outcome boxes
    var denyActive = s === 0 || s === 1;
    var allowActive = s === 3 && p > 0.45;
    drawCard(ctx, 148, 358, 300, 108, {
      accent: C.rose,
      active: denyActive,
      topBar: denyActive,
      title: "DENY ✕",
      subtitle: s === 1 ? L(lang, "Explicit Deny は常に最優先で即拒否！", "Explicit Deny overrides EVERY Allow!") : L(lang, "許可が1つも無ければ暗黙的拒否", "Default Deny if no Allow matches"),
      titleFont: "800 20px " + FONT_MONO,
      center: true
    });
    drawCard(ctx, 512, 358, 300, 108, {
      accent: C.emerald,
      active: allowActive,
      topBar: allowActive,
      title: "ALLOW ✓",
      subtitle: L(lang, "全ガードレール通過＋明示的Allowで実行許可", "All guardrails pass + Explicit Allow"),
      titleFont: "800 20px " + FONT_MONO,
      center: true
    });

    if (s === 1) {
      drawArrow(ctx, 370, 278, 310, 354, { color: C.rose, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "YES → DENY!" });
    } else if (s === 3) {
      drawArrow(ctx, 806, 278, 680, 354, { color: C.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "YES → ALLOW!" });
    }
  });

  // 24. Multi-Region Active-Active
  S.register("multi-region-active-active", function (ctx, W, H, s, p, t, lang) {
    // Global Routing (top center)
    drawCard(ctx, 336, 94, 288, 76, {
      accent: C.sky,
      active: true,
      topBar: true,
      title: "Global DNS / Anycast Routing",
      subtitle: s >= 2 ? L(lang, "ヘルスチェック異常検知 → 自動切替", "Health Check: Tokyo Unhealthy → Reroute") : L(lang, "最寄りリージョンへ低遅延ルーティング", "Latency-based global routing"),
      center: true
    });

    var tokyoDown = s >= 2;
    // Region A: Tokyo (left)
    drawCard(ctx, 70, 240, 340, 224, {
      accent: tokyoDown ? C.rose : C.emerald,
      active: !tokyoDown || s === 2,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, tokyoDown ? "ap-northeast-1 (OUTAGE ✗)" : "ap-northeast-1 (Tokyo ACTIVE)", 240, 266, tokyoDown ? C.rose : C.emerald, {
      align: "center",
      vCenter: true,
      solid: true,
      height: 24
    });
    drawCard(ctx, 98, 298, 284, 56, { accent: tokyoDown ? C.rose : C.sky, active: !tokyoDown, title: "App Cluster (Tokyo)", center: true });
    drawDbCylinder(ctx, 162, 374, 156, 74, "Global DB\n(Read/Write)", { accent: tokyoDown ? C.rose : C.emerald, active: !tokyoDown });

    // Region B: Virginia (right)
    drawCard(ctx, 550, 240, 340, 224, {
      accent: C.emerald,
      active: true,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, s === 3 ? "us-east-1 (100% TRAFFIC ✓)" : "us-east-1 (Virginia ACTIVE)", 720, 266, C.emerald, {
      align: "center",
      vCenter: true,
      solid: true,
      height: 24
    });
    drawCard(ctx, 578, 298, 284, 56, { accent: C.sky, active: true, title: "App Cluster (Virginia)", center: true });
    drawDbCylinder(ctx, 642, 374, 156, 74, "Global DB\n(Read/Write)", { accent: C.emerald, active: true });

    // Traffic routing arrows
    if (!tokyoDown) {
      drawArrow(ctx, 410, 174, 248, 236, { color: C.sky, packet: (t * 0.85) % 1, label: "JP Users" });
      drawArrow(ctx, 550, 174, 712, 236, { color: C.sky, packet: (t * 0.85 + 0.3) % 1, label: "US Users" });
    } else {
      drawArrow(ctx, 410, 174, 248, 236, { color: C.rose, dashed: true, label: "Cut off ✕" });
      drawArrow(ctx, 520, 174, 712, 236, { color: C.emerald, width: 3.6, packet: (t * 1.1) % 1, label: s === 3 ? "All Users (RTO ≈ 0)" : "Failover →" });
    }

    // Bi-directional DB replication
    if (s === 1) {
      drawArrow(ctx, 326, 404, 636, 404, { color: C.teal, packet: (t * 0.7) % 1, label: "Bi-Directional Sync" });
      drawArrow(ctx, 636, 430, 326, 430, { color: C.teal, packet: (t * 0.7 + 0.5) % 1 });
    }
  });

  // 25. Kubernetes Controller Loop (Reconciliation)
  S.register("k8s-controller-loop", function (ctx, W, H, s, p, t, lang) {
    // Desired Spec (left)
    drawCard(ctx, 48, 128, 234, 156, {
      accent: C.sky,
      active: s === 0,
      topBar: true,
      title: "Desired State (Spec)",
      subtitle: "kind: Deployment\nreplicas: 3",
      subFont: "700 14px " + FONT_MONO,
      center: true
    });

    // Center Control Loop Diagram (Observe -> Diff -> Act)
    var cx = 480, cy = 286, rad = 112;
    ctx.save();
    ctx.strokeStyle = hexToRgba(C.sky, 0.35);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.stroke();
    // Rotating arc indicator
    var rot = t * 1.8;
    ctx.strokeStyle = C.sky;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, rad, rot, rot + 1.2);
    ctx.stroke();
    ctx.restore();

    drawBadge(ctx, "1. Observe", cx, cy - rad, C.sky, { align: "center", vCenter: true, solid: s === 1, height: 28 });
    drawBadge(ctx, "2. Diff", cx + rad, cy + 28, C.amber, { align: "center", vCenter: true, solid: s === 1 || s === 3, height: 28 });
    drawBadge(ctx, "3. Act", cx - rad, cy + 28, C.emerald, { align: "center", vCenter: true, solid: s === 2 || s === 3, height: 28 });

    drawWrappedText(ctx, s === 1 ? "Spec(3) ≠ Now(2)" : (s === 2 ? "+ Create Pod #3" : (s === 3 ? "Crash → Auto-Heal!" : "Reconcile Loop")), cx, cy, 170, 20, {
      font: "800 14px " + FONT_MONO,
      color: s === 1 || s === 3 ? C.amber : C.emerald,
      align: "center",
      vCenter: true
    });

    // Cluster Actual Status (right): 3 Pod slots
    drawCard(ctx, 668, 108, 244, 362, {
      accent: s === 2 ? C.emerald : C.indigo,
      active: s >= 1,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, "Cluster Status (Pods)", 790, 134, C.indigo, { align: "center", vCenter: true, height: 22 });

    var podStates = [
      { name: "Pod #1", ok: true },
      { name: "Pod #2", ok: !(s === 3 && p < 0.45), crashed: s === 3 && p < 0.45 },
      { name: "Pod #3", ok: s >= 2 && (s > 2 || p > 0.4), missing: s === 1 || (s === 2 && p <= 0.4) }
    ];
    for (var pi = 0; pi < 3; pi++) {
      var pd = podStates[pi];
      var py = 166 + pi * 94;
      var pCol = pd.crashed ? C.rose : (pd.missing ? C.amber : C.emerald);
      var statusText = pd.crashed ? "CrashLoop ✗" : (pd.missing ? "MISSING (Need +1)" : (s === 3 && pi === 1 ? "New Pod #2b ✓" : "Running ✓"));
      drawCard(ctx, 692, py, 196, 74, {
        accent: pCol,
        active: !pd.ok || (s === 2 && pi === 2) || (s === 3 && pi === 1),
        title: pd.name,
        subtitle: statusText,
        titleFont: "700 14px " + FONT_MONO,
        subFont: "600 11.5px " + FONT_MONO,
        center: true
      });
    }

    drawCard(ctx, 48, 326, 234, 144, {
      accent: C.emerald,
      active: false,
      title: "etcd",
      subtitle: L(lang, "クラスタの真実を保存\nSpec / Status 監視", "Stores Spec & Status"),
      center: true
    });
  });

  // 26. Service Mesh mTLS
  S.register("service-mesh-mtls", function (ctx, W, H, s, p, t, lang) {
    // Control Plane CA at top
    drawCard(ctx, 316, 88, 328, 86, {
      accent: C.amber,
      active: s === 1,
      topBar: true,
      title: "Control Plane (Istio CA)",
      subtitle: "SPIFFE X.509 " + L(lang, "短命証明書を自動発行・更新", "Short-lived Cert Rotation"),
      center: true
    });

    // Pod A (left)
    drawCard(ctx, 48, 224, 344, 240, { accent: C.sky, active: true, topBar: true, radius: 16 });
    drawBadge(ctx, "Pod A", 68, 246, C.sky, { height: 22 });
    drawCard(ctx, 68, 286, 140, 144, { accent: C.borderStrong, title: "Service A", subtitle: "HTTP\n(Plaintext)", center: true });
    drawCard(ctx, 228, 286, 144, 144, {
      accent: C.emerald,
      active: s >= 1,
      title: "Envoy Sidecar",
      subtitle: s >= 1 ? "Cert: spiffe://a\n🔒 mTLS" : "Proxy",
      subFont: "600 11px " + FONT_MONO,
      center: true
    });

    // Pod B (right)
    drawCard(ctx, 568, 224, 344, 240, { accent: C.violet, active: true, topBar: true, radius: 16 });
    drawBadge(ctx, "Pod B", 588, 246, C.violet, { height: 22 });
    drawCard(ctx, 588, 286, 144, 144, {
      accent: C.emerald,
      active: s >= 1,
      title: "Envoy Sidecar",
      subtitle: s >= 1 ? "Cert: spiffe://b\n🔒 mTLS" : "Proxy",
      subFont: "600 11px " + FONT_MONO,
      center: true
    });
    drawCard(ctx, 752, 286, 140, 144, { accent: C.borderStrong, title: "Service B", subtitle: "HTTP\n(Plaintext)", center: true });

    // Localhost arrows inside pods
    drawArrow(ctx, 210, 358, 226, 358, { color: C.sky, width: 2 });
    drawArrow(ctx, 734, 358, 750, 358, { color: C.violet, width: 2 });

    // CA -> Sidecars cert delivery
    if (s === 1) {
      drawArrow(ctx, 410, 178, 304, 282, { color: C.amber, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "Cert A" });
      drawArrow(ctx, 550, 178, 656, 282, { color: C.amber, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "Cert B" });
    }

    // mTLS Tunnel between Sidecars
    if (s >= 2) {
      roundRect(ctx, 378, 330, 204, 56, 28);
      ctx.fillStyle = hexToRgba(C.emerald, 0.2);
      ctx.fill();
      ctx.strokeStyle = C.emerald;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      drawArrow(ctx, 386, 358, 574, 358, {
        color: C.emerald,
        packet: (t * 0.95) % 1,
        label: s === 2 ? "Mutual Verify ✓" : "🔒 mTLS Tunnel",
        labelDy: -36
      });
    }
  });

  // 27. CQRS
  S.register("cqrs", function (ctx, W, H, s, p, t, lang) {
    // Client (left)
    drawCard(ctx, 46, 218, 148, 134, { accent: C.sky, active: true, topBar: true, title: L(lang, "クライアント", "Client"), subtitle: "UI / API", center: true });

    // Top Path: Command -> Write Model -> Write DB
    drawCard(ctx, 266, 108, 232, 118, {
      accent: C.amber,
      active: s === 0 || s === 1,
      topBar: true,
      title: "Command Service",
      subtitle: L(lang, "更新専用・厳格な検証", "Writes & Business Rules"),
      center: true
    });
    drawDbCylinder(ctx, 578, 104, 168, 124, "Write DB\n(Normalized)", { accent: C.amber, active: s === 1 });

    // Bottom Path: Query -> Read Model <- Read DB
    drawCard(ctx, 266, 344, 232, 118, {
      accent: C.emerald,
      active: s === 0 || s === 3,
      topBar: true,
      title: "Query Service",
      subtitle: L(lang, "参照専用・高速スケール", "Fast Scalable Reads"),
      center: true
    });
    drawDbCylinder(ctx, 578, 340, 168, 124, "Read DB\n(View / Cache)", { accent: C.emerald, active: s >= 2 });

    // Async Event Projection (right)
    drawCard(ctx, 774, 214, 144, 136, {
      accent: C.violet,
      active: s === 2,
      topBar: true,
      title: "Event\nProjector",
      subtitle: L(lang, "非同期同期", "Async Sync"),
      center: true
    });

    // Arrows
    drawArrow(ctx, 198, 250, 262, 174, { color: C.amber, packet: s <= 1 ? ((t * 0.9) % 1) : -1, label: "Command" });
    drawArrow(ctx, 502, 168, 574, 168, { color: C.amber, packet: s === 1 ? ((t * 0.9) % 1) : -1 });

    if (s >= 2) {
      drawArrow(ctx, 748, 172, 828, 210, { color: C.violet, progress: s === 2 ? easeOutCubic(p) : 1, packet: (t * 0.85) % 1 });
      drawArrow(ctx, 828, 354, 748, 396, { color: C.violet, progress: s === 2 ? easeOutCubic(p) : 1, packet: (t * 0.85 + 0.4) % 1, label: "Project" });
    }
    drawArrow(ctx, 574, 404, 502, 404, { color: C.emerald, packet: s === 3 ? ((t * 0.95) % 1) : -1 });
    drawArrow(ctx, 262, 392, 198, 318, { color: C.emerald, packet: s === 3 ? ((t * 0.95) % 1) : -1, label: "Fast Query" });
  });

  // 28. Saga Pattern
  S.register("saga-pattern", function (ctx, W, H, s, p, t, lang) {
    var services = [
      { x: 66, name: L(lang, "1. 注文サービス", "1. Order"), ok: "Order Created", comp: "Cancel Order ↩" },
      { x: 368, name: L(lang, "2. 決済サービス", "2. Payment"), ok: "Charged ¥5,000", comp: "Refund ¥5,000 ↩" },
      { x: 670, name: L(lang, "3. 在庫サービス", "3. Inventory"), ok: "Reserve Stock", comp: "OUT OF STOCK ✗" }
    ];

    for (var i = 0; i < 3; i++) {
      var sv = services[i];
      var col = C.sky;
      var sub = sv.ok;
      if (s === 0) {
        col = i < 2 ? C.emerald : C.sky;
      } else if (s === 1) {
        col = i === 2 ? C.rose : C.emerald;
        if (i === 2) sub = sv.comp;
      } else if (s === 2) {
        col = i === 2 ? C.rose : C.amber;
        sub = sv.comp;
      } else {
        col = i === 2 ? C.rose : C.emerald;
        sub = i === 2 ? "Aborted" : L(lang, "補償完了 (整合回復) ✓", "Compensated ✓");
      }
      drawCard(ctx, sv.x, 146, 224, 152, {
        accent: col,
        active: (s === 0 && i <= 1) || (s === 1 && i === 2) || (s === 2 && i < 2) || s === 3,
        topBar: true,
        title: sv.name,
        subtitle: sub,
        center: true,
        radius: 14
      });
    }

    // Forward arrows (top lane)
    if (s <= 1) {
      drawArrow(ctx, 294, 212, 362, 212, { color: C.emerald, packet: s === 0 ? ((t * 0.9) % 1) : -1, label: "T1 ✓" });
      drawArrow(ctx, 596, 212, 664, 212, { color: s === 1 ? C.rose : C.sky, packet: (t * 0.9) % 1, label: s === 1 ? "T3 FAIL ✗" : "T2 →" });
    }

    // Backward Compensating Transaction arrows (bottom lane)
    if (s >= 2) {
      drawArrow(ctx, 666, 366, 596, 366, { color: C.amber, progress: s === 2 ? easeOutCubic(segP(p, 0, 0.5)) : 1, packet: (t * 0.9) % 1 });
      drawArrow(ctx, 480, 304, 480, 366, { color: C.amber, width: 2.2 });
      drawArrow(ctx, 476, 366, 178, 366, {
        color: C.amber,
        progress: s === 2 ? easeOutCubic(segP(p, 0.25, 1)) : 1,
        packet: (t * 0.9) % 1,
        label: L(lang, "補償トランザクション（逆順ロールバック）", "Compensating Transactions (Reverse Order)"),
        labelDy: 24
      });
      drawArrow(ctx, 178, 366, 178, 304, { color: C.amber, width: 2.2 });
    }

    drawBadge(ctx, s === 3 ? L(lang, "2PCロック不要で分散システム全体の整合性を回復", "Global consistency restored without distributed 2PC locks") : L(lang, "各サービスが独立したローカルDBトランザクションを実行", "Each service runs its own local ACID transaction"), W / 2, 468, s === 3 ? C.emerald : C.violet, {
      align: "center",
      vCenter: true,
      solid: s === 3,
      height: 28
    });
  });

  // 29. Self-Attention (Q, K, V + Attention Beams)
  S.register("self-attention", function (ctx, W, H, s, p, t, lang) {
    var tokens = lang === "ja" ? ["猫", "は", "疲れて", "それ", "が", "寝た"] : ["The", "cat", "tired", "so", "it", "slept"];
    var weights = [0.68, 0.04, 0.14, 0.05, 0.03, 0.06]; // Attention from "it"/"それ" (index 3 or 4)
    var focusIdx = lang === "ja" ? 3 : 4;

    var startX = 104, stepX = 148, topY = 128, botY = 398;

    // Draw attention curves from focus token to all tokens
    if (s >= 1) {
      var fx = startX + focusIdx * stepX;
      for (var i = 0; i < tokens.length; i++) {
        var tx = startX + i * stepX;
        var wVal = weights[i];
        var strong = i === 0 || i === 2;
        var alpha = s === 1 ? 0.45 : Math.max(0.16, wVal * 1.35);
        var lw = s === 1 ? 2 : 1.5 + wVal * 9;
        ctx.save();
        ctx.strokeStyle = strong ? hexToRgba(C.pink, alpha) : hexToRgba(C.sky, alpha * 0.8);
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(fx, topY + 34);
        ctx.bezierCurveTo(fx, 260, tx, 260, tx, botY - 34);
        ctx.stroke();
        ctx.restore();

        if (s >= 2) {
          drawBadge(ctx, Math.round(wVal * 100) + "%", (fx + tx) / 2, 266 + (i % 2) * 26, strong ? C.pink : C.textMuted, {
            align: "center",
            vCenter: true,
            solid: i === 0 && s >= 2,
            height: 20,
            font: "700 11px " + FONT_MONO
          });
        }
      }
    }

    // Top row: Query tokens
    for (var ti = 0; ti < tokens.length; ti++) {
      var x = startX + ti * stepX;
      var isF = ti === focusIdx;
      drawCard(ctx, x - 48, topY - 26, 96, 56, {
        accent: isF ? C.pink : C.sky,
        active: isF || s === 0,
        title: tokens[ti],
        subtitle: s === 0 ? "Q, K, V" : (isF ? "Query (Q)" : ""),
        titleFont: "800 16px " + FONT_SANS,
        subFont: "600 11px " + FONT_MONO,
        center: true
      });
    }

    // Bottom row: Keys / Values or Contextual Output
    for (var bi = 0; bi < tokens.length; bi++) {
      var bx = startX + bi * stepX;
      var isKeyHit = bi === 0 && s >= 2;
      drawCard(ctx, bx - 48, botY - 26, 96, 56, {
        accent: isKeyHit ? C.emerald : (s === 3 ? C.violet : C.indigo),
        active: isKeyHit || s === 3,
        title: tokens[bi],
        subtitle: s === 3 ? "Context V'" : (isKeyHit ? "Key ★ 68%" : "Key / Val"),
        titleFont: "700 15px " + FONT_SANS,
        subFont: "600 10.5px " + FONT_MONO,
        center: true
      });
    }

    drawBadge(ctx, "Attention(Q,K,V) = softmax(Q·Kᵀ / √d) · V", W / 2, 482, C.pink, {
      align: "center",
      vCenter: true,
      solid: s === 3,
      height: 30,
      font: "700 14px " + FONT_MONO
    });
  });

  // 30. Backpropagation
  S.register("backpropagation", function (ctx, W, H, s, p, t, lang) {
    var layers = [
      { x: 164, ys: [186, 286, 386], name: "Input (x)" },
      { x: 400, ys: [156, 244, 332, 420], name: "Hidden (W₁)" },
      { x: 636, ys: [216, 356], name: "Output (ŷ)" }
    ];

    var isForward = s === 0;
    var isBackward = s === 2;
    var isUpdate = s === 3;

    // Edges between layers
    for (var li = 0; li < layers.length - 1; li++) {
      var A = layers[li], B = layers[li + 1];
      for (var i = 0; i < A.ys.length; i++) {
        for (var j = 0; j < B.ys.length; j++) {
          var col = isBackward ? C.rose : (isUpdate ? C.emerald : (isForward ? C.sky : "rgba(148,163,184,0.28)"));
          ctx.strokeStyle = hexToRgba(col, isForward || isBackward || isUpdate ? 0.55 : 0.25);
          ctx.lineWidth = isUpdate ? 2.6 : 1.7;
          ctx.beginPath();
          ctx.moveTo(A.x, A.ys[i]);
          ctx.lineTo(B.x, B.ys[j]);
          ctx.stroke();

          // Signal dots moving forward or backward!
          if ((isForward || isBackward) && (i + j) % 2 === 0) {
            var prog = isForward ? ((t * 0.9 + li * 0.25) % 1) : (1 - ((t * 0.9 + li * 0.25) % 1));
            ctx.fillStyle = isBackward ? C.rose : C.sky;
            ctx.beginPath();
            ctx.arc(lerp(A.x, B.x, prog), lerp(A.ys[i], B.ys[j], prog), 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    // Nodes
    for (var l = 0; l < layers.length; l++) {
      drawBadge(ctx, layers[l].name, layers[l].x, 102, l === 2 ? C.pink : C.sky, { align: "center", vCenter: true, height: 22 });
      for (var n = 0; n < layers[l].ys.length; n++) {
        drawCircleNode(ctx, layers[l].x, layers[l].ys[n], 22, l === 0 ? "x" + (n + 1) : (l === 1 ? "h" + (n + 1) : "ŷ" + (n + 1)), {
          accent: isBackward ? C.rose : (isUpdate ? C.emerald : C.sky),
          active: true,
          font: "700 12.5px " + FONT_MONO
        });
      }
    }

    // Loss box on right
    drawCard(ctx, 738, 212, 174, 152, {
      accent: s === 1 || s === 2 ? C.rose : C.emerald,
      active: s >= 1,
      topBar: true,
      title: "Loss L(ŷ, y)",
      subtitle: s === 3 ? "Loss ↓ 0.42 → 0.18" : "Error = 0.42\n∂L/∂W ←",
      subFont: "700 13px " + FONT_MONO,
      center: true
    });

    if (s >= 1) {
      drawArrow(ctx, 662, 286, 734, 286, { color: s === 2 ? C.rose : C.amber, packet: s === 1 ? ((t * 0.9) % 1) : -1 });
    }
    if (s === 2) {
      drawArrow(ctx, 734, 456, 174, 456, {
        color: C.rose,
        progress: easeOutCubic(p),
        packet: (t * 0.95) % 1,
        label: "∂L/∂W₁ = (∂L/∂ŷ)·(∂ŷ/∂h)·(∂h/∂W₁)  [Chain Rule]",
        labelDy: -18
      });
    } else if (s === 3) {
      drawBadge(ctx, "W_new = W_old − η · (∂L / ∂W)", W / 2, 474, C.emerald, {
        align: "center",
        vCenter: true,
        solid: true,
        height: 30,
        font: "700 15px " + FONT_MONO
      });
    }
  });

  // 31. Diffusion Model (Noise Forward / Denoise Reverse)
  S.register("diffusion-model", function (ctx, W, H, s, p, t, lang) {
    var boxCount = 4;
    var boxW = 164, boxH = 164, gap = 52;
    var startX = (W - (boxCount * boxW + (boxCount - 1) * gap)) / 2;
    var topY = 170;

    // Deterministic pseudo-random noise helper
    function drawImageFrame(x, y, w, h, noiseLevel, active) {
      drawCard(ctx, x, y, w, h, {
        accent: active ? C.violet : C.borderStrong,
        active: active,
        fill: "#0b1328",
        radius: 14
      });
      // Clean target icon inside: glowing geometric mountain + sun!
      ctx.save();
      roundRect(ctx, x + 6, y + 6, w - 12, h - 12, 10);
      ctx.clip();
      var clarity = clamp01(1 - noiseLevel);
      ctx.globalAlpha = clarity;
      // Sky glow
      var sg = ctx.createLinearGradient(x, y, x, y + h);
      sg.addColorStop(0, "#1d4ed8");
      sg.addColorStop(1, "#7c3aed");
      ctx.fillStyle = sg;
      ctx.fillRect(x + 6, y + 6, w - 12, h - 12);
      // Sun
      ctx.fillStyle = C.amber;
      ctx.beginPath();
      ctx.arc(x + w * 0.7, y + h * 0.32, 18, 0, Math.PI * 2);
      ctx.fill();
      // Mountains
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.moveTo(x + 6, y + h - 6);
      ctx.lineTo(x + w * 0.36, y + h * 0.45);
      ctx.lineTo(x + w * 0.66, y + h - 6);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.moveTo(x + w * 0.42, y + h - 6);
      ctx.lineTo(x + w * 0.74, y + h * 0.52);
      ctx.lineTo(x + w - 6, y + h - 6);
      ctx.closePath();
      ctx.fill();

      // Overlay Gaussian pixel noise proportional to noiseLevel
      ctx.globalAlpha = 1;
      var grainCount = Math.floor(noiseLevel * 220);
      for (var g = 0; g < grainCount; g++) {
        var seed = (g * 9301 + 49297) % 233280;
        var rx = (seed % 100) / 100;
        var ry = ((g * 4999 + 12347) % 100) / 100;
        var shade = 90 + ((g * 37) % 155);
        ctx.fillStyle = "rgba(" + shade + "," + shade + "," + (shade + 15) + "," + (0.45 + noiseLevel * 0.5) + ")";
        ctx.fillRect(x + 8 + rx * (w - 22), y + 8 + ry * (h - 22), 6, 6);
      }
      ctx.restore();
    }

    var levels = [0.0, 0.35, 0.72, 1.0];
    var labels = ["x₀ (Clean)", "x_t1", "x_t2", "x_T (Noise)"];
    for (var i = 0; i < 4; i++) {
      var bx = startX + i * (boxW + gap);
      var activeBox = (s === 0 && i <= Math.floor(p * 3.9)) || (s === 2 && i >= 3 - Math.floor(p * 3.9)) || (s === 3 && i === 0);
      drawImageFrame(bx, topY, boxW, boxH, levels[i], activeBox);
      drawBadge(ctx, labels[i], bx + boxW / 2, topY + boxH + 22, activeBox ? C.violet : C.textMuted, {
        align: "center",
        vCenter: true,
        height: 22,
        font: "700 11.5px " + FONT_MONO
      });
    }

    // Top Forward Arrow (Add Noise)
    drawArrow(ctx, startX + 70, 134, startX + 3 * (boxW + gap) + 94, 134, {
      color: s === 0 ? C.amber : C.borderStrong,
      packet: s === 0 ? ((t * 0.75) % 1) : -1,
      label: L(lang, "順拡散：ガウスノイズ付加 (+ε)", "Forward Process: Add Gaussian Noise (+ε)"),
      labelDy: -18
    });

    // Bottom Reverse Arrow (Denoising via U-Net)
    drawArrow(ctx, startX + 3 * (boxW + gap) + 94, 412, startX + 70, 412, {
      color: s >= 1 ? C.emerald : C.borderStrong,
      width: s >= 2 ? 3.4 : 2.2,
      packet: s >= 2 ? ((t * 0.85) % 1) : -1,
      label: s === 1 ? L(lang, "U-Net / DiT がノイズ ε_θ(x_t, t) を予測学習", "Train U-Net / DiT to predict noise ε_θ(x_t, t)") : L(lang, "逆拡散：予測ノイズを段階的に除去して生成！", "Reverse Denoising: Subtract predicted noise step-by-step!"),
      labelDy: 24
    });
  });

  // 32. Bayes' Theorem (Visual Probability Space Grid)
  S.register("bayes-theorem", function (ctx, W, H, s, p, t, lang) {
    // Visual unit square on left: Fault (H: 5% shown visually exaggerated at 22% width for clarity) vs Normal (¬H: 95%)
    var sx = 76, sy = 114, sw = 420, sh = 320;
    var splitX = sx + 116; // H vs ¬H

    // Background whole space
    drawCard(ctx, sx, sy, sw, sh, { accent: C.teal, fill: C.surfaceDark, radius: 10 });

    // H region (Fault 5%)
    var fadeOther = s >= 2 ? 0.22 : 1;
    ctx.save();
    ctx.globalAlpha = fadeOther;
    ctx.fillStyle = hexToRgba(C.rose, 0.2);
    ctx.fillRect(sx + 2, sy + 2, splitX - sx - 2, sh - 4);
    ctx.fillStyle = hexToRgba(C.sky, 0.14);
    ctx.fillRect(splitX, sy + 2, sx + sw - splitX - 2, sh - 4);
    ctx.restore();

    // True Positive box inside H (90% of H)
    if (s >= 1) {
      var tpH = (sh - 4) * 0.88;
      ctx.fillStyle = hexToRgba(C.emerald, 0.55);
      ctx.fillRect(sx + 2, sy + sh - 2 - tpH, splitX - sx - 3, tpH);
      ctx.strokeStyle = C.emerald;
      ctx.lineWidth = 2.4;
      ctx.strokeRect(sx + 2, sy + sh - 2 - tpH, splitX - sx - 3, tpH);

      // False Positive box inside ¬H (10% of ¬H, but wider!)
      var fpH = (sh - 4) * 0.24;
      ctx.fillStyle = hexToRgba(C.amber, 0.45);
      ctx.fillRect(splitX + 1, sy + sh - 2 - fpH, sx + sw - splitX - 3, fpH);
      ctx.strokeStyle = C.amber;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(splitX + 1, sy + sh - 2 - fpH, sx + sw - splitX - 3, fpH);

      drawWrappedText(ctx, "TP\n4.5%", sx + 58, sy + sh - tpH / 2, 96, 20, { font: "800 15px " + FONT_MONO, color: "#ffffff", align: "center", vCenter: true });
      drawWrappedText(ctx, L(lang, "FP (偽陽性)\n9.5%", "FP (False Pos)\n9.5%"), splitX + (sx + sw - splitX) / 2, sy + sh - fpH / 2, 180, 19, { font: "800 14px " + FONT_MONO, color: "#ffffff", align: "center", vCenter: true });
    }

    drawBadge(ctx, "P(H) = 5%", sx + 58, sy - 16, C.rose, { align: "center", vCenter: true, height: 22 });
    drawBadge(ctx, "P(¬H) = 95%", splitX + 150, sy - 16, C.sky, { align: "center", vCenter: true, height: 22 });

    // Right Formula & Posterior Calculation Panel
    drawCard(ctx, 536, 114, 372, 320, { accent: C.teal, active: true, topBar: true, radius: 14 });
    drawBadge(ctx, "P(H | E) = P(E|H)·P(H) / P(E)", 722, 152, C.teal, { align: "center", vCenter: true, solid: true, height: 30, font: "700 13.5px " + FONT_MONO });

    var lines = [
      { k: L(lang, "事前確率 P(H)", "Prior P(H)"), v: "5.0%", active: s === 0 },
      { k: L(lang, "真陽性 P(H∩E)", "True Pos P(H∩E)"), v: "4.5% (5%×90%)", active: s === 1 },
      { k: L(lang, "全陽性 P(E)", "All Alerts P(E)"), v: "4.5% + 9.5% = 14%", active: s === 2 },
      { k: L(lang, "事後確率 P(H|E)", "Posterior P(H|E)"), v: "4.5 / 14 ≈ 32.1%", active: s === 3 }
    ];
    for (var li = 0; li < lines.length; li++) {
      var ly = 198 + li * 54;
      drawCard(ctx, 558, ly, 328, 44, {
        accent: li === 3 ? C.emerald : C.teal,
        active: lines[li].active,
        fill: lines[li].active ? hexToRgba(li === 3 ? C.emerald : C.teal, 0.22) : C.surfaceDark,
        radius: 8
      });
      ctx.font = "600 12.5px " + FONT_SANS;
      ctx.fillStyle = COLORS_TEXT(lines[li].active);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(lines[li].k, 572, ly + 22);
      ctx.font = "800 13px " + FONT_MONO;
      ctx.fillStyle = li === 3 ? C.emerald : C.teal;
      ctx.textAlign = "right";
      ctx.fillText(lines[li].v, 872, ly + 22);
    }

    function COLORS_TEXT(act) { return act ? "#ffffff" : C.textSub; }
  });

  // 33. Streaming Watermark & Windowing
  S.register("streaming-watermark-windowing", function (ctx, W, H, s, p, t, lang) {
    var tlX = 84, tlW = 792, tlY = 276;

    // Tumbling Window Buckets (10:00-10:05 and 10:05-10:10)
    var w1Closed = s >= 2 && (s > 2 || p > 0.55);
    drawCard(ctx, 112, 134, 344, 214, {
      accent: w1Closed ? C.emerald : C.teal,
      active: s === 1 || s === 2,
      topBar: true,
      radius: 14
    });
    drawBadge(ctx, "Window 1 [10:00 – 10:05]" + (w1Closed ? " EMIT ✓" : ""), 284, 158, w1Closed ? C.emerald : C.teal, { align: "center", vCenter: true, solid: w1Closed });

    drawCard(ctx, 496, 134, 344, 214, {
      accent: C.sky,
      active: s >= 2,
      topBar: true,
      radius: 14
    });
    drawBadge(ctx, "Window 2 [10:05 – 10:10] OPEN", 668, 158, C.sky, { align: "center", vCenter: true });

    // Event-Time Timeline axis
    drawArrow(ctx, tlX, 396, tlX + tlW, 396, { color: C.borderStrong, width: 2.4 });
    ctx.font = "700 12px " + FONT_MONO;
    ctx.fillStyle = C.textMuted;
    ctx.textAlign = "center";
    ctx.fillText("10:00", 120, 420);
    ctx.fillText("10:05", 476, 420);
    ctx.fillText("10:10", 832, 420);

    // Events (some arrive out-of-order!)
    var events = [
      { label: "10:01", x: 182, y: 236, col: C.teal },
      { label: "10:04", x: 374, y: 236, col: C.teal },
      { label: L(lang, "10:02 遅", "10:02 late"), x: 266, y: 294, col: C.amber },
      { label: "10:07", x: 618, y: 236, col: C.sky },
      { label: L(lang, "10:03 極遅", "10:03 drop"), x: 318, y: 454, col: C.rose, late: true }
    ];
    for (var ei = 0; ei < events.length; ei++) {
      var ev = events[ei];
      if (ev.late && s < 3) continue;
      drawCircleNode(ctx, ev.x, ev.y, 26, ev.label, {
        accent: ev.col,
        active: (ev.late && s === 3) || (s === 0 && ei === 2),
        font: "700 11px " + FONT_MONO
      });
    }

    // Moving Watermark Vertical Line!
    var wmX = s === 0 ? 220 : (s === 1 ? lerp(220, 440, p) : (s === 2 ? lerp(440, 520, easeOutCubic(p)) : 610));
    ctx.save();
    ctx.strokeStyle = C.amber;
    ctx.lineWidth = 3.2;
    ctx.setLineDash([8, 5]);
    ctx.beginPath();
    ctx.moveTo(wmX, 110);
    ctx.lineTo(wmX, 412);
    ctx.stroke();
    ctx.restore();
    drawBadge(ctx, "WATERMARK ▸", wmX, 102, C.amber, { align: "center", vCenter: true, solid: true, height: 24, font: "800 11.5px " + FONT_MONO });

    if (s === 3) {
      drawArrow(ctx, 352, 454, 578, 454, { color: C.rose, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "Allowed Lateness / Side Output" });
    }
  });

  // 34. Offline-First Architecture
  S.register("offline-first-architecture", function (ctx, W, H, s, p, t, lang) {
    // Device container (left)
    drawCard(ctx, 48, 104, 530, 368, { accent: C.sky, active: true, topBar: true, radius: 16 });
    drawBadge(ctx, L(lang, "端末内 (Client Device)", "Client Device"), 70, 128, C.sky, { height: 22 });

    drawCard(ctx, 76, 168, 200, 114, { accent: C.emerald, active: s === 0, title: "App UI", subtitle: L(lang, "即時反映 (0ms)\n楽観的UI更新", "Instant UI (0ms)\nOptimistic Render"), center: true });
    drawDbCylinder(ctx, 338, 166, 206, 118, "Local DB\n(SQLite / IDB)", { accent: C.sky, active: s <= 1 || s === 3 });
    drawCard(ctx, 76, 326, 468, 118, {
      accent: s === 1 ? C.amber : C.indigo,
      active: s === 1 || s === 2,
      title: L(lang, "同期キュー & Sync Engine", "Sync Queue & Engine"),
      subtitle: s === 0 ? "Queue: [Edit #1]" : (s === 1 ? "Queue: [Edit #1, Edit #2, Edit #3]  (Offline!)" : (s === 2 ? "Flushing delta to Cloud..." : "Synced ✓  (Conflict Merged)")),
      subFont: "600 12.5px " + FONT_MONO,
      center: true
    });

    // Cloud API (right)
    drawCard(ctx, 694, 158, 218, 260, {
      accent: s === 1 ? C.rose : C.emerald,
      active: s >= 2,
      topBar: true,
      title: "Cloud API & DB",
      subtitle: s === 1 ? "OFFLINE ✕\n(No Network)" : (s === 3 ? "CRDT / LWW\nMerged ✓" : "Online ✓"),
      center: true,
      radius: 16
    });

    drawArrow(ctx, 280, 224, 334, 224, { color: C.emerald, packet: s === 0 ? ((t * 0.95) % 1) : -1, label: "Write" });
    drawArrow(ctx, 440, 288, 440, 322, { color: C.amber, packet: s === 1 ? ((t * 0.9) % 1) : -1 });

    if (s === 1) {
      drawBadge(ctx, "✈ OFFLINE", 636, 368, C.rose, { align: "center", vCenter: true, solid: true, height: 28 });
    } else if (s === 2) {
      drawArrow(ctx, 548, 372, 690, 314, { color: C.emerald, progress: easeOutCubic(p), packet: (t * 0.95) % 1, label: "Sync Delta" });
    } else if (s === 3) {
      drawArrow(ctx, 690, 260, 548, 232, { color: C.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "Resolve & Pull ✓" });
    }
  });

  // 35. Mutation Testing
  S.register("mutation-testing", function (ctx, W, H, s, p, t, lang) {
    // Original Code (top)
    drawCard(ctx, 270, 94, 420, 82, {
      accent: C.sky,
      active: s === 0,
      topBar: true,
      title: L(lang, "元の本番コード", "Original Source Code"),
      subtitle: "function isAdult(age) { return age >= 20; }",
      subFont: "700 13.5px " + FONT_MONO,
      center: true
    });

    // 3 Mutants
    var mutants = [
      { x: 66, code: "age < 20", status: "KILLED ✓", killed: true, reason: "Test(25) Failed" },
      { x: 368, code: "age == 20", status: "KILLED ✓", killed: true, reason: "Test(25) Failed" },
      { x: 670, code: "age > 20", status: "SURVIVED ⚠", killed: false, reason: L(lang, "境界値 Test(20) 不足!", "Missing boundary Test(20)!") }
    ];

    for (var i = 0; i < 3; i++) {
      var m = mutants[i];
      var col = s <= 1 ? C.amber : (m.killed ? C.emerald : C.rose);
      drawArrow(ctx, 480, 178, m.x + 112, 232, { color: C.amber, progress: s === 0 ? easeOutCubic(p) : 1 });
      drawCard(ctx, m.x, 236, 224, 152, {
        accent: col,
        active: s >= 1 && (s === 2 ? !m.killed : true),
        topBar: true,
        title: "Mutant #" + (i + 1) + ":  " + m.code,
        subtitle: s === 0 ? L(lang, "自動生成された変異コード", "Injected Fault") : (s === 1 ? "Running Tests..." : m.status + "\n" + m.reason),
        titleFont: "700 13.5px " + FONT_MONO,
        center: true,
        radius: 12
      });
    }

    // Bottom Mutation Score Gauge
    if (s >= 2) {
      var score = s === 3 ? 0.67 : lerp(0, 0.67, easeOutCubic(p));
      drawCard(ctx, 170, 418, 620, 74, { accent: C.amber, active: s === 3, radius: 12 });
      drawBadge(ctx, "Mutation Score: 2 / 3 (67%)", 200, 455, C.amber, { vCenter: true, solid: s === 3, height: 28, font: "800 13px " + FONT_MONO });
      roundRect(ctx, 446, 444, 316, 22, 11);
      ctx.fillStyle = C.surfaceDark;
      ctx.fill();
      roundRect(ctx, 446, 444, 316 * score, 22, 11);
      ctx.fillStyle = C.emerald;
      ctx.fill();
    }
  });

  // 36. Earned Value Management (EVM)
  S.register("earned-value-management", function (ctx, W, H, s, p, t, lang) {
    var gx = 104, gy = 114, gw = 540, gh = 330;
    drawCard(ctx, gx - 32, gy - 18, gw + 56, gh + 68, { accent: C.sky, fill: C.surfaceDark, radius: 14 });

    // Axes
    ctx.strokeStyle = C.borderStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.lineTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // Today line
    var todayX = gx + gw * 0.62;
    ctx.save();
    ctx.strokeStyle = "rgba(148,163,184,0.45)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(todayX, gy); ctx.lineTo(todayX, gy + gh);
    ctx.stroke();
    ctx.restore();
    drawBadge(ctx, L(lang, "現在時点", "Today"), todayX, gy + gh + 22, C.textSub, { align: "center", vCenter: true, height: 20 });

    function drawCurve(pts, col, maxFrac) {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (var i = 0; i < pts.length; i++) {
        if (pts[i][0] > maxFrac) break;
        var px = gx + pts[i][0] * gw;
        var py = gy + gh - pts[i][1] * gh;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    }

    // PV (Planned Value) S-curve to 1.0
    var pvPts = [[0, 0], [0.2, 0.14], [0.4, 0.38], [0.62, 0.66], [0.8, 0.86], [1.0, 0.96]];
    var evPts = [[0, 0], [0.2, 0.12], [0.4, 0.30], [0.62, 0.48]];
    var acPts = [[0, 0], [0.2, 0.15], [0.4, 0.42], [0.62, 0.76]];

    drawCurve(pvPts, C.sky, s === 0 ? p : 1);
    if (s >= 1) {
      var lim = s === 1 ? lerp(0.05, 0.62, p) : 0.62;
      drawCurve(evPts, C.emerald, lim);
      drawCurve(acPts, C.rose, lim);
    }

    // Visual SV & CV gap indicators at Today
    if (s >= 2) {
      var yPV = gy + gh - 0.66 * gh;
      var yEV = gy + gh - 0.48 * gh;
      var yAC = gy + gh - 0.76 * gh;
      drawArrow(ctx, todayX + 16, yPV, todayX + 16, yEV, { color: C.amber, width: 3, label: "SV < 0", labelDx: 44, labelDy: 0 });
      drawArrow(ctx, todayX - 16, yAC, todayX - 16, yEV, { color: C.rose, width: 3, label: "CV < 0", labelDx: -46, labelDy: 0 });
    }

    // Right Dashboard Panel
    drawCard(ctx, 696, 108, 220, 356, { accent: C.sky, active: true, topBar: true, radius: 14 });
    drawBadge(ctx, L(lang, "PV (計画) = 660", "PV (Plan) = 660"), 806, 146, C.sky, { align: "center", vCenter: true, height: 26, font: "700 12.5px " + FONT_MONO });
    drawBadge(ctx, L(lang, "EV (出来高) = 480", "EV (Earned) = 480"), 806, 188, C.emerald, { align: "center", vCenter: true, height: 26, font: "700 12.5px " + FONT_MONO });
    drawBadge(ctx, L(lang, "AC (実費) = 760", "AC (Actual) = 760"), 806, 230, C.rose, { align: "center", vCenter: true, height: 26, font: "700 12.5px " + FONT_MONO });

    drawCard(ctx, 714, 268, 184, 80, {
      accent: C.amber,
      active: s >= 2,
      fill: C.surfaceDark,
      title: "SV = -180 (" + L(lang, "遅延", "Late") + ")",
      subtitle: "CV = -280 (" + L(lang, "超過", "Over") + ")",
      titleFont: "700 12px " + FONT_MONO,
      subFont: "700 12px " + FONT_MONO,
      center: true
    });
    drawCard(ctx, 714, 366, 184, 80, {
      accent: C.violet,
      active: s === 3,
      fill: C.surfaceDark,
      title: "SPI = 0.73 (<1)",
      subtitle: "CPI = 0.63 (<1)",
      titleFont: "700 13px " + FONT_MONO,
      subFont: "700 13px " + FONT_MONO,
      center: true
    });
  });

  // 37. Zero-Knowledge Proof (Ali Baba Cave!)
  S.register("zero-knowledge-proof", function (ctx, W, H, s, p, t, lang) {
    // Draw loop cave shape
    var cx = 560, cy = 286, rx = 250, ry = 148;
    ctx.save();
    ctx.strokeStyle = C.borderStrong;
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = C.surfaceDark;
    ctx.lineWidth = 34;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Entrance corridor on left
    ctx.fillStyle = C.surfaceDark;
    ctx.fillRect(156, cy - 22, 162, 44);
    ctx.strokeStyle = C.borderStrong;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(156, cy - 22); ctx.lineTo(318, cy - 22);
    ctx.moveTo(156, cy + 22); ctx.lineTo(318, cy + 22);
    ctx.stroke();
    ctx.restore();

    drawBadge(ctx, "Path A", cx, cy - ry - 32, C.sky, { align: "center", vCenter: true });
    drawBadge(ctx, "Path B", cx, cy + ry + 32, C.violet, { align: "center", vCenter: true });

    // Magic Locked Door at far right of loop
    var doorOpen = s === 2 && p > 0.35;
    drawCard(ctx, cx + rx - 28, cy - 42, 56, 84, {
      accent: doorOpen ? C.emerald : C.amber,
      active: true,
      fill: doorOpen ? hexToRgba(C.emerald, 0.35) : hexToRgba(C.amber, 0.35),
      title: doorOpen ? "🔓" : "🔒",
      subtitle: L(lang, "秘密扉", "Door"),
      center: true,
      radius: 8
    });

    // Verifier (Victor) at entrance
    var vx = s >= 2 ? 276 : 148;
    drawCircleNode(ctx, vx, cy, 30, "Victor", { accent: C.sky, active: s === 2, sub: L(lang, "検証者", "Verifier"), font: "700 12px " + FONT_SANS });

    // Prover (Peggy) position animates through Path B -> Door -> exits Path A!
    var px = 310, py = cy;
    if (s === 1) {
      var ang1 = lerp(Math.PI, Math.PI * 0.14, easeOutCubic(p));
      px = cx + Math.cos(ang1) * rx;
      py = cy + Math.sin(ang1) * ry;
    } else if (s === 2) {
      var ang2 = lerp(Math.PI * 0.14, -Math.PI * 0.92, easeOutCubic(p));
      px = cx + Math.cos(ang2) * rx;
      py = cy + Math.sin(ang2) * ry;
    } else if (s === 3) {
      px = 318; py = cy - 46;
    } else {
      px = 340; py = cy;
    }
    drawCircleNode(ctx, px, py, 26, "Peggy", { accent: C.violet, active: true, sub: "Secret✓", font: "700 12px " + FONT_SANS });

    if (s === 2) {
      drawBadge(ctx, L(lang, "「Aから出てきて！」", '"Come out Path A!"'), 276, cy - 64, C.amber, { align: "center", vCenter: true, solid: true, height: 28 });
    }
    if (s === 3) {
      drawCard(ctx, 412, 232, 296, 108, {
        accent: C.emerald,
        active: true,
        title: L(lang, "20回連続成功 → 不正確率 (1/2)²⁰", "20 Rounds Passed → Cheat < 0.0001%"),
        subtitle: L(lang, "合言葉は一度も明かさず証明完了！", "Proved knowledge with ZERO secret leaked!"),
        center: true
      });
    }
  });

  // 38. Quantum Superposition (Classical Bit vs Qubit Bloch Sphere)
  S.register("quantum-superposition", function (ctx, W, H, s, p, t, lang) {
    // Left: Classical Bit
    drawCard(ctx, 64, 134, 274, 314, {
      accent: s === 0 ? C.sky : C.borderStrong,
      active: s === 0,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, L(lang, "古典ビット (Classical Bit)", "Classical Bit"), 201, 162, C.sky, { align: "center", vCenter: true });
    var bitVal = Math.floor(t * 1.2) % 2;
    drawCircleNode(ctx, 201, 286, 56, String(bitVal), {
      accent: bitVal ? C.emerald : C.sky,
      active: s === 0,
      font: "800 40px " + FONT_MONO
    });
    drawWrappedText(ctx, L(lang, "常に 0 か 1 のどちらか一方", "Strictly 0 OR 1 at any instant"), 201, 396, 236, 20, {
      font: "600 13.5px " + FONT_SANS,
      color: C.textSub,
      align: "center",
      vCenter: true
    });

    // Right: Qubit Bloch Sphere
    var bx = 640, by = 286, br = 128;
    drawCard(ctx, 404, 102, 492, 376, {
      accent: s === 3 ? C.emerald : C.violet,
      active: s >= 1,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, L(lang, "量子ビット (Qubit / ブロッホ球)", "Qubit (Bloch Sphere)"), 650, 128, C.violet, { align: "center", vCenter: true, solid: s >= 1 });

    // Sphere outer circle + equator ellipse + Z axis
    ctx.save();
    ctx.strokeStyle = hexToRgba(C.sky, 0.45);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.ellipse(bx, by, br, br * 0.32, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(bx, by - br); ctx.lineTo(bx, by + br);
    ctx.stroke();
    ctx.restore();

    ctx.font = "800 14px " + FONT_MONO;
    ctx.fillStyle = C.emerald;
    ctx.textAlign = "center";
    ctx.fillText("|0⟩", bx, by - br - 12);
    ctx.fillStyle = C.pink;
    ctx.fillText("|1⟩", bx, by + br + 20);

    // State vector angle: rotates in superposition, collapses to |0⟩ on Step 3!
    var theta = s === 3 ? lerp(Math.PI * 0.48, 0, easeOutCubic(segP(p, 0.2, 0.75))) : (Math.PI * 0.42 + Math.sin(t * 2.0) * 0.22);
    var phi = s === 2 ? t * 2.8 : t * 1.1;
    var vx = bx + Math.sin(theta) * Math.cos(phi) * br * 0.92;
    var vy = by - Math.cos(theta) * br * 0.92;

    drawArrow(ctx, bx, by, vx, vy, {
      color: s === 3 ? C.emerald : C.amber,
      width: 4
    });
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(vx, vy, 6, 0, Math.PI * 2);
    ctx.fill();

    var eq = s === 3
      ? L(lang, "観測 → |0⟩ へ確定収縮！(確率 |α|²)", "Measured → Collapsed to |0⟩ (Prob |α|²)")
      : "|ψ⟩ = α|0⟩ + β|1⟩   (|α|² + |β|² = 1)";
    drawBadge(ctx, eq, 650, 452, s === 3 ? C.emerald : C.amber, {
      align: "center",
      vCenter: true,
      solid: s === 3,
      height: 28,
      font: "700 13px " + FONT_MONO
    });
  });

  // 39. NPV & IRR
  S.register("npv-irr", function (ctx, W, H, s, p, t, lang) {
    var baseY = 304;
    var cols = [
      { label: "Year 0", nominal: -100, pv: -100 },
      { label: "Year 1", nominal: 40, pv: 36.4 },
      { label: "Year 2", nominal: 45, pv: 37.2 },
      { label: "Year 3", nominal: 50, pv: 37.6 }
    ];
    var scale = 1.45;
    var startX = 116, barW = 104, gap = 58;

    // Zero baseline
    ctx.strokeStyle = C.borderStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(76, baseY);
    ctx.lineTo(748, baseY);
    ctx.stroke();

    var discountAnim = s === 0 ? 0 : (s === 1 ? easeOutCubic(p) : 1);

    for (var i = 0; i < cols.length; i++) {
      var col = cols[i];
      var x = startX + i * (barW + gap);
      var curVal = lerp(col.nominal, col.pv, discountAnim);
      var barH = Math.abs(curVal) * scale;
      var by = curVal >= 0 ? baseY - barH : baseY;
      var c = curVal < 0 ? C.rose : (discountAnim > 0.1 ? C.emerald : C.sky);

      // Ghost outline of nominal cash flow when discounted
      if (i > 0 && discountAnim > 0.05) {
        var nomH = col.nominal * scale;
        ctx.save();
        ctx.strokeStyle = hexToRgba(C.sky, 0.45);
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.6;
        ctx.strokeRect(x, baseY - nomH, barW, nomH);
        ctx.restore();
      }

      roundRect(ctx, x, by, barW, barH, 8);
      ctx.fillStyle = hexToRgba(c, 0.32);
      ctx.fill();
      ctx.strokeStyle = c;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.font = "800 15px " + FONT_MONO;
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.fillText((curVal > 0 ? "+" : "") + curVal.toFixed(1), x + barW / 2, curVal >= 0 ? by - 12 : by + barH + 18);

      ctx.font = "600 12.5px " + FONT_SANS;
      ctx.fillStyle = C.textSub;
      ctx.fillText(col.label, x + barW / 2, curVal >= 0 ? baseY + 20 : baseY - 12);
    }

    // Right Summary Card (NPV / IRR)
    drawCard(ctx, 738, 118, 182, 336, {
      accent: s >= 2 ? C.emerald : C.amber,
      active: s >= 2,
      topBar: true,
      radius: 14
    });
    drawBadge(ctx, "r = 10%", 829, 152, C.amber, { align: "center", vCenter: true, height: 24, font: "700 13px " + FONT_MONO });
    drawCard(ctx, 756, 186, 146, 110, {
      accent: C.emerald,
      active: s === 2,
      fill: C.surfaceDark,
      title: "NPV = +11.1",
      subtitle: L(lang, "NPV > 0\n投資価値あり ✓", "NPV > 0\nValue Positive ✓"),
      titleFont: "800 16px " + FONT_MONO,
      center: true
    });
    drawCard(ctx, 756, 318, 146, 110, {
      accent: C.amber,
      active: s === 3,
      fill: C.surfaceDark,
      title: "IRR = 16.1%",
      subtitle: L(lang, "IRR > r (10%)\n採用基準クリア", "IRR > Hurdle\nAdopt Project"),
      titleFont: "800 15.5px " + FONT_MONO,
      center: true
    });
  });

  // 40. Argo CD (GitOps Sync & Self-Heal)
  S.register("sw-argo-cd", function (ctx, W, H, s, p, t, lang) {
    // Git Repo (left)
    drawCard(ctx, 48, 142, 236, 266, {
      accent: C.orange,
      active: s === 0 || s === 2,
      topBar: true,
      radius: 16,
      title: "Git Repository (SSOT)",
      subtitle: "deploy.yaml\n  image: app:v2.4\n  replicas: 3\n\nPR #128 Merged ✓",
      subFont: "600 12.5px " + FONT_MONO,
      center: true
    });

    // Argo CD Controller (center)
    var synced = s === 2 && p > 0.55 || (s === 3 && p > 0.6);
    var statusCol = synced ? C.emerald : (s >= 1 ? C.amber : C.sky);
    drawCard(ctx, 356, 168, 248, 214, {
      accent: statusCol,
      active: true,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, "Argo CD Controller", 480, 198, C.orange, { align: "center", vCenter: true, solid: true, height: 24 });
    drawBadge(ctx, synced ? "SYNCED & HEALTHY ✓" : (s === 3 ? "DRIFT DETECTED → HEALING" : (s === 1 ? "OUT OF SYNC ⚠" : "Watching Git...")), 480, 266, statusCol, {
      align: "center",
      vCenter: true,
      solid: synced || s === 1 || s === 3,
      height: 30
    });
    drawWrappedText(ctx, s === 3 ? L(lang, "Self-Healで手動変更を自動復帰", "Self-Heal reverts manual edits") : L(lang, "Pull型で差分を比較・同期", "Pull-based continuous reconciliation"), 480, 330, 216, 20, {
      font: "600 13px " + FONT_SANS,
      color: C.textSub,
      align: "center",
      vCenter: true
    });

    // Kubernetes Cluster (right)
    var k8sImg = synced ? "image: app:v2.4 ✓\nreplicas: 3 ✓" : (s === 3 ? "Manual edit!\nreplicas: 1 ⚠" : "image: app:v2.3\nreplicas: 2");
    drawCard(ctx, 676, 142, 236, 266, {
      accent: synced ? C.emerald : (s === 3 ? C.rose : C.sky),
      active: s >= 1,
      topBar: true,
      radius: 16,
      title: "Kubernetes Cluster",
      subtitle: k8sImg,
      subFont: "700 13px " + FONT_MONO,
      center: true
    });

    drawArrow(ctx, 288, 250, 352, 250, { color: C.orange, packet: s === 0 || s === 2 ? ((t * 0.9) % 1) : -1, label: "Pull" });
    drawArrow(ctx, 608, 250, 672, 250, { color: synced ? C.emerald : C.amber, packet: s >= 1 ? ((t * 0.9) % 1) : -1, label: s === 1 ? "Diff" : "Sync" });
  });
})();
