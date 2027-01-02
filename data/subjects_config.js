/* ============================================================================
   Central Scalable Subject Registry — MNU AI Study Platform
   ============================================================================
   Adding or editing a subject requires ONLY:
     1) Adding/updating its entry in window.SUBJECT_REGISTRY below.
     2) Adding lecture data files calling window.registerLecture('<id>', {...}).
     3) Adding optional PDF entries in data/lecture_pdfs.js under '<id>'.
     4) Including the <script> tags in index.html.
   No changes needed in app.js, analytics.js, styles.css, or Supabase SQL!
   ============================================================================ */

(function () {
  'use strict';

  // App Version & Global Registries (kept external for strict no-unsafe-inline CSP)
  window.APP_VERSION = '20270102-02';

  // Global Top-Center Quran MP3 Player (Multi-Reciter Scalable Playlist)
  // Reciter 1 (Default): Sheikh Said Al-Dabbah Al-Jazairi (Default: Surah At-Tawbah + Surahs 5-13)
  // Reciter 2: Sheikh Tarek Youssef Arafa (Featured Ghafir Qiyam 1445 FIRST + Qiyam/Taraweeh Surahs 5-13)
  window.SITE_QURAN_AUDIO = {
    defaultTrackId: 'quran-tawbah-said-dabbah',
    reciters: [
      {
        id: 'said-dabbah',
        reciterAr: 'الشيخ سعيد الدباح الجزائري',
        shortReciterAr: 'الشيخ سعيد الدباح',
        tracks: [
          {
            id: 'quran-005-maidah-said-dabbah',
            surahNum: 5,
            titleAr: 'سورة المائدة',
            file: 'audio/quran_005_maidah_said_dabbah.mp3'
          },
          {
            id: 'quran-006-anam-said-dabbah',
            surahNum: 6,
            titleAr: 'سورة الأنعام',
            file: 'audio/quran_006_anam_said_dabbah.mp3'
          },
          {
            id: 'quran-007-araf-said-dabbah',
            surahNum: 7,
            titleAr: 'سورة الأعراف',
            file: 'audio/quran_007_araf_said_dabbah.mp3'
          },
          {
            id: 'quran-008-anfal-said-dabbah',
            surahNum: 8,
            titleAr: 'سورة الأنفال',
            file: 'audio/quran_008_anfal_said_dabbah.mp3'
          },
          {
            id: 'quran-tawbah-said-dabbah',
            surahNum: 9,
            titleAr: 'سورة التوبة',
            file: 'audio/quran_tawbah_said_dabbah.mp3',
            sourceStartSec: 13.5
          },
          {
            id: 'quran-010-yunus-said-dabbah',
            surahNum: 10,
            titleAr: 'سورة يونس',
            file: 'audio/quran_010_yunus_said_dabbah.mp3'
          },
          {
            id: 'quran-011-hud-said-dabbah',
            surahNum: 11,
            titleAr: 'سورة هود',
            file: 'audio/quran_011_hud_said_dabbah.mp3'
          },
          {
            id: 'quran-012-yusuf-said-dabbah',
            surahNum: 12,
            titleAr: 'سورة يوسف',
            file: 'audio/quran_012_yusuf_said_dabbah.mp3'
          },
          {
            id: 'quran-013-rad-said-dabbah',
            surahNum: 13,
            titleAr: 'سورة الرعد',
            file: 'audio/quran_013_rad_said_dabbah.mp3'
          }
        ]
      },
      {
        id: 'tarek-arafa',
        reciterAr: 'الشيخ طارق يوسف عرفة',
        shortReciterAr: 'الشيخ طارق يوسف عرفة',
        tracks: [
          {
            id: 'quran-ghafir-tarek-arafa',
            surahNum: '★',
            featured: true,
            badgeAr: 'قيام 1445',
            titleAr: 'يوم هم بارزون · غافر',
            fullTitleAr: 'سورة غافر (يوم هم بارزون) — صلاة القيام 1445',
            file: 'audio/quran_ghafir_tarek_arafa.mp3'
          },
          {
            id: 'quran-005-maidah-tarek-arafa',
            surahNum: 5,
            badgeAr: 'تراويح 1440',
            titleAr: 'سورة المائدة',
            fullTitleAr: 'سورة المائدة كاملة — مصحف التراويح 1440',
            file: 'audio/quran_005_maidah_tarek_arafa.mp3'
          },
          {
            id: 'quran-006-anam-tarek-arafa',
            surahNum: 6,
            badgeAr: 'تراويح 1440',
            titleAr: 'سورة الأنعام',
            fullTitleAr: 'سورة الأنعام كاملة — مصحف التراويح 1440',
            file: 'audio/quran_006_anam_tarek_arafa.mp3'
          },
          {
            id: 'quran-007-araf-tarek-arafa',
            surahNum: 7,
            badgeAr: 'تراويح 1434',
            titleAr: 'سورة الأعراف',
            fullTitleAr: 'أول سورة الأعراف — تراويح رمضان 1434',
            file: 'audio/quran_007_araf_tarek_arafa.mp3'
          },
          {
            id: 'quran-008-anfal-tarek-arafa',
            surahNum: 8,
            badgeAr: 'تراويح',
            titleAr: 'سورة الأنفال',
            fullTitleAr: 'سورة الأنفال كاملة — صلاة التراويح',
            file: 'audio/quran_008_anfal_tarek_arafa.mp3'
          },
          {
            id: 'quran-009-tawbah-tarek-arafa',
            surahNum: 9,
            badgeAr: 'تراويح',
            titleAr: 'سورة التوبة',
            fullTitleAr: 'سورة التوبة (1–110) — صلاة التراويح',
            file: 'audio/quran_009_tawbah_tarek_arafa.mp3'
          },
          {
            id: 'quran-010-yunus-tarek-arafa',
            surahNum: 10,
            badgeAr: 'تراويح',
            titleAr: 'سورة يونس',
            fullTitleAr: 'سورة يونس كاملة — صلاة التراويح',
            file: 'audio/quran_010_yunus_tarek_arafa.mp3'
          },
          {
            id: 'quran-011-hud-tarek-arafa',
            surahNum: 11,
            badgeAr: 'صلاة القيام',
            titleAr: 'سورة هود',
            fullTitleAr: 'مقطع خاشع من سورة هود — صلاة القيام',
            file: 'audio/quran_011_hud_tarek_arafa.mp3'
          },
          {
            id: 'quran-012-yusuf-tarek-arafa',
            surahNum: 12,
            badgeAr: 'قيام 1444',
            titleAr: 'سورة يوسف',
            fullTitleAr: 'سورة يوسف كاملة — صلاة القيام 1444',
            file: 'audio/quran_012_yusuf_tarek_arafa.mp3'
          },
          {
            id: 'quran-013-rad-tarek-arafa',
            surahNum: 13,
            badgeAr: 'رمضان 1439',
            titleAr: 'سورة الرعد',
            fullTitleAr: 'ما تيسر من سورة الرعد — رمضان 1439',
            file: 'audio/quran_013_rad_tarek_arafa.mp3'
          }
        ]
      }
    ]
  };

  // Global Salawat Top Notice Schedule (10 times per rolling 24 hours, every 2h 24m, 3s each)
  window.SITE_SALAWAT_CONFIG = {
    maxPer24h: 10,
    windowMs: 24 * 60 * 60 * 1000,
    minGapMs: (24 * 60 * 60 * 1000) / 10,
    durationMs: 3000
  };

  window.LECTURE_PDFS = window.LECTURE_PDFS || {};
  window.SUBJECT_FORMULAS = window.SUBJECT_FORMULAS || {};
  window.SUBJECT_MIDTERMS = window.SUBJECT_MIDTERMS || {};
  window.SUBJECT_SHEETS = window.SUBJECT_SHEETS || {};
  window.SUBJECT_FINAL_EXAMS = window.SUBJECT_FINAL_EXAMS || {};

  window.registerMidterm = function (subjectId, midtermObj) {
    if (!subjectId || !midtermObj) return;
    window.SUBJECT_MIDTERMS[subjectId] = midtermObj;
  };

  window.registerSheet = function (subjectId, sheetObj) {
    if (!subjectId || !sheetObj) return;
    window.SUBJECT_SHEETS[subjectId] = sheetObj;
  };

  window.registerFinalExam = function (subjectId, examObj) {
    if (!subjectId || !examObj) return;
    window.SUBJECT_FINAL_EXAMS[subjectId] = examObj;
  };

  // Unified lecture store (backward-compatible with legacy subject arrays)
  window.SUBJECT_LECTURES = window.SUBJECT_LECTURES || {};
  window.AI453_LECTURES = window.AI453_LECTURES || [];
  window.DL_LECTURES = window.DL_LECTURES || [];
  window.AILAB_LECTURES = window.AILAB_LECTURES || [];

  window.SUBJECT_LECTURES.cp = window.AI453_LECTURES;
  window.SUBJECT_LECTURES.dl = window.DL_LECTURES;
  window.SUBJECT_LECTURES.ailab = window.AILAB_LECTURES;
  window.SUBJECT_LECTURES.embedded = window.SUBJECT_LECTURES.embedded || [];
  window.SUBJECT_LECTURES.pattern = window.SUBJECT_LECTURES.pattern || [];

  window.registerLecture = function (subjectId, lectureObj) {
    if (!subjectId || !lectureObj) return;
    if (!window.SUBJECT_LECTURES[subjectId]) {
      window.SUBJECT_LECTURES[subjectId] = [];
    }
    window.SUBJECT_LECTURES[subjectId].push(lectureObj);
  };

  window.SUBJECT_REGISTRY = [
    {
      id: 'cp',
      badge: 'AI453 · CP',
      titleEn: 'Computational Perception',
      titleAr: 'الإدراك الحاسوبي',
      cardSubtitleAr: 'الإدراك الحاسوبي',
      shortLabelAr: 'الإدراك الحاسوبي (CP)',
      shortCode: 'CP',
      subtitleAr: '8 محاضرات · 160 سؤال + 24 مسألة + PDF وريكوردات',
      descAr: '',
      enterBtnAr: 'ادخل الإدراك الحاسوبي ←',
      sidebarTitle: 'المحاضرات (1 – 8)',
      storageKey: 'ai453_qbank_state_v1',
      cardClass: 'subject-card-cp',
      codeClass: '',
      btnClass: '',
      barClass: '',
      hasSummary: false,
      hasProblems: true,
      hasPdfs: true,
      hasSheet: false,
      hasHub: true,
      defaultTab: 'mcq',
      curriculumBtnAr: '📚 الأسئلة والمسائل',
      extraMetaTags: [],
      needsKatex: false,
      stats: { lectureCount: 8, mcqCount: 160, tfCount: 0, totalQuestions: 160, problemCount: 24 },
      scripts: [
        'data/lecture1.js',
        'data/lecture2.js',
        'data/lecture3.js',
        'data/lecture4.js',
        'data/lecture5.js',
        'data/lecture6.js',
        'data/lecture7.js',
        'data/lecture8.js',
        'data/cp_formulas.js'
      ],
      pdfsHeader: {
        kickerAr: 'AI453 · المحاضرات الأصلية PDF',
        titleEn: 'Computational Perception — Lecture Slides (8 PDFs)',
        titleAr: 'المحاضرات من 1 إلى 8 والريكوردات الصوتية',
        backHubBtnAr: '⇄ شاشة اختيار الإدراك الحاسوبي',
        goCurriculumBtnAr: '📚 بنك الأسئلة والمسائل ←'
      },
      hub: {
        kickerAr: 'AI453 · Computational Perception',
        kickerClass: '',
        titleAr: 'اختر القسم',
        descAr: '',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-cp',
            codeClass: '',
            btnClass: '',
            codeEn: 'Q-Bank · Lec 1 – 8',
            showProgress: true,
            titleEn: 'Question Bank & Problems',
            titleAr: 'بنك الأسئلة والمسائل المحلولة',
            descAr: '160 سؤال بتلميح وشرح عربي مفصل + 24 مسألة بالحل المباشر.',
            metaTags: ['8 محاضرات', '160 سؤال', '24 مسألة'],
            showQuestionCountTag: false,
            btnAr: 'ادخل بنك الأسئلة ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF & Audio · 8 Lec',
            pillText: 'Lectures 1 – 8',
            pillClass: 'pdf-pill',
            titleEn: 'Lectures PDF & Recordings',
            titleAr: 'ملفات المحاضرات والريكوردات',
            descAr: 'فتح مباشر داخل المتصفح مع تشغيل الريكوردات في الخلفية.',
            metaTags: ['8 ملفات PDF', '🎧 8 ريكوردات'],
            btnAr: 'ادخل المحاضرات والريكوردات ←'
          }
        ]
      }
    },
    {
      id: 'dl',
      badge: 'DL · ANN',
      titleEn: 'Deep Learning',
      titleAr: 'التعلم العميق · د. بلال أ. حامد',
      cardSubtitleAr: 'التعلم العميق · د. بلال أ. حامد',
      shortLabelAr: 'التعلم العميق (Deep Learning)',
      shortCode: 'Deep Learning',
      subtitleAr: '6 محاضرات · التلخيص + PDF + Practice + Mock Exam',
      descAr: '',
      enterBtnAr: 'ادخل التعلم العميق ←',
      sidebarTitle: 'المحاضرات (1 – 6)',
      storageKey: 'dl_qbank_state_v1',
      cardClass: 'subject-card-dl',
      codeClass: 'subject-code-dl',
      btnClass: 'btn-dl',
      barClass: 'subject-bar-fill-dl',
      hasSummary: true,
      hasProblems: false,
      hasPdfs: true,
      hasSheet: false,
      hasPractice: true,
      hasMock: true,
      hasHub: true,
      defaultTab: 'summary',
      curriculumBtnAr: '📚 التلخيص والأسئلة',
      pdfCountTagAr: '6 محاضرات PDF',
      extraMetaTags: ['Practice 234 + Mock 42'],
      needsKatex: true,
      stats: { lectureCount: 7, mcqCount: 153, tfCount: 0, totalQuestions: 153, problemCount: 0 },
      scripts: [
        'data/dl_lecture1.js',
        'data/dl_lecture2.js',
        'data/dl_lecture3.js',
        'data/dl_lecture4.js',
        'data/dl_lecture5.js',
        'data/dl_lecture6_part1.js',
        'data/dl_lecture6_part2.js'
      ],
      practiceScripts: ['data/dl_practice_mock.js'],
      pdfsHeader: {
        kickerAr: 'Deep Learning · المحاضرات الأصلية PDF',
        titleEn: 'Deep Learning — Lecture Slides (7 PDFs)',
        titleAr: 'الأسابيع 1 إلى 6 (شامل Week 6 الجزأين) والريكوردات',
        backHubBtnAr: '⇄ شاشة اختيار Deep Learning',
        goCurriculumBtnAr: '📚 التلخيص والأسئلة ←'
      },
      hub: {
        kickerAr: 'Deep Learning · د. بلال أ. حامد',
        kickerClass: 'dl-kicker',
        titleAr: 'اختر القسم',
        descAr: '',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-dl',
            codeClass: 'subject-code-dl',
            btnClass: 'btn-dl',
            codeEn: 'Summary · Weeks 1 – 6',
            showProgress: true,
            titleEn: 'Summary & Question Bank',
            titleAr: 'التلخيص المنظّم وبنك الأسئلة',
            descAr: 'تلخيص الأسابيع 1 إلى 6 بالكامل مع ترجمة وبنك أسئلة ورا كل محاضرة.',
            metaTags: ['6 محاضرات (7 أجزاء)', '153 سؤال'],
            showQuestionCountTag: false,
            btnAr: 'ادخل التلخيص والأسئلة ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF & Audio · 7 Files',
            pillText: 'Weeks 1 – 6',
            pillClass: 'pdf-pill',
            titleEn: 'Lectures PDF & Recordings',
            titleAr: 'ملفات المحاضرات والريكوردات',
            descAr: 'ملفات السلايدز الأصلية والريكوردات الصوتية مباشرة بالمتصفح.',
            metaTags: ['7 ملفات PDF', '🎧 8 ريكوردات'],
            btnAr: 'ادخل المحاضرات والريكوردات ←'
          },
          {
            mode: 'practice',
            cardClass: 'subject-card-drbelal-practice',
            codeClass: 'subject-code-drbelal-practice',
            btnClass: 'btn-drbelal-practice',
            codeEn: 'Practice · by Dr Belal',
            pillText: '234 Qs',
            pillClass: 'drbelal-practice-pill',
            titleEn: 'Practice · by Dr Belal',
            titleAr: 'بنك التدريب — by Dr Belal',
            descAr: 'اختر بين اختياري وصح وغلط ومقالي ومسائل بنفس إجابات الدكتور.',
            metaTags: ['122 اختياري', '54 صح وغلط', '24 مقالي + 34 مسألة'],
            btnAr: 'ادخل Practice ←'
          },
          {
            mode: 'mock',
            cardClass: 'subject-card-drbelal-mock',
            codeClass: 'subject-code-drbelal-mock',
            btnClass: 'btn-drbelal-mock',
            codeEn: 'Mock exam · by Dr Belal',
            pillText: '42 Qs',
            pillClass: 'drbelal-mock-pill',
            titleEn: 'Mock exam · by Dr Belal',
            titleAr: 'الامتحان التجريبي — by Dr Belal',
            descAr: '30 سؤال اختيار من متعدد + 12 سؤال مقالي ومسائل بنفس إجابات الدكتور.',
            metaTags: ['30 اختياري', '6 مقالي', '6 مسائل'],
            btnAr: 'ابدأ Mock exam ←'
          }
        ]
      }
    },
    {
      id: 'ailab',
      badge: 'AI Lab · SC',
      titleEn: 'AI Lab (Soft Computing)',
      titleAr: 'معمل الذكاء الاصطناعي · الحوسبة المرنة',
      cardSubtitleAr: 'معمل الذكاء الاصطناعي · الحوسبة المرنة',
      shortLabelAr: 'معمل الذكاء الاصطناعي (AI Lab)',
      shortCode: 'AI Lab',
      subtitleAr: '6 محاضرات · التلخيص منفصل + 118 سؤال متوازن + 14 مسألة بالكشكول + الشيت + PDF',
      descAr: '',
      enterBtnAr: 'ادخل AI Lab ←',
      sidebarTitle: 'المحاضرات (1 – 6)',
      storageKey: 'ailab_qbank_state_v1',
      cardClass: 'subject-card-ailab',
      codeClass: 'subject-code-ailab',
      btnClass: 'btn-ailab',
      barClass: 'subject-bar-fill-ailab',
      hasSummary: true,
      hasProblems: true,
      separateSummaryAndQuiz: true,
      hasPdfs: true,
      hasSheet: true,
      sheetBtnAr: '📝 الشيت الأول',
      sheetSidebarBtnAr: '📝 فتح الشيت الأول المحلول',
      sheetShortLabelAr: 'الشيت الأول',
      summaryTabLabelAr: 'ملخص المحاضرة كامل',
      summaryBadgeAr: 'ملخص المحاضرة الرسمي',
      problemsTabTitleAr: 'مسائل وأمثلة المحاضرة بالكشكول',
      hasHub: true,
      defaultTab: 'mcq',
      curriculumBtnAr: '📝 الأسئلة والمسائل',
      extraMetaTags: ['14 مسألة بالكشكول', 'الشيت الأول'],
      needsKatex: true,
      stats: { lectureCount: 6, mcqCount: 118, tfCount: 0, totalQuestions: 118, problemCount: 14 },
      scripts: [
        'data/ailab_lecture1.js',
        'data/ailab_lecture2.js',
        'data/ailab_lecture3.js',
        'data/ailab_lecture4.js',
        'data/ailab_lecture5.js',
        'data/ailab_lecture6.js'
      ],
      sheetScripts: ['data/ailab_sheet1.js'],
      pdfsHeader: {
        kickerAr: 'AI Lab · المحاضرات الأصلية PDF',
        titleEn: 'AI Lab — Lecture Slides (6 PDFs)',
        titleAr: 'المحاضرات الستة والريكوردات الصوتية',
        backHubBtnAr: '⇄ شاشة اختيار AI Lab',
        goCurriculumBtnAr: '📝 بنك الأسئلة والمسائل ←'
      },
      hub: {
        kickerAr: 'AI Lab · Soft Computing',
        kickerClass: 'ailab-kicker',
        titleAr: 'اختر القسم',
        descAr: '',
        cards: [
          {
            mode: 'summaryOnly',
            cardClass: 'subject-card-ailab',
            codeClass: 'subject-code-ailab',
            btnClass: 'btn-ailab',
            codeEn: 'Summaries · Lec 1 – 6',
            pillText: '6 محاضرات كاملة',
            titleEn: 'Organized Lecture Summaries',
            titleAr: 'التلخيص المنظّم للمحاضرات',
            descAr: 'تلخيص كامل للمحاضرات الستة مع زر شرح تفصيلي لكل توبك (منفصل تماماً عن الأسئلة).',
            metaTags: ['6 محاضرات', 'شرح تفصيلي لكل توبك'],
            btnAr: 'ادخل التلخيص ←'
          },
          {
            mode: 'curriculum',
            cardClass: 'subject-card-ailab',
            codeClass: 'subject-code-ailab',
            btnClass: 'btn-ailab',
            codeEn: 'Q-Bank & Problems · Lec 1 – 6',
            showProgress: true,
            titleEn: 'MCQ Bank & Notebook Problems',
            titleAr: 'بنك الأسئلة والمسائل بالكشكول',
            descAr: '118 سؤال اختياري متوازن بدون حرق للإجابة + تبويب المسائل والأمثلة للمحاضرات 3 إلى 6 من فوق.',
            metaTags: ['6 محاضرات', '118 سؤال MCQ', '14 مسألة بالكشكول'],
            showQuestionCountTag: false,
            btnAr: 'ادخل الأسئلة والمسائل ←'
          },
          {
            mode: 'sheet',
            cardClass: 'subject-card-sheet',
            codeClass: 'subject-code-sheet',
            btnClass: 'btn-sheet',
            codeEn: 'Sheet 1 · Model Answers',
            pillText: '4 أسئلة',
            titleEn: 'Sheet 1 — Solved',
            titleAr: 'الشيت الأول محلول',
            descAr: 'حل نموذجي للأسئلة الأربعة والـ GA Flowchart ومسألة الجيل الأول.',
            metaTags: ['4 أسئلة محلولة', 'مسألة الجيل الأول'],
            btnAr: 'ادخل الشيت المحلول ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF & Audio · 6 Lec',
            pillText: 'Lectures 1 – 6',
            pillClass: 'pdf-pill',
            titleEn: 'Lectures PDF & Recordings',
            titleAr: 'ملفات المحاضرات والريكوردات',
            descAr: 'ملفات المحاضرات الستة والريكوردات مباشرة بالمتصفح.',
            metaTags: ['6 ملفات PDF', '🎧 5 ريكوردات'],
            btnAr: 'ادخل المحاضرات والريكوردات ←'
          }
        ]
      }
    },
    {
      id: 'embedded',
      badge: 'ES · MCU',
      titleEn: 'Embedded Systems',
      titleAr: 'الأنظمة المدمجة · د. إيناس الجلداوي',
      cardSubtitleAr: 'الأنظمة المدمجة · د. إيناس الجلداوي',
      shortLabelAr: 'الأنظمة المدمجة (Embedded Systems)',
      shortCode: 'Embedded',
      subtitleAr: '6 محاضرات · 191 سؤال + 17 مسألة + PDF وريكوردات',
      descAr: '',
      enterBtnAr: 'ادخل الأنظمة المدمجة ←',
      sidebarTitle: 'المحاضرات (1 – 6)',
      storageKey: 'mnu_qbank_state_embedded_v1',
      cardClass: 'subject-card-embedded',
      codeClass: '',
      btnClass: '',
      barClass: '',
      hasSummary: false,
      hasProblems: true,
      hasPdfs: true,
      hasSheet: false,
      hasHub: true,
      defaultTab: 'mcq',
      curriculumBtnAr: '📝 الأسئلة والمسائل',
      problemsTabTitleAr: 'مسائل وأمثلة المحاضرة بالكشكول',
      extraMetaTags: [],
      needsKatex: true,
      stats: { lectureCount: 6, mcqCount: 121, tfCount: 70, totalQuestions: 191, problemCount: 17 },
      scripts: [
        'data/embedded_lec1.js',
        'data/embedded_lec2.js',
        'data/embedded_lec3.js',
        'data/embedded_lec4.js',
        'data/embedded_lec5.js',
        'data/embedded_lec6.js'
      ],
      pdfsHeader: {
        kickerAr: 'Embedded Systems · المحاضرات الأصلية PDF',
        titleEn: 'Embedded Systems — Lecture Slides (6 PDFs)',
        titleAr: 'المحاضرات الستة والريكوردات الصوتية',
        backHubBtnAr: '⇄ شاشة اختيار الأنظمة المدمجة',
        goCurriculumBtnAr: '📝 بنك الأسئلة والمسائل ←'
      },
      hub: {
        kickerAr: 'Embedded Systems · د. إيناس الجلداوي',
        kickerClass: '',
        titleAr: 'اختر القسم',
        descAr: '',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-embedded',
            codeClass: '',
            btnClass: '',
            codeEn: 'Q-Bank · Lec 1 – 6',
            showProgress: true,
            titleEn: 'Question Bank & Problems',
            titleAr: 'بنك الأسئلة والمسائل المحلولة',
            descAr: '121 اختياري + 70 صح وغلط + 17 مسألة بالكشكول مع شرح عربي.',
            metaTags: ['6 محاضرات', '191 سؤال', '17 مسألة'],
            showQuestionCountTag: false,
            btnAr: 'ادخل الأسئلة والمسائل ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF & Audio · 6 Lec',
            pillText: 'Lectures 1 – 6',
            pillClass: 'pdf-pill',
            titleEn: 'Lectures PDF & Recordings',
            titleAr: 'ملفات المحاضرات والريكوردات',
            descAr: 'ملفات المحاضرات الستة والريكوردات مباشرة بالمتصفح.',
            metaTags: ['6 ملفات PDF', '🎧 6 ريكوردات'],
            btnAr: 'ادخل المحاضرات والريكوردات ←'
          }
        ]
      }
    },
    {
      id: 'pattern',
      badge: 'PR · ML',
      titleEn: 'Pattern Recognition',
      titleAr: 'التعرف على الأنماط · د. مينا س. يونان',
      cardSubtitleAr: 'التعرف على الأنماط · د. مينا س. يونان',
      shortLabelAr: 'التعرف على الأنماط (Pattern Recognition)',
      shortCode: 'Pattern',
      subtitleAr: '7 محاضرات · 292 سؤال + 61 مسألة + الامتحان الشامل (60 درجة) + الميدتيرم + الشيت + PDF',
      descAr: '',
      enterBtnAr: 'ادخل التعرف على الأنماط ←',
      sidebarTitle: 'المحاضرات (7 ملفات)',
      storageKey: 'mnu_qbank_state_pattern_v1',
      cardClass: 'subject-card-pattern',
      codeClass: '',
      btnClass: '',
      barClass: '',
      hasSummary: false,
      hasProblems: true,
      hasPdfs: true,
      hasSheet: true,
      sheetBtnAr: '📝 شيت المراجعة',
      sheetSidebarBtnAr: '📝 فتح شيت المراجعة المحلول',
      sheetShortLabelAr: 'شيت المراجعة (19 سؤالاً)',
      hasMidterm: true,
      midtermTotalMcqs: 10,
      hasFinalExam: true,
      hasHub: true,
      defaultTab: 'mcq',
      curriculumBtnAr: '📝 الأسئلة والمسائل',
      problemsTabTitleAr: 'مسائل وأمثلة المحاضرة بالكشكول',
      extraMetaTags: ['امتحان شامل 60 درجة', 'امتحان الميدتيرم', 'شيت المراجعة'],
      needsKatex: true,
      stats: { lectureCount: 7, mcqCount: 292, tfCount: 0, totalQuestions: 292, problemCount: 61 },
      scripts: [
        'data/pattern_lec1.js',
        'data/pattern_lec2.js',
        'data/pattern_lec3.js',
        'data/pattern_lec4.js',
        'data/pattern_lec5.js',
        'data/pattern_lec6_7.js',
        'data/pattern_lec8_9.js'
      ],
      midtermScripts: ['data/pattern_midterm.js'],
      sheetScripts: ['data/pattern_review_sheet.js'],
      finalExamScripts: ['final_exam.js', 'data/pattern_final_mock.js'],
      pdfsHeader: {
        kickerAr: 'Pattern Recognition · المحاضرات الأصلية PDF',
        titleEn: 'Pattern Recognition — Lecture Slides, Labs & Sheet (11 PDFs)',
        titleAr: 'المحاضرات من 1 إلى 9 + ملفات العملي وشرح الكود وشيت المراجعة والريكوردات الصوتية',
        backHubBtnAr: '⇄ شاشة اختيار التعرف على الأنماط',
        goCurriculumBtnAr: '📝 بنك الأسئلة والمسائل ←'
      },
      hub: {
        kickerAr: 'Pattern Recognition · د. مينا س. يونان',
        kickerClass: '',
        titleAr: 'اختر القسم',
        descAr: '',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-pattern',
            codeClass: '',
            btnClass: '',
            codeEn: 'Q-Bank · Lec 1 – 9',
            showProgress: true,
            titleEn: 'MCQ Bank & Notebook Problems',
            titleAr: 'بنك الأسئلة والمسائل المحلولة',
            descAr: '292 سؤال اختياري + 61 مثال ومسألة محلولة بالكشكول.',
            metaTags: ['7 محاضرات', '292 سؤال', '61 مسألة'],
            showQuestionCountTag: false,
            btnAr: 'ادخل الأسئلة والمسائل ←'
          },
          {
            mode: 'midterm',
            cardClass: 'subject-card-midterm',
            codeClass: 'subject-code-midterm',
            btnClass: '',
            codeEn: 'Midterm · BIT482',
            showMidtermProgress: true,
            titleEn: 'Midterm Exam (2026/2027)',
            titleAr: 'امتحان الميدتيرم المحلول',
            descAr: '10 أسئلة MCQ بتلميح وشرح تفصيلي بعد الحل + مسألة حجم العينة بالكشكول.',
            metaTags: ['10 أسئلة MCQ (5 درجات)', 'مسألة بالكشكول (5 درجات)', '31/10/2026'],
            btnAr: 'ادخل امتحان الميدتيرم ←'
          },
          {
            mode: 'finalExam',
            cardClass: 'subject-card-final-exam',
            codeClass: 'subject-code-final-exam',
            btnClass: 'btn-final-exam',
            codeEn: 'Final Mock · 60 Marks',
            pillText: '⏱ ساعة ونصف · 60 درجة',
            pillClass: 'final-exam-pill',
            titleEn: 'Comprehensive Final Mock Exam',
            titleAr: 'الامتحان الشامل التجريبي (60 درجة)',
            descAr: '40 اختر بنمط الميدتيرم (20) + 20 مسألة تغطي كل المنهج برقم المحاضرة والسلايد (20) + 20 كود أكمل بالاختيار (20). الشرح والتصحيح بعد التسليم فقط.',
            metaTags: ['⏱ 90 دقيقة', '40 اختر (20)', '20 مسألة (20)', '20 كود أكمل (20)'],
            btnAr: 'ادخل الامتحان الشامل ←'
          },
          {
            mode: 'sheet',
            cardClass: 'subject-card-pattern',
            codeClass: '',
            btnClass: '',
            codeEn: 'Review Sheet · 19 Qs',
            pillText: '19 سؤالاً محلولاً',
            titleEn: 'Review Sheet — Solved',
            titleAr: 'شيت المراجعة المختصر للامتحان',
            descAr: 'إجابات مختصرة ومباشرة لليلة الامتحان (7 نظري + 10 مسائل مباشرة + كشف الوجوه).',
            metaTags: ['7 نظري', '10 مسائل بالكشكول', '2 كشف وجوه + Python'],
            btnAr: 'ادخل شيت المراجعة ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF & Audio · 11 Files',
            pillText: 'Lec 1 – 9 + Labs',
            pillClass: 'pdf-pill',
            titleEn: 'Lectures PDF, Labs & Recordings',
            titleAr: 'ملفات المحاضرات والعملي والريكوردات',
            descAr: 'المحاضرات الأصلية وملفات العملي وشرح الكود وشيت المراجعة والريكوردات مباشرة بالمتصفح.',
            metaTags: ['11 ملف PDF', '🎧 8 ريكوردات'],
            btnAr: 'ادخل المحاضرات والريكوردات ←'
          }
        ]
      }
    }
  ];
})();
