(function () {
  "use strict";

  var FONT_SANS = '"Inter", "Noto Sans JP", "Yu Gothic UI", "Meiryo", sans-serif';
  var FONT_MONO = 'ui-monospace, "SFMono-Regular", "Cascadia Code", "Consolas", monospace';

  var COLORS = {
    bgTop: "#0b1222",
    bgBottom: "#13203b",
    surface: "#162440",
    surfaceAlt: "#1c2d4f",
    surfaceDark: "#0d1629",
    border: "rgba(148, 163, 184, 0.24)",
    borderStrong: "rgba(148, 163, 184, 0.42)",
    text: "#f1f5f9",
    textSub: "#cbd5e1",
    textMuted: "#94a3b8",
    sky: "#38bdf8",
    indigo: "#818cf8",
    violet: "#a78bfa",
    emerald: "#34d399",
    amber: "#fbbf24",
    rose: "#fb7185",
    orange: "#fb923c",
    pink: "#f472b6",
    teal: "#2dd4bf"
  };

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    t = clamp01(t);
    return 1 - Math.pow(1 - t, 3);
  }

  function easeInOutQuad(t) {
    t = clamp01(t);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function segP(p, start, end) {
    if (end <= start) return p >= start ? 1 : 0;
    return clamp01((p - start) / (end - start));
  }

  function L(lang, ja, en) {
    return lang === "ja" ? ja : en;
  }

  function hexToRgba(hex, alpha) {
    if (!hex || hex[0] !== "#") return "rgba(56, 189, 248, " + alpha + ")";
    var h = hex.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) || 56;
    var g = parseInt(h.slice(2, 4), 16) || 189;
    var b = parseInt(h.slice(4, 6), 16) || 248;
    return "rgba(" + r + "," + g + "," + b + "," + alpha + ")";
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r || 10, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    var paragraphs = String(text || "").split(/\r?\n/);
    var lines = [];
    for (var pi = 0; pi < paragraphs.length; pi++) {
      var str = paragraphs[pi].replace(/[ \t]+/g, " ").trim();
      if (!str) continue;
      var current = "";
      // Keep ASCII word tokens separated from punctuation/CJK cleanly
      var tokens = str.match(/[A-Za-z0-9_./:=+-]+(?:\s+|$)|[\x20-\x7E]|[^\x00-\x7F]/g) || [str];
      for (var i = 0; i < tokens.length; i++) {
        var tok = tokens[i];
        if (ctx.measureText(tok).width > maxWidth && tok.length > 1) {
          var chars = tok.split("");
          for (var c = 0; c < chars.length; c++) {
            var testC = current + chars[c];
            if (ctx.measureText(testC).width > maxWidth && current) {
              lines.push(current.trim());
              current = chars[c];
            } else {
              current = testC;
            }
          }
          continue;
        }
        var test = current + tok;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current.trim());
          current = tok.replace(/^\s+/, "");
        } else {
          current = test;
        }
      }
      if (current.trim()) lines.push(current.trim());
    }
    if (maxLines && lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 2 && ctx.measureText(last + "…").width > maxWidth) {
        last = last.slice(0, -1);
      }
      lines[maxLines - 1] = last + "…";
    }
    return lines;
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, opts) {
    opts = opts || {};
    ctx.save();
    ctx.font = opts.font || ("600 15px " + FONT_SANS);
    ctx.fillStyle = opts.color || COLORS.text;
    ctx.textAlign = opts.align || "left";
    ctx.textBaseline = opts.baseline || "top";
    var lines = wrapLines(ctx, text, maxWidth, opts.maxLines || 0);
    var startY = y;
    if (opts.vCenter && lines.length > 0) {
      startY = y - ((lines.length - 1) * lineHeight) / 2;
      ctx.textBaseline = "middle";
    }
    for (var i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x, startY + i * lineHeight);
    }
    ctx.restore();
    return lines.length;
  }

  function drawBadge(ctx, text, x, y, color, opts) {
    opts = opts || {};
    ctx.save();
    var font = opts.font || ("700 12px " + FONT_SANS);
    ctx.font = font;
    var padX = opts.padX || 11;
    var h = opts.height || 24;
    var tw = ctx.measureText(text).width;
    var w = tw + padX * 2;
    var bx = opts.align === "center" ? x - w / 2 : (opts.align === "right" ? x - w : x);
    var by = opts.vCenter ? y - h / 2 : y;
    roundRect(ctx, bx, by, w, h, h / 2);
    ctx.fillStyle = opts.solid ? color : hexToRgba(color, 0.18);
    ctx.fill();
    ctx.strokeStyle = opts.solid ? color : hexToRgba(color, 0.55);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = opts.solid ? "#0b1222" : color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, bx + w / 2, by + h / 2 + 0.5);
    ctx.restore();
    return w;
  }

  function drawCard(ctx, x, y, w, h, opts) {
    opts = opts || {};
    ctx.save();
    var accent = opts.accent || COLORS.sky;
    var active = Boolean(opts.active);
    var alpha = opts.alpha !== undefined ? opts.alpha : 1;
    ctx.globalAlpha = clamp01(alpha);

    if (active) {
      ctx.shadowColor = hexToRgba(accent, 0.35);
      ctx.shadowBlur = 20;
    }
    roundRect(ctx, x, y, w, h, opts.radius || 12);
    ctx.fillStyle = opts.fill || (active ? hexToRgba(accent, 0.14) : COLORS.surface);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.lineWidth = active ? 2.2 : 1.3;
    ctx.strokeStyle = opts.stroke || (active ? accent : COLORS.border);
    ctx.stroke();

    if (opts.topBar) {
      ctx.save();
      roundRect(ctx, x, y, w, h, opts.radius || 12);
      ctx.clip();
      ctx.fillStyle = accent;
      ctx.fillRect(x, y, w, 4);
      ctx.restore();
    }

    if (opts.title) {
      ctx.font = opts.titleFont || ("700 15px " + FONT_SANS);
      ctx.fillStyle = opts.titleColor || (active ? "#ffffff" : COLORS.text);
      ctx.textAlign = opts.center ? "center" : "left";
      ctx.textBaseline = "top";
      var tx = opts.center ? x + w / 2 : x + 14;
      var ty = y + (opts.topBar ? 14 : 12);
      if (opts.subtitle) {
        drawWrappedText(ctx, opts.title, tx, ty, w - 28, 20, {
          font: ctx.font,
          color: ctx.fillStyle,
          align: ctx.textAlign,
          maxLines: 2
        });
        drawWrappedText(ctx, opts.subtitle, tx, ty + 24, w - 28, 17, {
          font: opts.subFont || ("500 12.5px " + FONT_SANS),
          color: opts.subColor || COLORS.textSub,
          align: ctx.textAlign,
          maxLines: opts.subMaxLines || 3
        });
      } else {
        drawWrappedText(ctx, opts.title, opts.center ? x + w / 2 : x + 14, y + h / 2, w - 24, 19, {
          font: ctx.font,
          color: ctx.fillStyle,
          align: opts.center ? "center" : "left",
          vCenter: true,
          maxLines: 2
        });
      }
    }
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, opts) {
    opts = opts || {};
    ctx.save();
    var color = opts.color || COLORS.sky;
    var progress = opts.progress !== undefined ? clamp01(opts.progress) : 1;
    var dx = x2 - x1;
    var dy = y2 - y1;
    var angle = Math.atan2(dy, dx);
    var curX = lerp(x1, x2, progress);
    var curY = lerp(y1, y2, progress);

    ctx.strokeStyle = color;
    ctx.lineWidth = opts.width || 2.4;
    if (opts.dashed) ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(curX, curY);
    ctx.stroke();
    ctx.setLineDash([]);

    if (progress > 0.08) {
      var head = opts.headSize || 9;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(curX, curY);
      ctx.lineTo(curX - head * Math.cos(angle - Math.PI / 6), curY - head * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(curX - head * Math.cos(angle + Math.PI / 6), curY - head * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
    }

    if (opts.packet !== undefined && opts.packet >= 0 && opts.packet <= 1) {
      var px = lerp(x1, x2, opts.packet);
      var py = lerp(y1, y2, opts.packet);
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, py, opts.packetRadius || 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    if (opts.label) {
      var mx = (x1 + x2) / 2 + (opts.labelDx || 0);
      var my = (y1 + y2) / 2 + (opts.labelDy !== undefined ? opts.labelDy : -14);
      ctx.font = "600 12px " + FONT_SANS;
      var tw = ctx.measureText(opts.label).width;
      roundRect(ctx, mx - tw / 2 - 7, my - 10, tw + 14, 20, 6);
      ctx.fillStyle = "rgba(11, 18, 34, 0.88)";
      ctx.fill();
      ctx.strokeStyle = hexToRgba(color, 0.4);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = opts.labelColor || COLORS.text;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(opts.label, mx, my);
    }
    ctx.restore();
  }

  function drawCircleNode(ctx, cx, cy, r, label, opts) {
    opts = opts || {};
    ctx.save();
    var accent = opts.accent || COLORS.sky;
    var active = Boolean(opts.active);
    if (active) {
      ctx.shadowColor = hexToRgba(accent, 0.45);
      ctx.shadowBlur = 18;
    }
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = opts.fill || (active ? hexToRgba(accent, 0.25) : COLORS.surface);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = active ? 2.6 : 1.6;
    ctx.strokeStyle = opts.stroke || (active ? accent : COLORS.borderStrong);
    ctx.stroke();

    ctx.font = opts.font || ("700 15px " + FONT_SANS);
    ctx.fillStyle = opts.textColor || "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, cx, opts.sub ? cy - 7 : cy);
    if (opts.sub) {
      ctx.font = "600 11.5px " + FONT_MONO;
      ctx.fillStyle = opts.subColor || accent;
      ctx.fillText(opts.sub, cx, cy + 12);
    }
    ctx.restore();
  }

  function drawDbCylinder(ctx, x, y, w, h, label, opts) {
    opts = opts || {};
    ctx.save();
    var accent = opts.accent || COLORS.emerald;
    var active = Boolean(opts.active);
    var ry = Math.min(13, h * 0.22);
    if (active) {
      ctx.shadowColor = hexToRgba(accent, 0.35);
      ctx.shadowBlur = 18;
    }
    ctx.fillStyle = active ? hexToRgba(accent, 0.16) : COLORS.surface;
    ctx.strokeStyle = active ? accent : COLORS.borderStrong;
    ctx.lineWidth = active ? 2.2 : 1.5;

    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + ry, w / 2, ry, 0, Math.PI, 0);
    ctx.lineTo(x + w, y + h - ry);
    ctx.ellipse(x + w / 2, y + h - ry, w / 2, ry, 0, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(x + w / 2, y + ry, w / 2, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = active ? hexToRgba(accent, 0.26) : COLORS.surfaceAlt;
    ctx.fill();
    ctx.stroke();

    if (label) {
      drawWrappedText(ctx, label, x + w / 2, y + h / 2 + 5, w - 16, 17, {
        font: "700 13px " + FONT_SANS,
        color: "#ffffff",
        align: "center",
        vCenter: true,
        maxLines: 2
      });
    }
    ctx.restore();
  }

  function drawBackdrop(ctx, W, H, accent, globalT) {
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, COLORS.bgTop);
    grad.addColorStop(1, COLORS.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle ambient radial accent glow
    var gx = W * (0.22 + 0.06 * Math.sin(globalT * 0.35));
    var gy = H * 0.18;
    var rad = ctx.createRadialGradient(gx, gy, 10, gx, gy, 360);
    rad.addColorStop(0, hexToRgba(accent || COLORS.sky, 0.12));
    rad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);

    // Subtle architectural dot grid
    ctx.fillStyle = "rgba(148, 163, 184, 0.09)";
    for (var x = 28; x < W; x += 32) {
      for (var y = 76; y < H; y += 32) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }
  }

  function drawStageHeader(ctx, W, stepIdx, totalSteps, stepLabel, accent, stepP) {
    // Top subtle bar
    ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
    ctx.fillRect(0, 0, W, 62);
    ctx.fillStyle = "rgba(148, 163, 184, 0.16)";
    ctx.fillRect(0, 61, W, 1);

    // Thin live step progress line on header border
    var segW = W / Math.max(1, totalSteps);
    ctx.fillStyle = accent || COLORS.sky;
    ctx.fillRect(0, 60, segW * (stepIdx + clamp01(stepP)), 2.5);

    var pillText = "STEP " + (stepIdx + 1) + " / " + totalSteps;
    var pillW = drawBadge(ctx, pillText, 24, 31, accent || COLORS.sky, { vCenter: true, solid: true });

    ctx.save();
    ctx.font = "700 18px " + FONT_SANS;
    ctx.fillStyle = COLORS.text;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    var cleanLabel = String(stepLabel || "").replace(/^\d+\.\s*/, "");
    ctx.fillText(cleanLabel, 24 + pillW + 14, 31.5);
    ctx.restore();
  }

  // Registry of bespoke + auto renderers
  var RENDERERS = Object.create(null);

  function register(id, fn) {
    if (id && typeof fn === "function") {
      RENDERERS[id] = fn;
    }
  }

  // =========================================================================
  // UNIVERSAL AUTO-ANIMATION ENGINES (for remaining 342 advanced terms)
  // =========================================================================

  // 1. Auto-Sequence Diagram Animator
  register("auto-sequence", function (ctx, W, H, s, p, t, lang, meta) {
    var diagram = meta.diagram;
    var nodes = Array.isArray(diagram && diagram[2]) ? diagram[2] : [];
    var conns = Array.isArray(diagram && diagram[3]) ? diagram[3] : [];
    var count = Math.max(nodes.length, 2);
    var accent = meta.accent || COLORS.sky;

    var boxW = Math.min(176, Math.floor((W - 64) / count) - 14);
    var leftPad = Math.max(32 + boxW / 2, 110);
    var usableW = W - leftPad * 2;
    var xs = [];
    for (var i = 0; i < count; i++) {
      xs.push(count === 1 ? W / 2 : leftPad + (usableW * i) / (count - 1));
    }

    var boxH = 44;
    var topY = 90;
    var lineBottom = H - 38;

    // Map step index to active connection range
    // Step 0 = Overview + first message, Steps 1..N = subsequent connections
    var stepRanges = meta.stepRanges || [];
    var activeRange = stepRanges[s] || { from: 0, to: conns.length - 1 };

    // Determine which participants are active in this step
    var activeNodes = Object.create(null);
    for (var r = activeRange.from; r <= activeRange.to && r < conns.length; r++) {
      if (conns[r]) {
        activeNodes[conns[r][0]] = true;
        activeNodes[conns[r][1]] = true;
      }
    }

    // Draw participant lifelines & header cards
    for (var n = 0; n < nodes.length; n++) {
      var cx = xs[n];
      ctx.save();
      ctx.strokeStyle = activeNodes[n] ? hexToRgba(accent, 0.55) : "rgba(148,163,184,0.22)";
      ctx.lineWidth = activeNodes[n] ? 2 : 1.4;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(cx, topY + boxH);
      ctx.lineTo(cx, lineBottom);
      ctx.stroke();
      ctx.restore();

      drawCard(ctx, cx - boxW / 2, topY, boxW, boxH, {
        accent: accent,
        active: Boolean(activeNodes[n]),
        title: nodes[n],
        titleFont: "700 13px " + FONT_SANS,
        center: true,
        radius: 9
      });
    }

    // Draw messages up to activeRange.to
    var rowAreaTop = topY + boxH + 34;
    var rowAreaH = lineBottom - rowAreaTop - 10;
    var rowStep = Math.min(62, rowAreaH / Math.max(conns.length, 1));
    var rangeLen = Math.max(1, activeRange.to - activeRange.from + 1);

    for (var j = 0; j < conns.length; j++) {
      var c = conns[j];
      if (!Array.isArray(c) || c.length < 3) continue;
      if (j > activeRange.to) continue;

      var fromIdx = Math.max(0, Math.min(nodes.length - 1, Number(c[0])));
      var toIdx = Math.max(0, Math.min(nodes.length - 1, Number(c[1])));
      var y = rowAreaTop + j * rowStep;
      var isReturn = c[3] === "return";
      var isInCurrentStep = j >= activeRange.from && j <= activeRange.to;
      var localIdx = j - activeRange.from;
      var localP = isInCurrentStep
        ? easeOutCubic(segP(p, localIdx / rangeLen, (localIdx + 0.85) / rangeLen))
        : 1;

      var msgColor = isInCurrentStep ? (isReturn ? COLORS.emerald : accent) : "rgba(148, 163, 184, 0.45)";
      var labelText = (j + 1) + ". " + String(c[2] || "");

      if (fromIdx === toIdx) {
        var sx = xs[fromIdx];
        ctx.save();
        ctx.strokeStyle = msgColor;
        ctx.lineWidth = isInCurrentStep ? 2.6 : 1.6;
        if (isReturn) ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(sx, y);
        ctx.lineTo(sx + 54 * localP, y);
        ctx.lineTo(sx + 54 * localP, y + 22 * localP);
        ctx.lineTo(sx + 6, y + 22 * localP);
        ctx.stroke();
        ctx.restore();
        drawWrappedText(ctx, labelText, sx + 64, y + 11, Math.min(280, W - sx - 80), 16, {
          font: (isInCurrentStep ? "700" : "500") + " 12.5px " + FONT_SANS,
          color: isInCurrentStep ? "#ffffff" : COLORS.textMuted,
          vCenter: true,
          maxLines: 2
        });
      } else {
        var x1 = xs[fromIdx];
        var x2 = xs[toIdx];
        var sign = x2 > x1 ? 1 : -1;
        drawArrow(ctx, x1 + sign * 8, y, x2 - sign * 8, y, {
          color: msgColor,
          width: isInCurrentStep ? 2.8 : 1.6,
          dashed: isReturn,
          progress: localP,
          packet: isInCurrentStep ? clamp01((p * 1.4) % 1) : -1,
          label: labelText,
          labelDy: -15,
          labelColor: isInCurrentStep ? "#ffffff" : COLORS.textMuted
        });
      }
    }
  });

  // 2. Auto-Flow Diagram Animator
  register("auto-flow", function (ctx, W, H, s, p, t, lang, meta) {
    var diagram = meta.diagram;
    var nodes = Array.isArray(diagram && diagram[2]) ? diagram[2] : [];
    var edges = Array.isArray(diagram && diagram[3]) ? diagram[3] : [];
    var count = Math.max(nodes.length, 2);
    var accent = meta.accent || COLORS.sky;

    // Layout nodes in 1 row if <=4, or 2 clean snake rows if >=5
    var positions = [];
    var boxW = count <= 4 ? Math.min(182, (W - 110 - (count - 1) * 44) / count) : 220;
    var boxH = 74;

    if (count <= 4) {
      var gap = 48;
      var totalW = count * boxW + (count - 1) * gap;
      var startX = (W - totalW) / 2;
      for (var i = 0; i < count; i++) {
        positions.push({ x: startX + i * (boxW + gap), y: 210 });
      }
    } else {
      var topCount = Math.ceil(count / 2);
      var botCount = count - topCount;
      var gapX = 52;
      var topW = topCount * boxW + (topCount - 1) * gapX;
      var topStart = (W - topW) / 2;
      for (var ti = 0; ti < topCount; ti++) {
        positions.push({ x: topStart + ti * (boxW + gapX), y: 126 });
      }
      var botW = botCount * boxW + (botCount - 1) * gapX;
      var botStart = (W - botW) / 2;
      for (var bi = 0; bi < botCount; bi++) {
        positions.push({ x: botStart + bi * (boxW + gapX), y: 288 });
      }
    }

    var totalSteps = meta.stepCount || 4;
    var activeNodeIdx = s === totalSteps - 1
      ? count - 1
      : Math.min(count - 1, Math.floor(((s + clamp01(p * 1.15)) / Math.max(1, totalSteps - 1)) * count));

    // Draw edges first
    for (var e = 0; e < count - 1; e++) {
      var a = positions[e];
      var b = positions[e + 1];
      var reached = e < activeNodeIdx || s === totalSteps - 1;
      var activeEdge = e === activeNodeIdx - 1 || (s === totalSteps - 1);
      var col = reached ? (activeEdge ? accent : COLORS.emerald) : "rgba(148,163,184,0.28)";
      var edgeLabel = edges[e] ? String(edges[e]) : "";

      if (Math.abs(a.y - b.y) < 10) {
        drawArrow(ctx, a.x + boxW + 4, a.y + boxH / 2, b.x - 6, b.y + boxH / 2, {
          color: col,
          width: activeEdge ? 2.8 : 1.8,
          packet: activeEdge ? ((t * 0.7 + e * 0.25) % 1) : -1,
          label: edgeLabel,
          labelDy: -22
        });
      } else {
        // Vertical transition between top and bottom row
        drawArrow(ctx, a.x + boxW / 2, a.y + boxH + 4, b.x + boxW / 2, b.y - 6, {
          color: col,
          width: activeEdge ? 2.8 : 1.8,
          packet: activeEdge ? ((t * 0.7) % 1) : -1,
          label: edgeLabel,
          labelDx: 66,
          labelDy: 0
        });
      }
    }

    // Draw nodes
    for (var k = 0; k < count; k++) {
      var pos = positions[k];
      var isDone = k < activeNodeIdx || s === totalSteps - 1;
      var isNow = k === activeNodeIdx && s < totalSteps - 1;
      var nodeAccent = isNow ? accent : (isDone ? COLORS.emerald : COLORS.borderStrong);
      drawCard(ctx, pos.x, pos.y, boxW, boxH, {
        accent: nodeAccent,
        active: isNow || (s === totalSteps - 1 && k === count - 1),
        topBar: isDone || isNow,
        title: nodes[k],
        titleFont: "700 14px " + FONT_SANS,
        center: true
      });
      drawBadge(ctx, String(k + 1), pos.x + 10, pos.y - 11, isNow ? accent : (isDone ? COLORS.emerald : COLORS.textMuted), {
        solid: isNow,
        height: 20,
        padX: 7,
        font: "700 11px " + FONT_MONO
      });
    }

    // Bottom info callout summarizing current step focus
    var calloutText = meta.stepCallouts && meta.stepCallouts[s] ? meta.stepCallouts[s] : "";
    if (calloutText) {
      drawCard(ctx, 56, 408, W - 112, 92, {
        accent: accent,
        active: false,
        fill: "rgba(15, 23, 42, 0.8)",
        radius: 12
      });
      drawWrappedText(ctx, calloutText, 78, 454, W - 156, 22, {
        font: "500 14.5px " + FONT_SANS,
        color: COLORS.textSub,
        vCenter: true,
        maxLines: 3
      });
    }
  });

  // 3. Auto-Concept 4-Scene Motion Graphics Animator (for advanced terms without diagrams)
  register("auto-concept", function (ctx, W, H, s, p, t, lang, meta) {
    var accent = meta.accent || COLORS.sky;
    var title = meta.termName || "";
    var alt = meta.termAlt || "";
    var keywords = meta.keywords || [];
    var mechSteps = meta.mechSteps || [];
    var exampleText = meta.example || "";
    var codePreview = meta.codePreview || null;

    if (s === 0) {
      // Scene 0: Orbiting Concept Hub & Core Definition
      var cx = W / 2;
      var cy = 248;
      var appear = easeOutCubic(segP(p, 0, 0.45));

      // Orbit rings
      ctx.save();
      ctx.strokeStyle = hexToRgba(accent, 0.16);
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.ellipse(cx, cy, 315, 138, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Keyword satellites
      var kwCount = Math.min(keywords.length, 6);
      for (var i = 0; i < kwCount; i++) {
        var angle = -Math.PI / 2 + (i * Math.PI * 2) / kwCount + Math.sin(t * 0.45 + i) * 0.04;
        var kx = cx + Math.cos(angle) * 308 * appear;
        var ky = cy + Math.sin(angle) * 134 * appear;
        var kwP = easeOutCubic(segP(p, 0.15 + i * 0.08, 0.55 + i * 0.08));

        ctx.save();
        ctx.globalAlpha = kwP;
        ctx.strokeStyle = hexToRgba(accent, 0.36);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(kx, ky);
        ctx.stroke();

        // Pulse dot traveling toward center
        var pulseT = (t * 0.45 + i * 0.19) % 1;
        ctx.fillStyle = accent;
        ctx.beginPath();
        ctx.arc(lerp(kx, cx, pulseT), lerp(ky, cy, pulseT), 3.2, 0, Math.PI * 2);
        ctx.fill();

        drawBadge(ctx, keywords[i], kx, ky, i % 2 === 0 ? accent : COLORS.emerald, {
          align: "center",
          vCenter: true,
          height: 28,
          padX: 13,
          font: "600 12.5px " + FONT_SANS
        });
        ctx.restore();
      }

      // Central Hero Concept Card
      var cardW = 360;
      var cardH = 128;
      drawCard(ctx, cx - cardW / 2, cy - cardH / 2, cardW, cardH, {
        accent: accent,
        active: true,
        topBar: true,
        radius: 16,
        alpha: appear
      });
      drawWrappedText(ctx, title, cx, alt ? cy - 10 : cy + 4, cardW - 36, 26, {
        font: "800 21px " + FONT_SANS,
        color: "#ffffff",
        align: "center",
        vCenter: true,
        maxLines: 2
      });
      if (alt) {
        drawWrappedText(ctx, alt, cx, cy + 34, cardW - 36, 16, {
          font: "600 13px " + FONT_MONO,
          color: accent,
          align: "center",
          vCenter: true,
          maxLines: 1
        });
      }

      // Bottom Definition strip
      drawCard(ctx, 56, 412, W - 112, 92, {
        accent: accent,
        fill: "rgba(15, 23, 42, 0.85)",
        alpha: easeOutCubic(segP(p, 0.2, 0.7))
      });
      drawWrappedText(ctx, meta.definition || "", 78, 458, W - 156, 22, {
        font: "600 14.5px " + FONT_SANS,
        color: COLORS.text,
        vCenter: true,
        maxLines: 3
      });
      return;
    }

    if (s === 1) {
      // Scene 1: Mechanism Causal Pipeline
      var steps = mechSteps.length ? mechSteps : [meta.mechanism || meta.definition || ""];
      var count = steps.length;
      var gap = 28;
      var cardW2 = Math.min(272, (W - 96 - (count - 1) * gap) / count);
      var cardH2 = 250;
      var totalW2 = count * cardW2 + (count - 1) * gap;
      var startX2 = (W - totalW2) / 2;
      var topY2 = 152;
      var activeIdx = Math.min(count - 1, Math.floor(p * count * 1.15));

      for (var m = 0; m < count; m++) {
        var mx = startX2 + m * (cardW2 + gap);
        var cardP = easeOutCubic(segP(p, m * 0.2, m * 0.2 + 0.35));
        var isCurrent = m === activeIdx;
        var isDone = m < activeIdx;
        var cAccent = isCurrent ? accent : (isDone ? COLORS.emerald : COLORS.indigo);

        drawCard(ctx, mx, topY2 + (1 - cardP) * 18, cardW2, cardH2, {
          accent: cAccent,
          active: isCurrent,
          topBar: true,
          alpha: Math.max(0.28, cardP),
          radius: 14
        });

        drawBadge(ctx, "PHASE " + (m + 1), mx + 16, topY2 + 22 + (1 - cardP) * 18, cAccent, {
          solid: isCurrent,
          height: 22,
          font: "700 11px " + FONT_MONO
        });

        drawWrappedText(ctx, steps[m], mx + 16, topY2 + 60 + (1 - cardP) * 18, cardW2 - 32, 23, {
          font: "500 14px " + FONT_SANS,
          color: isCurrent ? "#ffffff" : COLORS.textSub,
          maxLines: 7
        });

        if (m < count - 1) {
          drawArrow(ctx, mx + cardW2 + 3, topY2 + cardH2 / 2, mx + cardW2 + gap - 4, topY2 + cardH2 / 2, {
            color: m < activeIdx ? COLORS.emerald : accent,
            packet: m === activeIdx - 1 ? ((t * 0.9) % 1) : -1,
            width: 2.5
          });
        }
      }

      drawBadge(ctx, L(lang, "仕組みの分解フロー", "Mechanism Breakdown"), W / 2, 108, accent, {
        align: "center",
        vCenter: true,
        height: 28,
        font: "700 13px " + FONT_SANS
      });
      return;
    }

    if (s === 2) {
      // Scene 2: Real-world Example or Animated Code Preview
      if (codePreview && codePreview.lines && codePreview.lines.length) {
        var termX = 64, termY = 104, termW = 510, termH = 382;
        drawCard(ctx, termX, termY, termW, termH, {
          accent: accent,
          active: true,
          fill: "#0b1120",
          radius: 14
        });
        // Window chrome dots
        var dotCols = [COLORS.rose, COLORS.amber, COLORS.emerald];
        for (var d = 0; d < 3; d++) {
          ctx.fillStyle = dotCols[d];
          ctx.beginPath();
          ctx.arc(termX + 20 + d * 16, termY + 20, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        drawBadge(ctx, codePreview.kind.toUpperCase(), termX + termW - 14, termY + 20, accent, {
          align: "right",
          vCenter: true,
          height: 20,
          font: "700 10.5px " + FONT_MONO
        });
        ctx.fillStyle = "rgba(148,163,184,0.16)";
        ctx.fillRect(termX, termY + 38, termW, 1);

        var maxShow = Math.min(codePreview.lines.length, 13);
        var visibleCount = Math.max(1, Math.ceil(easeOutCubic(segP(p, 0, 0.85)) * maxShow));
        ctx.save();
        ctx.font = "500 12.5px " + FONT_MONO;
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        for (var li = 0; li < visibleCount; li++) {
          var ly = termY + 52 + li * 24;
          if (li === visibleCount - 1) {
            ctx.fillStyle = hexToRgba(accent, 0.14);
            ctx.fillRect(termX + 8, ly - 3, termW - 16, 22);
          }
          ctx.fillStyle = COLORS.textMuted;
          ctx.fillText(String(li + 1).padStart(2, " "), termX + 16, ly);
          ctx.fillStyle = li === visibleCount - 1 ? "#ffffff" : "#cbd5e1";
          var codeLine = codePreview.lines[li];
          if (codeLine.length > 52) codeLine = codeLine.slice(0, 51) + "…";
          ctx.fillText(codeLine, termX + 44, ly);
        }
        ctx.restore();

        // Right-side practical scenario card
        drawCard(ctx, 598, 104, 298, 382, {
          accent: COLORS.emerald,
          active: true,
          topBar: true,
          radius: 14
        });
        drawBadge(ctx, L(lang, "実務での活用イメージ", "Practical Scenario"), 618, 126, COLORS.emerald, {
          solid: true,
          height: 24
        });
        drawWrappedText(ctx, exampleText, 618, 168, 258, 24, {
          font: "500 14.5px " + FONT_SANS,
          color: COLORS.text,
          maxLines: 9
        });
        if (codePreview.note) {
          drawWrappedText(ctx, codePreview.note, 618, 386, 258, 19, {
            font: "500 12.5px " + FONT_SANS,
            color: accent,
            maxLines: 4
          });
        }
      } else {
        // Animated Practical Scenario Architecture Flow
        var boxes = [
          { x: 66, title: L(lang, "対象・課題", "Context"), sub: meta.categoryName || "IT System", accent: COLORS.amber },
          { x: 362, title: title, sub: L(lang, "技術適用", "Applied Mechanism"), accent: accent },
          { x: 658, title: L(lang, "導入効果", "Outcome"), sub: L(lang, "実務での価値", "Real-world Impact"), accent: COLORS.emerald }
        ];
        for (var bi = 0; bi < boxes.length; bi++) {
          var bp = easeOutCubic(segP(p, bi * 0.22, bi * 0.22 + 0.38));
          drawCard(ctx, boxes[bi].x, 120, 236, 114, {
            accent: boxes[bi].accent,
            active: bi === 1 || bp > 0.85,
            topBar: true,
            title: boxes[bi].title,
            subtitle: boxes[bi].sub,
            center: true,
            alpha: Math.max(0.25, bp)
          });
          if (bi < 2) {
            drawArrow(ctx, boxes[bi].x + 240, 177, boxes[bi + 1].x - 6, 177, {
              color: bi === 0 ? accent : COLORS.emerald,
              progress: easeOutCubic(segP(p, 0.15 + bi * 0.28, 0.55 + bi * 0.28)),
              packet: (t * 0.65 + bi * 0.4) % 1,
              width: 2.8
            });
          }
        }

        drawCard(ctx, 66, 268, W - 132, 212, {
          accent: COLORS.emerald,
          active: true,
          topBar: true,
          radius: 14,
          alpha: easeOutCubic(segP(p, 0.25, 0.7))
        });
        drawBadge(ctx, L(lang, "実務・ユースケース例", "Real-World Example"), 90, 290, COLORS.emerald, {
          solid: true,
          height: 24
        });
        drawWrappedText(ctx, exampleText, 90, 330, W - 180, 26, {
          font: "500 16px " + FONT_SANS,
          color: COLORS.text,
          maxLines: 5
        });
      }
      return;
    }

    // Scene 3: 3-Point Key Takeaways Board
    var items = [
      { label: meta.labels.role, text: meta.definition || "", color: accent },
      { label: meta.labels.mech, text: meta.mechanism || "", color: COLORS.indigo },
      { label: meta.labels.usage, text: exampleText, color: COLORS.emerald }
    ];
    for (var ri = 0; ri < items.length; ri++) {
      var rp = easeOutCubic(segP(p, ri * 0.2, ri * 0.2 + 0.4));
      var ry = 104 + ri * 132;
      drawCard(ctx, 62, ry + (1 - rp) * 14, W - 124, 114, {
        accent: items[ri].color,
        active: rp > 0.7,
        radius: 14,
        alpha: Math.max(0.2, rp)
      });
      // Check circle
      drawCircleNode(ctx, 102, ry + 57 + (1 - rp) * 14, 18, "✓", {
        accent: items[ri].color,
        active: rp > 0.5,
        fill: hexToRgba(items[ri].color, 0.22),
        font: "800 16px " + FONT_SANS
      });
      drawBadge(ctx, items[ri].label, 136, ry + 18 + (1 - rp) * 14, items[ri].color, {
        height: 22,
        font: "700 11.5px " + FONT_SANS
      });
      drawWrappedText(ctx, items[ri].text, 136, ry + 48 + (1 - rp) * 14, W - 224, 21, {
        font: "500 14px " + FONT_SANS,
        color: COLORS.text,
        maxLines: 3
      });
    }
  });

  // =========================================================================
  // BESPOKE FLAGSHIP ANIMATIONS (PART 1: #1 - #20)
  // =========================================================================

  // 1. CPU Pipeline
  register("cpu-pipeline", function (ctx, W, H, s, p, t, lang) {
    var stages = ["IF", "ID", "EX", "MEM", "WB"];
    var stageNames = lang === "ja"
      ? ["命令取得", "解読", "演算実行", "メモリ", "書戻し"]
      : ["Fetch", "Decode", "Execute", "Memory", "WriteBack"];
    var stageCols = [COLORS.sky, COLORS.indigo, COLORS.violet, COLORS.amber, COLORS.emerald];

    var startX = 148, colW = 148, topY = 96;

    // Stage columns header
    for (var c = 0; c < 5; c++) {
      var x = startX + c * colW;
      var activeCol = (s === 0 && Math.floor(p * 5) === c) || s > 0;
      drawCard(ctx, x, topY, colW - 12, 54, {
        accent: stageCols[c],
        active: activeCol,
        topBar: true,
        title: stages[c],
        subtitle: stageNames[c],
        center: true,
        radius: 10
      });
    }

    // Instruction lanes (I1..I4)
    var instLabels = ["Inst 1: ADD R1,R2", "Inst 2: SUB R3,R1", "Inst 3: LD  R4,[R5]", "Inst 4: BEQ LOOP"];
    var rowY0 = 178, rowH = 74;

    for (var r = 0; r < 4; r++) {
      var ry = rowY0 + r * rowH;
      ctx.font = "700 12.5px " + FONT_MONO;
      ctx.fillStyle = COLORS.textSub;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(instLabels[r], startX - 16, ry + 26);

      if (s === 0 && r > 0) continue;

      var cycleFloat = s === 0
        ? p * 4.9
        : (s === 1 ? 1 + p * 4.5 : (s === 2 ? 3.2 + p * 2.5 : 4.2 + p * 2.8));

      for (var st = 0; st < 5; st++) {
        // When Inst 2 is stalled at ID in Step 2, skip the standard ID box so STALL renders cleanly without overlap
        if (s === 2 && r === 1 && st === 1 && p > 0.2) continue;
        // Row offset creates classic diagonal pipeline overlap
        var arriveAt = r + st;
        if (s === 2 && r >= 1 && st >= 1) arriveAt += 1; // hazard stall bubble on I2!
        if (cycleFloat < arriveAt - 0.15) continue;

        var cellP = easeOutCubic(clamp01((cycleFloat - arriveAt + 0.15) / 0.55));
        var bx = startX + st * colW;
        var isFlushed = s === 3 && r === 3 && p > 0.55 && st >= 1;
        var col = isFlushed ? COLORS.rose : stageCols[st];

        drawCard(ctx, bx, ry + 4, (colW - 12) * cellP, 46, {
          accent: col,
          active: Math.abs(cycleFloat - arriveAt) < 0.75,
          fill: hexToRgba(col, isFlushed ? 0.25 : 0.2),
          radius: 8,
          title: isFlushed ? "FLUSH" : stages[st],
          titleFont: "700 13px " + FONT_MONO,
          center: true
        });
      }

      // Draw STALL bubble in Step 2 on Inst 2
      if (s === 2 && r === 1 && p > 0.2) {
        drawCard(ctx, startX + 1 * colW, ry + 4, colW - 12, 46, {
          accent: COLORS.rose,
          active: true,
          fill: hexToRgba(COLORS.rose, 0.26),
          radius: 8,
          title: "STALL (BUBBLE)",
          titleFont: "700 11.5px " + FONT_MONO,
          center: true
        });
        // Dependency arrow from I1 EX -> I2 ID
        drawArrow(ctx, startX + 2 * colW + 40, rowY0 + 50, startX + 2 * colW + 40, ry + 4, {
          color: COLORS.amber,
          width: 2.5,
          label: "R1 " + L(lang, "待ち", "wait"),
          labelDx: 48,
          labelDy: 0
        });
      }
    }

    // Bottom throughput meter
    var note = s === 0
      ? L(lang, "1命令を5つの専用ユニットで分業する", "One instruction passes sequentially through 5 dedicated units")
      : (s === 1
        ? L(lang, "最大5命令が同時に異なるステージで並列稼働！", "Up to 5 instructions overlap simultaneously in different stages!")
        : (s === 2
          ? L(lang, "データ依存（R1）発生 → ストールやフォワーディングで衝突回避", "Data hazard on R1 → resolved via pipeline stall or forwarding")
          : L(lang, "分岐予測ヒット時は毎クロック1命令完了／予測ミス時はフラッシュ", "Branch prediction sustains ~1 IPC; mispredictions flush speculative instructions")));
    drawBadge(ctx, note, W / 2, H - 30, s === 2 ? COLORS.amber : COLORS.sky, {
      align: "center",
      vCenter: true,
      height: 30,
      font: "600 13px " + FONT_SANS
    });
  });

  // 2. Paging (Virtual Address -> Page Table -> Physical RAM + Page Fault)
  register("paging", function (ctx, W, H, s, p, t, lang) {
    // Virtual Address split box (top left)
    drawCard(ctx, 52, 108, 260, 106, {
      accent: COLORS.sky,
      active: s === 0,
      topBar: true,
      radius: 12
    });
    drawBadge(ctx, L(lang, "仮想アドレス (Virtual)", "Virtual Address"), 70, 126, COLORS.sky, { height: 22 });

    var vpnW = 114, offW = 104;
    drawCard(ctx, 68, 158, vpnW, 40, {
      accent: COLORS.sky,
      active: s === 0 || s === 1,
      fill: hexToRgba(COLORS.sky, 0.22),
      title: "Page #2",
      titleFont: "700 13px " + FONT_MONO,
      center: true
    });
    drawCard(ctx, 190, 158, offW, 40, {
      accent: COLORS.violet,
      active: s === 0 || s === 2,
      fill: hexToRgba(COLORS.violet, 0.22),
      title: "Offset 0x1A",
      titleFont: "700 12px " + FONT_MONO,
      center: true
    });

    // Page Table (center)
    var ptX = 368, ptY = 98, ptW = 224, ptH = 236;
    drawCard(ctx, ptX, ptY, ptW, ptH, {
      accent: COLORS.indigo,
      active: s === 1 || s === 3,
      topBar: true,
      radius: 12
    });
    drawBadge(ctx, L(lang, "ページテーブル (MMU)", "Page Table (MMU)"), ptX + ptW / 2, ptY + 24, COLORS.indigo, {
      align: "center",
      vCenter: true,
      height: 22
    });

    var rows = [
      { p: "Page 0", f: "Frame 5", valid: true },
      { p: "Page 1", f: "Frame 1", valid: true },
      { p: "Page 2", f: "Frame 7", valid: true },
      { p: "Page 3", f: s === 3 && p > 0.65 ? "Frame 4" : "DISK (0)", valid: s === 3 && p > 0.65 }
    ];
    for (var i = 0; i < rows.length; i++) {
      var ry = ptY + 48 + i * 44;
      var hl = (s >= 1 && s <= 2 && i === 2) || (s === 3 && i === 3);
      var rCol = (s === 3 && i === 3 && p <= 0.65) ? COLORS.rose : (hl ? COLORS.emerald : COLORS.border);
      drawCard(ctx, ptX + 14, ry, ptW - 28, 36, {
        accent: rCol,
        active: hl,
        fill: hl ? hexToRgba(rCol, 0.2) : COLORS.surfaceDark,
        radius: 7
      });
      ctx.font = "700 12px " + FONT_MONO;
      ctx.fillStyle = COLORS.textSub;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(rows[i].p, ptX + 24, ry + 18);
      ctx.fillStyle = rows[i].valid ? COLORS.emerald : COLORS.rose;
      ctx.textAlign = "right";
      ctx.fillText("→ " + rows[i].f, ptX + ptW - 24, ry + 18);
    }

    // Physical RAM (right)
    var ramX = 656, ramY = 98, ramW = 252, ramH = 236;
    drawCard(ctx, ramX, ramY, ramW, ramH, {
      accent: COLORS.emerald,
      active: s === 2 || (s === 3 && p > 0.55),
      topBar: true,
      radius: 12
    });
    drawBadge(ctx, L(lang, "物理メモリ (RAM)", "Physical RAM"), ramX + ramW / 2, ramY + 24, COLORS.emerald, {
      align: "center",
      vCenter: true,
      height: 22
    });
    var frames = ["Frame 1", "Frame 4", "Frame 5", "Frame 7"];
    for (var fi = 0; fi < frames.length; fi++) {
      var fy = ramY + 48 + fi * 44;
      var isTarget = (s === 2 && fi === 3) || (s === 3 && fi === 1 && p > 0.55);
      drawCard(ctx, ramX + 16, fy, ramW - 32, 36, {
        accent: COLORS.emerald,
        active: isTarget,
        fill: isTarget ? hexToRgba(COLORS.emerald, 0.25) : COLORS.surfaceDark,
        title: frames[fi] + (isTarget ? "  [0x1A]" : ""),
        titleFont: "700 12.5px " + FONT_MONO,
        center: true,
        radius: 7
      });
    }

    // Arrows
    if (s >= 1 && s <= 2) {
      drawArrow(ctx, 182, 198, ptX - 4, ptY + 154, {
        color: COLORS.sky,
        progress: s === 1 ? easeOutCubic(p) : 1,
        packet: s === 1 ? ((t * 0.8) % 1) : -1,
        label: "Lookup #2"
      });
    }
    if (s === 2) {
      drawArrow(ctx, ptX + ptW + 4, ptY + 154, ramX - 4, ramY + 198, {
        color: COLORS.emerald,
        progress: easeOutCubic(segP(p, 0, 0.65)),
        packet: (t * 0.85) % 1,
        label: "Frame 7"
      });
      // Offset bypass arc
      drawCard(ctx, 52, 260, 260, 74, {
        accent: COLORS.violet,
        active: true,
        title: L(lang, "合成: Frame 7 + Offset 0x1A", "Physical = Frame 7 + 0x1A"),
        subtitle: L(lang, "オフセットは変換せずそのまま結合", "Offset passes through unchanged"),
        center: true
      });
    }

    // Disk / SSD (bottom) for Page Fault in Step 3
    drawDbCylinder(ctx, 410, 382, 140, 96, "SSD / Swap", {
      accent: s === 3 ? COLORS.amber : COLORS.borderStrong,
      active: s === 3
    });
    if (s === 3) {
      drawBadge(ctx, "PAGE FAULT!", 200, 416, COLORS.rose, {
        align: "center",
        vCenter: true,
        solid: p < 0.5,
        height: 28,
        font: "800 13px " + FONT_MONO
      });
      drawArrow(ctx, 554, 428, ramX + 60, ramY + 238, {
        color: COLORS.amber,
        progress: easeOutCubic(segP(p, 0.2, 0.7)),
        packet: (t * 0.9) % 1,
        label: L(lang, "OSが読込", "OS Page-In"),
        labelDy: 18
      });
    }
  });

  // 3. Context Switch
  register("context-switch", function (ctx, W, H, s, p, t, lang) {
    // Process A (left), OS Kernel + CPU (center), Process B (right)
    drawCard(ctx, 48, 108, 224, 150, {
      accent: COLORS.sky,
      active: s === 0,
      topBar: true,
      title: L(lang, "プロセス A", "Process A"),
      subtitle: s === 0 ? L(lang, "実行中 (Running)", "Running on CPU") : L(lang, "一時停止 (Ready)", "Suspended (Ready)"),
      center: true
    });
    drawCard(ctx, 48, 294, 224, 156, {
      accent: COLORS.indigo,
      active: s === 1,
      topBar: true,
      title: "PCB - A",
      subtitle: "PC: 0x04A2\nSP: 0x7FF8\nAX: 42  BX: 19",
      subFont: "600 12px " + FONT_MONO,
      center: true
    });

    // Center CPU Core
    var cpuOwner = s === 0 ? "Process A" : (s === 3 ? "Process B" : "OS Kernel");
    var cpuCol = s === 0 ? COLORS.sky : (s === 3 ? COLORS.emerald : COLORS.amber);
    drawCard(ctx, 344, 152, 272, 186, {
      accent: cpuCol,
      active: true,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, "CPU CORE", 480, 182, cpuCol, { align: "center", vCenter: true, solid: true });
    drawWrappedText(ctx, cpuOwner, 480, 232, 240, 26, {
      font: "800 22px " + FONT_SANS,
      color: "#ffffff",
      align: "center",
      vCenter: true
    });
    drawWrappedText(ctx, s === 0 ? "PC=0x04A2  REG=A" : (s === 3 ? "PC=0x09C0  REG=B" : "Saving / Restoring..."), 480, 286, 240, 18, {
      font: "600 12.5px " + FONT_MONO,
      color: cpuCol,
      align: "center",
      vCenter: true
    });

    // Process B & PCB-B (right)
    drawCard(ctx, 688, 108, 224, 150, {
      accent: COLORS.emerald,
      active: s === 3,
      topBar: true,
      title: L(lang, "プロセス B", "Process B"),
      subtitle: s === 3 ? L(lang, "実行再開 (Running)", "Running on CPU") : L(lang, "待機中 (Ready)", "Waiting (Ready)"),
      center: true
    });
    drawCard(ctx, 688, 294, 224, 156, {
      accent: COLORS.teal,
      active: s === 2,
      topBar: true,
      title: "PCB - B",
      subtitle: "PC: 0x09C0\nSP: 0x6AA0\nAX: 88  BX: 03",
      subFont: "600 12px " + FONT_MONO,
      center: true
    });

    // Dynamic arrows per step
    if (s === 0) {
      drawArrow(ctx, 276, 184, 340, 212, { color: COLORS.sky, packet: (t * 0.9) % 1 });
      if (p > 0.45) {
        drawBadge(ctx, "⚡ TIMER INTERRUPT!", 480, 114, COLORS.rose, { align: "center", vCenter: true, solid: true, height: 28 });
      }
    } else if (s === 1) {
      drawArrow(ctx, 344, 290, 276, 354, {
        color: COLORS.amber,
        progress: easeOutCubic(p),
        packet: (t * 0.9) % 1,
        label: L(lang, "レジスタ退避", "Save Registers"),
        labelDy: -18
      });
    } else if (s === 2) {
      drawArrow(ctx, 684, 354, 620, 290, {
        color: COLORS.teal,
        progress: easeOutCubic(p),
        packet: (t * 0.9) % 1,
        label: L(lang, "状態復元", "Restore State"),
        labelDy: -18
      });
    } else {
      drawArrow(ctx, 620, 212, 684, 184, {
        color: COLORS.emerald,
        progress: easeOutCubic(p),
        packet: (t * 0.95) % 1,
        label: L(lang, "制御権移譲", "Resume B")
      });
      drawBadge(ctx, L(lang, "キャッシュ/TLBフラッシュが切替コストになる", "Frequent switches incur CPU cache & TLB miss overhead"), 480, 466, COLORS.amber, {
        align: "center",
        vCenter: true,
        height: 28
      });
    }
  });

  // 4. Dijkstra's Algorithm
  register("dijkstra-algorithm", function (ctx, W, H, s, p, t, lang) {
    var nodes = [
      { id: "A", x: 140, y: 265 },
      { id: "B", x: 350, y: 150 },
      { id: "C", x: 350, y: 380 },
      { id: "D", x: 580, y: 150 },
      { id: "E", x: 785, y: 265 }
    ];
    var edges = [
      { u: 0, v: 1, w: 2 },
      { u: 0, v: 2, w: 5 },
      { u: 1, v: 2, w: 2 },
      { u: 1, v: 3, w: 4 },
      { u: 2, v: 3, w: 1 },
      { u: 3, v: 4, w: 3 },
      { u: 2, v: 4, w: 8 }
    ];
    // Distances & settled status at each step
    var distsByStep = [
      ["0", "∞", "∞", "∞", "∞"],
      ["0", "2", "5", "∞", "∞"],
      ["0", "2", "4", "6", "∞"],
      ["0", "2", "4", "5", "8"]
    ];
    var settledCounts = [0, 1, 2, 5];
    var dists = distsByStep[s];
    var settled = settledCounts[s];
    // Shortest path A -> B -> C -> D -> E (cost 2+2+1+3 = 8)
    var optEdges = [[0, 1], [1, 2], [2, 3], [3, 4]];

    function isOptEdge(u, v) {
      for (var oi = 0; oi < optEdges.length; oi++) {
        if (optEdges[oi][0] === u && optEdges[oi][1] === v) return true;
      }
      return false;
    }

    for (var ei = 0; ei < edges.length; ei++) {
      var e = edges[ei];
      var a = nodes[e.u], b = nodes[e.v];
      var isOpt = s === 3 && isOptEdge(e.u, e.v);
      var isRelax = (s === 1 && e.u === 0) || (s === 2 && e.u === 1);
      var col = isOpt ? COLORS.emerald : (isRelax ? COLORS.sky : "rgba(148,163,184,0.34)");
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = isOpt ? 4 : (isRelax ? 2.8 : 1.8);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      if (isOpt || isRelax) {
        var pt = (t * 0.75 + ei * 0.2) % 1;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(lerp(a.x, b.x, pt), lerp(a.y, b.y, pt), 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Edge weight pill
      var mx = (a.x + b.x) / 2;
      var my = (a.y + b.y) / 2;
      drawBadge(ctx, String(e.w), mx, my, isOpt ? COLORS.emerald : (isRelax ? COLORS.sky : COLORS.textMuted), {
        align: "center",
        vCenter: true,
        height: 22,
        padX: 8,
        solid: isOpt,
        font: "700 12px " + FONT_MONO
      });
      ctx.restore();
    }

    for (var ni = 0; ni < nodes.length; ni++) {
      var n = nodes[ni];
      var isSettled = ni < settled || (s === 3);
      var isActive = (s === 0 && ni === 0) || (s === 1 && ni === 0) || (s === 2 && ni === 1) || (s === 3 && ni === 4);
      drawCircleNode(ctx, n.x, n.y, 34, n.id, {
        accent: isSettled ? COLORS.emerald : (isActive ? COLORS.sky : COLORS.indigo),
        active: isActive || isSettled,
        sub: "d=" + dists[ni],
        subColor: isSettled ? COLORS.emerald : COLORS.amber,
        font: "800 18px " + FONT_SANS
      });
    }

    drawBadge(
      ctx,
      s === 3
        ? L(lang, "最短経路確定: A → B → C → D → E（合計コスト 8）", "Optimal Path: A → B → C → D → E (Total Cost = 8)")
        : L(lang, "優先度付きキューから最小距離ノードを取り出して緩和更新", "Pop minimum-distance node from Priority Queue and relax edges"),
      W / 2,
      H - 34,
      s === 3 ? COLORS.emerald : COLORS.indigo,
      { align: "center", vCenter: true, height: 30, solid: s === 3 }
    );
  });

  // 5. Dynamic Programming (DP Table vs Exponential Tree)
  register("dynamic-programming", function (ctx, W, H, s, p, t, lang) {
    if (s === 0) {
      // Exponential overlapping recursion tree showing duplicate F(3), F(2)
      var tree = [
        { id: "F(5)", x: 480, y: 120, dup: false },
        { id: "F(4)", x: 300, y: 215, dup: false },
        { id: "F(3)", x: 660, y: 215, dup: true },
        { id: "F(3)", x: 200, y: 320, dup: true },
        { id: "F(2)", x: 390, y: 320, dup: true },
        { id: "F(2)", x: 580, y: 320, dup: true },
        { id: "F(1)", x: 740, y: 320, dup: false }
      ];
      var links = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
      for (var li = 0; li < links.length; li++) {
        var u = tree[links[li][0]], v = tree[links[li][1]];
        ctx.strokeStyle = "rgba(148,163,184,0.38)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(u.x, u.y + 24);
        ctx.lineTo(v.x, v.y - 24);
        ctx.stroke();
      }
      for (var ti = 0; ti < tree.length; ti++) {
        var nd = tree[ti];
        drawCircleNode(ctx, nd.x, nd.y, 28, nd.id, {
          accent: nd.dup ? COLORS.rose : COLORS.sky,
          active: nd.dup && p > 0.3,
          font: "700 13px " + FONT_MONO
        });
      }
      drawBadge(ctx, L(lang, "同じ部分問題 F(3)・F(2) を何度も重複計算 → O(2ⁿ)", "Duplicate subproblems F(3), F(2) recomputed → O(2ⁿ)"), W / 2, 434, COLORS.rose, {
        align: "center",
        vCenter: true,
        solid: true,
        height: 32
      });
      return;
    }

    // DP Table dp[0..7]
    var vals = [0, 1, 1, 2, 3, 5, 8, 13];
    var cellW = 94, cellH = 88, gap = 10;
    var startX = (W - (8 * cellW + 7 * gap)) / 2;
    var rowY = 224;

    drawBadge(ctx, "dp[i] = dp[i-1] + dp[i-2]", W / 2, 128, COLORS.violet, {
      align: "center",
      vCenter: true,
      height: 34,
      font: "700 17px " + FONT_MONO
    });

    var filledUpTo = s === 1 ? 2 : (s === 2 ? Math.min(7, 2 + Math.floor(p * 6)) : 7);

    for (var i = 0; i < 8; i++) {
      var cx = startX + i * (cellW + gap);
      var isFilled = i <= filledUpTo;
      var isCurrent = (s === 2 && i === filledUpTo) || (s === 3 && i === 7);
      var isSource = s === 2 && (i === filledUpTo - 1 || i === filledUpTo - 2);
      var col = isCurrent ? COLORS.emerald : (isSource ? COLORS.amber : (isFilled ? COLORS.violet : COLORS.border));

      drawCard(ctx, cx, rowY, cellW, cellH, {
        accent: col,
        active: isCurrent || isSource,
        topBar: isFilled,
        radius: 10
      });
      ctx.font = "600 11.5px " + FONT_MONO;
      ctx.fillStyle = COLORS.textMuted;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText("dp[" + i + "]", cx + cellW / 2, rowY + 12);

      ctx.font = "800 24px " + FONT_MONO;
      ctx.fillStyle = isFilled ? "#ffffff" : "rgba(148,163,184,0.3)";
      ctx.textBaseline = "middle";
      ctx.fillText(isFilled ? String(vals[i]) : "?", cx + cellW / 2, rowY + 56);
    }

    if (s === 2 && filledUpTo >= 2) {
      var tx = startX + filledUpTo * (cellW + gap) + cellW / 2;
      var s1x = startX + (filledUpTo - 1) * (cellW + gap) + cellW / 2;
      var s2x = startX + (filledUpTo - 2) * (cellW + gap) + cellW / 2;
      drawArrow(ctx, s1x, rowY + cellH + 8, tx, rowY + cellH + 34, { color: COLORS.amber, width: 2.2 });
      drawArrow(ctx, s2x, rowY + cellH + 8, tx, rowY + cellH + 34, { color: COLORS.amber, width: 2.2 });
      drawBadge(ctx, vals[filledUpTo - 2] + " + " + vals[filledUpTo - 1] + " = " + vals[filledUpTo], tx, rowY + cellH + 54, COLORS.emerald, {
        align: "center",
        vCenter: true,
        solid: true,
        height: 26,
        font: "700 13px " + FONT_MONO
      });
    }

    drawBadge(
      ctx,
      s === 3
        ? L(lang, "各状態を1回だけ計算 → 時間計算量 O(n) へ劇的高速化！", "Each subproblem computed once → O(n) linear time!")
        : L(lang, "計算済みの部分解をテーブルに保存して再利用", "Store solved subproblems in table and reuse directly"),
      W / 2,
      454,
      s === 3 ? COLORS.emerald : COLORS.sky,
      { align: "center", vCenter: true, height: 30, solid: s === 3 }
    );
  });

  // 6. Rust Ownership & Borrow Checker
  register("rust-ownership-borrow", function (ctx, W, H, s, p, t, lang) {
    // Heap block on right
    var heapX = 608, heapY = 176, heapW = 286, heapH = 180;
    drawCard(ctx, heapX, heapY, heapW, heapH, {
      accent: s === 3 ? COLORS.rose : COLORS.orange,
      active: true,
      topBar: true,
      radius: 14
    });
    drawBadge(ctx, "HEAP MEMORY", heapX + heapW / 2, heapY + 26, COLORS.orange, { align: "center", vCenter: true, height: 22 });
    drawCard(ctx, heapX + 26, heapY + 62, heapW - 52, 74, {
      accent: s === 3 ? COLORS.rose : COLORS.emerald,
      active: s === 3,
      fill: COLORS.surfaceDark,
      title: s === 3 && p > 0.5 ? '"hello, rust!"' : '"hello"',
      subtitle: "ptr: 0x7f1a  len: 5  cap: 16",
      titleFont: "800 18px " + FONT_MONO,
      subFont: "600 11.5px " + FONT_MONO,
      center: true
    });

    // Stack variables on left
    if (s === 0) {
      drawCard(ctx, 76, 198, 250, 128, {
        accent: COLORS.emerald,
        active: true,
        topBar: true,
        title: "let s1 = String::from(...)",
        subtitle: L(lang, "所有者 (Owner) = s1", "Owner = s1 (drops at end of scope)"),
        titleFont: "700 14px " + FONT_MONO,
        center: true
      });
      drawArrow(ctx, 330, 262, heapX - 6, 262, { color: COLORS.emerald, packet: (t * 0.8) % 1, label: "OWNS" });
    } else if (s === 1) {
      var moved = p > 0.3;
      drawCard(ctx, 76, 122, 250, 112, {
        accent: moved ? COLORS.rose : COLORS.emerald,
        active: !moved,
        alpha: moved ? 0.52 : 1,
        title: "s1",
        subtitle: moved ? L(lang, "無効化 (Moved! 使用不可)", "Invalidated (Compile Error if used)") : "Owner",
        titleFont: "700 17px " + FONT_MONO,
        center: true
      });
      drawCard(ctx, 76, 274, 250, 118, {
        accent: COLORS.orange,
        active: moved,
        topBar: moved,
        title: "let s2 = s1;",
        subtitle: L(lang, "新しい所有者 (New Owner)", "Ownership moved to s2"),
        titleFont: "700 16px " + FONT_MONO,
        center: true
      });
      drawArrow(ctx, 330, moved ? 332 : 178, heapX - 6, 266, {
        color: COLORS.orange,
        progress: easeOutCubic(p),
        packet: (t * 0.85) % 1,
        label: "MOVE"
      });
    } else if (s === 2) {
      drawCard(ctx, 76, 108, 250, 88, { accent: COLORS.orange, active: false, title: "s2 (Owner)", titleFont: "700 15px " + FONT_MONO, center: true });
      drawCard(ctx, 76, 224, 250, 86, { accent: COLORS.sky, active: true, title: "r1 = &s2  (Read)", subtitle: L(lang, "不変借用 #1", "Immutable borrow #1"), titleFont: "700 14px " + FONT_MONO, center: true });
      drawCard(ctx, 76, 338, 250, 86, { accent: COLORS.sky, active: true, title: "r2 = &s2  (Read)", subtitle: L(lang, "不変借用 #2（同時OK）", "Immutable borrow #2 (Safe!)"), titleFont: "700 14px " + FONT_MONO, center: true });
      drawArrow(ctx, 330, 266, heapX - 6, 250, { color: COLORS.sky, dashed: true, packet: (t * 0.8) % 1, label: "&T" });
      drawArrow(ctx, 330, 380, heapX - 6, 290, { color: COLORS.sky, dashed: true, packet: (t * 0.8 + 0.4) % 1, label: "&T" });
    } else {
      drawCard(ctx, 76, 134, 260, 106, {
        accent: COLORS.rose,
        active: true,
        topBar: true,
        title: "m1 = &mut s2",
        subtitle: L(lang, "排他的な可変借用（1つだけ許可）", "Exclusive mutable borrow (Only 1!)"),
        titleFont: "700 15px " + FONT_MONO,
        center: true
      });
      drawCard(ctx, 76, 286, 260, 100, {
        accent: COLORS.rose,
        active: false,
        alpha: 0.55,
        title: "m2 = &mut s2  ✗",
        subtitle: L(lang, "2つ目はコンパイル時エラーで拒否", "Second borrow rejected at compile time"),
        titleFont: "700 14px " + FONT_MONO,
        center: true
      });
      drawArrow(ctx, 340, 186, heapX - 6, 250, { color: COLORS.rose, packet: (t * 0.9) % 1, label: "&mut T (LOCK)" });
    }
  });

  // 7. Lock-Free & CAS
  register("lock-free-cas", function (ctx, W, H, s, p, t, lang) {
    // Shared Atomic Variable in center
    var memVal = s === 0 ? 5 : (s === 1 ? (p > 0.45 ? 6 : 5) : (s === 2 ? 6 : (p > 0.55 ? 7 : 6)));
    drawCard(ctx, 345, 100, 270, 114, {
      accent: COLORS.emerald,
      active: true,
      topBar: true,
      radius: 14
    });
    drawBadge(ctx, "ATOMIC MEMORY", 480, 124, COLORS.emerald, { align: "center", vCenter: true, height: 22 });
    ctx.font = "800 34px " + FONT_MONO;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("counter = " + memVal, 480, 174);

    // Thread A (left) and Thread B (right)
    var aStatus = s === 0 ? "Read: 5 → next: 6" : (s === 1 ? "CAS(5 → 6)  OK ✓" : "Done ✓");
    var bStatus = s === 0 ? "Read: 5 → next: 6" : (s === 1 ? "Waiting to CAS(5→6)" : (s === 2 ? "CAS(5 → 6)  FAIL ✗ (actual=6)" : "Re-read 6 → CAS(6 → 7)  OK ✓"));

    drawCard(ctx, 64, 290, 360, 144, {
      accent: s === 1 ? COLORS.emerald : COLORS.sky,
      active: s === 0 || s === 1,
      topBar: true,
      title: "Thread A",
      subtitle: aStatus,
      subFont: "700 14px " + FONT_MONO,
      center: true
    });
    drawCard(ctx, 536, 290, 360, 144, {
      accent: s === 2 ? COLORS.rose : (s === 3 ? COLORS.emerald : COLORS.violet),
      active: s === 0 || s === 2 || s === 3,
      topBar: true,
      title: "Thread B",
      subtitle: bStatus,
      subFont: "700 13.5px " + FONT_MONO,
      center: true
    });

    if (s === 0) {
      drawArrow(ctx, 410, 218, 250, 286, { color: COLORS.sky, packet: (t * 0.8) % 1, label: "read 5" });
      drawArrow(ctx, 550, 218, 710, 286, { color: COLORS.violet, packet: (t * 0.8 + 0.2) % 1, label: "read 5" });
    } else if (s === 1) {
      drawArrow(ctx, 250, 286, 415, 218, { color: COLORS.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "CAS(5, 6) ✓" });
    } else if (s === 2) {
      drawArrow(ctx, 710, 286, 545, 218, { color: COLORS.rose, progress: easeOutCubic(p), label: "CAS(5, 6) ≠ 6 ✗" });
    } else {
      drawArrow(ctx, 710, 286, 545, 218, { color: COLORS.emerald, progress: easeOutCubic(p), packet: (t * 0.95) % 1, label: "Retry CAS(6, 7) ✓" });
    }

    drawBadge(ctx, L(lang, "ミューテックス不要・スレッド停止なしで安全に競合解決", "No mutex blocking — hardware atomic CAS resolves contention cleanly"), 480, 476, COLORS.indigo, {
      align: "center",
      vCenter: true,
      height: 28
    });
  });

  // 8. JS Event Loop
  register("js-event-loop", function (ctx, W, H, s, p, t, lang) {
    // Call Stack (left), Web APIs (top right), Microtask Queue (mid right), Macrotask Queue (bottom right)
    drawCard(ctx, 54, 104, 248, 376, { accent: COLORS.amber, active: s === 0 || s >= 2, topBar: true, radius: 14 });
    drawBadge(ctx, "CALL STACK", 178, 128, COLORS.amber, { align: "center", vCenter: true, solid: s === 0 });

    if (s === 0) {
      drawCard(ctx, 76, 390, 204, 54, { accent: COLORS.amber, active: true, title: "main()", titleFont: "700 14px " + FONT_MONO, center: true });
      if (p > 0.3) {
        drawCard(ctx, 76, 324, 204, 54, { accent: COLORS.sky, active: true, title: "console.log('1')", titleFont: "700 13px " + FONT_MONO, center: true });
      }
    } else if (s === 2 && p > 0.35) {
      drawCard(ctx, 76, 390, 204, 54, { accent: COLORS.emerald, active: true, title: "Promise.then()", titleFont: "700 13.5px " + FONT_MONO, center: true });
    } else if (s === 3 && p > 0.35) {
      drawCard(ctx, 76, 390, 204, 54, { accent: COLORS.violet, active: true, title: "setTimeout cb()", titleFont: "700 13.5px " + FONT_MONO, center: true });
    } else {
      ctx.font = "600 13px " + FONT_MONO;
      ctx.fillStyle = COLORS.textMuted;
      ctx.textAlign = "center";
      ctx.fillText("(empty)", 178, 300);
    }

    // Center rotating Event Loop ring
    var loopX = 412, loopY = 296;
    ctx.save();
    ctx.strokeStyle = COLORS.sky;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(loopX, loopY, 44, t * 2.2, t * 2.2 + Math.PI * 1.55);
    ctx.stroke();
    ctx.restore();
    drawWrappedText(ctx, "Event\nLoop", loopX, loopY, 76, 16, {
      font: "800 12.5px " + FONT_SANS,
      color: COLORS.sky,
      align: "center",
      vCenter: true
    });

    // Right side boxes
    drawCard(ctx, 514, 104, 392, 104, { accent: COLORS.sky, active: s === 1, topBar: true, radius: 12 });
    drawBadge(ctx, "WEB APIs (Timer / Fetch)", 532, 124, COLORS.sky, { height: 22 });
    drawCard(ctx, 534, 152, 168, 40, { accent: COLORS.violet, active: s === 1, title: "setTimeout(0)", titleFont: "700 12px " + FONT_MONO, center: true });
    drawCard(ctx, 718, 152, 168, 40, { accent: COLORS.emerald, active: s === 1, title: "Promise.resolve()", titleFont: "700 12px " + FONT_MONO, center: true });

    drawCard(ctx, 514, 236, 392, 108, { accent: COLORS.emerald, active: s === 2, topBar: true, radius: 12 });
    drawBadge(ctx, L(lang, "マイクロタスクキュー（最優先）", "MICROTASK QUEUE (Highest Priority)"), 532, 256, COLORS.emerald, { solid: s === 2, height: 22 });
    if (s >= 1 && !(s === 3 || (s === 2 && p > 0.6))) {
      drawCard(ctx, 534, 286, 220, 42, { accent: COLORS.emerald, active: s === 2, title: "Promise.then()  #1", titleFont: "700 12.5px " + FONT_MONO, center: true });
    }

    drawCard(ctx, 514, 372, 392, 108, { accent: COLORS.violet, active: s === 3, topBar: true, radius: 12 });
    drawBadge(ctx, L(lang, "マクロタスクキュー（後で1件）", "MACROTASK QUEUE (1 per tick)"), 532, 392, COLORS.violet, { solid: s === 3, height: 22 });
    if (s >= 1 && !(s === 3 && p > 0.6)) {
      drawCard(ctx, 534, 422, 220, 42, { accent: COLORS.violet, active: s === 3, title: "setTimeout cb()  #2", titleFont: "700 12.5px " + FONT_MONO, center: true });
    }

    if (s === 2) {
      drawArrow(ctx, 510, 292, 308, 398, { color: COLORS.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "1st!" });
    } else if (s === 3) {
      drawArrow(ctx, 510, 428, 308, 418, { color: COLORS.violet, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "2nd" });
    }
  });

  // 9. Hydration
  register("hydration", function (ctx, W, H, s, p, t, lang) {
    // Server (left) -> Browser DOM (right)
    drawCard(ctx, 52, 128, 226, 270, {
      accent: COLORS.indigo,
      active: s === 0,
      topBar: true,
      title: L(lang, "Webサーバ (SSR)", "Server (SSR)"),
      subtitle: "<button>Buy</button>\n<ul>...</ul>",
      subFont: "600 12.5px " + FONT_MONO,
      center: true
    });

    // Browser window (right)
    var bx = 372, by = 104, bw = 534, bh = 372;
    drawCard(ctx, bx, by, bw, bh, {
      accent: s === 3 ? COLORS.emerald : COLORS.sky,
      active: s >= 1,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, L(lang, "ブラウザ DOM", "Browser DOM"), bx + 18, by + 22, s === 3 ? COLORS.emerald : COLORS.sky, { height: 22 });

    // Simulated UI elements inside browser
    var hydrated = s === 3 || (s === 2 && p > 0.45);
    var visible = s >= 1 || p > 0.5;
    if (visible) {
      drawCard(ctx, bx + 28, by + 68, bw - 56, 62, {
        accent: hydrated ? COLORS.emerald : COLORS.borderStrong,
        active: hydrated,
        title: L(lang, "商品ページ（HTML初期描画済み / FCP）", "Product Page (Pre-rendered HTML / FCP)"),
        titleFont: "700 14px " + FONT_SANS,
        center: true
      });
      var btnCol = hydrated ? COLORS.emerald : COLORS.amber;
      drawCard(ctx, bx + 28, by + 156, 220, 82, {
        accent: btnCol,
        active: hydrated || s === 1,
        title: hydrated ? L(lang, "購入ボタン [onClick ✓]", "Buy Button [onClick ✓]") : L(lang, "購入ボタン [未接続]", "Buy Button [No JS yet]"),
        subtitle: hydrated ? L(lang, "クリックに即反応！", "Interactive (TTI)") : L(lang, "見えても押せない状態", "Visible, not clickable"),
        center: true
      });
      drawCard(ctx, bx + 272, by + 156, 234, 82, {
        accent: hydrated ? COLORS.sky : COLORS.borderStrong,
        active: hydrated,
        title: hydrated ? "State: count = 1" : "Static Text Only",
        subtitle: hydrated ? L(lang, "仮想DOMと状態が同期", "State bound to DOM") : "HTML Snapshot",
        titleFont: "700 13.5px " + FONT_MONO,
        center: true
      });
    }

    // Hydration wave progress bar inside browser
    if (s >= 2) {
      var hp = s === 3 ? 1 : easeOutCubic(p);
      ctx.fillStyle = COLORS.surfaceDark;
      roundRect(ctx, bx + 28, by + 276, bw - 56, 22, 11);
      ctx.fill();
      ctx.fillStyle = s === 3 ? COLORS.emerald : COLORS.sky;
      roundRect(ctx, bx + 28, by + 276, (bw - 56) * hp, 22, 11);
      ctx.fill();
      drawBadge(ctx, s === 3 ? "HYDRATED 100% — INTERACTIVE!" : "Hydrating JS listeners... " + Math.round(hp * 100) + "%", bx + bw / 2, by + 328, s === 3 ? COLORS.emerald : COLORS.sky, {
        align: "center",
        vCenter: true,
        solid: s === 3,
        height: 28
      });
    }

    if (s === 0) {
      drawArrow(ctx, 282, 224, bx - 6, 224, { color: COLORS.indigo, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "HTML" });
    } else if (s === 2) {
      drawArrow(ctx, 282, 314, bx - 6, 314, { color: COLORS.sky, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "app.js" });
    }
  });

  // 10. HTTP/3 vs HTTP/2 Head-of-Line Blocking
  register("http-3", function (ctx, W, H, s, p, t, lang) {
    // Top lane: HTTP/2 over TCP (HOL Blocking)
    drawCard(ctx, 48, 98, W - 96, 178, {
      accent: s === 0 ? COLORS.rose : COLORS.borderStrong,
      active: s === 0,
      topBar: s === 0,
      radius: 14
    });
    drawBadge(ctx, "HTTP/2 over TCP", 68, 120, COLORS.rose, { solid: s === 0, height: 24 });

    var streamCols = [COLORS.sky, COLORS.emerald, COLORS.amber];
    var h2Packets = [
      { c: 0, x: 0.72, lost: false },
      { c: 1, x: 0.55, lost: true },
      { c: 2, x: 0.42, lost: false },
      { c: 0, x: 0.30, lost: false }
    ];
    // Single TCP pipe
    ctx.fillStyle = COLORS.surfaceDark;
    roundRect(ctx, 130, 168, 690, 62, 10);
    ctx.fill();
    for (var i = 0; i < h2Packets.length; i++) {
      var pk = h2Packets[i];
      var px = 150 + pk.x * 620;
      drawCard(ctx, px, 178, 64, 42, {
        accent: pk.lost ? COLORS.rose : streamCols[pk.c],
        active: pk.lost,
        fill: pk.lost ? hexToRgba(COLORS.rose, 0.32) : hexToRgba(streamCols[pk.c], 0.25),
        title: pk.lost ? "LOST ✗" : "S" + (pk.c + 1),
        titleFont: "700 12px " + FONT_MONO,
        center: true,
        radius: 6
      });
    }
    drawBadge(ctx, L(lang, "1パケット損失で全ストリームが待機（HOLブロッキング）", "1 lost packet stalls ALL streams (Head-of-Line Blocking)"), 480, 252, COLORS.rose, {
      align: "center",
      vCenter: true,
      height: 22
    });

    // Bottom lane: HTTP/3 over QUIC/UDP (Independent Streams)
    drawCard(ctx, 48, 300, W - 96, 198, {
      accent: COLORS.emerald,
      active: s >= 1,
      topBar: s >= 1,
      radius: 14
    });
    drawBadge(ctx, s === 2 ? "HTTP/3 (QUIC + TLS 1.3: 0/1-RTT)" : (s === 3 ? "HTTP/3 (Connection ID Migration)" : "HTTP/3 over QUIC (UDP)"), 68, 322, COLORS.emerald, { solid: s >= 1, height: 24 });

    for (var ln = 0; ln < 3; ln++) {
      var ly = 360 + ln * 42;
      ctx.fillStyle = COLORS.surfaceDark;
      roundRect(ctx, 130, ly, 690, 30, 6);
      ctx.fill();
      var flowP = (t * 0.45 + ln * 0.22) % 1;
      var stopped = ln === 1; // Only Stream 2 loses a packet!
      var px3 = stopped ? 455 : 150 + flowP * 610;
      drawCard(ctx, px3, ly + 3, 74, 24, {
        accent: stopped ? COLORS.amber : streamCols[ln],
        active: !stopped,
        fill: hexToRgba(stopped ? COLORS.amber : streamCols[ln], 0.28),
        title: stopped ? "S2 Retry" : "S" + (ln + 1) + " →",
        titleFont: "700 11.5px " + FONT_MONO,
        center: true,
        radius: 5
      });
    }
    if (s === 3) {
      drawBadge(ctx, "Wi-Fi ⇄ 5G  (ConnID: #A9F2 " + L(lang, "維持", "Preserved") + ")", 720, 322, COLORS.sky, {
        align: "center",
        vCenter: true,
        solid: true,
        height: 24
      });
    }
  });

  // 11. Transactional Outbox Pattern
  register("outbox-pattern", function (ctx, W, H, s, p, t, lang) {
    // App Service (left)
    drawCard(ctx, 46, 174, 180, 172, {
      accent: COLORS.sky,
      active: s <= 1,
      topBar: true,
      title: L(lang, "注文サービス", "Order Service"),
      subtitle: "POST /orders",
      subFont: "600 12px " + FONT_MONO,
      center: true
    });

    // Single DB Box containing Orders Table + Outbox Table
    var dbX = 286, dbY = 104, dbW = 284, dbH = 342;
    drawCard(ctx, dbX, dbY, dbW, dbH, {
      accent: s === 1 ? COLORS.emerald : COLORS.indigo,
      active: s === 1 || s === 2,
      topBar: true,
      radius: 16
    });
    drawBadge(ctx, s === 1 ? "SINGLE ACID TRANSACTION" : "Relational DB", dbX + dbW / 2, dbY + 24, s === 1 ? COLORS.emerald : COLORS.indigo, {
      align: "center",
      vCenter: true,
      solid: s === 1,
      height: 22
    });

    drawCard(ctx, dbX + 20, dbY + 60, dbW - 40, 108, {
      accent: COLORS.sky,
      active: s >= 1,
      fill: COLORS.surfaceDark,
      title: "orders table",
      subtitle: "INSERT id=#401 status=PAID",
      titleFont: "700 14px " + FONT_MONO,
      subFont: "600 11.5px " + FONT_MONO,
      center: true
    });

    drawCard(ctx, dbX + 20, dbY + 196, dbW - 40, 122, {
      accent: s === 0 ? COLORS.rose : COLORS.emerald,
      active: s >= 1,
      fill: COLORS.surfaceDark,
      title: "outbox_events table",
      subtitle: s === 0 ? L(lang, "未使用 → ブローカー障害で不整合!", "Bypassed → Dual-write risk!") : (s === 3 ? "id=#401  sent = TRUE ✓" : "id=#401  OrderPaid [PENDING]"),
      titleFont: "700 14px " + FONT_MONO,
      subFont: "600 11.5px " + FONT_MONO,
      center: true
    });

    // Relay / CDC (top right) & Message Broker (bottom right)
    drawCard(ctx, 668, 122, 240, 118, {
      accent: COLORS.amber,
      active: s === 2,
      topBar: true,
      title: L(lang, "Outboxリレー / CDC", "Outbox Relay / CDC"),
      subtitle: L(lang, "未送信イベントを安全に読取", "Polls or tails WAL"),
      center: true
    });
    drawCard(ctx, 668, 304, 240, 134, {
      accent: s === 0 ? COLORS.rose : COLORS.emerald,
      active: s === 0 || s >= 2,
      topBar: true,
      title: "Kafka / Broker",
      subtitle: s === 0 ? L(lang, "通信失敗 → DBだけ更新!", "Network Error! Lost Event") : L(lang, "確実にイベント配信 ✓", "Reliable Event Delivery ✓"),
      center: true
    });

    if (s === 0) {
      drawArrow(ctx, 230, 210, dbX - 4, 210, { color: COLORS.emerald, label: "1. DB OK ✓" });
      drawArrow(ctx, 230, 310, 662, 372, { color: COLORS.rose, dashed: true, label: "2. Publish FAIL ✗" });
    } else if (s === 1) {
      drawArrow(ctx, 230, 260, dbX - 4, 260, { color: COLORS.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "1 Commit" });
    } else if (s === 2) {
      drawArrow(ctx, dbX + dbW + 4, 340, 664, 190, { color: COLORS.amber, progress: easeOutCubic(p), packet: (t * 0.85) % 1, label: "Read" });
      drawArrow(ctx, 788, 244, 788, 298, { color: COLORS.emerald, progress: easeOutCubic(segP(p, 0.35, 1)), packet: (t * 0.9) % 1, label: "Publish" });
    } else {
      drawArrow(ctx, 664, 190, dbX + dbW + 4, 340, { color: COLORS.emerald, dashed: true, packet: (t * 0.8) % 1, label: "Mark Sent ✓" });
    }
  });

  // 12. TCP Flow Control (Sliding Window)
  register("tcp-flow-control", function (ctx, W, H, s, p, t, lang) {
    var segCount = 9;
    var boxW = 74, boxH = 74, gap = 12;
    var startX = (W - (segCount * boxW + (segCount - 1) * gap)) / 2;
    var segY = 200;

    // Window position slides by step
    var winStart = s <= 1 ? 1 : (s === 2 ? lerp(1, 4, easeOutCubic(p)) : 4);
    var winSize = s === 3 ? lerp(4, 0.4, easeOutCubic(p)) : 4;

    drawBadge(ctx, L(lang, "送信側セグメント列（1〜9）", "Sender Segment Stream (1..9)"), W / 2, 128, COLORS.sky, {
      align: "center",
      vCenter: true,
      height: 26
    });

    for (var i = 0; i < segCount; i++) {
      var x = startX + i * (boxW + gap);
      var isAcked = i < Math.floor(winStart);
      var inWin = i >= Math.floor(winStart) && i < Math.floor(winStart) + Math.ceil(winSize);
      var col = isAcked ? COLORS.emerald : (inWin ? COLORS.sky : COLORS.border);
      drawCard(ctx, x, segY, boxW, boxH, {
        accent: col,
        active: inWin && s !== 3,
        fill: isAcked ? hexToRgba(COLORS.emerald, 0.2) : (inWin ? hexToRgba(COLORS.sky, 0.18) : COLORS.surfaceDark),
        title: "#" + (i + 1),
        subtitle: isAcked ? "ACK" : (inWin ? (s === 3 ? "WAIT" : "SEND") : ""),
        titleFont: "800 18px " + FONT_MONO,
        subFont: "700 10.5px " + FONT_MONO,
        center: true,
        radius: 10
      });
    }

    // Animated Sliding Window Frame
    var wx = startX + winStart * (boxW + gap) - 8;
    var ww = Math.max(26, winSize * (boxW + gap) - gap + 16);
    ctx.save();
    roundRect(ctx, wx, segY - 14, ww, boxH + 28, 14);
    ctx.strokeStyle = s === 3 ? COLORS.rose : COLORS.amber;
    ctx.lineWidth = 3.2;
    ctx.stroke();
    drawBadge(ctx, s === 3 ? "rwnd = 0 (PAUSE)" : "Window (rwnd = 4)", wx + ww / 2, segY - 28, s === 3 ? COLORS.rose : COLORS.amber, {
      align: "center",
      vCenter: true,
      solid: true,
      height: 24,
      font: "700 12px " + FONT_MONO
    });
    ctx.restore();

    // Receiver Buffer Meter at bottom
    var fillRatio = s === 0 ? 0.25 : (s === 1 ? 0.55 : (s === 2 ? 0.45 : lerp(0.55, 1.0, easeOutCubic(p))));
    drawCard(ctx, 210, 356, 540, 108, {
      accent: s === 3 ? COLORS.rose : COLORS.teal,
      active: true,
      radius: 14
    });
    drawBadge(ctx, L(lang, "受信側バッファ使用率", "Receiver Buffer Occupancy"), 234, 376, s === 3 ? COLORS.rose : COLORS.teal, { height: 22 });
    roundRect(ctx, 234, 412, 492, 28, 8);
    ctx.fillStyle = COLORS.surfaceDark;
    ctx.fill();
    roundRect(ctx, 234, 412, 492 * fillRatio, 28, 8);
    ctx.fillStyle = fillRatio > 0.85 ? COLORS.rose : COLORS.teal;
    ctx.fill();
    ctx.font = "700 13px " + FONT_MONO;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(Math.round(fillRatio * 100) + "% FULL", 718, 426);
  });

  // 13. TCP Congestion Control (Live cwnd Graph)
  register("tcp-congestion-control", function (ctx, W, H, s, p, t, lang) {
    var gx = 108, gy = 114, gw = 760, gh = 330;
    drawCard(ctx, gx - 36, gy - 18, gw + 64, gh + 76, { accent: COLORS.sky, fill: COLORS.surfaceDark, radius: 14 });

    // Axes
    ctx.strokeStyle = COLORS.borderStrong;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    ctx.font = "700 12.5px " + FONT_MONO;
    ctx.fillStyle = COLORS.textSub;
    ctx.textAlign = "center";
    ctx.fillText("RTT (Time) →", gx + gw / 2, gy + gh + 32);
    ctx.save();
    ctx.translate(gx - 22, gy + gh / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("cwnd (MSS)", 0, 0);
    ctx.restore();

    // ssthresh dashed horizontal line
    var ssY = gy + gh * (s >= 2 ? 0.56 : 0.44);
    ctx.save();
    ctx.strokeStyle = COLORS.amber;
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx, ssY);
    ctx.lineTo(gx + gw, ssY);
    ctx.stroke();
    ctx.restore();
    drawBadge(ctx, "ssthresh", gx + gw - 52, ssY - 14, COLORS.amber, { align: "center", vCenter: true, height: 20 });

    // Curve points (x normalized 0..1, y normalized 0..1 height)
    var pts = [
      [0.00, 0.05], [0.07, 0.10], [0.14, 0.20], [0.21, 0.40], [0.26, 0.56], // Slow Start
      [0.36, 0.65], [0.46, 0.74], [0.56, 0.84], [0.62, 0.90],               // Congestion Avoidance
      [0.64, 0.45],                                                          // Packet Loss Drop!
      [0.74, 0.54], [0.84, 0.63], [0.95, 0.73]                               // Fast Recovery / AIMD
    ];
    var maxNormX = s === 0 ? lerp(0.02, 0.26, p) : (s === 1 ? lerp(0.26, 0.62, p) : (s === 2 ? lerp(0.62, 0.66, p) : lerp(0.66, 0.96, p)));

    ctx.save();
    ctx.strokeStyle = COLORS.sky;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    var lastX = gx, lastY = gy + gh;
    for (var i = 0; i < pts.length; i++) {
      var px = gx + pts[i][0] * gw;
      var py = gy + gh - pts[i][1] * gh;
      if (pts[i][0] <= maxNormX) {
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
        lastX = px;
        lastY = py;
      } else if (i > 0) {
        var prev = pts[i - 1];
        var frac = clamp01((maxNormX - prev[0]) / Math.max(0.001, pts[i][0] - prev[0]));
        lastX = gx + lerp(prev[0], pts[i][0], frac) * gw;
        lastY = gy + gh - lerp(prev[1], pts[i][1], frac) * gh;
        ctx.lineTo(lastX, lastY);
        break;
      }
    }
    ctx.stroke();

    // Glowing leading dot
    ctx.shadowColor = COLORS.sky;
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(lastX, lastY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Phase callouts
    if (s >= 0) drawBadge(ctx, L(lang, "スロースタート (2倍)", "Slow Start (2x)"), gx + 110, gy + 260, COLORS.sky, { align: "center", vCenter: true });
    if (s >= 1) drawBadge(ctx, L(lang, "輻輳回避 (+1線形)", "Congestion Avoidance (+1)"), gx + 360, gy + 56, COLORS.emerald, { align: "center", vCenter: true });
    if (s >= 2) drawBadge(ctx, L(lang, "パケット損失! 半減", "Packet Loss! Cut ½"), gx + 492, gy + 18, COLORS.rose, { align: "center", vCenter: true, solid: s === 2 });
    if (s >= 3) drawBadge(ctx, "Fast Recovery / AIMD", gx + 650, gy + 110, COLORS.violet, { align: "center", vCenter: true, solid: true });
  });

  // 14. Spanning Tree Protocol (STP)
  register("stp", function (ctx, W, H, s, p, t, lang) {
    var sw = [
      { name: "SW-1", sub: "BID: 4096", x: 480, y: 146 },
      { name: "SW-2", sub: "BID: 32768", x: 244, y: 392 },
      { name: "SW-3", sub: "BID: 32769", x: 716, y: 392 }
    ];

    var link12 = s === 3 && p > 0.35; // Link 1-2 fails in Step 3!
    var link23Blocked = s === 2 || (s === 3 && p <= 0.45);

    // Draw triangle links
    // SW1 - SW2
    ctx.save();
    ctx.strokeStyle = link12 ? COLORS.rose : (s === 0 ? COLORS.rose : COLORS.emerald);
    ctx.lineWidth = link12 ? 2.5 : 4;
    if (link12) ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(sw[0].x, sw[0].y);
    ctx.lineTo(sw[1].x, sw[1].y);
    ctx.stroke();
    ctx.restore();

    // SW1 - SW3
    ctx.strokeStyle = s === 0 ? COLORS.rose : COLORS.emerald;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sw[0].x, sw[0].y);
    ctx.lineTo(sw[2].x, sw[2].y);
    ctx.stroke();

    // SW2 - SW3 (redundant bottom link)
    ctx.save();
    ctx.strokeStyle = link23Blocked ? COLORS.amber : (s === 0 ? COLORS.rose : COLORS.emerald);
    ctx.lineWidth = link23Blocked ? 2.5 : 4;
    if (link23Blocked) ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(sw[1].x, sw[1].y);
    ctx.lineTo(sw[2].x, sw[2].y);
    ctx.stroke();
    ctx.restore();

    // Step 0: Broadcast storm packets spinning around triangle!
    if (s === 0) {
      for (var k = 0; k < 6; k++) {
        var ph = ((t * 0.9 + k / 6) % 1) * 3;
        var seg = Math.floor(ph);
        var frac = ph - seg;
        var a = sw[seg % 3], b = sw[(seg + 1) % 3];
        ctx.fillStyle = COLORS.rose;
        ctx.beginPath();
        ctx.arc(lerp(a.x, b.x, frac), lerp(a.y, b.y, frac), 6, 0, Math.PI * 2);
        ctx.fill();
      }
      drawBadge(ctx, L(lang, "ブロードキャストストーム発生中!", "BROADCAST STORM LOOP!"), 480, 296, COLORS.rose, {
        align: "center",
        vCenter: true,
        solid: true,
        height: 30
      });
    }

    // Step 2/3 link status badges
    if (link23Blocked) {
      drawBadge(ctx, "BLOCKING (BLK) ✕", 480, 392, COLORS.amber, { align: "center", vCenter: true, solid: true, height: 26 });
    } else if (s === 3 && p > 0.45) {
      drawBadge(ctx, "FORWARDING (FWD) ✓", 480, 392, COLORS.emerald, { align: "center", vCenter: true, solid: true, height: 26 });
    }
    if (link12) {
      drawBadge(ctx, "LINK DOWN ✗", 342, 266, COLORS.rose, { align: "center", vCenter: true, solid: true, height: 26 });
    }

    // Draw switches
    for (var si = 0; si < sw.length; si++) {
      var isRoot = si === 0 && s >= 1;
      drawCard(ctx, sw[si].x - 84, sw[si].y - 36, 168, 72, {
        accent: isRoot ? COLORS.amber : COLORS.sky,
        active: isRoot || s === 1,
        topBar: true,
        title: sw[si].name + (isRoot ? " ★" : ""),
        subtitle: isRoot ? "Root Bridge (" + sw[si].sub + ")" : sw[si].sub,
        center: true
      });
    }
  });

  // 15. TLS 1.3 Handshake
  register("tls-handshake", function (ctx, W, H, s, p, t, lang) {
    var cx1 = 220, cx2 = 740;
    drawCard(ctx, cx1 - 94, 96, 188, 52, { accent: COLORS.sky, active: s === 0 || s >= 2, title: L(lang, "クライアント", "Client"), center: true });
    drawCard(ctx, cx2 - 94, 96, 188, 52, { accent: COLORS.pink, active: s === 1 || s >= 2, title: L(lang, "サーバ", "Server"), center: true });

    ctx.save();
    ctx.strokeStyle = "rgba(148,163,184,0.28)";
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx1, 148); ctx.lineTo(cx1, 490);
    ctx.moveTo(cx2, 148); ctx.lineTo(cx2, 490);
    ctx.stroke();
    ctx.restore();

    if (s >= 0) {
      drawArrow(ctx, cx1 + 10, 198, cx2 - 10, 198, {
        color: COLORS.sky,
        progress: s === 0 ? easeOutCubic(p) : 1,
        packet: s === 0 ? ((t * 0.9) % 1) : -1,
        label: "1. ClientHello + KeyShare (ECDHE)",
        labelDy: -18
      });
    }
    if (s >= 1) {
      drawArrow(ctx, cx2 - 10, 276, cx1 + 10, 276, {
        color: COLORS.pink,
        progress: s === 1 ? easeOutCubic(p) : 1,
        packet: s === 1 ? ((t * 0.9) % 1) : -1,
        label: "2. ServerHello + Certificate + Verify",
        labelDy: -18
      });
    }
    if (s >= 2) {
      drawCard(ctx, cx1 - 110, 316, 220, 62, {
        accent: COLORS.emerald,
        active: s === 2,
        title: L(lang, "CA検証 OK & 鍵導出", "Cert Verified + Key Derived"),
        subtitle: "SessionKey = HKDF(...)",
        subFont: "600 11px " + FONT_MONO,
        center: true
      });
      drawCard(ctx, cx2 - 110, 316, 220, 62, {
        accent: COLORS.emerald,
        active: s === 2,
        title: L(lang, "同一セッション鍵導出", "Same Session Key Derived"),
        subtitle: "SessionKey = HKDF(...)",
        subFont: "600 11px " + FONT_MONO,
        center: true
      });
    }
    if (s >= 3) {
      roundRect(ctx, cx1 + 12, 412, cx2 - cx1 - 24, 56, 28);
      ctx.fillStyle = hexToRgba(COLORS.emerald, 0.18);
      ctx.fill();
      ctx.strokeStyle = COLORS.emerald;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      drawArrow(ctx, cx1 + 26, 440, cx2 - 26, 440, {
        color: COLORS.emerald,
        packet: (t * 0.85) % 1,
        label: "🔒 AES-256-GCM " + L(lang, "暗号化アプリケーション通信", "Encrypted Application Data"),
        labelDy: 0
      });
    }
  });

  // 16. Diffie-Hellman / ECDHE (Color / Key Mixing Visual!)
  register("diffie-hellman-ecdhe", function (ctx, W, H, s, p, t, lang) {
    // Public base at top center
    drawCircleNode(ctx, 480, 126, 30, "G", { accent: COLORS.amber, active: true, fill: hexToRgba(COLORS.amber, 0.35), sub: "Public" });

    // Alice (left) and Bob (right)
    drawCard(ctx, 56, 152, 260, 312, { accent: COLORS.sky, active: true, topBar: true, radius: 14 });
    drawBadge(ctx, "Alice", 186, 178, COLORS.sky, { align: "center", vCenter: true, solid: true });
    drawCard(ctx, 644, 152, 260, 312, { accent: COLORS.pink, active: true, topBar: true, radius: 14 });
    drawBadge(ctx, "Bob", 774, 178, COLORS.pink, { align: "center", vCenter: true, solid: true });

    // Private secrets
    drawCircleNode(ctx, 134, 244, 28, "a", { accent: COLORS.sky, active: s === 0, fill: hexToRgba(COLORS.sky, 0.35), sub: "Secret" });
    drawCircleNode(ctx, 826, 244, 28, "b", { accent: COLORS.pink, active: s === 0, fill: hexToRgba(COLORS.pink, 0.35), sub: "Secret" });

    // Mixed public values A=aG, B=bG
    if (s >= 1) {
      drawCircleNode(ctx, 244, 244, 30, "aG", { accent: COLORS.teal, active: s === 1, fill: hexToRgba(COLORS.teal, 0.38), sub: "Public" });
      drawCircleNode(ctx, 716, 244, 30, "bG", { accent: COLORS.orange, active: s === 1, fill: hexToRgba(COLORS.orange, 0.38), sub: "Public" });
      drawArrow(ctx, 280, 224, 678, 224, { color: COLORS.teal, progress: s === 1 ? easeOutCubic(p) : 1, packet: s === 1 ? ((t * 0.8) % 1) : -1, label: "Send A = aG" });
      drawArrow(ctx, 678, 268, 280, 268, { color: COLORS.orange, progress: s === 1 ? easeOutCubic(p) : 1, packet: s === 1 ? ((t * 0.8 + 0.4) % 1) : -1, label: "Send B = bG", labelDy: 16 });
      // Eve watching the wire in the middle
      drawCard(ctx, 390, 302, 180, 82, {
        accent: COLORS.rose,
        active: s === 1,
        title: L(lang, "Eve (盗聴)", "Eve (Sniffer)"),
        titleFont: "700 13.5px " + FONT_SANS,
        subtitle: "aG, bG OK\nabG = ???",
        subFont: "700 11.5px " + FONT_MONO,
        center: true
      });
    }

    // Final identical shared key abG
    if (s >= 2) {
      var kp = s === 2 ? easeOutCubic(p) : 1;
      ctx.save();
      ctx.globalAlpha = kp;
      drawCard(ctx, 84, 336, 204, 96, {
        accent: COLORS.emerald,
        active: true,
        fill: hexToRgba(COLORS.emerald, 0.25),
        title: "a × (bG) = abG",
        subtitle: L(lang, "共通鍵 完成 🔒", "Shared Secret 🔒"),
        titleFont: "800 15px " + FONT_MONO,
        center: true
      });
      drawCard(ctx, 672, 336, 204, 96, {
        accent: COLORS.emerald,
        active: true,
        fill: hexToRgba(COLORS.emerald, 0.25),
        title: "b × (aG) = abG",
        subtitle: L(lang, "全く同じ共通鍵 🔒", "Identical Secret 🔒"),
        titleFont: "800 15px " + FONT_MONO,
        center: true
      });
      ctx.restore();
    }

    if (s === 3) {
      drawBadge(ctx, L(lang, "ECDHE: 通信ごとに一時鍵 a・b を破棄 → 前方秘匿性 (PFS) 確保", "ECDHE discards ephemeral a, b per session → Perfect Forward Secrecy"), 480, 488, COLORS.emerald, {
        align: "center",
        vCenter: true,
        solid: true,
        height: 28
      });
    }
  });

  // 17. Kerberos Authentication
  register("kerberos", function (ctx, W, H, s, p, t, lang) {
    drawCard(ctx, 52, 224, 180, 126, { accent: COLORS.sky, active: true, topBar: true, title: L(lang, "クライアント", "Client"), subtitle: "User Workstation", center: true });
    // KDC container (AS + TGS)
    drawCard(ctx, 356, 98, 248, 378, { accent: COLORS.indigo, active: s <= 1, topBar: true, radius: 16 });
    drawBadge(ctx, "KDC (Key Distribution Center)", 480, 122, COLORS.indigo, { align: "center", vCenter: true, height: 22 });
    drawCard(ctx, 382, 154, 196, 120, { accent: COLORS.amber, active: s === 0, title: "AS", subtitle: L(lang, "認証サーバ\nTGT発行", "Auth Server\nIssues TGT"), center: true });
    drawCard(ctx, 382, 314, 196, 126, { accent: COLORS.violet, active: s === 1, title: "TGS", subtitle: L(lang, "チケット認可サーバ\nService Ticket発行", "Ticket Granting\nService Ticket"), center: true });

    drawCard(ctx, 728, 224, 180, 126, { accent: COLORS.emerald, active: s >= 2, topBar: true, title: L(lang, "アプリサーバ", "App Server"), subtitle: "File / DB / Web", center: true });

    if (s === 0) {
      drawArrow(ctx, 236, 250, 378, 200, { color: COLORS.amber, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "1. Auth Req" });
      if (p > 0.45) drawArrow(ctx, 378, 236, 236, 286, { color: COLORS.emerald, dashed: true, label: "TGT 🎫", labelDy: 16 });
    } else if (s === 1) {
      drawArrow(ctx, 236, 310, 378, 358, { color: COLORS.violet, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "2. Present TGT" });
      if (p > 0.45) drawArrow(ctx, 378, 396, 236, 344, { color: COLORS.emerald, dashed: true, label: "Service Ticket 🎫", labelDy: 18 });
    } else if (s === 2) {
      drawArrow(ctx, 236, 276, 722, 276, { color: COLORS.sky, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "3. Service Ticket + Timestamp Authenticator" });
    } else {
      drawArrow(ctx, 722, 306, 236, 306, { color: COLORS.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "4. Mutual Auth OK ✓  (SSO Enabled)" });
    }
  });

  // 18. Write-Ahead Logging (WAL)
  register("wal", function (ctx, W, H, s, p, t, lang) {
    drawCard(ctx, 48, 210, 152, 114, { accent: COLORS.sky, active: s <= 1, topBar: true, title: "Tx: UPDATE", subtitle: "bal: 100→80", subFont: "700 12px " + FONT_MONO, center: true });

    // WAL sequential disk file (top center-right)
    drawCard(ctx, 282, 102, 598, 128, { accent: COLORS.emerald, active: s === 0 || s === 3, topBar: true, radius: 14 });
    drawBadge(ctx, L(lang, "WALファイル（ディスクへ順次追記・永続化）", "WAL File (Sequential Append-Only on Disk)"), 302, 124, COLORS.emerald, { solid: s === 0 || s === 3, height: 22 });
    var walEntries = ["LSN 101", "LSN 102", "LSN 103", "LSN 104 (80)"];
    for (var wi = 0; wi < walEntries.length; wi++) {
      var show = wi < 3 || s >= 0 && (s > 0 || p > 0.35);
      if (!show) continue;
      drawCard(ctx, 304 + wi * 138, 158, 126, 52, {
        accent: wi === 3 ? COLORS.emerald : COLORS.teal,
        active: (s === 0 && wi === 3) || (s === 3 && wi >= 2),
        fill: hexToRgba(wi === 3 ? COLORS.emerald : COLORS.teal, 0.2),
        title: walEntries[wi],
        titleFont: "700 12px " + FONT_MONO,
        center: true,
        radius: 7
      });
    }

    // Buffer Pool RAM (bottom center)
    var crashed = s === 3 && p < 0.45;
    drawCard(ctx, 282, 294, 272, 168, {
      accent: crashed ? COLORS.rose : COLORS.indigo,
      active: s === 1 || crashed,
      topBar: true,
      title: crashed ? "⚡ RAM LOST (CRASH!)" : "Buffer Pool (RAM)",
      subtitle: crashed ? L(lang, "未書出しメモリが消失", "Dirty pages wiped") : (s >= 1 ? "Page #7: bal=80 [Dirty]" : "Page #7: bal=100"),
      subFont: "600 12.5px " + FONT_MONO,
      center: true
    });

    // Main Data Files (bottom right)
    drawDbCylinder(ctx, 646, 300, 224, 154, s === 2 && p > 0.5 || (s === 3 && p > 0.65) ? "Data Files\nbal = 80 ✓" : "Data Files\nbal = 100", {
      accent: s >= 2 ? COLORS.amber : COLORS.borderStrong,
      active: s >= 2
    });

    if (s === 0) {
      drawArrow(ctx, 204, 240, 278, 178, { color: COLORS.emerald, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "1. Append WAL" });
    } else if (s === 1) {
      drawArrow(ctx, 204, 294, 278, 356, { color: COLORS.indigo, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "2. Update RAM" });
    } else if (s === 2) {
      drawArrow(ctx, 558, 378, 642, 378, { color: COLORS.amber, progress: easeOutCubic(p), packet: (t * 0.9) % 1, label: "Checkpoint Flush" });
    } else if (s === 3) {
      drawArrow(ctx, 760, 232, 760, 296, { color: COLORS.emerald, progress: easeOutCubic(segP(p, 0.35, 1)), packet: (t * 0.95) % 1, label: "Redo Replay ✓", labelDx: 64, labelDy: 0 });
    }
  });

  // 19. Two-Phase Locking (2PL)
  register("two-phase-locking", function (ctx, W, H, s, p, t, lang) {
    // Classic 2PL Mountain Graph (Lock Count over Time)
    var gx = 96, gy = 114, gw = 768, gh = 250;
    drawCard(ctx, gx - 30, gy - 18, gw + 60, gh + 66, { accent: COLORS.emerald, fill: COLORS.surfaceDark, radius: 14 });

    // Growing / Shrinking background tint
    var midX = gx + gw * 0.52;
    ctx.fillStyle = hexToRgba(COLORS.sky, s <= 1 ? 0.12 : 0.05);
    ctx.fillRect(gx, gy, midX - gx, gh);
    ctx.fillStyle = hexToRgba(COLORS.emerald, s === 3 ? 0.14 : 0.05);
    ctx.fillRect(midX, gy, gx + gw - midX, gh);

    // Lock Point vertical divider
    ctx.save();
    ctx.strokeStyle = COLORS.amber;
    ctx.setLineDash([6, 6]);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(midX, gy);
    ctx.lineTo(midX, gy + gh);
    ctx.stroke();
    ctx.restore();
    drawBadge(ctx, L(lang, "ロックポイント", "Lock Point"), midX, gy + 16, COLORS.amber, { align: "center", vCenter: true, solid: s === 2, height: 22 });

    // Step stairs path
    var path = [
      [0, 0], [0.16, 0.35], [0.34, 0.72], [0.52, 0.92],
      [0.68, 0.92], [0.80, 0.46], [0.95, 0]
    ];
    var progressX = s === 0 ? lerp(0.05, 0.38, p) : (s === 1 ? 0.44 : (s === 2 ? lerp(0.44, 0.58, p) : lerp(0.58, 0.96, p)));

    ctx.strokeStyle = COLORS.emerald;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    var lx = gx, ly = gy + gh;
    for (var i = 0; i < path.length; i++) {
      var px = gx + path[i][0] * gw;
      var py = gy + gh - path[i][1] * (gh - 36);
      if (path[i][0] <= progressX) {
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        lx = px; ly = py;
      } else if (i > 0) {
        var prev = path[i - 1];
        var f = clamp01((progressX - prev[0]) / Math.max(0.001, path[i][0] - prev[0]));
        lx = gx + lerp(prev[0], path[i][0], f) * gw;
        ly = gy + gh - lerp(prev[1], path[i][1], f) * (gh - 36);
        ctx.lineTo(lx, ly);
        break;
      }
    }
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(lx, ly, 6, 0, Math.PI * 2);
    ctx.fill();

    drawBadge(ctx, L(lang, "成長相 (Lock取得のみ)", "Growing Phase (Acquire Only)"), gx + 170, gy + gh + 22, COLORS.sky, { align: "center", vCenter: true });
    drawBadge(ctx, L(lang, "縮小相 (Lock解放のみ)", "Shrinking Phase (Release Only)"), midX + 185, gy + gh + 22, COLORS.emerald, { align: "center", vCenter: true });

    // Bottom Tx1 vs Tx2 lock contention card
    drawCard(ctx, 66, 422, 390, 74, {
      accent: COLORS.emerald,
      active: s === 1 || s === 2,
      title: "Tx1: X-Lock(Row A) " + (s === 3 && p > 0.6 ? "RELEASED" : "HELD 🔒"),
      titleFont: "700 13.5px " + FONT_MONO,
      center: true
    });
    drawCard(ctx, 504, 422, 390, 74, {
      accent: s === 1 ? COLORS.rose : COLORS.sky,
      active: s === 1,
      title: s === 3 && p > 0.6 ? "Tx2: Lock Acquired → RUN ✓" : "Tx2: Request(Row A) → WAIT ⏳",
      titleFont: "700 13.5px " + FONT_MONO,
      center: true
    });
  });

  // 20. Consistent Hashing
  register("consistent-hashing", function (ctx, W, H, s, p, t, lang) {
    var cx = 320, cy = 294, R = 162;

    // Hash ring
    ctx.save();
    ctx.strokeStyle = "rgba(148,163,184,0.34)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    // Highlight affected arc when Node D is added in Step 2!
    if (s >= 2) {
      ctx.strokeStyle = COLORS.amber;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(cx, cy, R, -Math.PI * 0.5, Math.PI * 0.02);
      ctx.stroke();
    }
    ctx.restore();

    // Server nodes on ring (angles in radians)
    var servers = [
      { id: "Node A", ang: -Math.PI * 0.5, col: COLORS.sky },
      { id: "Node B", ang: Math.PI * 0.28, col: COLORS.emerald },
      { id: "Node C", ang: Math.PI * 0.92, col: COLORS.violet }
    ];
    if (s >= 2) {
      servers.push({ id: "Node D+", ang: Math.PI * 0.02, col: COLORS.amber, isNew: true });
    }

    // Keys on ring
    var keys = [
      { id: "k1", ang: -Math.PI * 0.22, owner: s >= 2 ? "D+" : "B", moved: s >= 2 },
      { id: "k2", ang: Math.PI * 0.56, owner: "C", moved: false },
      { id: "k3", ang: -Math.PI * 0.85, owner: "A", moved: false },
      { id: "k4", ang: Math.PI * 0.14, owner: "B", moved: false }
    ];

    if (s >= 1) {
      for (var ki = 0; ki < keys.length; ki++) {
        var k = keys[ki];
        var kx = cx + Math.cos(k.ang) * R;
        var ky = cy + Math.sin(k.ang) * R;
        drawCircleNode(ctx, kx, ky, 15, k.id, {
          accent: k.moved ? COLORS.amber : COLORS.teal,
          active: k.moved || s === 1,
          font: "700 11px " + FONT_MONO
        });
      }
    }

    // Virtual nodes in Step 3
    if (s === 3) {
      var vnodes = [-0.7, 0.42, 0.72, -0.34, 1.15, -0.08];
      var vcols = [COLORS.sky, COLORS.emerald, COLORS.violet, COLORS.amber];
      for (var vi = 0; vi < vnodes.length; vi++) {
        var vx = cx + Math.cos(vnodes[vi] * Math.PI) * R;
        var vy = cy + Math.sin(vnodes[vi] * Math.PI) * R;
        ctx.fillStyle = vcols[vi % vcols.length];
        ctx.beginPath();
        ctx.arc(vx, vy, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (var si = 0; si < servers.length; si++) {
      var sv = servers[si];
      var sx = cx + Math.cos(sv.ang) * R;
      var sy = cy + Math.sin(sv.ang) * R;
      drawCircleNode(ctx, sx, sy, 28, sv.id, {
        accent: sv.col,
        active: Boolean(sv.isNew) || s === 0,
        font: "700 12px " + FONT_MONO
      });
    }

    // Center clockwise arrow hint
    ctx.font = "700 13px " + FONT_MONO;
    ctx.fillStyle = COLORS.textSub;
    ctx.textAlign = "center";
    ctx.fillText("↻ Clockwise", cx, cy - 8);
    ctx.fillText("0 .. 2³²-1", cx, cy + 12);

    // Right explanation panel
    drawCard(ctx, 560, 128, 344, 326, {
      accent: s === 2 ? COLORS.amber : COLORS.emerald,
      active: true,
      topBar: true,
      radius: 14
    });
    var panelTitle = s === 0
      ? L(lang, "リング空間へノード配置", "Nodes Placed on Ring")
      : (s === 1
        ? L(lang, "時計回りに担当を決定", "Clockwise Assignment")
        : (s === 2
          ? L(lang, "Node D+ 追加時の移動量", "Adding Node D+")
          : L(lang, "仮想ノード (Virtual Nodes)", "Virtual Nodes")));
    var panelBody = s === 0
      ? L(lang, "hash(Node) でサーバを円環上に配置。キーも同じハッシュ空間に写像する。", "hash(Node) places servers on the ring; keys share the same hash space.")
      : (s === 1
        ? "k1 → Node B\nk2 → Node C\nk3 → Node A\nk4 → Node B"
        : (s === 2
          ? L(lang, "移動するのは k1 のみ！\n(B → D+)\n\nk2・k3・k4 は一切動かず\nキャッシュ効率を維持。", "Only k1 moves (B → D+)!\n\nk2, k3, k4 stay untouched, avoiding cache storms.")
          : L(lang, "各物理サーバを複数の仮想点へ分散配置し、ノード追加・削除時の負荷偏りを均一化。", "Each server owns multiple virtual points on the ring to keep load balanced.")));

    drawBadge(ctx, panelTitle, 584, 154, s === 2 ? COLORS.amber : COLORS.emerald, { solid: true, height: 26 });
    drawWrappedText(ctx, panelBody, 584, 204, 296, 26, {
      font: s === 1 ? ("700 15px " + FONT_MONO) : ("500 15px " + FONT_SANS),
      color: COLORS.text,
      maxLines: 8
    });
  });

  window.ITVideoScenes = {
    COLORS: COLORS,
    FONT_SANS: FONT_SANS,
    FONT_MONO: FONT_MONO,
    clamp01: clamp01,
    lerp: lerp,
    easeOutCubic: easeOutCubic,
    easeInOutQuad: easeInOutQuad,
    segP: segP,
    L: L,
    hexToRgba: hexToRgba,
    roundRect: roundRect,
    wrapLines: wrapLines,
    drawWrappedText: drawWrappedText,
    drawBadge: drawBadge,
    drawCard: drawCard,
    drawArrow: drawArrow,
    drawCircleNode: drawCircleNode,
    drawDbCylinder: drawDbCylinder,
    drawBackdrop: drawBackdrop,
    drawStageHeader: drawStageHeader,
    register: register,
    hasRenderer: function (id) {
      return Boolean(RENDERERS[id]);
    },
    renderFrame: function (ctx, W, H, spec, stepIdx, stepP, globalT, lang) {
      var steps = spec.steps || [];
      var step = steps[stepIdx] || { label: spec.title || "" };
      var accent = spec.accent || COLORS.sky;
      drawBackdrop(ctx, W, H, accent, globalT);
      var fn = RENDERERS[spec.scene] || RENDERERS["auto-concept"];
      try {
        fn(ctx, W, H, stepIdx, clamp01(stepP), globalT, lang, spec.meta || {});
      } catch (_e) {
        // Fallback safely if any drawing step throws
        drawWrappedText(ctx, spec.title || "", W / 2, H / 2, W - 120, 28, {
          font: "700 22px " + FONT_SANS,
          color: COLORS.text,
          align: "center",
          vCenter: true
        });
      }
      drawStageHeader(ctx, W, stepIdx, Math.max(1, steps.length), step.label, accent, stepP);
    }
  };
})();
