(function () {
  'use strict';

  const THEME_KEY = 'ai453_qbank_theme_v1';

  // Build dynamic subject catalog from data/subjects_config.js (lazy-loaded on demand!)
  const SUBJECT_LIST = (Array.isArray(window.SUBJECT_REGISTRY) ? window.SUBJECT_REGISTRY : []).map((cfg) => {
    const rawLectures = (window.SUBJECT_LECTURES && window.SUBJECT_LECTURES[cfg.id]) || [];
    const hasScripts = Array.isArray(cfg.scripts) && cfg.scripts.length > 0;
    return Object.assign({}, cfg, {
      storageKey: cfg.storageKey || `mnu_qbank_state_${cfg.id}_v1`,
      lectures: rawLectures.slice().sort((a, b) => (a.number || 0) - (b.number || 0)),
      loaded: !hasScripts || rawLectures.length > 0,
      sheetLoaded: !cfg.hasSheet || Boolean(window.AILAB_SHEET1)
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

  function ensureSheetLoaded(subjectId) {
    const subj = SUBJECTS[subjectId];
    if (!subj || !subj.hasSheet) return Promise.resolve(null);
    if (window.AILAB_SHEET1 && (!subj.needsKatex || typeof window.katex !== 'undefined')) {
      subj.sheetLoaded = true;
      return Promise.resolve(window.AILAB_SHEET1);
    }
    if (sheetLoadPromises[subjectId]) return sheetLoadPromises[subjectId];

    const tasks = [];
    if (!window.AILAB_SHEET1 && Array.isArray(subj.sheetScripts)) {
      subj.sheetScripts.forEach((src) => tasks.push(loadScriptOnce(src)));
    }
    if (subj.needsKatex) {
      tasks.push(ensureKatex());
    }

    const p = Promise.all(tasks)
      .then(() => {
        subj.sheetLoaded = Boolean(window.AILAB_SHEET1);
        return window.AILAB_SHEET1;
      })
      .catch((err) => {
        delete sheetLoadPromises[subjectId];
        throw err;
      });

    sheetLoadPromises[subjectId] = p;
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
  }

  const isMobileTouch =
    typeof window !== 'undefined' &&
    ((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ''));

  const state = {
    subjectId: null, // null = home screen | any registered subject id
    subjectMode: {}, // { [subjectId]: 'hub' | 'curriculum' | 'pdfs' | 'sheet' }
    activePdfIndex: {}, // { [subjectId]: number | null }
    pdfViewerEngine: isMobileTouch ? 'canvas' : 'native', // 'native' | 'canvas'
    pdfZoom: 1.15,
    pdfPage: 1,
    pdfTotalPages: 1,
    lectureIndex: {}, // { [subjectId]: number }
    activeTab: 'mcq', // 'summary' | 'mcq' | 'problems'
    summaryFilter: 'all', // 'all' | 'original' | 'supplement'
    typeFilter: 'all', // 'all' | 'mcq' | 'tf'
    viewMode: 'single', // 'single' | 'all'
    filter: 'all', // 'all' | 'unanswered' | 'wrong' | 'correct'
    currentQuestionIndex: 0,
    openHints: {}, // { "cp-1-1": true }
    openExplanations: {}, // { "cp-1-1": true }
    openTopicExplains: {}, // { "ail1-ps": true, "sh1-q1": true }
    openProblemExplains: {}, // { "pattern-3-3.1": true }
    answers: {} // { [subjectId]: { "1-1": "C" | "T" | "F" } }
  };

  SUBJECT_LIST.forEach((s) => {
    state.subjectMode[s.id] = s.hasHub ? 'hub' : 'curriculum';
    state.activePdfIndex[s.id] = null;
    state.lectureIndex[s.id] = 0;
    state.answers[s.id] = {};
  });

  function getSubjectMode(subjectId) {
    if (!subjectId || !SUBJECTS[subjectId]) return 'curriculum';
    const subj = SUBJECTS[subjectId];
    return state.subjectMode[subjectId] || (subj.hasHub ? 'hub' : 'curriculum');
  }

  // Load saved progress dynamically for ALL registered subjects (preserving legacy keys!)
  function loadState() {
    try {
      let viewModeLoaded = false;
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
    } catch (_) {}
  }

  function saveState(onlySubjectId) {
    try {
      const targets = onlySubjectId && SUBJECTS[onlySubjectId] ? [SUBJECTS[onlySubjectId]] : SUBJECT_LIST;
      targets.forEach((s) => {
        const payload = {
          answers: state.answers[s.id] || {},
          lectureIndex: state.lectureIndex[s.id] || 0
        };
        if (s.id === 'cp') payload.viewMode = state.viewMode;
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
    themeToggle: document.getElementById('themeToggle'),

    homeScreen: document.getElementById('homeScreen'),
    subjectGrid: document.getElementById('subjectGrid'),

    subjectHubScreen: document.getElementById('subjectHubScreen'),
    subjectHubKicker: document.getElementById('subjectHubKicker'),
    subjectHubTitle: document.getElementById('subjectHubTitle'),
    subjectHubDesc: document.getElementById('subjectHubDesc'),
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
    pdfsGrid: document.getElementById('pdfsGrid'),

    ailabSheetScreen: document.getElementById('ailabSheetScreen'),
    sheetKicker: document.getElementById('sheetKicker'),
    sheetTitleEn: document.getElementById('sheetTitleEn'),
    sheetTitleAr: document.getElementById('sheetTitleAr'),
    sheetGoCurriculumBtn: document.getElementById('sheetGoCurriculumBtn'),
    sheetGoPdfsBtn: document.getElementById('sheetGoPdfsBtn'),
    sheetBackHubBtn: document.getElementById('sheetBackHubBtn'),
    sheetQuickNav: document.getElementById('sheetQuickNav'),
    sheetContainer: document.getElementById('sheetContainer'),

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

  function unloadPdfIframe() {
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

  // Render Home Screen dynamically from window.SUBJECT_REGISTRY
  function renderHome() {
    unloadPdfIframe();
    el.homeScreen.classList.remove('hidden');
    if (el.subjectHubScreen) el.subjectHubScreen.classList.add('hidden');
    if (el.pdfsScreen) el.pdfsScreen.classList.add('hidden');
    if (el.ailabSheetScreen) el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    if (el.pdfsModeToggleBtn) el.pdfsModeToggleBtn.classList.add('hidden');
    if (el.ailabModeToggleBtn) el.ailabModeToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.add('hidden');
    el.globalStatsWrap.classList.add('hidden');

    setBrandBadge('MNU · AI');
    el.brandTitle.textContent = 'منصة المراجعة والأسئلة التفاعلية';
    el.brandSubtitle.textContent = 'اختر المادة للبدء · تلخيصات منظمة + ملفات المحاضرات PDF + بنوك أسئلة بشرح عربي مفصل';

    if (!el.subjectGrid) return;
    el.subjectGrid.innerHTML = SUBJECT_LIST.map((s) => {
      const st = getSubjectStats(s.id);
      const pdfs = getSubjectPdfs(s.id);
      const pct = st.total ? Math.round((st.answered / st.total) * 100) : 0;

      const metaTags = [];
      const lecCount = s.lectures.length || (s.stats && s.stats.lectureCount) || 0;
      if (lecCount > 0) {
        metaTags.push(s.id === 'dl' ? '6 محاضرات (7 أجزاء)' : `${lecCount} محاضرات`);
      }
      if (pdfs.length > 0) {
        metaTags.push(`${pdfs.length} ملفات PDF`);
      }
      if (st.tf > 0) {
        metaTags.push(`${st.total} سؤال (${st.mcq} MCQ + ${st.tf} صح وغلط)`);
      } else if (st.total > 0) {
        metaTags.push(`${st.total} سؤال MCQ`);
      }
      if (s.hasProblems && st.totalProblems > 0) {
        const probTag = s.problemsTabTitleAr
          ? `${st.totalProblems} مثال ومسألة بالكشكول`
          : `${st.totalProblems} مسألة محلولة`;
        metaTags.push(probTag);
      }
      if (Array.isArray(s.extraMetaTags)) {
        s.extraMetaTags.forEach((tag) => {
          if (st.tf > 0 && tag === 'MCQ + صح وغلط') return;
          if (s.hasProblems && st.totalProblems > 0 && /مسألة|مثال/.test(tag)) return;
          metaTags.push(tag);
        });
      }

      return `
        <article class="subject-card ${escapeHtml(s.cardClass || '')}" data-subject="${escapeHtml(s.id)}">
          <div class="subject-card-top">
            <span class="subject-code ${escapeHtml(s.codeClass || '')}" dir="ltr">${escapeHtml(s.badge)}</span>
            <span class="subject-progress-pill">${st.answered} / ${st.total}</span>
          </div>
          <h3 class="subject-title-en" dir="ltr">${escapeHtml(s.titleEn)}</h3>
          <p class="subject-title-ar">${escapeHtml(s.cardSubtitleAr || s.titleAr)}</p>
          <p class="subject-desc">${escapeHtml(s.descAr)}</p>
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
    const subj = currentSubject();
    if (!subj || !subj.hub) {
      setSubjectMode(subj ? subj.id : null, 'curriculum');
      return;
    }

    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.remove('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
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
    el.subjectHubTitle.textContent = hub.titleAr || 'اختار عايز تبدأ بإيه';
    el.subjectHubDesc.textContent = hub.descAr || '';
    el.subjectHubGrid.className = `ailab-hub-grid ${hub.gridClass || ''}`.trim();

    const st = getSubjectStats(subj.id);
    const qSummaryTag = st.tf > 0
      ? `${st.total} سؤال (${st.mcq} MCQ + ${st.tf} صح وغلط)`
      : `${st.total} سؤال MCQ`;

    el.subjectHubGrid.innerHTML = (hub.cards || [])
      .map((card) => {
        const pillHtml = card.showProgress
          ? `<span class="subject-progress-pill">${st.answered} / ${st.total}</span>`
          : card.pillText
            ? `<span class="subject-progress-pill ${escapeHtml(card.pillClass || '')}">${escapeHtml(card.pillText)}</span>`
            : '';
        const tags = (card.metaTags || []).slice();
        if (card.showQuestionCountTag && st.total > 0) tags.push(qSummaryTag);
        if (card.mode === 'curriculum' && subj.hasProblems && st.totalProblems > 0 && subj.problemsTabTitleAr) {
          tags.push(`${st.totalProblems} مثال ومسألة بالكشكول`);
        }
        return `
          <article class="subject-card ${escapeHtml(card.cardClass || '')}" data-hub-mode="${escapeHtml(card.mode)}">
            <div class="subject-card-top">
              <span class="subject-code ${escapeHtml(card.codeClass || '')}" dir="ltr">${escapeHtml(card.codeEn)}</span>
              ${pillHtml}
            </div>
            <h3 class="subject-title-en" dir="ltr">${escapeHtml(card.titleEn)}</h3>
            <p class="subject-title-ar">${escapeHtml(card.titleAr)}</p>
            <p class="subject-desc">${escapeHtml(card.descAr)}</p>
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

  async function renderCanvasPage(pageNum) {
    if (!activeCanvasPdfDoc || !el.pdfCanvas) return;
    const total = activeCanvasPdfDoc.numPages || 1;
    const clamped = Math.max(1, Math.min(pageNum, total));
    state.pdfPage = clamped;
    state.pdfTotalPages = total;

    el.pdfPageInput.value = String(clamped);
    el.pdfPageInput.max = String(total);
    el.pdfPageTotal.textContent = `/ ${total}`;
    el.pdfPrevPageBtn.disabled = clamped <= 1;
    el.pdfNextPageBtn.disabled = clamped >= total;
    el.pdfZoomLabel.textContent = `${Math.round(state.pdfZoom * 100)}%`;

    const seq = ++pdfLoadSeq;
    try {
      if (pdfRenderTask && typeof pdfRenderTask.cancel === 'function') {
        try { pdfRenderTask.cancel(); } catch (_) {}
      }
      const page = await activeCanvasPdfDoc.getPage(clamped);
      if (seq !== pdfLoadSeq) return;

      const stageWidth = Math.max(280, (el.pdfCanvas.parentElement ? el.pdfCanvas.parentElement.clientWidth - 36 : 820));
      const baseViewport = page.getViewport({ scale: 1 });
      const fitScale = Math.min(1.6, stageWidth / baseViewport.width);
      const effectiveScale = fitScale * state.pdfZoom;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: effectiveScale * dpr });

      const canvas = el.pdfCanvas;
      const ctx = canvas.getContext('2d');
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      pdfRenderTask = page.render({ canvasContext: ctx, viewport });
      await pdfRenderTask.promise;
      if (seq !== pdfLoadSeq) return;
      el.pdfCanvasStatus.classList.add('hidden');
    } catch (err) {
      if (err && err.name === 'RenderingCancelledException') return;
      el.pdfCanvasStatus.textContent = 'تعذر عرض الصفحة هنا — يمكنك استخدام "عارض المتصفح" أو "تبويب جديد".';
      el.pdfCanvasStatus.classList.remove('hidden');
    }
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
        doc = await pdfjsLib.getDocument(fileUrl).promise;
        pdfDocCache[fileUrl] = doc;
      }
      if (seq !== pdfLoadSeq) return;
      activeCanvasPdfDoc = doc;
      state.pdfPage = 1;
      state.pdfTotalPages = doc.numPages || 1;
      await renderCanvasPage(1);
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
      unloadPdfIframe();
      loadCanvasPdf(pdf.file);
    } else {
      const targetSrc = `${pdf.file}#toolbar=1&view=FitH`;
      if (el.pdfIframe.getAttribute('data-loaded-file') !== pdf.file || !el.pdfIframe.getAttribute('src')) {
        replacePdfIframeElement(targetSrc, pdf.file);
      }
    }
  }

  function renderPdfsScreen() {
    const subj = currentSubject();
    const list = getSubjectPdfs(subj.id);
    const activeIdx = state.activePdfIndex[subj.id];
    const hdr = subj.pdfsHeader || {};

    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.pdfsScreen.classList.remove('hidden');

    el.menuToggle.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.pdfsModeToggleBtn.classList.remove('hidden');
    el.pdfsModeToggleBtn.textContent = subj.curriculumBtnAr || (subj.hasSummary ? '📚 التلخيص والأسئلة' : '📝 بنك الأسئلة');

    if (subj.hasSheet) {
      el.ailabModeToggleBtn.classList.remove('hidden');
      el.ailabModeToggleBtn.textContent = '📝 الشيت الأول';
      el.pdfsGoSheetBtn.classList.remove('hidden');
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

    el.pdfsGrid.innerHTML = list
      .map((pdf, idx) => {
        const isActive = activeIdx === idx;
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
                ⬇ تحميل
              </a>
            </div>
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
    renderAll();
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
      window.trackAnalyticsEvent('topic_explain', {
        subject: isSheet ? 'ailab' : (subj ? subj.id : 'home'),
        lectureNum: isSheet ? 'sheet1' : (lec ? String(lec.number) : ''),
        lectureLabel: isSheet ? 'الشيت الأول المحلول' : (lec ? `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}` : ''),
        section: sectionName,
        itemKey: isSheet ? `ailab-sheet1-${key}` : `${subj ? subj.id : 'x'}-${key}`,
        itemLabel: btn.dataset.topicLabel || key
      });
    }
  }

  // Render AI Lab Sheet 1 View
  function renderAilabSheet() {
    unloadPdfIframe();
    const subj = SUBJECTS.ailab;
    const sheet = window.AILAB_SHEET1;
    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.remove('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.pdfsModeToggleBtn.classList.remove('hidden');
    el.pdfsModeToggleBtn.textContent = '📄 المحاضرات PDF';
    el.ailabModeToggleBtn.classList.remove('hidden');
    el.ailabModeToggleBtn.textContent = '📚 المنهج (6 محاضرات)';

    setBrandBadge(subj.badge);
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = 'الشيت الأول المحلول بالكامل بناءً على المحاضرات الرسمية';

    if (!sheet || !Array.isArray(sheet.questions)) {
      el.sheetQuickNav.innerHTML = '';
      el.sheetContainer.innerHTML = `
        <div class="subject-loading-card">
          <div class="subject-loading-spinner" aria-hidden="true"></div>
          <p class="subject-loading-title">جاري تحميل الشيت الأول المحلول...</p>
          <p class="subject-loading-sub">لحظة واحدة ويتم عرض كل الإجابات النموذجية</p>
        </div>
      `;
      const seq = ++navSeq;
      ensureSheetLoaded('ailab')
        .then(() => {
          if (seq === navSeq && state.subjectId === 'ailab' && getSubjectMode('ailab') === 'sheet') {
            renderAilabSheet();
          }
        })
        .catch(() => {
          if (seq === navSeq) {
            el.sheetContainer.innerHTML = '<div class="empty-state">تعذر تحميل بيانات الشيت الأول. تأكد من الاتصال بالإنترنت وحاول مرة أخرى.</div>';
          }
        });
      return;
    }

    el.sheetTitleEn.textContent = sheet.titleEn || 'Sheet 1 — Model Answers';
    el.sheetTitleAr.textContent = sheet.titleAr || 'الشيت الأول المحلول بالكامل';
    el.sheetKicker.textContent = sheet.subtitleAr || 'AI Lab · Soft Computing · الشيت الأول';

    el.sheetQuickNav.innerHTML = sheet.questions
      .map(
        (q) =>
          `<button class="chip-btn" data-sheet-jump="${escapeHtml(q.id)}" type="button">السؤال ${q.num}: ${escapeHtml(q.shortLabelAr || q.titleAr || '')}</button>`
      )
      .join('');

    el.sheetContainer.innerHTML = sheet.questions
      .map((q) => {
        const blocksHtml = (q.blocks || []).map(buildSummaryBlockHtml).join('');
        const refHtml = q.slideRef ? `<span class="sum-slide-ref" dir="ltr">${escapeHtml(q.slideRef)}</span>` : '';
        const explainHtml = buildTopicExplainHtml(q.id, q.detailExplainAr, `Sheet 1 · Q${q.num}: ${q.titleAr || q.titleEn}`);
        return `
          <article class="sum-card sheet-q-card" id="sheet-card-${escapeHtml(q.id)}">
            <div class="sum-card-head">
              <div>
                <h3 class="sum-head-en">Q${q.num}. ${escapeHtml(q.titleEn)}</h3>
                ${q.titleAr ? `<div class="sheet-q-ar">${escapeHtml(q.titleAr)}</div>` : ''}
              </div>
              <div class="sum-head-meta">
                <span class="sum-badge-sheet">حل نموذجي من المحاضرات</span>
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

    // Configure tabs based on subject
    const probCount = Array.isArray(lec.problems) ? lec.problems.length : 0;
    const showProblemsTab = Boolean(subj.hasProblems && probCount > 0);
    el.tabSummary.classList.toggle('hidden', !subj.hasSummary);
    el.tabProblems.classList.toggle('hidden', !showProblemsTab);
    if (el.tabProblemsLabel && showProblemsTab) {
      if (subj.problemsTabTitleAr) {
        el.tabProblemsLabel.textContent = `${subj.problemsTabTitleAr} (${probCount})`;
      } else {
        el.tabProblemsLabel.textContent = `مسائل المحاضرة بالحل والشرح (${probCount} مسائل)`;
      }
    }
    if (!showProblemsTab && state.activeTab === 'problems') {
      state.activeTab = 'mcq';
    }

    if (subj.hasSummary) {
      if (subj.id === 'ailab') {
        el.tabSummaryLabel.textContent = 'ملخص المحاضرة كامل';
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

    el.retryWrongBtn.classList.toggle('hidden', s.wrong === 0);

    el.summarySection.classList.toggle('hidden', state.activeTab !== 'summary');
    el.mcqSection.classList.toggle('hidden', state.activeTab !== 'mcq');
    el.problemsSection.classList.toggle('hidden', state.activeTab !== 'problems');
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
          <pre class="data-code-block">${escapeHtml(b.content || '')}</pre>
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
        const badgeHtml = subj.id === 'ailab'
          ? `<span class="sum-badge-ailab">ملخص المحاضرة الرسمي</span>`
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

  // Render single MCQ or True/False card HTML
  function buildMcqCardHtml(subjectId, lec, q, idx, hasMixedTypes = false) {
    const qType = getQuestionType(q);
    const isTf = qType === 'tf';
    const chosen = (state.answers[subjectId] || {})[qKey(lec.number, q.num)] || null;
    const isAnswered = Boolean(chosen);
    const isCorrect = chosen === q.answer;
    const hintKey = `${subjectId}-${lec.number}-${q.num}`;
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
        const optTextHtml = isTf
          ? `<span>${letter === 'T' ? 'True' : 'False'}</span><span class="tf-ar-sub" dir="rtl">${letter === 'T' ? 'صح ✓' : 'غلط ✗'}</span>`
          : formatRichInlineMath(text);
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

    return `
      <article class="mcq-card ${isTf ? 'is-tf-card' : ''}" id="mcq-card-${q.num}" data-qidx="${idx}">
        <div class="mcq-card-header">
          <div class="mcq-card-header-right">
            <span class="q-badge">سؤال ${q.num} من ${lec.mcqs.length}</span>
            ${typeTagHtml}
          </div>
          ${statusTag}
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
    const probExplainKey = `${subjectId || 'pattern'}-${lecNum || ''}-${prob.id}`;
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
              <span class="nb-page-tag">مثال / مسألة ${escapeHtml(prob.id)}</span>
              ${prob.slideRef ? `<span class="nb-slide-ref" dir="ltr">${escapeHtml(prob.slideRef)}</span>` : ''}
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
              <div class="problem-title-ar">مسألة ${escapeHtml(prob.id)} · ${escapeHtml(prob.titleAr)}</div>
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
      renderAilabSheet();
      return;
    }

    unloadPdfIframe();
    el.homeScreen.classList.add('hidden');
    el.subjectHubScreen.classList.add('hidden');
    el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.remove('hidden');
    el.menuToggle.classList.remove('hidden');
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
      el.ailabModeToggleBtn.textContent = '📝 الشيت الأول المحلول';
      el.sidebarAilabSheetBtn.classList.remove('hidden');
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
          if (seq !== navSeq || state.subjectId !== subj.id || getSubjectMode(subj.id) !== 'curriculum') return;
          const lec = currentLecture();
          if (lec && lec.mcqs) {
            const ansMap = state.answers[subj.id] || {};
            const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
            state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
          }
          renderAll();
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
    if (state.activeTab === 'summary' && subj.hasSummary) {
      renderSummarySection();
    } else if (state.activeTab === 'problems' && subj.hasProblems) {
      renderProblemsSection();
    } else {
      state.activeTab = 'mcq';
      renderMcqSection();
    }
  }

  // Deduplicated view tracker helper for lecture/section transitions
  let lastTrackedLectureSig = '';
  let lastTrackedSectionSig = '';

  function emitViewTracking() {
    if (typeof window.trackAnalyticsEvent !== 'function') return;
    const ctx = getAnalyticsContextSnapshot();
    if (!ctx.subject || ctx.subject === 'home') return;

    if (ctx.section && ['summary', 'mcq', 'problems', 'sheet', 'pdfs'].includes(ctx.section)) {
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
  // Browser History API Navigation Stack (PC & Mobile Back / Forward Support)
  // =========================================================================
  let isRestoringHistory = false;

  function getNavUrl(preserveHash) {
    return window.location.pathname + window.location.search + (preserveHash ? window.location.hash : '');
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
        pdfIndex: null
      };
    }
    const mode = getSubjectMode(sid);
    return {
      mnuAppNav: true,
      subjectId: sid,
      mode,
      lectureIndex: Number(state.lectureIndex[sid] || 0),
      activeTab: state.activeTab || SUBJECTS[sid].defaultTab || 'mcq',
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
    if (mode === 'hub' || mode === 'sheet') return `${sid}|${mode}`;
    if (mode === 'pdfs') {
      return `${sid}|pdfs|${snap.pdfIndex === null || snap.pdfIndex === undefined ? 'grid' : snap.pdfIndex}`;
    }
    return `${sid}|curriculum|${Number(snap.lectureIndex || 0)}|${snap.activeTab || ''}`;
  }

  function replaceNavHistory(preserveHash) {
    try {
      window.history.replaceState(buildHistorySnapshot(), '', getNavUrl(Boolean(preserveHash)));
    } catch (_) {}
  }

  function pushNavHistory() {
    if (isRestoringHistory) return;
    const snap = buildHistorySnapshot();
    const curr = window.history.state;
    const hasOverlay = Boolean(curr && typeof curr === 'object' && curr.mnuOverlay);
    try {
      if (hasOverlay) {
        if (historySig(snap) === historySig(curr)) {
          window.history.back();
          return;
        }
        window.history.replaceState(snap, '', getNavUrl(false));
        return;
      }
      if (curr && curr.mnuAppNav && historySig(snap) === historySig(curr)) return;
      window.history.pushState(snap, '', getNavUrl(false));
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

        if (mode === 'curriculum') {
          prefetchSubject(sid);
          const lec = currentLecture();
          if (lec && Array.isArray(lec.mcqs)) {
            const ansMap = state.answers[sid] || {};
            const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
            state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
          }
        } else if (mode === 'sheet') {
          ensureSheetLoaded(sid).catch(() => {});
        } else if (mode === 'hub') {
          prefetchSubject(sid);
        }
      } else {
        lastTrackedLectureSig = '';
        lastTrackedSectionSig = '';
      }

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

  window.addEventListener('popstate', (e) => {
    if (window.location.hash === '#owner-stats') return;
    const target = e.state;
    if (target && target.mnuAppNav) {
      if (target.mnuOverlay !== 'sidebar' && el.sidebar && el.sidebar.classList.contains('open')) {
        closeSidebar(true);
      }
      if (historySig(target) === historySig(buildHistorySnapshot())) {
        return;
      }
      applyHistorySnapshot(target);
      return;
    }
    if (el.sidebar && el.sidebar.classList.contains('open')) {
      closeSidebar(true);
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
    navSeq++;
    state.subjectId = subjectId;
    state.subjectMode[subjectId] = mode;
    if (mode === 'curriculum') {
      prefetchSubject(subjectId);
      state.activeTab = subj.defaultTab || 'mcq';
      state.typeFilter = 'all';
      state.filter = 'all';
      const lec = currentLecture();
      if (lec) {
        const ansMap = state.answers[subjectId] || {};
        const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
        state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
      }
    } else if (mode === 'sheet') {
      ensureSheetLoaded(subjectId).catch(() => {});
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

  function goHome() {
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
    state.lectureIndex[subj.id] = idx;
    state.activeTab = tab || subj.defaultTab || 'mcq';
    state.summaryFilter = 'all';
    state.typeFilter = 'all';
    state.filter = 'all';
    const lec = currentLecture();
    const ansMap = state.answers[subj.id] || {};
    const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
    state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
    saveState(subj.id);
    closeSidebar(true);
    renderAll();
    pushNavHistory();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(tab) {
    state.activeTab = tab;
    renderAll();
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

  if (el.subjectHubGrid) {
    el.subjectHubGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-enter-hub-mode]') || e.target.closest('[data-hub-mode]');
      if (!target || !state.subjectId) return;
      const mode = target.dataset.enterHubMode || target.dataset.hubMode;
      if (mode === 'curriculum' || mode === 'pdfs' || mode === 'sheet') {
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
        window.trackAnalyticsEvent('topic_explain', {
          subject: subj ? subj.id : 'pattern',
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
            subject: state.subjectId || 'dl',
            lectureNum: pdf.id || String(idx + 1),
            lectureLabel: pdf.labelAr || pdf.badgeEn || '',
            section: 'pdfs',
            itemKey: pdf.file || pdf.id || '',
            itemLabel: `${pdf.badgeEn || ''} — ${pdf.labelAr || pdf.titleEn || ''}`.replace(/^ — /, '')
          });
        }
        return;
      }
      const btn = e.target.closest('[data-open-pdf-idx]');
      if (!btn) return;
      openPdfAt(state.subjectId, Number(btn.dataset.openPdfIdx), true);
    });
  }

  if (el.pdfOpenTabLink) {
    el.pdfOpenTabLink.addEventListener('click', () => {
      const list = getSubjectPdfs(state.subjectId);
      const idx = state.activePdfIndex[state.subjectId];
      const pdf = typeof idx === 'number' ? list[idx] : null;
      if (pdf && typeof window.trackAnalyticsEvent === 'function') {
        window.trackAnalyticsEvent('pdf_view', {
          subject: state.subjectId || 'dl',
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
          subject: state.subjectId || 'dl',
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

  if (el.pdfCloseViewerBtn) {
    el.pdfCloseViewerBtn.addEventListener('click', () => {
      if (state.subjectId) state.activePdfIndex[state.subjectId] = null;
      renderPdfsScreen();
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
      renderCanvasPage(state.pdfPage);
    });
  }

  if (el.pdfZoomInBtn) {
    el.pdfZoomInBtn.addEventListener('click', () => {
      state.pdfZoom = Math.min(2.2, Math.round((state.pdfZoom + 0.15) * 100) / 100);
      renderCanvasPage(state.pdfPage);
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
      const btn = e.target.closest('.topic-explain-btn');
      if (!btn) return;
      toggleTopicExplainInPlace(btn, 'sheet');
    });
  }

  el.menuToggle.addEventListener('click', openSidebar);
  el.sidebarOverlay.addEventListener('click', () => closeSidebar(false));
  if (el.sidebarCloseBtn) el.sidebarCloseBtn.addEventListener('click', () => closeSidebar(false));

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
  el.summaryJumpQuizTop.addEventListener('click', () => switchTab('mcq'));
  el.summaryGoQuizBtn.addEventListener('click', () => switchTab('mcq'));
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
    saveState('cp');
    renderMcqSection();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
  });

  el.modeAllBtn.addEventListener('click', () => {
    state.viewMode = 'all';
    saveState('cp');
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
        renderCanvasPage(state.pdfPage);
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

    const inWorkspace = Boolean(state.subjectId) && mode === 'curriculum';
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

  // Live Auto-Update Checker (detects new deployments even on already-open tabs)
  let lastUpdateCheckAt = 0;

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
      const hadAutoRefresh = url.searchParams.has('r');
      if (url.searchParams.has('r') || url.searchParams.has('v')) {
        url.searchParams.delete('r');
        url.searchParams.delete('v');
        const qs = url.searchParams.toString();
        const clean = url.pathname + (qs ? `?${qs}` : '') + url.hash;
        window.history.replaceState(window.history.state, '', clean);
        if (hadAutoRefresh) {
          showUpdateToast('✓ تم تحديث المنصة تلقائياً لأحدث نسخة');
        }
      }
    } catch (_) {}
  }

  function forceFreshReload(verTag) {
    try {
      saveState();
      const url = new URL(window.location.href);
      url.searchParams.set('r', verTag || String(Date.now()));
      window.location.replace(url.toString());
    } catch (_) {
      window.location.reload();
    }
  }

  async function checkForUpdates(forceNow) {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
    const now = Date.now();
    if (!forceNow && now - lastUpdateCheckAt < 20000) return;
    lastUpdateCheckAt = now;

    try {
      const res = await fetch(`./version.json?t=${now}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const latest = data && data.version ? String(data.version) : '';
      const current = window.APP_VERSION ? String(window.APP_VERSION) : '';
      if (!latest || !current || latest === current) return;

      let alreadyTried = false;
      try {
        alreadyTried = sessionStorage.getItem('ai453_auto_reloaded_ver') === latest;
      } catch (_) {}

      if (!alreadyTried) {
        try {
          sessionStorage.setItem('ai453_auto_reloaded_ver', latest);
        } catch (_) {}
        forceFreshReload(latest);
        return;
      }

      const banner = document.getElementById('updateBanner');
      if (banner) banner.classList.remove('hidden');
    } catch (_) {}
  }

  const updateNowBtn = document.getElementById('updateNowBtn');
  if (updateNowBtn) {
    updateNowBtn.addEventListener('click', () => forceFreshReload(String(Date.now())));
  }

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) checkForUpdates(true);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdates(false);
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
      return { subject, lectureNum: 'sheet1', lectureLabel: 'الشيت الأول المحلول', section: 'sheet', item: 'Sheet 1', theme, viewMode };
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

  // Init (starts on Subject Picker Home Screen!)
  cleanCacheBustParam();
  initTheme();
  loadState();
  renderAll();
  replaceNavHistory(true);
  setTimeout(() => checkForUpdates(true), 2500);
  setInterval(() => checkForUpdates(false), 120000);
})();
