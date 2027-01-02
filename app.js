(function () {
  'use strict';

  const THEME_KEY = 'ai453_qbank_theme_v1';
  const UI_PREFS_KEY = 'mnu_ui_prefs_v1';
  const LAST_STUDY_KEY = 'mnu_last_study_v1';
  const AUDIO_POS_KEY = 'mnu_audio_pos_v1';

  // Build dynamic subject catalog from data/subjects_config.js (lazy-loaded on demand!)
  const SUBJECT_LIST = (Array.isArray(window.SUBJECT_REGISTRY) ? window.SUBJECT_REGISTRY : []).map((cfg) => {
    const rawLectures = (window.SUBJECT_LECTURES && window.SUBJECT_LECTURES[cfg.id]) || [];
    const hasScripts = Array.isArray(cfg.scripts) && cfg.scripts.length > 0;
    return Object.assign({}, cfg, {
      storageKey: cfg.storageKey || `mnu_qbank_state_${cfg.id}_v1`,
      lectures: rawLectures.slice().sort((a, b) => (a.number || 0) - (b.number || 0)),
      loaded: !hasScripts || rawLectures.length > 0,
      sheetLoaded: !cfg.hasSheet || Boolean(window.SUBJECT_SHEETS && window.SUBJECT_SHEETS[cfg.id])
    });
  });

  const SUBJECTS = {};
  SUBJECT_LIST.forEach((s) => {
    SUBJECTS[s.id] = s;
  });

  // =========================================================================
  // ON-DEMAND LAZY SCRIPT + KATEX LOADER (Zero startup bloat, preserves SRI!)
  // =========================================================================
  const KATEX_CSS_URL = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css';
  const KATEX_CSS_SRI = 'sha384-nB0miv6/jRmo5UMMR1wu3Gz6NLsoTkbqJghGIsx//Rlm+ZU03BU6SQNC66uf4l5+';
  const KATEX_JS_URL = 'https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js';
  const KATEX_JS_SRI = 'sha384-7zkQWkzuo3B5mTepMUcHkMB5jZaolc2xDwL6VFqjFALcbeS9Ggm/Yr2r3Dy4lfFg';

  const loadedScriptPromises = new Map();
  const subjectLoadPromises = {};
  const sheetLoadPromises = {};
  const midtermLoadPromises = {};
  const finalExamLoadPromises = {};
  let katexLoadPromise = null;
  let navSeq = 0;

  function withVersion(url) {
    if (!url || /^https?:\/\//i.test(url)) return url;
    const v = window.APP_VERSION ? String(window.APP_VERSION) : '';
    if (!v || url.includes('?v=')) return url;
    return `${url}?v=${encodeURIComponent(v)}`;
  }

  function loadScriptOnce(src, sriHash) {
    const fullSrc = withVersion(src);
    if (loadedScriptPromises.has(fullSrc)) return loadedScriptPromises.get(fullSrc);
    const p = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = fullSrc;
      script.async = true;
      if (sriHash) {
        script.integrity = sriHash;
        script.crossOrigin = 'anonymous';
      }
      script.onload = () => resolve();
      script.onerror = () => {
        loadedScriptPromises.delete(fullSrc);
        reject(new Error(`Failed to load ${src}`));
      };
      document.head.appendChild(script);
    });
    loadedScriptPromises.set(fullSrc, p);
    return p;
  }

  function ensureKatex() {
    if (typeof window.katex !== 'undefined' && typeof window.katex.renderToString === 'function') {
      return Promise.resolve(true);
    }
    if (katexLoadPromise) return katexLoadPromise;

    if (!document.querySelector(`link[href="${KATEX_CSS_URL}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = KATEX_CSS_URL;
      link.integrity = KATEX_CSS_SRI;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    }

    katexLoadPromise = loadScriptOnce(KATEX_JS_URL, KATEX_JS_SRI)
      .then(() => {
        katexCache.clear();
        return true;
      })
      .catch(() => {
        katexLoadPromise = null;
        return false;
      });
    return katexLoadPromise;
  }

  function ensureSubjectLoaded(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj) return Promise.resolve(null);
    if (subj.loaded && (!subj.needsKatex || typeof window.katex !== 'undefined')) {
      return Promise.resolve(subj);
    }
    if (subjectLoadPromises[subjectId]) return subjectLoadPromises[subjectId];

    const tasks = [];
    if (!subj.loaded && Array.isArray(subj.scripts) && subj.scripts.length) {
      subj.scripts.forEach((src) => tasks.push(loadScriptOnce(src)));
    }
    if (subj.needsKatex) {
      tasks.push(ensureKatex());
    }

    const p = Promise.all(tasks)
      .then(() => {
        const raw = (window.SUBJECT_LECTURES && window.SUBJECT_LECTURES[subjectId]) || [];
        subj.lectures = raw.slice().sort((a, b) => (a.number || 0) - (b.number || 0));
        subj.loaded = true;
        if (subj.lectures.length > 0) {
          const curIdx = state.lectureIndex[subjectId] || 0;
          state.lectureIndex[subjectId] = Math.max(0, Math.min(curIdx, subj.lectures.length - 1));
        }
        return subj;
      })
      .catch((err) => {
        delete subjectLoadPromises[subjectId];
        throw err;
      });

    subjectLoadPromises[subjectId] = p;
    return p;
  }

  function getSubjectSheet(subjectId) {
    if (!subjectId) return null;
    if (window.SUBJECT_SHEETS && window.SUBJECT_SHEETS[subjectId]) return window.SUBJECT_SHEETS[subjectId];
    return null;
  }

  function ensureSheetLoaded(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj || !subj.hasSheet) return Promise.resolve(null);
    const existing = getSubjectSheet(subjectId);
    if (existing && (!subj.needsKatex || typeof window.katex !== 'undefined')) {
      subj.sheetLoaded = true;
      return Promise.resolve(existing);
    }
    if (sheetLoadPromises[subjectId]) return sheetLoadPromises[subjectId];

    const tasks = [];
    if (!existing && Array.isArray(subj.sheetScripts)) {
      subj.sheetScripts.forEach((src) => tasks.push(loadScriptOnce(src)));
    }
    if (subj.needsKatex) {
      tasks.push(ensureKatex());
    }

    const p = Promise.all(tasks)
      .then(() => {
        const loadedSheet = getSubjectSheet(subjectId);
        subj.sheetLoaded = Boolean(loadedSheet);
        return loadedSheet;
      })
      .catch((err) => {
        delete sheetLoadPromises[subjectId];
        throw err;
      });

    sheetLoadPromises[subjectId] = p;
    return p;
  }

  let dlStudioLoadPromise = null;
  function ensureDlStudioLoaded(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj || (!subj.hasPractice && !subj.hasMock)) return Promise.resolve(null);
    if (typeof window.mountDlStudioScreen === 'function') {
      subj.practiceLoaded = true;
      return Promise.resolve(window.DL_PRACTICE_MOCK_DATA || true);
    }
    if (dlStudioLoadPromise) return dlStudioLoadPromise;
    const tasks = [];
    if (Array.isArray(subj.practiceScripts)) {
      subj.practiceScripts.forEach((src) => tasks.push(loadScriptOnce(src)));
    }
    dlStudioLoadPromise = Promise.all(tasks)
      .then(() => {
        subj.practiceLoaded = typeof window.mountDlStudioScreen === 'function';
        return window.DL_PRACTICE_MOCK_DATA || true;
      })
      .catch((err) => {
        dlStudioLoadPromise = null;
        throw err;
      });
    return dlStudioLoadPromise;
  }

  function ensureMidtermLoaded(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj || !subj.hasMidterm) return Promise.resolve(null);
    const existing = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subjectId];
    if (existing && (!subj.needsKatex || typeof window.katex !== 'undefined')) {
      subj.midtermLoaded = true;
      return Promise.resolve(existing);
    }
    if (midtermLoadPromises[subjectId]) return midtermLoadPromises[subjectId];

    const tasks = [];
    if (!existing && Array.isArray(subj.midtermScripts)) {
      subj.midtermScripts.forEach((src) => tasks.push(loadScriptOnce(src)));
    }
    if (subj.needsKatex) {
      tasks.push(ensureKatex());
    }

    const p = Promise.all(tasks)
      .then(() => {
        const data = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subjectId];
        subj.midtermLoaded = Boolean(data);
        return data || null;
      })
      .catch((err) => {
        delete midtermLoadPromises[subjectId];
        throw err;
      });

    midtermLoadPromises[subjectId] = p;
    return p;
  }

  function ensureFinalExamLoaded(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj || !subj.hasFinalExam) return Promise.resolve(null);
    const existing = window.SUBJECT_FINAL_EXAMS && window.SUBJECT_FINAL_EXAMS[subjectId];
    const engineReady = typeof window.mountFinalExamScreen === 'function';
    if (existing && engineReady && (!subj.needsKatex || typeof window.katex !== 'undefined')) {
      subj.finalExamLoaded = true;
      return Promise.resolve(existing);
    }
    if (finalExamLoadPromises[subjectId]) return finalExamLoadPromises[subjectId];

    const tasks = [];
    if (Array.isArray(subj.finalExamScripts)) {
      subj.finalExamScripts.forEach((src) => tasks.push(loadScriptOnce(src)));
    }
    if (subj.needsKatex) {
      tasks.push(ensureKatex());
    }

    const p = Promise.all(tasks)
      .then(() => {
        const data = window.SUBJECT_FINAL_EXAMS && window.SUBJECT_FINAL_EXAMS[subjectId];
        subj.finalExamLoaded = Boolean(data && typeof window.mountFinalExamScreen === 'function');
        return data || null;
      })
      .catch((err) => {
        delete finalExamLoadPromises[subjectId];
        throw err;
      });

    finalExamLoadPromises[subjectId] = p;
    return p;
  }

  function prefetchSubject(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj) return;
    if (!subj.loaded) {
      ensureSubjectLoaded(subjectId).catch(() => {});
    }
    if (subj.hasSheet && !subj.sheetLoaded) {
      ensureSheetLoaded(subjectId).catch(() => {});
    }
    if (subj.hasMidterm && !subj.midtermLoaded) {
      ensureMidtermLoaded(subjectId).catch(() => {});
    }
    if (subj.hasFinalExam && !subj.finalExamLoaded) {
      ensureFinalExamLoaded(subjectId).catch(() => {});
    }
    if ((subj.hasPractice || subj.hasMock) && !subj.practiceLoaded) {
      ensureDlStudioLoaded(subjectId).catch(() => {});
    }
  }

  const isMobileTouch =
    typeof window !== 'undefined' &&
    ((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      window.innerWidth <= 768 ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ''));

  const state = {
    subjectId: null, // null = home screen | any registered subject id
    subjectMode: {}, // { [subjectId]: 'hub' | 'curriculum' | 'pdfs' | 'sheet' }
    activePdfIndex: {}, // { [subjectId]: number | null }
    pdfViewerEngine: isMobileTouch ? 'canvas' : 'native', // 'native' | 'canvas'
    pdfZoom: isMobileTouch ? 1.0 : 1.1,
    pdfPage: 1,
    pdfTotalPages: 1,
    pdfFullscreen: false,
    appFullscreen: false,
    activeAudioTrack: null,
    audioCollapsed: false,
    audioSpeed: 1,
    lectureIndex: {}, // { [subjectId]: number }
    activeTab: 'mcq', // 'summary' | 'mcq' | 'problems' | 'formulas'
    summaryFilter: 'all', // 'all' | 'original' | 'supplement'
    sheetPartFilter: 'all', // 'all' | 'part1' | 'part2' | 'part3'
    formulasFilter: 'all', // 'all' | String(lectureNum)
    typeFilter: 'all', // 'all' | 'mcq' | 'tf'
    viewMode: 'single', // 'single' | 'all'
    filter: 'all', // 'all' | 'unanswered' | 'wrong' | 'correct'
    currentQuestionIndex: 0,
    pendingResumeQIdx: null,
    openHints: {}, // { "cp-1-1": true }
    openExplanations: {}, // { "cp-1-1": true }
    openTopicExplains: {}, // { "ail1-ps": true, "sh1-q1": true }
    openProblemExplains: {}, // { "pattern-3-3.1": true }
    answers: {}, // { [subjectId]: { "1-1": "C" | "T" | "F" } }
    midtermAnswers: {} // { [subjectId]: { "1": "B" } } — isolated from curriculum stats
  };

  SUBJECT_LIST.forEach((s) => {
    state.subjectMode[s.id] = s.hasHub ? 'hub' : 'curriculum';
    state.activePdfIndex[s.id] = null;
    state.lectureIndex[s.id] = 0;
    state.answers[s.id] = {};
    state.midtermAnswers[s.id] = {};
  });

  function midtermStorageKey(subjectId) {
    return `mnu_midterm_state_${subjectId}_v1`;
  }

  function saveMidtermState(subjectId) {
    if (!subjectId) return;
    try {
      localStorage.setItem(
        midtermStorageKey(subjectId),
        JSON.stringify({ answers: state.midtermAnswers[subjectId] || {} })
      );
    } catch (_) {}
  }

  function getSubjectMode(subjectId) {
    if (!subjectId || !SUBJECTS[subjectId]) return 'curriculum';
    const subj = SUBJECTS[subjectId];
    return state.subjectMode[subjectId] || (subj.hasHub ? 'hub' : 'curriculum');
  }

  // Load saved progress dynamically for ALL registered subjects (preserving legacy keys!)
  function loadState() {
    try {
      let viewModeLoaded = false;
      const rawPrefs = localStorage.getItem(UI_PREFS_KEY);
      if (rawPrefs) {
        try {
          const prefs = JSON.parse(rawPrefs);
          if (prefs && (prefs.viewMode === 'single' || prefs.viewMode === 'all')) {
            state.viewMode = prefs.viewMode;
            viewModeLoaded = true;
          }
        } catch (_) {}
      }
      SUBJECT_LIST.forEach((s) => {
        const raw = localStorage.getItem(s.storageKey);
        if (!raw) return;
        try {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            if (parsed.answers && typeof parsed.answers === 'object' && !Array.isArray(parsed.answers)) {
              state.answers[s.id] = parsed.answers;
            }
            const maxLecs = Math.max(1, s.lectures.length || (s.stats && s.stats.lectureCount) || 1);
            if (Number.isInteger(parsed.lectureIndex) && parsed.lectureIndex >= 0 && parsed.lectureIndex < maxLecs) {
              state.lectureIndex[s.id] = parsed.lectureIndex;
            }
            if (!viewModeLoaded && (parsed.viewMode === 'single' || parsed.viewMode === 'all')) {
              state.viewMode = parsed.viewMode;
              viewModeLoaded = true;
            }
          }
        } catch (_) {}
      });
      SUBJECT_LIST.forEach((s) => {
        if (!s.hasMidterm) return;
        const rawMid = localStorage.getItem(midtermStorageKey(s.id));
        if (!rawMid) return;
        try {
          const parsed = JSON.parse(rawMid);
          if (parsed && parsed.answers && typeof parsed.answers === 'object' && !Array.isArray(parsed.answers)) {
            state.midtermAnswers[s.id] = parsed.answers;
          }
        } catch (_) {}
      });
    } catch (_) {}
  }

  function saveUiPrefs() {
    try {
      localStorage.setItem(UI_PREFS_KEY, JSON.stringify({ viewMode: state.viewMode }));
    } catch (_) {}
  }

  function saveState(onlySubjectId) {
    try {
      saveUiPrefs();
      const targets = onlySubjectId && SUBJECTS[onlySubjectId] ? [SUBJECTS[onlySubjectId]] : SUBJECT_LIST;
      targets.forEach((s) => {
        const payload = {
          answers: state.answers[s.id] || {},
          lectureIndex: state.lectureIndex[s.id] || 0
        };
        localStorage.setItem(s.storageKey, JSON.stringify(payload));
      });
    } catch (_) {}
  }

  // Theme handling
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved === 'dark' ? 'dark' : 'light');
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (theme === 'dark') {
      sun.classList.add('hidden');
      moon.classList.remove('hidden');
    } else {
      sun.classList.remove('hidden');
      moon.classList.add('hidden');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  // Helpers
  function qKey(lecNum, qNum) {
    return `${lecNum}-${qNum}`;
  }

  function lecLabelAr(lec) {
    return (lec && lec.badgeAr) ? lec.badgeAr : `المحاضرة ${lec ? lec.number : ''}`;
  }

  function lecHeaderEn(lec) {
    return (lec && lec.headerLabelEn)
      ? `${lec.headerLabelEn}: ${lec.titleEn}`
      : `Lecture ${lec ? lec.number : ''}: ${lec ? lec.titleEn : ''}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Render clean HiredCamp-style two-tone wordmark inside #brandBadge
  function setBrandBadge(badgeStr) {
    if (!el.brandBadge) return;
    const raw = String(badgeStr || 'MNU · AI');
    const parts = raw.split('·').map((p) => p.trim());
    if (parts.length >= 2) {
      el.brandBadge.innerHTML = `<span class="brand-word-main">${escapeHtml(parts[0])}</span><span class="brand-word-accent">·${escapeHtml(parts.slice(1).join('·'))}</span>`;
    } else {
      el.brandBadge.innerHTML = `<span class="brand-word-main">${escapeHtml(raw)}</span>`;
    }
  }

  // Bounded memoization caches & pre-compiled RegExps for instant 60fps rendering
  const MAX_CACHE_ENTRIES = 2500;
  const inlineMathCache = new Map();
  const katexCache = new Map();
  const arabicTextCache = new Map();

  function cacheSet(map, key, val) {
    if (map.size >= MAX_CACHE_ENTRIES) {
      map.clear();
    }
    map.set(key, val);
    return val;
  }

  // Upgrade raw ASCII subscripts/superscripts cleanly to semantic <sub>/<sup>
  function formatRichInlineMath(str) {
    const raw = String(str ?? '');
    if (inlineMathCache.has(raw)) return inlineMathCache.get(raw);
    let s = escapeHtml(raw);
    s = s.replace(/([A-Za-z0-9\)])_\{([^}]+)\}/g, '$1<sub>$2</sub>');
    s = s.replace(/([A-Za-z0-9\)])\^\{([^}]+)\}/g, '$1<sup>$2</sup>');
    s = s.replace(/\be\^\(([^)]+)\)/g, 'e<sup>$1</sup>');
    s = s.replace(/\b2\^S\b/g, '2<sup>S</sup>');
    s = s.replace(/\b([A-Za-z])_(min|max|new|old|av|avg|true|eff|single|inputs)\b/g, '$1<sub>$2</sub>');
    s = s.replace(/\bf_(s|max)\b/g, 'f<sub>$1</sub>');
    s = s.replace(/\b(x̂|γ|β|y)\^\(([^)]+)\)/g, '$1<sup>($2)</sup>');
    return cacheSet(inlineMathCache, raw, s);
  }

  // Render formula / worked-example math using KaTeX when LaTeX is provided, else rich notebook math
  function renderMathBlock(rawMath, latexStr, isDisplay = true) {
    if (latexStr && typeof window.katex !== 'undefined' && typeof window.katex.renderToString === 'function') {
      const kKey = `${isDisplay ? 'D' : 'I'}:${latexStr}`;
      if (katexCache.has(kKey)) return katexCache.get(kKey);
      try {
        const rendered = window.katex.renderToString(String(latexStr), {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false
        });
        return cacheSet(katexCache, kKey, `<div class="katex-notebook-math" dir="ltr">${rendered}</div>`);
      } catch (_) {}
    }
    return `<div class="sum-formula-math" dir="ltr">${formatRichInlineMath(rawMath || '')}</div>`;
  }

  // Pre-compiled RegExps for Arabic + inline math formatting (compiled once at startup!)
  const AR_UNIT_PAT = '(?:px|mm|cm|ms|m|s|Hz|dB|fps|g|steps\\/min|kB|MB|GB|M|k)';
  const AR_ATOM_PAT = `(?:√\\([^()\\u0600-\\u06FF]+\\)|√\\d+(?:[.,]\\d+)?|\\|[^|\\u0600-\\u06FF]+\\||[+−±]?\\d+(?:[.,]\\d+)?(?:\\s*[%°]|(?:\\s+${AR_UNIT_PAT}\\b))?|\\([^()\\u0600-\\u06FF]*[×÷+−\\-=≈<>≤≥][^()\\u0600-\\u06FF]*\\))`;
  const AR_RHS_ATOM_PAT = `(?:√\\([^()\\u0600-\\u06FF]+\\)|√\\d+(?:[.,]\\d+)?|\\|[^|\\u0600-\\u06FF]+\\||\\([^()\\u0600-\\u06FF]+\\)|[A-Za-z_][A-Za-z0-9_₀₁₂₃ₛₘₐₓ]*|[+−±]?\\d+(?:[.,]\\d+)?(?:\\s*[%°]|(?:\\s+${AR_UNIT_PAT}\\b))?)`;
  const AR_MATH_REGEX = new RegExp(
    `(?:[A-Za-z_∇∂φσ][A-Za-z0-9_₀₁₂₃ₛₘₐₓ]*\\s*(?:\\([^()\\u0600-\\u06FF]*\\))?\\s*(?:[=≈<>≤≥]|&lt;|&gt;)\\s*)?${AR_ATOM_PAT}(?:\\s*(?:×|÷|\\+|−|≈|=|≤|≥|&lt;|&gt;|\\/|→|·)\\s*${AR_RHS_ATOM_PAT})+`,
    'g'
  );
  const AR_LEAD_NUM_REGEX = new RegExp(
    `(^|[\\s(:،])([+−±]?√\\d+(?:[.,]\\d+)?|[+−±]\\d+(?:[.,]\\d+)?(?:\\s*(?:%|°|${AR_UNIT_PAT}\\b))?)`,
    'g'
  );

  // Format Arabic text so inline code & math formulas stay cleanly LTR (fixing ms/m & √ bugs!)
  function formatArabicText(str) {
    const raw = String(str ?? '');
    if (arabicTextCache.has(raw)) return arabicTextCache.get(raw);
    const rawLines = raw.split('\n');
    const out = rawLines
      .map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        if (!/[\u0600-\u06FF]/.test(trimmed) && /[0-9A-Za-z]/.test(trimmed)) {
          return `<span class="math-line" dir="ltr">${formatRichInlineMath(trimmed.replace(/`([^`]+)`/g, '$1'))}</span>`;
        }
        const placeholders = [];
        let work = escapeHtml(line).replace(/`([^`]+)`/g, (_, code) => {
          const idx = placeholders.length;
          placeholders.push(`<code class="inline-code" dir="ltr">${formatRichInlineMath(code.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"))}</code>`);
          return `\u0000CODE${idx}\u0000`;
        });

        AR_MATH_REGEX.lastIndex = 0;
        work = work.replace(AR_MATH_REGEX, (match) => {
          const idx = placeholders.length;
          placeholders.push(`<span class="ltr-inline" dir="ltr">${match.trim()}</span>`);
          return `\u0000CODE${idx}\u0000`;
        });

        AR_LEAD_NUM_REGEX.lastIndex = 0;
        work = work.replace(AR_LEAD_NUM_REGEX, (_, lead, val) => {
          const idx = placeholders.length;
          placeholders.push(`<span class="ltr-inline" dir="ltr">${val}</span>`);
          return `${lead}\u0000CODE${idx}\u0000`;
        });

        return work.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)]);
      })
      .join('\n');
    return cacheSet(arabicTextCache, raw, out);
  }

  function currentSubject() {
    return state.subjectId ? SUBJECTS[state.subjectId] : null;
  }

  function currentLecture() {
    const subj = currentSubject();
    if (!subj || !subj.lectures.length) return null;
    const idx = Math.max(0, Math.min(state.lectureIndex[subj.id] || 0, subj.lectures.length - 1));
    state.lectureIndex[subj.id] = idx;
    return subj.lectures[idx];
  }

  function getQuestionType(q) {
    if (!q) return 'mcq';
    if (q.type === 'tf' || q.type === 'true_false') return 'tf';
    const keys = q.options ? Object.keys(q.options) : [];
    if (keys.length === 2 && keys.includes('T') && keys.includes('F')) return 'tf';
    return 'mcq';
  }

  function getOptionKeys(q) {
    if (!q) return ['A', 'B', 'C', 'D'];
    if (getQuestionType(q) === 'tf') return ['T', 'F'];
    const standard = ['A', 'B', 'C', 'D'].filter((k) => q.options && q.options[k] !== undefined);
    return standard.length ? standard : Object.keys(q.options || {});
  }

  function getFilteredMcqEntries(lec) {
    const list = (lec && lec.mcqs) || [];
    return list
      .map((q, origIdx) => ({ q, origIdx }))
      .filter(({ q }) => {
        if (state.typeFilter === 'tf') return getQuestionType(q) === 'tf';
        if (state.typeFilter === 'mcq') return getQuestionType(q) === 'mcq';
        return true;
      });
  }

  function findLecturePdfIndex(subjectId, lec) {
    const pdfList = getSubjectPdfs(subjectId);
    if (!pdfList.length || !lec) return -1;
    if (lec.pdfId) {
      const byId = pdfList.findIndex((p) => p.id === lec.pdfId);
      if (byId >= 0) return byId;
    }
    return pdfList.findIndex((p) => p.lectureNum === lec.number);
  }

  function getLectureStats(subjectId, lec) {
    const ansMap = state.answers[subjectId] || {};
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let mcq = 0;
    let tf = 0;
    for (const q of lec.mcqs || []) {
      if (getQuestionType(q) === 'tf') tf++;
      else mcq++;
      const chosen = ansMap[qKey(lec.number, q.num)];
      if (chosen) {
        answered++;
        if (chosen === q.answer) correct++;
        else wrong++;
      }
    }
    return { total: (lec.mcqs || []).length, mcq, tf, answered, correct, wrong };
  }

  function getSubjectStats(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj) return { total: 0, mcq: 0, tf: 0, answered: 0, correct: 0, totalProblems: 0 };
    if (!subj.lectures.length && subj.stats) {
      const savedCount = Object.keys(state.answers[subjectId] || {}).length;
      const tot = Number(subj.stats.totalQuestions || 0);
      return {
        total: tot,
        mcq: Number(subj.stats.mcqCount || 0),
        tf: Number(subj.stats.tfCount || 0),
        answered: Math.min(savedCount, tot),
        correct: 0,
        totalProblems: Number(subj.stats.problemCount || 0)
      };
    }
    let total = 0;
    let mcq = 0;
    let tf = 0;
    let answered = 0;
    let correct = 0;
    let totalProblems = 0;
    for (const lec of subj.lectures) {
      const s = getLectureStats(subjectId, lec);
      total += s.total;
      mcq += s.mcq;
      tf += s.tf;
      answered += s.answered;
      correct += s.correct;
      totalProblems += Array.isArray(lec.problems) ? lec.problems.length : 0;
    }
    return { total, mcq, tf, answered, correct, totalProblems };
  }

  // DOM Elements
  const el = {
    menuToggle: document.getElementById('menuToggle'),
    desktopSidebarToggleBtn: document.getElementById('desktopSidebarToggleBtn'),
    desktopSidebarEdgeZone: document.getElementById('desktopSidebarEdgeZone'),
    sidebarPinToggleBtn: document.getElementById('sidebarPinToggleBtn'),
    homeBrandBtn: document.getElementById('homeBrandBtn'),
    brandBadge: document.getElementById('brandBadge'),
    brandTitle: document.getElementById('brandTitle'),
    brandSubtitle: document.getElementById('brandSubtitle'),
    switchSubjectBtn: document.getElementById('switchSubjectBtn'),
    pdfsModeToggleBtn: document.getElementById('pdfsModeToggleBtn'),
    ailabModeToggleBtn: document.getElementById('ailabModeToggleBtn'),
    globalStatsWrap: document.getElementById('globalStatsWrap'),
    globalAnswered: document.getElementById('globalAnswered'),
    globalCorrect: document.getElementById('globalCorrect'),
    appFullscreenBtn: document.getElementById('appFullscreenBtn'),
    fsIconExpand: document.getElementById('fsIconExpand'),
    fsIconCompress: document.getElementById('fsIconCompress'),
    themeToggle: document.getElementById('themeToggle'),

    homeScreen: document.getElementById('homeScreen'),
    continueStudyBanner: document.getElementById('continueStudyBanner'),
    subjectGrid: document.getElementById('subjectGrid'),

    subjectHubScreen: document.getElementById('subjectHubScreen'),
    subjectHubKicker: document.getElementById('subjectHubKicker'),
    subjectHubTitle: document.getElementById('subjectHubTitle'),
    subjectHubDesc: document.getElementById('subjectHubDesc'),
    subjectHubExamTimer: document.getElementById('subjectHubExamTimer'),
    subjectHubGrid: document.getElementById('subjectHubGrid'),

    pdfsScreen: document.getElementById('pdfsScreen'),
    pdfsKicker: document.getElementById('pdfsKicker'),
    pdfsTitleEn: document.getElementById('pdfsTitleEn'),
    pdfsTitleAr: document.getElementById('pdfsTitleAr'),
    pdfsGoCurriculumBtn: document.getElementById('pdfsGoCurriculumBtn'),
    pdfsGoSheetBtn: document.getElementById('pdfsGoSheetBtn'),
    pdfsBackHubBtn: document.getElementById('pdfsBackHubBtn'),
    pdfViewerPanel: document.getElementById('pdfViewerPanel'),
    pdfViewerBadge: document.getElementById('pdfViewerBadge'),
    pdfViewerTitleEn: document.getElementById('pdfViewerTitleEn'),
    pdfViewerMeta: document.getElementById('pdfViewerMeta'),
    pdfEngineNativeBtn: document.getElementById('pdfEngineNativeBtn'),
    pdfEngineCanvasBtn: document.getElementById('pdfEngineCanvasBtn'),
    pdfViewerAudioBtn: document.getElementById('pdfViewerAudioBtn'),
    pdfFullscreenBtn: document.getElementById('pdfFullscreenBtn'),
    pdfFsExitFloatBtn: document.getElementById('pdfFsExitFloatBtn'),
    pdfOpenTabLink: document.getElementById('pdfOpenTabLink'),
    pdfDownloadLink: document.getElementById('pdfDownloadLink'),
    pdfCloseViewerBtn: document.getElementById('pdfCloseViewerBtn'),
    pdfPrevDocBtn: document.getElementById('pdfPrevDocBtn'),
    pdfNextDocBtn: document.getElementById('pdfNextDocBtn'),
    pdfDocCounter: document.getElementById('pdfDocCounter'),
    pdfNativeWrap: document.getElementById('pdfNativeWrap'),
    pdfIframe: document.getElementById('pdfIframe'),
    pdfCanvasWrap: document.getElementById('pdfCanvasWrap'),
    pdfPrevPageBtn: document.getElementById('pdfPrevPageBtn'),
    pdfNextPageBtn: document.getElementById('pdfNextPageBtn'),
    pdfPageInput: document.getElementById('pdfPageInput'),
    pdfPageTotal: document.getElementById('pdfPageTotal'),
    pdfZoomOutBtn: document.getElementById('pdfZoomOutBtn'),
    pdfZoomInBtn: document.getElementById('pdfZoomInBtn'),
    pdfZoomLabel: document.getElementById('pdfZoomLabel'),
    pdfCanvasStatus: document.getElementById('pdfCanvasStatus'),
    pdfCanvas: document.getElementById('pdfCanvas'),
    pdfFsScrollPages: document.getElementById('pdfFsScrollPages'),
    pdfsGrid: document.getElementById('pdfsGrid'),

    globalAudioPlayer: document.getElementById('globalAudioPlayer'),
    globalAudioEl: document.getElementById('globalAudioEl'),
    audioExpandedView: document.getElementById('audioExpandedView'),
    audioCollapsedPill: document.getElementById('audioCollapsedPill'),
    audioTrackBadge: document.getElementById('audioTrackBadge'),
    audioTrackTitle: document.getElementById('audioTrackTitle'),
    audioTrackSub: document.getElementById('audioTrackSub'),
    audioOpenPdfBtn: document.getElementById('audioOpenPdfBtn'),
    audioDownloadLink: document.getElementById('audioDownloadLink'),
    audioCollapseBtn: document.getElementById('audioCollapseBtn'),
    audioCloseBtn: document.getElementById('audioCloseBtn'),
    audioBack15Btn: document.getElementById('audioBack15Btn'),
    audioPlayPauseBtn: document.getElementById('audioPlayPauseBtn'),
    audioFwd15Btn: document.getElementById('audioFwd15Btn'),
    audioSpeedBtn: document.getElementById('audioSpeedBtn'),
    audioCurrTime: document.getElementById('audioCurrTime'),
    audioSeekBar: document.getElementById('audioSeekBar'),
    audioDurTime: document.getElementById('audioDurTime'),
    audioStatusMsg: document.getElementById('audioStatusMsg'),
    audioMiniPlayBtn: document.getElementById('audioMiniPlayBtn'),
    audioExpandBtn: document.getElementById('audioExpandBtn'),
    audioMiniTitle: document.getElementById('audioMiniTitle'),
    audioMiniTime: document.getElementById('audioMiniTime'),
    audioMiniCloseBtn: document.getElementById('audioMiniCloseBtn'),

    ailabSheetScreen: document.getElementById('ailabSheetScreen'),
    sheetKicker: document.getElementById('sheetKicker'),
    sheetTitleEn: document.getElementById('sheetTitleEn'),
    sheetTitleAr: document.getElementById('sheetTitleAr'),
    sheetGoCurriculumBtn: document.getElementById('sheetGoCurriculumBtn'),
    sheetOpenPdfBtn: document.getElementById('sheetOpenPdfBtn'),
    sheetGoPdfsBtn: document.getElementById('sheetGoPdfsBtn'),
    sheetBackHubBtn: document.getElementById('sheetBackHubBtn'),
    sheetPartsFilter: document.getElementById('sheetPartsFilter'),
    sheetQuickNav: document.getElementById('sheetQuickNav'),
    sheetContainer: document.getElementById('sheetContainer'),

    dlStudioScreen: document.getElementById('dlStudioScreen'),
    dlStudioKicker: document.getElementById('dlStudioKicker'),
    dlStudioTitleEn: document.getElementById('dlStudioTitleEn'),
    dlStudioTitleAr: document.getElementById('dlStudioTitleAr'),
    dlStudioSwitchOtherBtn: document.getElementById('dlStudioSwitchOtherBtn'),
    dlStudioGoCurriculumBtn: document.getElementById('dlStudioGoCurriculumBtn'),
    dlStudioGoPdfsBtn: document.getElementById('dlStudioGoPdfsBtn'),
    dlStudioBackHubBtn: document.getElementById('dlStudioBackHubBtn'),
    dlStudioContainer: document.getElementById('dlStudioContainer'),

    midtermScreen: document.getElementById('midtermScreen'),
    midtermKicker: document.getElementById('midtermKicker'),
    midtermTitleEn: document.getElementById('midtermTitleEn'),
    midtermTitleAr: document.getElementById('midtermTitleAr'),
    midtermExamMeta: document.getElementById('midtermExamMeta'),
    midtermScoreText: document.getElementById('midtermScoreText'),
    midtermMarksText: document.getElementById('midtermMarksText'),
    midtermGoCurriculumBtn: document.getElementById('midtermGoCurriculumBtn'),
    midtermGoPdfsBtn: document.getElementById('midtermGoPdfsBtn'),
    midtermBackHubBtn: document.getElementById('midtermBackHubBtn'),
    midtermQuickNav: document.getElementById('midtermQuickNav'),
    midtermResetBtn: document.getElementById('midtermResetBtn'),
    midtermLoadingBox: document.getElementById('midtermLoadingBox'),
    midtermBody: document.getElementById('midtermBody'),
    midtermQ1Section: document.getElementById('midtermQ1Section'),
    midtermQ1TitleEn: document.getElementById('midtermQ1TitleEn'),
    midtermQ1TitleAr: document.getElementById('midtermQ1TitleAr'),
    midtermMcqContainer: document.getElementById('midtermMcqContainer'),
    midtermQ2Section: document.getElementById('midtermQ2Section'),
    midtermQ2TitleEn: document.getElementById('midtermQ2TitleEn'),
    midtermQ2TitleAr: document.getElementById('midtermQ2TitleAr'),
    midtermProblemsContainer: document.getElementById('midtermProblemsContainer'),

    finalExamScreen: document.getElementById('finalExamScreen'),
    finalExamKicker: document.getElementById('finalExamKicker'),
    finalExamTitleEn: document.getElementById('finalExamTitleEn'),
    finalExamTitleAr: document.getElementById('finalExamTitleAr'),
    finalExamGoCurriculumBtn: document.getElementById('finalExamGoCurriculumBtn'),
    finalExamBackHubBtn: document.getElementById('finalExamBackHubBtn'),
    finalExamContainer: document.getElementById('finalExamContainer'),

    workspaceLayout: document.getElementById('workspaceLayout'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
    sidebarTitle: document.getElementById('sidebarTitle'),
    sidebarSub: document.getElementById('sidebarSub'),
    lectureNav: document.getElementById('lectureNav'),
    sidebarPdfsBtn: document.getElementById('sidebarPdfsBtn'),
    sidebarAilabSheetBtn: document.getElementById('sidebarAilabSheetBtn'),
    sidebarSwitchBtn: document.getElementById('sidebarSwitchBtn'),
    resetAllBtn: document.getElementById('resetAllBtn'),

    lectureKicker: document.getElementById('lectureKicker'),
    lectureTitleEn: document.getElementById('lectureTitleEn'),
    lectureTitleAr: document.getElementById('lectureTitleAr'),
    lectureScoreText: document.getElementById('lectureScoreText'),
    lectureAnsweredSub: document.getElementById('lectureAnsweredSub'),
    lectureProgressFill: document.getElementById('lectureProgressFill'),

    tabSummary: document.getElementById('tabSummary'),
    tabSummaryLabel: document.getElementById('tabSummaryLabel'),
    tabMcq: document.getElementById('tabMcq'),
    tabMcqNum: document.getElementById('tabMcqNum'),
    tabMcqLabel: document.getElementById('tabMcqLabel'),
    tabProblems: document.getElementById('tabProblems'),
    tabProblemsLabel: document.getElementById('tabProblemsLabel'),
    tabFormulas: document.getElementById('tabFormulas'),
    tabFormulasNum: document.getElementById('tabFormulasNum'),
    tabFormulasLabel: document.getElementById('tabFormulasLabel'),
    retryWrongBtn: document.getElementById('retryWrongBtn'),
    resetLectureBtn: document.getElementById('resetLectureBtn'),

    summarySection: document.getElementById('summarySection'),
    summaryFilterGroup: document.getElementById('summaryFilterGroup'),
    summaryOpenPdfBtn: document.getElementById('summaryOpenPdfBtn'),
    summaryJumpQuizTop: document.getElementById('summaryJumpQuizTop'),
    summaryContainer: document.getElementById('summaryContainer'),
    summaryCtaTitle: document.getElementById('summaryCtaTitle'),
    summaryCtaDesc: document.getElementById('summaryCtaDesc'),
    summaryGoQuizBtn: document.getElementById('summaryGoQuizBtn'),
    sumPrevLectureBtn: document.getElementById('sumPrevLectureBtn'),
    sumNextLectureBtn: document.getElementById('sumNextLectureBtn'),

    mcqSection: document.getElementById('mcqSection'),
    problemsSection: document.getElementById('problemsSection'),
    formulasSection: document.getElementById('formulasSection'),
    formulasIntroTitle: document.getElementById('formulasIntroTitle'),
    formulasIntroDesc: document.getElementById('formulasIntroDesc'),
    copyAllFormulasBtn: document.getElementById('copyAllFormulasBtn'),
    formulasBackToMcqBtn: document.getElementById('formulasBackToMcqBtn'),
    formulasLecFilter: document.getElementById('formulasLecFilter'),
    formulasContainer: document.getElementById('formulasContainer'),
    modeSingleBtn: document.getElementById('modeSingleBtn'),
    modeAllBtn: document.getElementById('modeAllBtn'),
    quizOpenPdfBtn: document.getElementById('quizOpenPdfBtn'),
    typeFilterGroup: document.getElementById('typeFilterGroup'),
    filterGroup: document.getElementById('filterGroup'),
    mcqKbdHint: document.getElementById('mcqKbdHint'),
    questionMap: document.getElementById('questionMap'),
    lectureDoneBanner: document.getElementById('lectureDoneBanner'),
    completionTitle: document.getElementById('completionTitle'),
    completionDesc: document.getElementById('completionDesc'),
    goToNextAfterQuiz: document.getElementById('goToNextAfterQuiz'),
    mcqContainer: document.getElementById('mcqContainer'),
    singleNavBar: document.getElementById('singleNavBar'),
    prevQBtn: document.getElementById('prevQBtn'),
    nextQBtn: document.getElementById('nextQBtn'),
    singleCounter: document.getElementById('singleCounter'),

    problemsIntroTitle: document.getElementById('problemsIntroTitle'),
    problemsIntroDesc: document.getElementById('problemsIntroDesc'),
    problemsOpenPdfBtn: document.getElementById('problemsOpenPdfBtn'),
    problemsQuickNav: document.getElementById('problemsQuickNav'),
    backToMcqBtn: document.getElementById('backToMcqBtn'),
    problemsContainer: document.getElementById('problemsContainer'),
    prevLectureBtn: document.getElementById('prevLectureBtn'),
    nextLectureBtn: document.getElementById('nextLectureBtn')
  };

  function openSidebar() {
    const alreadyOpen = el.sidebar && el.sidebar.classList.contains('open');
    el.sidebar.classList.add('open');
    el.sidebarOverlay.classList.remove('hidden');
    if (!alreadyOpen && !(window.history.state && window.history.state.mnuOverlay === 'sidebar')) {
      try {
        window.history.pushState({ ...buildHistorySnapshot(), mnuOverlay: 'sidebar' }, '', getNavUrl());
      } catch (_) {}
    }
  }

  function closeSidebar(skipHistoryPop) {
    const wasOpen = el.sidebar && el.sidebar.classList.contains('open');
    if (el.sidebar) el.sidebar.classList.remove('open');
    if (el.sidebarOverlay) el.sidebarOverlay.classList.add('hidden');
    if (wasOpen && skipHistoryPop !== true && window.history.state && window.history.state.mnuOverlay === 'sidebar') {
      try { window.history.back(); } catch (_) {}
    }
  }

  function replacePdfIframeElement(targetSrc, loadedFile) {
    if (!el.pdfNativeWrap) return;
    const fresh = document.createElement('iframe');
    fresh.id = 'pdfIframe';
    fresh.className = 'pdf-viewer-frame';
    fresh.title = 'عارض ملف المحاضرة PDF';
    if (loadedFile) fresh.setAttribute('data-loaded-file', loadedFile);
    if (targetSrc) fresh.src = targetSrc;
    el.pdfNativeWrap.replaceChildren(fresh);
    el.pdfIframe = fresh;
  }

  // =========================================================================
  // Platform Fullscreen / Wide Mode & Fullscreen PDF Reader (PC + Mobile + iOS)
  // =========================================================================
  let nativeAppFsActive = false;
  let nativePdfFsActive = false;

  function getNativeFsEl() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function requestNativeFullscreen(targetEl) {
    if (!targetEl) return Promise.resolve(false);
    const fn = targetEl.requestFullscreen || targetEl.webkitRequestFullscreen;
    if (typeof fn !== 'function') return Promise.resolve(false);
    try {
      const res = fn.call(targetEl);
      if (res && typeof res.then === 'function') {
        return res.then(() => true).catch(() => false);
      }
      return Promise.resolve(true);
    } catch (_) {
      return Promise.resolve(false);
    }
  }

  function exitNativeFullscreen() {
    if (!getNativeFsEl()) return;
    const fn = document.exitFullscreen || document.webkitExitFullscreen;
    if (typeof fn === 'function') {
      try {
        const res = fn.call(document);
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch (_) {}
    }
  }

  function syncAppFullscreenUI() {
    const on = Boolean(state.appFullscreen);
    document.body.classList.toggle('app-fullscreen-mode', on);
    if (el.appFullscreenBtn) {
      el.appFullscreenBtn.classList.toggle('is-active', on);
      el.appFullscreenBtn.setAttribute('aria-pressed', String(on));
      el.appFullscreenBtn.title = on ? 'إلغاء وضع ملء الشاشة (Esc)' : 'عرض المنصة بملء الشاشة / العرض الكامل';
    }
    if (el.fsIconExpand) el.fsIconExpand.classList.toggle('hidden', on);
    if (el.fsIconCompress) el.fsIconCompress.classList.toggle('hidden', !on);
  }

  function enterAppFullscreen() {
    if (state.appFullscreen) return;
    state.appFullscreen = true;
    syncAppFullscreenUI();
    closeSidebar(true);
    requestNativeFullscreen(document.documentElement).then((entered) => {
      if (entered && state.appFullscreen) nativeAppFsActive = true;
    });
    showUpdateToast('✓ تم تفعيل عرض المنصة بملء الشاشة');
    if (state.subjectId && getSubjectMode(state.subjectId) === 'pdfs' && state.pdfViewerEngine === 'canvas' && activeCanvasPdfDoc) {
      setTimeout(() => renderCanvasPage(state.pdfPage, true), 180);
    }
  }

  function exitAppFullscreen() {
    if (!state.appFullscreen) return;
    state.appFullscreen = false;
    nativeAppFsActive = false;
    syncAppFullscreenUI();
    if (getNativeFsEl() === document.documentElement) {
      exitNativeFullscreen();
    }
    if (state.subjectId && getSubjectMode(state.subjectId) === 'pdfs' && state.pdfViewerEngine === 'canvas' && activeCanvasPdfDoc) {
      setTimeout(() => renderCanvasPage(state.pdfPage, true), 180);
    }
  }

  function toggleAppFullscreen() {
    if (state.appFullscreen) exitAppFullscreen();
    else enterAppFullscreen();
  }

  let pdfFsObserver = null;
  let pdfFsBuildSeq = 0;
  let pdfStageScrollBound = false;
  let pdfScrollRaf = 0;
  let activeContinuousRenderSlot = null;

  function syncCanvasToolbarUI() {
    const total = Math.max(1, state.pdfTotalPages || 1);
    const cur = Math.max(1, Math.min(state.pdfPage || 1, total));
    state.pdfPage = cur;
    if (el.pdfPageInput) {
      el.pdfPageInput.value = String(cur);
      el.pdfPageInput.max = String(total);
    }
    if (el.pdfPageTotal) el.pdfPageTotal.textContent = `/ ${total}`;
    if (el.pdfPrevPageBtn) el.pdfPrevPageBtn.disabled = cur <= 1;
    if (el.pdfNextPageBtn) el.pdfNextPageBtn.disabled = cur >= total;
    if (el.pdfZoomLabel) el.pdfZoomLabel.textContent = `${Math.round(state.pdfZoom * 100)}%`;
  }

  function updateCurrentPageFromScroll() {
    if (!el.pdfFsScrollPages || el.pdfFsScrollPages.classList.contains('hidden')) return;
    const stage = el.pdfFsScrollPages.parentElement;
    if (!stage) return;
    const slots = el.pdfFsScrollPages.querySelectorAll('.pdf-fs-page-slot');
    if (!slots.length) return;
    const stageRect = stage.getBoundingClientRect();
    const probeY = stageRect.top + stageRect.height * 0.35;
    let bestPage = state.pdfPage || 1;
    let bestDist = Infinity;
    for (let i = 0; i < slots.length; i++) {
      const r = slots[i].getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) {
        bestPage = Number(slots[i].dataset.fsPage) || bestPage;
        break;
      }
      const center = (r.top + r.bottom) * 0.5;
      const dist = Math.abs(center - probeY);
      if (dist < bestDist) {
        bestDist = dist;
        bestPage = Number(slots[i].dataset.fsPage) || bestPage;
      }
    }
    if (bestPage !== state.pdfPage) {
      state.pdfPage = bestPage;
      syncCanvasToolbarUI();
    }
  }

  function teardownFullscreenCanvasPages() {
    pdfFsBuildSeq++;
    activeContinuousRenderSlot = null;
    if (pdfFsObserver) {
      try { pdfFsObserver.disconnect(); } catch (_) {}
      pdfFsObserver = null;
    }
    if (el.pdfFsScrollPages) {
      el.pdfFsScrollPages.innerHTML = '';
      el.pdfFsScrollPages.classList.add('hidden');
    }
  }

  function scrollToCanvasPage(pageNum, smooth = true) {
    if (!activeCanvasPdfDoc || !el.pdfFsScrollPages) return;
    const total = activeCanvasPdfDoc.numPages || 1;
    const clamped = Math.max(1, Math.min(Number(pageNum) || 1, total));
    state.pdfPage = clamped;
    syncCanvasToolbarUI();

    const targetSlot = el.pdfFsScrollPages.querySelector(`.pdf-fs-page-slot[data-fs-page="${clamped}"]`);
    if (!targetSlot) {
      buildFullscreenCanvasPages(clamped);
      return;
    }
    if (typeof activeContinuousRenderSlot === 'function') {
      activeContinuousRenderSlot(targetSlot);
    }
    const stage = el.pdfFsScrollPages.parentElement;
    if (stage) {
      const topPad = state.pdfFullscreen ? 56 : 8;
      const targetTop = Math.max(0, targetSlot.offsetTop - topPad);
      try {
        stage.scrollTo({ top: targetTop, behavior: smooth ? 'smooth' : 'auto' });
      } catch (_) {
        stage.scrollTop = targetTop;
      }
    }
  }

  async function buildFullscreenCanvasPages(jumpToPage) {
    if (!activeCanvasPdfDoc || !el.pdfFsScrollPages) return;
    teardownFullscreenCanvasPages();
    const buildSeq = ++pdfFsBuildSeq;
    const total = activeCanvasPdfDoc.numPages || 1;
    state.pdfTotalPages = total;
    const stage = el.pdfFsScrollPages.parentElement;
    const isFs = Boolean(state.pdfFullscreen);
    const hPad = isFs ? 0 : (isMobileTouch ? 12 : 24);
    const stageWidth = Math.max(260, (stage ? stage.clientWidth : window.innerWidth) - hPad);
    const zoomFactor = isFs ? 1 : Math.max(0.6, Math.min(3.0, state.pdfZoom || 1));
    const displayWidth = Math.floor(stageWidth * zoomFactor);

    // Estimate page aspect ratio from target page for jump-free placeholders
    const targetPage = Math.max(1, Math.min(Number(jumpToPage || state.pdfPage || 1), total));
    state.pdfPage = targetPage;
    syncCanvasToolbarUI();

    let estHeight = Math.round(displayWidth * 0.72);
    try {
      const p1 = await activeCanvasPdfDoc.getPage(targetPage);
      if (buildSeq !== pdfFsBuildSeq || !activeCanvasPdfDoc) return;
      const vp1 = p1.getViewport({ scale: 1 });
      if (vp1.width > 0) estHeight = Math.max(160, Math.round((displayWidth / vp1.width) * vp1.height));
    } catch (_) {}

    const frag = document.createDocumentFragment();
    for (let i = 1; i <= total; i++) {
      const slot = document.createElement('div');
      slot.className = 'pdf-fs-page-slot';
      slot.dataset.fsPage = String(i);
      slot.style.minHeight = `${estHeight}px`;
      frag.appendChild(slot);
    }
    el.pdfFsScrollPages.appendChild(frag);
    el.pdfFsScrollPages.classList.remove('hidden');

    if (stage && !pdfStageScrollBound) {
      pdfStageScrollBound = true;
      stage.addEventListener(
        'scroll',
        () => {
          if (pdfScrollRaf) return;
          pdfScrollRaf = requestAnimationFrame(() => {
            pdfScrollRaf = 0;
            updateCurrentPageFromScroll();
          });
        },
        { passive: true }
      );
    }

    const renderedPages = new Set();
    async function renderSlot(slot) {
      const pageNum = Number(slot.dataset.fsPage);
      if (!pageNum || renderedPages.has(pageNum) || buildSeq !== pdfFsBuildSeq || !activeCanvasPdfDoc) return;
      renderedPages.add(pageNum);
      try {
        const page = await activeCanvasPdfDoc.getPage(pageNum);
        if (buildSeq !== pdfFsBuildSeq || !activeCanvasPdfDoc) return;
        const curIsFs = Boolean(state.pdfFullscreen);
        const curPad = curIsFs ? 0 : (isMobileTouch ? 12 : 24);
        const w = Math.max(260, (stage ? stage.clientWidth : window.innerWidth) - curPad);
        const z = curIsFs ? 1 : Math.max(0.6, Math.min(3.0, state.pdfZoom || 1));
        const cssW = Math.floor(w * z);
        const baseVp = page.getViewport({ scale: 1 });
        const fitScale = cssW / baseVp.width;
        const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
        const minPixelScale = Math.min(1.8, 1150 / Math.max(1, baseVp.width));
        const renderScale = Math.max(fitScale * dpr, minPixelScale);
        const vp = page.getViewport({ scale: renderScale });
        const canvas = document.createElement('canvas');
        canvas.setAttribute('dir', 'ltr');
        canvas.width = Math.floor(vp.width);
        canvas.height = Math.floor(vp.height);
        canvas.style.width = `${cssW}px`;
        canvas.style.height = `${Math.floor((cssW / baseVp.width) * baseVp.height)}px`;
        if (z > 1.02) canvas.style.maxWidth = 'none';
        slot.innerHTML = '';
        slot.style.minHeight = '';
        slot.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        // CRITICAL: Force LTR on PDF.js canvas context (page <html dir="rtl"> otherwise flips fillText alignment & scrambles kerning!)
        ctx.direction = 'ltr';
        ctx.textAlign = 'left';
        await page.render({ canvasContext: ctx, viewport: vp }).promise;
      } catch (_) {
        renderedPages.delete(pageNum);
      }
    }
    activeContinuousRenderSlot = renderSlot;

    if ('IntersectionObserver' in window && stage) {
      pdfFsObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              renderSlot(entry.target);
            }
          }
        },
        { root: stage, rootMargin: '900px 0px', threshold: 0.01 }
      );
      const slots = el.pdfFsScrollPages.querySelectorAll('.pdf-fs-page-slot');
      slots.forEach((s) => pdfFsObserver.observe(s));
    } else {
      const slots = el.pdfFsScrollPages.querySelectorAll('.pdf-fs-page-slot');
      for (let i = 0; i < Math.min(slots.length, 6); i++) renderSlot(slots[i]);
    }

    // Render target page & neighbors immediately and scroll cleanly to target page
    const targetSlot = el.pdfFsScrollPages.querySelector(`.pdf-fs-page-slot[data-fs-page="${targetPage}"]`);
    if (targetSlot) {
      await renderSlot(targetSlot);
      if (buildSeq !== pdfFsBuildSeq) return;
      const nextSlot = el.pdfFsScrollPages.querySelector(`.pdf-fs-page-slot[data-fs-page="${targetPage + 1}"]`);
      if (nextSlot) renderSlot(nextSlot);
      if (targetPage > 1 && stage) {
        requestAnimationFrame(() => {
          const topPad = state.pdfFullscreen ? 56 : 8;
          stage.scrollTop = Math.max(0, targetSlot.offsetTop - topPad);
        });
      } else if (stage) {
        stage.scrollTop = 0;
      }
    }
  }

  function syncPdfFullscreenUI() {
    const on = Boolean(state.pdfFullscreen);
    if (el.pdfViewerPanel) {
      el.pdfViewerPanel.classList.toggle('is-fullscreen', on);
      el.pdfViewerPanel.classList.remove('is-fs-bars-hidden');
    }
    if (el.pdfFsExitFloatBtn) {
      el.pdfFsExitFloatBtn.classList.toggle('hidden', !on);
    }
    document.body.classList.toggle('pdf-fs-lock', on);
    if (el.pdfFullscreenBtn) {
      el.pdfFullscreenBtn.classList.toggle('is-active', on);
      el.pdfFullscreenBtn.setAttribute('aria-pressed', String(on));
      el.pdfFullscreenBtn.textContent = on ? '↙ تصغير' : '⛶ ملء الشاشة';
      el.pdfFullscreenBtn.title = on ? 'تصغير الشاشة (Esc)' : 'عرض ملف PDF بملء الشاشة الكاملة';
    }
  }

  function enterPdfFullscreen() {
    if (!el.pdfViewerPanel || el.pdfViewerPanel.classList.contains('hidden')) return;
    if (state.pdfFullscreen) return;
    state.pdfFullscreen = true;
    // Keep any active recording visible at the bottom of fullscreen (NEVER force-collapse!),
    // and if no recording is loaded yet but this PDF has a matching lecture recording, load it ready at the bottom!
    if (!state.activeAudioTrack && state.subjectId) {
      const list = getSubjectPdfs(state.subjectId);
      const idx = state.activePdfIndex[state.subjectId];
      const pdf = typeof idx === 'number' ? list[idx] : null;
      const matches = pdf ? findRecordingsForPdf(state.subjectId, pdf) : [];
      if (matches.length) {
        prepareRecordingReady(matches[0]);
      }
    }
    syncPdfFullscreenUI();
    syncAudioPlayerUI();
    if (!(window.history.state && window.history.state.mnuOverlay === 'pdf-fs')) {
      try {
        window.history.pushState({ ...buildHistorySnapshot(), mnuOverlay: 'pdf-fs' }, '', getNavUrl(false));
      } catch (_) {}
    }
    // On desktop PCs fullscreen documentElement so #globalAudioPlayer remains visible inside hardware fullscreen!
    // On mobile touch use clean 100dvh viewport overlay (avoids Android's dark toast popup!).
    if (!isMobileTouch && !getNativeFsEl()) {
      requestNativeFullscreen(document.documentElement).then((entered) => {
        if (entered && state.pdfFullscreen) nativePdfFsActive = true;
      });
    }
    if (state.pdfViewerEngine === 'canvas' && activeCanvasPdfDoc) {
      setTimeout(() => buildFullscreenCanvasPages(), 90);
    }
  }

  function exitPdfFullscreen(skipHistoryPop) {
    const wasOn = Boolean(state.pdfFullscreen);
    const hadNativePdfFs = nativePdfFsActive;
    state.pdfFullscreen = false;
    nativePdfFsActive = false;
    teardownFullscreenCanvasPages();
    syncPdfFullscreenUI();
    syncAudioPlayerUI();
    if (hadNativePdfFs && !state.appFullscreen && getNativeFsEl()) {
      exitNativeFullscreen();
    }
    if (wasOn && skipHistoryPop !== true && window.history.state && window.history.state.mnuOverlay === 'pdf-fs') {
      try { window.history.back(); } catch (_) {}
    }
    if (wasOn && state.pdfViewerEngine === 'canvas' && activeCanvasPdfDoc) {
      setTimeout(() => buildFullscreenCanvasPages(state.pdfPage), 120);
    }
  }

  function togglePdfFullscreen() {
    if (state.pdfFullscreen) exitPdfFullscreen(false);
    else enterPdfFullscreen();
  }

  function handleNativeFullscreenChange() {
    const fsEl = getNativeFsEl();
    if (!fsEl) {
      if (nativePdfFsActive && state.pdfFullscreen) {
        nativePdfFsActive = false;
        exitPdfFullscreen(false);
      } else if (nativeAppFsActive && state.appFullscreen) {
        nativeAppFsActive = false;
        exitAppFullscreen();
      }
    } else if (state.pdfFullscreen) {
      nativePdfFsActive = true;
    } else if (fsEl === document.documentElement) {
      nativeAppFsActive = true;
    }
  }
  document.addEventListener('fullscreenchange', handleNativeFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleNativeFullscreenChange);

  function unloadPdfIframe(keepFullscreen) {
    if (!keepFullscreen && state.pdfFullscreen) exitPdfFullscreen(true);
    else teardownFullscreenCanvasPages();
    if (pdfRenderTask && typeof pdfRenderTask.cancel === 'function') {
      try { pdfRenderTask.cancel(); } catch (_) {}
      pdfRenderTask = null;
    }
    activeCanvasPdfDoc = null;
    if (!el.pdfIframe) return;
    if (el.pdfIframe.getAttribute('src') || el.pdfIframe.getAttribute('data-loaded-file')) {
      replacePdfIframeElement('', '');
    }
  }

  // =========================================================================
  // Clean Structured Clipboard Copy & Continue Studying Persistence
  // =========================================================================
  const COPY_ICON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const CHECK_ICON_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  function cleanPlainText(str) {
    return String(str ?? '')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function formatDataBlockPlain(block) {
    if (!block) return '';
    if (block.type === 'code') {
      return String(block.content || '').trim();
    }
    if (block.type === 'table') {
      const lines = [];
      if (Array.isArray(block.headers) && block.headers.length) {
        lines.push(block.headers.map((h) => cleanPlainText(h)).join(' | '));
        lines.push('—'.repeat(Math.min(44, Math.max(18, lines[0].length))));
      }
      if (Array.isArray(block.rows)) {
        block.rows.forEach((row) => {
          if (Array.isArray(row)) {
            lines.push(row.map((c) => cleanPlainText(c)).join(' | '));
          }
        });
      }
      return lines.join('\n');
    }
    return '';
  }

  function formatMcqForCopy(subj, lec, q, customOpts = null) {
    const isTf = getQuestionType(q) === 'tf';
    const ansMap = customOpts && customOpts.answerMap ? customOpts.answerMap : (state.answers[subj.id] || {});
    const ansKey = customOpts && customOpts.answerKey ? customOpts.answerKey : qKey(lec.number, q.num);
    const chosen = ansMap[ansKey] || null;
    const isAnswered = Boolean(chosen);
    const subjTitle = subj.shortCode || subj.titleEn || subj.titleAr;
    const lines = [];
    lines.push(`${subjTitle} — ${lecLabelAr(lec)} (سؤال ${q.num} من ${lec.mcqs.length}${isTf ? ' · صح وغلط' : ''})`);
    lines.push('────────────────────────────');
    lines.push(`${q.num}. ${cleanPlainText(q.questionEn)}`);
    lines.push('');

    const letters = getOptionKeys(q);
    letters.forEach((letter) => {
      const rawOpt = (q.options && q.options[letter]) || (letter === 'T' ? 'True' : letter === 'F' ? 'False' : '');
      const optLabel = isTf ? (letter === 'T' ? 'True (صح)' : 'False (غلط)') : cleanPlainText(rawOpt);
      lines.push(`${letter}) ${optLabel}`);
    });

    if (isAnswered) {
      const ansOpt = (q.options && q.options[q.answer]) || (q.answer === 'T' ? 'True' : q.answer === 'F' ? 'False' : '');
      const ansDisplay = isTf
        ? (q.answer === 'T' ? 'True (صح)' : 'False (غلط)')
        : `${q.answer}) ${cleanPlainText(ansOpt)}`;
      lines.push('');
      lines.push(`✓ الإجابة الصحيحة: ${ansDisplay}`);
      const hintKey = customOpts && customOpts.hintKey ? customOpts.hintKey : `${subj.id}-${lec.number}-${q.num}`;
      const exp = q.explanationAr || {};
      if (state.openExplanations[hintKey] && exp.summary) {
        lines.push(`الشرح: ${cleanPlainText(exp.summary)}`);
      }
    }
    return lines.join('\n');
  }

  function formatProblemForCopy(subj, lec, prob) {
    const subjTitle = subj.shortCode || subj.titleEn || subj.titleAr;
    const lines = [];
    const isNotebook = Boolean(prob && (prob.kind === 'notebook' || Array.isArray(prob.examSteps)));

    lines.push(`${subjTitle} — ${lecLabelAr(lec)} | ${isNotebook ? 'مثال / مسألة' : 'مسألة'} ${prob.id}`);
    if (prob.titleEn) lines.push(cleanPlainText(prob.titleEn));
    if (prob.titleAr) lines.push(cleanPlainText(prob.titleAr));
    lines.push('────────────────────────────');

    if (isNotebook) {
      if (prob.questionEn) {
        lines.push('السؤال (Question):');
        lines.push(cleanPlainText(prob.questionEn));
      }
      if (prob.givenEn) {
        lines.push('المعطيات (Given):');
        lines.push(cleanPlainText(prob.givenEn));
      }
      const blocks = [];
      if (prob.dataBlock) blocks.push(prob.dataBlock);
      if (Array.isArray(prob.dataBlocks)) prob.dataBlocks.forEach((b) => { if (b) blocks.push(b); });
      blocks.forEach((b) => {
        const txt = formatDataBlockPlain(b);
        if (txt) {
          lines.push('');
          lines.push(txt);
        }
      });
      if (prob.requiredEn) {
        lines.push('');
        lines.push(`المطلوب (Required): ${cleanPlainText(prob.requiredEn)}`);
      }
      if (Array.isArray(prob.formulas) && prob.formulas.length) {
        lines.push('');
        lines.push('القانون المستخدم في الامتحان:');
        prob.formulas.forEach((f) => {
          const eq = cleanPlainText(f.math || f.formula || f.latex || '');
          lines.push(f.labelEn ? `• ${cleanPlainText(f.labelEn)}: ${eq}` : `• ${eq}`);
        });
      }
      if (Array.isArray(prob.examSteps) && prob.examSteps.length) {
        lines.push('');
        lines.push('خطوات الحل النموذجي:');
        prob.examSteps.forEach((st, idx) => {
          const head = st.titleEn ? `${idx + 1}) ${cleanPlainText(st.titleEn)}` : `${idx + 1})`;
          lines.push(head);
          if (st.textEn) lines.push(`   ${cleanPlainText(st.textEn)}`);
          if (st.math) lines.push(`   ${cleanPlainText(st.math)}`);
          if (st.table) {
            const tbl = formatDataBlockPlain(st.table);
            if (tbl) lines.push(tbl);
          }
          if (st.code) lines.push(String(st.code).trim());
        });
      }
      if (prob.finalAnswerEn || prob.finalAnswerAr) {
        lines.push('');
        lines.push('الإجابة النهائية:');
        if (prob.finalAnswerEn) lines.push(cleanPlainText(prob.finalAnswerEn));
        if (prob.finalAnswerAr) lines.push(cleanPlainText(prob.finalAnswerAr));
      }
      const expKey = `${subj.id}-${lec.number}-${prob.id}`;
      const exp = prob.explanationAr;
      if (state.openProblemExplains[expKey] && exp) {
        lines.push('');
        lines.push('الشرح بالتفصيل:');
        if (typeof exp === 'string') {
          lines.push(cleanPlainText(exp));
        } else {
          if (exp.overview) lines.push(cleanPlainText(exp.overview));
          if (Array.isArray(exp.steps)) {
            exp.steps.forEach((s, i) => lines.push(`${i + 1}. ${cleanPlainText(s)}`));
          }
          if (exp.examTip) lines.push(`تنبيه مهم للامتحان: ${cleanPlainText(exp.examTip)}`);
        }
      }
    } else {
      lines.push('نص المسألة:');
      if (prob.introEn) lines.push(cleanPlainText(prob.introEn));
      if (prob.dataBlock) {
        const tbl = formatDataBlockPlain(prob.dataBlock);
        if (tbl) {
          lines.push('');
          lines.push(tbl);
        }
      }
      if (prob.postIntroEn) lines.push(cleanPlainText(prob.postIntroEn));
      if (Array.isArray(prob.parts) && prob.parts.length) {
        lines.push('');
        prob.parts.forEach((pt) => {
          lines.push(`${pt.label}. ${cleanPlainText(pt.questionEn)}`);
        });
        lines.push('');
        lines.push('الحل النموذجي:');
        prob.parts.forEach((pt) => {
          lines.push(`${pt.label}. ${cleanPlainText(pt.directSolutionEn)}`);
        });
        if (prob.quickSummaryEn) lines.push(`Summary: ${cleanPlainText(prob.quickSummaryEn)}`);
        lines.push('');
        lines.push('الشرح بالعربي:');
        prob.parts.forEach((pt) => {
          lines.push(`(${pt.label}) ${cleanPlainText(pt.explanationAr)}`);
        });
        if (prob.overallTakeawayAr) lines.push(`الخلاصة: ${cleanPlainText(prob.overallTakeawayAr)}`);
      }
    }

    return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function formatFormulaForCopy(subj, group, f) {
    const subjTitle = subj.shortCode || subj.titleEn || subj.titleAr;
    const lines = [
      `${subjTitle} — ${group.lectureBadgeAr}`,
      f.labelEn ? cleanPlainText(f.labelEn) : 'قانون أساسي',
      cleanPlainText(f.math || f.formula || f.latex || '')
    ];
    if (f.noteAr) lines.push(`ملاحظة: ${cleanPlainText(f.noteAr)}`);
    return lines.filter(Boolean).join('\n');
  }

  function formatAllFormulasForCopy(subj, groups) {
    const lines = [];
    lines.push(`ملخص قوانين ${subj.shortLabelAr || subj.titleAr}`);
    lines.push('════════════════════════════');
    groups.forEach((g) => {
      lines.push('');
      lines.push(`【 ${g.lectureBadgeAr} — ${g.lectureTitleAr || g.lectureTitleEn || ''} 】`);
      g.formulas.forEach((f, idx) => {
        const eq = cleanPlainText(f.math || f.formula || f.latex || '');
        lines.push(`${idx + 1}. ${f.labelEn ? `${cleanPlainText(f.labelEn)}: ` : ''}${eq}`);
        if (f.noteAr) lines.push(`   ↳ ${cleanPlainText(f.noteAr)}`);
      });
    });
    return lines.join('\n').trim();
  }

  function flashCopyButton(btn) {
    if (!btn) return;
    if (!btn.dataset.origHtml) btn.dataset.origHtml = btn.innerHTML;
    btn.classList.add('is-copied');
    btn.innerHTML = `${CHECK_ICON_SVG}<span>تم النسخ</span>`;
    if (btn._copyTimer) clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove('is-copied');
      if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
      btn._copyTimer = null;
    }, 1800);
  }

  function copyToClipboard(text, triggerBtn, toastMsg) {
    const clean = String(text || '').trim();
    if (!clean) return;
    const onSuccess = () => {
      flashCopyButton(triggerBtn);
      showUpdateToast(toastMsg || '✓ تم النسخ بشكل منظم');
    };
    const fallbackCopy = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = clean;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) onSuccess();
      } catch (_) {}
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(clean).then(onSuccess).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function loadLastStudy() {
    try {
      const raw = localStorage.getItem(LAST_STUDY_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.subjectId || !SUBJECTS[parsed.subjectId]) {
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function clearLastStudy() {
    try {
      localStorage.removeItem(LAST_STUDY_KEY);
    } catch (_) {}
  }

  function saveLastStudy() {
    const sid = state.subjectId;
    if (!sid || !SUBJECTS[sid]) return;
    const subj = SUBJECTS[sid];
    const mode = getSubjectMode(sid);
    if (mode === 'hub') return;

    const lecIdx = Number(state.lectureIndex[sid] || 0);
    const lec = subj.loaded && subj.lectures[lecIdx] ? subj.lectures[lecIdx] : null;
    const pdfList = getSubjectPdfs(sid);
    const pdfIdx = typeof state.activePdfIndex[sid] === 'number' ? state.activePdfIndex[sid] : null;
    const pdf = pdfIdx !== null && pdfList[pdfIdx] ? pdfList[pdfIdx] : null;

    let sectionLabel = 'بنك الأسئلة';
    let lectureLabel = lec ? `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}` : `المحاضرة ${lecIdx + 1}`;
    let detailLabel = '';

    if (mode === 'sheet') {
      const sh = getSubjectSheet(sid);
      sectionLabel = (sh && sh.titleAr) || (subj.sheetBtnAr ? subj.sheetBtnAr.replace(/^📝\s*/, '') : 'الشيت المحلول');
      lectureLabel = subj.sheetShortLabelAr || (sh && sh.shortLabelAr) || 'الشيت المحلول';
    } else if (mode === 'midterm') {
      sectionLabel = 'امتحان الميدتيرم المحلول';
      lectureLabel = 'Midterm Exam (10 درجات)';
    } else if (mode === 'finalExam') {
      sectionLabel = 'الامتحان الشامل (60 درجة)';
      lectureLabel = 'Final Mock Exam · ساعة ونصف';
    } else if (mode === 'practice') {
      sectionLabel = 'Practice · بنك التدريب';
      lectureLabel = '234 سؤال (Weeks 1–6)';
    } else if (mode === 'mock') {
      sectionLabel = 'Mock Exam · امتحان تجريبي';
      lectureLabel = '42 سؤال (30 MCQ + 12 Written)';
    } else if (mode === 'summaryOnly') {
      sectionLabel = 'التلخيص المنظّم';
    } else if (mode === 'pdfs') {
      sectionLabel = 'المحاضرات الأصلية PDF';
      lectureLabel = pdf ? `${pdf.labelAr || pdf.badgeEn}` : 'مكتبة ملفات PDF';
      detailLabel = pdf ? (pdf.titleAr || pdf.titleEn || '') : '';
    } else {
      const tab = state.activeTab || subj.defaultTab || 'mcq';
      if (tab === 'summary') sectionLabel = 'التلخيص المنظّم';
      else if (tab === 'problems') sectionLabel = subj.problemsTabTitleAr ? 'مسائل الكشكول' : 'المسائل المحلولة';
      else if (tab === 'formulas') {
        sectionLabel = 'ملخص القوانين';
        lectureLabel = 'كل قوانين المادة بنمط الكشكول';
      } else {
        sectionLabel = 'بنك الأسئلة';
        if (lec && Array.isArray(lec.mcqs) && lec.mcqs.length) {
          const q = lec.mcqs[state.currentQuestionIndex];
          if (q) detailLabel = `سؤال ${q.num} من ${lec.mcqs.length}`;
        }
      }
    }

    const payload = {
      subjectId: sid,
      mode,
      lectureIndex: lecIdx,
      activeTab: state.activeTab || subj.defaultTab || 'mcq',
      pdfIndex: mode === 'pdfs' ? pdfIdx : null,
      questionIndex: mode === 'curriculum' && state.activeTab === 'mcq' ? Number(state.currentQuestionIndex || 0) : 0,
      lectureLabel,
      sectionLabel,
      detailLabel,
      updatedAt: Date.now()
    };

    try {
      localStorage.setItem(LAST_STUDY_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function formatTimeAgoAr(ts) {
    const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts || 0)) / 1000));
    if (diffSec < 60) return 'الآن';
    const mins = Math.floor(diffSec / 60);
    if (mins === 1) return 'منذ دقيقة';
    if (mins === 2) return 'منذ دقيقتين';
    if (mins <= 10) return `منذ ${mins} دقائق`;
    if (mins < 60) return `منذ ${mins} دقيقة`;
    const hrs = Math.floor(mins / 60);
    if (hrs === 1) return 'منذ ساعة';
    if (hrs === 2) return 'منذ ساعتين';
    if (hrs <= 10) return `منذ ${hrs} ساعات`;
    if (hrs < 24) return `منذ ${hrs} ساعة`;
    const days = Math.floor(hrs / 24);
    if (days === 1) return 'منذ يوم';
    if (days === 2) return 'منذ يومين';
    return `منذ ${days} أيام`;
  }

  function renderContinueStudyBanner() {
    if (!el.continueStudyBanner) return;
    const last = loadLastStudy();
    if (!last || !SUBJECTS[last.subjectId]) {
      el.continueStudyBanner.classList.add('hidden');
      el.continueStudyBanner.innerHTML = '';
      return;
    }

    const subj = SUBJECTS[last.subjectId];
    const crumbs = [last.lectureLabel, last.sectionLabel, last.detailLabel].filter(Boolean);
    const timeStr = last.updatedAt ? formatTimeAgoAr(last.updatedAt) : '';

    el.continueStudyBanner.classList.remove('hidden');
    el.continueStudyBanner.dataset.resumeSubject = subj.id;
    el.continueStudyBanner.innerHTML = `
      <div class="continue-study-inner">
        <div class="continue-study-main">
          <div class="continue-study-top">
            <span class="continue-study-kicker">📌 استكمال المذاكرة من آخر مكان وقفت فيه</span>
            ${timeStr ? `<span class="continue-study-time">${escapeHtml(timeStr)}</span>` : ''}
          </div>
          <div class="continue-study-title-row">
            <span class="subject-code ${escapeHtml(subj.codeClass || '')} continue-study-code" dir="ltr">${escapeHtml(subj.badge)}</span>
            <strong class="continue-study-subj">${escapeHtml(subj.shortLabelAr || subj.titleAr)}</strong>
          </div>
          <div class="continue-study-crumbs">${escapeHtml(crumbs.join(' · '))}</div>
        </div>
        <div class="continue-study-actions">
          <button class="btn-primary ${escapeHtml(subj.btnClass || '')} continue-resume-btn" data-resume-study="1" type="button">
            استكمال المذاكرة ←
          </button>
          <button class="icon-btn continue-dismiss-btn" data-dismiss-continue="1" type="button" aria-label="إخفاء بطاقة الاستكمال" title="إخفاء">✕</button>
        </div>
      </div>
    `;
  }

  function resumeLastStudy() {
    const last = loadLastStudy();
    if (!last || !SUBJECTS[last.subjectId]) return;
    const sid = last.subjectId;
    const subj = SUBJECTS[sid];
    navSeq++;
    state.subjectId = sid;
    state.subjectMode[sid] = last.mode || 'curriculum';
    state.lectureIndex[sid] = Math.max(0, Number(last.lectureIndex || 0));
    state.activeTab = last.activeTab || subj.defaultTab || 'mcq';
    state.activePdfIndex[sid] = last.mode === 'pdfs' && typeof last.pdfIndex === 'number' ? last.pdfIndex : null;
    state.summaryFilter = 'all';
    state.formulasFilter = 'all';
    state.typeFilter = 'all';
    state.filter = 'all';
    state.pendingResumeQIdx = last.mode === 'curriculum' && state.activeTab === 'mcq' && Number.isInteger(last.questionIndex)
      ? last.questionIndex
      : null;

    if (state.subjectMode[sid] === 'curriculum' || state.subjectMode[sid] === 'summaryOnly') {
      prefetchSubject(sid);
      if (state.subjectMode[sid] === 'summaryOnly') {
        state.activeTab = 'summary';
      } else if (subj.separateSummaryAndQuiz && state.activeTab === 'summary') {
        state.activeTab = 'mcq';
      }
      const lec = currentLecture();
      if (lec && Array.isArray(lec.mcqs) && state.pendingResumeQIdx !== null) {
        state.currentQuestionIndex = Math.max(0, Math.min(state.pendingResumeQIdx, Math.max(0, lec.mcqs.length - 1)));
        state.pendingResumeQIdx = null;
      }
    } else if (state.subjectMode[sid] === 'sheet') {
      ensureSheetLoaded(sid).catch(() => {});
    } else if (state.subjectMode[sid] === 'midterm') {
      ensureMidtermLoaded(sid).catch(() => {});
    } else if (state.subjectMode[sid] === 'finalExam') {
      ensureFinalExamLoaded(sid).catch(() => {});
    } else if (state.subjectMode[sid] === 'practice' || state.subjectMode[sid] === 'mock') {
      ensureDlStudioLoaded(sid).catch(() => {});
    }

    closeSidebar(true);
    renderAll();
    pushNavHistory();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    if (state.subjectMode[sid] === 'pdfs' && state.activePdfIndex[sid] !== null && el.pdfViewerPanel) {
      setTimeout(() => {
        el.pdfViewerPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // =========================================================================
  // Exam Schedule, Edited Image Lightbox & Live Per-Subject Countdown Timers
  // =========================================================================
  function getExamSchedule() {
    return window.EXAM_SCHEDULE || null;
  }

  function getExamItemForSubject(subjectId) {
    const sched = getExamSchedule();
    if (!sched || !Array.isArray(sched.items)) return null;
    return sched.items.find((it) => it.subjectId === subjectId) || null;
  }

  function isExamSeasonOver() {
    const sched = getExamSchedule();
    if (!sched || !Array.isArray(sched.items) || !sched.items.length) return true;
    let maxEndMs = 0;
    for (const it of sched.items) {
      const endMs = Date.parse(it.endIso || it.startIso);
      if (!Number.isNaN(endMs) && endMs > maxEndMs) maxEndMs = endMs;
    }
    return maxEndMs > 0 && Date.now() > maxEndMs;
  }

  function computeExamHeatLevel(status, diffSec) {
    if (status === 'live') return 6;
    if (status !== 'upcoming') return 0;
    const diffHours = diffSec / 3600;
    if (diffHours <= 6) return 6;
    if (diffHours <= 24) return 5;
    if (diffHours <= 48) return 4;
    if (diffHours <= 96) return 3;
    if (diffHours <= 168) return 2;
    if (diffHours <= 240) return 1;
    return 0;
  }

  function computeExamCountdown(startIso, endIso) {
    const now = Date.now();
    const startMs = Date.parse(startIso);
    const endMs = Date.parse(endIso || startIso);
    if (Number.isNaN(startMs)) return { status: 'done', days: 0, hours: 0, mins: 0, secs: 0, diffSec: 0, heatLevel: 0, isUrgent: false };
    if (now > endMs) return { status: 'done', days: 0, hours: 0, mins: 0, secs: 0, diffSec: 0, heatLevel: 0, isUrgent: false };
    if (now >= startMs) return { status: 'live', days: 0, hours: 0, mins: 0, secs: 0, diffSec: 0, heatLevel: 6, isUrgent: true };
    const diffSec = Math.max(0, Math.floor((startMs - now) / 1000));
    const days = Math.floor(diffSec / 86400);
    const hours = Math.floor((diffSec % 86400) / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    const heatLevel = computeExamHeatLevel('upcoming', diffSec);
    return { status: 'upcoming', days, hours, mins, secs, diffSec, heatLevel, isUrgent: diffSec < 48 * 3600 };
  }

  function getOrderedSubjectsForHome() {
    const seasonOver = isExamSeasonOver();
    return SUBJECT_LIST.slice().sort((a, b) => {
      const ea = getExamItemForSubject(a.id);
      const eb = getExamItemForSubject(b.id);
      const aStart = ea ? Date.parse(ea.startIso) : Number.MAX_SAFE_INTEGER;
      const bStart = eb ? Date.parse(eb.startIso) : Number.MAX_SAFE_INTEGER;
      if (!seasonOver) {
        const aDone = ea ? computeExamCountdown(ea.startIso, ea.endIso).status === 'done' : false;
        const bDone = eb ? computeExamCountdown(eb.startIso, eb.endIso).status === 'done' : false;
        if (aDone !== bDone) return aDone ? 1 : -1;
      }
      if (aStart !== bStart) return aStart - bStart;
      return SUBJECT_LIST.indexOf(a) - SUBJECT_LIST.indexOf(b);
    });
  }

  function buildExamLayoutStateSig() {
    const over = isExamSeasonOver();
    const parts = [over ? 'OVER' : 'ACTIVE'];
    if (!over) {
      const sched = getExamSchedule();
      if (sched && Array.isArray(sched.items)) {
        sched.items.forEach((it) => {
          const cd = computeExamCountdown(it.startIso, it.endIso);
          parts.push(`${it.order}:${cd.status}`);
        });
      }
    }
    return parts.join('|');
  }

  let lastRenderedExamLayoutSig = '';

  function applyExamHeatClasses(node, cd) {
    if (!node) return;
    for (let i = 0; i <= 6; i++) {
      node.classList.toggle(`heat-${i}`, cd.status !== 'done' && cd.heatLevel === i);
    }
    node.classList.toggle('is-urgent', cd.status === 'upcoming' && cd.isUrgent);
    node.classList.toggle('is-live', cd.status === 'live');
    node.classList.toggle('is-done', cd.status === 'done');
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatCountdownInlineAr(cd) {
    if (cd.status === 'live') return '🔴 اللجنة شغالة الآن · بالتوفيق!';
    if (cd.status === 'done') return '✓ تم الامتحان';
    if (cd.days > 0) {
      const dayWord = cd.days === 1 ? 'يوم' : cd.days === 2 ? 'يومان' : cd.days <= 10 ? 'أيام' : 'يوم';
      return `باقي ${cd.days} ${dayWord} · ${pad2(cd.hours)}س : ${pad2(cd.mins)}د : ${pad2(cd.secs)}ث`;
    }
    return `باقي ${pad2(cd.hours)}س : ${pad2(cd.mins)}د : ${pad2(cd.secs)}ث`;
  }

  function updateLiveExamCountdowns() {
    if (document.hidden) return;
    const homeVisible = Boolean(el.homeScreen && !el.homeScreen.classList.contains('hidden'));
    const hubVisible = Boolean(el.subjectHubScreen && !el.subjectHubScreen.classList.contains('hidden'));
    if (!homeVisible && !hubVisible) return;

    const curSig = buildExamLayoutStateSig();
    if (lastRenderedExamLayoutSig && curSig !== lastRenderedExamLayoutSig) {
      lastRenderedExamLayoutSig = curSig;
      if (homeVisible) renderHome();
      else if (hubVisible) renderSubjectHub();
      return;
    }

    document.querySelectorAll('[data-exam-cd-inline]').forEach((node) => {
      const cd = computeExamCountdown(node.dataset.examStart, node.dataset.examEnd);
      const nextTxt = formatCountdownInlineAr(cd);
      if (node.textContent !== nextTxt) node.textContent = nextTxt;
      const heatSig = `${cd.status}:${cd.heatLevel}:${cd.isUrgent ? 1 : 0}`;
      if (node.dataset.lastHeatSig !== heatSig) {
        node.dataset.lastHeatSig = heatSig;
        applyExamHeatClasses(node, cd);
        const strip = node.closest('.subject-exam-strip');
        if (strip) {
          for (let i = 0; i <= 6; i++) {
            strip.classList.toggle(`strip-heat-${i}`, cd.status !== 'done' && cd.heatLevel === i);
          }
        }
        const card = node.closest('.subject-card');
        if (card) {
          for (let i = 0; i <= 6; i++) {
            card.classList.toggle(`card-heat-${i}`, cd.status !== 'done' && cd.heatLevel === i);
          }
        }
      }
    });
  }

  // =========================================================================
  // Persistent Background Audio Lecture Player (MediaSession + PDF Sync)
  // =========================================================================
  const AUDIO_SPEEDS = [1, 1.25, 1.5, 1.75, 2];
  let lastSavedAudioPosAt = 0;

  function getSubjectRecordings(subjectId) {
    return (window.LECTURE_RECORDINGS && window.LECTURE_RECORDINGS[subjectId]) || [];
  }

  function findRecordingsForPdf(subjectId, pdf) {
    if (!pdf) return [];
    const recs = getSubjectRecordings(subjectId);
    return recs.filter((r) => {
      if (r.pdfId) return r.pdfId === pdf.id;
      return typeof pdf.lectureNum === 'number' && r.lectureNum === pdf.lectureNum;
    });
  }

  function findPdfIndexForRecording(rec) {
    if (!rec || !rec.subjectId) return -1;
    const pdfs = getSubjectPdfs(rec.subjectId);
    if (rec.pdfId) {
      const idx = pdfs.findIndex((p) => p.id === rec.pdfId);
      if (idx >= 0) return idx;
    }
    if (typeof rec.lectureNum === 'number') {
      return pdfs.findIndex((p) => p.lectureNum === rec.lectureNum);
    }
    return -1;
  }

  function formatAudioTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec);
    const hrs = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (hrs > 0) return `${hrs}:${pad2(mins)}:${pad2(s)}`;
    return `${mins}:${pad2(s)}`;
  }

  function loadAudioPositions() {
    try {
      const raw = localStorage.getItem(AUDIO_POS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveAudioPosition(recId, sec) {
    if (!recId || !Number.isFinite(sec) || sec < 3) return;
    try {
      const map = loadAudioPositions();
      map[recId] = Math.floor(sec);
      localStorage.setItem(AUDIO_POS_KEY, JSON.stringify(map));
    } catch (_) {}
  }

  function syncAudioPlayerUI() {
    const rec = state.activeAudioTrack;
    const audio = el.globalAudioEl;
    if (!el.globalAudioPlayer || !audio) return;

    const visible = Boolean(rec);
    el.globalAudioPlayer.classList.toggle('hidden', !visible);
    document.body.classList.toggle('has-audio-dock', visible && !state.audioCollapsed);
    document.body.classList.toggle('has-audio-pill', visible && state.audioCollapsed);

    const isPlaying = Boolean(visible && !audio.paused && !audio.ended);

    // Always keep PDF card audio buttons & PDF viewer audio button in live sync (including on pause/stop/close!)
    document.querySelectorAll('[data-play-rec-id]').forEach((btn) => {
      const same = Boolean(rec && btn.dataset.playRecId === rec.id);
      btn.classList.toggle('is-playing', same && isPlaying);
      if (btn.classList.contains('rec-play-btn')) {
        btn.textContent = same ? (isPlaying ? '⏸ إيقاف مؤقت' : '▶ استكمال التشغيل') : '▶ تشغيل في الخلفية';
      } else {
        btn.classList.toggle('btn-primary', same);
        btn.classList.toggle('btn-audio-outline', !same);
        const defLabel = btn.dataset.defaultLabel || '🎧 استمع للريكورد';
        btn.textContent = same ? (isPlaying ? '⏸ إيقاف الريكورد' : '▶ استكمال الريكورد') : defLabel;
      }
    });
    updatePdfViewerAudioButton();

    if (!visible) return;

    if (el.audioExpandedView) el.audioExpandedView.classList.toggle('hidden', state.audioCollapsed);
    if (el.audioCollapsedPill) el.audioCollapsedPill.classList.toggle('hidden', !state.audioCollapsed);

    const subj = SUBJECTS[rec.subjectId];
    const playGlyph = isPlaying ? '⏸' : '▶';

    if (el.audioTrackBadge) el.audioTrackBadge.textContent = rec.badgeEn || 'Audio';
    if (el.audioTrackTitle) el.audioTrackTitle.textContent = `${rec.labelAr} · ${subj ? subj.shortCode || subj.titleEn : ''}`;
    if (el.audioTrackSub) el.audioTrackSub.textContent = rec.titleAr || '';
    if (el.audioDownloadLink) {
      el.audioDownloadLink.href = rec.downloadUrl;
      el.audioDownloadLink.setAttribute('download', rec.downloadName || `${rec.id}.mp3`);
      if (!el.audioDownloadLink.dataset.trackBound) {
        el.audioDownloadLink.dataset.trackBound = '1';
        el.audioDownloadLink.addEventListener('click', () => {
          const curRec = state.activeAudioTrack;
          if (curRec && typeof window.trackAnalyticsEvent === 'function') {
            window.trackAnalyticsEvent('audio_download', {
              subject: curRec.subjectId || state.subjectId || 'home',
              lectureNum: curRec.id || '',
              lectureLabel: curRec.labelAr || curRec.badgeEn || '',
              section: 'pdfs',
              itemKey: curRec.id || '',
              itemLabel: `${curRec.labelAr || ''}${curRec.titleAr ? ` — ${curRec.titleAr}` : ''}`.trim()
            });
          }
        });
      }
    }
    if (el.audioOpenPdfBtn) {
      const pdfIdx = findPdfIndexForRecording(rec);
      el.audioOpenPdfBtn.classList.toggle('hidden', pdfIdx < 0 || Boolean(state.pdfFullscreen));
    }
    if (el.audioPlayPauseBtn) el.audioPlayPauseBtn.textContent = playGlyph;
    if (el.audioMiniPlayBtn) el.audioMiniPlayBtn.textContent = playGlyph;
    if (el.audioSpeedBtn) el.audioSpeedBtn.textContent = `${state.audioSpeed}x`;
    if (el.audioMiniTitle) el.audioMiniTitle.textContent = `🎧 إظهار الريكورد · ${rec.labelAr}`;
  }

  function updateMediaSession(rec) {
    if (!('mediaSession' in navigator) || !rec) return;
    const subj = SUBJECTS[rec.subjectId];
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: rec.labelAr || rec.badgeEn || 'محاضرة صوتية',
        artist: subj ? (subj.shortLabelAr || subj.titleAr) : 'MNU · AI',
        album: rec.titleAr || 'منصة المراجعة والأسئلة'
      });
      navigator.mediaSession.setActionHandler('play', () => {
        if (el.globalAudioEl) el.globalAudioEl.play().catch(() => {});
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        if (el.globalAudioEl) el.globalAudioEl.pause();
      });
      navigator.mediaSession.setActionHandler('seekbackward', (details) => {
        if (el.globalAudioEl) {
          const skip = (details && details.seekOffset) || 15;
          el.globalAudioEl.currentTime = Math.max(0, el.globalAudioEl.currentTime - skip);
        }
      });
      navigator.mediaSession.setActionHandler('seekforward', (details) => {
        if (el.globalAudioEl) {
          const skip = (details && details.seekOffset) || 15;
          el.globalAudioEl.currentTime = Math.min(el.globalAudioEl.duration || Infinity, el.globalAudioEl.currentTime + skip);
        }
      });
      navigator.mediaSession.setActionHandler('seekto', (details) => {
        if (el.globalAudioEl && details && Number.isFinite(details.seekTime)) {
          el.globalAudioEl.currentTime = details.seekTime;
        }
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => playAdjacentRecording(1));
      navigator.mediaSession.setActionHandler('previoustrack', () => playAdjacentRecording(-1));
    } catch (_) {}
  }

  function playAdjacentRecording(delta) {
    const rec = state.activeAudioTrack;
    if (!rec) return;
    const list = getSubjectRecordings(rec.subjectId);
    const idx = list.findIndex((r) => r.id === rec.id);
    if (idx < 0) return;
    const next = list[idx + delta];
    if (next) playRecording(next, false);
  }

  // Load a matching lecture recording into the bottom dock (paused, ready to play/seek) without auto-playing
  function prepareRecordingReady(rec) {
    if (!rec || !el.globalAudioEl) return;
    const audio = el.globalAudioEl;
    state.activeAudioTrack = rec;
    state.audioCollapsed = false;
    if (el.audioStatusMsg) el.audioStatusMsg.classList.add('hidden');
    if (el.audioSeekBar) el.audioSeekBar.value = '0';
    if (el.audioCurrTime) el.audioCurrTime.textContent = '0:00';
    if (el.audioDurTime) el.audioDurTime.textContent = '--:--';

    audio.src = rec.streamUrl;
    audio.playbackRate = state.audioSpeed;

    const savedPositions = loadAudioPositions();
    const resumeSec = Number(savedPositions[rec.id] || 0);
    const onLoadedMeta = () => {
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      if (resumeSec > 5 && Number.isFinite(audio.duration) && resumeSec < audio.duration - 10) {
        try { audio.currentTime = resumeSec; } catch (_) {}
      }
      if (el.audioDurTime && Number.isFinite(audio.duration)) {
        el.audioDurTime.textContent = formatAudioTime(audio.duration);
      }
      if (el.audioCurrTime && Number.isFinite(audio.currentTime)) {
        el.audioCurrTime.textContent = formatAudioTime(audio.currentTime);
      }
      if (el.audioSeekBar && Number.isFinite(audio.duration) && audio.duration > 0) {
        el.audioSeekBar.value = String((audio.currentTime / audio.duration) * 100);
      }
    };
    audio.addEventListener('loadedmetadata', onLoadedMeta);
    updateMediaSession(rec);
    syncAudioPlayerUI();
  }

  function playRecording(rec, alsoOpenPdf) {
    if (!rec || !el.globalAudioEl) return;
    const audio = el.globalAudioEl;

    if (state.activeAudioTrack && state.activeAudioTrack.id === rec.id) {
      if (audio.paused) audio.play().catch(() => {});
      else if (!alsoOpenPdf) audio.pause();
      if (alsoOpenPdf) {
        const pdfIdx = findPdfIndexForRecording(rec);
        if (pdfIdx >= 0) openPdfAt(rec.subjectId, pdfIdx, true);
      }
      syncAudioPlayerUI();
      return;
    }

    if (state.activeAudioTrack && Number.isFinite(audio.currentTime)) {
      saveAudioPosition(state.activeAudioTrack.id, audio.currentTime);
    }

    state.activeAudioTrack = rec;
    state.audioCollapsed = false;
    if (el.audioStatusMsg) {
      el.audioStatusMsg.textContent = 'جاري تحميل الريكورد للبث المباشر...';
      el.audioStatusMsg.classList.remove('hidden');
    }
    if (el.audioSeekBar) el.audioSeekBar.value = '0';
    if (el.audioCurrTime) el.audioCurrTime.textContent = '0:00';
    if (el.audioDurTime) el.audioDurTime.textContent = '--:--';

    audio.src = rec.streamUrl;
    audio.playbackRate = state.audioSpeed;

    const savedPositions = loadAudioPositions();
    const resumeSec = Number(savedPositions[rec.id] || 0);
    const onLoadedMeta = () => {
      audio.removeEventListener('loadedmetadata', onLoadedMeta);
      if (resumeSec > 5 && Number.isFinite(audio.duration) && resumeSec < audio.duration - 10) {
        try { audio.currentTime = resumeSec; } catch (_) {}
      }
      if (el.audioDurTime && Number.isFinite(audio.duration)) {
        el.audioDurTime.textContent = formatAudioTime(audio.duration);
      }
    };
    audio.addEventListener('loadedmetadata', onLoadedMeta);

    audio.play().catch(() => {
      if (el.audioStatusMsg) {
        el.audioStatusMsg.textContent = 'اضغط ▶ لبدء التشغيل أو استخدم زر التحميل المباشر.';
        el.audioStatusMsg.classList.remove('hidden');
      }
    });

    updateMediaSession(rec);
    syncAudioPlayerUI();

    if (typeof window.trackAnalyticsEvent === 'function') {
      window.trackAnalyticsEvent('audio_play', {
        subject: rec.subjectId || state.subjectId || 'home',
        lectureNum: rec.id || '',
        lectureLabel: rec.labelAr || rec.badgeEn || '',
        section: 'pdfs',
        itemKey: rec.id || '',
        itemLabel: `${rec.labelAr || ''}${rec.titleAr ? ` — ${rec.titleAr}` : ''}`.trim()
      });
    }
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }

    if (alsoOpenPdf) {
      const pdfIdx = findPdfIndexForRecording(rec);
      if (pdfIdx >= 0) openPdfAt(rec.subjectId, pdfIdx, true);
    }
  }

  function stopAndCloseAudioPlayer() {
    if (el.globalAudioEl) {
      if (state.activeAudioTrack && Number.isFinite(el.globalAudioEl.currentTime)) {
        saveAudioPosition(state.activeAudioTrack.id, el.globalAudioEl.currentTime);
      }
      el.globalAudioEl.pause();
      el.globalAudioEl.removeAttribute('src');
      el.globalAudioEl.load();
    }
    state.activeAudioTrack = null;
    state.audioCollapsed = false;
    if (el.audioStatusMsg) el.audioStatusMsg.classList.add('hidden');
    syncAudioPlayerUI();
  }

  function updatePdfViewerAudioButton() {
    if (!el.pdfViewerAudioBtn) return;
    const subjId = state.subjectId;
    const list = getSubjectPdfs(subjId);
    const activeIdx = state.activePdfIndex[subjId];
    const pdf = typeof activeIdx === 'number' ? list[activeIdx] : null;
    const matches = pdf ? findRecordingsForPdf(subjId, pdf) : [];
    if (!matches.length) {
      el.pdfViewerAudioBtn.classList.add('hidden');
      return;
    }
    const rec = matches[0];
    const isThisPlaying = Boolean(
      state.activeAudioTrack &&
      state.activeAudioTrack.id === rec.id &&
      el.globalAudioEl &&
      !el.globalAudioEl.paused
    );
    el.pdfViewerAudioBtn.classList.remove('hidden');
    el.pdfViewerAudioBtn.dataset.recId = rec.id;
    el.pdfViewerAudioBtn.dataset.recSubj = subjId;
    el.pdfViewerAudioBtn.textContent = isThisPlaying ? '⏸ إيقاف الريكورد' : '🎧 تشغيل الريكورد';
    el.pdfViewerAudioBtn.classList.toggle('is-playing', isThisPlaying);
  }

  // Render Home Screen dynamically from window.SUBJECT_REGISTRY
  function renderHome() {
    document.body.classList.remove('in-subject');
    unloadPdfIframe();
    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    if (typeof window.unmountFinalExamScreen === 'function') window.unmountFinalExamScreen();
    el.homeScreen.classList.remove('hidden');
    if (el.subjectHubScreen) el.subjectHubScreen.classList.add('hidden');
    if (el.pdfsScreen) el.pdfsScreen.classList.add('hidden');
    if (el.ailabSheetScreen) el.ailabSheetScreen.classList.add('hidden');
    if (el.dlStudioScreen) el.dlStudioScreen.classList.add('hidden');
    if (el.midtermScreen) el.midtermScreen.classList.add('hidden');
    if (el.finalExamScreen) el.finalExamScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.add('hidden');
    if (el.pdfsModeToggleBtn) el.pdfsModeToggleBtn.classList.add('hidden');
    if (el.ailabModeToggleBtn) el.ailabModeToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.add('hidden');
    el.globalStatsWrap.classList.add('hidden');

    setBrandBadge('MNU · AI');
    el.brandTitle.textContent = 'منصة المراجعة والأسئلة التفاعلية';
    el.brandSubtitle.textContent = 'اختر المادة للبدء · تلخيصات منظمة + ملفات المحاضرات PDF + ريكوردات صوتية + بنوك أسئلة';

    renderContinueStudyBanner();

    if (!el.subjectGrid) return;
    const seasonOver = isExamSeasonOver();
    lastRenderedExamLayoutSig = buildExamLayoutStateSig();
    const orderedSubjects = getOrderedSubjectsForHome();

    el.subjectGrid.innerHTML = orderedSubjects.map((s) => {
      const st = getSubjectStats(s.id);
      const recs = getSubjectRecordings(s.id);
      const examItem = !seasonOver ? getExamItemForSubject(s.id) : null;
      const examCd = examItem ? computeExamCountdown(examItem.startIso, examItem.endIso) : null;
      const isExamDone = Boolean(!seasonOver && examCd && examCd.status === 'done');
      const pct = st.total ? Math.round((st.answered / st.total) * 100) : 0;

      const metaTags = [];
      const lecCount = s.lectures.length || (s.stats && s.stats.lectureCount) || 0;
      const pdfCount = getSubjectPdfs(s.id).length;
      if (lecCount > 0) {
        if (s.pdfCountTagAr) {
          metaTags.push(s.pdfCountTagAr);
        } else if (pdfCount > lecCount) {
          metaTags.push(`${lecCount} محاضرات · ${pdfCount} PDF`);
        } else {
          metaTags.push(`${lecCount} محاضرات PDF`);
        }
      }
      if (st.total > 0) {
        metaTags.push(`${st.total} سؤال`);
      }
      if (s.hasProblems && st.totalProblems > 0) {
        metaTags.push(`${st.totalProblems} مسألة`);
      }
      if (recs.length > 0) {
        metaTags.push(`🎧 ${recs.length} ريكوردات`);
      }
      if (Array.isArray(s.extraMetaTags)) {
        s.extraMetaTags.forEach((tag) => {
          metaTags.push(tag);
        });
      }

      const doneBannerHtml = isExamDone
        ? `<div class="subject-done-stamp">✓ تم الامتحان</div>`
        : '';

      const examStripHtml = !seasonOver && examItem && examCd
        ? `
          <div class="subject-exam-strip ${examCd.status !== 'done' ? `strip-heat-${examCd.heatLevel}` : 'is-done'}">
            <span class="subject-exam-date">📅 ${escapeHtml(examItem.shortDateAr)} · ${escapeHtml(examItem.timeRangeAr)}</span>
            <span class="subject-exam-cd ${examCd.status !== 'done' ? `heat-${examCd.heatLevel}` : ''} ${examCd.isUrgent ? 'is-urgent' : ''} ${examCd.status === 'live' ? 'is-live' : ''} ${examCd.status === 'done' ? 'is-done' : ''}" data-exam-cd-inline="1" data-exam-start="${escapeHtml(examItem.startIso)}" data-exam-end="${escapeHtml(examItem.endIso)}">${escapeHtml(formatCountdownInlineAr(examCd))}</span>
          </div>
        `
        : '';

      const cardHeatClass = !seasonOver && examCd && !isExamDone ? `card-heat-${examCd.heatLevel}` : '';

      return `
        <article class="subject-card ${escapeHtml(s.cardClass || '')} ${cardHeatClass} ${isExamDone ? 'is-exam-done' : ''}" data-subject="${escapeHtml(s.id)}">
          ${doneBannerHtml}
          <div class="subject-card-top">
            <span class="subject-code ${escapeHtml(s.codeClass || '')}" dir="ltr">${escapeHtml(s.badge)}</span>
            <span class="subject-progress-pill">${st.answered} / ${st.total}</span>
          </div>
          <h3 class="subject-title-en" dir="ltr">${escapeHtml(s.titleEn)}</h3>
          <p class="subject-title-ar">${escapeHtml(s.cardSubtitleAr || s.titleAr)}</p>
          ${examStripHtml}
          ${s.descAr ? `<p class="subject-desc">${escapeHtml(s.descAr)}</p>` : ''}
          <div class="subject-meta-row">
            ${metaTags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
          </div>
          <div class="subject-bar"><div class="subject-bar-fill ${escapeHtml(s.barClass || '')}" style="width:${pct}%"></div></div>
          <button class="btn-primary ${escapeHtml(s.btnClass || '')} subject-enter-btn" data-enter-subject="${escapeHtml(s.id)}" type="button">
            ${escapeHtml(s.enterBtnAr || `ادخل ${s.titleAr} ←`)}
          </button>
        </article>
      `;
    }).join('');
  }

  // Render Generic Subject Entry Chooser Hub dynamically from subj.hub
  function renderSubjectHub() {
    unloadPdfIframe();
    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    if (typeof window.unmountFinalExamScreen === 'function') window.unmountFinalExamScreen();
    const subj = currentSubject();
    if (!subj || !subj.hub) {
      setSubjectMode(subj ? subj.id : null, 'curriculum');
      return;
    }

    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.remove('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    if (el.dlStudioScreen) el.dlStudioScreen.classList.add('hidden');
    if (el.midtermScreen) el.midtermScreen.classList.add('hidden');
    if (el.finalExamScreen) el.finalExamScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.add('hidden');
    el.pdfsModeToggleBtn.classList.add('hidden');
    el.ailabModeToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = subj.subtitleAr;

    const hub = subj.hub;
    el.subjectHubKicker.className = `home-kicker ${hub.kickerClass || ''}`.trim();
    el.subjectHubKicker.textContent = hub.kickerAr || subj.titleEn;
    el.subjectHubTitle.textContent = hub.titleAr || 'اختر القسم';
    el.subjectHubDesc.textContent = hub.descAr || '';
    el.subjectHubDesc.classList.toggle('hidden', !hub.descAr);
    if (el.subjectHubExamTimer) {
      const seasonOver = isExamSeasonOver();
      lastRenderedExamLayoutSig = buildExamLayoutStateSig();
      const examItem = !seasonOver ? getExamItemForSubject(subj.id) : null;
      if (examItem) {
        const cd = computeExamCountdown(examItem.startIso, examItem.endIso);
        el.subjectHubExamTimer.classList.remove('hidden');
        el.subjectHubExamTimer.classList.toggle('is-exam-done', cd.status === 'done');
        el.subjectHubExamTimer.innerHTML = `
          <span>📅 موعد الامتحان: <strong>${escapeHtml(examItem.dayDateAr)}</strong> (${escapeHtml(examItem.timeRangeAr)})</span>
          <span class="subject-exam-cd ${cd.status !== 'done' ? `heat-${cd.heatLevel}` : ''} ${cd.isUrgent ? 'is-urgent' : ''} ${cd.status === 'live' ? 'is-live' : ''} ${cd.status === 'done' ? 'is-done' : ''}" data-exam-cd-inline="1" data-exam-start="${escapeHtml(examItem.startIso)}" data-exam-end="${escapeHtml(examItem.endIso)}">${escapeHtml(formatCountdownInlineAr(cd))}</span>
        `;
      } else {
        el.subjectHubExamTimer.classList.add('hidden');
        el.subjectHubExamTimer.classList.remove('is-exam-done');
        el.subjectHubExamTimer.innerHTML = '';
      }
    }
    el.subjectHubGrid.className = `ailab-hub-grid ${hub.gridClass || ''}`.trim();

    const st = getSubjectStats(subj.id);
    const qSummaryTag = st.tf > 0
      ? `${st.total} سؤال (${st.mcq} MCQ + ${st.tf} صح وغلط)`
      : `${st.total} سؤال MCQ`;

    el.subjectHubGrid.innerHTML = (hub.cards || [])
      .map((card) => {
        let pillHtml = '';
        if (card.showProgress) {
          pillHtml = `<span class="subject-progress-pill">${st.answered} / ${st.total}</span>`;
        } else if (card.showMidtermProgress) {
          const midAnsCount = Object.keys(state.midtermAnswers[subj.id] || {}).length;
          const midObj = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subj.id];
          const midTotal = (midObj && Array.isArray(midObj.mcqs) ? midObj.mcqs.length : Number(subj.midtermTotalMcqs || 10));
          pillHtml = `<span class="subject-progress-pill">${midAnsCount} / ${midTotal}</span>`;
        } else if (card.pillText) {
          pillHtml = `<span class="subject-progress-pill ${escapeHtml(card.pillClass || '')}">${escapeHtml(card.pillText)}</span>`;
        }
        const tags = (card.metaTags || []).slice();
        if (card.showQuestionCountTag && st.total > 0) tags.push(qSummaryTag);
        return `
          <article class="subject-card ${escapeHtml(card.cardClass || '')}" data-hub-mode="${escapeHtml(card.mode)}">
            <div class="subject-card-top">
              <span class="subject-code ${escapeHtml(card.codeClass || '')}" dir="ltr">${escapeHtml(card.codeEn)}</span>
              ${pillHtml}
            </div>
            <h3 class="subject-title-en" dir="ltr">${escapeHtml(card.titleEn)}</h3>
            <p class="subject-title-ar">${escapeHtml(card.titleAr)}</p>
            ${card.descAr ? `<p class="subject-desc">${escapeHtml(card.descAr)}</p>` : ''}
            <div class="subject-meta-row">
              ${tags.map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
            </div>
            <button class="btn-primary ${escapeHtml(card.btnClass || '')} subject-enter-btn" data-enter-hub-mode="${escapeHtml(card.mode)}" type="button">
              ${escapeHtml(card.btnAr)}
            </button>
          </article>
        `;
      })
      .join('');
  }

  // ===========================
  // ORIGINAL LECTURE PDFs VIEWER (Native Iframe + Mobile PDF.js Canvas)
  // ===========================
  let pdfJsPromise = null;
  let pdfDocCache = {};
  let activeCanvasPdfDoc = null;
  let pdfLoadSeq = 0;
  let pdfRenderTask = null;

  function getSubjectPdfs(subjectId) {
    return (window.LECTURE_PDFS && window.LECTURE_PDFS[subjectId]) || [];
  }

  function ensurePdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (pdfJsPromise) return pdfJsPromise;
    pdfJsPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.integrity = 'sha384-/1qUCSGwTur9vjf/z9lmu/eCUYbpOTgSjmpbMQZ1/CtX2v/WcAIKqRv+U1DUCG6e';
      script.crossOrigin = 'anonymous';
      script.async = true;
      script.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve(window.pdfjsLib);
        } else {
          reject(new Error('PDF.js failed to initialize'));
        }
      };
      script.onerror = () => reject(new Error('Could not load PDF.js'));
      document.head.appendChild(script);
    });
    return pdfJsPromise;
  }

  async function renderCanvasPage(pageNum, forceRebuild = false) {
    if (!activeCanvasPdfDoc) return;
    if (forceRebuild || !el.pdfFsScrollPages || !el.pdfFsScrollPages.childElementCount) {
      await buildFullscreenCanvasPages(pageNum);
      if (el.pdfCanvasStatus) el.pdfCanvasStatus.classList.add('hidden');
      return;
    }
    scrollToCanvasPage(pageNum, true);
  }

  async function loadCanvasPdf(fileUrl) {
    const seq = ++pdfLoadSeq;
    el.pdfCanvasStatus.textContent = 'جاري تحميل صفحات المحاضرة...';
    el.pdfCanvasStatus.classList.remove('hidden');
    try {
      const pdfjsLib = await ensurePdfJs();
      if (seq !== pdfLoadSeq) return;
      let doc = pdfDocCache[fileUrl];
      if (!doc) {
        doc = await pdfjsLib.getDocument({
          url: fileUrl,
          cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/',
          cMapPacked: true,
          standardFontDataUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/'
        }).promise;
        pdfDocCache[fileUrl] = doc;
      }
      if (seq !== pdfLoadSeq) return;
      activeCanvasPdfDoc = doc;
      state.pdfPage = 1;
      state.pdfTotalPages = doc.numPages || 1;
      await buildFullscreenCanvasPages(1);
      if (seq !== pdfLoadSeq) return;
      el.pdfCanvasStatus.classList.add('hidden');
    } catch (_) {
      if (seq !== pdfLoadSeq) return;
      el.pdfCanvasStatus.textContent =
        'تعذر تحميل عارض الصفحات — استخدم "عارض المتصفح" أو اضغط "تبويب جديد" لفتح الملف مباشرة.';
      el.pdfCanvasStatus.classList.remove('hidden');
    }
  }

  function renderPdfViewer() {
    const subjId = state.subjectId;
    const list = getSubjectPdfs(subjId);
    const activeIdx = state.activePdfIndex[subjId];

    if (activeIdx === null || activeIdx === undefined || !list[activeIdx]) {
      el.pdfViewerPanel.classList.add('hidden');
      unloadPdfIframe();
      return;
    }

    const pdf = list[activeIdx];
    el.pdfViewerPanel.classList.remove('hidden');
    el.pdfViewerBadge.textContent = pdf.badgeEn;
    el.pdfViewerTitleEn.textContent = pdf.titleEn;
    el.pdfViewerMeta.textContent = `${pdf.labelAr} · ${pdf.titleAr} · ${pdf.pages} صفحة (${pdf.sizeMb})`;

    el.pdfOpenTabLink.href = pdf.file;
    el.pdfDownloadLink.href = pdf.file;
    el.pdfDownloadLink.setAttribute('download', pdf.downloadName || `${pdf.id}.pdf`);

    el.pdfPrevDocBtn.disabled = activeIdx <= 0;
    el.pdfNextDocBtn.disabled = activeIdx >= list.length - 1;
    el.pdfDocCounter.textContent = `ملف ${activeIdx + 1} من ${list.length}`;

    const isCanvas = state.pdfViewerEngine === 'canvas';
    el.pdfEngineNativeBtn.classList.toggle('active', !isCanvas);
    el.pdfEngineCanvasBtn.classList.toggle('active', isCanvas);
    el.pdfNativeWrap.classList.toggle('hidden', isCanvas);
    el.pdfCanvasWrap.classList.toggle('hidden', !isCanvas);

    if (isCanvas) {
      unloadPdfIframe(true);
      loadCanvasPdf(pdf.file);
    } else {
      const targetSrc = `${pdf.file}#toolbar=1&view=FitH`;
      if (el.pdfIframe.getAttribute('data-loaded-file') !== pdf.file || !el.pdfIframe.getAttribute('src')) {
        replacePdfIframeElement(targetSrc, pdf.file);
      }
    }
    updatePdfViewerAudioButton();
  }

  function renderPdfsScreen() {
    const subj = currentSubject();
    const list = getSubjectPdfs(subj.id);
    const activeIdx = state.activePdfIndex[subj.id];
    const hdr = subj.pdfsHeader || {};

    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    if (typeof window.unmountFinalExamScreen === 'function') window.unmountFinalExamScreen();
    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    if (el.dlStudioScreen) el.dlStudioScreen.classList.add('hidden');
    if (el.midtermScreen) el.midtermScreen.classList.add('hidden');
    if (el.finalExamScreen) el.finalExamScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.pdfsScreen.classList.remove('hidden');

    el.menuToggle.classList.add('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.pdfsModeToggleBtn.classList.remove('hidden');
    el.pdfsModeToggleBtn.textContent = subj.curriculumBtnAr || (subj.hasSummary ? '📚 التلخيص والأسئلة' : '📝 بنك الأسئلة');

    if (subj.hasSheet) {
      el.ailabModeToggleBtn.classList.remove('hidden');
      el.ailabModeToggleBtn.textContent = subj.sheetBtnAr || '📝 الشيت الأول';
      el.pdfsGoSheetBtn.classList.remove('hidden');
      el.pdfsGoSheetBtn.textContent = subj.sheetBtnAr || '📝 الشيت الأول المحلول';
    } else {
      el.ailabModeToggleBtn.classList.add('hidden');
      el.pdfsGoSheetBtn.classList.add('hidden');
    }

    el.pdfsGoCurriculumBtn.className = `btn-primary ${subj.btnClass || ''}`.trim();
    el.pdfsGoCurriculumBtn.textContent =
      hdr.goCurriculumBtnAr ||
      (subj.hasSummary
        ? `📚 الذهاب للتلخيص والأسئلة (${subj.lectures.length} محاضرات) ←`
        : `📝 الذهاب لبنك الأسئلة (${subj.lectures.length} محاضرات) ←`);

    el.pdfsKicker.textContent = hdr.kickerAr || `${subj.titleEn} · المحاضرات الأصلية PDF`;
    el.pdfsTitleEn.textContent = hdr.titleEn || `${subj.titleEn} — Original Lecture Slides (${list.length} PDFs)`;
    el.pdfsTitleAr.textContent = hdr.titleAr || 'ملفات المحاضرات الأصلية — فتح مباشر من المتصفح';
    el.pdfsBackHubBtn.textContent = hdr.backHubBtnAr || `⇄ شاشة اختيار ${subj.shortCode || subj.titleEn}`;
    el.pdfsBackHubBtn.classList.toggle('hidden', !subj.hasHub);

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = 'ملفات المحاضرات الأصلية PDF — عرض مباشر داخل المتصفح';

    const activeAudioId = state.activeAudioTrack ? state.activeAudioTrack.id : null;
    const isAudioPlaying = Boolean(el.globalAudioEl && !el.globalAudioEl.paused);

    el.pdfsGrid.innerHTML = list
      .map((pdf, idx) => {
        const isActive = activeIdx === idx;
        const matchedRecs = findRecordingsForPdf(subj.id, pdf);
        const multiRec = matchedRecs.length > 1;
        const recStripHtml = matchedRecs.length
          ? `<div class="pdf-card-rec-strip">${matchedRecs
              .map((rec) => {
                const isCur = activeAudioId === rec.id;
                const dlHref = rec.downloadUrl || rec.streamUrl || '';
                const dlName = rec.downloadName || `${rec.id}.mp3`;
                const defaultLabel = multiRec ? `🎧 ${rec.labelAr}` : '🎧 استمع للريكورد';
                const playLabel = isCur && isAudioPlaying
                  ? '⏸ إيقاف الريكورد'
                  : isCur
                    ? '▶ استكمال الريكورد'
                    : defaultLabel;
                const driveBtn = rec.driveViewUrl
                  ? `<a class="btn-sm btn-outline" href="${escapeHtml(rec.driveViewUrl)}" target="_blank" rel="noopener noreferrer" title="فتح الريكورد على Google Drive">↗ Drive</a>`
                  : '';
                return `
                  <div class="pdf-card-rec-row">
                    <button class="btn-sm ${isCur ? 'btn-primary' : 'btn-audio-outline'}" data-play-rec-id="${escapeHtml(rec.id)}" data-play-rec-subj="${escapeHtml(subj.id)}" data-default-label="${escapeHtml(defaultLabel)}" type="button">${escapeHtml(playLabel)}</button>
                    ${dlHref ? `<a class="btn-sm btn-outline" href="${escapeHtml(dlHref)}" download="${escapeHtml(dlName)}" title="تحميل الريكورد (${escapeHtml(rec.sizeMb || '')})">⬇ الريكورد</a>` : ''}
                    ${driveBtn}
                  </div>
                `;
              })
              .join('')}</div>`
          : '';
        return `
          <article class="pdf-card ${isActive ? 'is-active' : ''}" data-pdf-card-idx="${idx}">
            <div class="pdf-card-top">
              <div class="pdf-card-badges">
                <span class="subject-code subject-code-pdf" dir="ltr">${escapeHtml(pdf.badgeEn)}</span>
                ${isActive ? '<span class="pdf-active-tag">جاري العرض الآن</span>' : ''}
              </div>
              <div class="pdf-card-badges">
                <span class="pdf-card-meta-pill">${pdf.pages} pages</span>
                <span class="pdf-card-meta-pill">${escapeHtml(pdf.sizeMb)}</span>
              </div>
            </div>
            <div class="pdf-card-label-ar">${escapeHtml(pdf.labelAr)}</div>
            <h3 class="pdf-card-title-en">${escapeHtml(pdf.titleEn)}</h3>
            <p class="pdf-card-title-ar">${escapeHtml(pdf.titleAr)}</p>
            <div class="pdf-card-actions">
              <button class="btn-primary btn-pdf pdf-open-btn" data-open-pdf-idx="${idx}" type="button">
                ${isActive ? '📖 معروض الآن بالمتصفح' : '📖 فتح في المتصفح'}
              </button>
              <a class="btn-sm btn-outline" href="${escapeHtml(pdf.file)}" target="_blank" rel="noopener noreferrer" data-pdf-action="view" data-pdf-idx="${idx}">
                ↗ تبويب جديد
              </a>
              <a class="btn-sm btn-outline" href="${escapeHtml(pdf.file)}" download="${escapeHtml(pdf.downloadName)}" data-pdf-action="download" data-pdf-idx="${idx}">
                ⬇ تحميل PDF
              </a>
            </div>
            ${recStripHtml}
          </article>
        `;
      })
      .join('');

    renderPdfViewer();
  }

  function openPdfAt(subjectId, idx, scrollToViewer = true) {
    const list = getSubjectPdfs(subjectId);
    if (!list.length) return;
    const clamped = Math.max(0, Math.min(idx, list.length - 1));
    state.subjectId = subjectId;
    state.subjectMode[subjectId] = 'pdfs';
    state.activePdfIndex[subjectId] = clamped;
    const pdf = list[clamped];
    if (pdf && typeof window.trackAnalyticsEvent === 'function') {
      window.trackAnalyticsEvent('pdf_view', {
        subject: subjectId,
        lectureNum: pdf.id || String(clamped + 1),
        lectureLabel: pdf.labelAr || pdf.badgeEn || '',
        section: 'pdfs',
        itemKey: pdf.file || pdf.id || '',
        itemLabel: `${pdf.badgeEn || ''} — ${pdf.labelAr || pdf.titleEn || ''}`.replace(/^ — /, '')
      });
    }
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    closeSidebar(true);
    if (typeof window.__closeDesktopSidebarPeek === 'function') window.__closeDesktopSidebarPeek();
    if (typeof window.__revealTopbarNow === 'function') window.__revealTopbarNow();
    renderAll();
    saveLastStudy();
    pushNavHistory();
    if (scrollToViewer && el.pdfViewerPanel) {
      setTimeout(() => {
        el.pdfViewerPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  }

  // Build Collapsible Detailed Arabic Topic Explanation Button & Panel (in-place toggle, zero full re-render!)
  function buildTopicExplainHtml(secKey, detailObj, topicLabel = '') {
    if (!detailObj) return '';
    const isOpen = Boolean(state.openTopicExplains[secKey]);
    const bookSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    const pointsHtml = Array.isArray(detailObj.points) && detailObj.points.length
      ? `<ul class="topic-explain-points">${detailObj.points.map((p) => `<li>${formatArabicText(p)}</li>`).join('')}</ul>`
      : '';
    const tipHtml = detailObj.examTip
      ? `<div class="topic-explain-tip"><strong>خلاصة للامتحان:</strong> ${formatArabicText(detailObj.examTip)}</div>`
      : '';
    return `
      <div class="topic-explain-wrap">
        <button class="topic-explain-btn ${isOpen ? 'open' : ''}" data-topic-explain-key="${escapeHtml(secKey)}" data-topic-label="${escapeHtml(topicLabel)}" type="button" aria-expanded="${isOpen}">
          ${bookSvg}
          <span class="topic-explain-btn-text">${isOpen ? 'إخفاء شرح التوبك بالتفصيل' : 'عرض شرح التوبك بالتفصيل بالعربي'}</span>
        </button>
        <div class="topic-explain-panel ${isOpen ? '' : 'hidden'}">
          <div class="topic-explain-head">${bookSvg}<span>الشرح التفصيلي للتوبك بالعربي</span></div>
          ${detailObj.summary ? `<p class="topic-explain-summary">${formatArabicText(detailObj.summary)}</p>` : ''}
          ${pointsHtml}
          ${tipHtml}
        </div>
      </div>
    `;
  }

  function toggleTopicExplainInPlace(btn, sectionName) {
    const key = btn.dataset.topicExplainKey;
    const willOpen = !state.openTopicExplains[key];
    state.openTopicExplains[key] = willOpen;
    btn.classList.toggle('open', willOpen);
    btn.setAttribute('aria-expanded', String(willOpen));
    const txt = btn.querySelector('.topic-explain-btn-text');
    if (txt) {
      txt.textContent = willOpen ? 'إخفاء شرح التوبك بالتفصيل' : 'عرض شرح التوبك بالتفصيل بالعربي';
    }
    const wrap = btn.closest('.topic-explain-wrap');
    const panel = wrap ? wrap.querySelector('.topic-explain-panel') : null;
    if (panel) panel.classList.toggle('hidden', !willOpen);

    if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
      const subj = currentSubject();
      const lec = currentLecture();
      const isSheet = sectionName === 'sheet';
      const sh = isSheet && subj ? getSubjectSheet(subj.id) : null;
      window.trackAnalyticsEvent('topic_explain', {
        subject: subj ? subj.id : (state.subjectId || 'home'),
        lectureNum: isSheet ? ((sh && sh.id) || 'sheet1') : (lec ? String(lec.number) : ''),
        lectureLabel: isSheet ? ((sh && sh.titleAr) || 'الشيت المحلول') : (lec ? `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}` : ''),
        section: sectionName,
        itemKey: isSheet ? `${subj ? subj.id : (state.subjectId || 'x')}-sheet-${key}` : `${subj ? subj.id : 'x'}-${key}`,
        itemLabel: btn.dataset.topicLabel || key
      });
    }
  }

  // Render Deep Learning Standalone Practice (234 Qs) or Mock Exam (42 Qs) View
  function renderDlStudioScreen(studioMode) {
    unloadPdfIframe();
    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    const subj = currentSubject();
    if (!subj || !el.dlStudioScreen) return;
    const isMock = studioMode === 'mock';

    if (typeof window.unmountFinalExamScreen === 'function') window.unmountFinalExamScreen();
    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    if (el.midtermScreen) el.midtermScreen.classList.add('hidden');
    if (el.finalExamScreen) el.finalExamScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.dlStudioScreen.classList.remove('hidden');
    el.dlStudioScreen.classList.toggle('is-drbelal-practice', !isMock);
    el.dlStudioScreen.classList.toggle('is-drbelal-mock', isMock);

    el.menuToggle.classList.add('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');
    if (el.pdfsModeToggleBtn) {
      el.pdfsModeToggleBtn.classList.remove('hidden');
      el.pdfsModeToggleBtn.textContent = '📄 المحاضرات PDF';
    }
    if (el.ailabModeToggleBtn) {
      el.ailabModeToggleBtn.classList.toggle('hidden', !subj.hasSheet);
      if (subj.hasSheet) el.ailabModeToggleBtn.textContent = subj.sheetBtnAr || '📝 الشيت المحلول';
    }

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = isMock
      ? 'الامتحان التجريبي الشامل Mock exam · by Dr Belal (42 سؤال)'
      : 'بنك التدريب التفاعلي الشامل Practice · by Dr Belal (234 سؤال)';

    if (el.dlStudioKicker) {
      el.dlStudioKicker.textContent = isMock
        ? 'Deep Learning · by Dr Belal · Mock exam'
        : 'Deep Learning · by Dr Belal · Practice';
    }
    if (el.dlStudioTitleEn) {
      el.dlStudioTitleEn.textContent = isMock
        ? 'Mock exam · by Dr Belal (42 Questions)'
        : 'Practice · by Dr Belal (234 Questions)';
    }
    if (el.dlStudioTitleAr) {
      el.dlStudioTitleAr.textContent = isMock
        ? 'اختر بين اختيار من متعدد (30) أو مقالي (6) أو مسائل (6) — بنفس إجابات الدكتور حرفياً'
        : 'اختر بين اختيار من متعدد (122) أو صح وغلط (54) أو مقالي (24) أو مسائل (34) — بنفس إجابات الدكتور حرفياً';
    }
    if (el.dlStudioSwitchOtherBtn) {
      el.dlStudioSwitchOtherBtn.textContent = isMock
        ? '📝 الانتقال إلى Practice · by Dr Belal ←'
        : '🎯 الانتقال إلى Mock exam · by Dr Belal ←';
    }

    if (typeof window.mountDlStudioScreen !== 'function') {
      if (el.dlStudioContainer) {
        el.dlStudioContainer.innerHTML = `
          <div class="subject-loading-card">
            <div class="subject-loading-spinner" aria-hidden="true"></div>
            <p class="subject-loading-title">${isMock ? 'جاري تجهيز Mock exam (42 سؤال)...' : 'جاري تجهيز Practice (234 سؤال)...'}</p>
            <p class="subject-loading-sub">تحميل سريع لمرة واحدة فقط</p>
          </div>
        `;
      }
      const seq = ++navSeq;
      ensureDlStudioLoaded(subj.id)
        .then(() => {
          if (seq === navSeq && state.subjectId === subj.id && getSubjectMode(subj.id) === studioMode) {
            renderDlStudioScreen(studioMode);
          }
        })
        .catch(() => {
          if (seq === navSeq && el.dlStudioContainer) {
            el.dlStudioContainer.innerHTML = '<div class="empty-state">تعذر تحميل بيانات القسم. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.</div>';
          }
        });
      return;
    }

    window.mountDlStudioScreen(el.dlStudioContainer, studioMode, {
      onBackHub: () => setSubjectMode(subj.id, 'hub'),
      onSwitchMode: () => setSubjectMode(subj.id, isMock ? 'practice' : 'mock')
    });
  }

  // Render Generic Solved Sheet View (driven 100% by window.SUBJECT_SHEETS)
  function renderSheetScreen() {
    unloadPdfIframe();
    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    const subj = currentSubject();
    if (!subj) {
      goHome();
      return;
    }
    const sheet = getSubjectSheet(subj.id);
    const katexReady = !subj.needsKatex || typeof window.katex !== 'undefined';

    if (typeof window.unmountFinalExamScreen === 'function') window.unmountFinalExamScreen();
    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.pdfsScreen.classList.add('hidden');
    if (el.dlStudioScreen) el.dlStudioScreen.classList.add('hidden');
    if (el.midtermScreen) el.midtermScreen.classList.add('hidden');
    if (el.finalExamScreen) el.finalExamScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.remove('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.pdfsModeToggleBtn.classList.toggle('hidden', !subj.hasPdfs);
    el.pdfsModeToggleBtn.textContent = '📄 المحاضرات PDF';
    el.ailabModeToggleBtn.classList.remove('hidden');
    el.ailabModeToggleBtn.textContent = subj.curriculumBtnAr || '📚 المنهج';

    if (el.sheetGoCurriculumBtn) {
      el.sheetGoCurriculumBtn.className = `btn-primary ${subj.btnClass || ''}`.trim();
      el.sheetGoCurriculumBtn.textContent = subj.hasSummary
        ? `📚 الذهاب للمنهج (${subj.stats ? subj.stats.lectureCount : subj.lectures.length} محاضرات) ←`
        : `${subj.curriculumBtnAr || '📝 بنك الأسئلة والمسائل'} ←`;
    }
    if (el.sheetGoPdfsBtn) {
      el.sheetGoPdfsBtn.classList.toggle('hidden', !subj.hasPdfs);
    }
    if (el.sheetBackHubBtn) {
      el.sheetBackHubBtn.textContent = `⇄ شاشة اختيار ${subj.shortCode || subj.titleEn}`;
      el.sheetBackHubBtn.classList.toggle('hidden', !subj.hasHub);
    }

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = (sheet && sheet.titleAr) || 'الشيت المحلول بالكامل بناءً على المحاضرات الرسمية';

    if (!sheet || !Array.isArray(sheet.questions) || !katexReady) {
      if (el.sheetPartsFilter) {
        el.sheetPartsFilter.classList.add('hidden');
        el.sheetPartsFilter.innerHTML = '';
      }
      if (el.sheetOpenPdfBtn) el.sheetOpenPdfBtn.classList.add('hidden');
      el.sheetQuickNav.innerHTML = '';
      el.sheetContainer.innerHTML = `
        <div class="subject-loading-card">
          <div class="subject-loading-spinner" aria-hidden="true"></div>
          <p class="subject-loading-title">جاري تحميل الشيت المحلول...</p>
          <p class="subject-loading-sub">لحظة واحدة ويتم عرض كل الإجابات النموذجية</p>
        </div>
      `;
      const seq = ++navSeq;
      ensureSheetLoaded(subj.id)
        .then(() => {
          if (seq === navSeq && state.subjectId === subj.id && getSubjectMode(subj.id) === 'sheet') {
            renderSheetScreen();
          }
        })
        .catch(() => {
          if (seq === navSeq) {
            el.sheetContainer.innerHTML = '<div class="empty-state">تعذر تحميل بيانات الشيت. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.</div>';
          }
        });
      return;
    }

    el.sheetTitleEn.textContent = sheet.titleEn || 'Solved Sheet — Model Answers';
    el.sheetTitleAr.textContent = sheet.titleAr || 'الشيت المحلول بالكامل';
    el.sheetKicker.textContent = sheet.subtitleAr || `${subj.titleEn} · الشيت المحلول`;

    // Direct button to open original Review Sheet PDF inside browser viewer if linked
    if (el.sheetOpenPdfBtn) {
      const pdfs = getSubjectPdfs(subj.id);
      const pdfIdx = sheet.pdfId ? pdfs.findIndex((p) => p.id === sheet.pdfId) : -1;
      if (pdfIdx >= 0) {
        el.sheetOpenPdfBtn.classList.remove('hidden');
        el.sheetOpenPdfBtn.dataset.sheetPdfIdx = String(pdfIdx);
      } else {
        el.sheetOpenPdfBtn.classList.add('hidden');
      }
    }

    const parts = Array.isArray(sheet.parts) && sheet.parts.length ? sheet.parts : null;
    if (parts && !parts.some((p) => p.id === state.sheetPartFilter)) {
      state.sheetPartFilter = 'all';
    }
    if (el.sheetPartsFilter) {
      if (parts) {
        el.sheetPartsFilter.classList.remove('hidden');
        el.sheetPartsFilter.innerHTML = parts
          .map(
            (p) =>
              `<button class="chip-btn sheet-part-pill ${state.sheetPartFilter === p.id ? 'active' : ''}" data-sheet-part="${escapeHtml(p.id)}" type="button">${escapeHtml(p.labelAr)}</button>`
          )
          .join('');
      } else {
        el.sheetPartsFilter.classList.add('hidden');
        el.sheetPartsFilter.innerHTML = '';
      }
    }

    const visibleQuestions = parts && state.sheetPartFilter !== 'all'
      ? sheet.questions.filter((q) => q.part === state.sheetPartFilter)
      : sheet.questions;

    el.sheetQuickNav.innerHTML = visibleQuestions
      .map(
        (q) =>
          `<button class="chip-btn" data-sheet-jump="${escapeHtml(q.id)}" type="button">س${q.num}: ${escapeHtml(q.shortLabelAr || q.titleAr || '')}</button>`
      )
      .join('');

    const compactExam = Boolean(sheet.compactExamLayout);
    el.sheetContainer.classList.toggle('is-compact-exam-sheet', compactExam);

    el.sheetContainer.innerHTML = visibleQuestions
      .map((q, idx) => {
        if (compactExam) {
          const isProb = q.kind === 'notebook' || Array.isArray(q.examSteps);
          const refHtml = q.slideRef ? `<span class="sum-slide-ref" dir="ltr">${escapeHtml(q.slideRef)}</span>` : '';
          const partBadgeHtml = q.partLabelAr ? `<span class="pr-q-part-badge">${escapeHtml(q.partLabelAr)}</span>` : '';
          const qTextEn = q.questionEn || q.titleEn || '';

          if (isProb) {
            const dataBlocksHtml = (Array.isArray(q.dataBlocks) ? q.dataBlocks : []).map(buildDataBlockHtml).join('');
            const formulasHtml = Array.isArray(q.formulas) && q.formulas.length
              ? `<div class="pr-compact-formula-box">
                  <div class="pr-compact-sublabel">القانون · Formula</div>
                  ${q.formulas.map((f) => renderMathBlock(f.math || f.formula || '', f.latex || '', true)).join('')}
                </div>`
              : '';
            const stepsHtml = (q.examSteps || [])
              .map(
                (st) => `
                  <div class="pr-compact-step">
                    ${st.titleEn ? `<div class="pr-compact-step-title" dir="ltr">${escapeHtml(st.titleEn)}</div>` : ''}
                    ${st.textEn ? `<p class="pr-compact-step-text" dir="ltr">${formatRichInlineMath(st.textEn)}</p>` : ''}
                    ${st.math || st.latex ? renderMathBlock(st.math || '', st.latex || '', true) : ''}
                    ${st.code ? buildDataBlockHtml({ type: 'code', content: st.code }) : ''}
                  </div>
                `
              )
              .join('');
            const finalHtml = q.finalAnswerLatex || q.finalAnswerEn
              ? `<div class="pr-compact-final">
                  <span class="pr-compact-final-tag">الناتج النهائي · Final Answer</span>
                  ${q.finalAnswerLatex ? renderMathBlock(q.finalAnswerEn || '', q.finalAnswerLatex, true) : `<div class="nb-final-text" dir="ltr">${formatRichInlineMath(q.finalAnswerEn)}</div>`}
                </div>`
              : '';
            const exp = q.explanationAr || {};
            const expStepsHtml = Array.isArray(exp.steps) && exp.steps.length
              ? `<ol class="nb-explain-list">${exp.steps.map((line) => `<li>${formatArabicText(line)}</li>`).join('')}</ol>`
              : '';
            const expTipHtml = exp.examTip
              ? `<div class="nb-exam-tip"><strong>تنبيه مهم للامتحان:</strong> ${formatArabicText(exp.examTip)}</div>`
              : '';
            const hasExp = Boolean(exp.overview || expStepsHtml || expTipHtml);
            const probExplainKey = `${subj.id}-sheet-${q.id}`;
            const isExpOpen = Boolean(state.openProblemExplains[probExplainKey]);
            const bookSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
            const expHtml = hasExp
              ? `<div class="nb-explain-wrap pr-compact-explain-wrap">
                  <button class="nb-explain-toggle-btn ${isExpOpen ? 'open' : ''}" data-prob-explain-key="${escapeHtml(probExplainKey)}" data-prob-label="${escapeHtml(`${q.id} — ${q.titleAr || ''}`)}" type="button" aria-expanded="${isExpOpen}">
                    ${bookSvg}
                    <span class="nb-explain-btn-text">${isExpOpen ? 'إخفاء الشرح بالتفصيل' : 'عرض الشرح بالتفصيل إزاي اتحلت'}</span>
                  </button>
                  <div class="nb-explain-sheet ${isExpOpen ? '' : 'hidden'}">
                    <div class="nb-explain-head">
                      <span class="nb-explain-title">شرح بالتفصيل إزاي اتحلت (خطوة بخطوة)</span>
                    </div>
                    ${exp.overview ? `<p class="nb-explain-overview">${formatArabicText(exp.overview)}</p>` : ''}
                    ${expStepsHtml}
                    ${expTipHtml}
                  </div>
                </div>`
              : '';

            return `
              <div class="sheet-nb-wrap" id="sheet-card-${escapeHtml(q.id)}">
                <article class="pr-sheet-card nb-sheet is-compact-prob" id="problem-${escapeHtml(q.id)}">
                  <div class="pr-q-zone">
                    <div class="pr-q-zone-top">
                      <div class="pr-q-zone-badges">
                        <span class="pr-q-num-pill">❓ السؤال ${q.num} · Question ${q.num}</span>
                        ${partBadgeHtml}
                      </div>
                      <div class="pr-q-zone-meta">
                        ${refHtml}
                        <button class="copy-card-btn" data-copy-prob-id="${escapeHtml(q.id)}" type="button" title="نسخ المسألة والحل">
                          ${COPY_ICON_SVG}
                          <span>نسخ</span>
                        </button>
                      </div>
                    </div>
                    <p class="pr-q-en" dir="ltr">${escapeHtml(qTextEn)}</p>
                    ${q.titleAr ? `<div class="pr-q-ar">${escapeHtml(q.titleAr)}</div>` : ''}
                    ${dataBlocksHtml}
                  </div>
                  <div class="pr-ans-divider">
                    <span class="pr-ans-divider-ar">✓ الحل المباشر للامتحان</span>
                    <span class="pr-ans-divider-en" dir="ltr">Exam Solution</span>
                  </div>
                  <div class="pr-ans-zone">
                    ${formulasHtml}
                    <div class="pr-compact-steps">${stepsHtml}</div>
                    ${finalHtml}
                    ${expHtml}
                  </div>
                </article>
              </div>
            `;
          }

          const blocksHtml = (q.blocks || []).map(buildSummaryBlockHtml).join('');
          const explainHtml = buildTopicExplainHtml(q.id, q.detailExplainAr, `Sheet · Q${q.num}: ${q.titleAr || q.titleEn}`);
          return `
            <article class="sum-card sheet-q-card pr-sheet-card" id="sheet-card-${escapeHtml(q.id)}">
              <div class="pr-q-zone">
                <div class="pr-q-zone-top">
                  <div class="pr-q-zone-badges">
                    <span class="pr-q-num-pill">❓ السؤال ${q.num} · Question ${q.num}</span>
                    ${partBadgeHtml}
                  </div>
                  <div class="pr-q-zone-meta">${refHtml}</div>
                </div>
                <p class="pr-q-en" dir="ltr">${escapeHtml(qTextEn)}</p>
                ${q.titleAr ? `<div class="pr-q-ar">${escapeHtml(q.titleAr)}</div>` : ''}
              </div>
              <div class="pr-ans-divider">
                <span class="pr-ans-divider-ar">✓ الإجابة المختصرة للامتحان</span>
                <span class="pr-ans-divider-en" dir="ltr">Model Exam Answer</span>
              </div>
              <div class="sum-card-body pr-ans-zone">
                ${blocksHtml}
                ${explainHtml}
              </div>
            </article>
          `;
        }

        if (q.kind === 'notebook' || Array.isArray(q.examSteps)) {
          return `<div class="sheet-nb-wrap" id="sheet-card-${escapeHtml(q.id)}">${buildNotebookExampleHtml(q, idx, subj.id, 'sheet')}</div>`;
        }
        const blocksHtml = (q.blocks || []).map(buildSummaryBlockHtml).join('');
        const refHtml = q.slideRef ? `<span class="sum-slide-ref" dir="ltr">${escapeHtml(q.slideRef)}</span>` : '';
        const partBadgeHtml = q.partLabelAr ? `<span class="sum-badge-sheet">${escapeHtml(q.partLabelAr)}</span>` : '<span class="sum-badge-sheet">حل نموذجي من المحاضرات</span>';
        const explainHtml = buildTopicExplainHtml(q.id, q.detailExplainAr, `Sheet · Q${q.num}: ${q.titleAr || q.titleEn}`);
        return `
          <article class="sum-card sheet-q-card" id="sheet-card-${escapeHtml(q.id)}">
            <div class="sum-card-head">
              <div>
                <h3 class="sum-head-en">Q${q.num}. ${escapeHtml(q.titleEn)}</h3>
                ${q.titleAr ? `<div class="sheet-q-ar">${escapeHtml(q.titleAr)}</div>` : ''}
              </div>
              <div class="sum-head-meta">
                ${partBadgeHtml}
                ${refHtml}
              </div>
            </div>
            <div class="sum-card-body">
              ${blocksHtml}
              ${explainHtml}
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Render Sidebar
  function renderSidebar() {
    const subj = currentSubject();
    const g = getSubjectStats(subj.id);
    el.globalAnswered.textContent = `${g.answered} / ${g.total}`;
    el.globalCorrect.textContent = String(g.correct);

    el.sidebarTitle.textContent = subj.sidebarTitle || `المحاضرات (${subj.lectures.length})`;
    const pdfCount = getSubjectPdfs(subj.id).length;
    if (subj.hasProblems) {
      const probLabel = subj.problemsTabTitleAr ? `${g.totalProblems} مثال ومسألة` : `${g.totalProblems} مسألة`;
      const qPart = g.tf > 0 ? `${g.mcq} MCQ + ${g.tf} صح وغلط` : `${g.total} سؤال`;
      el.sidebarSub.textContent = `${qPart} · ${probLabel}${pdfCount ? ` · ${pdfCount} PDF` : ''}`;
    } else if (subj.hasSummary) {
      el.sidebarSub.textContent = `تلخيص كامل · ${g.total} سؤال`;
    } else if (g.tf > 0) {
      el.sidebarSub.textContent = `${g.mcq} MCQ + ${g.tf} صح وغلط${pdfCount ? ` · ${pdfCount} PDF` : ''}`;
    } else {
      el.sidebarSub.textContent = `${g.total} سؤال${pdfCount ? ` · ${pdfCount} PDF` : ''}`;
    }

    const activeIdx = state.lectureIndex[subj.id];
    el.lectureNav.innerHTML = subj.lectures
      .map((lec, idx) => {
        const s = getLectureStats(subj.id, lec);
        const pct = s.total ? Math.round((s.answered / s.total) * 100) : 0;
        const complete = s.answered === s.total && s.total > 0;
        const active = idx === activeIdx ? 'active' : '';
        return `
          <button class="lec-item ${active}" data-lec-idx="${idx}" type="button">
            <div class="lec-item-top">
              <span class="lec-num-badge">${escapeHtml(lecLabelAr(lec))}</span>
              <span class="lec-mini-progress ${complete ? 'complete' : ''}">${s.correct}/${s.total}${complete ? ' ✓' : ''}</span>
            </div>
            <div class="lec-item-title-ar">${escapeHtml(lec.titleAr)}</div>
            <div class="lec-item-title-en">${escapeHtml(lec.titleEn)}</div>
            <div class="lec-bar">
              <div class="lec-bar-fill ${complete ? 'complete' : ''}" style="width: ${pct}%"></div>
            </div>
          </button>
        `;
      })
      .join('');
  }

  // Render Lecture Header
  function renderLectureHeader() {
    const subj = currentSubject();
    const lec = currentLecture();
    const s = getLectureStats(subj.id, lec);
    const pct = s.total ? Math.round((s.answered / s.total) * 100) : 0;

    el.lectureKicker.textContent = `${lecLabelAr(lec)} · ${lec.subtitleAr || ''}`;
    el.lectureTitleEn.textContent = lecHeaderEn(lec);
    el.lectureTitleAr.textContent = lec.titleAr;
    el.lectureScoreText.textContent = `${s.correct} / ${s.total}`;
    el.lectureAnsweredSub.textContent = `تم حل ${s.answered} من ${s.total} · خطأ: ${s.wrong}`;
    el.lectureProgressFill.style.width = `${pct}%`;

    // Configure tabs based on subject and workspace mode (supports separated summaryOnly vs quiz+problems)
    const curMode = getSubjectMode(subj.id);
    const isSummaryOnly = Boolean(subj.hasSummary && curMode === 'summaryOnly');
    const isQuizOnlySplit = Boolean(subj.separateSummaryAndQuiz && curMode === 'curriculum');
    if (el.workspaceLayout) {
      el.workspaceLayout.classList.toggle('is-summary-only-workspace', isSummaryOnly);
    }

    const probCount = Array.isArray(lec.problems) ? lec.problems.length : 0;
    const showSummaryTab = Boolean(subj.hasSummary && (!subj.separateSummaryAndQuiz || isSummaryOnly));
    const showMcqTab = !isSummaryOnly;
    const showProblemsTab = Boolean(!isSummaryOnly && subj.hasProblems && probCount > 0);
    const showFormulasTab = Boolean(!isSummaryOnly && subj.hasProblems);

    el.tabSummary.classList.toggle('hidden', !showSummaryTab);
    el.tabMcq.classList.toggle('hidden', !showMcqTab);
    el.tabProblems.classList.toggle('hidden', !showProblemsTab);
    if (el.tabFormulas) {
      el.tabFormulas.classList.toggle('hidden', !showFormulasTab);
      if (showFormulasTab) {
        const baseNum = showSummaryTab ? 3 : 2;
        if (el.tabFormulasNum) el.tabFormulasNum.textContent = String(showProblemsTab ? baseNum + 1 : baseNum);
        if (el.tabFormulasLabel) el.tabFormulasLabel.textContent = 'ملخص القوانين';
      }
    }
    if (el.tabProblemsLabel && showProblemsTab) {
      if (subj.problemsTabTitleAr) {
        el.tabProblemsLabel.textContent = `${subj.problemsTabTitleAr} (${probCount})`;
      } else {
        el.tabProblemsLabel.textContent = `مسائل المحاضرة بالحل والشرح (${probCount} مسائل)`;
      }
    }
    if (isSummaryOnly) {
      state.activeTab = 'summary';
    } else if (isQuizOnlySplit && state.activeTab === 'summary') {
      state.activeTab = 'mcq';
    }
    if (!showProblemsTab && state.activeTab === 'problems') {
      state.activeTab = 'mcq';
    }
    if (!showFormulasTab && state.activeTab === 'formulas') {
      state.activeTab = 'mcq';
    }

    if (showSummaryTab) {
      if (subj.summaryTabLabelAr) {
        el.tabSummaryLabel.textContent = subj.summaryTabLabelAr;
      } else {
        el.tabSummaryLabel.textContent = lec.number >= 5
          ? `تلخيص ${lecLabelAr(lec)} كامل`
          : 'ملخص المحاضرة المنظّم + المستكمل';
      }
      el.tabMcqNum.textContent = '2';
      el.tabMcqLabel.textContent = s.tf > 0
        ? `أسئلة المحاضرة (${s.mcq} MCQ + ${s.tf} صح وغلط)`
        : `أسئلة المحاضرة (${s.total} سؤال)`;
    } else {
      el.tabMcqNum.textContent = '1';
      el.tabMcqLabel.textContent = s.tf > 0
        ? `بنك أسئلة المحاضرة (${s.mcq} اختيار من متعدد + ${s.tf} صح وغلط)`
        : `أسئلة الاختيار من متعدد (${s.total} سؤال)`;
    }

    el.tabSummary.classList.toggle('active', state.activeTab === 'summary');
    el.tabSummary.setAttribute('aria-selected', String(state.activeTab === 'summary'));
    el.tabMcq.classList.toggle('active', state.activeTab === 'mcq');
    el.tabMcq.setAttribute('aria-selected', String(state.activeTab === 'mcq'));
    el.tabProblems.classList.toggle('active', state.activeTab === 'problems');
    el.tabProblems.setAttribute('aria-selected', String(state.activeTab === 'problems'));
    if (el.tabFormulas) {
      el.tabFormulas.classList.toggle('active', state.activeTab === 'formulas');
      el.tabFormulas.setAttribute('aria-selected', String(state.activeTab === 'formulas'));
    }

    el.retryWrongBtn.classList.toggle('hidden', isSummaryOnly || s.wrong === 0);
    if (el.resetLectureBtn) el.resetLectureBtn.classList.toggle('hidden', isSummaryOnly);

    el.summarySection.classList.toggle('hidden', state.activeTab !== 'summary');
    el.mcqSection.classList.toggle('hidden', state.activeTab !== 'mcq');
    el.problemsSection.classList.toggle('hidden', state.activeTab !== 'problems');
    if (el.formulasSection) el.formulasSection.classList.toggle('hidden', state.activeTab !== 'formulas');
  }

  // Build Data Table / Code Block
  function buildDataBlockHtml(block) {
    if (!block) return '';
    if (block.type === 'code') {
      return `<pre class="data-code-block">${escapeHtml(block.content)}</pre>`;
    }
    if (block.type === 'table') {
      const thead = block.headers && block.headers.length
        ? `<thead><tr>${block.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`
        : '';
      const tbody = `<tbody>${block.rows
        .map(
          (row) =>
            `<tr>${row
              .map((cell, ci) => {
                const isAr = /[\u0600-\u06FF]/.test(String(cell));
                return `<td ${isAr ? 'dir="rtl" style="font-family:var(--font-ar);text-align:right;white-space:normal;"' : ''}>${escapeHtml(cell)}</td>`;
              })
              .join('')}</tr>`
        )
        .join('')}</tbody>`;
      return `<div class="data-table-wrap"><table class="data-table">${thead}${tbody}</table></div>`;
    }
    return '';
  }

  // Build Deep Learning Summary Block
  function buildSummaryBlockHtml(b) {
    if (b.type === 'definition') {
      const prefix = b.arabicPrefix || 'الشرح:';
      return `
        <div class="sum-def-block">
          ${b.titleEn ? `<div class="sum-def-title">${escapeHtml(b.titleEn)}</div>` : ''}
          ${b.textEn ? `<p class="sum-en-text">${escapeHtml(b.textEn)}</p>` : ''}
          ${b.arabicNote ? `<p class="sum-ar-note"><span class="sum-ar-prefix">${escapeHtml(prefix)}</span> ${formatArabicText(b.arabicNote)}</p>` : ''}
        </div>
      `;
    }

    if (b.type === 'text') {
      return `
        <div>
          ${b.textEn ? `<p class="sum-en-text">${escapeHtml(b.textEn)}</p>` : ''}
          ${b.arabicNote ? `<p class="sum-ar-note">${b.arabicPrefix ? `<span class="sum-ar-prefix">${escapeHtml(b.arabicPrefix)}</span> ` : ''}${formatArabicText(b.arabicNote)}</p>` : ''}
        </div>
      `;
    }

    if (b.type === 'list') {
      const itemsHtml = (b.items || [])
        .map((it, idx) => {
          if (typeof it === 'string') {
            const isAr = /[\u0600-\u06FF]/.test(it);
            return `<li class="sum-list-item">${isAr ? `<p class="sum-ar-note" style="margin:0;padding:0;border:none;">${b.ordered ? `${idx + 1}. ` : '• '}${formatArabicText(it)}</p>` : `<div class="sum-list-en">${b.ordered ? `${idx + 1}. ` : '• '}${escapeHtml(it)}</div>`}</li>`;
          }
          const numPrefix = b.ordered ? `${idx + 1}. ` : '• ';
          return `
            <li class="sum-list-item">
              ${(it.leadEn || it.textEn) ? `<div class="sum-list-en">${numPrefix}${it.leadEn ? `<span class="sum-list-lead">${escapeHtml(it.leadEn)}</span> ` : ''}${escapeHtml(it.textEn || '')}</div>` : ''}
              ${it.arabicNote ? `<p class="sum-ar-note">${it.arabicPrefix ? `<span class="sum-ar-prefix">${escapeHtml(it.arabicPrefix)}</span> ` : ''}${formatArabicText(it.arabicNote)}</p>` : ''}
            </li>
          `;
        })
        .join('');
      return `
        <div class="sum-list-wrap">
          ${b.titleEn ? `<div class="sum-list-title">${escapeHtml(b.titleEn)}</div>` : ''}
          ${b.titleAr ? `<div class="sum-ar-note" style="margin:0;padding:0;border:none;font-weight:700;">${escapeHtml(b.titleAr)}</div>` : ''}
          <ul class="sum-list">${itemsHtml}</ul>
          ${b.footerAr ? `<p class="sum-ar-note">${b.footerPrefix ? `<span class="sum-ar-prefix">${escapeHtml(b.footerPrefix)}</span> ` : ''}${formatArabicText(b.footerAr)}</p>` : ''}
        </div>
      `;
    }

    if (b.type === 'formula') {
      return `
        <div class="sum-formula-box">
          ${b.titleEn ? `<div class="sum-formula-title">${escapeHtml(b.titleEn)}</div>` : ''}
          ${renderMathBlock(b.formula, b.latex, true)}
          ${b.noteAr ? `<p class="sum-ar-note">${formatArabicText(b.noteAr)}</p>` : ''}
        </div>
      `;
    }

    if (b.type === 'table') {
      return `
        <div>
          ${b.titleEn ? `<div class="sum-list-title" style="margin-bottom:6px;">${escapeHtml(b.titleEn)}</div>` : ''}
          ${b.titleAr ? `<div class="sum-ar-note" style="margin:0 0 6px;padding:0;border:none;font-weight:700;">${escapeHtml(b.titleAr)}</div>` : ''}
          ${buildDataBlockHtml(b)}
          ${b.captionAr ? `<p class="sum-ar-note">${b.captionPrefix ? `<span class="sum-ar-prefix">${escapeHtml(b.captionPrefix)}</span> ` : ''}${formatArabicText(b.captionAr)}</p>` : ''}
        </div>
      `;
    }

    if (b.type === 'callout') {
      const kind = b.kind || 'note';
      return `
        <div class="sum-callout kind-${escapeHtml(kind)}">
          ${(b.titleAr || b.titleEn) ? `<div class="sum-callout-title">${escapeHtml(b.titleAr || b.titleEn)}</div>` : ''}
          ${b.textEn ? `<p class="sum-en-text">${escapeHtml(b.textEn)}</p>` : ''}
          ${b.textAr ? `<p class="sum-ar-note" style="${b.textEn ? '' : 'margin:0;padding:0;border:none;'}">${formatArabicText(b.textAr)}</p>` : ''}
        </div>
      `;
    }

    if (b.type === 'example') {
      const givenHtml = Array.isArray(b.given) && b.given.length
        ? `<div><div class="sum-ex-subhead">Given:</div><div class="sum-en-text">${b.given.map((g) => `• ${escapeHtml(g)}`).join('\n')}</div></div>`
        : '';
      const reqHtml = Array.isArray(b.required) && b.required.length
        ? `<div><div class="sum-ex-subhead">Required:</div><div class="sum-en-text">${b.required.map((r, i) => `${i + 1}. ${escapeHtml(r)}`).join('\n')}</div></div>`
        : '';
      const stepsHtml = (b.steps || [])
        .map(
          (st) => `
            <div class="sum-ex-step">
              ${st.titleEn ? `<div class="sum-ex-subhead">${escapeHtml(st.titleEn)}</div>` : ''}
              ${st.math || st.latex ? renderMathBlock(st.math, st.latex, true) : ''}
              ${st.noteAr ? `<p class="sum-ar-note" style="${st.math || st.latex ? '' : 'margin:0;padding:0;border:none;'}">${formatArabicText(st.noteAr)}</p>` : ''}
            </div>
          `
        )
        .join('');
      return `
        <div class="sum-example-box">
          <div class="sum-example-head">
            <span class="sum-example-title">${escapeHtml(b.titleEn)}</span>
            <span class="sum-example-badge">${escapeHtml(b.badgeAr || 'Model Answer')}</span>
          </div>
          <div class="sum-example-body">
            ${b.introAr ? `<p class="sum-ar-note" style="margin:0;padding:0;border:none;">${formatArabicText(b.introAr)}</p>` : ''}
            ${givenHtml}
            ${reqHtml}
            ${stepsHtml}
            ${b.finalAnswer ? `<div class="sum-ex-final">${formatRichInlineMath(b.finalAnswer)}</div>` : ''}
            ${b.noteAr ? `<p class="sum-ar-note">${formatArabicText(b.noteAr)}</p>` : ''}
          </div>
        </div>
      `;
    }

    if (b.type === 'code') {
      return `
        <div class="sum-code-wrap">
          ${b.titleEn ? `<div class="sum-list-title" style="margin-bottom:6px;">${escapeHtml(b.titleEn)}</div>` : ''}
          <pre class="data-code-block" dir="ltr">${escapeHtml(b.content || b.code || '')}</pre>
          ${b.captionAr ? `<p class="sum-ar-note">${formatArabicText(b.captionAr)}</p>` : ''}
        </div>
      `;
    }

    if (b.type === 'diagram') {
      return `
        <div class="sum-diagram-box">
          ${b.titleEn ? `<div class="sum-diagram-title" dir="ltr">${escapeHtml(b.titleEn)}</div>` : ''}
          <div class="sum-diagram-svg">${b.svg}</div>
          ${b.captionAr ? `<div class="sum-diagram-caption">${formatArabicText(b.captionAr)}</div>` : ''}
        </div>
      `;
    }

    return '';
  }

  // Render Deep Learning Summary Section
  function renderSummarySection() {
    const subj = currentSubject();
    const lec = currentLecture();
    const sections = lec.summarySections || [];

    // Hide filter chips on Lecture 5 (all freshly written in user's style)
    const hasBoth = sections.some((s) => s.isSupplement) && sections.some((s) => !s.isSupplement);
    el.summaryFilterGroup.classList.toggle('hidden', !hasBoth);
    if (!hasBoth) state.summaryFilter = 'all';

    el.summaryFilterGroup.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sfilter === state.summaryFilter);
    });

    const filtered = sections.filter((sec) => {
      if (state.summaryFilter === 'original') return !sec.isSupplement;
      if (state.summaryFilter === 'supplement') return Boolean(sec.isSupplement);
      return true;
    });

    el.summaryContainer.innerHTML = filtered
      .map((sec) => {
        const badgeHtml = subj.summaryBadgeAr
          ? `<span class="sum-badge-ailab">${escapeHtml(subj.summaryBadgeAr)}</span>`
          : sec.isSupplement
            ? `<span class="sum-badge-supp">مستكمل من السلايدز</span>`
            : lec.number >= 5
              ? `<span class="sum-badge-orig">تلخيص شامل للسلايدز</span>`
              : `<span class="sum-badge-orig">تلخيصك الأصلي</span>`;
        const refHtml = sec.slideRef ? `<span class="sum-slide-ref" dir="ltr">${escapeHtml(sec.slideRef)}</span>` : '';
        const blocksHtml = (sec.blocks || []).map(buildSummaryBlockHtml).join('');
        const topicExplainHtml = buildTopicExplainHtml(sec.id, sec.detailExplainAr, sec.titleEn || sec.id);
        return `
          <article class="sum-card ${sec.isSupplement ? 'is-supplement' : ''}">
            <div class="sum-card-head">
              <h3 class="sum-head-en">${escapeHtml(sec.titleEn)}</h3>
              <div class="sum-head-meta">${badgeHtml}${refHtml}</div>
            </div>
            <div class="sum-card-body">
              ${blocksHtml}
              ${topicExplainHtml}
            </div>
          </article>
        `;
      })
      .join('');

    // Quick link to this lecture's original PDF (when available)
    if (el.summaryOpenPdfBtn) {
      const matchIdx = findLecturePdfIndex(subj.id, lec);
      if (matchIdx >= 0) {
        el.summaryOpenPdfBtn.classList.remove('hidden');
        el.summaryOpenPdfBtn.dataset.pdfIdx = String(matchIdx);
        el.summaryOpenPdfBtn.textContent = `📄 فتح PDF ${lecLabelAr(lec)}`;
      } else {
        el.summaryOpenPdfBtn.classList.add('hidden');
      }
    }

    const qCount = (lec.mcqs || []).length;
    el.summaryCtaTitle.textContent = `خلصت مذاكرة ${lecLabelAr(lec)}؟ اختبر نفسك دلوقتي!`;
    el.summaryCtaDesc.textContent = `جاهز تحل ${qCount} سؤال اختيار من متعدد بالإنجليزية لامين المحاضرة كلها مع تصحيح فوري وتلميح وشرح مفصل بالعربي؟`;
    el.summaryGoQuizBtn.textContent = `ابدأ أسئلة ${lecLabelAr(lec)} (${qCount} سؤال) ←`;

    const idx = state.lectureIndex[subj.id];
    el.sumPrevLectureBtn.disabled = idx === 0;
    el.sumNextLectureBtn.disabled = idx === subj.lectures.length - 1;
    el.sumPrevLectureBtn.textContent = idx > 0 ? `→ ${lecLabelAr(subj.lectures[idx - 1])}` : '→ المحاضرة السابقة';
    el.sumNextLectureBtn.textContent =
      idx < subj.lectures.length - 1
        ? `${lecLabelAr(subj.lectures[idx + 1])}: ${subj.lectures[idx + 1].titleAr} ←`
        : 'نهاية محاضرات المادة ✓';
  }

  // =========================================================================
  // Dedicated Solved Midterm Exam Screen (reuses exact MCQ & Notebook engines)
  // =========================================================================
  function getMidtermPseudoLecture(midterm) {
    return {
      number: 'midterm',
      badgeAr: 'امتحان الميدتيرم',
      titleAr: midterm.titleAr || 'امتحان الميدتيرم المحلول',
      titleEn: midterm.titleEn || 'Midterm Examination',
      mcqs: Array.isArray(midterm.mcqs) ? midterm.mcqs : [],
      problems: Array.isArray(midterm.problems) ? midterm.problems : []
    };
  }

  function updateMidtermScoreUI(subjectId, midterm) {
    if (!midterm || !Array.isArray(midterm.mcqs)) return;
    const ansMap = state.midtermAnswers[subjectId] || {};
    const total = midterm.mcqs.length;
    let answered = 0;
    let correct = 0;
    let earnedMarks = 0;
    midterm.mcqs.forEach((q) => {
      const ch = ansMap[String(q.num)];
      if (ch) {
        answered++;
        if (ch === q.answer) {
          correct++;
          earnedMarks += Number(q.marks || 0.5);
        }
      }
    });
    const maxMcqMarks = Number(midterm.mcqMarks || total * 0.5);
    const fmtMark = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
    if (el.midtermScoreText) {
      el.midtermScoreText.textContent = `المُجاب: ${answered} / ${total} · صحيح: ${correct}`;
    }
    if (el.midtermMarksText) {
      el.midtermMarksText.textContent = `درجة السؤال الأول: ${fmtMark(earnedMarks)} / ${fmtMark(maxMcqMarks)}`;
    }
  }

  function buildMidtermMcqCard(subjectId, midterm, q, idx) {
    const pseudoLec = getMidtermPseudoLecture(midterm);
    const ansMap = state.midtermAnswers[subjectId] || {};
    return buildMcqCardHtml(subjectId, pseudoLec, q, idx, false, {
      answerMap: ansMap,
      answerKey: String(q.num),
      hintKey: `${subjectId}-midterm-${q.num}`,
      cardIdPrefix: 'midterm-mcq-card',
      pointsBadgeAr: q.marks ? `${q.marks} درجة` : ''
    });
  }

  function patchSingleMidtermCard(qNum) {
    const subj = currentSubject();
    if (!subj) return false;
    const midterm = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subj.id];
    if (!midterm || !Array.isArray(midterm.mcqs)) return false;
    const cardEl = document.getElementById(`midterm-mcq-card-${qNum}`);
    if (!cardEl) return false;
    const origIdx = midterm.mcqs.findIndex((x) => x.num === qNum);
    if (origIdx < 0) return false;
    cardEl.outerHTML = buildMidtermMcqCard(subj.id, midterm, midterm.mcqs[origIdx], origIdx);
    return true;
  }

  function handleMidtermOptionClick(qNum, optionLetter) {
    const subj = currentSubject();
    if (!subj) return;
    const midterm = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subj.id];
    if (!midterm || !Array.isArray(midterm.mcqs)) return;
    if (!state.midtermAnswers[subj.id]) state.midtermAnswers[subj.id] = {};
    const k = String(qNum);
    if (state.midtermAnswers[subj.id][k]) return;
    state.midtermAnswers[subj.id][k] = optionLetter;
    saveMidtermState(subj.id);
    saveLastStudy();

    const qObj = midterm.mcqs.find((x) => x.num === qNum);
    const isCorrect = qObj ? optionLetter === qObj.answer : null;
    if (typeof window.trackAnalyticsEvent === 'function') {
      window.trackAnalyticsEvent('mcq_answer', {
        subject: subj.id,
        lectureNum: 'midterm',
        lectureLabel: midterm.titleAr || 'امتحان الميدتيرم المحلول',
        section: 'midterm',
        itemKey: `${subj.id}-midterm-Q${qNum}`,
        itemLabel: qObj ? `Midterm Q${qNum}: ${(qObj.questionEn || '').slice(0, 140)}` : `Midterm Q${qNum}`,
        isCorrect
      });
    }

    updateMidtermScoreUI(subj.id, midterm);
    if (!patchSingleMidtermCard(qNum)) renderMidtermScreen();
  }

  function renderMidtermScreen() {
    unloadPdfIframe();
    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    if (typeof window.unmountFinalExamScreen === 'function') window.unmountFinalExamScreen();
    const subj = currentSubject();
    if (!subj || !el.midtermScreen) return;

    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    if (el.dlStudioScreen) el.dlStudioScreen.classList.add('hidden');
    if (el.finalExamScreen) el.finalExamScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.midtermScreen.classList.remove('hidden');

    el.menuToggle.classList.add('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');
    if (el.pdfsModeToggleBtn) {
      el.pdfsModeToggleBtn.classList.toggle('hidden', !subj.hasPdfs);
      el.pdfsModeToggleBtn.textContent = '📄 المحاضرات PDF';
    }
    if (el.ailabModeToggleBtn) {
      el.ailabModeToggleBtn.classList.toggle('hidden', !subj.hasSheet);
      if (subj.hasSheet) el.ailabModeToggleBtn.textContent = subj.sheetBtnAr || '📝 الشيت المحلول';
    }

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = 'امتحان الميدتيرم الرسمي محلول بالكامل من ملفات المحاضرات';

    if (el.midtermGoCurriculumBtn) {
      el.midtermGoCurriculumBtn.textContent = `${subj.curriculumBtnAr || '📝 بنك الأسئلة والمسائل'} ←`;
    }
    if (el.midtermGoPdfsBtn) {
      el.midtermGoPdfsBtn.classList.toggle('hidden', !subj.hasPdfs);
    }
    if (el.midtermBackHubBtn) {
      el.midtermBackHubBtn.textContent = `⇄ شاشة اختيار ${subj.shortCode || subj.titleEn}`;
      el.midtermBackHubBtn.classList.toggle('hidden', !subj.hasHub);
    }

    const midterm = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subj.id];
    const katexReady = !subj.needsKatex || typeof window.katex !== 'undefined';
    if (!midterm || !katexReady) {
      if (el.midtermBody) el.midtermBody.classList.add('hidden');
      if (el.midtermLoadingBox) {
        el.midtermLoadingBox.classList.remove('hidden');
        el.midtermLoadingBox.innerHTML = `
          <div class="subject-loading-card">
            <div class="subject-loading-spinner" aria-hidden="true"></div>
            <p class="subject-loading-title">جاري تجهيز امتحان الميدتيرم المحلول...</p>
            <p class="subject-loading-sub">تحميل سريع لمرة واحدة فقط</p>
          </div>
        `;
      }
      const seq = ++navSeq;
      ensureMidtermLoaded(subj.id)
        .then(() => {
          if (seq === navSeq && state.subjectId === subj.id && getSubjectMode(subj.id) === 'midterm') {
            renderMidtermScreen();
          }
        })
        .catch(() => {
          if (seq === navSeq && el.midtermLoadingBox) {
            el.midtermLoadingBox.innerHTML = '<div class="empty-state">تعذر تحميل بيانات امتحان الميدتيرم. تأكد من الاتصال بالإنترنت وأعد المحاولة.</div>';
          }
        });
      return;
    }

    if (el.midtermLoadingBox) {
      el.midtermLoadingBox.classList.add('hidden');
      el.midtermLoadingBox.innerHTML = '';
    }
    if (el.midtermBody) el.midtermBody.classList.remove('hidden');

    if (el.midtermKicker) el.midtermKicker.textContent = midterm.kickerAr || 'امتحان الميدتيرم الرسمي';
    if (el.midtermTitleEn) el.midtermTitleEn.textContent = midterm.titleEn || 'Midterm Examination';
    if (el.midtermTitleAr) el.midtermTitleAr.textContent = midterm.titleAr || '';

    if (el.midtermExamMeta) {
      const metaItems = [
        midterm.courseCode ? `كود المادة: ${midterm.courseCode}` : '',
        midterm.academicYear ? `العام الدراسي: ${midterm.academicYear}` : '',
        midterm.examDate ? `التاريخ: ${midterm.examDate}` : '',
        midterm.durationAr ? `الزمن: ${midterm.durationAr}` : '',
        midterm.totalMarks ? `إجمالي الدرجات: ${midterm.totalMarks} درجات` : '',
        midterm.noteAr || ''
      ].filter(Boolean);
      el.midtermExamMeta.innerHTML = metaItems.map((m) => `<span class="midterm-meta-pill">${escapeHtml(m)}</span>`).join('');
    }

    if (el.midtermQ1TitleEn) el.midtermQ1TitleEn.textContent = midterm.q1HeaderEn || 'Question (1): Choose the best answer';
    if (el.midtermQ1TitleAr) el.midtermQ1TitleAr.textContent = midterm.q1HeaderAr || '';
    if (el.midtermQ2TitleEn) el.midtermQ2TitleEn.textContent = midterm.q2HeaderEn || 'Question (2): Answer the following';
    if (el.midtermQ2TitleAr) el.midtermQ2TitleAr.textContent = midterm.q2HeaderAr || '';

    updateMidtermScoreUI(subj.id, midterm);

    if (el.midtermMcqContainer) {
      const mcqs = Array.isArray(midterm.mcqs) ? midterm.mcqs : [];
      el.midtermMcqContainer.innerHTML = mcqs.map((q, idx) => buildMidtermMcqCard(subj.id, midterm, q, idx)).join('');
    }

    if (el.midtermProblemsContainer) {
      const probs = Array.isArray(midterm.problems) ? midterm.problems : [];
      el.midtermProblemsContainer.innerHTML = probs
        .map((prob, idx) => buildNotebookExampleHtml(prob, idx, subj.id, 'midterm'))
        .join('');
    }
  }

  // =========================================================================
  // Dedicated Timed Comprehensive Final Mock Exam Screen (60 Marks · 90 Min)
  // =========================================================================
  function renderFinalExamScreen() {
    unloadPdfIframe();
    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    const subj = currentSubject();
    if (!subj || !el.finalExamScreen) return;

    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    if (el.dlStudioScreen) el.dlStudioScreen.classList.add('hidden');
    if (el.midtermScreen) el.midtermScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.finalExamScreen.classList.remove('hidden');

    el.menuToggle.classList.add('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');
    if (el.pdfsModeToggleBtn) el.pdfsModeToggleBtn.classList.add('hidden');
    if (el.ailabModeToggleBtn) el.ailabModeToggleBtn.classList.add('hidden');

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = 'الامتحان الشامل التجريبي (60 درجة · ساعة ونصف)';

    if (el.finalExamGoCurriculumBtn) {
      el.finalExamGoCurriculumBtn.textContent = `${subj.curriculumBtnAr || '📝 بنك الأسئلة والمسائل'}`;
    }
    if (el.finalExamBackHubBtn) {
      el.finalExamBackHubBtn.textContent = `⇄ شاشة اختيار ${subj.shortCode || subj.titleEn}`;
      el.finalExamBackHubBtn.classList.toggle('hidden', !subj.hasHub);
    }

    const examObj = window.SUBJECT_FINAL_EXAMS && window.SUBJECT_FINAL_EXAMS[subj.id];
    const engineReady = typeof window.mountFinalExamScreen === 'function';
    const katexReady = !subj.needsKatex || typeof window.katex !== 'undefined';

    if (!examObj || !engineReady || !katexReady) {
      if (el.finalExamContainer) {
        el.finalExamContainer.innerHTML = `
          <div class="subject-loading-card">
            <div class="subject-loading-spinner" aria-hidden="true"></div>
            <p class="subject-loading-title">جاري تجهيز الامتحان الشامل التجريبي...</p>
            <p class="subject-loading-sub">تحميل سريع لمرة واحدة فقط</p>
          </div>
        `;
      }
      const seq = ++navSeq;
      ensureFinalExamLoaded(subj.id)
        .then(() => {
          if (seq === navSeq && state.subjectId === subj.id && getSubjectMode(subj.id) === 'finalExam') {
            renderFinalExamScreen();
          }
        })
        .catch(() => {
          if (seq === navSeq && el.finalExamContainer) {
            el.finalExamContainer.innerHTML = '<div class="empty-state">تعذر تحميل بيانات الامتحان الشامل. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.</div>';
          }
        });
      return;
    }

    if (el.finalExamKicker) el.finalExamKicker.textContent = `${examObj.courseAr || subj.titleAr} · ${examObj.badgeEn || 'Final Mock'}`;
    if (el.finalExamTitleEn) el.finalExamTitleEn.textContent = examObj.titleEn || 'Comprehensive Final Mock Exam';
    if (el.finalExamTitleAr) el.finalExamTitleAr.textContent = examObj.titleAr || '';

    window.mountFinalExamScreen(el.finalExamContainer, examObj, {
      onBackHub: () => setSubjectMode(subj.id, 'hub')
    });
  }

  // Render single MCQ or True/False card HTML
  function buildMcqCardHtml(subjectId, lec, q, idx, hasMixedTypes = false, customOpts = null) {
    const qType = getQuestionType(q);
    const isTf = qType === 'tf';
    const ansMap = customOpts && customOpts.answerMap ? customOpts.answerMap : (state.answers[subjectId] || {});
    const ansKey = customOpts && customOpts.answerKey ? customOpts.answerKey : qKey(lec.number, q.num);
    const chosen = ansMap[ansKey] || null;
    const isAnswered = Boolean(chosen);
    const isCorrect = chosen === q.answer;
    const hintKey = customOpts && customOpts.hintKey ? customOpts.hintKey : `${subjectId}-${lec.number}-${q.num}`;
    const cardIdPrefix = (customOpts && customOpts.cardIdPrefix) || 'mcq-card';
    const pointsBadgeHtml = customOpts && customOpts.pointsBadgeAr
      ? `<span class="q-type-tag midterm-marks-badge">${escapeHtml(customOpts.pointsBadgeAr)}</span>`
      : '';
    const isHintOpen = Boolean(state.openHints[hintKey]);
    const rawHint = q.hintAr;

    const bulbSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="${isHintOpen ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`;

    let hintInnerHtml = '';
    if (rawHint && typeof rawHint === 'object') {
      hintInnerHtml = `
        <div class="hint-sections">
          ${
            rawHint.questionExplain
              ? `<div class="hint-subblock hint-sub-q">
                  <div class="hint-sub-title">${isTf ? 'معنى وفهم العبارة' : 'معنى وفهم السؤال'}</div>
                  <p class="hint-panel-text">${formatArabicText(rawHint.questionExplain)}</p>
                </div>`
              : ''
          }
          ${
            rawHint.conceptClue
              ? `<div class="hint-subblock hint-sub-clue">
                  <div class="hint-sub-title">مفتاح الحل وطريقة التفكير</div>
                  <p class="hint-panel-text">${formatArabicText(rawHint.conceptClue)}</p>
                </div>`
              : ''
          }
          ${
            rawHint.watchOut
              ? `<div class="hint-subblock hint-sub-warn">
                  <div class="hint-sub-title">انتبه للفخ ده</div>
                  <p class="hint-panel-text">${formatArabicText(rawHint.watchOut)}</p>
                </div>`
              : ''
          }
        </div>
      `;
    } else {
      const hintText = rawHint || 'اقرأ السؤال بتركيز وحدّد المصطلح أو القانون الأساسي المطلوب قبل اختيار الإجابة.';
      hintInnerHtml = `<p class="hint-panel-text">${formatArabicText(hintText)}</p>`;
    }

    const hintHtml = `
      <div class="hint-row">
        <button class="hint-btn ${isHintOpen ? 'open' : ''}" data-hint-key="${hintKey}" type="button" aria-expanded="${isHintOpen}">
          ${bulbSvg}
          <span>${isHintOpen ? 'إخفاء التلميح وشرح السؤال' : 'تلميح وشرح السؤال'}</span>
        </button>
      </div>
      ${
        isHintOpen
          ? `<div class="hint-panel">
              <div class="hint-panel-head">${bulbSvg}<span>تلميح مفصل لفهم السؤال ومفتاح الحل (بدون حرق الإجابة)</span></div>
              ${hintInnerHtml}
            </div>`
          : ''
      }
    `;

    let statusTag = '';
    if (isAnswered) {
      statusTag = isCorrect
        ? `<span class="q-status-tag correct">إجابة صحيحة ✓</span>`
        : `<span class="q-status-tag wrong">إجابة خاطئة ✗</span>`;
    }

    const typeTagHtml = isTf
      ? `<span class="q-type-tag q-type-tf">صح وغلط · True / False</span>`
      : hasMixedTypes
        ? `<span class="q-type-tag q-type-mcq">اختيار من متعدد · MCQ</span>`
        : '';

    const letters = getOptionKeys(q);
    const optionsHtml = letters
      .map((letter) => {
        const text = (q.options && q.options[letter]) || (letter === 'T' ? 'True' : letter === 'F' ? 'False' : '');
        let cls = '';
        let mark = '';
        if (isAnswered) {
          if (letter === q.answer) {
            cls = 'is-correct';
            mark = '<span class="opt-mark">الإجابة الصحيحة ✓</span>';
          } else if (letter === chosen) {
            cls = 'is-wrong';
            mark = '<span class="opt-mark">اختيارك ✗</span>';
          } else {
            cls = 'is-dimmed';
          }
        }
        const optLatex = q.optionsLatex && q.optionsLatex[letter];
        let optTextHtml = '';
        if (isTf) {
          optTextHtml = `<span>${letter === 'T' ? 'True' : 'False'}</span><span class="tf-ar-sub" dir="rtl">${letter === 'T' ? 'صح ✓' : 'غلط ✗'}</span>`;
        } else if (optLatex && typeof window.katex !== 'undefined' && typeof window.katex.renderToString === 'function') {
          try {
            const renderedOpt = window.katex.renderToString(String(optLatex), {
              displayMode: false,
              throwOnError: false,
              strict: false
            });
            optTextHtml = `<span class="katex-inline-opt" dir="ltr">${renderedOpt}</span>`;
          } catch (_) {
            optTextHtml = formatRichInlineMath(text);
          }
        } else {
          optTextHtml = formatRichInlineMath(text);
        }
        return `
          <button
            class="option-btn ${cls}"
            data-qnum="${q.num}"
            data-option="${letter}"
            ${isAnswered ? 'disabled' : ''}
            type="button"
          >
            <span class="opt-letter">${letter}</span>
            <span class="opt-text">${optTextHtml}</span>
            ${mark}
          </button>
        `;
      })
      .join('');

    let explanationHtml = '';
    if (isAnswered) {
      const verdictClass = isCorrect ? 'correct' : 'wrong';
      const fmtChoice = (k) => (isTf ? (k === 'T' ? 'True — صح' : 'False — غلط') : k);
      const verdictMsg = isCorrect
        ? `✓ إجابتك صحيحة! الإجابة السليمة هي (${fmtChoice(q.answer)}).`
        : `✗ إجابتك (${fmtChoice(chosen)}) غير صحيحة — الإجابة الصحيحة هي (${fmtChoice(q.answer)}).`;

      const exp = q.explanationAr || {};
      const qExplainText = exp.questionExplain || (rawHint && typeof rawHint === 'object' ? rawHint.questionExplain : '');
      const qExplainHtml = qExplainText
        ? `<div class="explain-q-card">
            <div class="explain-step-head explain-step-q">
              <span class="explain-step-badge">1</span>
              <span>${isTf ? 'أولاً: شرح وفهم العبارة' : 'أولاً: شرح وفهم السؤال'}</span>
            </div>
            <p class="explain-q-text">${formatArabicText(qExplainText)}</p>
          </div>`
        : '';

      const detailsHtml = Array.isArray(exp.details) && exp.details.length
        ? `<ul class="explain-points">${exp.details.map((d) => `<li>${formatArabicText(d)}</li>`).join('')}</ul>`
        : '';

      let othersHtml = '';
      if (exp.whyOthersWrong) {
        const lines = String(exp.whyOthersWrong)
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        const othersBody = lines.length > 1
          ? `<ul class="explain-others-list">${lines
              .map((l) => `<li>${formatArabicText(l.replace(/^[•\-–]\s*/, ''))}</li>`)
              .join('')}</ul>`
          : `<p class="explain-others-text">${formatArabicText(exp.whyOthersWrong)}</p>`;
        const othersTitle = isTf
          ? (qExplainText ? 'ثالثاً: لماذا الخيار الآخر خاطئ (وتصحيح الفكرة)؟' : 'لماذا الخيار الآخر خاطئ؟')
          : (qExplainText ? 'ثالثاً: ليه باقي الاختيارات غلط؟' : 'ليه باقي الاختيارات غلط؟');
        othersHtml = `
          <div class="explain-others">
            <div class="explain-step-head explain-step-wrong">
              <span class="explain-step-badge">${qExplainText ? '3' : '2'}</span>
              <span>${othersTitle}</span>
            </div>
            ${othersBody}
          </div>
        `;
      }

      const whyEnHtml = q.whyEn
        ? `<div class="why-en-ref"><strong>Reference Note:</strong> ${escapeHtml(q.whyEn)}</div>`
        : '';

      const isExplainOpen = Boolean(state.openExplanations[hintKey]);
      const explainIconSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;

      explanationHtml = `
        <div class="explanation-box ${isExplainOpen ? 'is-open' : 'is-collapsed'}">
          <div class="verdict-bar ${verdictClass}">
            <span>${verdictMsg}</span>
            <button class="explain-toggle-btn ${isExplainOpen ? 'open' : ''}" data-explain-key="${hintKey}" type="button" aria-expanded="${isExplainOpen}">
              ${explainIconSvg}
              <span>${isExplainOpen ? 'إخفاء الشرح والتوضيح' : 'عرض الشرح والتوضيح'}</span>
            </button>
          </div>
          ${
            isExplainOpen
              ? `<div class="explain-body">
                  ${qExplainHtml}
                  <div class="explain-ans-card">
                    <div class="explain-step-head explain-step-ans">
                      <span class="explain-step-badge">${qExplainText ? '2' : '1'}</span>
                      <span>${qExplainText ? 'ثانياً: الشرح المفصل للإجابة الصحيحة' : 'الشرح المفصل بالعربي'}</span>
                    </div>
                    <p class="explain-summary">${formatArabicText(exp.summary || '')}</p>
                    ${detailsHtml}
                  </div>
                  ${othersHtml}
                  ${whyEnHtml}
                </div>`
              : ''
          }
        </div>
      `;
    }

    const copyBtnLabel = isAnswered ? 'نسخ بالإجابة' : 'نسخ السؤال';

    return `
      <article class="mcq-card ${isTf ? 'is-tf-card' : ''}" id="${escapeHtml(cardIdPrefix)}-${q.num}" data-qidx="${idx}">
        <div class="mcq-card-header">
          <div class="mcq-card-header-right">
            <span class="q-badge">سؤال ${q.num} من ${lec.mcqs.length}</span>
            ${typeTagHtml}
            ${pointsBadgeHtml}
          </div>
          <div class="mcq-card-header-left">
            ${statusTag}
            <button class="copy-card-btn" data-copy-qnum="${q.num}" type="button" title="نسخ السؤال بشكل منظم ومرتب">
              ${COPY_ICON_SVG}
              <span>${copyBtnLabel}</span>
            </button>
          </div>
        </div>
        <p class="q-text-en">${q.num}. ${formatRichInlineMath(q.questionEn)}</p>
        ${hintHtml}
        <div class="options-list ${isTf ? 'options-list-tf' : ''}">${optionsHtml}</div>
        ${explanationHtml}
      </article>
    `;
  }

  // Render MCQ & True/False Section
  function renderMcqSection() {
    const subj = currentSubject();
    const lec = currentLecture();
    const s = getLectureStats(subj.id, lec);
    const ansMap = state.answers[subj.id] || {};
    const lecIdx = state.lectureIndex[subj.id];
    const hasMixedTypes = s.mcq > 0 && s.tf > 0;

    if (!hasMixedTypes && state.typeFilter !== 'all') {
      state.typeFilter = 'all';
    }

    // Quick direct PDF button inside quiz toolbar
    if (el.quizOpenPdfBtn) {
      const pdfMatchIdx = subj.hasPdfs ? findLecturePdfIndex(subj.id, lec) : -1;
      if (pdfMatchIdx >= 0) {
        el.quizOpenPdfBtn.classList.remove('hidden');
        el.quizOpenPdfBtn.dataset.pdfIdx = String(pdfMatchIdx);
        el.quizOpenPdfBtn.textContent = `📄 فتح PDF ${lecLabelAr(lec)}`;
      } else {
        el.quizOpenPdfBtn.classList.add('hidden');
      }
    }

    // Question type filter bar (auto-shown when lecture contains both MCQ & True/False)
    if (el.typeFilterGroup) {
      el.typeFilterGroup.classList.toggle('hidden', !hasMixedTypes);
      if (hasMixedTypes) {
        el.typeFilterGroup.querySelectorAll('[data-tfilter]').forEach((btn) => {
          const tfv = btn.dataset.tfilter;
          btn.classList.toggle('active', tfv === state.typeFilter);
          if (tfv === 'all') btn.textContent = `الكل (${s.total})`;
          else if (tfv === 'mcq') btn.textContent = `اختيار من متعدد (${s.mcq})`;
          else if (tfv === 'tf') btn.textContent = `صح وغلط (${s.tf})`;
        });
      }
    }

    const entries = getFilteredMcqEntries(lec);

    el.modeSingleBtn.classList.toggle('active', state.viewMode === 'single');
    el.modeAllBtn.classList.toggle('active', state.viewMode === 'all');
    el.filterGroup.classList.toggle('hidden', state.viewMode !== 'all');
    el.singleNavBar.classList.toggle('hidden', state.viewMode !== 'single');

    el.filterGroup.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === state.filter);
    });

    // Dynamic grid for question map (scoped to type filter)
    el.questionMap.style.gridTemplateColumns = '';
    el.questionMap.innerHTML = entries
      .map(({ q, origIdx }) => {
        const chosen = ansMap[qKey(lec.number, q.num)];
        const isTf = getQuestionType(q) === 'tf';
        let cls = isTf ? 'is-tf' : '';
        if (chosen) cls += chosen === q.answer ? ' correct' : ' wrong';
        if (state.viewMode === 'single' && origIdx === state.currentQuestionIndex) {
          cls += ' current';
        }
        return `<button class="q-dot ${cls.trim()}" data-qidx="${origIdx}" type="button" title="سؤال ${q.num}${isTf ? ' (صح وغلط)' : ''}">${q.num}</button>`;
      })
      .join('');

    const lecHasProblems = Boolean(subj.hasProblems && Array.isArray(lec.problems) && lec.problems.length > 0);
    const problemsBtnLabel = subj.problemsTabTitleAr
      ? `عرض مسائل وأمثلة ${lecLabelAr(lec)} بالكشكول (${(lec.problems || []).length}) ←`
      : 'عرض مسائل المحاضرة بالحل والشرح ←';

    const allDone = s.answered === s.total && s.total > 0;
    el.lectureDoneBanner.classList.toggle('hidden', !allDone);
    if (allDone) {
      const pct = Math.round((s.correct / s.total) * 100);
      el.completionTitle.textContent = `ممتاز! أنهيت أسئلة ${lecLabelAr(lec)} بنسبة ${pct}% (${s.correct} من ${s.total})`;
      if (lecHasProblems) {
        el.completionDesc.textContent =
          s.wrong === 0
            ? 'درجة نهائية! دلوقتي تقدر تراجع مسائل وأمثلة المحاضرة بالحل النموذجي والشرح المفصل بالعربي.'
            : `عندك ${s.wrong} أسئلة غلط تقدر تراجعها أو تعيدها، ودلوقتي جاهز تشوف مسائل وأمثلة المحاضرة بالحل المباشر والشرح المفصل.`;
        el.goToNextAfterQuiz.textContent = problemsBtnLabel;
        el.goToNextAfterQuiz.classList.remove('hidden');
      } else if (lecIdx < subj.lectures.length - 1) {
        el.completionDesc.textContent =
          s.wrong === 0
            ? 'درجة نهائية! جاهز تكمل للمحاضرة اللي بعدها.'
            : `عندك ${s.wrong} أسئلة غلط تقدر تراجعها أو تعيدها، أو تنتقل للمحاضرة التالية.`;
        el.goToNextAfterQuiz.textContent = `انتقل إلى ${lecLabelAr(subj.lectures[lecIdx + 1])} ←`;
        el.goToNextAfterQuiz.classList.remove('hidden');
      } else {
        el.completionDesc.textContent = `مبروك! أنهيت كل أسئلة المحاضرات في ${subj.shortLabelAr || subj.titleAr}!`;
        el.goToNextAfterQuiz.textContent = 'العودة لاختيار المادة ←';
        el.goToNextAfterQuiz.classList.remove('hidden');
      }
    }

    if (state.viewMode === 'single') {
      if (!entries.length) {
        el.mcqContainer.innerHTML = `<div class="empty-state">لا توجد أسئلة مطابقة لهذا النوع في هذه المحاضرة.</div>`;
        el.singleCounter.textContent = '0 / 0';
        el.prevQBtn.disabled = true;
        el.nextQBtn.disabled = true;
        return;
      }

      let pos = entries.findIndex((e) => e.origIdx === state.currentQuestionIndex);
      if (pos < 0) {
        pos = 0;
        state.currentQuestionIndex = entries[0].origIdx;
      }
      const currentEntry = entries[pos];
      const q = currentEntry.q;
      const isTf = getQuestionType(q) === 'tf';

      if (el.mcqKbdHint) {
        el.mcqKbdHint.innerHTML = isTf
          ? 'اختصارات: <kbd>T</kbd> صح · <kbd>F</kbd> غلط · <kbd>←</kbd> <kbd>→</kbd> للتنقل'
          : 'اختصارات: <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> للإجابة · <kbd>←</kbd> <kbd>→</kbd> للتنقل';
      }

      el.mcqContainer.innerHTML = buildMcqCardHtml(subj.id, lec, q, currentEntry.origIdx, hasMixedTypes);

      el.prevQBtn.disabled = pos === 0;
      const filterLabel = state.typeFilter === 'tf' ? 'صح وغلط · ' : state.typeFilter === 'mcq' ? 'MCQ · ' : '';
      el.singleCounter.textContent = `${filterLabel}سؤال ${pos + 1} من ${entries.length}`;
      if (pos === entries.length - 1) {
        if (lecHasProblems) {
          el.nextQBtn.textContent = problemsBtnLabel;
          el.nextQBtn.disabled = false;
        } else if (lecIdx < subj.lectures.length - 1) {
          el.nextQBtn.textContent = `انتقل إلى ${lecLabelAr(subj.lectures[lecIdx + 1])} ←`;
          el.nextQBtn.disabled = false;
        } else {
          el.nextQBtn.textContent = 'العودة لاختيار المادة ←';
          el.nextQBtn.disabled = false;
        }
      } else {
        el.nextQBtn.textContent = 'السؤال التالي ←';
        el.nextQBtn.disabled = false;
      }
    } else {
      if (el.mcqKbdHint) {
        el.mcqKbdHint.innerHTML = hasMixedTypes
          ? 'اختصارات: <kbd>A</kbd>–<kbd>D</kbd> أو <kbd>T</kbd>/<kbd>F</kbd> في وضع سؤال بسؤال'
          : 'اختصارات: <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd> <kbd>D</kbd> للإجابة · <kbd>←</kbd> <kbd>→</kbd> للتنقل';
      }

      const filtered = entries.filter(({ q }) => {
        const chosen = ansMap[qKey(lec.number, q.num)];
        if (state.filter === 'unanswered') return !chosen;
        if (state.filter === 'correct') return chosen && chosen === q.answer;
        if (state.filter === 'wrong') return chosen && chosen !== q.answer;
        return true;
      });

      if (filtered.length === 0) {
        el.mcqContainer.innerHTML = `<div class="empty-state">لا توجد أسئلة مطابقة لهذا الفلتر حالياً.</div>`;
      } else {
        const footerBtnLabel = lecHasProblems
          ? problemsBtnLabel
          : lecIdx < subj.lectures.length - 1
            ? `انتقل إلى ${lecLabelAr(subj.lectures[lecIdx + 1])}: ${subj.lectures[lecIdx + 1].titleAr} ←`
            : 'العودة لاختيار المادة ←';
        el.mcqContainer.innerHTML =
          filtered.map(({ q, origIdx }) => buildMcqCardHtml(subj.id, lec, q, origIdx, hasMixedTypes)).join('') +
          `<div class="single-nav-bar" style="justify-content:center;">
            <button id="allModeGoNextBtn" class="btn-primary" type="button">${escapeHtml(footerBtnLabel)}</button>
          </div>`;
      }
    }
  }

  // Build authentic handwritten notebook worked-example sheet (Pattern Recognition & future math subjects)
  function buildNotebookExampleHtml(prob, idx, subjectId, lecNum) {
    const blocksList = [];
    if (prob.dataBlock) blocksList.push(prob.dataBlock);
    if (Array.isArray(prob.dataBlocks)) {
      prob.dataBlocks.forEach((b) => {
        if (b) blocksList.push(b);
      });
    }
    const dataBlocksHtml = blocksList.map(buildDataBlockHtml).join('');

    const formulasHtml = Array.isArray(prob.formulas) && prob.formulas.length
      ? `
        <div class="nb-section nb-formula-section">
          <div class="nb-sec-head">
            <span class="nb-sec-badge">القانون المستخدم في الامتحان</span>
            <span class="nb-sec-en" dir="ltr">Exam Formula${prob.formulas.length > 1 ? 's' : ''}</span>
          </div>
          <div class="nb-formulas-stack">
            ${prob.formulas
              .map(
                (f) => `
                  <div class="nb-formula-item">
                    ${f.labelEn ? `<div class="nb-formula-label" dir="ltr">${escapeHtml(f.labelEn)}</div>` : ''}
                    ${renderMathBlock(f.math || f.formula || '', f.latex || '', true)}
                    ${f.noteAr ? `<div class="nb-formula-note">${formatArabicText(f.noteAr)}</div>` : ''}
                  </div>
                `
              )
              .join('')}
          </div>
        </div>
      `
      : '';

    const stepsHtml = Array.isArray(prob.examSteps) && prob.examSteps.length
      ? prob.examSteps
          .map(
            (st, sIdx) => `
              <div class="nb-exam-step">
                <div class="nb-step-head" dir="ltr">
                  <span class="nb-step-num">${sIdx + 1})</span>
                  ${st.titleEn ? `<span class="nb-step-title">${escapeHtml(st.titleEn)}</span>` : ''}
                </div>
                ${st.textEn ? `<p class="nb-step-text" dir="ltr">${formatRichInlineMath(st.textEn)}</p>` : ''}
                ${st.math || st.latex ? renderMathBlock(st.math || '', st.latex || '', true) : ''}
                ${st.table ? buildDataBlockHtml(st.table) : ''}
                ${st.code ? buildDataBlockHtml({ type: 'code', content: st.code }) : ''}
              </div>
            `
          )
          .join('')
      : '';

    const finalAnswerHtml = (prob.finalAnswerLatex || prob.finalAnswerEn)
      ? `
        <div class="nb-final-answer">
          <div class="nb-final-head">
            <span class="nb-final-tag">الإجابة النهائية في ورقة الامتحان</span>
            <span class="nb-final-en" dir="ltr">Final Answer</span>
          </div>
          ${
            prob.finalAnswerLatex
              ? renderMathBlock(prob.finalAnswerEn || '', prob.finalAnswerLatex, true)
              : `<div class="nb-final-text" dir="ltr">${formatRichInlineMath(prob.finalAnswerEn)}</div>`
          }
          ${prob.finalAnswerAr ? `<p class="nb-final-ar">${formatArabicText(prob.finalAnswerAr)}</p>` : ''}
        </div>
      `
      : '';

    const exp = prob.explanationAr || {};
    const expStepsHtml = Array.isArray(exp.steps) && exp.steps.length
      ? `<ol class="nb-explain-list">${exp.steps.map((line) => `<li>${formatArabicText(line)}</li>`).join('')}</ol>`
      : '';
    const expTipHtml = exp.examTip
      ? `<div class="nb-exam-tip"><strong>تنبيه مهم للامتحان:</strong> ${formatArabicText(exp.examTip)}</div>`
      : '';
    const hasExplain = Boolean(exp.overview || expStepsHtml || expTipHtml || typeof exp === 'string');
    const probExplainKey = `${subjectId || state.subjectId || 'subj'}-${lecNum || ''}-${prob.id}`;
    const isExplainOpen = Boolean(state.openProblemExplains[probExplainKey]);
    const bookSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    const explainBlockHtml = hasExplain
      ? `
        <div class="nb-explain-wrap">
          <button
            class="nb-explain-toggle-btn ${isExplainOpen ? 'open' : ''}"
            data-prob-explain-key="${escapeHtml(probExplainKey)}"
            data-prob-label="${escapeHtml(`${prob.id} — ${prob.titleAr || prob.titleEn || ''}`)}"
            type="button"
            aria-expanded="${isExplainOpen}"
          >
            ${bookSvg}
            <span class="nb-explain-btn-text">${isExplainOpen ? 'إخفاء الشرح بالتفصيل' : 'عرض الشرح بالتفصيل إزاي اتحلت'}</span>
          </button>
          <div class="nb-explain-sheet ${isExplainOpen ? '' : 'hidden'}">
            <div class="nb-explain-head">
              <span class="nb-explain-title">شرح بالتفصيل إزاي اتحلت (خطوة بخطوة)</span>
            </div>
            ${typeof exp === 'string' ? `<p class="nb-explain-overview">${formatArabicText(exp)}</p>` : ''}
            ${exp.overview ? `<p class="nb-explain-overview">${formatArabicText(exp.overview)}</p>` : ''}
            ${expStepsHtml}
            ${expTipHtml}
          </div>
        </div>
      `
      : '';

    return `
      <article class="nb-sheet" id="problem-${escapeHtml(prob.id)}">
        <div class="nb-sheet-margin" aria-hidden="true"></div>
        <div class="nb-sheet-content">
          <header class="nb-sheet-header">
            <div class="nb-sheet-meta-row">
              <div class="nb-sheet-meta-pills">
                <span class="nb-page-tag">مثال / مسألة ${escapeHtml(prob.id)}</span>
                ${prob.slideRef ? `<span class="nb-slide-ref" dir="ltr">${escapeHtml(prob.slideRef)}</span>` : ''}
              </div>
              <button class="copy-card-btn" data-copy-prob-id="${escapeHtml(prob.id)}" type="button" title="نسخ المسألة والحل بشكل منظم">
                ${COPY_ICON_SVG}
                <span>نسخ المسألة</span>
              </button>
            </div>
            <h4 class="nb-title-en" dir="ltr">${escapeHtml(prob.titleEn || '')}</h4>
            ${prob.titleAr ? `<div class="nb-title-ar">${escapeHtml(prob.titleAr)}</div>` : ''}
          </header>

          <div class="nb-section nb-given-section">
            <div class="nb-sec-head">
              <span class="nb-sec-badge">نص المسألة والمعطيات</span>
              <span class="nb-sec-en" dir="ltr">Problem Statement &amp; Given</span>
            </div>
            ${prob.givenEn ? `<p class="nb-given-en" dir="ltr">${formatRichInlineMath(prob.givenEn)}</p>` : ''}
            ${dataBlocksHtml}
            ${prob.requiredEn ? `<div class="nb-required-line" dir="ltr"><strong>Required:</strong> ${formatRichInlineMath(prob.requiredEn)}</div>` : ''}
          </div>

          ${formulasHtml}

          <div class="nb-section nb-solution-section">
            <div class="nb-sec-head">
              <span class="nb-sec-badge">الحل النموذجي للامتحان</span>
              <span class="nb-sec-en" dir="ltr">Exam-Ready Solution</span>
            </div>
            <div class="nb-steps-list">${stepsHtml}</div>
            ${finalAnswerHtml}
          </div>

          ${explainBlockHtml}
        </div>
      </article>
    `;
  }

  // Render Problems & Notebook Worked Examples Section (supports CP legacy schema & Notebook schema)
  function renderProblemsSection() {
    const subj = currentSubject();
    const lec = currentLecture();
    const s = getLectureStats(subj.id, lec);
    const lecIdx = state.lectureIndex[subj.id];
    const probs = Array.isArray(lec.problems) ? lec.problems : [];
    const isNotebookMode = Boolean(subj.problemsTabTitleAr) || probs.some((p) => p && (p.kind === 'notebook' || Array.isArray(p.examSteps)));

    if (el.problemsIntroTitle) {
      el.problemsIntroTitle.textContent = isNotebookMode
        ? `${lecLabelAr(lec)} — كل المسائل والأمثلة المحلولة بالكشكول (${probs.length})`
        : 'مسائل المحاضرة — الحل المباشر والشرح المفصل بالعربي';
    }

    if (isNotebookMode) {
      el.problemsIntroDesc.textContent =
        `كل المسائل والأمثلة الموجودة في سلايدز ${lecLabelAr(lec)} بنفس أرقام المحاضرة بالضبط — مكتوبة بنمط الكشكول: المعطيات، القانون اللي هتكتبه في الامتحان، الحل النموذجي خطوة بخطوة، وتحت كل مثال زرار لعرض الشرح التفصيلي بالعربي إزاي اتحل.`;
    } else if (s.answered === s.total && s.total > 0) {
      el.problemsIntroDesc.textContent = `أنهيت أسئلة الاختيار في ${lecLabelAr(lec)} بنتيجة ${s.correct} / ${s.total} — إليك الـ ${probs.length} مسائل بالحل النموذجي المباشر، وتحته الشرح المفصل بالعربي لكل نقطة.`;
    } else {
      el.problemsIntroDesc.textContent = `مسائل ${lecLabelAr(lec)} (${probs.length} مسائل): كل مسألة بنصها الكامل، وتحتها الحل المباشر على طول، ووراه الشرح بالعربي بالتفصيل.`;
    }

    if (el.problemsOpenPdfBtn) {
      const pdfMatchIdx = subj.hasPdfs ? findLecturePdfIndex(subj.id, lec) : -1;
      if (pdfMatchIdx >= 0) {
        el.problemsOpenPdfBtn.classList.remove('hidden');
        el.problemsOpenPdfBtn.dataset.pdfIdx = String(pdfMatchIdx);
        el.problemsOpenPdfBtn.textContent = `📄 فتح PDF ${lecLabelAr(lec)}`;
      } else {
        el.problemsOpenPdfBtn.classList.add('hidden');
      }
    }

    if (el.problemsQuickNav) {
      if (probs.length >= 2) {
        el.problemsQuickNav.classList.remove('hidden');
        el.problemsQuickNav.innerHTML = probs
          .map(
            (prob) =>
              `<button class="chip-btn nb-jump-btn" data-prob-jump="${escapeHtml(prob.id)}" type="button">${escapeHtml(prob.id)} · ${escapeHtml(prob.shortLabelAr || prob.titleAr || prob.titleEn || '')}</button>`
          )
          .join('');
      } else {
        el.problemsQuickNav.classList.add('hidden');
        el.problemsQuickNav.innerHTML = '';
      }
    }

    el.problemsContainer.classList.toggle('is-notebook-stack', isNotebookMode);
    el.problemsContainer.innerHTML = probs
      .map((prob, idx) => {
        if (prob && (prob.kind === 'notebook' || Array.isArray(prob.examSteps))) {
          return buildNotebookExampleHtml(prob, idx, subj.id, lec.number);
        }
        const statementPartsHtml = (prob.parts || [])
          .map((p) => `<li><span class="part-letter">${escapeHtml(p.label)}.</span>${formatRichInlineMath(p.questionEn)}</li>`)
          .join('');
        const directSolutionsHtml = (prob.parts || [])
          .map((p) => `<div class="direct-sol-item"><span class="sol-label">${escapeHtml(p.label)}.</span>${formatRichInlineMath(p.directSolutionEn)}</div>`)
          .join('');
        const arabicExplainPartsHtml = (prob.parts || [])
          .map(
            (p) => `
              <div class="ar-part-item">
                <div class="ar-part-head">
                  <span class="ar-part-badge">${escapeHtml(p.label)}</span>
                  <span>شرح المطلوب (${escapeHtml(p.label)})</span>
                </div>
                <p class="ar-part-text">${formatArabicText(p.explanationAr)}</p>
              </div>
            `
          )
          .join('');

        return `
          <article class="problem-card" id="problem-${escapeHtml(prob.id)}">
            <div class="problem-header">
              <div class="problem-header-top-row">
                <div class="problem-title-ar">مسألة ${escapeHtml(prob.id)} · ${escapeHtml(prob.titleAr)}</div>
                <button class="copy-card-btn" data-copy-prob-id="${escapeHtml(prob.id)}" type="button" title="نسخ المسألة والحل بشكل منظم">
                  ${COPY_ICON_SVG}
                  <span>نسخ المسألة</span>
                </button>
              </div>
              <div class="problem-header-en">
                <span class="problem-id-pill">Problem ${escapeHtml(prob.id)}</span>
                <h4 class="problem-title-en">${escapeHtml(prob.titleEn)}</h4>
              </div>
            </div>
            <div class="problem-body">
              <div class="problem-statement">
                <span class="block-tag-ar tag-problem">نص المسألة</span>
                <p>${escapeHtml(prob.introEn)}</p>
                ${buildDataBlockHtml(prob.dataBlock)}
                ${prob.postIntroEn ? `<p>${escapeHtml(prob.postIntroEn)}</p>` : ''}
                <ol class="problem-parts-list">${statementPartsHtml}</ol>
              </div>
              <div class="direct-solution-box">
                <div class="direct-solution-title"><span>✓ الحل النموذجي مباشرة</span></div>
                <div class="direct-sol-list">${directSolutionsHtml}</div>
                ${prob.quickSummaryEn ? `<div class="quick-summary-bar">Summary: ${escapeHtml(prob.quickSummaryEn)}</div>` : ''}
              </div>
              <div class="ar-explain-problem-box">
                <h5 class="ar-explain-problem-title">الشرح المفصل بالعربي (خطوة بخطوة وراء الحل)</h5>
                <div class="ar-part-list">${arabicExplainPartsHtml}</div>
                ${prob.overallTakeawayAr ? `<div class="ar-takeaway"><span>الخلاصة المهمة للامتحان</span>${formatArabicText(prob.overallTakeawayAr)}</div>` : ''}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    el.prevLectureBtn.disabled = lecIdx === 0;
    el.nextLectureBtn.disabled = lecIdx === subj.lectures.length - 1;
    el.prevLectureBtn.textContent = lecIdx > 0 ? `→ ${lecLabelAr(subj.lectures[lecIdx - 1])}` : '→ المحاضرة السابقة';
    el.nextLectureBtn.textContent =
      lecIdx < subj.lectures.length - 1
        ? `${lecLabelAr(subj.lectures[lecIdx + 1])}: ${subj.lectures[lecIdx + 1].titleAr} ←`
        : 'نهاية محاضرات المادة ✓';
  }

  // =========================================================================
  // All-in-One Formulas Notebook Cheat Sheet (Auto-aggregated per subject)
  // =========================================================================
  let lastRenderedFormulaGroups = [];

  function getSubjectFormulaGroups(subj) {
    if (!subj) return [];
    const lecIndexByNum = {};
    (subj.lectures || []).forEach((lec, idx) => {
      lecIndexByNum[String(lec.number)] = idx;
    });

    if (window.SUBJECT_FORMULAS && Array.isArray(window.SUBJECT_FORMULAS[subj.id])) {
      return window.SUBJECT_FORMULAS[subj.id].map((g) => ({
        lectureNum: g.lectureNum,
        lectureIdx: lecIndexByNum[String(g.lectureNum)] ?? 0,
        lectureBadgeAr: g.lectureBadgeAr || `المحاضرة ${g.lectureNum}`,
        lectureTitleAr: g.lectureTitleAr || '',
        lectureTitleEn: g.lectureTitleEn || '',
        formulas: Array.isArray(g.formulas) ? g.formulas : []
      })).filter((g) => g.formulas.length > 0);
    }

    const groups = [];
    (subj.lectures || []).forEach((lec, lecIdx) => {
      const seen = new Set();
      const items = [];
      (lec.problems || []).forEach((prob) => {
        if (!prob || !Array.isArray(prob.formulas)) return;
        prob.formulas.forEach((f) => {
          if (!f) return;
          const normKey = String(f.latex || f.math || f.formula || '').replace(/\s+/g, '').toLowerCase();
          if (!normKey || seen.has(normKey)) return;
          seen.add(normKey);
          items.push({
            labelEn: f.labelEn || prob.titleEn || '',
            math: f.math || f.formula || '',
            latex: f.latex || '',
            noteAr: f.noteAr || '',
            problemId: prob.id || '',
            slideRef: prob.slideRef || ''
          });
        });
      });
      if (items.length > 0) {
        groups.push({
          lectureNum: lec.number,
          lectureIdx: lecIdx,
          lectureBadgeAr: lecLabelAr(lec),
          lectureTitleAr: lec.titleAr || '',
          lectureTitleEn: lec.titleEn || '',
          formulas: items
        });
      }
    });
    return groups;
  }

  function renderFormulasSection() {
    const subj = currentSubject();
    if (!subj || !el.formulasSection || !el.formulasContainer) return;

    // Lazy-load KaTeX automatically on demand (keeps CP startup fast while rendering crisp KaTeX equations!)
    if (typeof window.katex === 'undefined') {
      ensureKatex().then((ok) => {
        if (ok && state.subjectId === subj.id && state.activeTab === 'formulas') {
          renderFormulasSection();
        }
      });
    }

    const allGroups = getSubjectFormulaGroups(subj);
    const totalFormulas = allGroups.reduce((acc, g) => acc + g.formulas.length, 0);

    if (state.formulasFilter !== 'all' && !allGroups.some((g) => String(g.lectureNum) === state.formulasFilter)) {
      state.formulasFilter = 'all';
    }

    if (el.formulasIntroTitle) {
      el.formulasIntroTitle.textContent = `ملخص قوانين ${subj.shortLabelAr || subj.titleAr} (${totalFormulas} قانون)`;
    }
    if (el.formulasIntroDesc) {
      el.formulasIntroDesc.textContent = `كل القوانين الأساسية المجمعة من ${allGroups.length} محاضرات في صفحة واحدة بنمط الكشكول — اضغط على أي قانون لنسخه أو انتقل مباشرة لمثال تطبيقي عليه.`;
    }

    if (el.formulasLecFilter) {
      if (allGroups.length > 1) {
        el.formulasLecFilter.classList.remove('hidden');
        el.formulasLecFilter.innerHTML =
          `<button class="chip-btn ${state.formulasFilter === 'all' ? 'active' : ''}" data-ffilter="all" type="button">كل المحاضرات (${totalFormulas})</button>` +
          allGroups
            .map(
              (g) =>
                `<button class="chip-btn ${state.formulasFilter === String(g.lectureNum) ? 'active' : ''}" data-ffilter="${escapeHtml(String(g.lectureNum))}" type="button">${escapeHtml(g.lectureBadgeAr)} (${g.formulas.length})</button>`
            )
            .join('');
      } else {
        el.formulasLecFilter.classList.add('hidden');
        el.formulasLecFilter.innerHTML = '';
      }
    }

    const visibleGroups = state.formulasFilter === 'all'
      ? allGroups
      : allGroups.filter((g) => String(g.lectureNum) === state.formulasFilter);
    lastRenderedFormulaGroups = visibleGroups;

    if (!visibleGroups.length) {
      el.formulasContainer.innerHTML = '<div class="empty-state">لا توجد قوانين مجمّعة متاحة لهذه المادة حالياً.</div>';
      return;
    }

    el.formulasContainer.innerHTML = visibleGroups
      .map((g, gIdx) => {
        const itemsHtml = g.formulas
          .map((f, fIdx) => `
            <div class="formula-cheat-item">
              <div class="formula-cheat-top">
                <div class="formula-cheat-head">
                  <span class="formula-cheat-num">${fIdx + 1}</span>
                  <div class="formula-cheat-titles">
                    ${f.labelEn ? `<div class="formula-cheat-label" dir="ltr">${escapeHtml(f.labelEn)}</div>` : ''}
                    ${f.slideRef ? `<span class="formula-cheat-slide" dir="ltr">${escapeHtml(f.slideRef)}</span>` : ''}
                  </div>
                </div>
                <div class="formula-cheat-actions">
                  ${
                    f.problemId
                      ? `<button class="formula-jump-btn" data-jump-lec-idx="${g.lectureIdx}" data-jump-prob-id="${escapeHtml(f.problemId)}" type="button" title="افتح المثال التطبيقي على هذا القانون">مثال ${escapeHtml(f.problemId)} ←</button>`
                      : ''
                  }
                  <button class="copy-card-btn" data-copy-formula-g="${gIdx}" data-copy-formula-i="${fIdx}" type="button" title="نسخ القانون بشكل منظم">
                    ${COPY_ICON_SVG}
                    <span>نسخ</span>
                  </button>
                </div>
              </div>
              <div class="formula-cheat-math">
                ${renderMathBlock(f.math || f.formula || '', f.latex || '', true)}
              </div>
              ${f.noteAr ? `<div class="formula-cheat-note">${formatArabicText(f.noteAr)}</div>` : ''}
            </div>
          `)
          .join('');

        return `
          <article class="nb-sheet formulas-lec-sheet" id="formulas-lec-${escapeHtml(String(g.lectureNum))}">
            <div class="nb-sheet-margin" aria-hidden="true"></div>
            <div class="nb-sheet-content">
              <header class="nb-sheet-header formulas-lec-head">
                <div class="nb-sheet-meta-row">
                  <div class="nb-sheet-meta-pills">
                    <span class="nb-page-tag">${escapeHtml(g.lectureBadgeAr)}</span>
                    <span class="nb-slide-ref">${g.formulas.length} قوانين</span>
                  </div>
                </div>
                ${g.lectureTitleEn ? `<h4 class="nb-title-en" dir="ltr">${escapeHtml(g.lectureTitleEn)}</h4>` : ''}
                ${g.lectureTitleAr ? `<div class="nb-title-ar">${escapeHtml(g.lectureTitleAr)}</div>` : ''}
              </header>
              <div class="formulas-cheat-list">${itemsHtml}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function jumpToFormulaExample(lecIdx, probId) {
    const subj = currentSubject();
    if (!subj || !subj.lectures[lecIdx]) return;
    state.lectureIndex[subj.id] = lecIdx;
    state.activeTab = 'problems';
    saveState(subj.id);
    closeSidebar(true);
    if (typeof window.__closeDesktopSidebarPeek === 'function') window.__closeDesktopSidebarPeek();
    if (typeof window.__revealTopbarNow === 'function') window.__revealTopbarNow();
    renderAll();
    saveLastStudy();
    pushNavHistory();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    setTimeout(() => {
      const target = document.getElementById(`problem-${probId}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function renderAll() {
    if (!state.subjectId) {
      renderHome();
      return;
    }
    const subj = currentSubject();
    if (!subj) {
      renderHome();
      return;
    }
    document.body.classList.add('in-subject');
    const mode = getSubjectMode(subj.id);

    if (subj.hasHub && mode === 'hub') {
      renderSubjectHub();
      return;
    }
    if (subj.hasPdfs && mode === 'pdfs') {
      renderPdfsScreen();
      return;
    }
    if (subj.hasSheet && mode === 'sheet') {
      renderSheetScreen();
      return;
    }
    if (subj.hasMidterm && mode === 'midterm') {
      renderMidtermScreen();
      return;
    }
    if (subj.hasFinalExam && mode === 'finalExam') {
      renderFinalExamScreen();
      return;
    }
    if ((subj.hasPractice && mode === 'practice') || (subj.hasMock && mode === 'mock')) {
      renderDlStudioScreen(mode);
      return;
    }

    unloadPdfIframe();
    if (typeof window.unmountDlStudioScreen === 'function') window.unmountDlStudioScreen();
    if (typeof window.unmountFinalExamScreen === 'function') window.unmountFinalExamScreen();
    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    if (el.dlStudioScreen) el.dlStudioScreen.classList.add('hidden');
    if (el.midtermScreen) el.midtermScreen.classList.add('hidden');
    if (el.finalExamScreen) el.finalExamScreen.classList.add('hidden');
    el.workspaceLayout.classList.remove('hidden');
    el.menuToggle.classList.remove('hidden');
    if (el.desktopSidebarToggleBtn) el.desktopSidebarToggleBtn.classList.remove('hidden');
    if (typeof window.__syncDesktopSidebarNow === 'function') window.__syncDesktopSidebarNow();
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.remove('hidden');

    if (subj.hasPdfs) {
      el.pdfsModeToggleBtn.classList.remove('hidden');
      el.pdfsModeToggleBtn.textContent = '📄 المحاضرات PDF';
      el.sidebarPdfsBtn.classList.remove('hidden');
    } else {
      el.pdfsModeToggleBtn.classList.add('hidden');
      el.sidebarPdfsBtn.classList.add('hidden');
    }

    if (subj.hasSheet) {
      el.ailabModeToggleBtn.classList.remove('hidden');
      el.ailabModeToggleBtn.textContent = subj.sheetBtnAr || '📝 الشيت الأول المحلول';
      el.sidebarAilabSheetBtn.classList.remove('hidden');
      el.sidebarAilabSheetBtn.textContent = subj.sheetSidebarBtnAr || '📝 فتح الشيت الأول المحلول';
    } else {
      el.ailabModeToggleBtn.classList.add('hidden');
      el.sidebarAilabSheetBtn.classList.add('hidden');
    }

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = subj.subtitleAr;

    if (!subj.loaded || !subj.lectures.length) {
      el.lectureKicker.textContent = subj.badge || '';
      el.lectureTitleEn.textContent = subj.titleEn || '';
      el.lectureTitleAr.textContent = 'جاري تجهيز المحاضرات...';
      el.summarySection.classList.add('hidden');
      el.problemsSection.classList.add('hidden');
      if (el.formulasSection) el.formulasSection.classList.add('hidden');
      el.mcqSection.classList.remove('hidden');
      el.questionMap.innerHTML = '';
      el.singleNavBar.classList.add('hidden');
      el.lectureDoneBanner.classList.add('hidden');
      el.mcqContainer.innerHTML = `
        <div class="subject-loading-card">
          <div class="subject-loading-spinner" aria-hidden="true"></div>
          <p class="subject-loading-title">جاري تجهيز محاضرات ${escapeHtml(subj.shortLabelAr || subj.titleAr)}...</p>
          <p class="subject-loading-sub">تحميل سريع لمرة واحدة فقط</p>
        </div>
      `;
      const seq = ++navSeq;
      ensureSubjectLoaded(subj.id)
        .then(() => {
          const m = getSubjectMode(subj.id);
          if (seq !== navSeq || state.subjectId !== subj.id || (m !== 'curriculum' && m !== 'summaryOnly')) return;
          const lec = currentLecture();
          if (lec && lec.mcqs) {
            if (state.pendingResumeQIdx !== null) {
              state.currentQuestionIndex = Math.max(0, Math.min(state.pendingResumeQIdx, Math.max(0, lec.mcqs.length - 1)));
              state.pendingResumeQIdx = null;
            } else {
              const ansMap = state.answers[subj.id] || {};
              const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
              state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
            }
          }
          renderAll();
          saveLastStudy();
          emitViewTracking();
        })
        .catch(() => {
          if (seq === navSeq) {
            el.mcqContainer.innerHTML = '<div class="empty-state">تعذر تحميل بيانات المحاضرات. تأكد من الاتصال بالإنترنت وأعد المحاولة.</div>';
          }
        });
      return;
    }

    renderSidebar();
    renderLectureHeader();
    const curMode = getSubjectMode(subj.id);
    if (curMode === 'summaryOnly' && subj.hasSummary) {
      state.activeTab = 'summary';
      renderSummarySection();
    } else if (state.activeTab === 'summary' && subj.hasSummary && !subj.separateSummaryAndQuiz) {
      renderSummarySection();
    } else if (state.activeTab === 'problems' && subj.hasProblems) {
      renderProblemsSection();
    } else if (state.activeTab === 'formulas' && subj.hasProblems) {
      renderFormulasSection();
    } else {
      state.activeTab = 'mcq';
      renderMcqSection();
    }
  }

  // Deduplicated view tracker helper for lecture/section/subject transitions
  let lastTrackedLectureSig = '';
  let lastTrackedSectionSig = '';
  let lastTrackedSubjectSig = '';

  function emitViewTracking() {
    if (typeof window.trackAnalyticsEvent !== 'function') return;
    const ctx = getAnalyticsContextSnapshot();
    if (!ctx.subject || ctx.subject === 'home') {
      lastTrackedSubjectSig = '';
      return;
    }

    if (ctx.subject !== lastTrackedSubjectSig) {
      lastTrackedSubjectSig = ctx.subject;
      const subjObj = SUBJECTS[ctx.subject];
      window.trackAnalyticsEvent('subject_open', {
        subject: ctx.subject,
        lectureNum: '',
        lectureLabel: '',
        section: ctx.section || 'hub',
        itemKey: `subj-${ctx.subject}`,
        itemLabel: subjObj ? (subjObj.titleAr || subjObj.titleEn || ctx.subject) : ctx.subject
      });
    }

    if (ctx.section && ['summary', 'mcq', 'problems', 'formulas', 'sheet', 'midterm', 'finalExam', 'pdfs', 'practice', 'mock'].includes(ctx.section)) {
      const secSig = `${ctx.subject}|${ctx.section}|${ctx.lectureNum}`;
      if (secSig !== lastTrackedSectionSig) {
        lastTrackedSectionSig = secSig;
        window.trackAnalyticsEvent('section_view', {
          subject: ctx.subject,
          lectureNum: ctx.lectureNum,
          lectureLabel: ctx.lectureLabel,
          section: ctx.section,
          itemKey: `${ctx.subject}-${ctx.section}`,
          itemLabel: ctx.lectureLabel || ctx.section
        });
      }
    }

    if (ctx.lectureNum && ['summary', 'mcq', 'problems'].includes(ctx.section)) {
      const lecSig = `${ctx.subject}|${ctx.lectureNum}`;
      if (lecSig !== lastTrackedLectureSig) {
        lastTrackedLectureSig = lecSig;
        window.trackAnalyticsEvent('lecture_view', {
          subject: ctx.subject,
          lectureNum: ctx.lectureNum,
          lectureLabel: ctx.lectureLabel,
          section: ctx.section,
          itemKey: `${ctx.subject}-L${ctx.lectureNum}`,
          itemLabel: ctx.lectureLabel
        });
      }
    }
  }

  // =========================================================================
  // Browser History API + Refresh-Proof URL Hash / Session Route Persistence
  // =========================================================================
  let isRestoringHistory = false;
  const SESSION_ROUTE_KEY = 'mnu_active_route_v1';

  function encodeRouteHash(snap) {
    if (!snap || !snap.subjectId || !SUBJECTS[snap.subjectId]) return '';
    const params = new URLSearchParams();
    params.set('s', snap.subjectId);
    const mode = snap.mode || (SUBJECTS[snap.subjectId].hasHub ? 'hub' : 'curriculum');
    params.set('m', mode);
    if (mode === 'curriculum' || mode === 'summaryOnly') {
      const lIdx = Number(snap.lectureIndex || 0);
      if (lIdx > 0) params.set('l', String(lIdx));
      if (snap.activeTab) params.set('t', snap.activeTab);
      if (mode === 'curriculum' && snap.activeTab === 'mcq' && typeof snap.qIndex === 'number' && snap.qIndex > 0) {
        params.set('q', String(snap.qIndex));
      }
    } else if (mode === 'pdfs' && typeof snap.pdfIndex === 'number' && snap.pdfIndex >= 0) {
      params.set('p', String(snap.pdfIndex));
    }
    return `#${params.toString()}`;
  }

  function parseRouteHash(hashStr) {
    const raw = String(hashStr || '').trim();
    if (!raw || raw === '#' || raw === '#owner-stats') return null;
    try {
      const params = new URLSearchParams(raw.replace(/^#/, ''));
      const sid = params.get('s');
      if (!sid || !SUBJECTS[sid]) return null;
      const subj = SUBJECTS[sid];
      const rawMode = params.get('m') || (subj.hasHub ? 'hub' : 'curriculum');
      const allowedModes = ['hub', 'curriculum', 'summaryOnly', 'pdfs', 'sheet', 'midterm', 'finalExam', 'practice', 'mock'];
      const mode = allowedModes.includes(rawMode) ? rawMode : (subj.hasHub ? 'hub' : 'curriculum');
      const lNum = parseInt(params.get('l') || '0', 10);
      const lectureIndex = Number.isInteger(lNum) && lNum >= 0 ? lNum : 0;
      const rawTab = params.get('t') || subj.defaultTab || 'mcq';
      const activeTab = ['summary', 'mcq', 'problems', 'formulas'].includes(rawTab)
        ? rawTab
        : (subj.defaultTab || 'mcq');
      const qParam = params.get('q');
      const qNum = qParam !== null ? parseInt(qParam, 10) : null;
      const qIndex = qNum !== null && Number.isInteger(qNum) && qNum >= 0 ? qNum : null;
      const pParam = params.get('p');
      const pNum = pParam !== null ? parseInt(pParam, 10) : null;
      const pdfIndex = mode === 'pdfs' && pNum !== null && Number.isInteger(pNum) && pNum >= 0 ? pNum : null;
      return {
        mnuAppNav: true,
        subjectId: sid,
        mode,
        lectureIndex,
        activeTab,
        qIndex,
        pdfIndex
      };
    } catch (_) {
      return null;
    }
  }

  function saveSessionRoute(snap) {
    try {
      if (!snap || !snap.subjectId) {
        sessionStorage.removeItem(SESSION_ROUTE_KEY);
      } else {
        sessionStorage.setItem(SESSION_ROUTE_KEY, JSON.stringify(snap));
      }
    } catch (_) {}
  }

  function loadSessionRoute() {
    try {
      const raw = sessionStorage.getItem(SESSION_ROUTE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.subjectId && SUBJECTS[parsed.subjectId]) {
        return { ...parsed, mnuAppNav: true };
      }
    } catch (_) {}
    return null;
  }

  function getNavUrl(preserveOwnerHash, snapOverride) {
    const base = window.location.pathname + window.location.search;
    if (preserveOwnerHash && window.location.hash === '#owner-stats') {
      return base + '#owner-stats';
    }
    const hash = encodeRouteHash(snapOverride || buildHistorySnapshot());
    return base + hash;
  }

  function buildHistorySnapshot() {
    const sid = state.subjectId && SUBJECTS[state.subjectId] ? state.subjectId : null;
    if (!sid) {
      return {
        mnuAppNav: true,
        subjectId: null,
        mode: null,
        lectureIndex: 0,
        activeTab: 'mcq',
        qIndex: null,
        pdfIndex: null
      };
    }
    const mode = getSubjectMode(sid);
    const activeTab = state.activeTab || SUBJECTS[sid].defaultTab || 'mcq';
    const qIdx = mode === 'curriculum' && activeTab === 'mcq'
      ? Number(state.pendingResumeQIdx !== null ? state.pendingResumeQIdx : (state.currentQuestionIndex || 0))
      : null;
    return {
      mnuAppNav: true,
      subjectId: sid,
      mode,
      lectureIndex: Number(state.lectureIndex[sid] || 0),
      activeTab,
      qIndex: Number.isInteger(qIdx) && qIdx >= 0 ? qIdx : null,
      pdfIndex: mode === 'pdfs' && typeof state.activePdfIndex[sid] === 'number'
        ? state.activePdfIndex[sid]
        : null
    };
  }

  function historySig(snap) {
    if (!snap || typeof snap !== 'object') return '';
    const sid = snap.subjectId || '';
    if (!sid) return 'home';
    const mode = snap.mode || '';
    if (mode === 'hub' || mode === 'sheet' || mode === 'midterm' || mode === 'finalExam' || mode === 'practice' || mode === 'mock') return `${sid}|${mode}`;
    if (mode === 'pdfs') {
      return `${sid}|pdfs|${snap.pdfIndex === null || snap.pdfIndex === undefined ? 'grid' : snap.pdfIndex}`;
    }
    return `${sid}|curriculum|${Number(snap.lectureIndex || 0)}|${snap.activeTab || ''}`;
  }

  function replaceNavHistory(preserveOwnerHash) {
    const snap = buildHistorySnapshot();
    saveSessionRoute(snap);
    try {
      window.history.replaceState(snap, '', getNavUrl(Boolean(preserveOwnerHash), snap));
    } catch (_) {}
  }

  function pushNavHistory() {
    if (isRestoringHistory) return;
    const snap = buildHistorySnapshot();
    saveSessionRoute(snap);
    const url = getNavUrl(false, snap);
    const curr = window.history.state;
    const hasOverlay = Boolean(curr && typeof curr === 'object' && curr.mnuOverlay);
    try {
      if (state.pdfFullscreen && curr && curr.mnuOverlay === 'pdf-fs') {
        if (historySig(snap) === historySig(curr)) return;
        window.history.replaceState(snap, '', url);
        window.history.pushState({ ...snap, mnuOverlay: 'pdf-fs' }, '', url);
        return;
      }
      if (hasOverlay) {
        if (historySig(snap) === historySig(curr)) {
          window.history.back();
          return;
        }
        window.history.replaceState(snap, '', url);
        return;
      }
      if (curr && curr.mnuAppNav && historySig(snap) === historySig(curr)) {
        window.history.replaceState(snap, '', url);
        return;
      }
      window.history.pushState(snap, '', url);
    } catch (_) {}
  }

  function applyHistorySnapshot(snap) {
    isRestoringHistory = true;
    try {
      navSeq++;
      const sid = snap && snap.subjectId && SUBJECTS[snap.subjectId] ? snap.subjectId : null;
      state.subjectId = sid;
      if (sid) {
        const subj = SUBJECTS[sid];
        const mode = snap.mode || (subj.hasHub ? 'hub' : 'curriculum');
        state.subjectMode[sid] = mode;
        const rawIdx = Number(snap.lectureIndex);
        const safeIdx = Number.isInteger(rawIdx) && rawIdx >= 0
          ? (subj.lectures.length ? Math.min(rawIdx, subj.lectures.length - 1) : rawIdx)
          : 0;
        state.lectureIndex[sid] = safeIdx;
        state.activeTab = snap.activeTab || subj.defaultTab || 'mcq';
        const pdfList = getSubjectPdfs(sid);
        const rawPdf = snap.pdfIndex;
        state.activePdfIndex[sid] = (mode === 'pdfs' && typeof rawPdf === 'number' && rawPdf >= 0 && rawPdf < pdfList.length)
          ? rawPdf
          : null;
        state.summaryFilter = 'all';
        state.typeFilter = 'all';
        state.filter = 'all';

        if (mode === 'curriculum' || mode === 'summaryOnly') {
          prefetchSubject(sid);
          if (mode === 'summaryOnly') {
            state.activeTab = 'summary';
          } else if (subj.separateSummaryAndQuiz && state.activeTab === 'summary') {
            state.activeTab = 'mcq';
          }
          const wantedQ = typeof snap.qIndex === 'number' && snap.qIndex >= 0 ? snap.qIndex : null;
          state.pendingResumeQIdx = wantedQ;
          const lec = currentLecture();
          if (lec && Array.isArray(lec.mcqs)) {
            if (wantedQ !== null) {
              state.currentQuestionIndex = Math.max(0, Math.min(wantedQ, Math.max(0, lec.mcqs.length - 1)));
              state.pendingResumeQIdx = null;
            } else {
              const ansMap = state.answers[sid] || {};
              const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
              state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
            }
          }
        } else if (mode === 'sheet') {
          ensureSheetLoaded(sid).catch(() => {});
        } else if (mode === 'midterm') {
          ensureMidtermLoaded(sid).catch(() => {});
        } else if (mode === 'finalExam') {
          ensureFinalExamLoaded(sid).catch(() => {});
        } else if (mode === 'practice' || mode === 'mock') {
          ensureDlStudioLoaded(sid).catch(() => {});
        } else if (mode === 'hub') {
          prefetchSubject(sid);
        }
      } else {
        lastTrackedLectureSig = '';
        lastTrackedSectionSig = '';
      }

      saveSessionRoute(buildHistorySnapshot());
      closeSidebar(true);
      renderAll();
      emitViewTracking();
      if (typeof window.notifyAnalyticsSubjectChange === 'function') {
        window.notifyAnalyticsSubjectChange();
      }
      if (sid && state.subjectMode[sid] === 'pdfs' && state.activePdfIndex[sid] !== null && el.pdfViewerPanel) {
        setTimeout(() => {
          el.pdfViewerPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    } finally {
      isRestoringHistory = false;
    }
  }

  window.getNavHistorySnapshot = buildHistorySnapshot;
  window.navigateToRouteHash = function (hashStr) {
    const snap = parseRouteHash(hashStr);
    if (!snap) return;
    applyHistorySnapshot(snap);
    pushNavHistory();
  };

  // Support direct URL hash navigation (e.g. shared links or address-bar hash switches)
  window.addEventListener('hashchange', () => {
    const rawHash = window.location.hash || '';
    if (rawHash === '#owner-stats') return;
    const snap = parseRouteHash(rawHash);
    if (snap) {
      if (historySig(snap) !== historySig(buildHistorySnapshot())) {
        applyHistorySnapshot(snap);
        replaceNavHistory(false);
      }
    } else if ((!rawHash || rawHash === '#') && state.subjectId) {
      applyHistorySnapshot({ mnuAppNav: true, subjectId: null });
      replaceNavHistory(false);
    }
  });

  window.addEventListener('popstate', (e) => {
    if (window.location.hash === '#owner-stats') return;
    const target = e.state;
    if (target && target.mnuAppNav) {
      if (target.mnuOverlay !== 'pdf-fs' && state.pdfFullscreen) {
        exitPdfFullscreen(true);
      }
      if (target.mnuOverlay !== 'sidebar' && el.sidebar && el.sidebar.classList.contains('open')) {
        closeSidebar(true);
      }
      if (historySig(target) === historySig(buildHistorySnapshot())) {
        return;
      }
      applyHistorySnapshot(target);
      return;
    }
    if (state.pdfFullscreen) {
      exitPdfFullscreen(true);
    }
    if (el.sidebar && el.sidebar.classList.contains('open')) {
      closeSidebar(true);
    }
    const fromHash = parseRouteHash(window.location.hash);
    if (fromHash) {
      if (historySig(fromHash) !== historySig(buildHistorySnapshot())) {
        applyHistorySnapshot(fromHash);
        replaceNavHistory(false);
      }
      return;
    }
    if (state.subjectId !== null) {
      applyHistorySnapshot({
        mnuAppNav: true,
        subjectId: null,
        mode: null,
        lectureIndex: 0,
        activeTab: 'mcq',
        pdfIndex: null
      });
    }
  });

  function enterSubject(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj) return;
    navSeq++;
    state.subjectId = subjectId;
    state.subjectMode[subjectId] = subj.hasHub ? 'hub' : 'curriculum';
    state.activeTab = subj.defaultTab || 'mcq';
    state.summaryFilter = 'all';
    state.typeFilter = 'all';
    state.filter = 'all';
    // Immediately warm up subject scripts & KaTeX in the background while viewing the Hub!
    prefetchSubject(subjectId);
    const lec = currentLecture();
    if (lec) {
      const ansMap = state.answers[subjectId] || {};
      const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
      state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
    }
    closeSidebar(true);
    renderAll();
    pushNavHistory();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setSubjectMode(subjectId, mode) {
    const subj = SUBJECTS[subjectId];
    if (!subj) return;
    if (mode !== 'finalExam' && typeof window.isFinalExamInProgress === 'function' && window.isFinalExamInProgress()) {
      const okLeave = window.confirm('الامتحان الشامل قيد التقدم حالياً. مغادرة الصفحة ستلغي المحاولة الجارية، هل تريد المتابعة؟');
      if (!okLeave) return;
    }
    navSeq++;
    state.subjectId = subjectId;
    state.subjectMode[subjectId] = mode;
    if (mode === 'curriculum' || mode === 'summaryOnly') {
      prefetchSubject(subjectId);
      state.activeTab = mode === 'summaryOnly' ? 'summary' : (subj.separateSummaryAndQuiz ? 'mcq' : (subj.defaultTab || 'mcq'));
      state.summaryFilter = 'all';
      state.typeFilter = 'all';
      state.filter = 'all';
      const lec = currentLecture();
      if (lec && mode === 'curriculum') {
        const ansMap = state.answers[subjectId] || {};
        const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
        state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
      }
    } else if (mode === 'sheet') {
      state.sheetPartFilter = 'all';
      ensureSheetLoaded(subjectId).catch(() => {});
    } else if (mode === 'midterm') {
      ensureMidtermLoaded(subjectId).catch(() => {});
    } else if (mode === 'finalExam') {
      ensureFinalExamLoaded(subjectId).catch(() => {});
    } else if (mode === 'practice' || mode === 'mock') {
      ensureDlStudioLoaded(subjectId).catch(() => {});
    }
    closeSidebar(true);
    if (typeof window.__closeDesktopSidebarPeek === 'function') window.__closeDesktopSidebarPeek();
    if (typeof window.__revealTopbarNow === 'function') window.__revealTopbarNow();
    renderAll();
    saveLastStudy();
    pushNavHistory();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goHome() {
    if (typeof window.isFinalExamInProgress === 'function' && window.isFinalExamInProgress()) {
      const okLeave = window.confirm('الامتحان الشامل قيد التقدم حالياً. مغادرة الصفحة ستلغي المحاولة الجارية، هل تريد المتابعة؟');
      if (!okLeave) return;
    }
    navSeq++;
    state.subjectId = null;
    lastTrackedLectureSig = '';
    lastTrackedSectionSig = '';
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    closeSidebar(true);
    renderAll();
    pushNavHistory();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectLecture(idx, tab) {
    const subj = currentSubject();
    const curMode = getSubjectMode(subj.id);
    state.lectureIndex[subj.id] = idx;
    if (curMode === 'summaryOnly') {
      state.activeTab = 'summary';
    } else if (subj.separateSummaryAndQuiz) {
      state.activeTab = tab && tab !== 'summary' ? tab : 'mcq';
    } else {
      state.activeTab = tab || subj.defaultTab || 'mcq';
    }
    state.summaryFilter = 'all';
    state.typeFilter = 'all';
    state.filter = 'all';
    const lec = currentLecture();
    const ansMap = state.answers[subj.id] || {};
    const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
    state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
    saveState(subj.id);
    closeSidebar(true);
    if (typeof window.__closeDesktopSidebarPeek === 'function') window.__closeDesktopSidebarPeek();
    if (typeof window.__revealTopbarNow === 'function') window.__revealTopbarNow();
    renderAll();
    saveLastStudy();
    pushNavHistory();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(tab) {
    state.activeTab = tab;
    if (tab === 'formulas') state.formulasFilter = 'all';
    renderAll();
    saveLastStudy();
    pushNavHistory();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAfterQuizAction() {
    const subj = currentSubject();
    const lec = currentLecture();
    const lecIdx = state.lectureIndex[subj.id];
    const lecHasProblems = Boolean(subj.hasProblems && lec && Array.isArray(lec.problems) && lec.problems.length > 0);
    if (lecHasProblems) {
      switchTab('problems');
    } else if (lecIdx < subj.lectures.length - 1) {
      selectLecture(lecIdx + 1, subj.defaultTab);
    } else {
      goHome();
    }
  }

  // Surgical single-card DOM patcher (avoids tearing down all 50+ cards on Hint/Explain/Answer click!)
  function patchSingleMcqCard(qNum) {
    const subj = currentSubject();
    const lec = currentLecture();
    if (!subj || !lec) return false;
    const cardEl = document.getElementById(`mcq-card-${qNum}`);
    if (!cardEl) return false;
    const origIdx = lec.mcqs.findIndex((x) => x.num === qNum);
    if (origIdx < 0) return false;
    const s = getLectureStats(subj.id, lec);
    const hasMixedTypes = s.mcq > 0 && s.tf > 0;
    cardEl.outerHTML = buildMcqCardHtml(subj.id, lec, lec.mcqs[origIdx], origIdx, hasMixedTypes);

    // Patch just this question's dot in the question map
    const dot = el.questionMap.querySelector(`.q-dot[data-qidx="${origIdx}"]`);
    if (dot) {
      const q = lec.mcqs[origIdx];
      const chosen = (state.answers[subj.id] || {})[qKey(lec.number, q.num)];
      const isTf = getQuestionType(q) === 'tf';
      let cls = isTf ? 'q-dot is-tf' : 'q-dot';
      if (chosen) cls += chosen === q.answer ? ' correct' : ' wrong';
      if (state.viewMode === 'single' && origIdx === state.currentQuestionIndex) cls += ' current';
      dot.className = cls;
    }
    return true;
  }

  function handleOptionClick(qNum, optionLetter) {
    const subj = currentSubject();
    const lec = currentLecture();
    const key = qKey(lec.number, qNum);
    if (state.answers[subj.id][key]) return;
    state.answers[subj.id][key] = optionLetter;
    saveState(subj.id);
    saveLastStudy();

    const stats = getLectureStats(subj.id, lec);
    if (typeof window.trackAnalyticsEvent === 'function' && lec) {
      const qObj = lec.mcqs.find((x) => x.num === qNum);
      const isCorrect = qObj ? optionLetter === qObj.answer : null;
      const lecLabel = `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}`;
      window.trackAnalyticsEvent('mcq_answer', {
        subject: subj.id,
        lectureNum: String(lec.number),
        lectureLabel: lecLabel,
        section: 'mcq',
        itemKey: `${subj.id}-L${lec.number}-Q${qNum}`,
        itemLabel: qObj ? `Q${qNum}: ${(qObj.questionEn || '').slice(0, 140)}` : `Q${qNum}`,
        isCorrect
      });

      if (stats.answered === stats.total && stats.total > 0) {
        window.trackAnalyticsEvent('lecture_complete', {
          subject: subj.id,
          lectureNum: String(lec.number),
          lectureLabel: lecLabel,
          section: 'mcq',
          itemKey: `${subj.id}-L${lec.number}`,
          itemLabel: lecLabelAr(lec),
          scoreNum: stats.correct,
          scoreTotal: stats.total
        });
      }
    }

    renderSidebar();
    renderLectureHeader();
    const allJustDone = stats.answered === stats.total && stats.total > 0;
    if (!allJustDone && (state.viewMode === 'single' || state.filter === 'all') && patchSingleMcqCard(qNum)) {
      return;
    }
    renderMcqSection();
  }

  // Event Listeners
  el.homeBrandBtn.addEventListener('click', goHome);
  el.switchSubjectBtn.addEventListener('click', goHome);
  el.sidebarSwitchBtn.addEventListener('click', goHome);

  const subjectGridEl = document.getElementById('subjectGrid');
  subjectGridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-enter-subject]') || e.target.closest('[data-subject]');
    if (!btn) return;
    const sid = btn.dataset.enterSubject || btn.dataset.subject;
    if (sid && SUBJECTS[sid]) enterSubject(sid);
  });

  // Zero-latency hover/touch preloading on Home cards
  const triggerCardPrefetch = (e) => {
    const card = e.target.closest('[data-subject]');
    if (card && card.dataset.subject) prefetchSubject(card.dataset.subject);
  };
  subjectGridEl.addEventListener('pointerover', triggerCardPrefetch, { passive: true });
  subjectGridEl.addEventListener('touchstart', triggerCardPrefetch, { passive: true });

  if (el.continueStudyBanner) {
    el.continueStudyBanner.addEventListener('click', (e) => {
      if (e.target.closest('[data-dismiss-continue]')) {
        clearLastStudy();
        renderContinueStudyBanner();
        return;
      }
      if (e.target.closest('[data-resume-study]') || e.target.closest('.continue-study-main')) {
        resumeLastStudy();
      }
    });
    const prefetchResume = () => {
      const sid = el.continueStudyBanner.dataset.resumeSubject;
      if (sid) prefetchSubject(sid);
    };
    el.continueStudyBanner.addEventListener('pointerover', prefetchResume, { passive: true });
    el.continueStudyBanner.addEventListener('touchstart', prefetchResume, { passive: true });
  }

  if (el.subjectHubGrid) {
    el.subjectHubGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-enter-hub-mode]') || e.target.closest('[data-hub-mode]');
      if (!target || !state.subjectId) return;
      const mode = target.dataset.enterHubMode || target.dataset.hubMode;
      if (mode === 'curriculum' || mode === 'summaryOnly' || mode === 'pdfs' || mode === 'sheet' || mode === 'midterm' || mode === 'finalExam' || mode === 'practice' || mode === 'mock') {
        setSubjectMode(state.subjectId, mode);
      }
    });
  }

  if (el.pdfsModeToggleBtn) {
    el.pdfsModeToggleBtn.addEventListener('click', () => {
      if (!state.subjectId) return;
      const curr = getSubjectMode(state.subjectId);
      setSubjectMode(state.subjectId, curr === 'pdfs' ? 'curriculum' : 'pdfs');
    });
  }

  if (el.ailabModeToggleBtn) {
    el.ailabModeToggleBtn.addEventListener('click', () => {
      if (!state.subjectId) return;
      const curr = getSubjectMode(state.subjectId);
      setSubjectMode(state.subjectId, curr === 'sheet' ? 'curriculum' : 'sheet');
    });
  }

  if (el.sidebarPdfsBtn) {
    el.sidebarPdfsBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'pdfs');
    });
  }

  if (el.sidebarAilabSheetBtn) {
    el.sidebarAilabSheetBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'sheet');
    });
  }

  if (el.sheetGoCurriculumBtn) {
    el.sheetGoCurriculumBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'curriculum');
    });
  }

  if (el.sheetGoPdfsBtn) {
    el.sheetGoPdfsBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'pdfs');
    });
  }

  if (el.sheetBackHubBtn) {
    el.sheetBackHubBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'hub');
    });
  }

  if (el.dlStudioSwitchOtherBtn) {
    el.dlStudioSwitchOtherBtn.addEventListener('click', () => {
      if (!state.subjectId) return;
      const curr = getSubjectMode(state.subjectId);
      setSubjectMode(state.subjectId, curr === 'mock' ? 'practice' : 'mock');
    });
  }

  if (el.dlStudioGoCurriculumBtn) {
    el.dlStudioGoCurriculumBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'curriculum');
    });
  }

  if (el.dlStudioGoPdfsBtn) {
    el.dlStudioGoPdfsBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'pdfs');
    });
  }

  if (el.dlStudioBackHubBtn) {
    el.dlStudioBackHubBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'hub');
    });
  }

  if (el.midtermGoCurriculumBtn) {
    el.midtermGoCurriculumBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'curriculum');
    });
  }

  if (el.midtermGoPdfsBtn) {
    el.midtermGoPdfsBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'pdfs');
    });
  }

  if (el.midtermBackHubBtn) {
    el.midtermBackHubBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'hub');
    });
  }

  if (el.finalExamGoCurriculumBtn) {
    el.finalExamGoCurriculumBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'curriculum');
    });
  }

  if (el.finalExamBackHubBtn) {
    el.finalExamBackHubBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'hub');
    });
  }

  if (el.midtermQuickNav) {
    el.midtermQuickNav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-midterm-jump]');
      if (!btn) return;
      el.midtermQuickNav.querySelectorAll('[data-midterm-jump]').forEach((b) => b.classList.toggle('active', b === btn));
      const targetEl = btn.dataset.midtermJump === 'q2' ? el.midtermQ2Section : el.midtermQ1Section;
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (el.midtermResetBtn) {
    el.midtermResetBtn.addEventListener('click', () => {
      const subj = currentSubject();
      if (!subj) return;
      if (!confirm('هل تريد مسح إجاباتك في امتحان الميدتيرم وإعادته من البداية؟')) return;
      state.midtermAnswers[subj.id] = {};
      Object.keys(state.openHints).forEach((k) => {
        if (k.startsWith(`${subj.id}-midterm-`)) delete state.openHints[k];
      });
      Object.keys(state.openExplanations).forEach((k) => {
        if (k.startsWith(`${subj.id}-midterm-`)) delete state.openExplanations[k];
      });
      Object.keys(state.openProblemExplains).forEach((k) => {
        if (k.startsWith(`${subj.id}-midterm-`)) delete state.openProblemExplains[k];
      });
      saveMidtermState(subj.id);
      renderMidtermScreen();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (el.midtermMcqContainer) {
    el.midtermMcqContainer.addEventListener('click', (e) => {
      const subj = currentSubject();
      if (!subj) return;
      const midterm = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subj.id];
      if (!midterm || !Array.isArray(midterm.mcqs)) return;

      const copyQBtn = e.target.closest('[data-copy-qnum]');
      if (copyQBtn) {
        const qNum = Number(copyQBtn.dataset.copyQnum);
        const qObj = midterm.mcqs.find((x) => x.num === qNum);
        if (qObj) {
          const pseudoLec = getMidtermPseudoLecture(midterm);
          const ansMap = state.midtermAnswers[subj.id] || {};
          const isAns = Boolean(ansMap[String(qObj.num)]);
          copyToClipboard(
            formatMcqForCopy(subj, pseudoLec, qObj, {
              answerMap: ansMap,
              answerKey: String(qObj.num),
              hintKey: `${subj.id}-midterm-${qObj.num}`
            }),
            copyQBtn,
            isAns ? '✓ تم نسخ السؤال والإجابة بشكل منظم' : '✓ تم نسخ السؤال والاختيارات بشكل منظم'
          );
          if (typeof window.trackAnalyticsEvent === 'function') {
            window.trackAnalyticsEvent('question_copy', {
              subject: subj.id,
              lectureNum: 'midterm',
              lectureLabel: midterm.titleAr || 'امتحان الميدتيرم المحلول',
              section: 'midterm',
              itemKey: `${subj.id}-midterm-Q${qNum}`,
              itemLabel: `Midterm Q${qNum}`
            });
          }
        }
        return;
      }

      const hintBtn = e.target.closest('.hint-btn');
      if (hintBtn) {
        const hKey = hintBtn.dataset.hintKey;
        const willOpen = !state.openHints[hKey];
        state.openHints[hKey] = willOpen;
        const qNum = Number(String(hKey).split('-').pop());
        if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
          const qObj = midterm.mcqs.find((x) => x.num === qNum);
          window.trackAnalyticsEvent('mcq_hint', {
            subject: subj.id,
            lectureNum: 'midterm',
            lectureLabel: midterm.titleAr || 'امتحان الميدتيرم المحلول',
            section: 'midterm',
            itemKey: `${subj.id}-midterm-Q${qNum}`,
            itemLabel: qObj ? `Midterm Q${qNum}: ${(qObj.questionEn || '').slice(0, 140)}` : `Midterm Q${qNum}`
          });
        }
        if (!patchSingleMidtermCard(qNum)) renderMidtermScreen();
        return;
      }

      const explainBtn = e.target.closest('.explain-toggle-btn');
      if (explainBtn) {
        const eKey = explainBtn.dataset.explainKey;
        const willOpen = !state.openExplanations[eKey];
        state.openExplanations[eKey] = willOpen;
        const qNum = Number(String(eKey).split('-').pop());
        if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
          const qObj = midterm.mcqs.find((x) => x.num === qNum);
          const chosen = (state.midtermAnswers[subj.id] || {})[String(qNum)] || null;
          const isCorrect = qObj && chosen ? chosen === qObj.answer : null;
          window.trackAnalyticsEvent('mcq_explain', {
            subject: subj.id,
            lectureNum: 'midterm',
            lectureLabel: midterm.titleAr || 'امتحان الميدتيرم المحلول',
            section: 'midterm',
            itemKey: `${subj.id}-midterm-Q${qNum}`,
            itemLabel: qObj ? `Midterm Q${qNum}: ${(qObj.questionEn || '').slice(0, 140)}` : `Midterm Q${qNum}`,
            isCorrect
          });
        }
        if (!patchSingleMidtermCard(qNum)) renderMidtermScreen();
        return;
      }

      const btn = e.target.closest('.option-btn');
      if (!btn || btn.disabled) return;
      handleMidtermOptionClick(Number(btn.dataset.qnum), btn.dataset.option);
    });
  }

  if (el.midtermProblemsContainer) {
    el.midtermProblemsContainer.addEventListener('click', (e) => {
      const subj = currentSubject();
      if (!subj) return;
      const midterm = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subj.id];
      if (!midterm || !Array.isArray(midterm.problems)) return;

      const copyProbBtn = e.target.closest('[data-copy-prob-id]');
      if (copyProbBtn) {
        const pid = copyProbBtn.dataset.copyProbId;
        const prob = midterm.problems.find((x) => String(x.id) === String(pid));
        if (prob) {
          const pseudoLec = getMidtermPseudoLecture(midterm);
          copyToClipboard(formatProblemForCopy(subj, pseudoLec, prob), copyProbBtn, '✓ تم نسخ المسألة والحل بشكل منظم');
          if (typeof window.trackAnalyticsEvent === 'function') {
            window.trackAnalyticsEvent('question_copy', {
              subject: subj.id,
              lectureNum: 'midterm',
              lectureLabel: midterm.titleAr || 'امتحان الميدتيرم المحلول',
              section: 'midterm',
              itemKey: `midterm-prob-${pid}`,
              itemLabel: prob.titleAr || prob.titleEn || `مسألة ${pid}`
            });
          }
        }
        return;
      }

      const btn = e.target.closest('.nb-explain-toggle-btn');
      if (!btn) return;
      const key = btn.dataset.probExplainKey;
      const willOpen = !state.openProblemExplains[key];
      state.openProblemExplains[key] = willOpen;
      btn.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      const textSpan = btn.querySelector('.nb-explain-btn-text');
      if (textSpan) {
        textSpan.textContent = willOpen ? 'إخفاء الشرح بالتفصيل' : 'عرض الشرح بالتفصيل إزاي اتحلت';
      }
      const wrap = btn.closest('.nb-explain-wrap');
      const panel = wrap ? wrap.querySelector('.nb-explain-sheet') : null;
      if (panel) panel.classList.toggle('hidden', !willOpen);

      if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
        window.trackAnalyticsEvent('problem_explain', {
          subject: subj.id,
          lectureNum: 'midterm',
          lectureLabel: midterm.titleAr || 'امتحان الميدتيرم المحلول',
          section: 'midterm',
          itemKey: key,
          itemLabel: btn.dataset.probLabel || key
        });
      }
    });
  }

  if (el.pdfsGoCurriculumBtn) {
    el.pdfsGoCurriculumBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'curriculum');
    });
  }

  if (el.pdfsGoSheetBtn) {
    el.pdfsGoSheetBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'sheet');
    });
  }

  if (el.pdfsBackHubBtn) {
    el.pdfsBackHubBtn.addEventListener('click', () => {
      if (state.subjectId) setSubjectMode(state.subjectId, 'hub');
    });
  }

  if (el.summaryOpenPdfBtn) {
    el.summaryOpenPdfBtn.addEventListener('click', () => {
      const idx = Number(el.summaryOpenPdfBtn.dataset.pdfIdx || 0);
      openPdfAt(state.subjectId, idx, true);
    });
  }

  if (el.quizOpenPdfBtn) {
    el.quizOpenPdfBtn.addEventListener('click', () => {
      const idx = Number(el.quizOpenPdfBtn.dataset.pdfIdx || 0);
      openPdfAt(state.subjectId, idx, true);
    });
  }

  if (el.problemsOpenPdfBtn) {
    el.problemsOpenPdfBtn.addEventListener('click', () => {
      const idx = Number(el.problemsOpenPdfBtn.dataset.pdfIdx || 0);
      openPdfAt(state.subjectId, idx, true);
    });
  }

  if (el.problemsQuickNav) {
    el.problemsQuickNav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-prob-jump]');
      if (!btn) return;
      const card = document.getElementById(`problem-${btn.dataset.probJump}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  if (el.problemsContainer) {
    el.problemsContainer.addEventListener('click', (e) => {
      const copyProbBtn = e.target.closest('[data-copy-prob-id]');
      if (copyProbBtn) {
        const subj = currentSubject();
        const lec = currentLecture();
        const pid = copyProbBtn.dataset.copyProbId;
        const prob = lec && Array.isArray(lec.problems) ? lec.problems.find((x) => String(x.id) === String(pid)) : null;
        if (subj && lec && prob) {
          copyToClipboard(formatProblemForCopy(subj, lec, prob), copyProbBtn, '✓ تم نسخ المسألة والحل بشكل منظم');
          if (typeof window.trackAnalyticsEvent === 'function') {
            window.trackAnalyticsEvent('question_copy', {
              subject: subj.id,
              lectureNum: String(lec.number),
              lectureLabel: `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}`,
              section: 'problems',
              itemKey: `prob-${pid}`,
              itemLabel: prob.titleAr || prob.titleEn || `مسألة ${pid}`
            });
          }
        }
        return;
      }
      const btn = e.target.closest('.nb-explain-toggle-btn');
      if (!btn) return;
      const key = btn.dataset.probExplainKey;
      const willOpen = !state.openProblemExplains[key];
      state.openProblemExplains[key] = willOpen;
      btn.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
      const textSpan = btn.querySelector('.nb-explain-btn-text');
      if (textSpan) {
        textSpan.textContent = willOpen ? 'إخفاء الشرح بالتفصيل' : 'عرض الشرح بالتفصيل إزاي اتحلت';
      }
      const wrap = btn.closest('.nb-explain-wrap');
      const panel = wrap ? wrap.querySelector('.nb-explain-sheet') : null;
      if (panel) panel.classList.toggle('hidden', !willOpen);

      if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
        const subj = currentSubject();
        const lec = currentLecture();
        window.trackAnalyticsEvent('problem_explain', {
          subject: subj ? subj.id : (state.subjectId || 'home'),
          lectureNum: lec ? String(lec.number) : '',
          lectureLabel: lec ? `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}` : '',
          section: 'problems',
          itemKey: key,
          itemLabel: btn.dataset.probLabel || key
        });
      }
    });
  }

  if (el.typeFilterGroup) {
    el.typeFilterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tfilter]');
      if (!btn) return;
      state.typeFilter = btn.dataset.tfilter;
      const lec = currentLecture();
      const entries = getFilteredMcqEntries(lec);
      if (entries.length && !entries.some((x) => x.origIdx === state.currentQuestionIndex)) {
        state.currentQuestionIndex = entries[0].origIdx;
      }
      renderMcqSection();
    });
  }

  if (el.pdfsGrid) {
    el.pdfsGrid.addEventListener('click', (e) => {
      const actionLink = e.target.closest('[data-pdf-action]');
      if (actionLink && typeof window.trackAnalyticsEvent === 'function') {
        const list = getSubjectPdfs(state.subjectId);
        const idx = Number(actionLink.dataset.pdfIdx);
        const pdf = list[idx];
        if (pdf) {
          const evType = actionLink.dataset.pdfAction === 'download' ? 'pdf_download' : 'pdf_view';
          window.trackAnalyticsEvent(evType, {
            subject: state.subjectId || 'home',
            lectureNum: pdf.id || String(idx + 1),
            lectureLabel: pdf.labelAr || pdf.badgeEn || '',
            section: 'pdfs',
            itemKey: pdf.file || pdf.id || '',
            itemLabel: `${pdf.badgeEn || ''} — ${pdf.labelAr || pdf.titleEn || ''}`.replace(/^ — /, '')
          });
        }
        return;
      }
      const recBtn = e.target.closest('[data-play-rec-id]');
      if (recBtn) {
        const list = getSubjectRecordings(recBtn.dataset.playRecSubj || state.subjectId);
        const rec = list.find((r) => r.id === recBtn.dataset.playRecId);
        if (rec) playRecording(rec, false);
        return;
      }
      const btn = e.target.closest('[data-open-pdf-idx]');
      if (!btn) return;
      openPdfAt(state.subjectId, Number(btn.dataset.openPdfIdx), true);
    });
  }

  if (el.pdfViewerAudioBtn) {
    el.pdfViewerAudioBtn.addEventListener('click', () => {
      const list = getSubjectRecordings(el.pdfViewerAudioBtn.dataset.recSubj || state.subjectId);
      const rec = list.find((r) => r.id === el.pdfViewerAudioBtn.dataset.recId);
      if (rec) playRecording(rec, false);
    });
  }

  // Persistent Audio Player Controls & Events
  if (el.globalAudioEl) {
    const audio = el.globalAudioEl;
    audio.addEventListener('play', () => {
      const qAudio = document.getElementById('quranAudioEl');
      if (qAudio && !qAudio.paused) {
        try { qAudio.pause(); } catch (_) {}
      }
    });
    audio.addEventListener('playing', () => {
      if (el.audioStatusMsg) el.audioStatusMsg.classList.add('hidden');
      syncAudioPlayerUI();
    });
    audio.addEventListener('pause', () => {
      if (state.activeAudioTrack) saveAudioPosition(state.activeAudioTrack.id, audio.currentTime);
      syncAudioPlayerUI();
    });
    audio.addEventListener('waiting', () => {
      if (el.audioStatusMsg) {
        el.audioStatusMsg.textContent = 'جاري تحميل الصوت...';
        el.audioStatusMsg.classList.remove('hidden');
      }
    });
    audio.addEventListener('timeupdate', () => {
      const dur = audio.duration;
      const cur = audio.currentTime;
      if (el.audioCurrTime) el.audioCurrTime.textContent = formatAudioTime(cur);
      if (el.audioMiniTime) el.audioMiniTime.textContent = formatAudioTime(cur);
      if (Number.isFinite(dur) && dur > 0) {
        if (el.audioDurTime) el.audioDurTime.textContent = formatAudioTime(dur);
        if (el.audioSeekBar && !el.audioSeekBar.matches(':active')) {
          el.audioSeekBar.value = String((cur / dur) * 100);
        }
      }
      const now = Date.now();
      if (state.activeAudioTrack && now - lastSavedAudioPosAt > 5000) {
        lastSavedAudioPosAt = now;
        saveAudioPosition(state.activeAudioTrack.id, cur);
      }
    });
    audio.addEventListener('ended', () => {
      syncAudioPlayerUI();
    });
    audio.addEventListener('error', () => {
      if (el.audioStatusMsg && state.activeAudioTrack) {
        el.audioStatusMsg.textContent = 'تعذر البث المباشر مؤقتاً — اضغط «تحميل» أو «Drive» لتشغيل الملف.';
        el.audioStatusMsg.classList.remove('hidden');
      }
      syncAudioPlayerUI();
    });
  }

  if (el.audioPlayPauseBtn) {
    el.audioPlayPauseBtn.addEventListener('click', () => {
      if (!el.globalAudioEl || !state.activeAudioTrack) return;
      if (el.globalAudioEl.paused) el.globalAudioEl.play().catch(() => {});
      else el.globalAudioEl.pause();
    });
  }
  if (el.audioMiniPlayBtn) {
    el.audioMiniPlayBtn.addEventListener('click', () => {
      if (!el.globalAudioEl || !state.activeAudioTrack) return;
      if (el.globalAudioEl.paused) el.globalAudioEl.play().catch(() => {});
      else el.globalAudioEl.pause();
    });
  }
  if (el.audioBack15Btn) {
    el.audioBack15Btn.addEventListener('click', () => {
      if (el.globalAudioEl) el.globalAudioEl.currentTime = Math.max(0, el.globalAudioEl.currentTime - 15);
    });
  }
  if (el.audioFwd15Btn) {
    el.audioFwd15Btn.addEventListener('click', () => {
      if (el.globalAudioEl) {
        el.globalAudioEl.currentTime = Math.min(el.globalAudioEl.duration || Infinity, el.globalAudioEl.currentTime + 15);
      }
    });
  }
  if (el.audioSpeedBtn) {
    el.audioSpeedBtn.addEventListener('click', () => {
      const idx = AUDIO_SPEEDS.indexOf(state.audioSpeed);
      state.audioSpeed = AUDIO_SPEEDS[(idx + 1) % AUDIO_SPEEDS.length];
      if (el.globalAudioEl) el.globalAudioEl.playbackRate = state.audioSpeed;
      syncAudioPlayerUI();
    });
  }
  if (el.audioSeekBar) {
    el.audioSeekBar.addEventListener('input', () => {
      if (el.globalAudioEl && Number.isFinite(el.globalAudioEl.duration) && el.globalAudioEl.duration > 0) {
        el.globalAudioEl.currentTime = (Number(el.audioSeekBar.value) / 100) * el.globalAudioEl.duration;
      }
    });
  }
  if (el.audioOpenPdfBtn) {
    el.audioOpenPdfBtn.addEventListener('click', () => {
      const rec = state.activeAudioTrack;
      if (!rec) return;
      const pdfIdx = findPdfIndexForRecording(rec);
      if (pdfIdx >= 0) openPdfAt(rec.subjectId, pdfIdx, true);
    });
  }
  if (el.audioCollapseBtn) {
    el.audioCollapseBtn.addEventListener('click', () => {
      state.audioCollapsed = true;
      syncAudioPlayerUI();
    });
  }
  if (el.audioExpandBtn) {
    el.audioExpandBtn.addEventListener('click', () => {
      state.audioCollapsed = false;
      syncAudioPlayerUI();
    });
  }
  if (el.audioCloseBtn) el.audioCloseBtn.addEventListener('click', stopAndCloseAudioPlayer);
  if (el.audioMiniCloseBtn) el.audioMiniCloseBtn.addEventListener('click', stopAndCloseAudioPlayer);

  if (el.pdfOpenTabLink) {
    el.pdfOpenTabLink.addEventListener('click', () => {
      const list = getSubjectPdfs(state.subjectId);
      const idx = state.activePdfIndex[state.subjectId];
      const pdf = typeof idx === 'number' ? list[idx] : null;
      if (pdf && typeof window.trackAnalyticsEvent === 'function') {
        window.trackAnalyticsEvent('pdf_view', {
          subject: state.subjectId || 'home',
          lectureNum: pdf.id || String(idx + 1),
          lectureLabel: pdf.labelAr || pdf.badgeEn || '',
          section: 'pdfs',
          itemKey: pdf.file || pdf.id || '',
          itemLabel: `${pdf.badgeEn || ''} — ${pdf.labelAr || pdf.titleEn || ''}`.replace(/^ — /, '')
        });
      }
    });
  }

  if (el.pdfDownloadLink) {
    el.pdfDownloadLink.addEventListener('click', () => {
      const list = getSubjectPdfs(state.subjectId);
      const idx = state.activePdfIndex[state.subjectId];
      const pdf = typeof idx === 'number' ? list[idx] : null;
      if (pdf && typeof window.trackAnalyticsEvent === 'function') {
        window.trackAnalyticsEvent('pdf_download', {
          subject: state.subjectId || 'home',
          lectureNum: pdf.id || String(idx + 1),
          lectureLabel: pdf.labelAr || pdf.badgeEn || '',
          section: 'pdfs',
          itemKey: pdf.file || pdf.id || '',
          itemLabel: `${pdf.badgeEn || ''} — ${pdf.labelAr || pdf.titleEn || ''}`.replace(/^ — /, '')
        });
      }
    });
  }

  if (el.pdfEngineNativeBtn) {
    el.pdfEngineNativeBtn.addEventListener('click', () => {
      state.pdfViewerEngine = 'native';
      renderPdfViewer();
    });
  }

  if (el.pdfEngineCanvasBtn) {
    el.pdfEngineCanvasBtn.addEventListener('click', () => {
      state.pdfViewerEngine = 'canvas';
      renderPdfViewer();
    });
  }

  if (el.pdfFullscreenBtn) {
    el.pdfFullscreenBtn.addEventListener('click', togglePdfFullscreen);
  }
  if (el.pdfFsExitFloatBtn) {
    el.pdfFsExitFloatBtn.addEventListener('click', () => exitPdfFullscreen(false));
  }

  if (el.pdfCloseViewerBtn) {
    el.pdfCloseViewerBtn.addEventListener('click', () => {
      if (state.pdfFullscreen) exitPdfFullscreen(true);
      if (state.subjectId) state.activePdfIndex[state.subjectId] = null;
      renderPdfsScreen();
      saveLastStudy();
      pushNavHistory();
    });
  }

  if (el.pdfPrevDocBtn) {
    el.pdfPrevDocBtn.addEventListener('click', () => {
      const idx = state.activePdfIndex[state.subjectId];
      if (typeof idx === 'number' && idx > 0) openPdfAt(state.subjectId, idx - 1, false);
    });
  }

  if (el.pdfNextDocBtn) {
    el.pdfNextDocBtn.addEventListener('click', () => {
      const list = getSubjectPdfs(state.subjectId);
      const idx = state.activePdfIndex[state.subjectId];
      if (typeof idx === 'number' && idx < list.length - 1) openPdfAt(state.subjectId, idx + 1, false);
    });
  }

  if (el.pdfPrevPageBtn) {
    el.pdfPrevPageBtn.addEventListener('click', () => {
      if (state.pdfPage > 1) renderCanvasPage(state.pdfPage - 1);
    });
  }

  if (el.pdfNextPageBtn) {
    el.pdfNextPageBtn.addEventListener('click', () => {
      if (state.pdfPage < state.pdfTotalPages) renderCanvasPage(state.pdfPage + 1);
    });
  }

  if (el.pdfPageInput) {
    el.pdfPageInput.addEventListener('change', () => {
      const val = parseInt(el.pdfPageInput.value, 10);
      if (!Number.isNaN(val)) renderCanvasPage(val);
    });
  }

  if (el.pdfZoomOutBtn) {
    el.pdfZoomOutBtn.addEventListener('click', () => {
      state.pdfZoom = Math.max(0.6, Math.round((state.pdfZoom - 0.15) * 100) / 100);
      renderCanvasPage(state.pdfPage, true);
    });
  }

  if (el.pdfZoomInBtn) {
    el.pdfZoomInBtn.addEventListener('click', () => {
      state.pdfZoom = Math.min(3.0, Math.round((state.pdfZoom + 0.2) * 100) / 100);
      renderCanvasPage(state.pdfPage, true);
    });
  }

  if (el.sheetOpenPdfBtn) {
    el.sheetOpenPdfBtn.addEventListener('click', () => {
      const idx = Number(el.sheetOpenPdfBtn.dataset.sheetPdfIdx);
      if (state.subjectId && Number.isInteger(idx) && idx >= 0) {
        openPdfAt(state.subjectId, idx, true);
      }
    });
  }

  if (el.sheetPartsFilter) {
    el.sheetPartsFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sheet-part]');
      if (!btn) return;
      state.sheetPartFilter = btn.dataset.sheetPart || 'all';
      renderSheetScreen();
    });
  }

  if (el.sheetQuickNav) {
    el.sheetQuickNav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sheet-jump]');
      if (!btn) return;
      const card = document.getElementById(`sheet-card-${btn.dataset.sheetJump}`);
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  el.summaryContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.topic-explain-btn');
    if (!btn) return;
    toggleTopicExplainInPlace(btn, 'summary');
  });

  if (el.sheetContainer) {
    el.sheetContainer.addEventListener('click', (e) => {
      const copyProbBtn = e.target.closest('[data-copy-prob-id]');
      if (copyProbBtn) {
        const subj = currentSubject();
        const sheet = subj ? getSubjectSheet(subj.id) : null;
        const pid = copyProbBtn.dataset.copyProbId;
        const prob = sheet && Array.isArray(sheet.questions)
          ? sheet.questions.find((x) => String(x.id) === String(pid))
          : null;
        if (subj && sheet && prob) {
          const pseudoLec = { number: 'sheet', badgeAr: sheet.titleAr || 'الشيت المحلول', titleAr: sheet.titleAr || '', titleEn: sheet.titleEn || '' };
          copyToClipboard(formatProblemForCopy(subj, pseudoLec, prob), copyProbBtn, '✓ تم نسخ المسألة والحل بشكل منظم');
          if (typeof window.trackAnalyticsEvent === 'function') {
            window.trackAnalyticsEvent('question_copy', {
              subject: subj.id,
              lectureNum: sheet.id || 'sheet',
              lectureLabel: sheet.titleAr || 'الشيت المحلول',
              section: 'sheet',
              itemKey: `sheet-prob-${pid}`,
              itemLabel: prob.titleAr || prob.titleEn || `سؤال ${pid}`
            });
          }
        }
        return;
      }

      const nbBtn = e.target.closest('.nb-explain-toggle-btn');
      if (nbBtn) {
        const key = nbBtn.dataset.probExplainKey;
        const willOpen = !state.openProblemExplains[key];
        state.openProblemExplains[key] = willOpen;
        nbBtn.classList.toggle('open', willOpen);
        nbBtn.setAttribute('aria-expanded', String(willOpen));
        const textSpan = nbBtn.querySelector('.nb-explain-btn-text');
        if (textSpan) {
          textSpan.textContent = willOpen ? 'إخفاء الشرح بالتفصيل' : 'عرض الشرح بالتفصيل إزاي اتحلت';
        }
        const wrap = nbBtn.closest('.nb-explain-wrap');
        const panel = wrap ? wrap.querySelector('.nb-explain-sheet') : null;
        if (panel) panel.classList.toggle('hidden', !willOpen);

        if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
          const subj = currentSubject();
          const sheet = subj ? getSubjectSheet(subj.id) : null;
          window.trackAnalyticsEvent('problem_explain', {
            subject: subj ? subj.id : (state.subjectId || 'home'),
            lectureNum: (sheet && sheet.id) || 'sheet',
            lectureLabel: (sheet && sheet.titleAr) || 'الشيت المحلول',
            section: 'sheet',
            itemKey: key,
            itemLabel: nbBtn.dataset.probLabel || key
          });
        }
        return;
      }

      const btn = e.target.closest('.topic-explain-btn');
      if (!btn) return;
      toggleTopicExplainInPlace(btn, 'sheet');
    });
  }

  el.menuToggle.addEventListener('click', openSidebar);
  el.sidebarOverlay.addEventListener('click', () => closeSidebar(false));
  if (el.sidebarCloseBtn) el.sidebarCloseBtn.addEventListener('click', () => closeSidebar(false));

  if (el.appFullscreenBtn) {
    el.appFullscreenBtn.addEventListener('click', toggleAppFullscreen);
  }

  el.themeToggle.addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme');
    applyTheme(curr === 'dark' ? 'light' : 'dark');
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
  });

  el.lectureNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.lec-item');
    if (!btn) return;
    const subj = currentSubject();
    selectLecture(Number(btn.dataset.lecIdx), subj.defaultTab);
  });

  el.tabSummary.addEventListener('click', () => switchTab('summary'));
  el.tabMcq.addEventListener('click', () => switchTab('mcq'));
  el.tabProblems.addEventListener('click', () => switchTab('problems'));
  if (el.tabFormulas) el.tabFormulas.addEventListener('click', () => switchTab('formulas'));
  if (el.formulasBackToMcqBtn) el.formulasBackToMcqBtn.addEventListener('click', () => switchTab('mcq'));
  if (el.copyAllFormulasBtn) {
    el.copyAllFormulasBtn.addEventListener('click', () => {
      const subj = currentSubject();
      if (subj && lastRenderedFormulaGroups.length) {
        copyToClipboard(formatAllFormulasForCopy(subj, lastRenderedFormulaGroups), el.copyAllFormulasBtn, '✓ تم نسخ كل القوانين بشكل منظم');
      }
    });
  }
  if (el.formulasLecFilter) {
    el.formulasLecFilter.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ffilter]');
      if (!btn) return;
      state.formulasFilter = btn.dataset.ffilter;
      renderFormulasSection();
    });
  }
  if (el.formulasContainer) {
    el.formulasContainer.addEventListener('click', (e) => {
      const copyBtn = e.target.closest('[data-copy-formula-g]');
      if (copyBtn) {
        const subj = currentSubject();
        const g = lastRenderedFormulaGroups[Number(copyBtn.dataset.copyFormulaG)];
        const f = g && g.formulas ? g.formulas[Number(copyBtn.dataset.copyFormulaI)] : null;
        if (subj && g && f) {
          copyToClipboard(formatFormulaForCopy(subj, g, f), copyBtn, '✓ تم نسخ القانون بشكل منظم');
        }
        return;
      }
      const jumpBtn = e.target.closest('[data-jump-prob-id]');
      if (jumpBtn) {
        jumpToFormulaExample(Number(jumpBtn.dataset.jumpLecIdx), jumpBtn.dataset.jumpProbId);
      }
    });
  }
  function jumpFromSummaryToQuiz() {
    const subj = currentSubject();
    if (subj && getSubjectMode(subj.id) === 'summaryOnly') {
      const keepIdx = state.lectureIndex[subj.id] || 0;
      setSubjectMode(subj.id, 'curriculum');
      state.lectureIndex[subj.id] = keepIdx;
      state.activeTab = 'mcq';
      renderAll();
      return;
    }
    switchTab('mcq');
  }
  el.summaryJumpQuizTop.addEventListener('click', jumpFromSummaryToQuiz);
  el.summaryGoQuizBtn.addEventListener('click', jumpFromSummaryToQuiz);
  el.goToNextAfterQuiz.addEventListener('click', handleAfterQuizAction);
  el.backToMcqBtn.addEventListener('click', () => switchTab('mcq'));

  el.summaryFilterGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip-btn');
    if (!btn) return;
    state.summaryFilter = btn.dataset.sfilter;
    renderSummarySection();
  });

  el.sumPrevLectureBtn.addEventListener('click', () => {
    const subj = currentSubject();
    const idx = state.lectureIndex[subj.id];
    if (idx > 0) selectLecture(idx - 1, 'summary');
  });

  el.sumNextLectureBtn.addEventListener('click', () => {
    const subj = currentSubject();
    const idx = state.lectureIndex[subj.id];
    if (idx < subj.lectures.length - 1) selectLecture(idx + 1, 'summary');
  });

  el.modeSingleBtn.addEventListener('click', () => {
    state.viewMode = 'single';
    saveUiPrefs();
    renderMcqSection();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
  });

  el.modeAllBtn.addEventListener('click', () => {
    state.viewMode = 'all';
    saveUiPrefs();
    renderMcqSection();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
  });

  el.filterGroup.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip-btn');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    renderMcqSection();
  });

  el.questionMap.addEventListener('click', (e) => {
    const dot = e.target.closest('.q-dot');
    if (!dot) return;
    const idx = Number(dot.dataset.qidx);
    state.currentQuestionIndex = idx;
    saveLastStudy();
    replaceNavHistory(false);
    if (state.viewMode === 'single') {
      renderMcqSection();
    } else {
      state.filter = 'all';
      renderMcqSection();
      const qNum = currentLecture().mcqs[idx].num;
      const target = document.getElementById(`mcq-card-${qNum}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  el.mcqContainer.addEventListener('click', (e) => {
    const copyQBtn = e.target.closest('[data-copy-qnum]');
    if (copyQBtn) {
      const subj = currentSubject();
      const lec = currentLecture();
      const qNum = Number(copyQBtn.dataset.copyQnum);
      const qObj = lec && Array.isArray(lec.mcqs) ? lec.mcqs.find((x) => x.num === qNum) : null;
      if (subj && lec && qObj) {
        const isAns = Boolean((state.answers[subj.id] || {})[qKey(lec.number, qObj.num)]);
        copyToClipboard(
          formatMcqForCopy(subj, lec, qObj),
          copyQBtn,
          isAns ? '✓ تم نسخ السؤال والإجابة بشكل منظم' : '✓ تم نسخ السؤال والاختيارات بشكل منظم'
        );
      }
      return;
    }
    const hintBtn = e.target.closest('.hint-btn');
    if (hintBtn) {
      const hKey = hintBtn.dataset.hintKey;
      const willOpen = !state.openHints[hKey];
      state.openHints[hKey] = willOpen;
      const qNum = Number(String(hKey).split('-').pop());
      if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
        const subj = currentSubject();
        const lec = currentLecture();
        const qObj = lec ? lec.mcqs.find((x) => x.num === qNum) : null;
        if (subj && lec) {
          window.trackAnalyticsEvent('mcq_hint', {
            subject: subj.id,
            lectureNum: String(lec.number),
            lectureLabel: `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}`,
            section: 'mcq',
            itemKey: `${subj.id}-L${lec.number}-Q${qNum}`,
            itemLabel: qObj ? `Q${qNum}: ${(qObj.questionEn || '').slice(0, 140)}` : `Q${qNum}`
          });
        }
      }
      if (!patchSingleMcqCard(qNum)) renderMcqSection();
      return;
    }
    const explainBtn = e.target.closest('.explain-toggle-btn');
    if (explainBtn) {
      const eKey = explainBtn.dataset.explainKey;
      const willOpen = !state.openExplanations[eKey];
      state.openExplanations[eKey] = willOpen;
      const qNum = Number(String(eKey).split('-').pop());
      if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
        const subj = currentSubject();
        const lec = currentLecture();
        const qObj = lec ? lec.mcqs.find((x) => x.num === qNum) : null;
        const chosen = subj && lec ? state.answers[subj.id][qKey(lec.number, qNum)] : null;
        const isCorrect = qObj && chosen ? chosen === qObj.answer : null;
        if (subj && lec) {
          window.trackAnalyticsEvent('mcq_explain', {
            subject: subj.id,
            lectureNum: String(lec.number),
            lectureLabel: `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}`,
            section: 'mcq',
            itemKey: `${subj.id}-L${lec.number}-Q${qNum}`,
            itemLabel: qObj ? `Q${qNum}: ${(qObj.questionEn || '').slice(0, 140)}` : `Q${qNum}`,
            isCorrect
          });
        }
      }
      if (!patchSingleMcqCard(qNum)) renderMcqSection();
      return;
    }
    if (e.target.closest('#allModeGoNextBtn')) {
      handleAfterQuizAction();
      return;
    }
    const btn = e.target.closest('.option-btn');
    if (!btn || btn.disabled) return;
    handleOptionClick(Number(btn.dataset.qnum), btn.dataset.option);
  });

  el.prevQBtn.addEventListener('click', () => {
    const lec = currentLecture();
    const entries = getFilteredMcqEntries(lec);
    const pos = entries.findIndex((e) => e.origIdx === state.currentQuestionIndex);
    if (pos > 0) {
      state.currentQuestionIndex = entries[pos - 1].origIdx;
      saveLastStudy();
      replaceNavHistory(false);
      renderMcqSection();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  el.nextQBtn.addEventListener('click', () => {
    const lec = currentLecture();
    const entries = getFilteredMcqEntries(lec);
    const pos = entries.findIndex((e) => e.origIdx === state.currentQuestionIndex);
    if (pos >= 0 && pos < entries.length - 1) {
      state.currentQuestionIndex = entries[pos + 1].origIdx;
      saveLastStudy();
      replaceNavHistory(false);
      renderMcqSection();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleAfterQuizAction();
    }
  });

  el.retryWrongBtn.addEventListener('click', () => {
    const subj = currentSubject();
    const lec = currentLecture();
    let firstWrongIdx = -1;
    lec.mcqs.forEach((q, idx) => {
      const k = qKey(lec.number, q.num);
      if (state.answers[subj.id][k] && state.answers[subj.id][k] !== q.answer) {
        delete state.answers[subj.id][k];
        delete state.openExplanations[`${subj.id}-${lec.number}-${q.num}`];
        if (firstWrongIdx === -1) firstWrongIdx = idx;
      }
    });
    if (firstWrongIdx >= 0) state.currentQuestionIndex = firstWrongIdx;
    state.typeFilter = 'all';
    state.filter = 'all';
    state.activeTab = 'mcq';
    saveState();
    renderAll();
  });

  el.resetLectureBtn.addEventListener('click', () => {
    const subj = currentSubject();
    const lec = currentLecture();
    if (!confirm(`هل تريد مسح إجابات ${lecLabelAr(lec)} وإعادتها من البداية؟`)) return;
    lec.mcqs.forEach((q) => {
      delete state.answers[subj.id][qKey(lec.number, q.num)];
      delete state.openHints[`${subj.id}-${lec.number}-${q.num}`];
      delete state.openExplanations[`${subj.id}-${lec.number}-${q.num}`];
    });
    Object.keys(state.openProblemExplains).forEach((k) => {
      if (k.startsWith(`${subj.id}-${lec.number}-`)) delete state.openProblemExplains[k];
    });
    state.typeFilter = 'all';
    state.filter = 'all';
    state.currentQuestionIndex = 0;
    state.activeTab = 'mcq';
    saveState();
    renderAll();
    pushNavHistory();
  });

  el.resetAllBtn.addEventListener('click', () => {
    const subj = currentSubject();
    if (!confirm('هل تريد مسح كل إجاباتك في هذه المادة والبدء من جديد؟')) return;
    state.answers[subj.id] = {};
    Object.keys(state.openHints).forEach((k) => {
      if (k.startsWith(`${subj.id}-`)) delete state.openHints[k];
    });
    Object.keys(state.openExplanations).forEach((k) => {
      if (k.startsWith(`${subj.id}-`)) delete state.openExplanations[k];
    });
    Object.keys(state.openProblemExplains).forEach((k) => {
      if (k.startsWith(`${subj.id}-`)) delete state.openProblemExplains[k];
    });
    state.typeFilter = 'all';
    state.filter = 'all';
    state.currentQuestionIndex = 0;
    state.activeTab = subj.defaultTab;
    saveState();
    renderAll();
    pushNavHistory();
  });

  el.prevLectureBtn.addEventListener('click', () => {
    const subj = currentSubject();
    const idx = state.lectureIndex[subj.id];
    if (idx > 0) selectLecture(idx - 1, 'mcq');
  });

  el.nextLectureBtn.addEventListener('click', () => {
    const subj = currentSubject();
    const idx = state.lectureIndex[subj.id];
    if (idx < subj.lectures.length - 1) selectLecture(idx + 1, 'mcq');
  });

  // Re-fit active PDF.js canvas on viewport resize / mobile orientation change
  let pdfResizeTimer = null;
  window.addEventListener('resize', () => {
    if (!state.subjectId || getSubjectMode(state.subjectId) !== 'pdfs') return;
    if (state.pdfViewerEngine !== 'canvas' || !activeCanvasPdfDoc) return;
    if (pdfResizeTimer) clearTimeout(pdfResizeTimer);
    pdfResizeTimer = setTimeout(() => {
      if (activeCanvasPdfDoc && state.pdfViewerEngine === 'canvas') {
        renderCanvasPage(state.pdfPage, true);
      }
    }, 220);
  });

  // Keyboard shortcuts for Single-Question mode & PDF Canvas Viewer
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;

    // Never fire quiz/PDF shortcuts behind an open modal dialog
    const ownerModal = document.getElementById('ownerStatsModal');
    const fbModal = document.getElementById('studentFeedbackModal');
    if ((ownerModal && !ownerModal.classList.contains('hidden')) || (fbModal && !fbModal.classList.contains('hidden'))) {
      return;
    }

    if (e.key === 'Escape') {
      if (state.pdfFullscreen) {
        e.preventDefault();
        exitPdfFullscreen(false);
        return;
      }
      if (state.appFullscreen) {
        e.preventDefault();
        exitAppFullscreen();
        return;
      }
    }

    const mode = getSubjectMode(state.subjectId);
    const inPdfs = Boolean(state.subjectId) && mode === 'pdfs';
    if (inPdfs && state.pdfViewerEngine === 'canvas' && state.activePdfIndex[state.subjectId] !== null) {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (state.pdfPage < state.pdfTotalPages) renderCanvasPage(state.pdfPage + 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (state.pdfPage > 1) renderCanvasPage(state.pdfPage - 1);
      }
      return;
    }

    const inWorkspace = Boolean(state.subjectId) && (mode === 'curriculum' || mode === 'summaryOnly');
    if (!inWorkspace || state.activeTab !== 'mcq' || state.viewMode !== 'single') return;

    const lec = currentLecture();
    const entries = getFilteredMcqEntries(lec);
    if (!entries.length) return;
    const pos = entries.findIndex((x) => x.origIdx === state.currentQuestionIndex);
    if (pos < 0) return;
    const q = entries[pos].q;
    if (!q) return;
    const key = e.key.toUpperCase();
    const validKeys = getOptionKeys(q);

    if (validKeys.includes(key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      handleOptionClick(q.num, key);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (pos < entries.length - 1) el.nextQBtn.click();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (pos > 0) el.prevQBtn.click();
    }
  });

  // Lightweight status toast (used for copy confirmation, fullscreen, etc.)
  function showUpdateToast(msg) {
    const existing = document.getElementById('updateToast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'updateToast';
    toast.className = 'update-toast';
    toast.setAttribute('role', 'status');
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('is-hiding');
      setTimeout(() => toast.remove(), 350);
    }, 3600);
  }

  function cleanCacheBustParam() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('r') || url.searchParams.has('v')) {
        url.searchParams.delete('r');
        url.searchParams.delete('v');
        const qs = url.searchParams.toString();
        const clean = url.pathname + (qs ? `?${qs}` : '') + url.hash;
        window.history.replaceState(window.history.state, '', clean);
      }
    } catch (_) {}
  }

  // Silent entry/refresh cache guard:
  // - NEVER shows any update banner, toast, or popup.
  // - NEVER polls or interrupts an active user session.
  // - Runs ONLY once on fresh page entry / manual refresh / bfcache restore so
  //   browsers that served a stale cached index.html transparently receive the latest version.
  async function syncLatestVersionSilently() {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    try {
      const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const latest = data && data.version ? String(data.version).trim() : '';
      const current = window.APP_VERSION ? String(window.APP_VERSION).trim() : '';
      if (!latest || !current || latest === current) return;

      const SILENT_VER_KEY = 'mnu_silent_ver_v1';
      let alreadyTried = '';
      try {
        alreadyTried = sessionStorage.getItem(SILENT_VER_KEY) || '';
      } catch (_) {}
      if (alreadyTried === latest) return;

      try {
        sessionStorage.setItem(SILENT_VER_KEY, latest);
      } catch (_) {}

      saveState();
      if (typeof window.__saveQuranPositionNow === 'function') {
        window.__saveQuranPositionNow();
      }
      const url = new URL(window.location.href);
      url.searchParams.set('v', latest);
      window.location.replace(url.toString());
    } catch (_) {}
  }

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) syncLatestVersionSilently();
  });

  document.addEventListener('visibilitychange', () => {
    document.body.classList.toggle('tab-hidden', document.hidden);
    if (document.visibilityState === 'visible') {
      updateMinyaPrayerUI();
      updateLiveExamCountdowns();
    }
  });

  // Expose rich live analytics context snapshot for private analytics tracker & student feedback
  function getAnalyticsContextSnapshot() {
    const subject = state.subjectId || 'home';
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const viewMode = state.viewMode === 'all' ? 'all' : 'single';

    if (!state.subjectId) {
      return { subject: 'home', lectureNum: '', lectureLabel: 'الشاشة الرئيسية', section: 'home', item: '', theme, viewMode };
    }
    const mode = getSubjectMode(state.subjectId);
    if (mode === 'hub') {
      return { subject, lectureNum: '', lectureLabel: 'شاشة اختيار المادة', section: 'hub', item: '', theme, viewMode };
    }
    if (mode === 'sheet') {
      const sh = getSubjectSheet(subject);
      return {
        subject,
        lectureNum: (sh && sh.id) || 'sheet1',
        lectureLabel: (sh && sh.titleAr) || 'الشيت المحلول',
        section: 'sheet',
        item: (sh && sh.titleEn) || 'Sheet',
        theme,
        viewMode
      };
    }
    if (mode === 'midterm') {
      const mid = window.SUBJECT_MIDTERMS && window.SUBJECT_MIDTERMS[subject];
      return {
        subject,
        lectureNum: 'midterm',
        lectureLabel: (mid && mid.titleAr) || 'امتحان الميدتيرم المحلول',
        section: 'midterm',
        item: (mid && mid.badgeEn) || 'Midterm Exam',
        theme,
        viewMode
      };
    }
    if (mode === 'finalExam') {
      const fe = window.SUBJECT_FINAL_EXAMS && window.SUBJECT_FINAL_EXAMS[subject];
      return {
        subject,
        lectureNum: (fe && fe.id) || 'finalExam',
        lectureLabel: (fe && fe.titleAr) || 'الامتحان الشامل (60 درجة)',
        section: 'finalExam',
        item: (fe && fe.badgeEn) || 'Final Mock Exam',
        theme,
        viewMode
      };
    }
    if (mode === 'practice') {
      return { subject, lectureNum: 'practice', lectureLabel: 'بنك التدريب Practice (234 سؤال)', section: 'practice', item: 'Practice', theme, viewMode };
    }
    if (mode === 'mock') {
      return { subject, lectureNum: 'mock', lectureLabel: 'الامتحان التجريبي Mock Exam (42 سؤال)', section: 'mock', item: 'Mock Exam', theme, viewMode };
    }
    if (mode === 'pdfs') {
      const list = getSubjectPdfs(state.subjectId);
      const idx = state.activePdfIndex[state.subjectId];
      const pdf = typeof idx === 'number' ? list[idx] : null;
      return {
        subject,
        lectureNum: pdf ? (pdf.id || String(idx + 1)) : '',
        lectureLabel: pdf ? (pdf.labelAr || pdf.badgeEn || 'ملفات PDF') : 'مكتبة المحاضرات PDF',
        section: 'pdfs',
        item: pdf ? (pdf.badgeEn || pdf.titleEn || '') : '',
        theme,
        viewMode
      };
    }

    const lec = currentLecture();
    const lecNum = lec ? String(lec.number) : '';
    const lecLabel = lec ? `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}` : '';
    const section = state.activeTab || 'mcq';
    let item = '';
    if (section === 'mcq' && lec && state.viewMode === 'single') {
      const q = lec.mcqs && lec.mcqs[state.currentQuestionIndex];
      if (q) item = `سؤال ${q.num} من ${lec.mcqs.length}`;
    } else if (section === 'mcq' && lec) {
      item = 'عرض كل الأسئلة';
    }
    return { subject, lectureNum: lecNum, lectureLabel: lecLabel, section, item, theme, viewMode };
  }

  window.getCurrentAnalyticsSubject = function () {
    return state.subjectId || 'home';
  };
  window.getCurrentAnalyticsContext = getAnalyticsContextSnapshot;

  function isBrowserReload() {
    try {
      const navEntries = performance.getEntriesByType && performance.getEntriesByType('navigation');
      if (navEntries && navEntries[0] && navEntries[0].type === 'reload') return true;
      if (performance.navigation && performance.navigation.type === 1) return true;
    } catch (_) {}
    return false;
  }

  function resolveInitialRoute(hadAutoRefresh) {
    const fromHash = parseRouteHash(window.location.hash);
    if (fromHash) return fromHash;
    const hs = window.history.state;
    if (hs && hs.mnuAppNav && hs.subjectId && SUBJECTS[hs.subjectId]) return hs;
    if (isBrowserReload() || hadAutoRefresh) {
      const fromSession = loadSessionRoute();
      if (fromSession) return fromSession;
    }
    return null;
  }

  window.addEventListener('beforeunload', () => {
    saveSessionRoute(buildHistorySnapshot());
  });

  // Init (preserves exact screen/lecture/question/PDF on Refresh, while clean new root visits start on Home!)
  const hadAutoRefreshParam = (() => {
    try { return new URL(window.location.href).searchParams.has('r'); } catch (_) { return false; }
  })();
  cleanCacheBustParam();
  initTheme();
  loadState();
  const initialRoute = resolveInitialRoute(hadAutoRefreshParam);
  if (initialRoute) {
    applyHistorySnapshot(initialRoute);
    replaceNavHistory(true);
  } else {
    renderAll();
    replaceNavHistory(true);
  }
  // =========================================================================
  // Creative Minya, Egypt Prayer Times Engine (Egyptian Survey Authority)
  // Coordinates: 28.1099° N, 30.7503° E | Fajr 19.5°, Isha 17.5°, Shafi'i Asr
  // Pure offline astronomical calculation synced to Africa/Cairo local clock!
  // =========================================================================
  const MINYA_LAT = 28.1099;
  const MINYA_LNG = 30.7503;
  const PRAYER_ALERT_STORE_KEY = 'mnu_minya_prayer_alerted_v1';
  const MINYA_PRAYER_META = [
    { key: 'fajr', nameAr: 'الفجر', noteAr: 'الصلاة خيرٌ من النوم — بارك الله في يومك ومذاكرتك' },
    { key: 'dhuhr', nameAr: 'الظهر', noteAr: 'خُذ استراحة قصيرة للصلاة وارجع بنشاط وتركيز أعلى' },
    { key: 'asr', nameAr: 'العصر', noteAr: 'حافظوا على الصلاة الوسطى — 5 دقايق راحة وبركة في الوقت' },
    { key: 'maghrib', nameAr: 'المغرب', noteAr: 'اركن المذاكرة لحظة وصلِّ المغرب — تقبّل الله منك' },
    { key: 'isha', nameAr: 'العشاء', noteAr: 'اختم يومك بصلاة العشاء وراحة البال — ربنا يوفقك' }
  ];

  function getCairoNowParts() {
    const now = new Date();
    try {
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Cairo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      const parts = {};
      fmt.formatToParts(now).forEach((p) => { parts[p.type] = p.value; });
      const year = Number(parts.year);
      const month = Number(parts.month);
      const day = Number(parts.day);
      let hour = Number(parts.hour);
      if (hour === 24) hour = 0;
      const minute = Number(parts.minute);
      const second = Number(parts.second);
      const cairoAsUtcMs = Date.UTC(year, month - 1, day, hour, minute, second);
      const tzHours = Math.round(((cairoAsUtcMs - now.getTime()) / 3600000) * 2) / 2;
      return { year, month, day, hour, minute, second, tzHours: Number.isFinite(tzHours) ? tzHours : 2 };
    } catch (_) {
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const d = new Date(utcMs + 2 * 3600000);
      return {
        year: d.getUTCFullYear(),
        month: d.getUTCMonth() + 1,
        day: d.getUTCDate(),
        hour: d.getUTCHours(),
        minute: d.getUTCMinutes(),
        second: d.getUTCSeconds(),
        tzHours: 2
      };
    }
  }

  let cachedMinyaDayKey = '';
  let cachedMinyaTimes = null;

  function computeMinyaPrayerMinutes(year, month, day, tzHours) {
    const key = `${year}-${month}-${day}-${tzHours}`;
    if (cachedMinyaDayKey === key && cachedMinyaTimes) return cachedMinyaTimes;

    const toRad = (d) => (d * Math.PI) / 180;
    const toDeg = (r) => (r * 180) / Math.PI;
    const fixAngle = (a) => ((a % 360) + 360) % 360;
    const fixHour = (h) => ((h % 24) + 24) % 24;

    let y = year;
    let m = month;
    if (m <= 2) { y -= 1; m += 12; }
    const A = Math.floor(y / 100);
    const B = 2 - A + Math.floor(A / 4);
    const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + B - 1524.5;

    function sunPos(jdVal) {
      const D = jdVal - 2451545.0;
      const g = fixAngle(357.529 + 0.98560028 * D);
      const q = fixAngle(280.459 + 0.98564736 * D);
      const L = fixAngle(q + 1.915 * Math.sin(toRad(g)) + 0.02 * Math.sin(toRad(2 * g)));
      const e = 23.439 - 0.00000036 * D;
      const RA = fixHour(toDeg(Math.atan2(Math.cos(toRad(e)) * Math.sin(toRad(L)), Math.cos(toRad(L)))) / 15.0);
      const decl = toDeg(Math.asin(Math.sin(toRad(e)) * Math.sin(toRad(L))));
      let eqt = q / 15.0 - RA;
      if (eqt > 12) eqt -= 24;
      if (eqt < -12) eqt += 24;
      return { decl, eqt };
    }

    function midDay(tFrac) {
      return fixHour(12.0 - sunPos(jd + tFrac - MINYA_LNG / 360.0).eqt);
    }

    function sunAngleTime(angle, tFrac, ccw) {
      const { decl } = sunPos(jd + tFrac - MINYA_LNG / 360.0);
      const noon = midDay(tFrac);
      const num = -Math.sin(toRad(angle)) - Math.sin(toRad(MINYA_LAT)) * Math.sin(toRad(decl));
      const den = Math.cos(toRad(MINYA_LAT)) * Math.cos(toRad(decl));
      const val = Math.max(-1, Math.min(1, num / den));
      const T = toDeg(Math.acos(val)) / 15.0;
      return ccw ? noon - T : noon + T;
    }

    function asrTime(factor, tFrac) {
      const { decl } = sunPos(jd + tFrac - MINYA_LNG / 360.0);
      const angle = -toDeg(Math.atan(1.0 / (factor + Math.tan(toRad(Math.abs(MINYA_LAT - decl))))));
      return sunAngleTime(angle, tFrac, false);
    }

    let t = { fajr: 5 / 24, dhuhr: 12 / 24, asr: 15 / 24, maghrib: 18 / 24, isha: 19 / 24 };
    for (let iter = 0; iter < 2; iter++) {
      t = {
        fajr: sunAngleTime(19.5, t.fajr, true) / 24.0,
        dhuhr: midDay(t.dhuhr) / 24.0,
        asr: asrTime(1.0, t.asr) / 24.0,
        maghrib: sunAngleTime(0.833, t.maghrib, false) / 24.0,
        isha: sunAngleTime(17.5, t.isha, false) / 24.0
      };
    }

    const out = {};
    Object.keys(t).forEach((k) => {
      const hrs = fixHour(t[k] * 24.0 + tzHours - MINYA_LNG / 15.0);
      out[k] = Math.round(hrs * 60);
    });
    cachedMinyaDayKey = key;
    cachedMinyaTimes = out;
    return out;
  }

  function formatPrayerTime12Ar(totalMins) {
    const m = ((totalMins % 1440) + 1440) % 1440;
    const h24 = Math.floor(m / 60);
    const min = m % 60;
    const period = h24 >= 12 ? 'م' : 'ص';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return `${h12}:${String(min).padStart(2, '0')} ${period}`;
  }

  function formatPrayerCountdownAr(diffSecs) {
    const s = Math.max(0, Math.floor(diffSecs));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    if (hrs > 0) return `باقي ${hrs}س : ${String(mins).padStart(2, '0')}د`;
    if (mins > 0) return `باقي ${mins}د : ${String(secs).padStart(2, '0')}ث`;
    return `باقي ${secs}ث`;
  }

  const prayerEl = {
    widget: document.getElementById('minyaPrayerWidget'),
    toggleBtn: document.getElementById('minyaPrayerToggleBtn'),
    headline: document.getElementById('minyaPrayerHeadline'),
    sub: document.getElementById('minyaPrayerSub'),
    slip: document.getElementById('minyaPrayerSlip'),
    slipDate: document.getElementById('minyaSlipDate'),
    slipRows: document.getElementById('minyaSlipRows'),
    alert: document.getElementById('minyaPrayerAlert'),
    alertTitle: document.getElementById('minyaAlertTitle'),
    alertMsg: document.getElementById('minyaAlertMsg'),
    alertCloseBtn: document.getElementById('minyaAlertCloseBtn')
  };

  let activePrayerAlertSig = '';

  function getDismissedPrayerSig() {
    try { return localStorage.getItem(PRAYER_ALERT_STORE_KEY) || ''; } catch (_) { return ''; }
  }

  function setDismissedPrayerSig(sig) {
    try { localStorage.setItem(PRAYER_ALERT_STORE_KEY, sig); } catch (_) {}
  }

  if (prayerEl.toggleBtn && prayerEl.slip) {
    prayerEl.toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = prayerEl.slip.classList.contains('hidden');
      prayerEl.slip.classList.toggle('hidden', !willOpen);
      prayerEl.toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (prayerEl.widget && !prayerEl.widget.contains(e.target) && !prayerEl.slip.classList.contains('hidden')) {
        prayerEl.slip.classList.add('hidden');
        prayerEl.toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (prayerEl.alertCloseBtn && prayerEl.alert) {
    prayerEl.alertCloseBtn.addEventListener('click', () => {
      if (activePrayerAlertSig) setDismissedPrayerSig(activePrayerAlertSig);
      prayerEl.alert.classList.add('hidden');
    });
  }

  let cachedPrayerDayKey = '';
  let cachedPrayerTimes = null;
  let cachedTomorrowKey = '';
  let cachedTomorrowTimes = null;

  function getCachedMinyaPrayerMinutes(year, month, day, tzHours, isTomorrow) {
    const key = `${year}-${month}-${day}-${tzHours}`;
    if (isTomorrow) {
      if (cachedTomorrowKey !== key || !cachedTomorrowTimes) {
        cachedTomorrowKey = key;
        cachedTomorrowTimes = computeMinyaPrayerMinutes(year, month, day, tzHours);
      }
      return cachedTomorrowTimes;
    }
    if (cachedPrayerDayKey !== key || !cachedPrayerTimes) {
      cachedPrayerDayKey = key;
      cachedPrayerTimes = computeMinyaPrayerMinutes(year, month, day, tzHours);
    }
    return cachedPrayerTimes;
  }

  function updateMinyaPrayerUI() {
    if (!prayerEl.toggleBtn || document.hidden) return;
    const nowP = getCairoNowParts();
    const todayTimes = getCachedMinyaPrayerMinutes(nowP.year, nowP.month, nowP.day, nowP.tzHours, false);
    const nowTotalSecs = nowP.hour * 3600 + nowP.minute * 60 + nowP.second;
    const dayTag = `${nowP.year}-${nowP.month}-${nowP.day}`;

    // Check if we are currently inside the active Adhan window (0 to 20 minutes after prayer start)
    let activeNow = null;
    for (let idx = MINYA_PRAYER_META.length - 1; idx >= 0; idx--) {
      const p = MINYA_PRAYER_META[idx];
      const startSec = todayTimes[p.key] * 60;
      const elapsed = nowTotalSecs - startSec;
      if (elapsed >= 0 && elapsed < 20 * 60) {
        activeNow = { ...p, mins: todayTimes[p.key], elapsedMins: Math.floor(elapsed / 60) };
        break;
      }
    }

    // Find next upcoming prayer
    let nextP = null;
    let secsUntilNext = 0;
    for (const p of MINYA_PRAYER_META) {
      const startSec = todayTimes[p.key] * 60;
      if (startSec > nowTotalSecs) {
        nextP = { ...p, mins: todayTimes[p.key] };
        secsUntilNext = startSec - nowTotalSecs;
        break;
      }
    }
    if (!nextP) {
      const tomorrow = new Date(Date.UTC(nowP.year, nowP.month - 1, nowP.day + 1));
      const tomTimes = getCachedMinyaPrayerMinutes(tomorrow.getUTCFullYear(), tomorrow.getUTCMonth() + 1, tomorrow.getUTCDate(), nowP.tzHours, true);
      nextP = { ...MINYA_PRAYER_META[0], mins: tomTimes.fajr, isTomorrow: true };
      secsUntilNext = (24 * 3600 - nowTotalSecs) + tomTimes.fajr * 60;
    }

    const isSoon = !activeNow && secsUntilNext <= 5 * 60;
    prayerEl.toggleBtn.classList.toggle('is-adhan-now', Boolean(activeNow));
    prayerEl.toggleBtn.classList.toggle('is-adhan-soon', isSoon);

    if (activeNow) {
      const hTxt = `حان وقت صلاة ${activeNow.nameAr} · المنيا`;
      if (prayerEl.headline.textContent !== hTxt) prayerEl.headline.textContent = hTxt;
      if (prayerEl.sub.textContent !== activeNow.noteAr) prayerEl.sub.textContent = activeNow.noteAr;

      const sig = `${dayTag}:${activeNow.key}`;
      if (prayerEl.alert && getDismissedPrayerSig() !== sig && activePrayerAlertSig !== sig) {
        activePrayerAlertSig = sig;
        if (prayerEl.alertTitle) {
          prayerEl.alertTitle.textContent = `حان الآن وقت صلاة ${activeNow.nameAr} بتوقيت المنيا`;
        }
        if (prayerEl.alertMsg) {
          prayerEl.alertMsg.textContent = activeNow.noteAr;
        }
        prayerEl.alert.classList.remove('hidden');
      }
    } else {
      const hTxt = isSoon
        ? `اقترب أذان ${nextP.nameAr} · المنيا`
        : `الصلاة القادمة: ${nextP.nameAr} (${formatPrayerTime12Ar(nextP.mins)})`;
      const sTxt = `توقيت المنيا · ${formatPrayerCountdownAr(secsUntilNext)}`;
      if (prayerEl.headline.textContent !== hTxt) prayerEl.headline.textContent = hTxt;
      if (prayerEl.sub.textContent !== sTxt) prayerEl.sub.textContent = sTxt;
      if (prayerEl.alert && !prayerEl.alert.classList.contains('hidden')) {
        prayerEl.alert.classList.add('hidden');
      }
    }

    if (prayerEl.slipDate) {
      const dTxt = `${nowP.day}/${nowP.month}/${nowP.year}`;
      if (prayerEl.slipDate.textContent !== dTxt) prayerEl.slipDate.textContent = dTxt;
    }
    if (prayerEl.slipRows) {
      const sigHtml = MINYA_PRAYER_META.map((p) => {
        const startSec = todayTimes[p.key] * 60;
        const isCurrent = activeNow && activeNow.key === p.key;
        const isNext = !activeNow && !nextP.isTomorrow && nextP.key === p.key;
        const isPassed = !isCurrent && nowTotalSecs > startSec;
        return `
          <div class="minya-slip-row ${isCurrent ? 'is-now' : ''} ${isNext ? 'is-next' : ''} ${isPassed ? 'is-done' : ''}">
            <span class="minya-slip-name">${isCurrent ? '🕌 ' : isPassed ? '✓ ' : '• '}صلاة ${p.nameAr}</span>
            <strong class="minya-slip-time">${formatPrayerTime12Ar(todayTimes[p.key])}</strong>
          </div>
        `;
      }).join('');
      if (prayerEl.slipRows.dataset.lastHtml !== sigHtml) {
        prayerEl.slipRows.dataset.lastHtml = sigHtml;
        prayerEl.slipRows.innerHTML = sigHtml;
      }
    }
  }

  // =========================================================================
  // TOP SALAWAT NOTIFICATION (Max 10 times per rolling 24 hours, every 2h 24m)
  // Driven declaratively by window.SITE_SALAWAT_CONFIG in data/subjects_config.js
  // =========================================================================
  function initSalawatTopNotice() {
    const notice = document.getElementById('salawatTopNotice');
    if (!notice) return;
    if (window.location.hash === '#owner-stats') return;

    const cfg = window.SITE_SALAWAT_CONFIG || {};
    const SALAWAT_LOG_KEY = 'mnu_salawat_log_v1';
    const DURATION_MS = 3000;
    const activeDurationMs = Number(cfg.durationMs) > 0 ? Number(cfg.durationMs) : DURATION_MS;
    const WINDOW_MS = Number(cfg.windowMs) > 0 ? Number(cfg.windowMs) : 24 * 60 * 60 * 1000;
    const MAX_PER_24H = Number(cfg.maxPer24h) > 0 ? Math.floor(Number(cfg.maxPer24h)) : 10;
    const MIN_GAP_MS = Number(cfg.minGapMs) > 0 ? Number(cfg.minGapMs) : WINDOW_MS / MAX_PER_24H;

    const closeBtn = document.getElementById('salawatTopCloseBtn');
    const replyBtn = document.getElementById('salawatTopReplyBtn');
    const barEl = document.getElementById('salawatTopBar');
    const defaultReplyText = replyBtn ? replyBtn.textContent : 'عليه أفضل الصلاة والسلام';

    let remainingMs = activeDurationMs;
    let startedAt = 0;
    let hideTimer = null;
    let leaveTimer = null;
    let isShowing = false;
    let dismissed = true;

    function readRecentTimestamps(now) {
      try {
        const raw = localStorage.getItem(SALAWAT_LOG_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        return parsed
          .map((t) => Number(t))
          .filter((t) => Number.isFinite(t) && t <= now + 60000 && now - t < WINDOW_MS)
          .sort((a, b) => a - b);
      } catch (_) {
        return [];
      }
    }

    function writeRecentTimestamps(list) {
      try {
        localStorage.setItem(SALAWAT_LOG_KEY, JSON.stringify(list.slice(-MAX_PER_24H)));
      } catch (_) {}
    }

    function isBlockedByOverlay() {
      if (window.location.hash === '#owner-stats') return true;
      const ratingModal = document.getElementById('platformRatingModal');
      if (ratingModal && !ratingModal.classList.contains('hidden')) return true;
      const ownerModal = document.getElementById('ownerStatsModal');
      if (ownerModal && !ownerModal.classList.contains('hidden')) return true;
      return false;
    }

    function dismissNotice() {
      if (dismissed) return;
      dismissed = true;
      isShowing = false;
      if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
      notice.classList.remove('is-visible');
      notice.classList.add('is-leaving');
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        notice.classList.add('hidden');
        notice.classList.remove('is-leaving');
      }, 360);
    }

    function scheduleAutoHide(ms) {
      if (dismissed) return;
      if (hideTimer) clearTimeout(hideTimer);
      startedAt = Date.now();
      if (barEl) {
        barEl.style.transition = `transform ${Math.max(100, ms)}ms linear`;
        requestAnimationFrame(() => {
          barEl.style.transform = 'scaleX(0)';
        });
      }
      hideTimer = setTimeout(dismissNotice, ms);
    }

    function pauseAutoHide() {
      if (dismissed || !hideTimer) return;
      clearTimeout(hideTimer);
      hideTimer = null;
      const elapsed = Date.now() - startedAt;
      remainingMs = Math.max(800, remainingMs - elapsed);
      if (barEl) {
        const frac = Math.max(0.05, Math.min(1, remainingMs / activeDurationMs));
        barEl.style.transition = 'none';
        barEl.style.transform = `scaleX(${frac})`;
      }
    }

    function tryShowSalawat() {
      if (isShowing) return;
      if (document.visibilityState !== 'visible') return;
      if (isBlockedByOverlay()) return;

      const now = Date.now();
      const recent = readRecentTimestamps(now);
      if (recent.length >= MAX_PER_24H) {
        writeRecentTimestamps(recent);
        return;
      }
      const lastAt = recent.length ? recent[recent.length - 1] : 0;
      if (lastAt > 0 && now - lastAt < MIN_GAP_MS) {
        return;
      }

      // Record this appearance immediately (prevents duplicate bursts across tabs/reloads)
      recent.push(now);
      writeRecentTimestamps(recent);

      if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
      isShowing = true;
      dismissed = false;
      remainingMs = activeDurationMs;

      if (replyBtn) {
        replyBtn.disabled = false;
        replyBtn.classList.remove('is-confirmed');
        replyBtn.textContent = defaultReplyText;
      }

      notice.classList.remove('hidden', 'is-leaving');
      if (barEl) {
        barEl.style.transition = 'none';
        barEl.style.transform = 'scaleX(1)';
      }
      requestAnimationFrame(() => {
        if (dismissed) return;
        notice.classList.add('is-visible');
        scheduleAutoHide(activeDurationMs);
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', dismissNotice);
    if (replyBtn) {
      replyBtn.addEventListener('click', () => {
        if (dismissed) return;
        replyBtn.disabled = true;
        replyBtn.classList.add('is-confirmed');
        replyBtn.textContent = 'جزاك الله خيراً 🤍';
        if (hideTimer) { clearTimeout(hideTimer); hideTimer = null; }
        setTimeout(dismissNotice, 700);
      });
    }
    notice.addEventListener('mouseenter', pauseAutoHide);
    notice.addEventListener('mouseleave', () => {
      if (!dismissed && !(replyBtn && replyBtn.disabled)) scheduleAutoHide(remainingMs);
    });

    // Check shortly after open, on tab return, and every 60s during continuous study sessions
    setTimeout(tryShowSalawat, 420);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        setTimeout(tryShowSalawat, 450);
      }
    });
    setInterval(tryShowSalawat, 60000);
  }

  // =========================================================================
  // GLOBAL TOP-CENTER QURAN MP3 PLAYER (Persistent Sticky Across All Pages)
  // Driven declaratively by window.SITE_QURAN_AUDIO in data/subjects_config.js
  // Supports multi-Surah dropdown picker, per-Surah position persistence,
  // auto-advance to next Surah, and mobile lock-screen MediaSession controls!
  // =========================================================================
  function initQuranTopPlayer() {
    const cfg = window.SITE_QURAN_AUDIO;
    const player = document.getElementById('quranTopPlayer');
    const audio = document.getElementById('quranAudioEl');
    const playBtn = document.getElementById('quranPlayBtn');
    const iconPlay = document.getElementById('quranIconPlay');
    const iconPause = document.getElementById('quranIconPause');
    const titleEl = document.getElementById('quranTitleAr');
    const reciterEl = document.getElementById('quranReciterAr');
    const timeEl = document.getElementById('quranTimeLabel');
    const seekBar = document.getElementById('quranSeekBar');
    const restartBtn = document.getElementById('quranRestartBtn');
    const toggleBtn = document.getElementById('quranSurahToggleBtn');
    const surahMenu = document.getElementById('quranSurahMenu');
    const reciterTabsEl = document.getElementById('quranReciterTabs');
    const surahListEl = document.getElementById('quranSurahList');
    const menuSubEl = document.getElementById('quranMenuSub');
    if (!cfg || !player || !audio || !playBtn) return;

    // Normalize reciters list (supports both multi-reciter `reciters` and flat `tracks`)
    const reciters = Array.isArray(cfg.reciters) && cfg.reciters.length
      ? cfg.reciters
          .filter((r) => r && Array.isArray(r.tracks) && r.tracks.length)
          .map((r) => ({
            id: String(r.id || r.shortReciterAr || 'reciter'),
            reciterAr: r.reciterAr || r.shortReciterAr || 'تلاوة قرآنية',
            shortReciterAr: r.shortReciterAr || r.reciterAr || '',
            tracks: r.tracks.filter((t) => t && t.file)
          }))
      : [{
          id: 'default',
          reciterAr: cfg.reciterAr || cfg.shortReciterAr || 'تلاوة قرآنية',
          shortReciterAr: cfg.shortReciterAr || cfg.reciterAr || '',
          tracks: Array.isArray(cfg.tracks) && cfg.tracks.length
            ? cfg.tracks.filter((t) => t && t.file)
            : (cfg.file ? [{ id: cfg.id || cfg.file, surahNum: cfg.surahNum || 9, titleAr: cfg.titleAr || 'قرآن كريم', file: cfg.file }] : [])
        }];

    // Build flat indexed track list with reciter metadata attached
    const tracks = [];
    reciters.forEach((rec, rIdx) => {
      rec.tracks.forEach((t, tIdx) => {
        tracks.push({
          ...t,
          reciterId: rec.id,
          reciterIdx: rIdx,
          reciterAr: rec.reciterAr,
          shortReciterAr: rec.shortReciterAr,
          trackIdxInReciter: tIdx,
          globalIdx: tracks.length
        });
      });
    });
    if (!tracks.length) return;

    const QURAN_POS_KEY_V1 = 'mnu_quran_pos_v1';
    const QURAN_PLAYLIST_KEY_V2 = 'mnu_quran_playlist_v2';
    const QURAN_PLAYLIST_KEY_V3 = 'mnu_quran_playlist_v3';
    const QURAN_PLAYLIST_KEY = 'mnu_quran_playlist_v4';

    if (menuSubEl) {
      menuSubEl.textContent = reciters.length > 1
        ? `${reciters.length} قراء · ${tracks.length} تلاوة`
        : `${reciters[0].shortReciterAr || 'القارئ'} · ${tracks.length} سور`;
    }
    if (toggleBtn && tracks.length <= 1) {
      toggleBtn.disabled = true;
    }

    function readPlaylistStore() {
      const store = { activeId: '', positions: {} };
      try {
        const rawV4 = localStorage.getItem(QURAN_PLAYLIST_KEY);
        if (rawV4) {
          const parsed = JSON.parse(rawV4);
          if (parsed && typeof parsed === 'object') {
            if (typeof parsed.activeId === 'string') store.activeId = parsed.activeId;
            if (parsed.positions && typeof parsed.positions === 'object') store.positions = parsed.positions;
            if (parsed.qiyamStyleV1) store.qiyamStyleV1 = true;
          }
        }
        // Preserve previously saved per-Surah timestamps from v3, v2 & v1 while letting v4 default to Sheikh Said + Surah At-Tawbah!
        [QURAN_PLAYLIST_KEY_V3, QURAN_PLAYLIST_KEY_V2].forEach((legacyKey) => {
          const rawLegacy = localStorage.getItem(legacyKey);
          if (rawLegacy) {
            const p = JSON.parse(rawLegacy);
            if (p && p.positions && typeof p.positions === 'object') {
              Object.keys(p.positions).forEach((k) => {
                if (!store.positions[k]) store.positions[k] = p.positions[k];
              });
            }
          }
        });
        const rawV1 = localStorage.getItem(QURAN_POS_KEY_V1);
        if (rawV1) {
          const old = JSON.parse(rawV1);
          if (old && old.id && Number.isFinite(Number(old.time)) && !store.positions[old.id]) {
            store.positions[old.id] = {
              time: Math.max(0, Number(old.time)),
              duration: Number.isFinite(Number(old.duration)) && Number(old.duration) > 0 ? Number(old.duration) : 0,
              updatedAt: Number(old.updatedAt || Date.now())
            };
          }
        }
      } catch (_) {}
      return store;
    }

    let playlistStore = readPlaylistStore();
    function persistPlaylistStore() {
      try {
        localStorage.setItem(QURAN_PLAYLIST_KEY, JSON.stringify(playlistStore));
      } catch (_) {}
    }

    // One-time cleanup of cached studio durations for the 9 replaced Tarek Arafa Qiyam Surahs
    // (NEVER touches Surah Ghafir or Sheikh Said Al-Dabbah saved positions!)
    if (!playlistStore.qiyamStyleV1) {
      [
        'quran-005-maidah-tarek-arafa',
        'quran-006-anam-tarek-arafa',
        'quran-007-araf-tarek-arafa',
        'quran-008-anfal-tarek-arafa',
        'quran-009-tawbah-tarek-arafa',
        'quran-010-yunus-tarek-arafa',
        'quran-011-hud-tarek-arafa',
        'quran-012-yusuf-tarek-arafa',
        'quran-013-rad-tarek-arafa'
      ].forEach((tid) => {
        if (playlistStore.positions && playlistStore.positions[tid]) {
          delete playlistStore.positions[tid];
        }
      });
      playlistStore.qiyamStyleV1 = true;
      persistPlaylistStore();
    }

    function buildQuranSrc(tr) {
      const f = String(tr && tr.file ? tr.file : '');
      if (!f) return '';
      if (tr.id === 'quran-ghafir-tarek-arafa') return f;
      const ver = window.APP_VERSION ? encodeURIComponent(String(window.APP_VERSION)) : '';
      return ver ? `${f}${f.includes('?') ? '&' : '?'}v=${ver}` : f;
    }

    const defaultId = cfg.defaultTrackId || tracks[0].id;
    let activeIdx = tracks.findIndex((t) => t.id === playlistStore.activeId);
    if (activeIdx < 0) activeIdx = tracks.findIndex((t) => t.id === defaultId);
    if (activeIdx < 0) activeIdx = 0;

    let menuReciterId = tracks[activeIdx].reciterId;
    let isSeeking = false;
    let pendingRestoreSec = null;
    let knownDuration = 0;
    let lastSavedAt = 0;
    let menuOpen = false;

    // Accurate per-student Quran listening telemetry (status, duration, Sheikh, Surah)
    let quranPendingSec = 0;
    let quranTrackedTrackId = '';
    let quranIsActivelyPlaying = false;

    function flushQuranAnalytics({ isPlaying, isNewPlay = false, keepalive = false, trackOverride = null } = {}) {
      if (typeof window.trackQuranListening !== 'function') return;
      const tr = trackOverride || activeTrack();
      if (!tr || !tr.id) return;
      const delta = Math.max(0, Math.min(60, Math.round(quranPendingSec)));
      quranPendingSec = 0;
      if (!isNewPlay && delta === 0 && !isPlaying && !quranIsActivelyPlaying) return;
      quranIsActivelyPlaying = Boolean(isPlaying);
      if (isPlaying) quranTrackedTrackId = tr.id;
      window.trackQuranListening({
        trackId: tr.id,
        reciterId: tr.reciterId || '',
        reciterName: tr.reciterAr || tr.shortReciterAr || '',
        surahTitle: tr.titleAr || '',
        secondsDelta: delta,
        isPlaying: Boolean(isPlaying),
        isNewPlay: Boolean(isNewPlay),
        keepalive: Boolean(keepalive)
      });
    }

    setInterval(() => {
      if (!audio.paused && !audio.ended && audio.readyState >= 2) {
        quranPendingSec += 1;
        if (quranPendingSec >= 20) {
          flushQuranAnalytics({ isPlaying: true, isNewPlay: false, keepalive: false });
        }
      }
    }, 1000);

    function activeTrack() {
      return tracks[activeIdx] || tracks[0];
    }

    function writeQuranPos(sec, dur, forTrackId) {
      const tid = String(forTrackId || activeTrack().id);
      const safeSec = Math.max(0, Math.round(Number(sec || 0) * 10) / 10);
      const prev = playlistStore.positions[tid] || {};
      const safeDur = Number.isFinite(Number(dur)) && Number(dur) > 0
        ? Math.round(Number(dur) * 10) / 10
        : (Number(prev.duration) || knownDuration || 0);
      playlistStore.activeId = activeTrack().id;
      playlistStore.positions[tid] = { time: safeSec, duration: safeDur, updatedAt: Date.now() };
      persistPlaylistStore();
    }

    function saveQuranPos(force) {
      if (pendingRestoreSec !== null) return;
      const now = Date.now();
      if (!force && now - lastSavedAt < 2000) return;
      const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : knownDuration;
      if (dur > 0) knownDuration = dur;
      if (cur <= 0 && !force) return;
      lastSavedAt = now;
      const posToSave = dur > 0 && cur >= dur - 2 ? 0 : cur;
      writeQuranPos(posToSave, dur, activeTrack().id);
    }

    window.__saveQuranPositionNow = () => saveQuranPos(true);

    function applyPendingRestore() {
      if (pendingRestoreSec === null) return false;
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
      if (audio.readyState < 1 && dur <= 0) return false;
      if (dur > 0) knownDuration = dur;
      const target = dur > 2 ? Math.min(pendingRestoreSec, dur - 1.5) : pendingRestoreSec;
      try {
        if (target > 0) audio.currentTime = target;
        pendingRestoreSec = null;
        return true;
      } catch (_) {
        return false;
      }
    }

    function syncQuranTime() {
      const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : knownDuration;
      if (Number.isFinite(audio.duration) && audio.duration > 0) knownDuration = audio.duration;
      const cur = pendingRestoreSec !== null
        ? pendingRestoreSec
        : (Number.isFinite(audio.currentTime) ? audio.currentTime : 0);
      if (timeEl) {
        timeEl.textContent = dur > 0
          ? `${formatAudioTime(cur)} / ${formatAudioTime(dur)}`
          : formatAudioTime(cur);
      }
      if (seekBar && !isSeeking && dur > 0) {
        seekBar.value = String(Math.min(100, Math.max(0, (cur / dur) * 100)));
      }
    }

    function renderSurahMenu() {
      const playing = !audio.paused && !audio.ended;
      const curTrack = activeTrack();

      if (reciterTabsEl) {
        if (reciters.length > 1) {
          reciterTabsEl.classList.remove('hidden');
          reciterTabsEl.innerHTML = reciters.map((rec) => {
            const isTabSelected = rec.id === menuReciterId;
            const isReciterPlaying = playing && curTrack.reciterId === rec.id;
            const hasFeatured = rec.tracks.some((t) => t.featured);
            const countLabel = hasFeatured ? `${rec.tracks.length} تلاوات` : `${rec.tracks.length} سور`;
            return `
              <button
                class="quran-reciter-tab ${isTabSelected ? 'is-selected' : ''} ${isReciterPlaying ? 'is-live' : ''}"
                type="button"
                role="tab"
                aria-selected="${isTabSelected}"
                data-quran-reciter="${escapeHtml(rec.id)}"
              >
                <span class="quran-reciter-emblem" aria-hidden="true">${isReciterPlaying ? '▶' : '✦'}</span>
                <span class="quran-reciter-tab-name">${escapeHtml(rec.reciterAr || rec.shortReciterAr)}</span>
                <span class="quran-reciter-tab-count">${escapeHtml(countLabel)}</span>
              </button>
            `;
          }).join('');
        } else {
          reciterTabsEl.classList.add('hidden');
          reciterTabsEl.innerHTML = '';
        }
      }

      if (!surahListEl) return;
      const visibleTracks = tracks.filter((t) => t.reciterId === menuReciterId);
      surahListEl.innerHTML = visibleTracks.map((t) => {
        const isCurrent = t.id === curTrack.id;
        const savedInfo = playlistStore.positions[t.id];
        const savedTime = savedInfo && Number(savedInfo.time) > 2 ? formatAudioTime(savedInfo.time) : '';
        const statusBadge = isCurrent
          ? (playing
            ? '<span class="quran-item-state is-live">▶ قيد التشغيل</span>'
            : '<span class="quran-item-state is-selected">✓ محددة</span>')
          : t.badgeAr
            ? `<span class="quran-item-featured-tag">${escapeHtml(t.badgeAr)}</span>`
            : (savedTime ? `<span class="quran-item-saved" dir="ltr">${escapeHtml(savedTime)}</span>` : '');
        return `
          <button
            class="quran-surah-item ${isCurrent ? 'is-active' : ''} ${isCurrent && playing ? 'is-playing' : ''} ${t.featured ? 'is-featured' : ''}"
            type="button"
            role="option"
            aria-selected="${isCurrent}"
            data-quran-idx="${t.globalIdx}"
          >
            <span class="quran-surah-num ${t.featured ? 'is-star' : ''}" dir="ltr">${escapeHtml(String(t.surahNum))}</span>
            <span class="quran-surah-name">${escapeHtml(t.titleAr || '')}</span>
            ${statusBadge}
          </button>
        `;
      }).join('');
    }

    function setMenuOpen(nextOpen) {
      if (!surahMenu || !toggleBtn) return;
      menuOpen = Boolean(nextOpen);
      surahMenu.classList.toggle('hidden', !menuOpen);
      player.classList.toggle('is-menu-open', menuOpen);
      const topbarEl = player.closest('.topbar');
      if (topbarEl) topbarEl.classList.toggle('quran-menu-active', menuOpen);
      toggleBtn.setAttribute('aria-expanded', String(menuOpen));
      if (menuOpen) {
        menuReciterId = activeTrack().reciterId;
        renderSurahMenu();
        const activeBtn = surahListEl && surahListEl.querySelector('.quran-surah-item.is-active');
        if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
          activeBtn.scrollIntoView({ block: 'nearest' });
        }
      }
    }

    function syncQuranUI() {
      const tr = activeTrack();
      const playing = !audio.paused && !audio.ended;
      player.classList.toggle('is-playing', playing);
      playBtn.setAttribute('aria-pressed', String(playing));
      playBtn.title = playing ? `إيقاف ${tr.titleAr}` : `تشغيل ${tr.titleAr}`;
      if (titleEl) titleEl.textContent = tr.titleAr || 'قرآن كريم';
      if (reciterEl) reciterEl.textContent = tr.shortReciterAr || tr.reciterAr || '';
      const tipTitle = tr.fullTitleAr || tr.titleAr || 'قرآن كريم';
      player.title = tr.reciterAr ? `${tipTitle} — ${tr.reciterAr}` : tipTitle;
      if (iconPlay) iconPlay.classList.toggle('hidden', playing);
      if (iconPause) iconPause.classList.toggle('hidden', !playing);
      if (menuOpen) renderSurahMenu();
    }

    function updateQuranMediaSession() {
      if (!('mediaSession' in navigator)) return;
      const tr = activeTrack();
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: tr.fullTitleAr || tr.titleAr || 'قرآن كريم',
          artist: tr.reciterAr || 'تلاوة قرآنية',
          album: 'منصة المراجعة والأسئلة · MNU AI'
        });
        navigator.mediaSession.setActionHandler('play', () => audio.play().catch(() => {}));
        navigator.mediaSession.setActionHandler('pause', () => audio.pause());
        navigator.mediaSession.setActionHandler('seekbackward', () => {
          audio.currentTime = Math.max(0, audio.currentTime - 15);
          saveQuranPos(true);
        });
        navigator.mediaSession.setActionHandler('seekforward', () => {
          audio.currentTime = Math.min(audio.duration || Infinity, audio.currentTime + 15);
          saveQuranPos(true);
        });
        navigator.mediaSession.setActionHandler('nexttrack', () => {
          const sameRec = tracks.filter((t) => t.reciterId === activeTrack().reciterId);
          const pos = sameRec.findIndex((t) => t.globalIdx === activeIdx);
          const next = sameRec[(pos + 1) % sameRec.length];
          if (next) selectTrack(next.globalIdx, true);
        });
        navigator.mediaSession.setActionHandler('previoustrack', () => {
          const sameRec = tracks.filter((t) => t.reciterId === activeTrack().reciterId);
          const pos = sameRec.findIndex((t) => t.globalIdx === activeIdx);
          const prev = sameRec[(pos - 1 + sameRec.length) % sameRec.length];
          if (prev) selectTrack(prev.globalIdx, true);
        });
      } catch (_) {}
    }

    function loadTrack(idx, autoPlay) {
      const prevTrack = activeTrack();
      if (quranIsActivelyPlaying || quranPendingSec > 0) {
        flushQuranAnalytics({ isPlaying: false, isNewPlay: false, keepalive: false, trackOverride: prevTrack });
      }
      const safeIdx = ((idx % tracks.length) + tracks.length) % tracks.length;
      activeIdx = safeIdx;
      const tr = activeTrack();
      menuReciterId = tr.reciterId;
      playlistStore.activeId = tr.id;
      persistPlaylistStore();

      const saved = playlistStore.positions[tr.id] || null;
      knownDuration = saved && Number(saved.duration) > 0 ? Number(saved.duration) : 0;
      pendingRestoreSec = saved && Number(saved.time) > 0.5 ? Number(saved.time) : null;
      lastSavedAt = 0;
      quranTrackedTrackId = '';

      audio.pause();
      audio.src = buildQuranSrc(tr);
      audio.load();
      if (seekBar && !knownDuration) seekBar.value = '0';
      syncQuranTime();
      syncQuranUI();

      if (autoPlay) {
        if (el.globalAudioEl && !el.globalAudioEl.paused) {
          try { el.globalAudioEl.pause(); } catch (_) {}
        }
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (pendingRestoreSec !== null) applyPendingRestore();
            syncQuranUI();
          }).catch(() => {
            if (timeEl) timeEl.textContent = 'تعذر التشغيل';
          });
        }
      }
    }

    function selectTrack(idx, autoPlay) {
      if (idx === activeIdx) {
        setMenuOpen(false);
        if (autoPlay && (audio.paused || audio.ended)) {
          if (el.globalAudioEl && !el.globalAudioEl.paused) {
            try { el.globalAudioEl.pause(); } catch (_) {}
          }
          audio.play().catch(() => {});
        }
        return;
      }
      saveQuranPos(true);
      loadTrack(idx, autoPlay);
      setMenuOpen(false);
    }

    // Initialize selected Surah (zero audio bytes fetched until user hits Play!)
    const initTrack = activeTrack();
    const initSaved = playlistStore.positions[initTrack.id] || null;
    if (initSaved) {
      if (Number(initSaved.duration) > 0) knownDuration = Number(initSaved.duration);
      if (Number(initSaved.time) > 0.5) pendingRestoreSec = Number(initSaved.time);
    }
    audio.src = buildQuranSrc(initTrack);
    player.classList.remove('hidden');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!menuOpen);
      });
    }

    if (titleEl && tracks.length > 1) {
      titleEl.style.cursor = 'pointer';
      titleEl.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!menuOpen);
      });
    }

    const reciterRowEl = document.getElementById('quranReciterRow');
    if (reciterRowEl && tracks.length > 1) {
      reciterRowEl.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(!menuOpen);
      });
    }

    if (reciterTabsEl) {
      reciterTabsEl.addEventListener('click', (e) => {
        const tabBtn = e.target.closest('[data-quran-reciter]');
        if (!tabBtn) return;
        e.stopPropagation();
        const rid = tabBtn.dataset.quranReciter;
        if (rid && rid !== menuReciterId) {
          menuReciterId = rid;
          renderSurahMenu();
          if (surahListEl) surahListEl.scrollTop = 0;
        }
      });
    }

    if (surahListEl) {
      surahListEl.addEventListener('click', (e) => {
        const itemBtn = e.target.closest('[data-quran-idx]');
        if (!itemBtn) return;
        const idx = Number(itemBtn.dataset.quranIdx);
        if (Number.isInteger(idx) && idx >= 0 && idx < tracks.length) {
          selectTrack(idx, true);
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!menuOpen) return;
      if (!player.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        if (toggleBtn) toggleBtn.focus();
      }
    });

    playBtn.addEventListener('click', () => {
      if (audio.paused || audio.ended) {
        if (el.globalAudioEl && !el.globalAudioEl.paused) {
          try { el.globalAudioEl.pause(); } catch (_) {}
        }
        if (audio.ended) {
          pendingRestoreSec = null;
          audio.currentTime = 0;
        } else if (pendingRestoreSec !== null) {
          applyPendingRestore();
        }
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (pendingRestoreSec !== null) applyPendingRestore();
          }).catch(() => {
            if (timeEl) timeEl.textContent = 'تعذر التشغيل';
          });
        }
      } else {
        audio.pause();
        saveQuranPos(true);
      }
    });

    if (restartBtn) {
      restartBtn.addEventListener('click', () => {
        if (el.globalAudioEl && !el.globalAudioEl.paused) {
          try { el.globalAudioEl.pause(); } catch (_) {}
        }
        pendingRestoreSec = null;
        audio.currentTime = 0;
        writeQuranPos(0, knownDuration, activeTrack().id);
        if (seekBar) seekBar.value = '0';
        syncQuranTime();
        audio.play().catch(() => {});
      });
    }

    if (seekBar) {
      seekBar.addEventListener('pointerdown', () => { isSeeking = true; });
      seekBar.addEventListener('pointerup', () => { isSeeking = false; });
      seekBar.addEventListener('blur', () => { isSeeking = false; });
      seekBar.addEventListener('input', () => {
        const pct = Number(seekBar.value) / 100;
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          pendingRestoreSec = null;
          audio.currentTime = pct * audio.duration;
          syncQuranTime();
          saveQuranPos(true);
        } else if (knownDuration > 0) {
          pendingRestoreSec = pct * knownDuration;
          writeQuranPos(pendingRestoreSec, knownDuration, activeTrack().id);
          syncQuranTime();
        }
      });
      seekBar.addEventListener('change', () => {
        isSeeking = false;
        saveQuranPos(true);
      });
    }

    audio.addEventListener('play', () => {
      if (el.globalAudioEl && !el.globalAudioEl.paused) {
        try { el.globalAudioEl.pause(); } catch (_) {}
      }
      if (pendingRestoreSec !== null) applyPendingRestore();
      updateQuranMediaSession();
      syncQuranUI();
      const tr = activeTrack();
      const isNew = !quranIsActivelyPlaying || quranTrackedTrackId !== tr.id;
      flushQuranAnalytics({ isPlaying: true, isNewPlay: isNew, keepalive: false });
    });
    audio.addEventListener('playing', () => {
      player.classList.remove('is-loading');
      if (pendingRestoreSec !== null) applyPendingRestore();
      syncQuranUI();
    });
    audio.addEventListener('waiting', () => {
      player.classList.add('is-loading');
    });
    audio.addEventListener('pause', () => {
      player.classList.remove('is-loading');
      saveQuranPos(true);
      syncQuranUI();
      flushQuranAnalytics({ isPlaying: false, isNewPlay: false, keepalive: false });
    });
    audio.addEventListener('ended', () => {
      player.classList.remove('is-loading');
      pendingRestoreSec = null;
      writeQuranPos(0, knownDuration, activeTrack().id);
      flushQuranAnalytics({ isPlaying: false, isNewPlay: false, keepalive: false });
      const sameRec = tracks.filter((t) => t.reciterId === activeTrack().reciterId);
      const pos = sameRec.findIndex((t) => t.globalIdx === activeIdx);
      if (sameRec.length > 1 && pos >= 0 && pos < sameRec.length - 1) {
        loadTrack(sameRec[pos + 1].globalIdx, true);
      } else {
        audio.currentTime = 0;
        if (seekBar) seekBar.value = '0';
        syncQuranTime();
        syncQuranUI();
      }
    });
    audio.addEventListener('loadedmetadata', () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) knownDuration = audio.duration;
      if (pendingRestoreSec !== null) applyPendingRestore();
      syncQuranTime();
    });
    audio.addEventListener('canplay', () => {
      if (pendingRestoreSec !== null) {
        applyPendingRestore();
        syncQuranTime();
      }
    });
    audio.addEventListener('timeupdate', () => {
      if (pendingRestoreSec !== null && audio.readyState >= 1) {
        applyPendingRestore();
      }
      syncQuranTime();
      if (!audio.paused) saveQuranPos(false);
    });
    audio.addEventListener('error', () => {
      player.classList.remove('is-loading', 'is-playing');
      syncQuranUI();
      if (timeEl) timeEl.textContent = 'خطأ تحميل';
    });

    // Always persist exact second & flush listening telemetry when closing tab or refreshing
    window.addEventListener('pagehide', () => {
      saveQuranPos(true);
      if (quranIsActivelyPlaying || quranPendingSec > 0) {
        flushQuranAnalytics({ isPlaying: false, isNewPlay: false, keepalive: true });
      }
    });
    window.addEventListener('beforeunload', () => saveQuranPos(true));
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        saveQuranPos(true);
        if (quranPendingSec > 0) {
          flushQuranAnalytics({ isPlaying: !audio.paused && !audio.ended, isNewPlay: false, keepalive: true });
        }
      }
    });

    syncQuranTime();
    syncQuranUI();
  }

  function initTopbarAutoHide() {
    const topbarEl = document.querySelector('.topbar');
    if (!topbarEl) return;

    let lastY = Math.max(0, window.scrollY || window.pageYOffset || 0);
    let accDelta = 0;
    let lastDir = 0; // 1 = down, -1 = up
    let ticking = false;
    const TOP_ALWAYS_SHOW_Y = 24;
    const HIDE_AFTER_Y = 56;
    const DOWN_DELTA_TO_HIDE = 16;
    const UP_DELTA_TO_SHOW = 650;

    function isTopbarPinnedOpen() {
      if (topbarEl.classList.contains('quran-menu-active')) return true;
      const quranPlayer = document.getElementById('quranTopPlayer');
      if (quranPlayer && quranPlayer.classList.contains('is-menu-open')) return true;
      if (el.sidebar && el.sidebar.classList.contains('open')) return true;
      if (document.body.classList.contains('rating-gate-locked')) return true;
      return false;
    }

    function revealTopbar() {
      document.body.classList.remove('topbar-hidden');
      accDelta = 0;
    }

    window.__revealTopbarNow = revealTopbar;

    function updateOnScroll() {
      ticking = false;
      const curY = Math.max(0, window.scrollY || window.pageYOffset || 0);
      const diff = curY - lastY;
      lastY = curY;

      if (curY <= TOP_ALWAYS_SHOW_Y || isTopbarPinnedOpen()) {
        revealTopbar();
        return;
      }
      if (diff === 0) return;

      const dir = diff > 0 ? 1 : -1;
      if (dir !== lastDir) {
        accDelta = 0;
        lastDir = dir;
      }
      accDelta += diff;

      if (dir === 1 && curY >= HIDE_AFTER_Y && accDelta >= DOWN_DELTA_TO_HIDE) {
        document.body.classList.add('topbar-hidden');
        accDelta = 0;
      } else if (dir === -1 && accDelta <= -UP_DELTA_TO_SHOW) {
        document.body.classList.remove('topbar-hidden');
        accDelta = 0;
      }
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );
  }

  // Notion / Arc Desktop Collapsible Right Sidebar + Far-Right 8px Edge Hover-Peek
  // Starts collapsed by default on desktop (>= 961px); toggle button pins/unpins & persists choice
  function initDesktopSidebarDrawer() {
    if (!el.workspaceLayout || !el.sidebar) return;

    const PIN_KEY = 'mnu_desktop_sidebar_pinned_v1';
    const DESKTOP_MIN_W = 961;
    const EDGE_PX = 8;
    const OPEN_DELAY_MS = 120;
    const CLOSE_DELAY_MS = 400;

    let isPinned = false;
    try {
      isPinned = localStorage.getItem(PIN_KEY) === '1';
    } catch (_) {}

    let isPeeking = false;
    let isPointerInsideSidebar = false;
    let isPointerAtEdge = false;
    let openTimer = null;
    let closeTimer = null;

    function isDesktopWorkspaceActive() {
      return window.innerWidth >= DESKTOP_MIN_W && !el.workspaceLayout.classList.contains('hidden');
    }

    function clearTimers() {
      if (openTimer) { clearTimeout(openTimer); openTimer = null; }
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    }

    function applyClasses() {
      const desktop = window.innerWidth >= DESKTOP_MIN_W;
      const collapsed = desktop && !isPinned;
      const peeking = collapsed && isPeeking;

      el.workspaceLayout.classList.toggle('desktop-sidebar-collapsed', collapsed);
      el.workspaceLayout.classList.toggle('desktop-sidebar-peeking', peeking);

      [el.desktopSidebarToggleBtn, el.sidebarPinToggleBtn].forEach((btn) => {
        if (!btn) return;
        btn.classList.toggle('is-pinned', isPinned);
        btn.setAttribute('aria-pressed', String(isPinned));
        btn.title = isPinned
          ? 'إخفاء القائمة الجانبية (تفعيل الظهور بالماوس عند حافة اليمين)'
          : 'تثبيت القائمة الجانبية بشكل دائم';
      });
    }

    function scheduleOpenPeek() {
      if (!isDesktopWorkspaceActive() || isPinned) return;
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
      if (isPeeking || openTimer) return;
      openTimer = setTimeout(() => {
        openTimer = null;
        if (!isPinned && isDesktopWorkspaceActive() && (isPointerAtEdge || isPointerInsideSidebar)) {
          isPeeking = true;
          applyClasses();
        }
      }, OPEN_DELAY_MS);
    }

    function scheduleClosePeek() {
      if (openTimer) { clearTimeout(openTimer); openTimer = null; }
      if (!isPeeking || isPinned) return;
      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        closeTimer = null;
        if (!isPinned && !isPointerInsideSidebar && !isPointerAtEdge) {
          isPeeking = false;
          applyClasses();
        }
      }, CLOSE_DELAY_MS);
    }

    function closePeekImmediate() {
      clearTimers();
      isPeeking = false;
      isPointerInsideSidebar = false;
      isPointerAtEdge = false;
      applyClasses();
    }

    function togglePinned() {
      isPinned = !isPinned;
      try { localStorage.setItem(PIN_KEY, isPinned ? '1' : '0'); } catch (_) {}
      clearTimers();
      isPeeking = false;
      applyClasses();
    }

    window.__syncDesktopSidebarNow = () => {
      if (!isDesktopWorkspaceActive()) {
        clearTimers();
        isPeeking = false;
      }
      applyClasses();
    };
    window.__closeDesktopSidebarPeek = () => {
      if (!isPinned && isPeeking) closePeekImmediate();
    };

    if (el.desktopSidebarToggleBtn) {
      el.desktopSidebarToggleBtn.addEventListener('click', togglePinned);
    }
    if (el.sidebarPinToggleBtn) {
      el.sidebarPinToggleBtn.addEventListener('click', togglePinned);
    }

    if (el.desktopSidebarEdgeZone) {
      el.desktopSidebarEdgeZone.addEventListener('mouseenter', () => {
        isPointerAtEdge = true;
        scheduleOpenPeek();
      });
      el.desktopSidebarEdgeZone.addEventListener('mouseleave', () => {
        isPointerAtEdge = false;
        if (!isPointerInsideSidebar) scheduleClosePeek();
      });
    }

    el.sidebar.addEventListener('mouseenter', () => {
      isPointerInsideSidebar = true;
      if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    });

    el.sidebar.addEventListener('mouseleave', () => {
      isPointerInsideSidebar = false;
      if (!isPinned && !isPointerAtEdge) scheduleClosePeek();
    });

    // Global mousemove backup so pressing the cursor flush to the exact rightmost viewport/scrollbar edge always triggers cleanly
    document.addEventListener('mousemove', (e) => {
      if (!isDesktopWorkspaceActive() || isPinned) return;
      const rightEdge = document.documentElement.clientWidth || window.innerWidth;
      const distFromRight = rightEdge - e.clientX;
      if (distFromRight <= EDGE_PX) {
        isPointerAtEdge = true;
        scheduleOpenPeek();
      } else if (isPointerAtEdge) {
        isPointerAtEdge = false;
        if (!isPointerInsideSidebar) scheduleClosePeek();
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      if (window.innerWidth < DESKTOP_MIN_W) {
        clearTimers();
        isPeeking = false;
      }
      applyClasses();
    }, { passive: true });

    applyClasses();
  }

  updateMinyaPrayerUI();
  setInterval(updateMinyaPrayerUI, 1000);
  setInterval(updateLiveExamCountdowns, 1000);
  initSalawatTopNotice();
  initQuranTopPlayer();
  initTopbarAutoHide();
  initDesktopSidebarDrawer();
  // Silent entry/refresh cache check (zero UI prompts, never interrupts active sessions)
  window.__MNU_VERSION_SYNC_PROMISE__ = syncLatestVersionSilently();
})();
