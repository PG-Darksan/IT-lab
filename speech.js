(function () {
  "use strict";

  var STORAGE_KEY = "it-zukan-tts-v1";
  var RATES = [0.75, 1.0, 1.25, 1.5, 1.75, 2.0];
  var MAX_CHUNK_LEN = 140;

  var LANG_TO_BCP47 = {
    ja: "ja-JP",
    en: "en-US",
    "zh-CN": "zh-CN",
    "zh-TW": "zh-TW",
    ko: "ko-KR",
    es: "es-ES",
    pt: "pt-BR",
    fr: "fr-FR",
    de: "de-DE",
    it: "it-IT",
    ru: "ru-RU",
    vi: "vi-VN",
    id: "id-ID"
  };

  var CHOICE_PREFIX = {
    ja: "{num}番。",
    en: "Option {num}. ",
    "zh-CN": "第{num}项。",
    "zh-TW": "第{num}項。",
    ko: "{num}번. ",
    es: "Opción {num}. ",
    pt: "Opção {num}. ",
    fr: "Option {num}. ",
    de: "Option {num}. ",
    it: "Opzione {num}. ",
    ru: "Вариант {num}. ",
    vi: "Lựa chọn {num}. ",
    id: "Pilihan {num}. "
  };

  var SUB_SUP_MAP = {
    "⁰": "0", "¹": "1", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
    "⁺": "+", "⁻": "-", "⁼": "=", "⁽": "(", "⁾": ")", "ⁿ": "n", "ˣ": "x",
    "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
    "ᵢ": "i", "ⱼ": "j", "ₖ": "k", "ₘ": "m", "ₙ": "n", "ŷ": "y"
  };

  var prefs = {
    autoRead: false,
    readChoices: true,
    readFeedback: false,
    rate: 1.0,
    voices: Object.create(null)
  };

  var voices = [];
  var state = {
    speaking: false,
    kind: "",
    cardKey: "",
    activeTarget: ""
  };

  var runId = 0;
  var currentUtterance = null;
  var stateListeners = [];
  var prefsListeners = [];
  var voicesListeners = [];

  function isSupported() {
    try {
      return typeof window !== "undefined" &&
        "speechSynthesis" in window &&
        Boolean(window.speechSynthesis) &&
        typeof window.SpeechSynthesisUtterance === "function";
    } catch (_e) {
      return false;
    }
  }

  function safeReadStorage() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_e) {
      return null;
    }
  }

  function safeWriteStorage(obj) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
      return true;
    } catch (_e) {
      return false;
    }
  }

  function normalizeRate(raw) {
    var num = Number(raw);
    if (!isFinite(num)) return 1.0;
    var best = 1.0;
    var bestDiff = Infinity;
    for (var i = 0; i < RATES.length; i++) {
      var diff = Math.abs(RATES[i] - num);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = RATES[i];
      }
    }
    return best;
  }

  function normalizeLangKey(langCode) {
    var s = String(langCode || "ja").trim().replace(/_/g, "-");
    if (!s) return "ja";
    if (LANG_TO_BCP47[s]) return s;
    var lower = s.toLowerCase();
    if (lower.indexOf("zh") === 0) {
      return /hant|-tw|-hk|-mo/.test(lower) ? "zh-TW" : "zh-CN";
    }
    var base = lower.split("-")[0];
    return LANG_TO_BCP47[base] ? base : "en";
  }

  function toBcp47(langCode) {
    var key = normalizeLangKey(langCode);
    return LANG_TO_BCP47[key] || "en-US";
  }

  function loadPrefs() {
    var raw = safeReadStorage();
    if (!raw || typeof raw !== "object") return;
    prefs.autoRead = Boolean(raw.autoRead);
    prefs.readChoices = raw.readChoices === undefined ? true : Boolean(raw.readChoices);
    prefs.readFeedback = Boolean(raw.readFeedback);
    prefs.rate = normalizeRate(raw.rate);
    var nextVoices = Object.create(null);
    if (raw.voices && typeof raw.voices === "object") {
      var keys = Object.keys(raw.voices);
      for (var i = 0; i < keys.length; i++) {
        var k = normalizeLangKey(keys[i]);
        if (typeof raw.voices[keys[i]] === "string" && raw.voices[keys[i]]) {
          nextVoices[k] = raw.voices[keys[i]];
        }
      }
    }
    prefs.voices = nextVoices;
  }

  function savePrefs() {
    var plainVoices = {};
    var keys = Object.keys(prefs.voices);
    for (var i = 0; i < keys.length; i++) {
      if (prefs.voices[keys[i]]) {
        plainVoices[keys[i]] = prefs.voices[keys[i]];
      }
    }
    safeWriteStorage({
      autoRead: prefs.autoRead,
      readChoices: prefs.readChoices,
      readFeedback: prefs.readFeedback,
      rate: prefs.rate,
      voices: plainVoices
    });
  }

  function notify(list, payload) {
    for (var i = 0; i < list.length; i++) {
      try {
        list[i](payload);
      } catch (_e) {}
    }
  }

  function getState() {
    return {
      supported: isSupported(),
      speaking: state.speaking,
      kind: state.kind,
      cardKey: state.cardKey,
      activeTarget: state.activeTarget
    };
  }

  function getPrefs() {
    var copyVoices = {};
    var keys = Object.keys(prefs.voices);
    for (var i = 0; i < keys.length; i++) {
      copyVoices[keys[i]] = prefs.voices[keys[i]];
    }
    return {
      autoRead: prefs.autoRead,
      readChoices: prefs.readChoices,
      readFeedback: prefs.readFeedback,
      rate: prefs.rate,
      voices: copyVoices
    };
  }

  function updatePrefs(patch) {
    if (!patch || typeof patch !== "object") return getPrefs();
    var changed = false;
    if (Object.prototype.hasOwnProperty.call(patch, "autoRead")) {
      var nextAuto = Boolean(patch.autoRead);
      if (prefs.autoRead !== nextAuto) {
        prefs.autoRead = nextAuto;
        changed = true;
      }
    }
    if (Object.prototype.hasOwnProperty.call(patch, "readChoices")) {
      var nextChoices = Boolean(patch.readChoices);
      if (prefs.readChoices !== nextChoices) {
        prefs.readChoices = nextChoices;
        changed = true;
      }
    }
    if (Object.prototype.hasOwnProperty.call(patch, "readFeedback")) {
      var nextFb = Boolean(patch.readFeedback);
      if (prefs.readFeedback !== nextFb) {
        prefs.readFeedback = nextFb;
        changed = true;
      }
    }
    if (Object.prototype.hasOwnProperty.call(patch, "rate")) {
      var nextRate = normalizeRate(patch.rate);
      if (prefs.rate !== nextRate) {
        prefs.rate = nextRate;
        changed = true;
      }
    }
    if (Object.prototype.hasOwnProperty.call(patch, "voiceLang") && Object.prototype.hasOwnProperty.call(patch, "voiceURI")) {
      var lk = normalizeLangKey(patch.voiceLang);
      var uri = String(patch.voiceURI || "");
      var prevUri = prefs.voices[lk] || "";
      if (prevUri !== uri) {
        if (uri) prefs.voices[lk] = uri;
        else delete prefs.voices[lk];
        changed = true;
      }
    }
    if (changed) {
      savePrefs();
      notify(prefsListeners, getPrefs());
    }
    return getPrefs();
  }

  function refreshVoices() {
    if (!isSupported()) {
      voices = [];
      return voices;
    }
    try {
      var list = window.speechSynthesis.getVoices();
      voices = Array.isArray(list) ? list.slice() : [];
    } catch (_e) {
      voices = [];
    }
    return voices;
  }

  function voiceMatchesLang(voice, langCode) {
    if (!voice || !voice.lang) return false;
    var key = normalizeLangKey(langCode);
    var vTag = String(voice.lang).trim().replace(/_/g, "-").toLowerCase();
    if (key === "zh-CN") {
      return vTag === "zh" || vTag === "zh-cn" || vTag.indexOf("zh-hans") === 0 || vTag === "zh-sg";
    }
    if (key === "zh-TW") {
      return vTag === "zh-tw" || vTag === "zh-hk" || vTag === "zh-mo" || vTag.indexOf("zh-hant") === 0;
    }
    var base = key.toLowerCase().split("-")[0];
    return vTag === base || vTag.indexOf(base + "-") === 0;
  }

  function scoreVoice(voice, targetBcp47) {
    var score = 0;
    var vTag = String(voice.lang || "").trim().replace(/_/g, "-").toLowerCase();
    var tTag = String(targetBcp47 || "").toLowerCase();
    if (vTag === tTag) score += 10;
    if (voice.default) score += 3;
    if (voice.localService) score += 1;
    var name = String(voice.name || "");
    if (/Natural|Neural|Online|Enhanced|Premium|Kyoko|O-Ren|Nanami|Haruka|Ayumi|Ichiro|Google|Microsoft|Samantha|Daniel/i.test(name)) {
      score += 4;
    }
    return score;
  }

  function getVoicesForLang(langCode) {
    if (!voices.length) refreshVoices();
    var targetBcp47 = toBcp47(langCode);
    var matched = [];
    for (var i = 0; i < voices.length; i++) {
      if (voiceMatchesLang(voices[i], langCode)) {
        matched.push(voices[i]);
      }
    }
    matched.sort(function (a, b) {
      var diff = scoreVoice(b, targetBcp47) - scoreVoice(a, targetBcp47);
      if (diff !== 0) return diff;
      return String(a.name || "").localeCompare(String(b.name || ""));
    });
    return matched;
  }

  function pickVoice(langCode) {
    var key = normalizeLangKey(langCode);
    var list = getVoicesForLang(key);
    if (!list.length) return null;
    var preferredUri = prefs.voices[key];
    if (preferredUri) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].voiceURI === preferredUri) {
          return list[i];
        }
      }
    }
    return list[0];
  }

  function getChoicePrefix(langCode, num) {
    var key = normalizeLangKey(langCode);
    var tpl = CHOICE_PREFIX[key] || CHOICE_PREFIX.en;
    return tpl.replace("{num}", String(num));
  }

  function normalizeText(raw, langCode) {
    var text = String(raw == null ? "" : raw);
    if (!text) return "";
    var isJa = normalizeLangKey(langCode) === "ja";

    // Strip markdown inline code backticks and zero-width spaces
    text = text.replace(/`([^`\n]+)`/g, "$1").replace(/\u200b/g, "");

    // Strip redundant parenthetical symbol glosses before symbol expansion
    // e.g. "無限大（∞）" -> "無限大", "平方根（√）" -> "平方根", "infinity (∞)" -> "infinity"
    if (isJa) {
      text = text
        .replace(/(無限大|無限)\s*[（(]\s*∞\s*[）)]/g, "$1")
        .replace(/(ルート|平方根)\s*[（(]\s*√\s*[）)]/g, "$1")
        .replace(/(シグマ|総和|合計)\s*[（(]\s*∑\s*[）)]/g, "$1")
        .replace(/(マイナス|負)\s*[（(]\s*[−-]\s*[）)]/g, "$1")
        .replace(/(プラス|正)\s*[（(]\s*[+＋]\s*[）)]/g, "$1")
        .replace(/(およそ|約)\s*[（(]\s*≈\s*[）)]/g, "$1")
        .replace(/(以上)\s*[（(]\s*(?:≥|>=)\s*[）)]/g, "$1")
        .replace(/(以下)\s*[（(]\s*(?:≤|<=)\s*[）)]/g, "$1")
        .replace(/(ノットイコール|不一致)\s*[（(]\s*(?:≠|!=)\s*[）)]/g, "$1")
        .replace(/(イコール|等号)\s*[（(]\s*[=＝]\s*[）)]/g, "$1")
        .replace(/(かける|乗算)\s*[（(]\s*×\s*[）)]/g, "$1")
        .replace(/(わる|除算)\s*[（(]\s*÷\s*[）)]/g, "$1")
        .replace(/(パーセント)\s*[（(]\s*[%％]\s*[）)]/g, "$1")
        .replace(/(2乗|二乗)\s*[（(]\s*²\s*[）)]/g, "$1")
        .replace(/(3乗|三乗)\s*[（(]\s*³\s*[）)]/g, "$1")
        .replace(/(\d[0-9.:]*)\s*[〜～]\s*(\d)/g, "$1 から $2")
        .replace(/(\d)\s*°/g, "$1度")
        .replace(/([ぁ-んァ-ヶ一-龯ー])\s*[/／]\s*([ぁ-んァ-ヶ一-龯ー])/g, "$1、$2")
        .replace(/[→⇒]/g, "、")
        .replace(/↔/g, " と ")
        .replace(/±/g, " プラスマイナス ")
        .replace(/≤/g, " 以下 ")
        .replace(/≥/g, " 以上 ")
        .replace(/≠/g, " ノットイコール ")
        .replace(/≈/g, " およそ ")
        .replace(/∞/g, " 無限大 ")
        .replace(/√/g, " ルート ")
        .replace(/∑/g, " シグマ ")
        .replace(/∈/g, " 属する ")
        .replace(/¬/g, " ノット ")
        .replace(/−/g, " マイナス ")
        .replace(/＋/g, " プラス ")
        .replace(/×/g, " かける ")
        .replace(/÷/g, " わる ")
        .replace(/²/g, " の2乗 ")
        .replace(/³/g, " の3乗 ");
    } else {
      text = text
        .replace(/(infinity)\s*\(\s*∞\s*\)/gi, "$1")
        .replace(/(square root)\s*\(\s*√\s*\)/gi, "$1")
        .replace(/(minus)\s*\(\s*[−-]\s*\)/gi, "$1")
        .replace(/(plus)\s*\(\s*\+\s*\)/gi, "$1")
        .replace(/(approximately)\s*\(\s*≈\s*\)/gi, "$1")
        .replace(/[→⇒]/g, ", ")
        .replace(/↔/g, " and ")
        .replace(/±/g, " plus or minus ")
        .replace(/≤/g, " less than or equal to ")
        .replace(/≥/g, " greater than or equal to ")
        .replace(/≠/g, " not equal to ")
        .replace(/≈/g, " approximately ")
        .replace(/∞/g, " infinity ")
        .replace(/√/g, " square root of ")
        .replace(/∑/g, " sum of ")
        .replace(/∈/g, " in ")
        .replace(/¬/g, " not ")
        .replace(/−/g, " minus ")
        .replace(/×/g, " times ")
        .replace(/÷/g, " divided by ")
        .replace(/²/g, " squared ")
        .replace(/³/g, " cubed ");
    }

    // Replace remaining Unicode subscripts/superscripts so engines don't silently skip them
    text = text.replace(/[⁰¹⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿˣ₀₁₂₃₄₅₆₇₈₉ᵢⱼₖₘₙŷ]/g, function (ch) {
      return SUB_SUP_MAP[ch] || ch;
    });

    // Deduplicate any remaining "X（X）" / "X(X)" after symbol expansion
    text = text.replace(/([^\s、。（）()「」『』]{2,})\s*[（(]\s*\1\s*[）)]/gi, "$1");

    // Clean up duplicate Japanese punctuation produced by symbol substitution
    if (isJa) {
      text = text
        .replace(/、(?:\s*、)+/g, "、")
        .replace(/。(?:\s*。)+/g, "。")
        .replace(/「\s*、/g, "「")
        .replace(/、\s*」/g, "」");
    }

    return text.replace(/\s+/g, " ").trim();
  }

  function splitLongPiece(piece, maxLen) {
    if (piece.length <= maxLen) return [piece];
    var out = [];
    var remaining = piece;
    while (remaining.length > maxLen) {
      var cut = -1;
      var windowStr = remaining.slice(0, maxLen + 1);
      var commaMatches = [
        windowStr.lastIndexOf("、"),
        windowStr.lastIndexOf("，"),
        windowStr.lastIndexOf(", "),
        windowStr.lastIndexOf("；"),
        windowStr.lastIndexOf("; "),
        windowStr.lastIndexOf(" ")
      ];
      for (var i = 0; i < commaMatches.length; i++) {
        if (commaMatches[i] >= Math.floor(maxLen * 0.45) && commaMatches[i] > cut) {
          cut = commaMatches[i] + 1;
        }
      }
      if (cut <= 0) cut = maxLen;
      var head = remaining.slice(0, cut).trim();
      if (head) out.push(head);
      remaining = remaining.slice(cut).trim();
    }
    if (remaining) out.push(remaining);
    return out;
  }

  function splitIntoChunks(text, maxLen) {
    var limit = maxLen || MAX_CHUNK_LEN;
    if (!text) return [];
    if (text.length <= limit) return [text];

    var rawSentences = [];
    var buf = "";
    for (var i = 0; i < text.length; i++) {
      var ch = text.charAt(i);
      buf += ch;
      var next = text.charAt(i + 1);
      var isCjkEnd = ch === "。" || ch === "！" || ch === "？";
      var isLatinEnd = (ch === "." || ch === "!" || ch === "?") && (!next || /\s/.test(next));
      if (isCjkEnd || isLatinEnd || ch === "\n") {
        var trimmed = buf.trim();
        if (trimmed) rawSentences.push(trimmed);
        buf = "";
      }
    }
    if (buf.trim()) rawSentences.push(buf.trim());

    var chunks = [];
    var current = "";
    var sep = "";
    for (var j = 0; j < rawSentences.length; j++) {
      var parts = splitLongPiece(rawSentences[j], limit);
      for (var k = 0; k < parts.length; k++) {
        var part = parts[k];
        if (!current) {
          current = part;
        } else {
          sep = /[。！？]$/.test(current) ? "" : " ";
          if (current.length + sep.length + part.length <= limit) {
            current += sep + part;
          } else {
            chunks.push(current);
            current = part;
          }
        }
      }
    }
    if (current) chunks.push(current);
    return chunks;
  }

  function setState(next) {
    var changed =
      state.speaking !== next.speaking ||
      state.kind !== next.kind ||
      state.cardKey !== next.cardKey ||
      state.activeTarget !== next.activeTarget;
    state.speaking = next.speaking;
    state.kind = next.kind;
    state.cardKey = next.cardKey;
    state.activeTarget = next.activeTarget;
    if (changed) {
      notify(stateListeners, getState());
    }
  }

  function stop() {
    runId++;
    currentUtterance = null;
    if (isSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch (_e) {}
    }
    setState({
      speaking: false,
      kind: "",
      cardKey: "",
      activeTarget: ""
    });
  }

  function speakSegments(segments, options) {
    if (!isSupported()) return false;
    options = options || {};
    if (!Array.isArray(segments) || !segments.length) {
      stop();
      return false;
    }

    var queue = [];
    for (var i = 0; i < segments.length; i++) {
      var seg = segments[i];
      if (!seg || !seg.text) continue;
      var langKey = normalizeLangKey(seg.lang);
      var clean = normalizeText(seg.text, langKey);
      if (!clean) continue;
      var chunks = splitIntoChunks(clean, MAX_CHUNK_LEN);
      for (var c = 0; c < chunks.length; c++) {
        queue.push({
          text: chunks[c],
          langKey: langKey,
          bcp47: toBcp47(langKey),
          target: seg.target || ""
        });
      }
    }

    if (!queue.length) {
      stop();
      return false;
    }

    var myRun = ++runId;
    currentUtterance = null;
    var synth = window.speechSynthesis;
    try {
      synth.cancel();
      if (synth.paused) synth.resume();
    } catch (_e) {}

    var kind = String(options.kind || "question");
    var cardKey = String(options.cardKey || "");
    var effectiveRate = options.rate !== undefined ? normalizeRate(options.rate) : prefs.rate;
    var idx = 0;

    setState({
      speaking: true,
      kind: kind,
      cardKey: cardKey,
      activeTarget: queue[0].target
    });

    function finishClean(notifyEnd) {
      if (myRun !== runId) return;
      currentUtterance = null;
      setState({
        speaking: false,
        kind: "",
        cardKey: "",
        activeTarget: ""
      });
      if (notifyEnd && typeof options.onEnd === "function") {
        try { options.onEnd(); } catch (_e) {}
      }
    }

    function speakNext() {
      if (myRun !== runId) return;
      if (idx >= queue.length) {
        finishClean(true);
        return;
      }

      var item = queue[idx++];
      setState({
        speaking: true,
        kind: kind,
        cardKey: cardKey,
        activeTarget: item.target
      });

      var utt = new window.SpeechSynthesisUtterance(item.text);
      utt.lang = item.bcp47;
      utt.rate = effectiveRate;
      utt.pitch = 1.0;
      utt.volume = 1.0;
      var chosenVoice = pickVoice(item.langKey);
      if (chosenVoice) {
        utt.voice = chosenVoice;
        if (chosenVoice.lang) utt.lang = chosenVoice.lang;
      }

      utt.onend = function () {
        if (myRun !== runId) return;
        speakNext();
      };

      utt.onerror = function (ev) {
        if (myRun !== runId) return;
        var errCode = ev && ev.error ? String(ev.error) : "";
        currentUtterance = null;
        setState({
          speaking: false,
          kind: "",
          cardKey: "",
          activeTarget: ""
        });
        if (errCode !== "canceled" && errCode !== "interrupted" && errCode !== "not-allowed") {
          if (typeof options.onError === "function" && !options.silentError) {
            try { options.onError(errCode); } catch (_e) {}
          }
        }
      };

      currentUtterance = utt;
      try {
        synth.speak(utt);
      } catch (_e) {
        finishClean(false);
      }
    }

    speakNext();
    return true;
  }

  function onStateChange(fn) {
    if (typeof fn === "function") stateListeners.push(fn);
  }

  function onPrefsChange(fn) {
    if (typeof fn === "function") prefsListeners.push(fn);
  }

  function onVoicesChange(fn) {
    if (typeof fn === "function") voicesListeners.push(fn);
  }

  loadPrefs();
  if (isSupported()) {
    refreshVoices();
    try {
      if (typeof window.speechSynthesis.addEventListener === "function") {
        window.speechSynthesis.addEventListener("voiceschanged", function () {
          refreshVoices();
          notify(voicesListeners, voices.slice());
        });
      } else {
        window.speechSynthesis.onvoiceschanged = function () {
          refreshVoices();
          notify(voicesListeners, voices.slice());
        };
      }
    } catch (_e) {}
  }

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_KEY) {
      loadPrefs();
      notify(prefsListeners, getPrefs());
    }
  });

  window.addEventListener("pagehide", stop);
  window.addEventListener("beforeunload", stop);

  window.ITSpeech = {
    STORAGE_KEY: STORAGE_KEY,
    RATES: RATES.slice(),
    isSupported: isSupported,
    getState: getState,
    getPrefs: getPrefs,
    updatePrefs: updatePrefs,
    getVoicesForLang: getVoicesForLang,
    getChoicePrefix: getChoicePrefix,
    normalizeLangKey: normalizeLangKey,
    normalizeText: normalizeText,
    splitIntoChunks: splitIntoChunks,
    speakSegments: speakSegments,
    stop: stop,
    onStateChange: onStateChange,
    onPrefsChange: onPrefsChange,
    onVoicesChange: onVoicesChange
  };
})();
