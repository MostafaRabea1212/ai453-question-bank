/* ============================================================================
   Scalable Timed Comprehensive Final Mock Exam Engine (MNU·AI)
   - Strict Start Gate: zero questions in DOM until student clicks Start
   - Live Countdown Timer (e.g. 90 min = 01:30:00) with auto-submit on expiry
   - Strict Exam Mode: zero hints, zero right/wrong indicators, zero explanations
     until student clicks Finish ("إنهاء وتسليم الامتحان") or timer expires
   - Anti-Copy / Anti-Selection / Anti-Print / PrintScreen & Focus Privacy Shield
   - 3 Sections: MCQs (20) + Math Problems with Input Box (20) + Code Blanks (20)
   - Saves attempt & section scores to Supabase via window.submitMockExamResult
   ============================================================================ */

(function () {
  'use strict';

  const LAST_RESULT_PREFIX = 'mnu_final_exam_last_';

  let activeMount = null; // holds current state & teardown hooks

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatInlineCode(str) {
    const safe = escapeHtml(str || '');
    return safe
      .replace(/`([^`]+)`/g, '<code class="inline-code" dir="ltr">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  function renderKatexSafe(latex, displayMode) {
    if (!latex) return '';
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(String(latex), {
          displayMode: Boolean(displayMode),
          throwOnError: false,
          strict: false
        });
      } catch (_) {}
    }
    return `<code dir="ltr">${escapeHtml(latex)}</code>`;
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(Number(sec || 0)));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(h)}:${pad(m)}:${pad(r)}`;
  }

  function formatDurationAr(sec) {
    const s = Math.max(0, Math.floor(Number(sec || 0)));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const parts = [];
    if (h > 0) parts.push(h === 1 ? 'ساعة' : `${h} ساعة`);
    if (m > 0) parts.push(`${m} دقيقة`);
    if (r > 0 || !parts.length) parts.push(`${r} ثانية`);
    return parts.join(' و ');
  }

  function fmtMark(val) {
    const n = Math.round(Number(val || 0) * 100) / 100;
    if (Number.isInteger(n)) return String(n);
    return n.toFixed(2).replace(/0$/, '');
  }

  function normalizeDigits(raw) {
    if (raw == null) return '';
    const map = {
      '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
      '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
      '۰': '0', '۱': '1', '۲': '2', '۳': '3', '۴': '4',
      '۵': '5', '۶': '6', '۷': '7', '۸': '8', '۹': '9',
      '٫': '.', '،': '.', '−': '-', '–': '-', '—': '-'
    };
    return String(raw).replace(/[٠-٩۰-۹٫،−–—]/g, (ch) => map[ch] || ch).trim();
  }

  function parseNumericAnswer(raw, acceptPercent) {
    const clean = normalizeDigits(raw).replace(/\s+/g, '');
    if (!clean) return null;
    const isPct = clean.endsWith('%');
    const body = isPct ? clean.slice(0, -1) : clean;
    if (/^[+-]?\d+(?:\.\d+)?\/[+-]?\d+(?:\.\d+)?$/.test(body)) {
      const [num, den] = body.split('/').map(Number);
      if (Number.isFinite(num) && Number.isFinite(den) && den !== 0) {
        return isPct && acceptPercent ? (num / den) / 100 : (num / den);
      }
    }
    const cleanedNum = body.replace(/,/g, '');
    if (/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleanedNum)) {
      const val = Number(cleanedNum);
      if (Number.isFinite(val)) {
        if (isPct && acceptPercent) return val / 100;
        return val;
      }
    }
    return null;
  }

  function gradeProblem(prob, rawInput) {
    const raw = normalizeDigits(rawInput || '');
    if (!raw) return { answered: false, correct: false };
    const g = prob.grader || {};
    const lower = raw.toLowerCase().replace(/\s+/g, ' ').trim();

    if (Array.isArray(g.acceptedTexts)) {
      for (const acc of g.acceptedTexts) {
        if (lower === normalizeDigits(acc).toLowerCase().replace(/\s+/g, ' ').trim()) {
          return { answered: true, correct: true };
        }
      }
    }

    if (g.type === 'number' && typeof g.exact === 'number') {
      // Also strip trailing words like "students"
      const token = lower.replace(/\b(students?|student|طالب|طلاب|%|cm|px)\b/gi, '').trim();
      const parsed = parseNumericAnswer(raw, Boolean(g.acceptPercent)) ?? parseNumericAnswer(token, Boolean(g.acceptPercent));
      if (parsed !== null) {
        const tol = typeof g.tolerance === 'number' ? g.tolerance : 0.01;
        if (Math.abs(parsed - g.exact) <= tol) {
          return { answered: true, correct: true };
        }
        // If student typed e.g. "75" without % for a probability <= 1 when acceptPercent is true
        if (g.acceptPercent && g.exact > 0 && g.exact <= 1 && parsed > 1 && parsed <= 100) {
          if (Math.abs((parsed / 100) - g.exact) <= tol) {
            return { answered: true, correct: true };
          }
        }
      }
    }

    return { answered: true, correct: false };
  }

  function getGradeMeta(pct) {
    if (pct >= 85) return { label: 'امتياز 🏆', cls: 'grade-excellent' };
    if (pct >= 75) return { label: 'جيد جداً 🌟', cls: 'grade-vgood' };
    if (pct >= 65) return { label: 'جيد 👍', cls: 'grade-good' };
    if (pct >= 50) return { label: 'مقبول ✓', cls: 'grade-pass' };
    return { label: 'يحتاج مراجعة 📚', cls: 'grade-fail' };
  }

  function getLastSavedResult(examId) {
    try {
      const raw = localStorage.getItem(LAST_RESULT_PREFIX + examId);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveLastResultLocally(examId, summary) {
    try {
      localStorage.setItem(LAST_RESULT_PREFIX + examId, JSON.stringify(summary));
    } catch (_) {}
  }

  function getWatermarkTag() {
    try {
      const vid = (window.__MNU_ANALYTICS_BRIDGE__ && window.__MNU_ANALYTICS_BRIDGE__.visitorId) ||
        localStorage.getItem('mnu_visitor_id_v1') || 'STUDENT';
      return String(vid).replace(/[^A-Za-z0-9]/g, '').slice(-6).toUpperCase() || 'EXAM';
    } catch (_) {
      return 'EXAM';
    }
  }

  function buildWatermarkSvgDataUri(tag) {
    const label = `MNU·AI EXAM · #${tag}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="190" viewBox="0 0 320 190"><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" transform="rotate(-24 160 95)" fill="rgba(29,78,216,0.065)" font-family="sans-serif" font-size="14" font-weight="700" letter-spacing="1.4">${label}</text></svg>`;
    return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
  }

  // =========================================================================
  // ANTI-COPY / ANTI-SELECTION / ANTI-SCREENSHOT PROTECTION LAYER
  // =========================================================================
  function attachExamProtections(ctx) {
    if (ctx.protectionsAttached) return;
    ctx.protectionsAttached = true;
    document.body.classList.add('fe-exam-locked');
    const screenEl = document.getElementById('finalExamScreen');
    if (screenEl) screenEl.classList.add('fe-exam-locked');

    const showShieldToast = (msg) => {
      const toast = ctx.container.querySelector('#feGuardToast');
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.remove('hidden');
      clearTimeout(ctx.toastTimer);
      ctx.toastTimer = setTimeout(() => {
        if (toast) toast.classList.add('hidden');
      }, 2600);
    };

    const flashPrivacyShield = (reasonAr, autoReleaseMs) => {
      if (ctx.phase !== 'active') return;
      const shield = ctx.container.querySelector('#fePrivacyShield');
      const shieldMsg = ctx.container.querySelector('#fePrivacyShieldMsg');
      if (shield) shield.classList.remove('hidden');
      if (shieldMsg && reasonAr) shieldMsg.textContent = reasonAr;
      if (autoReleaseMs > 0) {
        clearTimeout(ctx.shieldTimer);
        ctx.shieldTimer = setTimeout(() => {
          if (shield) shield.classList.add('hidden');
        }, autoReleaseMs);
      }
    };

    const hidePrivacyShield = () => {
      clearTimeout(ctx.shieldTimer);
      const shield = ctx.container.querySelector('#fePrivacyShield');
      if (shield) shield.classList.add('hidden');
    };

    const onCopyCut = (e) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        if (e.clipboardData) e.clipboardData.setData('text/plain', '');
      } catch (_) {}
      showShieldToast('⛔ النسخ معطّل أثناء الامتحان الشامل');
    };

    const onContextMenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
      showShieldToast('⛔ القائمة المختصرة والنسخ معطّلة أثناء الامتحان');
    };

    const onDragStart = (e) => {
      e.preventDefault();
    };

    const onSelectStart = (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
    };

    const onKeyDown = (e) => {
      const key = (e.key || '').toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const isInput = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA');

      // PrintScreen key detection
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        e.preventDefault();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText('').catch(() => {});
          }
        } catch (_) {}
        flashPrivacyShield('⛔ التقاط الشاشة محظور أثناء الامتحان — تم حجب الورقة مؤقتاً.', 2800);
        showShieldToast('⛔ لقطات الشاشة محظورة أثناء الامتحان');
        return;
      }

      // F12 / DevTools / View Source / Print / Save / Copy / Select All
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        showShieldToast('⛔ أدوات المطور معطّلة أثناء الامتحان');
        return;
      }
      if (ctrl && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 's')) {
        e.preventDefault();
        flashPrivacyShield('⛔ اختصارات التصوير والفحص معطّلة أثناء الامتحان.', 2200);
        showShieldToast('⛔ اختصارات التصوير والفحص معطّلة أثناء الامتحان');
        return;
      }
      if (ctrl && (key === 'c' || key === 'x' || key === 'p' || key === 's' || key === 'u')) {
        e.preventDefault();
        showShieldToast('⛔ النسخ والطباعة وحفظ الصفحة معطّلة أثناء الامتحان');
        return;
      }
      if (ctrl && key === 'a' && !isInput) {
        e.preventDefault();
        showShieldToast('⛔ تحديد النص معطّل أثناء الامتحان');
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText('').catch(() => {});
          }
        } catch (_) {}
        flashPrivacyShield('⛔ التقاط الشاشة محظور أثناء الامتحان — تم حجب الورقة مؤقتاً.', 2800);
      }
    };

    const onBlur = () => {
      if (ctx.phase === 'active') {
        flashPrivacyShield('🔒 تم حجب ورقة الامتحان مؤقتاً لحين العودة إلى نافذة الامتحان.', 0);
      }
    };

    const onFocus = () => {
      hidePrivacyShield();
    };

    const onVisChange = () => {
      if (ctx.phase !== 'active') return;
      if (document.hidden) {
        flashPrivacyShield('🔒 تم حجب ورقة الامتحان أثناء مغادرة التبويب.', 0);
      } else {
        hidePrivacyShield();
      }
    };

    const onBeforeUnload = (e) => {
      if (ctx.phase === 'active') {
        e.preventDefault();
        e.returnValue = 'الامتحان الشامل لا يزال قيد التقدم. هل أنت متأكد من المغادرة؟';
        return e.returnValue;
      }
      return undefined;
    };

    document.addEventListener('copy', onCopyCut, true);
    document.addEventListener('cut', onCopyCut, true);
    document.addEventListener('contextmenu', onContextMenu, true);
    document.addEventListener('dragstart', onDragStart, true);
    document.addEventListener('selectstart', onSelectStart, true);
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisChange);
    window.addEventListener('beforeunload', onBeforeUnload);

    ctx.cleanupProtections = () => {
      clearTimeout(ctx.toastTimer);
      clearTimeout(ctx.shieldTimer);
      document.body.classList.remove('fe-exam-locked');
      if (screenEl) screenEl.classList.remove('fe-exam-locked');
      document.removeEventListener('copy', onCopyCut, true);
      document.removeEventListener('cut', onCopyCut, true);
      document.removeEventListener('contextmenu', onContextMenu, true);
      document.removeEventListener('dragstart', onDragStart, true);
      document.removeEventListener('selectstart', onSelectStart, true);
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('keyup', onKeyUp, true);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('beforeunload', onBeforeUnload);
      ctx.protectionsAttached = false;
    };
  }

  function detachExamProtections(ctx) {
    if (ctx && typeof ctx.cleanupProtections === 'function') {
      ctx.cleanupProtections();
      ctx.cleanupProtections = null;
    }
  }

  // =========================================================================
  // COUNTING & GRADING ENGINE
  // =========================================================================
  function getAnswerCounts(ctx) {
    const exam = ctx.exam;
    const mcqs = exam.mcqs || [];
    const probs = exam.problems || [];
    const codes = exam.codeQuestions || [];

    let mcqAns = 0;
    mcqs.forEach((q) => { if (ctx.mcqAnswers[q.num]) mcqAns++; });
    let probAns = 0;
    probs.forEach((p) => { if ((ctx.problemAnswers[p.id] || '').trim().length > 0) probAns++; });
    let codeAns = 0;
    codes.forEach((c) => { if (ctx.codeAnswers[c.num]) codeAns++; });

    return {
      mcqAns,
      mcqTotal: mcqs.length,
      probAns,
      probTotal: probs.length,
      codeAns,
      codeTotal: codes.length,
      totalAns: mcqAns + probAns + codeAns,
      totalAll: mcqs.length + probs.length + codes.length
    };
  }

  function evaluateExam(ctx, timedOut) {
    const exam = ctx.exam;
    const mcqs = exam.mcqs || [];
    const probs = exam.problems || [];
    const codes = exam.codeQuestions || [];

    let mcqScore = 0;
    let mcqCorrect = 0;
    const wrongMcqs = [];
    mcqs.forEach((q) => {
      const ch = ctx.mcqAnswers[q.num] || null;
      if (ch === q.answer) {
        mcqCorrect++;
        mcqScore += Number(q.marks || 0.5);
      } else {
        wrongMcqs.push(q.num);
      }
    });

    let probScore = 0;
    let probCorrect = 0;
    const probGrades = {};
    const wrongProbs = [];
    probs.forEach((p) => {
      const res = gradeProblem(p, ctx.problemAnswers[p.id] || '');
      probGrades[p.id] = res;
      if (res.correct) {
        probCorrect++;
        probScore += Number(p.marks || 0);
      } else {
        wrongProbs.push(p.id);
      }
    });

    let codeScore = 0;
    let codeCorrect = 0;
    const wrongCodes = [];
    codes.forEach((c) => {
      const ch = ctx.codeAnswers[c.num] || null;
      if (ch === c.answer) {
        codeCorrect++;
        codeScore += Number(c.marks || 1);
      } else {
        wrongCodes.push(c.num);
      }
    });

    mcqScore = Math.round(mcqScore * 100) / 100;
    probScore = Math.round(probScore * 100) / 100;
    codeScore = Math.round(codeScore * 100) / 100;
    const totalScore = Math.round((mcqScore + probScore + codeScore) * 100) / 100;
    const maxScore = Number(exam.totalMarks || 60);
    const pct = maxScore > 0 ? Math.round((1000 * totalScore) / maxScore) / 10 : 0;

    const elapsedSec = ctx.startedAtMs
      ? Math.min(Number(exam.durationSeconds || 5400), Math.max(1, Math.round((Date.now() - ctx.startedAtMs) / 1000)))
      : 0;

    const counts = getAnswerCounts(ctx);

    return {
      totalScore,
      maxScore,
      pct,
      mcqScore,
      mcqMax: Number(exam.mcqMarks || 20),
      mcqCorrect,
      mcqTotal: mcqs.length,
      probScore,
      probMax: Number(exam.problemsMarks || 20),
      probCorrect,
      probTotal: probs.length,
      probGrades,
      codeScore,
      codeMax: Number(exam.codeMarks || 20),
      codeCorrect,
      codeTotal: codes.length,
      answeredCount: counts.totalAns,
      totalQuestions: counts.totalAll,
      durationSeconds: elapsedSec,
      timedOut: Boolean(timedOut),
      wrongMcqs,
      wrongProbs,
      wrongCodes,
      submittedAt: new Date().toISOString()
    };
  }

  // =========================================================================
  // RENDERERS: START GATE, ACTIVE EXAM, REVIEW SCREEN
  // =========================================================================
  function renderStartGate(ctx) {
    const exam = ctx.exam;
    const last = getLastSavedResult(exam.id);
    const mins = Number(exam.durationMinutes || 90);
    const hrsLabel = mins === 90 ? 'ساعة ونصف (90 دقيقة)' : `${mins} دقيقة`;

    ctx.container.innerHTML = `
      <div class="fe-gate-card">
        <div class="fe-gate-head">
          <span class="fe-gate-badge" dir="ltr">${escapeHtml(exam.badgeEn || 'Final Mock · 60 Marks')}</span>
          <span class="fe-gate-time-badge">⏱ المدة: ${escapeHtml(hrsLabel)}</span>
        </div>

        <h2 class="fe-gate-title-en" dir="ltr">${escapeHtml(exam.titleEn)}</h2>
        <p class="fe-gate-title-ar">${escapeHtml(exam.titleAr)}</p>
        <p class="fe-gate-sub">${escapeHtml(exam.subtitleAr || '')}</p>

        <div class="fe-breakdown-grid">
          <div class="fe-break-card">
            <span class="fe-break-num">${(exam.mcqs || []).length} سؤال</span>
            <strong>القسم 1: اختيار من متعدد</strong>
            <span class="fe-break-marks">${fmtMark(exam.mcqMarks || 20)} درجة · بنمط الميدتيرم</span>
          </div>
          <div class="fe-break-card">
            <span class="fe-break-num">${(exam.problems || []).length} مسألة</span>
            <strong>القسم 2: جميع مسائل المنهج</strong>
            <span class="fe-break-marks">${fmtMark(exam.problemsMarks || 20)} درجة · إدخال النتيجة النهائية</span>
          </div>
          <div class="fe-break-card">
            <span class="fe-break-num">${(exam.codeQuestions || []).length} فقرة</span>
            <strong>القسم 3: كود المحاضرة الأخيرة</strong>
            <span class="fe-break-marks">${fmtMark(exam.codeMarks || 20)} درجة · أكمل بالاختيار</span>
          </div>
        </div>

        ${last ? `
          <div class="fe-last-attempt-bar">
            <span>🏅 آخر نتيجة محفوظة لك على هذا الجهاز:</span>
            <strong>${fmtMark(last.totalScore)} / ${fmtMark(last.maxScore)} (${last.pct}%)</strong>
            <span class="fe-last-sub">اختر ${fmtMark(last.mcqScore)}/${fmtMark(last.mcqMax)} · مسائل ${fmtMark(last.probScore)}/${fmtMark(last.probMax)} · كود ${fmtMark(last.codeScore)}/${fmtMark(last.codeMax)}</span>
          </div>
        ` : ''}

        <div class="fe-rules-box">
          <h3>📋 تعليمات وقواعد الامتحان قبل البدء</h3>
          <ul>
            ${(exam.rulesAr || []).map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
          </ul>
        </div>

        <div class="fe-gate-notice">
          🔒 الأسئلة مخفية تماماً ولن تظهر إلا بعد الضغط على زر البدء أدناه.
        </div>

        <div class="fe-gate-actions">
          <button id="feStartExamBtn" class="btn-primary fe-start-btn" type="button">
            ▶ ابدأ الامتحان الآن (${escapeHtml(formatClock(exam.durationSeconds || 5400))})
          </button>
          <button id="feGateBackBtn" class="btn-secondary" type="button">
            ⇄ العودة لشاشة المادة
          </button>
        </div>
      </div>
    `;

    const startBtn = ctx.container.querySelector('#feStartExamBtn');
    const backBtn = ctx.container.querySelector('#feGateBackBtn');
    if (startBtn) startBtn.addEventListener('click', () => startExam(ctx));
    if (backBtn) backBtn.addEventListener('click', () => {
      if (ctx.callbacks && typeof ctx.callbacks.onBackHub === 'function') ctx.callbacks.onBackHub();
    });
  }

  function buildMcqActiveCard(q, chosen) {
    const letters = ['A', 'B', 'C', 'D'];
    const optsHtml = letters.map((L) => {
      const text = (q.options && q.options[L]) || '';
      const latex = q.optionsLatex && q.optionsLatex[L];
      const isSelected = chosen === L;
      const content = latex ? renderKatexSafe(latex, false) : escapeHtml(text);
      return `
        <button class="fe-opt-btn${isSelected ? ' is-selected' : ''}" type="button" data-fe-mcq="${q.num}" data-fe-opt="${L}" aria-pressed="${isSelected}">
          <span class="fe-opt-letter" dir="ltr">${L}</span>
          <span class="fe-opt-text" dir="ltr">${content}</span>
        </button>
      `;
    }).join('');

    return `
      <article class="fe-q-card" id="fe-mcq-card-${q.num}">
        <div class="fe-q-head">
          <span class="fe-q-num">سؤال ${q.num}</span>
          <span class="fe-q-marks">${fmtMark(q.marks || 0.5)} درجة</span>
        </div>
        <div class="fe-q-stem" dir="ltr">${escapeHtml(q.questionEn)}</div>
        <div class="fe-opt-grid">${optsHtml}</div>
      </article>
    `;
  }

  function buildProblemActiveCard(p, val) {
    const tableHtml = p.table ? `
      <div class="fe-table-wrap" dir="ltr">
        <table class="fe-data-table">
          <thead><tr>${p.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>${p.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    ` : '';

    const formulaHtml = p.formulaHintLatex ? `
      <div class="fe-prob-formula" dir="ltr">${renderKatexSafe(p.formulaHintLatex, true)}</div>
    ` : '';

    const refLabel = p.sourceRefAr && p.sourceRef
      ? `${p.sourceRefAr} · ${p.sourceRef}`
      : (p.sourceRefAr || p.sourceRef || '');

    return `
      <article class="fe-q-card fe-prob-card" id="fe-prob-card-${escapeHtml(p.id)}">
        <div class="fe-q-head">
          <div class="fe-q-head-right">
            <span class="fe-q-num">مسألة ${p.num} · ${escapeHtml(p.shortLabelAr || '')}</span>
            ${refLabel ? `<span class="fe-prob-source-pill">📍 ${escapeHtml(refLabel)}</span>` : ''}
          </div>
          <span class="fe-q-marks">${fmtMark(p.marks || 1)} درجة</span>
        </div>
        <h4 class="fe-prob-title-en" dir="ltr">${escapeHtml(p.titleEn)}</h4>
        <p class="fe-prob-prompt" dir="ltr">${escapeHtml(p.promptEn)}</p>
        ${tableHtml}
        ${formulaHtml}
        <div class="fe-prob-input-box">
          <label class="fe-prob-input-label" for="fe-prob-input-${escapeHtml(p.id)}">${escapeHtml(p.inputLabelAr || 'اكتب النتيجة النهائية هنا:')}</label>
          <div class="fe-prob-input-row">
            <input
              id="fe-prob-input-${escapeHtml(p.id)}"
              class="fe-problem-input"
              type="text"
              dir="ltr"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
              maxlength="40"
              data-fe-prob="${escapeHtml(p.id)}"
              placeholder="${escapeHtml(p.placeholderEn || 'Final answer...')}"
              value="${escapeHtml(val || '')}"
            />
            ${p.unitHintAr ? `<span class="fe-prob-unit">${escapeHtml(p.unitHintAr)}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function buildCodeActiveCard(c, chosen) {
    const letters = ['A', 'B', 'C', 'D'];
    const filledVal = chosen && c.options && c.options[chosen] ? c.options[chosen] : null;
    const blankHtml = filledVal
      ? `<span class="fe-code-blank is-filled">${escapeHtml(filledVal)}</span>`
      : `<span class="fe-code-blank">________</span>`;

    const optsHtml = letters.map((L) => {
      const codeTok = (c.options && c.options[L]) || '';
      const isSelected = chosen === L;
      return `
        <button class="fe-code-opt-btn${isSelected ? ' is-selected' : ''}" type="button" data-fe-code="${c.num}" data-fe-opt="${L}" aria-pressed="${isSelected}">
          <span class="fe-opt-letter" dir="ltr">${L}</span>
          <code class="fe-code-opt-token" dir="ltr">${escapeHtml(codeTok)}</code>
        </button>
      `;
    }).join('');

    return `
      <article class="fe-q-card fe-code-card" id="fe-code-card-${c.num}">
        <div class="fe-q-head">
          <span class="fe-q-num">كود ${c.num}</span>
          <span class="fe-q-marks">${fmtMark(c.marks || 1)} درجة</span>
        </div>
        <p class="fe-code-prompt-ar">${escapeHtml(c.promptAr)}</p>
        <pre class="fe-code-block" dir="ltr"><code>${escapeHtml(c.codeBefore)}${blankHtml}${escapeHtml(c.codeAfter)}</code></pre>
        <div class="fe-opt-grid fe-code-opt-grid">${optsHtml}</div>
      </article>
    `;
  }

  function updateActiveProgressUI(ctx) {
    const counts = getAnswerCounts(ctx);
    const progEl = ctx.container.querySelector('#feProgressText');
    if (progEl) progEl.textContent = `المُجاب: ${counts.totalAns} / ${counts.totalAll}`;
    const t1 = ctx.container.querySelector('#feTabCntMcq');
    const t2 = ctx.container.querySelector('#feTabCntProb');
    const t3 = ctx.container.querySelector('#feTabCntCode');
    if (t1) t1.textContent = `${counts.mcqAns}/${counts.mcqTotal}`;
    if (t2) t2.textContent = `${counts.probAns}/${counts.probTotal}`;
    if (t3) t3.textContent = `${counts.codeAns}/${counts.codeTotal}`;
  }

  function updateTimerUI(ctx) {
    const timerEl = ctx.container.querySelector('#feTimerValue');
    const badgeEl = ctx.container.querySelector('#feTimerBadge');
    if (timerEl) timerEl.textContent = formatClock(ctx.remainingSeconds);
    if (badgeEl) {
      badgeEl.classList.toggle('is-warn', ctx.remainingSeconds <= 900 && ctx.remainingSeconds > 300);
      badgeEl.classList.toggle('is-danger', ctx.remainingSeconds <= 300);
    }
  }

  function renderActiveExam(ctx) {
    const exam = ctx.exam;
    const tag = getWatermarkTag();
    const wmBg = buildWatermarkSvgDataUri(tag);
    const sec = ctx.activeSection || 'all';

    ctx.container.innerHTML = `
      <div class="fe-active-shell">
        <div class="fe-watermark-layer" aria-hidden="true" style="background-image:${wmBg}"></div>
        <div id="feGuardToast" class="fe-guard-toast hidden" role="status" aria-live="polite"></div>

        <!-- Privacy Shield for PrintScreen / Focus Loss -->
        <div id="fePrivacyShield" class="fe-privacy-shield hidden" role="alert">
          <div class="fe-privacy-shield-box">
            <div class="fe-shield-icon">🔒</div>
            <h3>وضع حماية الامتحان نشط</h3>
            <p id="fePrivacyShieldMsg">تم حجب ورقة الامتحان مؤقتاً. اضغط للعودة إلى الحل.</p>
            <button id="feShieldResumeBtn" class="btn-primary" type="button">العودة للامتحان ←</button>
          </div>
        </div>

        <!-- Confirm Submit Modal -->
        <div id="feConfirmModal" class="fe-confirm-modal hidden" role="dialog" aria-modal="true" aria-label="تأكيد تسليم الامتحان">
          <div class="fe-confirm-card">
            <h3>📤 تأكيد إنهاء وتسليم الامتحان</h3>
            <p id="feConfirmSummary" class="fe-confirm-summary"></p>
            <p class="fe-confirm-note">بعد التسليم سيتم تصحيح الامتحان فوراً من 60 درجة، وإظهار الشرح التفصيلي والحلول النموذجية لكل سؤال ومسألة وكود.</p>
            <div class="fe-confirm-actions">
              <button id="feConfirmYesBtn" class="btn-primary fe-finish-confirm-btn" type="button">✓ نعم، خلصت — سلّم وصحّح الآن</button>
              <button id="feConfirmNoBtn" class="btn-secondary" type="button">إلغاء ومراجعة الإجابات</button>
            </div>
          </div>
        </div>

        <!-- Sticky Exam Bar -->
        <div class="fe-sticky-bar">
          <div class="fe-sticky-top">
            <div class="fe-sticky-info">
              <span id="feTimerBadge" class="fe-timer-badge" dir="ltr">
                <span>⏱</span>
                <strong id="feTimerValue">${formatClock(ctx.remainingSeconds)}</strong>
              </span>
              <span id="feProgressText" class="fe-progress-pill">المُجاب: 0 / ${(exam.mcqs.length + exam.problems.length + exam.codeQuestions.length)}</span>
              <span class="fe-lock-pill">🔒 النسخ والتصوير معطّل</span>
            </div>
            <button id="feFinishBtn" class="btn-primary fe-finish-btn" type="button">
              ✓ خلصت — إنهاء وتسليم الامتحان
            </button>
          </div>

          <div class="fe-section-tabs" role="tablist" aria-label="أقسام الامتحان">
            <button class="chip-btn${sec === 'all' ? ' active' : ''}" data-fe-sec="all" type="button">الكل (60 درجة)</button>
            <button class="chip-btn${sec === 'mcq' ? ' active' : ''}" data-fe-sec="mcq" type="button">
              القسم 1: ${(exam.mcqs || []).length} اختر (${fmtMark(exam.mcqMarks || 20)}) <span id="feTabCntMcq" class="fe-tab-cnt" dir="ltr">0/${(exam.mcqs || []).length}</span>
            </button>
            <button class="chip-btn${sec === 'problems' ? ' active' : ''}" data-fe-sec="problems" type="button">
              القسم 2: ${(exam.problems || []).length} مسألة (${fmtMark(exam.problemsMarks || 20)}) <span id="feTabCntProb" class="fe-tab-cnt" dir="ltr">0/${(exam.problems || []).length}</span>
            </button>
            <button class="chip-btn${sec === 'code' ? ' active' : ''}" data-fe-sec="code" type="button">
              القسم 3: الكود أكمل (${fmtMark(exam.codeMarks || 20)}) <span id="feTabCntCode" class="fe-tab-cnt" dir="ltr">0/${(exam.codeQuestions || []).length}</span>
            </button>
          </div>
        </div>

        <!-- Section 1: 40 MCQs -->
        <section id="feSecMcq" class="fe-section-block${sec === 'all' || sec === 'mcq' ? '' : ' hidden'}">
          <div class="fe-sec-banner">
            <div>
              <h3 dir="ltr">Section 1: Multiple Choice Questions (40 × 0.5 = 20 Marks)</h3>
              <p>اختر الإجابة الصحيحة لكل سؤال — يمكنك تعديل اختيارك في أي وقت قبل التسليم.</p>
            </div>
          </div>
          <div class="fe-cards-stack">
            ${(exam.mcqs || []).map((q) => buildMcqActiveCard(q, ctx.mcqAnswers[q.num])).join('')}
          </div>
        </section>

        <!-- Section 2: All Curriculum Math Problems -->
        <section id="feSecProblems" class="fe-section-block${sec === 'all' || sec === 'problems' ? '' : ' hidden'}">
          <div class="fe-sec-banner">
            <div>
              <h3 dir="ltr">Section 2: All Curriculum Math Problems (${(exam.problems || []).length} Problems = ${fmtMark(exam.problemsMarks || 20)} Marks)</h3>
              <p>يظهر رقم المحاضرة والسلايد أعلى كل مسألة — احسب الحل في ورقتك واكتب النتيجة النهائية فقط في الخانة أسفل كل مسألة (يقبل الكسور مثل 3/4 أو العشري 0.75 أو النسبة 75%).</p>
            </div>
          </div>
          <div class="fe-cards-stack">
            ${(exam.problems || []).map((p) => buildProblemActiveCard(p, ctx.problemAnswers[p.id] || '')).join('')}
          </div>
        </section>

        <!-- Section 3: 20 Code Fill-in-the-Blank -->
        <section id="feSecCode" class="fe-section-block${sec === 'all' || sec === 'code' ? '' : ' hidden'}">
          <div class="fe-sec-banner">
            <div>
              <h3 dir="ltr">Section 3: Lecture 08–09 Face Recognition Code Fill-in-the-Blank (20 × 1 = 20 Marks)</h3>
              <p>اضغط على الاختيار الصحيح لملء الفراغ مباشرة داخل كود Python (يغطي أجزاء المشروع الـ 18 بالكامل).</p>
            </div>
          </div>
          <div class="fe-cards-stack">
            ${(exam.codeQuestions || []).map((c) => buildCodeActiveCard(c, ctx.codeAnswers[c.num])).join('')}
          </div>
        </section>

        <div class="fe-bottom-submit-wrap">
          <button id="feFinishBottomBtn" class="btn-primary fe-finish-btn fe-finish-bottom-btn" type="button">
            ✓ خلصت — إنهاء وتسليم الامتحان وعرض النتيجة والشرح التفصيلي
          </button>
        </div>
      </div>
    `;

    updateActiveProgressUI(ctx);
    updateTimerUI(ctx);

    // Event delegation inside active exam
    const shell = ctx.container.querySelector('.fe-active-shell');
    if (shell) {
      shell.addEventListener('click', (e) => {
        const shieldBtn = e.target.closest('#feShieldResumeBtn');
        if (shieldBtn) {
          const sh = ctx.container.querySelector('#fePrivacyShield');
          if (sh) sh.classList.add('hidden');
          return;
        }

        const secBtn = e.target.closest('[data-fe-sec]');
        if (secBtn) {
          const nextSec = secBtn.dataset.feSec || 'all';
          ctx.activeSection = nextSec;
          shell.querySelectorAll('[data-fe-sec]').forEach((b) => {
            b.classList.toggle('active', b.dataset.feSec === nextSec);
          });
          const s1 = shell.querySelector('#feSecMcq');
          const s2 = shell.querySelector('#feSecProblems');
          const s3 = shell.querySelector('#feSecCode');
          if (s1) s1.classList.toggle('hidden', nextSec !== 'all' && nextSec !== 'mcq');
          if (s2) s2.classList.toggle('hidden', nextSec !== 'all' && nextSec !== 'problems');
          if (s3) s3.classList.toggle('hidden', nextSec !== 'all' && nextSec !== 'code');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        const mcqBtn = e.target.closest('[data-fe-mcq]');
        if (mcqBtn) {
          const qNum = Number(mcqBtn.dataset.feMcq);
          const opt = mcqBtn.dataset.feOpt;
          ctx.mcqAnswers[qNum] = opt;
          const card = document.getElementById(`fe-mcq-card-${qNum}`);
          if (card) {
            card.querySelectorAll('[data-fe-mcq]').forEach((b) => {
              const sel = b.dataset.feOpt === opt;
              b.classList.toggle('is-selected', sel);
              b.setAttribute('aria-pressed', String(sel));
            });
          }
          updateActiveProgressUI(ctx);
          return;
        }

        const codeBtn = e.target.closest('[data-fe-code]');
        if (codeBtn) {
          const cNum = Number(codeBtn.dataset.feCode);
          const opt = codeBtn.dataset.feOpt;
          ctx.codeAnswers[cNum] = opt;
          const cObj = (exam.codeQuestions || []).find((x) => x.num === cNum);
          const card = document.getElementById(`fe-code-card-${cNum}`);
          if (card && cObj) {
            const blank = card.querySelector('.fe-code-blank');
            if (blank && cObj.options && cObj.options[opt]) {
              blank.textContent = cObj.options[opt];
              blank.classList.add('is-filled');
            }
            card.querySelectorAll('[data-fe-code]').forEach((b) => {
              const sel = b.dataset.feOpt === opt;
              b.classList.toggle('is-selected', sel);
              b.setAttribute('aria-pressed', String(sel));
            });
          }
          updateActiveProgressUI(ctx);
          return;
        }

        if (e.target.closest('#feFinishBtn') || e.target.closest('#feFinishBottomBtn')) {
          openConfirmSubmit(ctx);
          return;
        }
        if (e.target.closest('#feConfirmNoBtn')) {
          const m = ctx.container.querySelector('#feConfirmModal');
          if (m) m.classList.add('hidden');
          return;
        }
        if (e.target.closest('#feConfirmYesBtn')) {
          finishExam(ctx, false);
        }
      });

      shell.addEventListener('input', (e) => {
        const inp = e.target.closest('[data-fe-prob]');
        if (!inp) return;
        ctx.problemAnswers[inp.dataset.feProb] = inp.value;
        updateActiveProgressUI(ctx);
      });
    }
  }

  function openConfirmSubmit(ctx) {
    const counts = getAnswerCounts(ctx);
    const modal = ctx.container.querySelector('#feConfirmModal');
    const summaryEl = ctx.container.querySelector('#feConfirmSummary');
    const missing = counts.totalAll - counts.totalAns;
    if (summaryEl) {
      summaryEl.innerHTML = `
        تمت الإجابة على <strong>${counts.totalAns}</strong> من أصل <strong>${counts.totalAll}</strong> فقرة:
        اختر (<strong>${counts.mcqAns}/${counts.mcqTotal}</strong>) ·
        مسائل (<strong>${counts.probAns}/${counts.probTotal}</strong>) ·
        كود (<strong>${counts.codeAns}/${counts.codeTotal}</strong>).
        ${missing > 0 ? `<br><span class="fe-confirm-warn">⚠️ يتبقى ${missing} فقرة بدون إجابة (ستُحسب صفراً عند التسليم).</span>` : '<br><span class="fe-confirm-ok">✓ ممتاز! أجبت على جميع الفقرات.</span>'}
      `;
    }
    if (modal) modal.classList.remove('hidden');
  }

  function buildReviewMcqCard(q, chosen) {
    const isCorrect = chosen === q.answer;
    const letters = ['A', 'B', 'C', 'D'];
    const optsHtml = letters.map((L) => {
      const text = (q.options && q.options[L]) || '';
      const latex = q.optionsLatex && q.optionsLatex[L];
      const content = latex ? renderKatexSafe(latex, false) : escapeHtml(text);
      let cls = 'fe-opt-btn is-review';
      if (L === q.answer) cls += ' is-correct';
      else if (L === chosen && chosen !== q.answer) cls += ' is-wrong';
      return `
        <div class="${cls}">
          <span class="fe-opt-letter" dir="ltr">${L}</span>
          <span class="fe-opt-text" dir="ltr">${content}</span>
          ${L === q.answer ? '<span class="fe-opt-tag fe-tag-ok">✓ الإجابة الصحيحة</span>' : ''}
          ${L === chosen && chosen !== q.answer ? '<span class="fe-opt-tag fe-tag-bad">✕ اختيارك</span>' : ''}
        </div>
      `;
    }).join('');

    const exp = q.explanationAr || {};
    return `
      <article class="fe-q-card fe-review-card ${isCorrect ? 'is-card-ok' : 'is-card-bad'}" data-fe-is-wrong="${isCorrect ? '0' : '1'}">
        <div class="fe-q-head">
          <div class="fe-q-head-right">
            <span class="fe-q-num">سؤال ${q.num}</span>
            <span class="fe-q-ref" dir="ltr">${escapeHtml(q.sourceRef || '')}</span>
          </div>
          <span class="fe-status-badge ${isCorrect ? 'is-ok' : 'is-bad'}">
            ${isCorrect ? `✓ صحيح (+${fmtMark(q.marks || 0.5)} / ${fmtMark(q.marks || 0.5)})` : chosen ? `✕ خطأ (0 / ${fmtMark(q.marks || 0.5)})` : `⚪ بدون إجابة (0 / ${fmtMark(q.marks || 0.5)})`}
          </span>
        </div>
        <div class="fe-q-stem" dir="ltr">${escapeHtml(q.questionEn)}</div>
        <div class="fe-opt-grid">${optsHtml}</div>
        <div class="fe-explain-box">
          <div class="fe-explain-title">💡 الشرح التفصيلي للسؤال والإجابة</div>
          ${exp.questionExplain ? `<p><strong>فهم السؤال:</strong> ${formatInlineCode(exp.questionExplain)}</p>` : ''}
          ${exp.summary ? `<p><strong>الشرح:</strong> ${formatInlineCode(exp.summary)}</p>` : ''}
          ${exp.whyOthersWrong ? `<div class="fe-explain-others"><strong>لماذا باقي الاختيارات خاطئة:</strong><br>${formatInlineCode(exp.whyOthersWrong)}</div>` : ''}
        </div>
      </article>
    `;
  }

  function buildReviewProblemCard(p, userRaw, gradeObj) {
    const isCorrect = Boolean(gradeObj && gradeObj.correct);
    const sol = p.notebookSolution || {};
    const tableHtml = p.table ? `
      <div class="fe-table-wrap" dir="ltr">
        <table class="fe-data-table">
          <thead><tr>${p.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>${p.table.rows.map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>
    ` : '';

    const refLabel = p.sourceRefAr && p.sourceRef
      ? `${p.sourceRefAr} · ${p.sourceRef}`
      : (p.sourceRefAr || p.sourceRef || '');

    return `
      <article class="fe-q-card fe-prob-card fe-review-card ${isCorrect ? 'is-card-ok' : 'is-card-bad'}" data-fe-is-wrong="${isCorrect ? '0' : '1'}">
        <div class="fe-q-head">
          <div class="fe-q-head-right">
            <span class="fe-q-num">مسألة ${p.num} · ${escapeHtml(p.shortLabelAr || '')}</span>
            ${refLabel ? `<span class="fe-prob-source-pill">📍 ${escapeHtml(refLabel)}</span>` : ''}
          </div>
          <span class="fe-status-badge ${isCorrect ? 'is-ok' : 'is-bad'}">
            ${isCorrect ? `✓ صحيح (+${fmtMark(p.marks)} / ${fmtMark(p.marks)})` : (userRaw && userRaw.trim()) ? `✕ خطأ (0 / ${fmtMark(p.marks)})` : `⚪ بدون إجابة (0 / ${fmtMark(p.marks)})`}
          </span>
        </div>
        <h4 class="fe-prob-title-en" dir="ltr">${escapeHtml(p.titleEn)}</h4>
        <p class="fe-prob-prompt" dir="ltr">${escapeHtml(p.promptEn)}</p>
        ${tableHtml}

        <div class="fe-prob-compare-grid">
          <div class="fe-prob-cmp ${isCorrect ? 'is-ok' : 'is-bad'}">
            <span>إجابتك النهائية:</span>
            <strong dir="ltr">${escapeHtml((userRaw || '').trim() || '— (لم تكتب إجابة)')}</strong>
          </div>
          <div class="fe-prob-cmp is-correct-ans">
            <span>الناتج الصحيح المعتمد:</span>
            <strong dir="ltr">${escapeHtml(p.correctDisplayEn || '')}</strong>
          </div>
        </div>

        <div class="fe-notebook-sol">
          <div class="fe-explain-title">📓 الحل النموذجي بالكشكول والشرح بالتفصيل</div>
          ${sol.formulaLatex ? `<div class="fe-prob-formula" dir="ltr">${renderKatexSafe(sol.formulaLatex, true)}</div>` : ''}
          ${Array.isArray(sol.stepsEn) ? `
            <div class="fe-nb-steps" dir="ltr">
              ${sol.stepsEn.map((st) => `<div class="fe-nb-step">${escapeHtml(st)}</div>`).join('')}
            </div>
          ` : ''}
          ${sol.explainAr ? `<p class="fe-nb-explain-ar"><strong>الشرح بالعربي:</strong> ${formatInlineCode(sol.explainAr)}</p>` : ''}
        </div>
      </article>
    `;
  }

  function buildReviewCodeCard(c, chosen) {
    const isCorrect = chosen === c.answer;
    const correctTok = (c.options && c.options[c.answer]) || '';
    const chosenTok = chosen && c.options && c.options[chosen] ? c.options[chosen] : null;
    const letters = ['A', 'B', 'C', 'D'];

    const optsHtml = letters.map((L) => {
      const tok = (c.options && c.options[L]) || '';
      let cls = 'fe-code-opt-btn is-review';
      if (L === c.answer) cls += ' is-correct';
      else if (L === chosen && chosen !== c.answer) cls += ' is-wrong';
      return `
        <div class="${cls}">
          <span class="fe-opt-letter" dir="ltr">${L}</span>
          <code class="fe-code-opt-token" dir="ltr">${escapeHtml(tok)}</code>
          ${L === c.answer ? '<span class="fe-opt-tag fe-tag-ok">✓</span>' : ''}
          ${L === chosen && chosen !== c.answer ? '<span class="fe-opt-tag fe-tag-bad">✕</span>' : ''}
        </div>
      `;
    }).join('');

    return `
      <article class="fe-q-card fe-code-card fe-review-card ${isCorrect ? 'is-card-ok' : 'is-card-bad'}" data-fe-is-wrong="${isCorrect ? '0' : '1'}">
        <div class="fe-q-head">
          <div class="fe-q-head-right">
            <span class="fe-q-num">كود ${c.num}</span>
            <span class="fe-q-ref" dir="ltr">${escapeHtml(c.slideRef || '')}</span>
          </div>
          <span class="fe-status-badge ${isCorrect ? 'is-ok' : 'is-bad'}">
            ${isCorrect ? `✓ صحيح (+${fmtMark(c.marks || 1)} / ${fmtMark(c.marks || 1)})` : chosen ? `✕ خطأ (0 / ${fmtMark(c.marks || 1)})` : `⚪ بدون إجابة (0 / ${fmtMark(c.marks || 1)})`}
          </span>
        </div>
        <p class="fe-code-prompt-ar">${escapeHtml(c.promptAr)}</p>
        <pre class="fe-code-block" dir="ltr"><code>${escapeHtml(c.codeBefore)}<span class="fe-code-blank is-correct-fill">${escapeHtml(correctTok)}</span>${escapeHtml(c.codeAfter)}</code></pre>
        ${!isCorrect && chosenTok ? `<div class="fe-code-wrong-note">اختيارك كان: <code dir="ltr">${escapeHtml(chosenTok)}</code> · الصحيح: <code dir="ltr">${escapeHtml(correctTok)}</code></div>` : ''}
        <div class="fe-opt-grid fe-code-opt-grid">${optsHtml}</div>
        <div class="fe-explain-box">
          <div class="fe-explain-title">💡 شرح الكود بالتفصيل</div>
          <p>${formatInlineCode(c.explanationAr || '')}</p>
        </div>
      </article>
    `;
  }

  function renderReviewScreen(ctx) {
    const exam = ctx.exam;
    const res = ctx.result;
    const grade = getGradeMeta(res.pct);
    const wrongTotal = res.wrongMcqs.length + res.wrongProbs.length + res.wrongCodes.length;

    ctx.container.innerHTML = `
      <div class="fe-review-shell">
        <div class="fe-cert-card">
          <div class="fe-cert-top">
            <span class="fe-gate-badge" dir="ltr">${escapeHtml(exam.badgeEn || 'Final Mock')}</span>
            <span class="fe-grade-pill ${grade.cls}">${grade.label}</span>
          </div>

          <div class="fe-cert-score-hero">
            <div class="fe-cert-big" dir="ltr">
              <strong>${fmtMark(res.totalScore)}</strong>
              <span>/ ${fmtMark(res.maxScore)}</span>
            </div>
            <div class="fe-cert-pct">${res.pct}% · ${res.timedOut ? 'انتهى الوقت وتم التسليم تلقائياً ⏱' : 'تم التسليم بنجاح ✓'}</div>
            <div class="fe-cert-meta">
              <span>⏱ الوقت المستغرق: <strong>${escapeHtml(formatDurationAr(res.durationSeconds))}</strong></span>
              <span>📝 المُجاب: <strong>${res.answeredCount} / ${res.totalQuestions}</strong></span>
              <span id="feSyncStatus" class="fe-sync-pill">⏳ جاري حفظ الدرجة في سجل الامتحانات...</span>
            </div>
          </div>

          <div class="fe-cert-sections-grid">
            <div class="fe-cert-sec">
              <span>القسم 1: 40 اختر</span>
              <strong dir="ltr">${fmtMark(res.mcqScore)} / ${fmtMark(res.mcqMax)}</strong>
              <small>${res.mcqCorrect} صحيح من ${res.mcqTotal}</small>
            </div>
            <div class="fe-cert-sec">
              <span>القسم 2: المسائل</span>
              <strong dir="ltr">${fmtMark(res.probScore)} / ${fmtMark(res.probMax)}</strong>
              <small>${res.probCorrect} صحيح من ${res.probTotal}</small>
            </div>
            <div class="fe-cert-sec">
              <span>القسم 3: الكود أكمل</span>
              <strong dir="ltr">${fmtMark(res.codeScore)} / ${fmtMark(res.codeMax)}</strong>
              <small>${res.codeCorrect} صحيح من ${res.codeTotal}</small>
            </div>
          </div>

          <div class="fe-cert-actions">
            <button id="feRetakeBtn" class="btn-primary" type="button">↻ محاولة امتحان جديد</button>
            <button id="feReviewBackHubBtn" class="btn-secondary" type="button">⇄ العودة لشاشة المادة</button>
          </div>
        </div>

        <div class="fe-review-filter-bar" role="tablist" aria-label="تصفية مراجعة الامتحان">
          <button class="chip-btn active" data-fe-rfilter="all" type="button">الكل (${res.totalQuestions})</button>
          <button class="chip-btn" data-fe-rfilter="wrong" type="button">الأخطاء فقط (${wrongTotal})</button>
          <button class="chip-btn" data-fe-rfilter="mcq" type="button">القسم 1: اختر (${res.mcqTotal})</button>
          <button class="chip-btn" data-fe-rfilter="problems" type="button">القسم 2: مسائل (${res.probTotal})</button>
          <button class="chip-btn" data-fe-rfilter="code" type="button">القسم 3: كود (${res.codeTotal})</button>
        </div>

        <section id="feRevSecMcq" class="fe-section-block">
          <div class="fe-sec-banner">
            <div>
              <h3 dir="ltr">Section 1 Review: 40 MCQs (${fmtMark(res.mcqScore)} / ${fmtMark(res.mcqMax)})</h3>
              <p>التصحيح والشرح التفصيلي لكل سؤال اختيار من متعدد.</p>
            </div>
          </div>
          <div class="fe-cards-stack">
            ${(exam.mcqs || []).map((q) => buildReviewMcqCard(q, ctx.mcqAnswers[q.num])).join('')}
          </div>
        </section>

        <section id="feRevSecProb" class="fe-section-block">
          <div class="fe-sec-banner">
            <div>
              <h3 dir="ltr">Section 2 Review: Curriculum Math Problems (${fmtMark(res.probScore)} / ${fmtMark(res.probMax)})</h3>
              <p>مقارنة نتيجتك بالناتج الصحيح + خطوات الحل بالكشكول والشرح بالعربي.</p>
            </div>
          </div>
          <div class="fe-cards-stack">
            ${(exam.problems || []).map((p) => buildReviewProblemCard(p, ctx.problemAnswers[p.id] || '', res.probGrades[p.id])).join('')}
          </div>
        </section>

        <section id="feRevSecCode" class="fe-section-block">
          <div class="fe-sec-banner">
            <div>
              <h3 dir="ltr">Section 3 Review: Lecture 08–09 Python Code (${fmtMark(res.codeScore)} / ${fmtMark(res.codeMax)})</h3>
              <p>الكود الكامل بالإجابات الصحيحة مع الشرح التفصيلي لكل جزء.</p>
            </div>
          </div>
          <div class="fe-cards-stack">
            ${(exam.codeQuestions || []).map((c) => buildReviewCodeCard(c, ctx.codeAnswers[c.num])).join('')}
          </div>
        </section>
      </div>
    `;

    const shell = ctx.container.querySelector('.fe-review-shell');
    if (shell) {
      shell.addEventListener('click', (e) => {
        const fBtn = e.target.closest('[data-fe-rfilter]');
        if (fBtn) {
          const mode = fBtn.dataset.feRfilter || 'all';
          shell.querySelectorAll('[data-fe-rfilter]').forEach((b) => {
            b.classList.toggle('active', b.dataset.feRfilter === mode);
          });
          const s1 = shell.querySelector('#feRevSecMcq');
          const s2 = shell.querySelector('#feRevSecProb');
          const s3 = shell.querySelector('#feRevSecCode');
          const onlyWrong = mode === 'wrong';
          if (s1) s1.classList.toggle('hidden', mode !== 'all' && mode !== 'wrong' && mode !== 'mcq');
          if (s2) s2.classList.toggle('hidden', mode !== 'all' && mode !== 'wrong' && mode !== 'problems');
          if (s3) s3.classList.toggle('hidden', mode !== 'all' && mode !== 'wrong' && mode !== 'code');
          shell.querySelectorAll('.fe-review-card').forEach((card) => {
            if (onlyWrong) {
              card.classList.toggle('hidden', card.dataset.feIsWrong !== '1');
            } else {
              card.classList.remove('hidden');
            }
          });
          return;
        }
        if (e.target.closest('#feRetakeBtn')) {
          resetToGate(ctx);
          return;
        }
        if (e.target.closest('#feReviewBackHubBtn')) {
          if (ctx.callbacks && typeof ctx.callbacks.onBackHub === 'function') ctx.callbacks.onBackHub();
        }
      });
    }
  }

  // =========================================================================
  // LIFECYCLE TRANSITIONS
  // =========================================================================
  function startExam(ctx) {
    ctx.phase = 'active';
    ctx.mcqAnswers = {};
    ctx.problemAnswers = {};
    ctx.codeAnswers = {};
    ctx.activeSection = 'all';
    ctx.result = null;
    ctx.remainingSeconds = Number(ctx.exam.durationSeconds || 5400);
    ctx.startedAtMs = Date.now();

    attachExamProtections(ctx);
    renderActiveExam(ctx);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    clearInterval(ctx.timerInterval);
    ctx.timerInterval = setInterval(() => {
      if (ctx.phase !== 'active') {
        clearInterval(ctx.timerInterval);
        return;
      }
      const elapsed = Math.floor((Date.now() - ctx.startedAtMs) / 1000);
      ctx.remainingSeconds = Math.max(0, Number(ctx.exam.durationSeconds || 5400) - elapsed);
      updateTimerUI(ctx);
      if (ctx.remainingSeconds <= 0) {
        clearInterval(ctx.timerInterval);
        finishExam(ctx, true);
      }
    }, 1000);
  }

  function finishExam(ctx, timedOut) {
    if (ctx.phase !== 'active') return;
    clearInterval(ctx.timerInterval);
    ctx.timerInterval = null;
    ctx.phase = 'review';

    // Hide any focus-loss privacy shield while keeping anti-copy/anti-select/PrintScreen active on the exam paper
    clearTimeout(ctx.shieldTimer);
    const activeShield = ctx.container.querySelector('#fePrivacyShield');
    if (activeShield) activeShield.classList.add('hidden');

    const res = evaluateExam(ctx, timedOut);
    ctx.result = res;

    saveLastResultLocally(ctx.exam.id, {
      totalScore: res.totalScore,
      maxScore: res.maxScore,
      pct: res.pct,
      mcqScore: res.mcqScore,
      mcqMax: res.mcqMax,
      probScore: res.probScore,
      probMax: res.probMax,
      codeScore: res.codeScore,
      codeMax: res.codeMax,
      durationSeconds: res.durationSeconds,
      submittedAt: res.submittedAt
    });

    renderReviewScreen(ctx);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Submit result to Supabase Owner Dashboard Exams tracker
    const syncEl = ctx.container.querySelector('#feSyncStatus');
    if (typeof window.submitMockExamResult === 'function') {
      window.submitMockExamResult({
        subject: ctx.exam.subjectId,
        examId: ctx.exam.id,
        examTitle: ctx.exam.titleAr || ctx.exam.titleEn,
        mcqScore: res.mcqScore,
        mcqMax: res.mcqMax,
        problemsScore: res.probScore,
        problemsMax: res.probMax,
        codeScore: res.codeScore,
        codeMax: res.codeMax,
        answeredCount: res.answeredCount,
        totalQuestions: res.totalQuestions,
        durationSeconds: res.durationSeconds,
        timedOut: res.timedOut,
        details: {
          mcq_correct: res.mcqCorrect,
          mcq_total: res.mcqTotal,
          prob_correct: res.probCorrect,
          prob_total: res.probTotal,
          code_correct: res.codeCorrect,
          code_total: res.codeTotal,
          wrong_mcqs: res.wrongMcqs.slice(0, 40),
          wrong_probs: res.wrongProbs.slice(0, 20),
          wrong_codes: res.wrongCodes.slice(0, 20)
        }
      }).then((r) => {
        if (!syncEl) return;
        if (r && r.ok) {
          syncEl.textContent = '✓ تم حفظ نتيجتك في سجل الامتحانات';
          syncEl.classList.add('is-saved');
        } else {
          syncEl.textContent = '✓ تم حفظ النتيجة محلياً على جهازك';
        }
      }).catch(() => {
        if (syncEl) syncEl.textContent = '✓ تم حفظ النتيجة محلياً على جهازك';
      });
    } else if (syncEl) {
      syncEl.textContent = '✓ تم حفظ النتيجة محلياً على جهازك';
    }
  }

  function resetToGate(ctx) {
    clearInterval(ctx.timerInterval);
    detachExamProtections(ctx);
    ctx.phase = 'gate';
    ctx.mcqAnswers = {};
    ctx.problemAnswers = {};
    ctx.codeAnswers = {};
    ctx.result = null;
    renderStartGate(ctx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // PUBLIC MOUNT / UNMOUNT API
  // =========================================================================
  window.unmountFinalExamScreen = function () {
    if (!activeMount) return;
    clearInterval(activeMount.timerInterval);
    detachExamProtections(activeMount);
    if (activeMount.container) activeMount.container.innerHTML = '';
    activeMount = null;
  };

  window.isFinalExamInProgress = function () {
    return Boolean(activeMount && activeMount.phase === 'active');
  };

  window.mountFinalExamScreen = function (container, examObj, callbacks) {
    if (!container || !examObj) return;
    // If already mounted for this exact exam and in active/review state, keep it alive
    if (activeMount && activeMount.container === container && activeMount.exam && activeMount.exam.id === examObj.id && activeMount.phase !== 'gate') {
      return;
    }
    window.unmountFinalExamScreen();
    const ctx = {
      container,
      exam: examObj,
      callbacks: callbacks || {},
      phase: 'gate',
      activeSection: 'all',
      mcqAnswers: {},
      problemAnswers: {},
      codeAnswers: {},
      remainingSeconds: Number(examObj.durationSeconds || 5400),
      startedAtMs: 0,
      timerInterval: null,
      result: null,
      protectionsAttached: false,
      cleanupProtections: null,
      toastTimer: null,
      shieldTimer: null
    };
    activeMount = ctx;
    renderStartGate(ctx);
  };
})();
