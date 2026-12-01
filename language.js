(function () {
  var STORAGE_KEY = "it-zukan-language";

  // Supported UI languages. `translator` is the BCP 47 code passed to the
  // browser Translator API; `short` is the compact label used on small screens.
  var LANGUAGES = [
    { code: "ja", label: "日本語", short: "JA", translator: "ja" },
    { code: "en", label: "English", short: "EN", translator: "en" },
    { code: "zh-CN", label: "简体中文", short: "简中", translator: "zh" },
    { code: "zh-TW", label: "繁體中文", short: "繁中", translator: "zh-Hant" },
    { code: "ko", label: "한국어", short: "KO", translator: "ko" },
    { code: "es", label: "Español", short: "ES", translator: "es" },
    { code: "pt", label: "Português", short: "PT", translator: "pt" },
    { code: "fr", label: "Français", short: "FR", translator: "fr" },
    { code: "de", label: "Deutsch", short: "DE", translator: "de" },
    { code: "it", label: "Italiano", short: "IT", translator: "it" },
    { code: "ru", label: "Русский", short: "RU", translator: "ru" },
    { code: "vi", label: "Tiếng Việt", short: "VI", translator: "vi" },
    { code: "id", label: "Bahasa Indonesia", short: "ID", translator: "id" }
  ];
  var LANG_BY_CODE = Object.create(null);
  for (var li = 0; li < LANGUAGES.length; li++) {
    LANG_BY_CODE[LANGUAGES[li].code] = LANGUAGES[li];
  }

  var currentLang = "ja";
  var translationCache = Object.create(null); // key: lang + ":" + termId
  var showTranslatedMap = Object.create(null);
  var translatorPromises = Object.create(null);
  var listeners = [];

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_e) {
      return null;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (_e) {
      return false;
    }
  }

  // Map any BCP 47 tag (e.g. "pt-BR", "zh-Hant-HK", "en_US") to a supported code.
  function normalizeLang(raw) {
    var tag = String(raw || "").trim().replace(/_/g, "-");
    if (!tag) return "";
    if (LANG_BY_CODE[tag]) return tag;
    var lower = tag.toLowerCase();
    if (lower.indexOf("zh") === 0) {
      if (/hant|-tw|-hk|-mo/.test(lower)) return "zh-TW";
      return "zh-CN";
    }
    var base = lower.split("-")[0];
    if (base === "in") base = "id"; // legacy Indonesian tag
    return LANG_BY_CODE[base] ? base : "";
  }

  function detectBrowserLang() {
    var list = [];
    try {
      if (Array.isArray(navigator.languages)) list = navigator.languages.slice();
      if (navigator.language) list.push(navigator.language);
    } catch (_e) {}
    for (var i = 0; i < list.length; i++) {
      var code = normalizeLang(list[i]);
      if (code) return code;
    }
    return "ja";
  }

  function initLanguage() {
    var saved = normalizeLang(safeGetStorage(STORAGE_KEY));
    currentLang = saved || detectBrowserLang();
    document.documentElement.lang = currentLang;
  }

  function getLang() {
    return currentLang;
  }

  function getLanguages() {
    return LANGUAGES.slice();
  }

  function getLanguageInfo(code) {
    return LANG_BY_CODE[code || currentLang] || LANG_BY_CODE.ja;
  }

  function setLang(lang, options) {
    var next = normalizeLang(lang) || "ja";
    var changed = next !== currentLang;
    currentLang = next;
    document.documentElement.lang = currentLang;
    if (!options || !options.fromStorage) {
      safeSetStorage(STORAGE_KEY, currentLang);
    }
    if (changed || (options && options.force)) {
      for (var i = 0; i < listeners.length; i++) {
        try {
          listeners[i](currentLang);
        } catch (_e) {}
      }
    }
  }

  function onChange(fn) {
    if (typeof fn === "function") {
      listeners.push(fn);
    }
  }

  function has(obj, key) {
    return Boolean(obj) && Object.prototype.hasOwnProperty.call(obj, key);
  }

  // Fallback chain: current language -> English (for non-Japanese UIs) -> Japanese -> key.
  function lookup(all, key) {
    all = all || {};
    if (has(all[currentLang], key)) return all[currentLang][key];
    if (currentLang !== "ja" && has(all.en, key)) return all.en[key];
    if (has(all.ja, key)) return all.ja[key];
    return undefined;
  }

  function t(key, vars) {
    var text = lookup(window.IT_LOCALES, key);
    if (text === undefined) text = key;
    if (vars && typeof text === "string") {
      text = text.replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
      });
    }
    return text;
  }

  function getCategoryLocale(categoryId) {
    var entry = lookup(window.IT_CATEGORY_LOCALES, categoryId);
    if (Array.isArray(entry)) {
      return { name: entry[0] || categoryId, description: entry[1] || "" };
    }
    return { name: categoryId, description: "" };
  }

  function getTermContent(term) {
    if (!term) return null;
    if (currentLang === "ja") {
      return {
        name: term.name,
        alternate: term.alternate,
        definition: term.definition,
        mechanism: term.mechanism,
        example: term.example,
        source: "ja",
        isUntranslated: false
      };
    }

    var cacheKey = currentLang + ":" + term.id;
    var cached = translationCache[cacheKey];
    var enMap = window.IT_TERM_EN || {};
    var bundled = enMap[term.id];
    var hasBundledEn = Array.isArray(bundled) && bundled.length >= 4;

    if (currentLang === "en" && hasBundledEn) {
      return {
        name: bundled[0] || term.name,
        alternate: term.name !== bundled[0] ? term.name : term.alternate,
        definition: bundled[1] || term.definition,
        mechanism: bundled[2] || term.mechanism,
        example: bundled[3] || term.example,
        source: "bundled-en",
        isUntranslated: false
      };
    }

    if (cached && showTranslatedMap[cacheKey] !== false) {
      return {
        name: cached.name || term.name,
        alternate: term.alternate,
        definition: cached.definition || term.definition,
        mechanism: cached.mechanism || term.mechanism,
        example: cached.example || term.example,
        source: "browser-translated",
        isUntranslated: false,
        hasCachedTranslation: true
      };
    }

    // Other languages: prefer the bundled English explanation over Japanese.
    if (hasBundledEn) {
      return {
        name: bundled[0] || term.name,
        alternate: term.name !== bundled[0] ? term.name : term.alternate,
        definition: bundled[1] || term.definition,
        mechanism: bundled[2] || term.mechanism,
        example: bundled[3] || term.example,
        source: "bundled-en",
        isUntranslated: true,
        hasCachedTranslation: Boolean(cached)
      };
    }

    return {
      name: term.name,
      alternate: term.alternate,
      definition: term.definition,
      mechanism: term.mechanism,
      example: term.example,
      source: "ja-fallback",
      isUntranslated: true,
      hasCachedTranslation: Boolean(cached)
    };
  }

  function getDiagramContent(termId) {
    var jaDiag = window.IT_TECH_DIAGRAMS && window.IT_TECH_DIAGRAMS[termId];
    if (currentLang !== "ja") {
      var enDiag = window.IT_DIAGRAM_EN && window.IT_DIAGRAM_EN[termId];
      if (Array.isArray(enDiag) && enDiag.length >= 4) {
        return enDiag;
      }
    }
    return Array.isArray(jaDiag) && jaDiag.length >= 4 ? jaDiag : null;
  }

  function hasBrowserTranslator() {
    return currentLang !== "ja" &&
      typeof window.Translator !== "undefined" &&
      typeof window.Translator.create === "function";
  }

  function getTranslatorInstance(targetCode) {
    if (!hasBrowserTranslator()) {
      return Promise.reject(new Error("Translator API unavailable"));
    }
    if (!translatorPromises[targetCode]) {
      translatorPromises[targetCode] = window.Translator.create({
        sourceLanguage: "ja",
        targetLanguage: targetCode
      }).catch(function (err) {
        translatorPromises[targetCode] = null;
        throw err;
      });
    }
    return translatorPromises[targetCode];
  }

  // Translates the Japanese original of a term into the current UI language.
  function translateTerm(term) {
    if (!term) return Promise.reject(new Error("No term"));
    var langCode = currentLang;
    var cacheKey = langCode + ":" + term.id;
    if (translationCache[cacheKey]) {
      showTranslatedMap[cacheKey] = true;
      return Promise.resolve(translationCache[cacheKey]);
    }
    var target = getLanguageInfo(langCode).translator;
    return getTranslatorInstance(target).then(function (translator) {
      return Promise.all([
        translator.translate(term.definition),
        translator.translate(term.mechanism),
        translator.translate(term.example)
      ]).then(function (parts) {
        var result = {
          name: term.alternate || term.name,
          definition: parts[0],
          mechanism: parts[1],
          example: parts[2]
        };
        translationCache[cacheKey] = result;
        showTranslatedMap[cacheKey] = true;
        return result;
      });
    });
  }

  function toggleCachedTranslation(termId) {
    var cacheKey = currentLang + ":" + termId;
    if (!translationCache[cacheKey]) return false;
    showTranslatedMap[cacheKey] = showTranslatedMap[cacheKey] === false;
    return showTranslatedMap[cacheKey];
  }

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_KEY) {
      setLang(normalizeLang(ev.newValue) || "ja", { fromStorage: true });
    }
  });

  initLanguage();

  window.ITLanguage = {
    STORAGE_KEY: STORAGE_KEY,
    getLang: getLang,
    getLanguages: getLanguages,
    getLanguageInfo: getLanguageInfo,
    setLang: setLang,
    onChange: onChange,
    t: t,
    getCategoryLocale: getCategoryLocale,
    getTermContent: getTermContent,
    getDiagramContent: getDiagramContent,
    hasBrowserTranslator: hasBrowserTranslator,
    translateTerm: translateTerm,
    translateTermToEn: translateTerm,
    toggleCachedTranslation: toggleCachedTranslation
  };
})();
