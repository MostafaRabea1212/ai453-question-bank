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
  window.APP_VERSION = '20261227-22';
  window.AILAB_SHEET1 = window.AILAB_SHEET1 || null;
  window.LECTURE_PDFS = window.LECTURE_PDFS || {};
  window.SUBJECT_FORMULAS = window.SUBJECT_FORMULAS || {};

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
      titleAr: 'بنك أسئلة الإدراك الحاسوبي',
      cardSubtitleAr: 'مادة الإدراك الحاسوبي (المحاضرات 1 – 8 + ملفات PDF 1 – 8)',
      shortLabelAr: 'الإدراك الحاسوبي (CP)',
      shortCode: 'CP',
      subtitleAr: 'المحاضرات 1 إلى 8 · اختيار من متعدد + 24 مسألة محلولة + 8 ملفات PDF أصلية',
      descAr:
        'بنك الأسئلة الكامل لأول 8 محاضرات (أسئلة اختيار من متعدد بتصحيح فوري وشرح عربي مفصل + 24 مسألة بالحل المباشر والشرح خطوة بخطوة) بالإضافة إلى فتح ملفات المحاضرات الأصلية PDF (من 1 إلى 8) مباشرة من المتصفح.',
      enterBtnAr: 'ادخل مادة الإدراك الحاسوبي ←',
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
      curriculumBtnAr: '📚 بنك الأسئلة والمسائل',
      extraMetaTags: ['24 مسألة محلولة'],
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
        kickerAr: 'AI453 · Computational Perception · المحاضرات الأصلية PDF',
        titleEn: 'Computational Perception — Original Lecture Slides (8 PDFs)',
        titleAr: 'ملفات المحاضرات الأصلية (من المحاضرة 1 إلى المحاضرة 8) — فتح مباشر من المتصفح',
        backHubBtnAr: '⇄ شاشة اختيار الإدراك الحاسوبي',
        goCurriculumBtnAr: '📚 الذهاب لبنك الأسئلة والمسائل (8 محاضرات) ←'
      },
      hub: {
        kickerAr: 'AI453 · Computational Perception',
        kickerClass: '',
        titleAr: 'اختار عايز تدخل بنك الأسئلة والمسائل ولا المحاضرات الأصلية PDF',
        descAr:
          'تقدر تدخل على بنك الأسئلة التفاعلي والـ 24 مسألة المحلولة لأول 8 محاضرات، أو تفتح ملفات المحاضرات الأصلية PDF (من 1 إلى 8) وتقرأها مباشرة من المتصفح.',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-cp',
            codeClass: '',
            btnClass: '',
            codeEn: 'Q-Bank · Lectures 1 – 8',
            showProgress: true,
            titleEn: 'Question Bank & Solved Problems',
            titleAr: 'بنك الأسئلة والـ 24 مسألة المحلولة (المحاضرات 1 – 8)',
            descAr:
              '160 سؤال اختيار من متعدد مع تلميح قبل الحل وشرح عربي مفصل بعد الإجابة، بالإضافة إلى 3 مسائل محلولة وراء كل محاضرة بالحل النموذجي المباشر والشرح خطوة بخطوة.',
            metaTags: ['8 محاضرات كاملة', '24 مسألة محلولة'],
            showQuestionCountTag: true,
            btnAr: 'ادخل على بنك الأسئلة والمسائل ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF · 8 Lectures',
            pillText: 'Lectures 1 – 7',
            pillClass: 'pdf-pill',
            titleEn: 'Original Lecture Slides (PDF)',
            titleAr: 'ملفات المحاضرات الأصلية — فتح مباشر من المتصفح',
            descAr:
              'ملفات المحاضرات الثمانية الأصلية لمادة Computational Perception بصيغة PDF جاهزة للتصفح المباشر داخل المتصفح على الكمبيوتر والموبايل أو الفتح في تبويب جديد أو التحميل.',
            metaTags: ['8 ملفات PDF أصلية', 'من المحاضرة 1 إلى 8', 'عرض مباشر بالمتصفح'],
            btnAr: 'ادخل على المحاضرات الأصلية (PDF) ←'
          }
        ]
      }
    },
    {
      id: 'dl',
      badge: 'DL · ANN',
      titleEn: 'Deep Learning',
      titleAr: 'مادة التعلم العميق — د. بلال أ. حامد',
      cardSubtitleAr: 'مادة التعلم العميق — د. بلال أ. حامد (التلخيص + PDF + Practice + Mock Exam)',
      shortLabelAr: 'التعلم العميق (Deep Learning)',
      shortCode: 'Deep Learning',
      subtitleAr: 'التلخيص المنظّم (Weeks 1–6) + ملفات PDF + بنك التدريب Practice (234 سؤال) + الامتحان التجريبي Mock Exam (42 سؤال)',
      descAr:
        'اختار تدخل على التلخيص المنظّم وبنك الأسئلة، أو ملفات المحاضرات الأصلية PDF، أو قسم Practice (234 سؤال مع Flashcards وبحث ومؤقت)، أو قسم Mock Exam (امتحان تجريبي 42 سؤال) كل قسم لوحده.',
      enterBtnAr: 'ادخل مادة التعلم العميق ←',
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
      extraMetaTags: ['Practice · 234 سؤال', 'Mock Exam · 42 سؤال'],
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
        kickerAr: 'Deep Learning · د. بلال أ. حامد · المحاضرات الأصلية PDF',
        titleEn: 'Deep Learning — Original Lecture Slides (7 PDFs)',
        titleAr: 'ملفات المحاضرات الأصلية (الأسابيع 1 إلى 6 شاملة Week 6 الجزأين) — فتح مباشر من المتصفح',
        backHubBtnAr: '⇄ شاشة اختيار Deep Learning',
        goCurriculumBtnAr: '📚 الذهاب للتلخيص والأسئلة (6 محاضرات / 7 أجزاء) ←'
      },
      hub: {
        kickerAr: 'Deep Learning · د. بلال أ. حامد',
        kickerClass: 'dl-kicker',
        titleAr: 'اختر القسم الذي تريد الدخول إليه في مادة التعلم العميق',
        descAr:
          'تقدر تدخل على التلخيص المنظّم وبنك الأسئلة، أو المحاضرات الأصلية PDF والريكوردات، أو قسم Practice (234 سؤال) لوحده، أو قسم Mock Exam (42 سؤال) لوحده.',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-dl',
            codeClass: 'subject-code-dl',
            btnClass: 'btn-dl',
            codeEn: 'Summary · Weeks 1 – 6',
            showProgress: true,
            titleEn: 'Summary & Question Bank',
            titleAr: 'التلخيص المنظّم وبنك الأسئلة (6 محاضرات / 7 أجزاء)',
            descAr:
              'تلخيصك المنظّم لأول 4 محاضرات بدون تغيير كلام نهائياً مع استكمال النقاط الناقصة من السلايدز + ترجمات عربية، بالإضافة لتلخيص المحاضرة الخامسة والمحاضرة السادسة بجزأيها كاملة بدون تفويت سلايد مع رسومات توضيحية وبنك أسئلة شامل ورا كل محاضرة.',
            metaTags: ['6 محاضرات كاملة (7 أجزاء)', 'رسومات وترجمة كاملة'],
            showQuestionCountTag: true,
            btnAr: 'ادخل على التلخيص والأسئلة ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF · 7 Lectures',
            pillText: 'Weeks 1 – 6',
            pillClass: 'pdf-pill',
            titleEn: 'Original Lecture Slides (PDF)',
            titleAr: 'المحاضرات نفسها والريكوردات — فتح مباشر من المتصفح',
            descAr:
              'ملفات المحاضرات الأصلية كاملة بصيغة PDF (الأسابيع 1 إلى 5 بالإضافة إلى الأسبوع السادس الجزء الأول والثاني) مع عرض مباشر داخل المتصفح أو فتح في تبويب جديد أو تحميل وتشغيل الريكوردات.',
            metaTags: ['7 ملفات PDF أصلية', 'شامل Week 6 Part 1 & 2', 'عرض مباشر بالمتصفح'],
            btnAr: 'ادخل على المحاضرات الأصلية (PDF) ←'
          },
          {
            mode: 'practice',
            cardClass: 'subject-card-drbelal-practice',
            codeClass: 'subject-code-drbelal-practice',
            btnClass: 'btn-drbelal-practice',
            codeEn: 'Practice · by Dr Belal',
            pillText: '234 Qs · Weeks 1–6',
            pillClass: 'drbelal-practice-pill',
            titleEn: 'Practice · by Dr Belal',
            titleAr: 'بنك التدريب التفاعلي الشامل — by Dr Belal (234 سؤال)',
            descAr:
              'تدريب مخصص على الأسابيع 1 إلى 6 (اختياري + صح وغلط + مقالي + مسائل) مع اختيار عدد الأسئلة، وضع الامتحان بالمؤقت (دقيقة لكل سؤال)، بطاقات المراجعة Flashcards، مراجعة أخطائك، تصفح وبحث، وحفظ سجل الدرجات.',
            metaTags: ['by Dr Belal', '122 MCQ + 54 صح وغلط', '24 مقالي + 34 مسألة', 'Flashcards + بحث + مؤقت'],
            btnAr: 'ادخل على Practice (by Dr Belal) ←'
          },
          {
            mode: 'mock',
            cardClass: 'subject-card-drbelal-mock',
            codeClass: 'subject-code-drbelal-mock',
            btnClass: 'btn-drbelal-mock',
            codeEn: 'Mock exam · by Dr Belal',
            pillText: '42 Qs · 30 MCQ + 12 Written',
            pillClass: 'drbelal-mock-pill',
            titleEn: 'Mock exam · by Dr Belal',
            titleAr: 'الامتحان التجريبي الشامل — by Dr Belal (42 سؤال)',
            descAr:
              'امتحان تجريبي كامل يغطي المحاضرات الستة: 30 سؤال اختيار من متعدد بتصحيح فوري تلقائي + 12 سؤال مقالي ومسائل Exam Practice بتصحيح ذاتي ومقارنة بالإجابة النموذجية، مع تحليل النتيجة لكل أسبوع ومراجعة الأخطاء.',
            metaTags: ['by Dr Belal', '30 سؤال MCQ تلقائي', '12 سؤال Exam Practice', 'تقرير مفصل لكل أسبوع'],
            btnAr: 'ابدأ Mock exam (by Dr Belal) ←'
          }
        ]
      }
    },
    {
      id: 'ailab',
      badge: 'AI Lab · SC',
      titleEn: 'AI Lab (Soft Computing)',
      titleAr: 'مادة معمل الذكاء الاصطناعي — الحوسبة المرنة',
      cardSubtitleAr: 'مادة معمل الذكاء الاصطناعي — الحوسبة المرنة (التلخيص + الشيت + المحاضرات PDF)',
      shortLabelAr: 'معمل الذكاء الاصطناعي (AI Lab)',
      shortCode: 'AI Lab',
      subtitleAr: '6 محاضرات كاملة + ملفات المحاضرات الأصلية PDF + الشيت الأول المحلول + أسئلة MCQ',
      descAr:
        'اختار تدخل على المنهج كامل (6 محاضرات وافية بزرار شرح تفصيلي بالعربي تحت كل توبك + أسئلة MCQ) أو الشيت الأول المحلول بالكامل أو ملفات المحاضرات الستة الأصلية PDF مباشرة من المتصفح.',
      enterBtnAr: 'ادخل مادة AI Lab ←',
      sidebarTitle: 'المحاضرات (1 – 6)',
      storageKey: 'ailab_qbank_state_v1',
      cardClass: 'subject-card-ailab',
      codeClass: 'subject-code-ailab',
      btnClass: 'btn-ailab',
      barClass: 'subject-bar-fill-ailab',
      hasSummary: true,
      hasProblems: false,
      hasPdfs: true,
      hasSheet: true,
      hasHub: true,
      defaultTab: 'summary',
      curriculumBtnAr: '📚 التلخيص والأسئلة',
      extraMetaTags: ['الشيت الأول محلول'],
      needsKatex: true,
      stats: { lectureCount: 6, mcqCount: 118, tfCount: 0, totalQuestions: 118, problemCount: 0 },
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
        kickerAr: 'AI Lab · Soft Computing · المحاضرات الأصلية PDF',
        titleEn: 'AI Lab — Original Lecture Slides (6 PDFs)',
        titleAr: 'ملفات المحاضرات الستة الأصلية — فتح مباشر من المتصفح',
        backHubBtnAr: '⇄ شاشة اختيار AI Lab',
        goCurriculumBtnAr: '📚 الذهاب للتلخيص والمنهج (6 محاضرات) ←'
      },
      hub: {
        kickerAr: 'AI Lab · Soft Computing & Genetic Algorithms',
        kickerClass: 'ailab-kicker',
        titleAr: 'اختار عايز تبدأ بإيه في مادة AI Lab',
        descAr:
          'تقدر تدخل على التلخيص والأسئلة، أو الشيت الأول المحلول بالكامل، أو تفتح ملفات المحاضرات الأصلية الستة PDF مباشرة داخل المتصفح.',
        gridClass: 'hub-grid-3',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-ailab',
            codeClass: 'subject-code-ailab',
            btnClass: 'btn-ailab',
            codeEn: 'Lectures 1 – 6',
            showProgress: true,
            titleEn: 'Full Curriculum (6 Lectures)',
            titleAr: 'التلخيص والمنهج كامل (6 محاضرات + أسئلة MCQ)',
            descAr:
              'مقدمة Soft Computing، مقدمة Genetic Algorithms، المسألة المحلولة وكود البايثون كامل، طرق التشفير، تقييم الصلاحية والاختيار، وتقنيات التزاوج — مع زرار شرح تفصيلي بالعربي تحت كل توبك وبنك أسئلة ورا كل محاضرة.',
            metaTags: ['6 محاضرات شاملة', 'زرار شرح لكل توبك'],
            showQuestionCountTag: true,
            btnAr: 'ادخل على التلخيص والمنهج ←'
          },
          {
            mode: 'sheet',
            cardClass: 'subject-card-sheet',
            codeClass: 'subject-code-sheet',
            btnClass: 'btn-sheet',
            codeEn: 'Sheet 1 · Exam Key',
            pillText: '4 أسئلة محلولة',
            titleEn: 'Sheet 1 — Model Answers',
            titleAr: 'الشيت الأول محلول بالكامل من المحاضرات',
            descAr:
              'حل نموذجي دقيق للأسئلة الأربعة بناءً على ملف المحاضرات الرسمي: مقارنة Hard vs Soft Computing، التعريفات السبعة، الـ GA مع الـ Flowchart كامل، وحل المسألة الرابعة للجيل الأول خطوة بخطوة.',
            metaTags: ['مقارنة + 7 تعريفات', 'رسم GA Flowchart', 'مسألة الجيل الأول كاملة'],
            btnAr: 'ادخل على الشيت المحلول ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF · 6 Lectures',
            pillText: 'Lectures 1 – 6',
            pillClass: 'pdf-pill',
            titleEn: 'Original Lecture Slides (PDF)',
            titleAr: 'المحاضرات نفسها — فتح مباشر من المتصفح',
            descAr:
              'ملفات محاضرات AI Lab الأصلية الستة مقسّمة محاضرة بمحاضرة بصيغة PDF، جاهزة للفتح والتصفح مباشرة داخل المتصفح أو الفتح بملء الشاشة في تبويب جديد أو التحميل.',
            metaTags: ['6 ملفات PDF أصلية', 'من المحاضرة 1 إلى 6', 'عرض مباشر بالمتصفح'],
            btnAr: 'ادخل على المحاضرات الأصلية (PDF) ←'
          }
        ]
      }
    },
    {
      id: 'embedded',
      badge: 'ES · MCU',
      titleEn: 'Embedded Systems',
      titleAr: 'مادة الأنظمة المدمجة — د. إيناس الجلداوي',
      cardSubtitleAr: 'مادة الأنظمة المدمجة — د. إيناس الجلداوي (MCQ وصح وغلط + مسائل وأمثلة بالكشكول + PDF)',
      shortLabelAr: 'الأنظمة المدمجة (Embedded Systems)',
      shortCode: 'Embedded',
      subtitleAr: '6 محاضرات كاملة · أسئلة MCQ وصح وغلط + كل المسائل والأمثلة المحلولة بالكشكول + ملفات PDF',
      descAr:
        'بنك أسئلة شامل لكل سلايد ومعلومة في المحاضرات الستة (اختيار من متعدد + صح وغلط) مع تلميح وشرح تفصيلي، ومع كل محاضرة مسائلها وأمثلتها المحلولة بنمط الكشكول (القانون + الحل للامتحان + زرار شرح بالتفصيل بالعربي) بالإضافة لملفات PDF الأصلية.',
      enterBtnAr: 'ادخل مادة الأنظمة المدمجة ←',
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
      extraMetaTags: ['MCQ + صح وغلط'],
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
        kickerAr: 'Embedded Systems · د. إيناس الجلداوي · المحاضرات الأصلية PDF',
        titleEn: 'Embedded Systems — Original Lecture Slides (6 PDFs)',
        titleAr: 'ملفات المحاضرات الستة الأصلية — فتح مباشر من المتصفح',
        backHubBtnAr: '⇄ شاشة اختيار الأنظمة المدمجة',
        goCurriculumBtnAr: '📝 الذهاب لبنك الأسئلة والمسائل (6 محاضرات) ←'
      },
      hub: {
        kickerAr: 'Embedded Systems · د. إيناس الجلداوي',
        kickerClass: '',
        titleAr: 'اختار عايز تدخل الأسئلة والمسائل المحلولة ولا المحاضرات الأصلية PDF',
        descAr:
          'تقدر تبدأ حل أسئلة الاختيار من متعدد وصح وغلط وتذاكر كل مسائل وأمثلة المحاضرات المحلولة بنمط الكشكول مع القانون والحل النموذجي للامتحان وزرار الشرح بالتفصيل، أو تفتح ملفات المحاضرات الأصلية PDF مباشرة داخل المتصفح.',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-embedded',
            codeClass: '',
            btnClass: '',
            codeEn: 'Q-Bank & Notebook · Lec 1 – 6',
            showProgress: true,
            titleEn: 'Question Bank (MCQ + T/F) & Notebook Problems',
            titleAr: 'بنك الأسئلة (اختيار من متعدد + صح وغلط) + المسائل المحلولة بالكشكول',
            descAr:
              'تغطية شاملة لكل معلومة في المحاضرات الستة بأسئلة اختيار من متعدد وصح وغلط، ومعها تبويب الكشكول لكل مسائل المحاضرات (TSP، Hill Climbing، معادلة map والـ LDR، حسابات Clock و Period و Frequency، وتأطير وتوقيت UART) بالقانون والحل للامتحان وزرار الشرح.',
            metaTags: ['6 محاضرات شاملة', 'MCQ + صح وغلط', 'قانون + حل الامتحان + زرار شرح'],
            showQuestionCountTag: true,
            btnAr: 'ادخل على الأسئلة والمسائل المحلولة ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF · 6 Lectures',
            pillText: 'Lectures 1 – 6',
            pillClass: 'pdf-pill',
            titleEn: 'Original Lecture Slides (PDF)',
            titleAr: 'المحاضرات الأصلية — فتح مباشر من المتصفح',
            descAr:
              'ملفات المحاضرات الستة الأصلية للدكتورة إيناس الجلداوي بصيغة PDF جاهزة للتصفح مباشرة داخل المتصفح على الكمبيوتر والموبايل أو الفتح في تبويب جديد أو التحميل.',
            metaTags: ['6 ملفات PDF أصلية', 'من المحاضرة 1 إلى 6', 'عرض مباشر بالمتصفح'],
            btnAr: 'ادخل على المحاضرات الأصلية (PDF) ←'
          }
        ]
      }
    },
    {
      id: 'pattern',
      badge: 'PR · ML',
      titleEn: 'Pattern Recognition',
      titleAr: 'مادة التعرف على الأنماط — د. مينا س. يونان',
      cardSubtitleAr: 'مادة التعرف على الأنماط — HU103 / BIT482 (بنك أسئلة MCQ + كل مسائل وأمثلة المحاضرات بالكشكول + PDF)',
      shortLabelAr: 'التعرف على الأنماط (Pattern Recognition)',
      shortCode: 'Pattern',
      subtitleAr: '6 محاضرات كاملة (Lec 1, 3, 4, 5, 6–7, 8–9) · أسئلة MCQ شاملة + كل المسائل والأمثلة المحلولة بالكشكول + PDF',
      descAr:
        'بنك أسئلة اختيار من متعدد شامل يغطي كل معلومة وقانون وكود في المحاضرات الستة، ومع كل محاضرة كل مسائلها وأمثلتها المحلولة بنمط الكشكول (القانون + الحل النموذجي للامتحان + شرح تفصيلي بالعربي) بالإضافة لملفات PDF الأصلية.',
      enterBtnAr: 'ادخل مادة التعرف على الأنماط ←',
      sidebarTitle: 'المحاضرات (6 ملفات)',
      storageKey: 'mnu_qbank_state_pattern_v1',
      cardClass: 'subject-card-pattern',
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
      stats: { lectureCount: 6, mcqCount: 252, tfCount: 0, totalQuestions: 252, problemCount: 57 },
      scripts: [
        'data/pattern_lec1.js',
        'data/pattern_lec3.js',
        'data/pattern_lec4.js',
        'data/pattern_lec5.js',
        'data/pattern_lec6_7.js',
        'data/pattern_lec8_9.js'
      ],
      pdfsHeader: {
        kickerAr: 'Pattern Recognition · د. مينا س. يونان · المحاضرات الأصلية PDF',
        titleEn: 'Pattern Recognition — Original Lecture Slides (7 PDFs)',
        titleAr: 'ملفات المحاضرات الأصلية (Lec 1, 2, 3, 4, 5, 6–7, 8–9) — فتح مباشر من المتصفح',
        backHubBtnAr: '⇄ شاشة اختيار التعرف على الأنماط',
        goCurriculumBtnAr: '📝 الذهاب لبنك الأسئلة والمسائل (6 محاضرات) ←'
      },
      hub: {
        kickerAr: 'Pattern Recognition (HU103 / BIT482) · د. مينا س. يونان',
        kickerClass: '',
        titleAr: 'اختار عايز تدخل الأسئلة والمسائل المحلولة ولا المحاضرات الأصلية PDF',
        descAr:
          'تقدر تحل بنك أسئلة الاختيار من متعدد الشامل وتذاكر كل مسائل وأمثلة المحاضرات المحلولة بنمط الكشكول مع القانون والحل النموذجي للامتحان والشرح بالعربي، أو تفتح ملفات المحاضرات الأصلية PDF مباشرة داخل المتصفح.',
        cards: [
          {
            mode: 'curriculum',
            cardClass: 'subject-card-pattern',
            codeClass: '',
            btnClass: '',
            codeEn: 'Q-Bank & Notebook · Lec 1 – 9',
            showProgress: true,
            titleEn: 'MCQ Bank & Notebook Worked Examples',
            titleAr: 'بنك أسئلة الاختيار من متعدد + كل المسائل والأمثلة المحلولة بالكشكول',
            descAr:
              'تغطية كاملة بأسئلة اختيار من متعدد لكل معلومة وقانون وكود في المحاضرات الستة، وجوا كل محاضرة تبويب مستقل بكل المسائل والأمثلة المحلولة من المحاضرة بالضبط بنمط الكشكول: القانون + الحل للامتحان + شرح مفصل إزاي اتحلت.',
            metaTags: ['6 مجموعات محاضرات', 'كل المسائل والأمثلة بالكشكول', 'قانون + حل الامتحان + شرح عربي'],
            showQuestionCountTag: true,
            btnAr: 'ادخل على الأسئلة والمسائل المحلولة ←'
          },
          {
            mode: 'pdfs',
            cardClass: 'subject-card-pdf',
            codeClass: 'subject-code-pdf',
            btnClass: 'btn-pdf',
            codeEn: 'PDF · 7 Decks',
            pillText: 'Lec 1 – 9 (Complete)',
            pillClass: 'pdf-pill',
            titleEn: 'Original Lecture Slides (PDF)',
            titleAr: 'المحاضرات الأصلية — فتح مباشر من المتصفح',
            descAr:
              'ملفات محاضرات مادة Pattern Recognition الأصلية للدكتور مينا يونان بصيغة PDF جاهزة للعرض المباشر داخل المتصفح على الكمبيوتر والموبايل أو الفتح في تبويب جديد أو التحميل.',
            metaTags: ['7 ملفات PDF أصلية', 'شامل SVM ومشروع الوجوه', 'عرض مباشر بالمتصفح'],
            btnAr: 'ادخل على المحاضرات الأصلية (PDF) ←'
          }
        ]
      }
    }
  ];
})();
