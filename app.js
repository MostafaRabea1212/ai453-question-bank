(function () {
  'use strict';

  const STORAGE_KEY = 'ai453_qbank_state_v1';
  const THEME_KEY = 'ai453_qbank_theme_v1';

  const lectures = (window.AI453_LECTURES || []).slice().sort((a, b) => a.number - b.number);

  const state = {
    lectureIndex: 0,
    activeTab: 'mcq', // 'mcq' | 'problems'
    viewMode: 'single', // 'single' | 'all'
    filter: 'all', // 'all' | 'unanswered' | 'wrong' | 'correct'
    currentQuestionIndex: 0,
    answers: {} // { "1-1": "C", ... }
  };

  // Load saved state
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.answers && typeof parsed.answers === 'object') {
          state.answers = parsed.answers;
        }
        if (typeof parsed.lectureIndex === 'number' && parsed.lectureIndex >= 0 && parsed.lectureIndex < lectures.length) {
          state.lectureIndex = parsed.lectureIndex;
        }
        if (parsed.viewMode === 'single' || parsed.viewMode === 'all') {
          state.viewMode = parsed.viewMode;
        }
      }
    } catch (_) {
      // Ignore storage read errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers: state.answers,
          lectureIndex: state.lectureIndex,
          viewMode: state.viewMode
        })
      );
    } catch (_) {
      // Ignore storage write errors
    }
  }

  // Theme handling
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const theme = saved === 'dark' ? 'dark' : 'light';
    applyTheme(theme);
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

  // Format Arabic explanation text so inline code & math formulas stay cleanly LTR
  function formatArabicText(str) {
    const rawLines = String(str ?? '').split('\n');
    return rawLines
      .map((line) => {
        const trimmed = line.trim();
        if (!trimmed) return '';
        // Pure non-Arabic equation / formula line -> LTR block pill
        if (!/[\u0600-\u06FF]/.test(trimmed) && /[0-9A-Za-z]/.test(trimmed)) {
          return `<span class="math-line" dir="ltr">${escapeHtml(trimmed)}</span>`;
        }
        // Protect backticked code spans first
        const placeholders = [];
        let work = escapeHtml(line).replace(/`([^`]+)`/g, (_, code) => {
          const idx = placeholders.length;
          placeholders.push(`<code class="inline-code" dir="ltr">${code}</code>`);
          return `\u0000CODE${idx}\u0000`;
        });

        // Wrap inline math expressions and signed values (e.g. "0.98 × 0.93 = 0.697", "1 − 0.70 = 0.30", "−40 dB", "±3°", "√(9 + 16) = 5")
        const mathRegex =
          /(?:[A-Za-z_][A-Za-z0-9_₀₁₂₃]*\s*\([^()\u0600-\u06FF]*\)\s*(?:[=≈<>≤≥]|&lt;|&gt;)\s*)?(?:√\([^()\u0600-\u06FF]+\)|\|[^|\u0600-\u06FF]+\||[+−±]?\d+(?:[.,]\d+)?(?:\s*[%°]|(?:\s+(?:px|mm|cm|m|s|ms|Hz|dB|fps|g|steps\/min|kB|MB|GB)))?|\([^()\u0600-\u06FF]*[×÷+−\-=≈<>≤≥][^()\u0600-\u06FF]*\))(?:\s*(?:×|÷|\+|−|≈|=|≤|≥|&lt;|&gt;|\/|→)\s*(?:√\([^()\u0600-\u06FF]+\)|\|[^|\u0600-\u06FF]+\||\([^()\u0600-\u06FF]+\)|[A-Za-z_][A-Za-z0-9_₀₁₂₃]*|[+−±]?\d+(?:[.,]\d+)?(?:\s*[%°]|(?:\s+(?:px|mm|cm|m|s|ms|Hz|dB|fps|g|steps\/min)))?))+/g;

        work = work.replace(mathRegex, (match) => {
          const idx = placeholders.length;
          placeholders.push(`<span class="ltr-inline" dir="ltr">${match.trim()}</span>`);
          return `\u0000CODE${idx}\u0000`;
        });

        // Also isolate standalone signed numbers like "−40 dB", "+20 dB", "±3°", "−9"
        work = work.replace(
          /(^|[\s(:،])([+−±]\d+(?:[.,]\d+)?(?:\s*(?:%|°|dB|px|mm|cm|Hz|ms|s|g))?)/g,
          (_, lead, val) => {
            const idx = placeholders.length;
            placeholders.push(`<span class="ltr-inline" dir="ltr">${val}</span>`);
            return `${lead}\u0000CODE${idx}\u0000`;
          }
        );

        // Restore placeholders
        return work.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => placeholders[Number(idx)]);
      })
      .join('\n');
  }

  function getLectureStats(lec) {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    for (const q of lec.mcqs) {
      const chosen = state.answers[qKey(lec.number, q.num)];
      if (chosen) {
        answered++;
        if (chosen === q.answer) correct++;
        else wrong++;
      }
    }
    return { total: lec.mcqs.length, answered, correct, wrong };
  }

  function getGlobalStats() {
    let total = 0;
    let answered = 0;
    let correct = 0;
    for (const lec of lectures) {
      const s = getLectureStats(lec);
      total += s.total;
      answered += s.answered;
      correct += s.correct;
    }
    return { total, answered, correct };
  }

  // DOM Elements
  const el = {
    menuToggle: document.getElementById('menuToggle'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    lectureNav: document.getElementById('lectureNav'),
    globalAnswered: document.getElementById('globalAnswered'),
    globalCorrect: document.getElementById('globalCorrect'),
    themeToggle: document.getElementById('themeToggle'),
    resetAllBtn: document.getElementById('resetAllBtn'),

    lectureKicker: document.getElementById('lectureKicker'),
    lectureTitleEn: document.getElementById('lectureTitleEn'),
    lectureTitleAr: document.getElementById('lectureTitleAr'),
    lectureScoreText: document.getElementById('lectureScoreText'),
    lectureAnsweredSub: document.getElementById('lectureAnsweredSub'),
    lectureProgressFill: document.getElementById('lectureProgressFill'),

    tabMcq: document.getElementById('tabMcq'),
    tabProblems: document.getElementById('tabProblems'),
    retryWrongBtn: document.getElementById('retryWrongBtn'),
    resetLectureBtn: document.getElementById('resetLectureBtn'),

    mcqSection: document.getElementById('mcqSection'),
    problemsSection: document.getElementById('problemsSection'),
    modeSingleBtn: document.getElementById('modeSingleBtn'),
    modeAllBtn: document.getElementById('modeAllBtn'),
    filterGroup: document.getElementById('filterGroup'),
    questionMap: document.getElementById('questionMap'),
    lectureDoneBanner: document.getElementById('lectureDoneBanner'),
    completionTitle: document.getElementById('completionTitle'),
    completionDesc: document.getElementById('completionDesc'),
    goToProblemsFromBanner: document.getElementById('goToProblemsFromBanner'),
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

  // Render Sidebar + Global Stats
  function renderSidebar() {
    const g = getGlobalStats();
    el.globalAnswered.textContent = `${g.answered} / ${g.total}`;
    el.globalCorrect.textContent = String(g.correct);

    el.lectureNav.innerHTML = lectures
      .map((lec, idx) => {
        const s = getLectureStats(lec);
        const pct = s.total ? Math.round((s.answered / s.total) * 100) : 0;
        const complete = s.answered === s.total && s.total > 0;
        const active = idx === state.lectureIndex ? 'active' : '';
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
    const lec = lectures[state.lectureIndex];
    const s = getLectureStats(lec);
    const pct = s.total ? Math.round((s.answered / s.total) * 100) : 0;

    el.lectureKicker.textContent = `المحاضرة ${lec.number} من ${lectures.length} · ${lec.subtitleAr || ''}`;
    el.lectureTitleEn.textContent = `Lecture ${lec.number}: ${lec.titleEn}`;
    el.lectureTitleAr.textContent = lec.titleAr;
    el.lectureScoreText.textContent = `${s.correct} / ${s.total}`;
    el.lectureAnsweredSub.textContent = `تم حل ${s.answered} من ${s.total} · خطأ: ${s.wrong}`;
    el.lectureProgressFill.style.width = `${pct}%`;

    el.tabMcq.classList.toggle('active', state.activeTab === 'mcq');
    el.tabMcq.setAttribute('aria-selected', String(state.activeTab === 'mcq'));
    el.tabProblems.classList.toggle('active', state.activeTab === 'problems');
    el.tabProblems.setAttribute('aria-selected', String(state.activeTab === 'problems'));

    el.retryWrongBtn.classList.toggle('hidden', s.wrong === 0);

    el.mcqSection.classList.toggle('hidden', state.activeTab !== 'mcq');
    el.problemsSection.classList.toggle('hidden', state.activeTab !== 'problems');
  }

  // Render single MCQ card HTML
  function buildMcqCardHtml(lec, q, idx) {
    const chosen = state.answers[qKey(lec.number, q.num)] || null;
    const isAnswered = Boolean(chosen);
    const isCorrect = chosen === q.answer;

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
      const detailsHtml = Array.isArray(exp.details) && exp.details.length
        ? `<ul class="explain-points">${exp.details.map((d) => `<li>${formatArabicText(d)}</li>`).join('')}</ul>`
        : '';

      const othersHtml = exp.whyOthersWrong
        ? `<div class="explain-others"><strong>ليه باقي الاختيارات غلط؟</strong>${formatArabicText(exp.whyOthersWrong)}</div>`
        : '';

      const whyEnHtml = q.whyEn
        ? `<div class="why-en-ref"><strong>Official Answer Note:</strong> ${escapeHtml(q.whyEn)}</div>`
        : '';

      explanationHtml = `
        <div class="explanation-box">
          <div class="verdict-bar ${verdictClass}">
            <span>${verdictMsg}</span>
          </div>
          <div class="explain-body">
            <div>
              <div class="explain-heading">الشرح المفصل بالعربي</div>
              <p class="explain-summary">${formatArabicText(exp.summary || '')}</p>
            </div>
            ${detailsHtml}
            ${othersHtml}
            ${whyEnHtml}
          </div>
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
        <div class="options-list">${optionsHtml}</div>
        ${explanationHtml}
      </article>
    `;
  }

  // Render MCQ Section
  function renderMcqSection() {
    const lec = lectures[state.lectureIndex];
    const s = getLectureStats(lec);

    // Mode buttons
    el.modeSingleBtn.classList.toggle('active', state.viewMode === 'single');
    el.modeAllBtn.classList.toggle('active', state.viewMode === 'all');
    el.filterGroup.classList.toggle('hidden', state.viewMode !== 'all');
    el.singleNavBar.classList.toggle('hidden', state.viewMode !== 'single');

    // Update active filter chip
    el.filterGroup.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === state.filter);
    });

    // Question map (1..20)
    el.questionMap.innerHTML = lec.mcqs
      .map((q, idx) => {
        const chosen = state.answers[qKey(lec.number, q.num)];
        let cls = '';
        if (chosen) cls = chosen === q.answer ? 'correct' : 'wrong';
        if (state.viewMode === 'single' && idx === state.currentQuestionIndex) {
          cls += ' current';
        }
        return `<button class="q-dot ${cls}" data-qidx="${idx}" type="button" title="سؤال ${q.num}">${q.num}</button>`;
      })
      .join('');

    // Completion Banner
    const allDone = s.answered === s.total && s.total > 0;
    el.lectureDoneBanner.classList.toggle('hidden', !allDone);
    if (allDone) {
      const pct = Math.round((s.correct / s.total) * 100);
      el.completionTitle.textContent = `ممتاز! أنهيت أسئلة المحاضرة ${lec.number} بنسبة ${pct}% (${s.correct} من ${s.total})`;
      el.completionDesc.textContent =
        s.wrong === 0
          ? 'درجة نهائية! دلوقتي تقدر تراجع مسائل المحاضرة بالحل المباشر والشرح المفصل بالعربي.'
          : `عندك ${s.wrong} أسئلة غلط تقدر تراجعها أو تعيدها، ودلوقتي جاهز تشوف مسائل المحاضرة بالحل المباشر والشرح المفصل.`;
    }

    // Cards
    if (state.viewMode === 'single') {
      const idx = Math.max(0, Math.min(state.currentQuestionIndex, lec.mcqs.length - 1));
      state.currentQuestionIndex = idx;
      const q = lec.mcqs[idx];
      el.mcqContainer.innerHTML = buildMcqCardHtml(lec, q, idx);

      el.prevQBtn.disabled = idx === 0;
      el.singleCounter.textContent = `سؤال ${q.num} من ${lec.mcqs.length}`;
      if (idx === lec.mcqs.length - 1) {
        el.nextQBtn.textContent = 'انتقل لمسائل المحاضرة بالحل والشرح ←';
      } else {
        el.nextQBtn.textContent = 'السؤال التالي ←';
      }
    } else {
      const filtered = lec.mcqs
        .map((q, idx) => ({ q, idx }))
        .filter(({ q }) => {
          const chosen = state.answers[qKey(lec.number, q.num)];
          if (state.filter === 'unanswered') return !chosen;
          if (state.filter === 'correct') return chosen && chosen === q.answer;
          if (state.filter === 'wrong') return chosen && chosen !== q.answer;
          return true;
        });

      if (filtered.length === 0) {
        el.mcqContainer.innerHTML = `<div class="empty-state">لا توجد أسئلة مطابقة لهذا الفلتر حالياً.</div>`;
      } else {
        el.mcqContainer.innerHTML =
          filtered.map(({ q, idx }) => buildMcqCardHtml(lec, q, idx)).join('') +
          `<div class="single-nav-bar" style="justify-content:center;">
            <button id="allModeGoProblemsBtn" class="btn-primary" type="button">انتقل إلى مسائل المحاضرة ${lec.number} بالحل المباشر والشرح المفصل ←</button>
          </div>`;
      }
    }
  }

  // Render Data Block inside a Problem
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
        .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      return `<div class="data-table-wrap"><table class="data-table">${thead}${tbody}</table></div>`;
    }
    return '';
  }

  // Render Problems Section (Direct Solution immediately shown + Detailed Arabic Explanation right underneath!)
  function renderProblemsSection() {
    const lec = lectures[state.lectureIndex];
    const s = getLectureStats(lec);

    if (s.answered === s.total && s.total > 0) {
      el.problemsIntroDesc.textContent = `أنهيت أسئلة الاختيار في المحاضرة ${lec.number} بنتيجة ${s.correct} / ${s.total} — إليك الـ 3 مسائل بالحل النموذجي المباشر، وتحته الشرح المفصل بالعربي لكل نقطة.`;
    } else {
      el.problemsIntroDesc.textContent = `مسائل المحاضرة ${lec.number} (3 مسائل): كل مسألة بنصها الكامل، وتحتها الحل المباشر على طول، ووراه الشرح بالعربي بالتفصيل.`;
    }

    el.problemsContainer.innerHTML = lec.problems
      .map((prob) => {
        const statementPartsHtml = prob.parts
          .map(
            (p) =>
              `<li><span class="part-letter">${escapeHtml(p.label)}.</span>${escapeHtml(p.questionEn)}</li>`
          )
          .join('');

        const directSolutionsHtml = prob.parts
          .map(
            (p) => `
              <div class="direct-sol-item">
                <span class="sol-label">${escapeHtml(p.label)}.</span>${escapeHtml(p.directSolutionEn)}
              </div>
            `
          )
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
              <!-- 1. Problem Statement -->
              <div class="problem-statement">
                <span class="block-tag-ar tag-problem">نص المسألة</span>
                <p>${escapeHtml(prob.introEn)}</p>
                ${buildDataBlockHtml(prob.dataBlock)}
                ${prob.postIntroEn ? `<p>${escapeHtml(prob.postIntroEn)}</p>` : ''}
                <ol class="problem-parts-list">${statementPartsHtml}</ol>
              </div>

              <!-- 2. Direct Solution (Immediately Visible!) -->
              <div class="direct-solution-box">
                <div class="direct-solution-title">
                  <span>✓ الحل النموذجي مباشرة</span>
                </div>
                <div class="direct-sol-list">${directSolutionsHtml}</div>
                ${
                  prob.quickSummaryEn
                    ? `<div class="quick-summary-bar">Summary: ${escapeHtml(prob.quickSummaryEn)}</div>`
                    : ''
                }
              </div>

              <!-- 3. Detailed Arabic Explanation right behind the solution -->
              <div class="ar-explain-problem-box">
                <h5 class="ar-explain-problem-title">الشرح المفصل بالعربي (خطوة بخطوة وراء الحل)</h5>
                <div class="ar-part-list">${arabicExplainPartsHtml}</div>
                ${
                  prob.overallTakeawayAr
                    ? `<div class="ar-takeaway"><span>الخلاصة المهمة للامتحان</span>${formatArabicText(prob.overallTakeawayAr)}</div>`
                    : ''
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    // Prev/Next lecture buttons
    el.prevLectureBtn.disabled = state.lectureIndex === 0;
    el.nextLectureBtn.disabled = state.lectureIndex === lectures.length - 1;
    if (state.lectureIndex > 0) {
      el.prevLectureBtn.textContent = `→ المحاضرة ${lectures[state.lectureIndex - 1].number}`;
    } else {
      el.prevLectureBtn.textContent = '→ المحاضرة السابقة';
    }
    if (state.lectureIndex < lectures.length - 1) {
      el.nextLectureBtn.textContent = `المحاضرة ${lectures[state.lectureIndex + 1].number}: ${lectures[state.lectureIndex + 1].titleAr} ←`;
    } else {
      el.nextLectureBtn.textContent = 'نهاية المحاضرات الثمانية ✓';
    }
  }

  function renderAll() {
    if (!lectures.length) {
      el.mcqContainer.innerHTML = '<div class="empty-state">لم يتم تحميل بيانات المحاضرات.</div>';
      return;
    }
    renderSidebar();
    renderLectureHeader();
    if (state.activeTab === 'mcq') {
      renderMcqSection();
    } else {
      renderProblemsSection();
    }
  }

  function selectLecture(idx, tab = 'mcq') {
    state.lectureIndex = idx;
    state.activeTab = tab;
    state.filter = 'all';
    // Jump to first unanswered question, or 0 if all answered
    const lec = lectures[idx];
    const firstUnanswered = lec.mcqs.findIndex((q) => !state.answers[qKey(lec.number, q.num)]);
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

  function handleOptionClick(qNum, optionLetter) {
    const lec = lectures[state.lectureIndex];
    const key = qKey(lec.number, qNum);
    if (state.answers[key]) return; // already answered
    state.answers[key] = optionLetter;
    saveState();
    renderSidebar();
    renderLectureHeader();
    renderMcqSection();
  }

  // Event Listeners
  el.menuToggle.addEventListener('click', openSidebar);
  el.sidebarOverlay.addEventListener('click', closeSidebar);

  el.themeToggle.addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme');
    applyTheme(curr === 'dark' ? 'light' : 'dark');
  });

  el.lectureNav.addEventListener('click', (e) => {
    const btn = e.target.closest('.lec-item');
    if (!btn) return;
    selectLecture(Number(btn.dataset.lecIdx), 'mcq');
  });

  el.tabMcq.addEventListener('click', () => switchTab('mcq'));
  el.tabProblems.addEventListener('click', () => switchTab('problems'));
  el.goToProblemsFromBanner.addEventListener('click', () => switchTab('problems'));
  el.backToMcqBtn.addEventListener('click', () => switchTab('mcq'));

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
      const qNum = lectures[state.lectureIndex].mcqs[idx].num;
      const target = document.getElementById(`mcq-card-${qNum}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  el.mcqContainer.addEventListener('click', (e) => {
    if (e.target.closest('#allModeGoProblemsBtn')) {
      switchTab('problems');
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
    const lec = lectures[state.lectureIndex];
    if (state.currentQuestionIndex < lec.mcqs.length - 1) {
      state.currentQuestionIndex++;
      renderMcqSection();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Finished Q20 -> smoothly jump straight to this lecture's Problems!
      switchTab('problems');
    }
  });

  el.retryWrongBtn.addEventListener('click', () => {
    const lec = lectures[state.lectureIndex];
    let firstWrongIdx = -1;
    lec.mcqs.forEach((q, idx) => {
      const k = qKey(lec.number, q.num);
      if (state.answers[k] && state.answers[k] !== q.answer) {
        delete state.answers[k];
        if (firstWrongIdx === -1) firstWrongIdx = idx;
      }
    });
    if (firstWrongIdx >= 0) state.currentQuestionIndex = firstWrongIdx;
    state.activeTab = 'mcq';
    saveState();
    renderAll();
  });

  el.resetLectureBtn.addEventListener('click', () => {
    const lec = lectures[state.lectureIndex];
    if (!confirm(`هل تريد مسح إجابات المحاضرة ${lec.number} وإعادتها من البداية؟`)) return;
    lec.mcqs.forEach((q) => {
      delete state.answers[qKey(lec.number, q.num)];
    });
    state.currentQuestionIndex = 0;
    state.activeTab = 'mcq';
    saveState();
    renderAll();
  });

  el.resetAllBtn.addEventListener('click', () => {
    if (!confirm('هل تريد مسح كل الإجابات في الـ 8 محاضرات والبدء من جديد؟')) return;
    state.answers = {};
    state.currentQuestionIndex = 0;
    state.activeTab = 'mcq';
    saveState();
    renderAll();
  });

  el.prevLectureBtn.addEventListener('click', () => {
    if (state.lectureIndex > 0) selectLecture(state.lectureIndex - 1, 'mcq');
  });

  el.nextLectureBtn.addEventListener('click', () => {
    if (state.lectureIndex < lectures.length - 1) selectLecture(state.lectureIndex + 1, 'mcq');
  });

  // Keyboard shortcuts for Single-Question mode
  document.addEventListener('keydown', (e) => {
    if (state.activeTab !== 'mcq' || state.viewMode !== 'single') return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    const lec = lectures[state.lectureIndex];
    if (!lec) return;
    const q = lec.mcqs[state.currentQuestionIndex];
    const key = e.key.toUpperCase();

    if (['A', 'B', 'C', 'D'].includes(key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
      handleOptionClick(q.num, key);
    } else if (e.key === 'ArrowLeft') {
      // RTL: ArrowLeft goes to Next
      e.preventDefault();
      el.nextQBtn.click();
    } else if (e.key === 'ArrowRight') {
      // RTL: ArrowRight goes to Previous
      e.preventDefault();
      el.prevQBtn.click();
    }
  });

  // Init
  initTheme();
  loadState();
  if (lectures.length) {
    const lec = lectures[state.lectureIndex];
    const firstUnanswered = lec.mcqs.findIndex((q) => !state.answers[qKey(lec.number, q.num)]);
    state.currentQuestionIndex = firstUnanswered >= 0 ? firstUnanswered : 0;
  }
  renderAll();
})();
