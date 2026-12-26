(function () {
  'use strict';

  const STORAGE_KEY = 'ai453_qbank_state_v1';
  const DL_STORAGE_KEY = 'dl_qbank_state_v1';
  const AILAB_STORAGE_KEY = 'ailab_qbank_state_v1';
  const THEME_KEY = 'ai453_qbank_theme_v1';

  const SUBJECTS = {
    cp: {
      id: 'cp',
      badge: 'AI453 · CP',
      titleAr: 'بنك أسئلة الإدراك الحاسوبي',
      subtitleAr: 'المحاضرات 1 إلى 8 · اختيار من متعدد + مسائل بالحل والشرح',
      sidebarTitle: 'المحاضرات (1 – 8)',
      storageKey: STORAGE_KEY,
      lectures: (window.AI453_LECTURES || []).slice().sort((a, b) => a.number - b.number),
      hasSummary: false,
      hasProblems: true,
      defaultTab: 'mcq'
    },
    dl: {
      id: 'dl',
      badge: 'DL · ANN',
      titleAr: 'مادة التعلم العميق — د. بلال أ. حامد',
      subtitleAr: 'التلخيص المنظّم (Weeks 1–6) + ملفات المحاضرات الأصلية PDF + أسئلة بالإنجليزية بشرح عربي مفصل',
      sidebarTitle: 'المحاضرات (1 – 6)',
      storageKey: DL_STORAGE_KEY,
      lectures: (window.DL_LECTURES || []).slice().sort((a, b) => a.number - b.number),
      hasSummary: true,
      hasProblems: false,
      hasHub: true,
      hasPdfs: true,
      defaultTab: 'summary'
    },
    ailab: {
      id: 'ailab',
      badge: 'AI Lab · SC',
      titleAr: 'مادة معمل الذكاء الاصطناعي — الحوسبة المرنة',
      subtitleAr: '6 محاضرات كاملة + ملفات المحاضرات الأصلية PDF + الشيت الأول المحلول + أسئلة MCQ',
      sidebarTitle: 'المحاضرات (1 – 6)',
      storageKey: AILAB_STORAGE_KEY,
      lectures: (window.AILAB_LECTURES || []).slice().sort((a, b) => a.number - b.number),
      hasSummary: true,
      hasProblems: false,
      hasHub: true,
      hasPdfs: true,
      defaultTab: 'summary'
    }
  };

  const isMobileTouch =
    typeof window !== 'undefined' &&
    ((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || ''));

  const state = {
    subjectId: null, // null = home screen | 'cp' | 'dl' | 'ailab'
    dlMode: 'hub', // 'hub' | 'curriculum' | 'pdfs'
    ailabMode: 'hub', // 'hub' | 'curriculum' | 'sheet' | 'pdfs'
    activePdfIndex: { dl: null, ailab: null },
    pdfViewerEngine: isMobileTouch ? 'canvas' : 'native', // 'native' | 'canvas'
    pdfZoom: 1.15,
    pdfPage: 1,
    pdfTotalPages: 1,
    lectureIndex: { cp: 0, dl: 0, ailab: 0 },
    activeTab: 'mcq', // 'summary' | 'mcq' | 'problems'
    summaryFilter: 'all', // 'all' | 'original' | 'supplement'
    viewMode: 'single', // 'single' | 'all'
    filter: 'all', // 'all' | 'unanswered' | 'wrong' | 'correct'
    currentQuestionIndex: 0,
    openHints: {}, // { "cp-1-1": true }
    openExplanations: {}, // { "cp-1-1": true }
    openTopicExplains: {}, // { "ail1-ps": true, "sh1-q1": true }
    answers: {
      cp: {}, // { "1-1": "C" }
      dl: {}, // { "1-1": "B" }
      ailab: {} // { "1-1": "A" }
    }
  };

  // Load saved progress for both subjects (preserving existing CP localStorage key!)
  function loadState() {
    try {
      const cpRaw = localStorage.getItem(STORAGE_KEY);
      if (cpRaw) {
        const parsed = JSON.parse(cpRaw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.answers && typeof parsed.answers === 'object') state.answers.cp = parsed.answers;
          if (typeof parsed.lectureIndex === 'number') state.lectureIndex.cp = parsed.lectureIndex;
          if (parsed.viewMode === 'single' || parsed.viewMode === 'all') state.viewMode = parsed.viewMode;
        }
      }
      const dlRaw = localStorage.getItem(DL_STORAGE_KEY);
      if (dlRaw) {
        const parsed = JSON.parse(dlRaw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.answers && typeof parsed.answers === 'object') state.answers.dl = parsed.answers;
          if (typeof parsed.lectureIndex === 'number') state.lectureIndex.dl = parsed.lectureIndex;
        }
      }
      const ailabRaw = localStorage.getItem(AILAB_STORAGE_KEY);
      if (ailabRaw) {
        const parsed = JSON.parse(ailabRaw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.answers && typeof parsed.answers === 'object') state.answers.ailab = parsed.answers;
          if (typeof parsed.lectureIndex === 'number') state.lectureIndex.ailab = parsed.lectureIndex;
        }
      }
    } catch (_) {}
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers: state.answers.cp,
          lectureIndex: state.lectureIndex.cp,
          viewMode: state.viewMode
        })
      );
      localStorage.setItem(
        DL_STORAGE_KEY,
        JSON.stringify({
          answers: state.answers.dl,
          lectureIndex: state.lectureIndex.dl
        })
      );
      localStorage.setItem(
        AILAB_STORAGE_KEY,
        JSON.stringify({
          answers: state.answers.ailab,
          lectureIndex: state.lectureIndex.ailab
        })
      );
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

  // Upgrade raw ASCII subscripts/superscripts cleanly to semantic <sub>/<sup>
  function formatRichInlineMath(str) {
    let s = escapeHtml(str);
    s = s.replace(/([A-Za-z0-9\)])_\{([^}]+)\}/g, '$1<sub>$2</sub>');
    s = s.replace(/([A-Za-z0-9\)])\^\{([^}]+)\}/g, '$1<sup>$2</sup>');
    s = s.replace(/\be\^\(([^)]+)\)/g, 'e<sup>$1</sup>');
    s = s.replace(/\b2\^S\b/g, '2<sup>S</sup>');
    s = s.replace(/\b([A-Za-z])_(min|max|new|old|av|avg|true|eff|single|inputs)\b/g, '$1<sub>$2</sub>');
    s = s.replace(/\bf_(s|max)\b/g, 'f<sub>$1</sub>');
    s = s.replace(/\b(x̂|γ|β|y)\^\(([^)]+)\)/g, '$1<sup>($2)</sup>');
    return s;
  }

  // Render formula / worked-example math using KaTeX when LaTeX is provided, else rich notebook math
  function renderMathBlock(rawMath, latexStr, isDisplay = true) {
    if (latexStr && typeof window.katex !== 'undefined' && typeof window.katex.renderToString === 'function') {
      try {
        const rendered = window.katex.renderToString(String(latexStr), {
          displayMode: isDisplay,
          throwOnError: false,
          strict: false
        });
        return `<div class="katex-notebook-math" dir="ltr">${rendered}</div>`;
      } catch (_) {}
    }
    return `<div class="sum-formula-math" dir="ltr">${formatRichInlineMath(rawMath || '')}</div>`;
  }

  // Format Arabic text so inline code & math formulas stay cleanly LTR (fixing ms/m & √ bugs!)
  function formatArabicText(str) {
    const rawLines = String(str ?? '').split('\n');
    return rawLines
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

        const unitPat = '(?:px|mm|cm|ms|m|s|Hz|dB|fps|g|steps\\/min|kB|MB|GB|M|k)';
        const atomPat = `(?:√\\([^()\\u0600-\\u06FF]+\\)|√\\d+(?:[.,]\\d+)?|\\|[^|\\u0600-\\u06FF]+\\||[+−±]?\\d+(?:[.,]\\d+)?(?:\\s*[%°]|(?:\\s+${unitPat}\\b))?|\\([^()\\u0600-\\u06FF]*[×÷+−\\-=≈<>≤≥][^()\\u0600-\\u06FF]*\\))`;
        const rhsAtomPat = `(?:√\\([^()\\u0600-\\u06FF]+\\)|√\\d+(?:[.,]\\d+)?|\\|[^|\\u0600-\\u06FF]+\\||\\([^()\\u0600-\\u06FF]+\\)|[A-Za-z_][A-Za-z0-9_₀₁₂₃ₛₘₐₓ]*|[+−±]?\\d+(?:[.,]\\d+)?(?:\\s*[%°]|(?:\\s+${unitPat}\\b))?)`;
        const mathRegex = new RegExp(
          `(?:[A-Za-z_∇∂φσ][A-Za-z0-9_₀₁₂₃ₛₘₐₓ]*\\s*(?:\\([^()\\u0600-\\u06FF]*\\))?\\s*(?:[=≈<>≤≥]|&lt;|&gt;)\\s*)?${atomPat}(?:\\s*(?:×|÷|\\+|−|≈|=|≤|≥|&lt;|&gt;|\\/|→|·)\\s*${rhsAtomPat})+`,
          'g'
        );

        work = work.replace(mathRegex, (match) => {
          const idx = placeholders.length;
          placeholders.push(`<span class="ltr-inline" dir="ltr">${match.trim()}</span>`);
          return `\u0000CODE${idx}\u0000`;
        });

        work = work.replace(
          new RegExp(`(^|[\\s(:،])([+−±]?√\\d+(?:[.,]\\d+)?|[+−±]\\d+(?:[.,]\\d+)?(?:\\s*(?:%|°|${unitPat}\\b))?)`, 'g'),
          (_, lead, val) => {
            const idx = placeholders.length;
            placeholders.push(`<span class="ltr-inline" dir="ltr">${val}</span>`);
            return `${lead}\u0000CODE${idx}\u0000`;
          }
        );

        return work.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)]);
      })
      .join('\n');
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

  function getLectureStats(subjectId, lec) {
    const ansMap = state.answers[subjectId] || {};
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of lec.mcqs || []) {
      const chosen = ansMap[qKey(lec.number, q.num)];
      if (chosen) {
        answered++;
        if (chosen === q.answer) correct++;
        else wrong++;
      }
    }
    return { total: (lec.mcqs || []).length, answered, correct, wrong };
  }

  function getSubjectStats(subjectId) {
    const subj = SUBJECTS[subjectId];
    let total = 0;
    let answered = 0;
    let correct = 0;
    for (const lec of subj.lectures) {
      const s = getLectureStats(subjectId, lec);
      total += s.total;
      answered += s.answered;
      correct += s.correct;
    }
    return { total, answered, correct };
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
    homeCpProgress: document.getElementById('homeCpProgress'),
    homeCpBar: document.getElementById('homeCpBar'),
    homeDlProgress: document.getElementById('homeDlProgress'),
    homeDlBar: document.getElementById('homeDlBar'),
    homeDlMcqCount: document.getElementById('homeDlMcqCount'),
    homeAilabProgress: document.getElementById('homeAilabProgress'),
    homeAilabBar: document.getElementById('homeAilabBar'),
    homeAilabMcqCount: document.getElementById('homeAilabMcqCount'),

    dlHubScreen: document.getElementById('dlHubScreen'),
    dlHubGrid: document.getElementById('dlHubGrid'),
    hubDlProgress: document.getElementById('hubDlProgress'),
    hubDlMcqCount: document.getElementById('hubDlMcqCount'),

    ailabHubScreen: document.getElementById('ailabHubScreen'),
    ailabHubGrid: document.getElementById('ailabHubGrid'),
    hubAilabProgress: document.getElementById('hubAilabProgress'),
    hubAilabMcqCount: document.getElementById('hubAilabMcqCount'),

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
    filterGroup: document.getElementById('filterGroup'),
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

    problemsIntroDesc: document.getElementById('problemsIntroDesc'),
    backToMcqBtn: document.getElementById('backToMcqBtn'),
    problemsContainer: document.getElementById('problemsContainer'),
    prevLectureBtn: document.getElementById('prevLectureBtn'),
    nextLectureBtn: document.getElementById('nextLectureBtn')
  };

  function openSidebar() {
    el.sidebar.classList.add('open');
    el.sidebarOverlay.classList.remove('hidden');
  }

  function closeSidebar() {
    el.sidebar.classList.remove('open');
    el.sidebarOverlay.classList.add('hidden');
  }

  function unloadPdfIframe() {
    if (!el.pdfIframe) return;
    if (el.pdfIframe.getAttribute('src') || el.pdfIframe.getAttribute('data-loaded-file')) {
      el.pdfIframe.src = 'about:blank';
      el.pdfIframe.removeAttribute('src');
      el.pdfIframe.removeAttribute('data-loaded-file');
    }
  }

  // Render Home Screen
  function renderHome() {
    unloadPdfIframe();
    el.homeScreen.classList.remove('hidden');
    if (el.dlHubScreen) el.dlHubScreen.classList.add('hidden');
    el.ailabHubScreen.classList.add('hidden');
    if (el.pdfsScreen) el.pdfsScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    if (el.pdfsModeToggleBtn) el.pdfsModeToggleBtn.classList.add('hidden');
    el.ailabModeToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.add('hidden');
    el.globalStatsWrap.classList.add('hidden');

    setBrandBadge('MNU · AI');
    el.brandTitle.textContent = 'منصة المراجعة والأسئلة التفاعلية';
    el.brandSubtitle.textContent = 'اختر المادة للبدء · تلخيصات منظمة + ملفات المحاضرات PDF + بنوك أسئلة بشرح عربي مفصل';

    const cpStats = getSubjectStats('cp');
    el.homeCpProgress.textContent = `${cpStats.answered} / ${cpStats.total}`;
    el.homeCpBar.style.width = `${cpStats.total ? Math.round((cpStats.answered / cpStats.total) * 100) : 0}%`;

    const dlStats = getSubjectStats('dl');
    el.homeDlProgress.textContent = `${dlStats.answered} / ${dlStats.total}`;
    el.homeDlBar.style.width = `${dlStats.total ? Math.round((dlStats.answered / dlStats.total) * 100) : 0}%`;
    el.homeDlMcqCount.textContent = `${dlStats.total} سؤال MCQ`;

    const ailabStats = getSubjectStats('ailab');
    if (el.homeAilabProgress) {
      el.homeAilabProgress.textContent = `${ailabStats.answered} / ${ailabStats.total}`;
      el.homeAilabBar.style.width = `${ailabStats.total ? Math.round((ailabStats.answered / ailabStats.total) * 100) : 0}%`;
      el.homeAilabMcqCount.textContent = `${ailabStats.total} سؤال MCQ`;
    }
  }

  // Render Deep Learning Entry Chooser Hub
  function renderDlHub() {
    unloadPdfIframe();
    const subj = SUBJECTS.dl;
    el.homeScreen.classList.add('hidden');
    el.dlHubScreen.classList.remove('hidden');
    el.ailabHubScreen.classList.add('hidden');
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

    const dlStats = getSubjectStats('dl');
    if (el.hubDlProgress) {
      el.hubDlProgress.textContent = `${dlStats.answered} / ${dlStats.total}`;
      el.hubDlMcqCount.textContent = `${dlStats.total} سؤال MCQ`;
    }
  }

  // Render AI Lab Entry Chooser Hub
  function renderAilabHub() {
    unloadPdfIframe();
    const subj = SUBJECTS.ailab;
    el.homeScreen.classList.add('hidden');
    el.dlHubScreen.classList.add('hidden');
    el.ailabHubScreen.classList.remove('hidden');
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

    const ailabStats = getSubjectStats('ailab');
    if (el.hubAilabProgress) {
      el.hubAilabProgress.textContent = `${ailabStats.answered} / ${ailabStats.total}`;
      el.hubAilabMcqCount.textContent = `${ailabStats.total} سؤال MCQ`;
    }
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
        el.pdfIframe.setAttribute('data-loaded-file', pdf.file);
        el.pdfIframe.src = targetSrc;
      }
    }
  }

  function renderPdfsScreen() {
    const subj = currentSubject();
    const list = getSubjectPdfs(subj.id);
    const activeIdx = state.activePdfIndex[subj.id];

    el.homeScreen.classList.add('hidden');
    el.dlHubScreen.classList.add('hidden');
    el.ailabHubScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.pdfsScreen.classList.remove('hidden');

    el.menuToggle.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.pdfsModeToggleBtn.classList.remove('hidden');
    el.pdfsModeToggleBtn.textContent = '📚 التلخيص والأسئلة';

    if (subj.id === 'ailab') {
      el.ailabModeToggleBtn.classList.remove('hidden');
      el.ailabModeToggleBtn.textContent = '📝 الشيت الأول';
      el.pdfsGoSheetBtn.classList.remove('hidden');
      el.pdfsGoCurriculumBtn.className = 'btn-primary btn-ailab';
      el.pdfsGoCurriculumBtn.textContent = '📚 الذهاب للتلخيص والمنهج (6 محاضرات) ←';
      el.pdfsKicker.textContent = 'AI Lab · Soft Computing · المحاضرات الأصلية PDF';
      el.pdfsTitleEn.textContent = 'AI Lab — Original Lecture Slides (6 PDFs)';
      el.pdfsTitleAr.textContent = 'ملفات المحاضرات الستة الأصلية — فتح مباشر من المتصفح';
      el.pdfsBackHubBtn.textContent = '⇄ شاشة اختيار AI Lab';
    } else {
      el.ailabModeToggleBtn.classList.add('hidden');
      el.pdfsGoSheetBtn.classList.add('hidden');
      el.pdfsGoCurriculumBtn.className = 'btn-primary btn-dl';
      el.pdfsGoCurriculumBtn.textContent = '📚 الذهاب للتلخيص والأسئلة (6 محاضرات / 7 أجزاء) ←';
      el.pdfsKicker.textContent = 'Deep Learning · د. بلال أ. حامد · المحاضرات الأصلية PDF';
      el.pdfsTitleEn.textContent = 'Deep Learning — Original Lecture Slides (7 PDFs)';
      el.pdfsTitleAr.textContent = 'ملفات المحاضرات الأصلية (الأسابيع 1 إلى 6 شاملة Week 6 الجزأين) — فتح مباشر من المتصفح';
      el.pdfsBackHubBtn.textContent = '⇄ شاشة اختيار Deep Learning';
    }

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
              <a class="btn-sm btn-outline" href="${escapeHtml(pdf.file)}" target="_blank" rel="noopener" data-pdf-action="view" data-pdf-idx="${idx}">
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
    if (subjectId === 'dl') state.dlMode = 'pdfs';
    if (subjectId === 'ailab') state.ailabMode = 'pdfs';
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
    closeSidebar();
    renderAll();
    if (scrollToViewer && el.pdfViewerPanel) {
      setTimeout(() => {
        el.pdfViewerPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  }

  // Build Collapsible Detailed Arabic Topic Explanation Button & Panel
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
          <span>${isOpen ? 'إخفاء شرح التوبك بالتفصيل' : 'عرض شرح التوبك بالتفصيل بالعربي'}</span>
        </button>
        ${
          isOpen
            ? `<div class="topic-explain-panel">
                <div class="topic-explain-head">${bookSvg}<span>الشرح التفصيلي للتوبك بالعربي</span></div>
                ${detailObj.summary ? `<p class="topic-explain-summary">${formatArabicText(detailObj.summary)}</p>` : ''}
                ${pointsHtml}
                ${tipHtml}
              </div>`
            : ''
        }
      </div>
    `;
  }

  // Render AI Lab Sheet 1 View
  function renderAilabSheet() {
    unloadPdfIframe();
    const subj = SUBJECTS.ailab;
    const sheet = window.AILAB_SHEET1;
    el.homeScreen.classList.add('hidden');
    el.dlHubScreen.classList.add('hidden');
    el.ailabHubScreen.classList.add('hidden');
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
      el.sheetContainer.innerHTML = '<div class="empty-state">لم يتم تحميل بيانات الشيت الأول.</div>';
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

    el.sidebarTitle.textContent = subj.sidebarTitle;
    el.sidebarSub.textContent = subj.hasProblems
      ? `${g.total} سؤال · 24 مسألة`
      : `تلخيص كامل · ${g.total} سؤال`;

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
    el.tabSummary.classList.toggle('hidden', !subj.hasSummary);
    el.tabProblems.classList.toggle('hidden', !subj.hasProblems);

    if (subj.hasSummary) {
      if (subj.id === 'ailab') {
        el.tabSummaryLabel.textContent = 'ملخص المحاضرة كامل';
      } else {
        el.tabSummaryLabel.textContent = lec.number >= 5
          ? `تلخيص ${lecLabelAr(lec)} كامل`
          : 'ملخص المحاضرة المنظّم + المستكمل';
      }
      el.tabMcqNum.textContent = '2';
      el.tabMcqLabel.textContent = `أسئلة المحاضرة (${s.total} سؤال)`;
    } else {
      el.tabMcqNum.textContent = '1';
      el.tabMcqLabel.textContent = `أسئلة الاختيار من متعدد (${s.total} سؤال)`;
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
      const pdfList = getSubjectPdfs(subj.id);
      const matchIdx = lec.pdfId
        ? pdfList.findIndex((p) => p.id === lec.pdfId)
        : pdfList.findIndex((p) => p.lectureNum === lec.number);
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
        : 'نهاية المحاضرات الست ✓';
  }

  // Render single MCQ card HTML
  function buildMcqCardHtml(subjectId, lec, q, idx) {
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
                  <div class="hint-sub-title">معنى وفهم السؤال</div>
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

    const letters = ['A', 'B', 'C', 'D'];
    const optionsHtml = letters
      .map((letter) => {
        const text = q.options[letter];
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
        return `
          <button
            class="option-btn ${cls}"
            data-qnum="${q.num}"
            data-option="${letter}"
            ${isAnswered ? 'disabled' : ''}
            type="button"
          >
            <span class="opt-letter">${letter}</span>
            <span class="opt-text">${formatRichInlineMath(text)}</span>
            ${mark}
          </button>
        `;
      })
      .join('');

    let explanationHtml = '';
    if (isAnswered) {
      const verdictClass = isCorrect ? 'correct' : 'wrong';
      const verdictMsg = isCorrect
        ? `✓ إجابتك صحيحة! الاختيار (${q.answer}) هو الإجابة السليمة.`
        : `✗ إجابتك (${chosen}) غير صحيحة — الإجابة الصحيحة هي (${q.answer}).`;

      const exp = q.explanationAr || {};
      const qExplainText = exp.questionExplain || (rawHint && typeof rawHint === 'object' ? rawHint.questionExplain : '');
      const qExplainHtml = qExplainText
        ? `<div class="explain-q-card">
            <div class="explain-step-head explain-step-q">
              <span class="explain-step-badge">1</span>
              <span>أولاً: شرح وفهم السؤال</span>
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
        othersHtml = `
          <div class="explain-others">
            <div class="explain-step-head explain-step-wrong">
              <span class="explain-step-badge">${qExplainText ? '3' : '2'}</span>
              <span>${qExplainText ? 'ثالثاً: ليه باقي الاختيارات غلط؟' : 'ليه باقي الاختيارات غلط؟'}</span>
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
      <article class="mcq-card" id="mcq-card-${q.num}" data-qidx="${idx}">
        <div class="mcq-card-header">
          <span class="q-badge">سؤال ${q.num} من ${lec.mcqs.length}</span>
          ${statusTag}
        </div>
        <p class="q-text-en">${q.num}. ${formatRichInlineMath(q.questionEn)}</p>
        ${hintHtml}
        <div class="options-list">${optionsHtml}</div>
        ${explanationHtml}
      </article>
    `;
  }

  // Render MCQ Section
  function renderMcqSection() {
    const subj = currentSubject();
    const lec = currentLecture();
    const s = getLectureStats(subj.id, lec);
    const ansMap = state.answers[subj.id] || {};
    const lecIdx = state.lectureIndex[subj.id];

    el.modeSingleBtn.classList.toggle('active', state.viewMode === 'single');
    el.modeAllBtn.classList.toggle('active', state.viewMode === 'all');
    el.filterGroup.classList.toggle('hidden', state.viewMode !== 'all');
    el.singleNavBar.classList.toggle('hidden', state.viewMode !== 'single');

    el.filterGroup.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === state.filter);
    });

    // Dynamic grid columns for question map
    el.questionMap.style.gridTemplateColumns = '';
    el.questionMap.innerHTML = lec.mcqs
      .map((q, idx) => {
        const chosen = ansMap[qKey(lec.number, q.num)];
        let cls = '';
        if (chosen) cls = chosen === q.answer ? 'correct' : 'wrong';
        if (state.viewMode === 'single' && idx === state.currentQuestionIndex) {
          cls += ' current';
        }
        return `<button class="q-dot ${cls}" data-qidx="${idx}" type="button" title="سؤال ${q.num}">${q.num}</button>`;
      })
      .join('');

    const allDone = s.answered === s.total && s.total > 0;
    el.lectureDoneBanner.classList.toggle('hidden', !allDone);
    if (allDone) {
      const pct = Math.round((s.correct / s.total) * 100);
      el.completionTitle.textContent = `ممتاز! أنهيت أسئلة ${lecLabelAr(lec)} بنسبة ${pct}% (${s.correct} من ${s.total})`;
      if (subj.hasProblems) {
        el.completionDesc.textContent =
          s.wrong === 0
            ? 'درجة نهائية! دلوقتي تقدر تراجع مسائل المحاضرة بالحل المباشر والشرح المفصل بالعربي.'
            : `عندك ${s.wrong} أسئلة غلط تقدر تراجعها أو تعيدها، ودلوقتي جاهز تشوف مسائل المحاضرة بالحل المباشر والشرح المفصل.`;
        el.goToNextAfterQuiz.textContent = 'عرض مسائل المحاضرة بالحل والشرح ←';
        el.goToNextAfterQuiz.classList.remove('hidden');
      } else if (lecIdx < subj.lectures.length - 1) {
        el.completionDesc.textContent =
          s.wrong === 0
            ? 'درجة نهائية! جاهز تكمل للمحاضرة اللي بعدها.'
            : `عندك ${s.wrong} أسئلة غلط تقدر تراجعها أو تعيدها، أو تنتقل للمحاضرة التالية.`;
        el.goToNextAfterQuiz.textContent = `انتقل إلى ${lecLabelAr(subj.lectures[lecIdx + 1])} ←`;
        el.goToNextAfterQuiz.classList.remove('hidden');
      } else {
        el.completionDesc.textContent = subj.id === 'ailab'
          ? 'مبروك! أنهيت كل أسئلة المحاضرات الست في مادة AI Lab!'
          : 'مبروك! أنهيت كل أسئلة المحاضرات الست في مادة التعلم العميق!';
        el.goToNextAfterQuiz.textContent = 'العودة لاختيار المادة ←';
        el.goToNextAfterQuiz.classList.remove('hidden');
      }
    }

    if (state.viewMode === 'single') {
      const idx = Math.max(0, Math.min(state.currentQuestionIndex, lec.mcqs.length - 1));
      state.currentQuestionIndex = idx;
      const q = lec.mcqs[idx];
      el.mcqContainer.innerHTML = buildMcqCardHtml(subj.id, lec, q, idx);

      el.prevQBtn.disabled = idx === 0;
      el.singleCounter.textContent = `سؤال ${q.num} من ${lec.mcqs.length}`;
      if (idx === lec.mcqs.length - 1) {
        if (subj.hasProblems) {
          el.nextQBtn.textContent = 'انتقل لمسائل المحاضرة بالحل والشرح ←';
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
      const filtered = lec.mcqs
        .map((q, idx) => ({ q, idx }))
        .filter(({ q }) => {
          const chosen = ansMap[qKey(lec.number, q.num)];
          if (state.filter === 'unanswered') return !chosen;
          if (state.filter === 'correct') return chosen && chosen === q.answer;
          if (state.filter === 'wrong') return chosen && chosen !== q.answer;
          return true;
        });

      if (filtered.length === 0) {
        el.mcqContainer.innerHTML = `<div class="empty-state">لا توجد أسئلة مطابقة لهذا الفلتر حالياً.</div>`;
      } else {
        const footerBtnLabel = subj.hasProblems
          ? `انتقل إلى مسائل المحاضرة ${lec.number} بالحل المباشر والشرح المفصل ←`
          : lecIdx < subj.lectures.length - 1
            ? `انتقل إلى ${lecLabelAr(subj.lectures[lecIdx + 1])}: ${subj.lectures[lecIdx + 1].titleAr} ←`
            : 'العودة لاختيار المادة ←';
        el.mcqContainer.innerHTML =
          filtered.map(({ q, idx }) => buildMcqCardHtml(subj.id, lec, q, idx)).join('') +
          `<div class="single-nav-bar" style="justify-content:center;">
            <button id="allModeGoNextBtn" class="btn-primary" type="button">${escapeHtml(footerBtnLabel)}</button>
          </div>`;
      }
    }
  }

  // Render CP Problems Section
  function renderProblemsSection() {
    const subj = currentSubject();
    const lec = currentLecture();
    const s = getLectureStats(subj.id, lec);
    const lecIdx = state.lectureIndex[subj.id];

    if (s.answered === s.total && s.total > 0) {
      el.problemsIntroDesc.textContent = `أنهيت أسئلة الاختيار في المحاضرة ${lec.number} بنتيجة ${s.correct} / ${s.total} — إليك الـ 3 مسائل بالحل النموذجي المباشر، وتحته الشرح المفصل بالعربي لكل نقطة.`;
    } else {
      el.problemsIntroDesc.textContent = `مسائل المحاضرة ${lec.number} (3 مسائل): كل مسألة بنصها الكامل، وتحتها الحل المباشر على طول، ووراه الشرح بالعربي بالتفصيل.`;
    }

    el.problemsContainer.innerHTML = (lec.problems || [])
      .map((prob) => {
        const statementPartsHtml = prob.parts
          .map((p) => `<li><span class="part-letter">${escapeHtml(p.label)}.</span>${formatRichInlineMath(p.questionEn)}</li>`)
          .join('');
        const directSolutionsHtml = prob.parts
          .map((p) => `<div class="direct-sol-item"><span class="sol-label">${escapeHtml(p.label)}.</span>${formatRichInlineMath(p.directSolutionEn)}</div>`)
          .join('');
        const arabicExplainPartsHtml = prob.parts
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
    el.prevLectureBtn.textContent = lecIdx > 0 ? `→ المحاضرة ${subj.lectures[lecIdx - 1].number}` : '→ المحاضرة السابقة';
    el.nextLectureBtn.textContent =
      lecIdx < subj.lectures.length - 1
        ? `المحاضرة ${subj.lectures[lecIdx + 1].number}: ${subj.lectures[lecIdx + 1].titleAr} ←`
        : 'نهاية المحاضرات الثمانية ✓';
  }

  function renderAll() {
    if (!state.subjectId) {
      renderHome();
      return;
    }
    const subj = currentSubject();

    if (subj.id === 'dl' && state.dlMode === 'hub') {
      renderDlHub();
      return;
    }
    if (subj.id === 'dl' && state.dlMode === 'pdfs') {
      renderPdfsScreen();
      return;
    }
    if (subj.id === 'ailab' && state.ailabMode === 'hub') {
      renderAilabHub();
      return;
    }
    if (subj.id === 'ailab' && state.ailabMode === 'sheet') {
      renderAilabSheet();
      return;
    }
    if (subj.id === 'ailab' && state.ailabMode === 'pdfs') {
      renderPdfsScreen();
      return;
    }

    unloadPdfIframe();
    el.homeScreen.classList.add('hidden');
    el.dlHubScreen.classList.add('hidden');
    el.ailabHubScreen.classList.add('hidden');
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

    if (subj.id === 'ailab') {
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

    if (!subj.lectures.length) {
      el.mcqContainer.innerHTML = '<div class="empty-state">لم يتم تحميل بيانات المحاضرات.</div>';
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

  function enterSubject(subjectId) {
    state.subjectId = subjectId;
    const subj = SUBJECTS[subjectId];
    if (subjectId === 'dl') {
      state.dlMode = 'hub';
    }
    if (subjectId === 'ailab') {
      state.ailabMode = 'hub';
    }
    state.activeTab = subj.defaultTab;
    state.summaryFilter = 'all';
    state.filter = 'all';
    const lec = currentLecture();
    if (lec) {
      const ansMap = state.answers[subjectId] || {};
      const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
      state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
    }
    closeSidebar();
    renderAll();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setDlMode(mode) {
    state.subjectId = 'dl';
    state.dlMode = mode;
    if (mode === 'curriculum') {
      state.activeTab = 'summary';
      const lec = currentLecture();
      if (lec) {
        const ansMap = state.answers.dl || {};
        const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
        state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
      }
    }
    closeSidebar();
    renderAll();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setAilabMode(mode) {
    state.subjectId = 'ailab';
    state.ailabMode = mode;
    if (mode === 'curriculum') {
      state.activeTab = 'summary';
      const lec = currentLecture();
      if (lec) {
        const ansMap = state.answers.ailab || {};
        const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
        state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
      }
    }
    closeSidebar();
    renderAll();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goHome() {
    state.subjectId = null;
    lastTrackedLectureSig = '';
    lastTrackedSectionSig = '';
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    closeSidebar();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectLecture(idx, tab) {
    const subj = currentSubject();
    state.lectureIndex[subj.id] = idx;
    state.activeTab = tab || subj.defaultTab;
    state.summaryFilter = 'all';
    state.filter = 'all';
    const lec = currentLecture();
    const ansMap = state.answers[subj.id] || {};
    const firstUnanswered = lec.mcqs.findIndex((q) => !ansMap[qKey(lec.number, q.num)]);
    state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
    saveState();
    closeSidebar();
    renderAll();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(tab) {
    state.activeTab = tab;
    renderAll();
    emitViewTracking();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAfterQuizAction() {
    const subj = currentSubject();
    const lecIdx = state.lectureIndex[subj.id];
    if (subj.hasProblems) {
      switchTab('problems');
    } else if (lecIdx < subj.lectures.length - 1) {
      selectLecture(lecIdx + 1, subj.defaultTab);
    } else {
      goHome();
    }
  }

  function handleOptionClick(qNum, optionLetter) {
    const subj = currentSubject();
    const lec = currentLecture();
    const key = qKey(lec.number, qNum);
    if (state.answers[subj.id][key]) return;
    state.answers[subj.id][key] = optionLetter;
    saveState();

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

      const stats = getLectureStats(subj.id, lec);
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
    renderMcqSection();
  }

  // Event Listeners
  el.homeBrandBtn.addEventListener('click', goHome);
  el.switchSubjectBtn.addEventListener('click', goHome);
  el.sidebarSwitchBtn.addEventListener('click', goHome);

  document.getElementById('subjectGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-enter-subject]') || e.target.closest('[data-subject]');
    if (!btn) return;
    const sid = btn.dataset.enterSubject || btn.dataset.subject;
    if (sid && SUBJECTS[sid]) enterSubject(sid);
  });

  if (el.dlHubGrid) {
    el.dlHubGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-enter-dl]') || e.target.closest('[data-dl-mode]');
      if (!target) return;
      const mode = target.dataset.enterDl || target.dataset.dlMode;
      if (mode === 'curriculum' || mode === 'pdfs') setDlMode(mode);
    });
  }

  if (el.ailabHubGrid) {
    el.ailabHubGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-enter-ailab]') || e.target.closest('[data-ailab-mode]');
      if (!target) return;
      const mode = target.dataset.enterAilab || target.dataset.ailabMode;
      if (mode === 'curriculum' || mode === 'sheet' || mode === 'pdfs') setAilabMode(mode);
    });
  }

  if (el.pdfsModeToggleBtn) {
    el.pdfsModeToggleBtn.addEventListener('click', () => {
      if (state.subjectId === 'dl') {
        setDlMode(state.dlMode === 'pdfs' ? 'curriculum' : 'pdfs');
      } else if (state.subjectId === 'ailab') {
        setAilabMode(state.ailabMode === 'pdfs' ? 'curriculum' : 'pdfs');
      }
    });
  }

  if (el.ailabModeToggleBtn) {
    el.ailabModeToggleBtn.addEventListener('click', () => {
      setAilabMode(state.ailabMode === 'sheet' ? 'curriculum' : 'sheet');
    });
  }

  if (el.sidebarPdfsBtn) {
    el.sidebarPdfsBtn.addEventListener('click', () => {
      if (state.subjectId === 'dl') setDlMode('pdfs');
      else if (state.subjectId === 'ailab') setAilabMode('pdfs');
    });
  }

  if (el.sidebarAilabSheetBtn) {
    el.sidebarAilabSheetBtn.addEventListener('click', () => setAilabMode('sheet'));
  }

  if (el.sheetGoCurriculumBtn) {
    el.sheetGoCurriculumBtn.addEventListener('click', () => setAilabMode('curriculum'));
  }

  if (el.sheetGoPdfsBtn) {
    el.sheetGoPdfsBtn.addEventListener('click', () => setAilabMode('pdfs'));
  }

  if (el.sheetBackHubBtn) {
    el.sheetBackHubBtn.addEventListener('click', () => setAilabMode('hub'));
  }

  if (el.pdfsGoCurriculumBtn) {
    el.pdfsGoCurriculumBtn.addEventListener('click', () => {
      if (state.subjectId === 'dl') setDlMode('curriculum');
      else if (state.subjectId === 'ailab') setAilabMode('curriculum');
    });
  }

  if (el.pdfsGoSheetBtn) {
    el.pdfsGoSheetBtn.addEventListener('click', () => setAilabMode('sheet'));
  }

  if (el.pdfsBackHubBtn) {
    el.pdfsBackHubBtn.addEventListener('click', () => {
      if (state.subjectId === 'dl') setDlMode('hub');
      else if (state.subjectId === 'ailab') setAilabMode('hub');
    });
  }

  if (el.summaryOpenPdfBtn) {
    el.summaryOpenPdfBtn.addEventListener('click', () => {
      const idx = Number(el.summaryOpenPdfBtn.dataset.pdfIdx || 0);
      openPdfAt(state.subjectId, idx, true);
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
    const key = btn.dataset.topicExplainKey;
    const willOpen = !state.openTopicExplains[key];
    state.openTopicExplains[key] = willOpen;
    if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
      const subj = currentSubject();
      const lec = currentLecture();
      window.trackAnalyticsEvent('topic_explain', {
        subject: subj ? subj.id : 'home',
        lectureNum: lec ? String(lec.number) : '',
        lectureLabel: lec ? `${lecLabelAr(lec)} — ${lec.titleAr || lec.titleEn || ''}` : '',
        section: 'summary',
        itemKey: `${subj ? subj.id : 'x'}-${key}`,
        itemLabel: btn.dataset.topicLabel || key
      });
    }
    renderSummarySection();
  });

  if (el.sheetContainer) {
    el.sheetContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.topic-explain-btn');
      if (!btn) return;
      const key = btn.dataset.topicExplainKey;
      const willOpen = !state.openTopicExplains[key];
      state.openTopicExplains[key] = willOpen;
      if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
        window.trackAnalyticsEvent('topic_explain', {
          subject: 'ailab',
          lectureNum: 'sheet1',
          lectureLabel: 'الشيت الأول المحلول',
          section: 'sheet',
          itemKey: `ailab-sheet1-${key}`,
          itemLabel: btn.dataset.topicLabel || key
        });
      }
      renderAilabSheet();
    });
  }

  el.menuToggle.addEventListener('click', openSidebar);
  el.sidebarOverlay.addEventListener('click', closeSidebar);
  if (el.sidebarCloseBtn) el.sidebarCloseBtn.addEventListener('click', closeSidebar);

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
    saveState();
    renderMcqSection();
    if (typeof window.notifyAnalyticsSubjectChange === 'function') {
      window.notifyAnalyticsSubjectChange();
    }
  });

  el.modeAllBtn.addEventListener('click', () => {
    state.viewMode = 'all';
    saveState();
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
      if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
        const subj = currentSubject();
        const lec = currentLecture();
        const qNum = Number(String(hKey).split('-').pop());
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
      renderMcqSection();
      return;
    }
    const explainBtn = e.target.closest('.explain-toggle-btn');
    if (explainBtn) {
      const eKey = explainBtn.dataset.explainKey;
      const willOpen = !state.openExplanations[eKey];
      state.openExplanations[eKey] = willOpen;
      if (willOpen && typeof window.trackAnalyticsEvent === 'function') {
        const subj = currentSubject();
        const lec = currentLecture();
        const qNum = Number(String(eKey).split('-').pop());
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
      renderMcqSection();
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
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex--;
      renderMcqSection();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  el.nextQBtn.addEventListener('click', () => {
    const lec = currentLecture();
    if (state.currentQuestionIndex < lec.mcqs.length - 1) {
      state.currentQuestionIndex++;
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
      delete state.openExplanations[`${subj.id}-${lec.number}-${q.num}`];
    });
    state.currentQuestionIndex = 0;
    state.activeTab = 'mcq';
    saveState();
    renderAll();
  });

  el.resetAllBtn.addEventListener('click', () => {
    const subj = currentSubject();
    if (!confirm('هل تريد مسح كل إجاباتك في هذه المادة والبدء من جديد؟')) return;
    state.answers[subj.id] = {};
    Object.keys(state.openExplanations).forEach((k) => {
      if (k.startsWith(`${subj.id}-`)) delete state.openExplanations[k];
    });
    state.currentQuestionIndex = 0;
    state.activeTab = subj.defaultTab;
    saveState();
    renderAll();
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

  // Keyboard shortcuts for Single-Question mode & PDF Canvas Viewer
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const inPdfs =
      (state.subjectId === 'dl' && state.dlMode === 'pdfs') ||
      (state.subjectId === 'ailab' && state.ailabMode === 'pdfs');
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

    const inWorkspace =
      state.subjectId === 'cp' ||
      (state.subjectId === 'dl' && state.dlMode === 'curriculum') ||
      (state.subjectId === 'ailab' && state.ailabMode === 'curriculum');
    if (!inWorkspace || state.activeTab !== 'mcq' || state.viewMode !== 'single') return;

    const lec = currentLecture();
    if (!lec) return;
    const q = lec.mcqs[state.currentQuestionIndex];
    const key = e.key.toUpperCase();

    if (['A', 'B', 'C', 'D'].includes(key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      handleOptionClick(q.num, key);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      el.nextQBtn.click();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      el.prevQBtn.click();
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
        window.history.replaceState(null, '', clean);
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
    if ((state.subjectId === 'dl' && state.dlMode === 'hub') || (state.subjectId === 'ailab' && state.ailabMode === 'hub')) {
      return { subject, lectureNum: '', lectureLabel: 'شاشة اختيار المادة', section: 'hub', item: '', theme, viewMode };
    }
    if (state.subjectId === 'ailab' && state.ailabMode === 'sheet') {
      return { subject: 'ailab', lectureNum: 'sheet1', lectureLabel: 'الشيت الأول المحلول', section: 'sheet', item: 'Sheet 1', theme, viewMode };
    }
    if ((state.subjectId === 'dl' && state.dlMode === 'pdfs') || (state.subjectId === 'ailab' && state.ailabMode === 'pdfs')) {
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
  setTimeout(() => checkForUpdates(true), 2500);
  setInterval(() => checkForUpdates(false), 120000);
})();
