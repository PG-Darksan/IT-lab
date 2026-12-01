(function () {
  var STORAGE_KEY = "it-zukan-language";
  var currentLang = "ja";
  var translationCache = Object.create(null);
  var showTranslatedMap = Object.create(null);
  var translatorPromise = null;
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

  function initLanguage() {
    var saved = safeGetStorage(STORAGE_KEY);
    currentLang = saved === "en" ? "en" : "ja";
    document.documentElement.lang = currentLang;
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang, options) {
    var next = lang === "en" ? "en" : "ja";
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

  function t(key, vars) {
    var locales = window.IT_LOCALES || {};
    var dict = locales[currentLang] || locales.ja || {};
    var fallback = (locales.ja && locales.ja[key]) || key;
    var text = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback;
    if (vars && typeof text === "string") {
      text = text.replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
      });
    }
    return text;
  }

  function getCategoryLocale(categoryId) {
    var all = window.IT_CATEGORY_LOCALES || {};
    var map = all[currentLang] || all.ja || {};
    var entry = map[categoryId] || (all.ja && all.ja[categoryId]);
    if (Array.isArray(entry)) {
      return { name: entry[0] || categoryId, description: entry[1] || "" };
    }
    return { name: categoryId, description: "" };
  }

  function getTermContent(term) {
    if (!term) return null;
    if (currentLang === "en") {
      var enMap = window.IT_TERM_EN || {};
      var bundled = enMap[term.id];
      if (Array.isArray(bundled) && bundled.length >= 4) {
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
      var cached = translationCache[term.id];
      if (cached && showTranslatedMap[term.id] !== false) {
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

  function getDiagramContent(termId) {
    var jaDiag = window.IT_TECH_DIAGRAMS && window.IT_TECH_DIAGRAMS[termId];
    if (currentLang === "en") {
      var enDiag = window.IT_DIAGRAM_EN && window.IT_DIAGRAM_EN[termId];
      if (Array.isArray(enDiag) && enDiag.length >= 4) {
        return enDiag;
      }
    }
    return Array.isArray(jaDiag) && jaDiag.length >= 4 ? jaDiag : null;
  }

  function hasBrowserTranslator() {
    return typeof window.Translator !== "undefined" && typeof window.Translator.create === "function";
  }

  function getTranslatorInstance() {
    if (!hasBrowserTranslator()) {
      return Promise.reject(new Error("Translator API unavailable"));
    }
    if (!translatorPromise) {
      translatorPromise = window.Translator.create({
        sourceLanguage: "ja",
        targetLanguage: "en"
      }).catch(function (err) {
        translatorPromise = null;
        throw err;
      });
    }
    return translatorPromise;
  }

  function translateTermToEn(term) {
    if (!term) return Promise.reject(new Error("No term"));
    if (translationCache[term.id]) {
      showTranslatedMap[term.id] = true;
      return Promise.resolve(translationCache[term.id]);
    }
    return getTranslatorInstance().then(function (translator) {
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
        translationCache[term.id] = result;
        showTranslatedMap[term.id] = true;
        return result;
      });
    });
  }

  function toggleCachedTranslation(termId) {
    if (!translationCache[termId]) return false;
    showTranslatedMap[termId] = showTranslatedMap[termId] === false;
    return showTranslatedMap[termId];
  }

  window.addEventListener("storage", function (ev) {
    if (ev.key === STORAGE_KEY) {
      setLang(ev.newValue === "en" ? "en" : "ja", { fromStorage: true });
    }
  });

  initLanguage();

  window.ITLanguage = {
    STORAGE_KEY: STORAGE_KEY,
    getLang: getLang,
    setLang: setLang,
    onChange: onChange,
    t: t,
    getCategoryLocale: getCategoryLocale,
    getTermContent: getTermContent,
    getDiagramContent: getDiagramContent,
    hasBrowserTranslator: hasBrowserTranslator,
    translateTermToEn: translateTermToEn,
    toggleCachedTranslation: toggleCachedTranslation
  };
})();
