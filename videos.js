(function () {
  "use strict";

  var PREFS_KEY = "it-zukan-video-prefs-v1";
  var SPEEDS = [0.75, 1.0, 1.25, 1.5, 2.0];
  var LOGICAL_W = 960;
  var LOGICAL_H = 540;

  var CATEGORY_ACCENTS = {
    fundamentals: "#38bdf8",
    programming: "#818cf8",
    web: "#facc15",
    backend: "#34d399",
    database: "#10b981",
    network: "#22d3ee",
    security: "#f472b6",
    cloud: "#60a5fa",
    devops: "#38bdf8",
    architecture: "#a78bfa",
    ai: "#e879f9",
    data: "#2dd4bf",
    mobile: "#38bdf8",
    testing: "#fbbf24",
    project: "#60a5fa",
    emerging: "#c084fc",
    software: "#fb923c",
    strategy: "#fbbf24"
  };

  var prefs = {
    narrate: true,
    captions: true,
    speed: 1.0
  };

  var activePlayers = [];
  var playerSeq = 0;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function loadPrefs() {
    try {
      var raw = window.localStorage.getItem(PREFS_KEY);
      if (!raw) return;
      var obj = JSON.parse(raw);
      if (!obj || typeof obj !== "object") return;
      if (typeof obj.narrate === "boolean") prefs.narrate = obj.narrate;
      if (typeof obj.captions === "boolean") prefs.captions = obj.captions;
      if (typeof obj.speed === "number" && SPEEDS.indexOf(obj.speed) !== -1) {
        prefs.speed = obj.speed;
      }
    } catch (_e) {}
  }

  function savePrefs() {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (_e) {}
  }

  loadPrefs();

  function hasCustomVideo(termId) {
    return Boolean(termId && window.IT_TECH_VIDEOS && Object.prototype.hasOwnProperty.call(window.IT_TECH_VIDEOS, termId));
  }

  function hasVideo(term) {
    if (!term || !term.id) return false;
    return term.level === "advanced" || hasCustomVideo(term.id);
  }

  function formatTime(seconds) {
    var sec = Math.max(0, Math.floor(seconds || 0));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function trimJaEnd(str) {
    return String(str == null ? "" : str).trim().replace(/[。．.]+$/, "");
  }

  function cleanSpokenTermName(name) {
    var s = String(name == null ? "" : name).trim();
    if (!s) return "";
    var stripped = s.replace(/\s*[（(][^）)]{1,48}[）)]\s*$/, "").trim();
    if (stripped.length >= 2) s = stripped;
    return s.replace(/\s*\/\s*/g, "・");
  }

  function getFullscreenElement() {
    return document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement ||
      null;
  }

  function requestNativeFullscreen(el) {
    if (!el) return null;
    try {
      var fn = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
      if (typeof fn === "function") {
        var ret = fn.call(el);
        if (ret && typeof ret.catch === "function") {
          ret.catch(function () {});
        }
        return ret || true;
      }
    } catch (_e) {}
    return null;
  }

  function exitNativeFullscreen() {
    if (!getFullscreenElement()) return;
    try {
      var fn = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
      if (typeof fn === "function") {
        var ret = fn.call(document);
        if (ret && typeof ret.catch === "function") {
          ret.catch(function () {});
        }
      }
    } catch (_e) {}
  }

  function isLikelyMobileDevice() {
    try {
      var coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      var smallScreen = Math.min(window.innerWidth || 9999, window.innerHeight || 9999) <= 640;
      return Boolean(coarse || smallScreen);
    } catch (_e) {
      return false;
    }
  }

  function tryLockLandscape() {
    if (!isLikelyMobileDevice()) return false;
    try {
      if (window.screen && window.screen.orientation && typeof window.screen.orientation.lock === "function") {
        var p = window.screen.orientation.lock("landscape");
        if (p && typeof p.catch === "function") {
          p.catch(function () {});
        }
        return true;
      }
    } catch (_e) {}
    return false;
  }

  function tryUnlockOrientation() {
    try {
      if (window.screen && window.screen.orientation && typeof window.screen.orientation.unlock === "function") {
        window.screen.orientation.unlock();
      }
    } catch (_e) {}
  }

  function setFullscreenPageClasses(on) {
    if (document.documentElement) {
      document.documentElement.classList.toggle("video-modal-open", Boolean(on));
    }
    if (document.body) {
      document.body.classList.toggle("video-modal-open", Boolean(on));
    }
  }

  function estimateDuration(text, minSec, maxSec) {
    var len = String(text || "").length;
    var isAsciiHeavy = /^[\x00-\x7F\s]+$/.test(String(text || ""));
    var sec = isAsciiHeavy ? len / 18 + 2.2 : len / 8.5 + 2.4;
    return Math.max(minSec || 5.0, Math.min(maxSec || 8.5, Math.round(sec * 2) / 2));
  }

  function splitMechanismSteps(text) {
    var raw = String(text || "").trim();
    if (!raw) return [];
    // Split on Japanese or English sentence endings first
    var parts = raw
      .split(/(?<=[。！？])|(?<=\.\s)/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);

    if (parts.length === 1 && raw.length > 36) {
      // Split single long sentence gracefully at natural clause boundaries
      var clauses = raw
        .split(/(?:、(?=[^、]{10,})|;\s+|,\s+(?=(?:and|while|which|allowing|ensuring|reducing|so)\b))/i)
        .map(function (s) { return s.trim().replace(/^[、,]\s*/, ""); })
        .filter(Boolean);
      if (clauses.length >= 2) {
        parts = clauses;
      }
    }

    // Group into at most 3 balanced steps
    if (parts.length > 3) {
      var grouped = ["", "", ""];
      for (var i = 0; i < parts.length; i++) {
        var bucket = Math.min(2, Math.floor((i * 3) / parts.length));
        grouped[bucket] = grouped[bucket] ? (grouped[bucket] + " " + parts[i]) : parts[i];
      }
      parts = grouped.filter(Boolean);
    }
    return parts;
  }

  function extractKeywords(term, content) {
    var out = [];
    var seen = Object.create(null);
    function pushWord(w) {
      var s = String(w || "").trim();
      if (!s || s.length > 26 || seen[s.toLowerCase()]) return;
      if (content && s.toLowerCase() === String(content.name || "").toLowerCase()) return;
      seen[s.toLowerCase()] = true;
      out.push(s);
    }
    if (term.aliases) {
      var list = String(term.aliases).split("|");
      for (var i = 0; i < list.length; i++) {
        pushWord(list[i]);
        if (out.length >= 6) break;
      }
    }
    if (content && content.alternate) {
      pushWord(content.alternate);
    }
    return out.slice(0, 6);
  }

  function finalizeSteps(rawSteps) {
    var cursor = 0;
    var steps = [];
    for (var i = 0; i < rawSteps.length; i++) {
      var st = rawSteps[i];
      var dur = Math.max(3.5, Number(st.duration) || 6.0);
      steps.push({
        index: i,
        label: String(st.label || ("Step " + (i + 1))),
        caption: String(st.caption || ""),
        duration: dur,
        start: cursor,
        end: cursor + dur
      });
      cursor += dur;
    }
    return { steps: steps, totalDuration: cursor };
  }

  function resolveNarrationLang(content, uiLang) {
    if (!content) return uiLang === "ja" ? "ja" : "en";
    if (content.source === "ja") return "ja";
    if (content.source === "bundled-en") return "en";
    if (content.source === "browser-translated") return uiLang || "en";
    return uiLang === "ja" ? "ja" : "en";
  }

  function buildVideoSpec(term, content, diagram, codeExample, uiLang, t) {
    if (!term) return null;
    content = content || {
      name: term.name,
      alternate: term.alternate,
      definition: term.definition,
      mechanism: term.mechanism,
      example: term.example,
      source: "ja"
    };

    var accent = CATEGORY_ACCENTS[term.category] || "#38bdf8";

    // 1. Flagship Custom Animated Explainer
    if (hasCustomVideo(term.id)) {
      var entry = window.IT_TECH_VIDEOS[term.id];
      var isJa = uiLang === "ja";
      var localized = isJa ? entry.ja : (entry.en || entry.ja);
      var builtCustom = finalizeSteps(localized.steps || []);
      return {
        termId: term.id,
        scene: entry.scene || term.id,
        accent: entry.accent || accent,
        title: localized.title || content.name,
        isCustom: true,
        narrationLang: isJa ? "ja" : "en",
        steps: builtCustom.steps,
        totalDuration: builtCustom.totalDuration,
        meta: {
          termName: content.name,
          termAlt: content.alternate || ""
        }
      };
    }

    var narLang = resolveNarrationLang(content, uiLang);
    var isJaContent = narLang === "ja";
    var catLoc = window.ITLanguage ? window.ITLanguage.getCategoryLocale(term.category) : { name: term.category };

    // 2. Auto-Diagram Animated Explainer (Sequence or Flow from catalog-diagrams.js)
    if (Array.isArray(diagram) && diagram.length >= 4) {
      var kind = diagram[0];
      var diagTitle = String(diagram[1] || content.name);
      var nodes = Array.isArray(diagram[2]) ? diagram[2] : [];
      var conns = Array.isArray(diagram[3]) ? diagram[3] : [];

      if (kind === "sequence" && conns.length >= 2) {
        // Group connections into 3-4 clean steps
        var groups = [];
        var perStep = Math.max(1, Math.ceil(conns.length / 4));
        for (var idx = 0; idx < conns.length; idx += perStep) {
          groups.push({ from: idx, to: Math.min(conns.length - 1, idx + perStep - 1) });
        }
        var seqSteps = groups.map(function (g, gi) {
          var labels = [];
          for (var c = g.from; c <= g.to; c++) {
            if (conns[c] && conns[c][2]) labels.push(String(conns[c][2]));
          }
          var stepSummary = labels.join(isJaContent ? " → " : " → ");
          var cap;
          if (gi === 0) {
            var baseDef = isJaContent ? trimJaEnd(content.definition) : content.definition;
            cap = baseDef + (stepSummary ? (isJaContent ? "。まず「" + stepSummary + "」から始まる。" : ". Begins with: " + stepSummary + ".") : (isJaContent ? "。" : ""));
          } else if (gi === groups.length - 1) {
            cap = (stepSummary ? (isJaContent ? "「" + stepSummary + "」を経て処理が完了する。" : "Completes via: " + stepSummary + ". ") : "") + content.example;
          } else {
            cap = (stepSummary ? (isJaContent ? "続いて「" + stepSummary + "」を実行する。" : "Next: " + stepSummary + ". ") : "") + (gi === 1 ? content.mechanism : "");
          }
          return {
            label: (gi + 1) + ". " + (labels[0] || t("videoStepSequence")),
            caption: cap,
            duration: estimateDuration(cap, 5.5, 8.5)
          };
        });
        var builtSeq = finalizeSteps(seqSteps);
        return {
          termId: term.id,
          scene: "auto-sequence",
          accent: accent,
          title: diagTitle,
          isCustom: false,
          narrationLang: narLang,
          steps: builtSeq.steps,
          totalDuration: builtSeq.totalDuration,
          meta: {
            diagram: diagram,
            accent: accent,
            stepRanges: groups,
            termName: content.name
          }
        };
      }

      // Flow diagram animated step-by-step
      var midFlow = nodes.slice(0, Math.ceil(nodes.length / 2)).join(" → ");
      var endFlow = nodes.slice(Math.floor(nodes.length / 2)).join(" → ");
      var flowStepsRaw = [
        {
          label: "1. " + t("videoStepOverview"),
          caption: content.definition,
          duration: estimateDuration(content.definition, 5.0, 7.5)
        },
        {
          label: "2. " + t("videoStepFlow"),
          caption: (midFlow ? (isJaContent ? "処理の前半は「" + midFlow + "」の順に進む。" : "First stage flows through " + midFlow + ". ") : "") + content.mechanism,
          duration: estimateDuration(content.mechanism, 5.5, 8.5)
        },
        {
          label: "3. " + t("videoStepMechanism"),
          caption: endFlow
            ? (isJaContent ? "後半は「" + endFlow + "」へとつながり、目的の処理を完了させる。" : "Then it proceeds through " + endFlow + " to complete the operation.")
            : content.mechanism,
          duration: 5.5
        },
        {
          label: "4. " + t("videoStepExample"),
          caption: content.example,
          duration: estimateDuration(content.example, 5.0, 7.5)
        }
      ];
      var builtFlow = finalizeSteps(flowStepsRaw);
      return {
        termId: term.id,
        scene: "auto-flow",
        accent: accent,
        title: diagTitle,
        isCustom: false,
        narrationLang: narLang,
        steps: builtFlow.steps,
        totalDuration: builtFlow.totalDuration,
        meta: {
          diagram: diagram,
          accent: accent,
          stepCount: builtFlow.steps.length,
          stepCallouts: [
            content.definition,
            content.mechanism,
            nodes.join("  →  "),
            content.example
          ]
        }
      };
    }

    // 3. Universal Auto-Concept Motion Graphics Explainer
    var keywords = extractKeywords(term, content);
    var mechSteps = splitMechanismSteps(content.mechanism);
    var codePreview = null;
    if (Array.isArray(codeExample) && codeExample[1]) {
      codePreview = {
        kind: String(codeExample[0] || "code"),
        lines: String(codeExample[1]).split(/\r?\n/).filter(function (ln) { return ln.trim().length > 0; }).slice(0, 13),
        note: uiLang !== "ja" && codeExample[3] ? String(codeExample[3]) : String(codeExample[2] || "")
      };
    }

    var spokenName = isJaContent ? cleanSpokenTermName(content.name) : content.name;
    var summaryCaption = isJaContent
      ? "要点まとめ。" + spokenName + "とは、" + trimJaEnd(content.definition) + "。仕組みや活用場面とセットで押さえよう。"
      : "Key takeaway: " + content.name + " — " + content.definition;

    var autoStepsRaw = [
      {
        label: "1. " + t("videoStepOverview"),
        caption: content.definition,
        duration: estimateDuration(content.definition, 5.0, 7.5)
      },
      {
        label: "2. " + t("videoStepMechanism"),
        caption: content.mechanism,
        duration: estimateDuration(content.mechanism, 5.5, 8.5)
      },
      {
        label: "3. " + t("videoStepExample"),
        caption: content.example,
        duration: estimateDuration(content.example, 5.5, 8.0)
      },
      {
        label: "4. " + t("videoStepSummary"),
        caption: summaryCaption,
        duration: estimateDuration(summaryCaption, 5.0, 7.0)
      }
    ];
    var builtAuto = finalizeSteps(autoStepsRaw);

    return {
      termId: term.id,
      scene: "auto-concept",
      accent: accent,
      title: content.name,
      isCustom: false,
      narrationLang: narLang,
      steps: builtAuto.steps,
      totalDuration: builtAuto.totalDuration,
      meta: {
        accent: accent,
        termName: content.name,
        termAlt: content.alternate || "",
        categoryName: catLoc ? catLoc.name : term.category,
        definition: content.definition,
        mechanism: content.mechanism,
        example: content.example,
        keywords: keywords,
        mechSteps: mechSteps,
        codePreview: codePreview,
        labels: {
          role: t("videoSummaryRole"),
          mech: t("videoSummaryMechanism"),
          usage: t("videoSummaryUsage")
        }
      }
    };
  }

  function renderVideoPlayerHtml(term, content, diagram, codeExample, uiLang, t) {
    if (!hasVideo(term)) return "";
    var spec = buildVideoSpec(term, content, diagram, codeExample, uiLang, t);
    if (!spec || !spec.steps.length) return "";

    var speechSupported = Boolean(window.ITSpeech && window.ITSpeech.isSupported());
    var typeBadge = spec.isCustom ? t("videoTypeCustom") : t("videoTypeAuto");
    var firstStep = spec.steps[0];

    var ticksHtml = spec.steps.map(function (st, idx) {
      if (idx === 0) return "";
      var pct = (st.start / Math.max(0.1, spec.totalDuration)) * 100;
      return '<span class="video-seek-tick" style="left:' + pct.toFixed(2) + '%" aria-hidden="true"></span>';
    }).join("");

    var chaptersHtml = spec.steps.map(function (st, idx) {
      return (
        '<button type="button" class="video-chapter-btn' + (idx === 0 ? " is-active" : "") +
          '" data-video-chapter="' + idx + '" aria-current="' + (idx === 0 ? "step" : "false") + '">' +
          '<span class="video-chapter-label">' + escapeHtml(st.label) + "</span>" +
          '<span class="video-chapter-time">' + escapeHtml(formatTime(st.start)) + "</span>" +
        "</button>"
      );
    }).join("");

    var speedOptionsHtml = SPEEDS.map(function (sp) {
      var label = sp === 1 ? "1x" : (sp + "x");
      return '<option value="' + sp + '"' + (prefs.speed === sp ? " selected" : "") + ">" + label + "</option>";
    }).join("");

    return (
      '<div class="video-player-box" data-video-player data-video-term-id="' + escapeHtml(term.id) + '" data-no-swipe="true">' +
        '<div class="video-header">' +
          '<span class="video-title">' + escapeHtml(spec.title) + "</span>" +
          '<div class="video-header-badges">' +
            '<span class="badge ' + (spec.isCustom ? "badge-video-custom" : "badge-neutral") + '">' + escapeHtml(typeBadge) + "</span>" +
            '<span class="video-duration-pill">' + escapeHtml(formatTime(spec.totalDuration)) + "</span>" +
          "</div>" +
          '<button type="button" class="video-ctrl-btn video-fs-close-btn" data-video-fs-close hidden aria-label="' +
            escapeHtml(t("videoExitFullscreen")) + '" title="' + escapeHtml(t("videoExitFullscreen")) + '">' +
            '<span class="ui-icon ui-icon-sm" data-icon="close" aria-hidden="true"></span>' +
          "</button>" +
        "</div>" +
        '<div class="video-stage-wrap" data-video-stage>' +
          '<canvas class="video-canvas" width="' + LOGICAL_W + '" height="' + LOGICAL_H + '" role="img" aria-label="' + escapeHtml(spec.title) + '"></canvas>' +
          '<button type="button" class="video-poster-overlay" data-video-poster aria-label="' + escapeHtml(t("videoPlay")) + '">' +
            '<span class="video-poster-play-ring">' +
              '<span class="ui-icon ui-icon-lg" data-icon="play" aria-hidden="true"></span>' +
            "</span>" +
            '<span class="video-poster-label" data-video-poster-label>' + escapeHtml(t("videoStartPrompt")) + "</span>" +
          "</button>" +
        "</div>" +
        '<div class="video-caption-bar"' + (prefs.captions ? "" : " hidden") + ' data-video-caption-bar>' +
          '<span class="video-caption-step" data-video-caption-step>' + escapeHtml(firstStep.label) + "</span>" +
          '<p class="video-caption-text" data-video-caption-text>' + escapeHtml(firstStep.caption) + "</p>" +
        "</div>" +
        '<div class="video-controls">' +
          '<div class="video-scrubber-wrap">' +
            '<div class="video-seek-track" aria-hidden="true">' +
              '<span class="video-seek-fill" data-video-seek-fill style="width:0%"></span>' +
              ticksHtml +
            "</div>" +
            '<input type="range" class="video-seek-input" data-video-seek min="0" max="1000" value="0" aria-label="' +
              escapeHtml(t("videoSeekLabel")) + '">' +
          "</div>" +
          '<div class="video-controls-row">' +
            '<div class="video-controls-left">' +
              '<button type="button" class="video-ctrl-btn video-play-btn" data-video-play aria-label="' + escapeHtml(t("videoPlay")) + '" title="' + escapeHtml(t("videoPlay")) + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="play" aria-hidden="true"></span>' +
              "</button>" +
              '<button type="button" class="video-ctrl-btn" data-video-prev aria-label="' + escapeHtml(t("videoPrevStep")) + '" title="' + escapeHtml(t("videoPrevStep")) + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="skip-prev" aria-hidden="true"></span>' +
              "</button>" +
              '<button type="button" class="video-ctrl-btn" data-video-next aria-label="' + escapeHtml(t("videoNextStep")) + '" title="' + escapeHtml(t("videoNextStep")) + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="skip-next" aria-hidden="true"></span>' +
              "</button>" +
              '<span class="video-time-display" data-video-time>0:00 / ' + escapeHtml(formatTime(spec.totalDuration)) + "</span>" +
            "</div>" +
            '<div class="video-controls-right">' +
              '<button type="button" class="video-ctrl-btn video-ctrl-pill' + (speechSupported && prefs.narrate ? " is-active" : "") +
                '" data-video-narrate aria-pressed="' + (speechSupported && prefs.narrate ? "true" : "false") + '"' +
                (!speechSupported ? " disabled" : "") + ' title="' +
                escapeHtml(!speechSupported ? t("videoNarrateUnsupported") : (prefs.narrate ? t("videoNarrateOn") : t("videoNarrateOff"))) + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="' + (speechSupported && prefs.narrate ? "volume" : "volume-off") + '" aria-hidden="true"></span>' +
                '<span class="video-ctrl-text" data-video-narrate-label>' +
                  escapeHtml(!speechSupported ? t("videoNarrateUnsupported") : (prefs.narrate ? t("videoNarrateOn") : t("videoNarrateOff"))) +
                "</span>" +
              "</button>" +
              '<button type="button" class="video-ctrl-btn' + (prefs.captions ? " is-active" : "") +
                '" data-video-captions aria-pressed="' + (prefs.captions ? "true" : "false") +
                '" aria-label="' + escapeHtml(t("videoCaptionsToggle")) + '" title="' + escapeHtml(t("videoCaptionsToggle")) + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="captions" aria-hidden="true"></span>' +
              "</button>" +
              '<select class="video-speed-select" data-video-speed aria-label="' + escapeHtml(t("videoSpeedLabel")) + '" title="' + escapeHtml(t("videoSpeedLabel")) + '">' +
                speedOptionsHtml +
              "</select>" +
              '<button type="button" class="video-ctrl-btn" data-video-expand aria-label="' + escapeHtml(t("videoFullscreen")) + '" title="' + escapeHtml(t("videoFullscreen")) + '">' +
                '<span class="ui-icon ui-icon-sm" data-icon="fullscreen" aria-hidden="true"></span>' +
              "</button>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="video-chapters" role="group" aria-label="Chapters">' + chaptersHtml + "</div>" +
      "</div>"
    );
  }

  function renderVideoSectionHtml(term, content, diagram, codeExample, uiLang, t) {
    var inner = renderVideoPlayerHtml(term, content, diagram, codeExample, uiLang, t);
    if (!inner) return "";
    return (
      '<section class="term-section">' +
        '<h2 class="term-section-title"><span class="ui-icon ui-icon-sm" data-icon="video" aria-hidden="true"></span>' +
          escapeHtml(t("sectionVideo")) + "</h2>" +
        inner +
      "</section>"
    );
  }

  function stopVideoSpeechIfOwned(cardKey) {
    var speech = window.ITSpeech;
    if (!speech) return;
    var st = speech.getState();
    if (st.speaking && st.kind === "video" && (!cardKey || st.cardKey === cardKey)) {
      speech.stop();
    }
  }

  function mountPlayer(box, spec, uiLang, t) {
    var id = "video-" + (++playerSeq);
    var canvas = box.querySelector(".video-canvas");
    var stageWrap = box.querySelector("[data-video-stage]");
    var posterBtn = box.querySelector("[data-video-poster]");
    var posterLabel = box.querySelector("[data-video-poster-label]");
    var captionBar = box.querySelector("[data-video-caption-bar]");
    var captionStepEl = box.querySelector("[data-video-caption-step]");
    var captionTextEl = box.querySelector("[data-video-caption-text]");
    var seekInput = box.querySelector("[data-video-seek]");
    var seekFill = box.querySelector("[data-video-seek-fill]");
    var playBtn = box.querySelector("[data-video-play]");
    var prevBtn = box.querySelector("[data-video-prev]");
    var nextBtn = box.querySelector("[data-video-next]");
    var timeEl = box.querySelector("[data-video-time]");
    var narrateBtn = box.querySelector("[data-video-narrate]");
    var narrateLabel = box.querySelector("[data-video-narrate-label]");
    var captionsBtn = box.querySelector("[data-video-captions]");
    var speedSelect = box.querySelector("[data-video-speed]");
    var expandBtn = box.querySelector("[data-video-expand]");
    var fsCloseBtn = box.querySelector("[data-video-fs-close]");
    var headerEl = box.querySelector(".video-header");
    var controlsEl = box.querySelector(".video-controls");
    var chapterBtns = Array.prototype.slice.call(box.querySelectorAll("[data-video-chapter]"));

    if (!canvas || !window.ITVideoScenes) return null;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    var speechSupported = Boolean(window.ITSpeech && window.ITSpeech.isSupported());
    var reducedMotion = false;
    try {
      reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (_e) {}

    var state = {
      playing: false,
      hasStarted: false,
      ended: false,
      elapsed: 0,
      globalT: 0,
      lastTs: 0,
      rafId: 0,
      currentStepIdx: 0,
      narrationPendingStep: -1,
      narrationSafetyTimer: 0,
      expanded: false,
      nativeFsActive: false,
      nativeFsEnteredAt: 0,
      lastResizeAt: 0,
      orientationLocked: false,
      orientationLockTimer: 0,
      controlsHidden: false,
      controlsHideTimer: 0,
      portalPlaceholder: null,
      savedScrollY: 0,
      destroyed: false
    };

    var dpr = 1;
    function resizeCanvas() {
      if (state.destroyed) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.round(LOGICAL_W * dpr);
      var targetH = Math.round(LOGICAL_H * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      renderCurrentFrame();
    }

    function getStepAtTime(sec) {
      var steps = spec.steps;
      for (var i = 0; i < steps.length; i++) {
        if (sec < steps[i].end || i === steps.length - 1) {
          var dur = Math.max(0.1, steps[i].duration);
          var localP = (sec - steps[i].start) / dur;
          return { index: i, step: steps[i], progress: Math.max(0, Math.min(1, localP)) };
        }
      }
      return { index: 0, step: steps[0], progress: 0 };
    }

    function clearNarrationTimer() {
      if (state.narrationSafetyTimer) {
        clearTimeout(state.narrationSafetyTimer);
        state.narrationSafetyTimer = 0;
      }
    }

    function clearControlsHideTimer() {
      if (state.controlsHideTimer) {
        clearTimeout(state.controlsHideTimer);
        state.controlsHideTimer = 0;
      }
    }

    function setControlsHidden(hidden) {
      var next = Boolean(hidden && state.expanded && state.playing);
      state.controlsHidden = next;
      box.classList.toggle("is-controls-hidden", next);
    }

    function scheduleControlsHide() {
      clearControlsHideTimer();
      if (!state.expanded || !state.playing) {
        setControlsHidden(false);
        return;
      }
      state.controlsHideTimer = setTimeout(function () {
        if (state.expanded && state.playing && !state.destroyed) {
          setControlsHidden(true);
        }
      }, 3200);
    }

    function showControlsTemporarily() {
      setControlsHidden(false);
      scheduleControlsHide();
    }

    function triggerNarrationForStep(stepIdx) {
      clearNarrationTimer();
      state.narrationPendingStep = -1;
      if (!state.playing || !prefs.narrate || !speechSupported || !window.ITSpeech) return;
      var st = spec.steps[stepIdx];
      if (!st || !st.caption) return;

      state.narrationPendingStep = stepIdx;
      var started = window.ITSpeech.speakSegments(
        [{ text: st.caption, lang: spec.narrationLang }],
        {
          kind: "video",
          cardKey: id,
          rate: prefs.speed,
          silentError: true,
          onEnd: function () {
            if (state.destroyed) return;
            if (state.narrationPendingStep === stepIdx) {
              clearNarrationTimer();
              state.narrationPendingStep = -1;
              // If visuals already reached plateau waiting for voice, advance immediately
              if (state.playing && state.elapsed >= st.end - 0.12) {
                if (stepIdx + 1 < spec.steps.length) {
                  state.elapsed = spec.steps[stepIdx + 1].start + 0.001;
                  syncStepUi(stepIdx + 1, true);
                } else {
                  finishPlayback();
                }
              }
            }
          }
        }
      );

      if (!started) {
        state.narrationPendingStep = -1;
        return;
      }

      // Safety fallback timeout so playback never hangs if browser TTS skips onend
      var maxWaitMs = Math.max(9000, Math.round((st.duration / Math.max(0.75, prefs.speed)) * 2200) + 5000);
      state.narrationSafetyTimer = setTimeout(function () {
        if (state.narrationPendingStep === stepIdx) {
          state.narrationPendingStep = -1;
        }
      }, maxWaitMs);
    }

    function renderCurrentFrame() {
      if (state.destroyed) return;
      var info = getStepAtTime(state.elapsed);
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var isInitialPoster = !state.hasStarted && !state.playing && !state.ended && state.elapsed === 0;
      var drawP = isInitialPoster ? 0.68 : (reducedMotion ? Math.max(0.85, info.progress) : info.progress);
      window.ITVideoScenes.renderFrame(ctx, LOGICAL_W, LOGICAL_H, spec, info.index, drawP, state.globalT, uiLang);
      ctx.restore();
    }

    function syncProgressUi() {
      var ratio = spec.totalDuration > 0 ? Math.max(0, Math.min(1, state.elapsed / spec.totalDuration)) : 0;
      if (seekFill) seekFill.style.width = (ratio * 100).toFixed(2) + "%";
      if (seekInput && document.activeElement !== seekInput) {
        seekInput.value = String(Math.round(ratio * 1000));
      }
      if (timeEl) {
        timeEl.textContent = formatTime(state.elapsed) + " / " + formatTime(spec.totalDuration);
      }
    }

    function syncStepUi(nextIdx, speak) {
      state.currentStepIdx = nextIdx;
      var st = spec.steps[nextIdx];
      if (st) {
        if (captionStepEl) captionStepEl.textContent = st.label;
        if (captionTextEl) captionTextEl.textContent = st.caption;
      }
      for (var i = 0; i < chapterBtns.length; i++) {
        var active = i === nextIdx;
        chapterBtns[i].classList.toggle("is-active", active);
        chapterBtns[i].classList.toggle("is-done", i < nextIdx);
        chapterBtns[i].setAttribute("aria-current", active ? "step" : "false");
      }
      if (speak) {
        triggerNarrationForStep(nextIdx);
      }
    }

    function syncPlayStateUi() {
      var playIcon = playBtn ? playBtn.querySelector(".ui-icon") : null;
      if (playIcon) {
        playIcon.setAttribute("data-icon", state.playing ? "pause" : (state.ended ? "reset" : "play"));
      }
      if (playBtn) {
        var lbl = state.playing ? t("videoPause") : (state.ended ? t("videoReplay") : t("videoPlay"));
        playBtn.setAttribute("aria-label", lbl);
        playBtn.setAttribute("title", lbl);
        playBtn.classList.toggle("is-playing", state.playing);
      }
      if (posterBtn) {
        posterBtn.hidden = state.playing || (state.hasStarted && !state.ended);
        var pIcon = posterBtn.querySelector(".ui-icon");
        if (pIcon) pIcon.setAttribute("data-icon", state.ended ? "reset" : "play");
        if (posterLabel) {
          posterLabel.textContent = state.ended ? t("videoReplay") : t("videoStartPrompt");
        }
      }
      box.classList.toggle("is-playing", state.playing);
    }

    function syncNarrateUi() {
      if (!narrateBtn) return;
      var on = speechSupported && prefs.narrate;
      narrateBtn.classList.toggle("is-active", on);
      narrateBtn.setAttribute("aria-pressed", on ? "true" : "false");
      var icon = narrateBtn.querySelector(".ui-icon");
      if (icon) icon.setAttribute("data-icon", on ? "volume" : "volume-off");
      var txt = !speechSupported ? t("videoNarrateUnsupported") : (on ? t("videoNarrateOn") : t("videoNarrateOff"));
      narrateBtn.setAttribute("title", txt);
      if (narrateLabel) narrateLabel.textContent = txt;
    }

    function syncCaptionsUi() {
      if (captionBar) captionBar.hidden = !prefs.captions;
      if (captionsBtn) {
        captionsBtn.classList.toggle("is-active", prefs.captions);
        captionsBtn.setAttribute("aria-pressed", prefs.captions ? "true" : "false");
      }
    }

    function clearOrientationLockTimer() {
      if (state.orientationLockTimer) {
        clearTimeout(state.orientationLockTimer);
        state.orientationLockTimer = 0;
      }
    }

    function scheduleLandscapeLock() {
      clearOrientationLockTimer();
      state.orientationLockTimer = setTimeout(function () {
        state.orientationLockTimer = 0;
        if (state.destroyed || !state.expanded || !state.nativeFsActive) return;
        if (getFullscreenElement() === box && !state.orientationLocked) {
          state.orientationLocked = tryLockLandscape();
        }
      }, 150);
    }

    function syncExpandUi() {
      box.classList.toggle("is-expanded", state.expanded);
      setFullscreenPageClasses(state.expanded);
      if (fsCloseBtn) {
        fsCloseBtn.hidden = !state.expanded;
      }
      if (expandBtn) {
        var icon = expandBtn.querySelector(".ui-icon");
        if (icon) icon.setAttribute("data-icon", state.expanded ? "exit-fullscreen" : "fullscreen");
        var lbl = state.expanded ? t("videoExitFullscreen") : t("videoFullscreen");
        expandBtn.setAttribute("aria-label", lbl);
        expandBtn.setAttribute("title", lbl);
      }
      if (state.expanded) {
        showControlsTemporarily();
      } else {
        clearControlsHideTimer();
        setControlsHidden(false);
      }
      resizeCanvas();
    }

    function restorePortalBox() {
      if (!state.portalPlaceholder) return;
      if (state.portalPlaceholder.parentNode) {
        state.portalPlaceholder.parentNode.insertBefore(box, state.portalPlaceholder);
        state.portalPlaceholder.parentNode.removeChild(state.portalPlaceholder);
      } else if (box.parentNode === document.body) {
        document.body.removeChild(box);
      }
      state.portalPlaceholder = null;
    }

    function enterExpand() {
      if (state.expanded || state.destroyed) return;
      for (var i = 0; i < activePlayers.length; i++) {
        if (activePlayers[i].id !== id && typeof activePlayers[i].exitExpand === "function") {
          activePlayers[i].exitExpand();
        }
      }
      state.savedScrollY = window.scrollY || window.pageYOffset || 0;
      if (box.parentNode && box.parentNode !== document.body) {
        state.portalPlaceholder = document.createComment("video-player-portal");
        box.parentNode.insertBefore(state.portalPlaceholder, box);
        document.body.appendChild(box);
      }
      state.expanded = true;
      state.nativeFsActive = false;
      state.nativeFsEnteredAt = 0;
      syncExpandUi();

      var fsReq = requestNativeFullscreen(box);
      if (fsReq && typeof fsReq.then === "function") {
        fsReq.then(function () {
          if (state.destroyed || !state.expanded) return;
          if (getFullscreenElement() === box) {
            state.nativeFsActive = true;
            state.nativeFsEnteredAt = Date.now();
            scheduleLandscapeLock();
            resizeCanvas();
          }
        }, function () {});
      } else if (getFullscreenElement() === box) {
        state.nativeFsActive = true;
        state.nativeFsEnteredAt = Date.now();
        scheduleLandscapeLock();
      }

      requestAnimationFrame(function () {
        if (!state.destroyed) resizeCanvas();
      });
    }

    function exitExpand(fromNativeExit) {
      if (!state.expanded && !state.portalPlaceholder) return;
      state.expanded = false;
      clearControlsHideTimer();
      clearOrientationLockTimer();
      setControlsHidden(false);
      if (state.orientationLocked) {
        state.orientationLocked = false;
        tryUnlockOrientation();
      }
      if (!fromNativeExit && getFullscreenElement() === box) {
        exitNativeFullscreen();
      }
      state.nativeFsActive = false;
      state.nativeFsEnteredAt = 0;
      syncExpandUi();
      restorePortalBox();

      var targetY = state.savedScrollY;
      requestAnimationFrame(function () {
        if (!state.destroyed && !state.expanded) {
          if (typeof targetY === "number" && Math.abs((window.scrollY || window.pageYOffset || 0) - targetY) > 4) {
            window.scrollTo(0, targetY);
          }
          resizeCanvas();
        }
      });
    }

    function finishPlayback() {
      state.playing = false;
      state.ended = true;
      state.elapsed = spec.totalDuration;
      clearNarrationTimer();
      clearControlsHideTimer();
      setControlsHidden(false);
      state.narrationPendingStep = -1;
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      syncProgressUi();
      syncPlayStateUi();
      renderCurrentFrame();
    }

    function tick(ts) {
      if (!state.playing || state.destroyed) return;
      if (!state.lastTs) state.lastTs = ts;
      var dt = Math.min(0.1, Math.max(0, (ts - state.lastTs) / 1000));
      state.lastTs = ts;

      state.globalT += dt * (reducedMotion ? 0.25 : 1.0);
      var prevStepIdx = state.currentStepIdx;
      var curStep = spec.steps[prevStepIdx];
      var nextElapsed = state.elapsed + dt * prefs.speed;

      // Hold smoothly near end of step while narration is still speaking this step
      if (state.narrationPendingStep === prevStepIdx && curStep && nextElapsed >= curStep.end - 0.05) {
        state.elapsed = curStep.end - 0.05;
      } else {
        state.elapsed = nextElapsed;
      }

      if (state.elapsed >= spec.totalDuration) {
        finishPlayback();
        return;
      }

      var info = getStepAtTime(state.elapsed);
      if (info.index !== prevStepIdx) {
        syncStepUi(info.index, true);
      }
      syncProgressUi();
      renderCurrentFrame();
      state.rafId = requestAnimationFrame(tick);
    }

    function play() {
      if (state.destroyed) return;
      // Pause any other playing video players
      for (var i = 0; i < activePlayers.length; i++) {
        if (activePlayers[i].id !== id) {
          activePlayers[i].pause();
        }
      }
      if (state.ended || state.elapsed >= spec.totalDuration - 0.05) {
        state.elapsed = 0;
        state.ended = false;
      }
      state.hasStarted = true;
      state.playing = true;
      state.lastTs = 0;
      var info = getStepAtTime(state.elapsed);
      syncStepUi(info.index, true);
      syncPlayStateUi();
      syncProgressUi();
      renderCurrentFrame();
      if (state.expanded) {
        scheduleControlsHide();
      }
      if (!state.rafId) {
        state.rafId = requestAnimationFrame(tick);
      }
    }

    function pause() {
      state.playing = false;
      clearNarrationTimer();
      clearControlsHideTimer();
      setControlsHidden(false);
      state.narrationPendingStep = -1;
      stopVideoSpeechIfOwned(id);
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      syncPlayStateUi();
      renderCurrentFrame();
    }

    function seekTo(sec, restartNarration) {
      state.hasStarted = true;
      state.elapsed = Math.max(0, Math.min(spec.totalDuration, sec));
      state.ended = state.elapsed >= spec.totalDuration - 0.02;
      clearNarrationTimer();
      state.narrationPendingStep = -1;
      stopVideoSpeechIfOwned(id);
      var info = getStepAtTime(state.elapsed);
      syncStepUi(info.index, Boolean(state.playing && restartNarration));
      syncProgressUi();
      syncPlayStateUi();
      renderCurrentFrame();
    }

    function jumpToChapter(idx) {
      var clamped = Math.max(0, Math.min(spec.steps.length - 1, idx));
      var targetSec = spec.steps[clamped].start + 0.001;
      if (!state.playing) {
        state.elapsed = targetSec;
        state.ended = false;
        play();
      } else {
        seekTo(targetSec, true);
      }
    }

    function toggleExpand() {
      if (state.expanded) exitExpand(false);
      else enterExpand();
    }

    // Event listeners
    if (playBtn) {
      playBtn.addEventListener("click", function () {
        if (state.playing) pause();
        else play();
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (posterBtn) {
      posterBtn.addEventListener("click", function () {
        play();
      });
    }

    if (stageWrap) {
      stageWrap.addEventListener("click", function (ev) {
        if (ev.target.closest("[data-video-poster]")) return;
        if (state.expanded && state.controlsHidden) {
          showControlsTemporarily();
          return;
        }
        if (state.playing) pause();
        else play();
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        var cur = spec.steps[state.currentStepIdx];
        if (cur && state.elapsed - cur.start > 1.8) {
          seekTo(cur.start + 0.001, true);
        } else {
          jumpToChapter(Math.max(0, state.currentStepIdx - 1));
        }
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (state.currentStepIdx + 1 < spec.steps.length) {
          jumpToChapter(state.currentStepIdx + 1);
        } else {
          finishPlayback();
        }
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (seekInput) {
      seekInput.addEventListener("input", function () {
        var frac = Number(seekInput.value) / 1000;
        seekTo(frac * spec.totalDuration, false);
        if (state.expanded) showControlsTemporarily();
      });
      seekInput.addEventListener("change", function () {
        var frac = Number(seekInput.value) / 1000;
        seekTo(frac * spec.totalDuration, true);
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (narrateBtn) {
      narrateBtn.addEventListener("click", function () {
        if (!speechSupported) return;
        prefs.narrate = !prefs.narrate;
        savePrefs();
        syncNarrateUi();
        if (!prefs.narrate) {
          clearNarrationTimer();
          state.narrationPendingStep = -1;
          stopVideoSpeechIfOwned(id);
        } else if (state.playing) {
          triggerNarrationForStep(state.currentStepIdx);
        }
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (captionsBtn) {
      captionsBtn.addEventListener("click", function () {
        prefs.captions = !prefs.captions;
        savePrefs();
        syncCaptionsUi();
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (speedSelect) {
      speedSelect.addEventListener("change", function () {
        var nextSpeed = Number(speedSelect.value);
        if (SPEEDS.indexOf(nextSpeed) !== -1) {
          prefs.speed = nextSpeed;
          savePrefs();
          if (state.playing && prefs.narrate) {
            triggerNarrationForStep(state.currentStepIdx);
          }
        }
        if (state.expanded) showControlsTemporarily();
      });
    }

    if (expandBtn) {
      expandBtn.addEventListener("click", toggleExpand);
    }

    if (fsCloseBtn) {
      fsCloseBtn.addEventListener("click", function () {
        exitExpand(false);
      });
    }

    function onChromeActivity() {
      if (state.expanded) showControlsTemporarily();
    }

    if (controlsEl) {
      controlsEl.addEventListener("pointerdown", onChromeActivity);
      controlsEl.addEventListener("focusin", onChromeActivity);
    }
    if (headerEl) {
      headerEl.addEventListener("pointerdown", onChromeActivity);
    }
    box.addEventListener("mousemove", function () {
      if (state.expanded && state.playing) {
        showControlsTemporarily();
      }
    });

    for (var ci = 0; ci < chapterBtns.length; ci++) {
      (function (btn) {
        btn.addEventListener("click", function () {
          var cIdx = parseInt(btn.getAttribute("data-video-chapter"), 10);
          if (!isNaN(cIdx)) jumpToChapter(cIdx);
        });
      })(chapterBtns[ci]);
    }

    function onKeyDown(ev) {
      if (!state.expanded) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        exitExpand(false);
      } else if (ev.key === " ") {
        var tag = ev.target && ev.target.tagName;
        if (tag !== "BUTTON" && tag !== "INPUT" && tag !== "SELECT") {
          ev.preventDefault();
          if (state.playing) pause();
          else play();
          showControlsTemporarily();
        }
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        if (prevBtn) prevBtn.click();
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        if (nextBtn) nextBtn.click();
      }
    }
    document.addEventListener("keydown", onKeyDown);

    function onFullscreenChange() {
      if (state.destroyed) return;
      var fsEl = getFullscreenElement();
      if (fsEl === box) {
        state.nativeFsActive = true;
        state.nativeFsEnteredAt = Date.now();
        scheduleLandscapeLock();
        resizeCanvas();
      } else if (state.nativeFsActive && state.expanded) {
        var now = Date.now();
        var heldMs = now - (state.nativeFsEnteredAt || 0);
        var sinceResizeMs = now - (state.lastResizeAt || 0);
        state.nativeFsActive = false;
        clearOrientationLockTimer();
        if (state.orientationLocked) {
          state.orientationLocked = false;
          tryUnlockOrientation();
        }
        // Only exit CSS fullscreen if native fullscreen was genuinely held and exited by the user
        // (not immediately bounced by headless/WebView browsers or dropped during resize/rotation)
        if (heldMs >= 600 && sinceResizeMs >= 350) {
          exitExpand(true);
        } else {
          resizeCanvas();
        }
      }
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("webkitfullscreenchange", onFullscreenChange);

    function onViewportResize() {
      if (state.expanded && !state.destroyed) {
        state.lastResizeAt = Date.now();
        resizeCanvas();
      }
    }
    window.addEventListener("resize", onViewportResize);
    window.addEventListener("orientationchange", onViewportResize);

    var ro = null;
    if (typeof window.ResizeObserver === "function" && stageWrap) {
      ro = new window.ResizeObserver(function () {
        resizeCanvas();
      });
      ro.observe(stageWrap);
    }

    // Initial crisp poster frame render
    state.elapsed = 0;
    syncProgressUi();
    syncStepUi(0, false);
    syncPlayStateUi();
    syncNarrateUi();
    syncCaptionsUi();
    resizeCanvas();

    var handle = {
      id: id,
      box: box,
      play: play,
      pause: pause,
      exitExpand: function () { exitExpand(false); },
      isAttached: function () {
        if (state.portalPlaceholder) {
          return document.body.contains(state.portalPlaceholder);
        }
        return document.body.contains(box);
      },
      destroy: function () {
        if (state.destroyed) return;
        state.destroyed = true;
        pause();
        clearControlsHideTimer();
        clearOrientationLockTimer();
        if (state.orientationLocked) {
          state.orientationLocked = false;
          tryUnlockOrientation();
        }
        if (getFullscreenElement() === box) {
          exitNativeFullscreen();
        }
        state.nativeFsActive = false;
        if (state.expanded || state.portalPlaceholder) {
          state.expanded = false;
          box.classList.remove("is-expanded");
          box.classList.remove("is-controls-hidden");
          if (fsCloseBtn) fsCloseBtn.hidden = true;
          setFullscreenPageClasses(false);
          restorePortalBox();
        }
        document.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("fullscreenchange", onFullscreenChange);
        document.removeEventListener("webkitfullscreenchange", onFullscreenChange);
        window.removeEventListener("resize", onViewportResize);
        window.removeEventListener("orientationchange", onViewportResize);
        if (ro) {
          try { ro.disconnect(); } catch (_e) {}
          ro = null;
        }
      }
    };

    activePlayers.push(handle);
    return handle;
  }

  function stopAll() {
    var copy = activePlayers.slice();
    activePlayers = [];
    for (var i = 0; i < copy.length; i++) {
      copy[i].destroy();
    }
    stopVideoSpeechIfOwned("");
    setFullscreenPageClasses(false);
  }

  function mountIn(rootEl, options) {
    if (!rootEl || !options || !options.term) return [];
    // Clean up any detached players before mounting new ones
    activePlayers = activePlayers.filter(function (p) {
      var attached = typeof p.isAttached === "function" ? p.isAttached() : document.body.contains(p.box);
      if (!attached) {
        p.destroy();
        return false;
      }
      return true;
    });

    var boxes = rootEl.querySelectorAll("[data-video-player]");
    var mounted = [];
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      if (box.dataset.videoMounted === "1") continue;
      box.dataset.videoMounted = "1";
      var spec = buildVideoSpec(
        options.term,
        options.content,
        options.diagram,
        options.codeExample,
        options.lang,
        options.t
      );
      if (spec) {
        var h = mountPlayer(box, spec, options.lang, options.t);
        if (h) {
          mounted.push(h);
          if (options.autoplay && mounted.length === 1) {
            h.play();
          }
        }
      }
    }
    return mounted;
  }

  if (window.ITSpeech && typeof window.ITSpeech.onStateChange === "function") {
    window.ITSpeech.onStateChange(function (st) {
      if (st && st.speaking && st.kind !== "video") {
        for (var i = 0; i < activePlayers.length; i++) {
          activePlayers[i].pause();
        }
      }
    });
  }

  window.addEventListener("pagehide", stopAll);

  window.ITVideos = {
    hasVideo: hasVideo,
    hasCustomVideo: hasCustomVideo,
    buildVideoSpec: buildVideoSpec,
    renderVideoPlayerHtml: renderVideoPlayerHtml,
    renderVideoSectionHtml: renderVideoSectionHtml,
    formatTime: formatTime,
    mountIn: mountIn,
    stopAll: stopAll,
    getCustomIds: function () {
      return window.IT_TECH_VIDEOS ? Object.keys(window.IT_TECH_VIDEOS) : [];
    },
    getCustomCount: function () {
      return window.IT_TECH_VIDEOS ? Object.keys(window.IT_TECH_VIDEOS).length : 0;
    }
  };
})();
