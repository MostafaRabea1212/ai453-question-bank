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
      subtitleAr: 'المحاضرات 1 إلى 5 · تلخيص كامل منظم + أسئلة بالإنجليزية بشرح عربي مفصل',
      sidebarTitle: 'المحاضرات (1 – 5)',
      storageKey: DL_STORAGE_KEY,
      lectures: (window.DL_LECTURES || []).slice().sort((a, b) => a.number - b.number),
      hasSummary: true,
      hasProblems: false,
      defaultTab: 'summary'
    },
    ailab: {
      id: 'ailab',
      badge: 'AI Lab · SC',
      titleAr: 'مادة معمل الذكاء الاصطناعي — الحوسبة المرنة',
      subtitleAr: '6 محاضرات كاملة بزرار شرح تفصيلي لكل توبك + الشيت الأول المحلول + أسئلة MCQ',
      sidebarTitle: 'المحاضرات (1 – 6)',
      storageKey: AILAB_STORAGE_KEY,
      lectures: (window.AILAB_LECTURES || []).slice().sort((a, b) => a.number - b.number),
      hasSummary: true,
      hasProblems: false,
      hasHub: true,
      defaultTab: 'summary'
    }
  };

  const state = {
    subjectId: null, // null = home screen | 'cp' | 'dl' | 'ailab'
    ailabMode: 'hub', // 'hub' | 'curriculum' | 'sheet'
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

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Format Arabic text so inline code & math formulas stay cleanly LTR
  function formatArabicText(str) {
    const rawLines = String(str ?? '').split('\n');
    return rawLines
      .map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        if (!/[\u0600-\u06FF]/.test(trimmed) && /[0-9A-Za-z]/.test(trimmed)) {
          return `<span class="math-line" dir="ltr">${escapeHtml(trimmed)}</span>`;
        }
        const placeholders = [];
        let work = escapeHtml(line).replace(/`([^`]+)`/g, (_, code) => {
          const idx = placeholders.length;
          placeholders.push(`<code class="inline-code" dir="ltr">${code}</code>`);
          return `\u0000CODE${idx}\u0000`;
        });

        const mathRegex =
          /(?:[A-Za-z_∇∂φσ][A-Za-z0-9_₀₁₂₃]*\s*\([^()\u0600-\u06FF]*\)\s*(?:[=≈<>≤≥]|&lt;|&gt;)\s*)?(?:√\([^()\u0600-\u06FF]+\)|\|[^|\u0600-\u06FF]+\||[+−±]?\d+(?:[.,]\d+)?(?:\s*[%°]|(?:\s+(?:px|mm|cm|m|s|ms|Hz|dB|fps|g|steps\/min|kB|MB|GB|M|k)))?|\([^()\u0600-\u06FF]*[×÷+−\-=≈<>≤≥][^()\u0600-\u06FF]*\))(?:\s*(?:×|÷|\+|−|≈|=|≤|≥|&lt;|&gt;|\/|→|·)\s*(?:√\([^()\u0600-\u06FF]+\)|\|[^|\u0600-\u06FF]+\||\([^()\u0600-\u06FF]+\)|[A-Za-z_][A-Za-z0-9_₀₁₂₃]*|[+−±]?\d+(?:[.,]\d+)?(?:\s*[%°]|(?:\s+(?:px|mm|cm|m|s|ms|Hz|dB|fps|g|steps\/min|M|k)))?))+/g;

        work = work.replace(mathRegex, (match) => {
          const idx = placeholders.length;
          placeholders.push(`<span class="ltr-inline" dir="ltr">${match.trim()}</span>`);
          return `\u0000CODE${idx}\u0000`;
        });

        work = work.replace(
          /(^|[\s(:،])([+−±]\d+(?:[.,]\d+)?(?:\s*(?:%|°|dB|px|mm|cm|Hz|ms|s|g))?)/g,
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

    ailabHubScreen: document.getElementById('ailabHubScreen'),
    ailabHubGrid: document.getElementById('ailabHubGrid'),
    hubAilabProgress: document.getElementById('hubAilabProgress'),
    hubAilabMcqCount: document.getElementById('hubAilabMcqCount'),

    ailabSheetScreen: document.getElementById('ailabSheetScreen'),
    sheetKicker: document.getElementById('sheetKicker'),
    sheetTitleEn: document.getElementById('sheetTitleEn'),
    sheetTitleAr: document.getElementById('sheetTitleAr'),
    sheetGoCurriculumBtn: document.getElementById('sheetGoCurriculumBtn'),
    sheetBackHubBtn: document.getElementById('sheetBackHubBtn'),
    sheetQuickNav: document.getElementById('sheetQuickNav'),
    sheetContainer: document.getElementById('sheetContainer'),

    workspaceLayout: document.getElementById('workspaceLayout'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    sidebarTitle: document.getElementById('sidebarTitle'),
    sidebarSub: document.getElementById('sidebarSub'),
    lectureNav: document.getElementById('lectureNav'),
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

  // Render Home Screen
  function renderHome() {
    el.homeScreen.classList.remove('hidden');
    el.ailabHubScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    el.ailabModeToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.add('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.brandBadge.textContent = 'MNU · AI';
    el.brandTitle.textContent = 'منصة المراجعة والأسئلة التفاعلية';
    el.brandSubtitle.textContent = 'اختر المادة للبدء · تلخيصات منظمة + بنوك أسئلة بشرح عربي مفصل';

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

  // Render AI Lab Entry Chooser Hub
  function renderAilabHub() {
    const subj = SUBJECTS.ailab;
    el.homeScreen.classList.add('hidden');
    el.ailabHubScreen.classList.remove('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    el.ailabModeToggleBtn.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.brandBadge.textContent = subj.badge;
    el.brandTitle.textContent = subj.titleAr;
    el.brandSubtitle.textContent = subj.subtitleAr;

    const ailabStats = getSubjectStats('ailab');
    if (el.hubAilabProgress) {
      el.hubAilabProgress.textContent = `${ailabStats.answered} / ${ailabStats.total}`;
      el.hubAilabMcqCount.textContent = `${ailabStats.total} سؤال MCQ`;
    }
  }

  // Build Collapsible Detailed Arabic Topic Explanation Button & Panel
  function buildTopicExplainHtml(secKey, detailObj) {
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
        <button class="topic-explain-btn ${isOpen ? 'open' : ''}" data-topic-explain-key="${escapeHtml(secKey)}" type="button" aria-expanded="${isOpen}">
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
    const subj = SUBJECTS.ailab;
    const sheet = window.AILAB_SHEET1;
    el.homeScreen.classList.add('hidden');
    el.ailabHubScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.remove('hidden');
    el.workspaceLayout.classList.add('hidden');
    el.menuToggle.classList.add('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.add('hidden');

    el.ailabModeToggleBtn.classList.remove('hidden');
    el.ailabModeToggleBtn.textContent = '📚 المنهج (6 محاضرات)';

    el.brandBadge.textContent = subj.badge;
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
        const explainHtml = buildTopicExplainHtml(q.id, q.detailExplainAr);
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
              <span class="lec-num-badge">المحاضرة ${lec.number}</span>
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

    el.lectureKicker.textContent = `المحاضرة ${lec.number} من ${subj.lectures.length} · ${lec.subtitleAr || ''}`;
    el.lectureTitleEn.textContent = `Lecture ${lec.number}: ${lec.titleEn}`;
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
        el.tabSummaryLabel.textContent = lec.number === 5
          ? 'تلخيص المحاضرة الخامسة كامل'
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
          <div class="sum-formula-math">${escapeHtml(b.formula)}</div>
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
              ${st.math ? `<div class="sum-formula-math" style="text-align:left;padding:3px 0;">${escapeHtml(st.math)}</div>` : ''}
              ${st.noteAr ? `<p class="sum-ar-note" style="${st.math ? '' : 'margin:0;padding:0;border:none;'}">${formatArabicText(st.noteAr)}</p>` : ''}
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
            ${b.finalAnswer ? `<div class="sum-ex-final">${escapeHtml(b.finalAnswer)}</div>` : ''}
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
            : lec.number === 5
              ? `<span class="sum-badge-orig">تلخيص شامل للسلايدز</span>`
              : `<span class="sum-badge-orig">تلخيصك الأصلي</span>`;
        const refHtml = sec.slideRef ? `<span class="sum-slide-ref" dir="ltr">${escapeHtml(sec.slideRef)}</span>` : '';
        const blocksHtml = (sec.blocks || []).map(buildSummaryBlockHtml).join('');
        const topicExplainHtml = buildTopicExplainHtml(sec.id, sec.detailExplainAr);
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

    const qCount = (lec.mcqs || []).length;
    el.summaryCtaTitle.textContent = `خلصت مذاكرة المحاضرة ${lec.number}؟ اختبر نفسك دلوقتي!`;
    el.summaryCtaDesc.textContent = `جاهز تحل ${qCount} سؤال اختيار من متعدد بالإنجليزية لامين المحاضرة كلها مع تصحيح فوري وتلميح وشرح مفصل بالعربي؟`;
    el.summaryGoQuizBtn.textContent = `ابدأ أسئلة المحاضرة ${lec.number} (${qCount} سؤال) ←`;

    const idx = state.lectureIndex[subj.id];
    el.sumPrevLectureBtn.disabled = idx === 0;
    el.sumNextLectureBtn.disabled = idx === subj.lectures.length - 1;
    el.sumPrevLectureBtn.textContent = idx > 0 ? `→ المحاضرة ${subj.lectures[idx - 1].number}` : '→ المحاضرة السابقة';
    el.sumNextLectureBtn.textContent =
      idx < subj.lectures.length - 1
        ? `المحاضرة ${subj.lectures[idx + 1].number}: ${subj.lectures[idx + 1].titleAr} ←`
        : subj.id === 'ailab'
          ? 'نهاية المحاضرات الست ✓'
          : 'نهاية المحاضرات الخمس ✓';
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
            <span class="opt-text">${escapeHtml(text)}</span>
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
        <p class="q-text-en">${q.num}. ${escapeHtml(q.questionEn)}</p>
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
      el.completionTitle.textContent = `ممتاز! أنهيت أسئلة المحاضرة ${lec.number} بنسبة ${pct}% (${s.correct} من ${s.total})`;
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
        el.goToNextAfterQuiz.textContent = `انتقل للمحاضرة ${subj.lectures[lecIdx + 1].number} ←`;
        el.goToNextAfterQuiz.classList.remove('hidden');
      } else {
        el.completionDesc.textContent = 'مبروك! أنهيت كل أسئلة المحاضرات الخمس في مادة التعلم العميق!';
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
          el.nextQBtn.textContent = `المحاضرة التالية (${subj.lectures[lecIdx + 1].number}) ←`;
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
            ? `انتقل إلى المحاضرة ${subj.lectures[lecIdx + 1].number}: ${subj.lectures[lecIdx + 1].titleAr} ←`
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
          .map((p) => `<li><span class="part-letter">${escapeHtml(p.label)}.</span>${escapeHtml(p.questionEn)}</li>`)
          .join('');
        const directSolutionsHtml = prob.parts
          .map((p) => `<div class="direct-sol-item"><span class="sol-label">${escapeHtml(p.label)}.</span>${escapeHtml(p.directSolutionEn)}</div>`)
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

    if (subj.id === 'ailab' && state.ailabMode === 'hub') {
      renderAilabHub();
      return;
    }
    if (subj.id === 'ailab' && state.ailabMode === 'sheet') {
      renderAilabSheet();
      return;
    }

    el.homeScreen.classList.add('hidden');
    el.ailabHubScreen.classList.add('hidden');
    el.ailabSheetScreen.classList.add('hidden');
    el.workspaceLayout.classList.remove('hidden');
    el.menuToggle.classList.remove('hidden');
    el.switchSubjectBtn.classList.remove('hidden');
    el.globalStatsWrap.classList.remove('hidden');

    if (subj.id === 'ailab') {
      el.ailabModeToggleBtn.classList.remove('hidden');
      el.ailabModeToggleBtn.textContent = '📝 الشيت الأول المحلول';
      el.sidebarAilabSheetBtn.classList.remove('hidden');
    } else {
      el.ailabModeToggleBtn.classList.add('hidden');
      el.sidebarAilabSheetBtn.classList.add('hidden');
    }

    el.brandBadge.textContent = subj.badge;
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

  function enterSubject(subjectId) {
    state.subjectId = subjectId;
    const subj = SUBJECTS[subjectId];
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goHome() {
    state.subjectId = null;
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchTab(tab) {
    state.activeTab = tab;
    renderAll();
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

  if (el.ailabHubGrid) {
    el.ailabHubGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-enter-ailab]') || e.target.closest('[data-ailab-mode]');
      if (!target) return;
      const mode = target.dataset.enterAilab || target.dataset.ailabMode;
      if (mode === 'curriculum' || mode === 'sheet') setAilabMode(mode);
    });
  }

  if (el.ailabModeToggleBtn) {
    el.ailabModeToggleBtn.addEventListener('click', () => {
      setAilabMode(state.ailabMode === 'sheet' ? 'curriculum' : 'sheet');
    });
  }

  if (el.sidebarAilabSheetBtn) {
    el.sidebarAilabSheetBtn.addEventListener('click', () => setAilabMode('sheet'));
  }

  if (el.sheetGoCurriculumBtn) {
    el.sheetGoCurriculumBtn.addEventListener('click', () => setAilabMode('curriculum'));
  }

  if (el.sheetBackHubBtn) {
    el.sheetBackHubBtn.addEventListener('click', () => setAilabMode('hub'));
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
    state.openTopicExplains[key] = !state.openTopicExplains[key];
    renderSummarySection();
  });

  if (el.sheetContainer) {
    el.sheetContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.topic-explain-btn');
      if (!btn) return;
      const key = btn.dataset.topicExplainKey;
      state.openTopicExplains[key] = !state.openTopicExplains[key];
      renderAilabSheet();
    });
  }

  el.menuToggle.addEventListener('click', openSidebar);
  el.sidebarOverlay.addEventListener('click', closeSidebar);

  el.themeToggle.addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme');
    applyTheme(curr === 'dark' ? 'light' : 'dark');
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
  });

  el.modeAllBtn.addEventListener('click', () => {
    state.viewMode = 'all';
    saveState();
    renderMcqSection();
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
      state.openHints[hKey] = !state.openHints[hKey];
      renderMcqSection();
      return;
    }
    const explainBtn = e.target.closest('.explain-toggle-btn');
    if (explainBtn) {
      const eKey = explainBtn.dataset.explainKey;
      state.openExplanations[eKey] = !state.openExplanations[eKey];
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
    if (!confirm(`هل تريد مسح إجابات المحاضرة ${lec.number} وإعادتها من البداية؟`)) return;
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

  // Keyboard shortcuts for Single-Question mode
  document.addEventListener('keydown', (e) => {
    if (!state.subjectId || state.activeTab !== 'mcq' || state.viewMode !== 'single') return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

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

  // Init (starts on Subject Picker Home Screen!)
  cleanCacheBustParam();
  initTheme();
  loadState();
  renderAll();
  setTimeout(() => checkForUpdates(true), 2500);
  setInterval(() => checkForUpdates(false), 120000);
})();
