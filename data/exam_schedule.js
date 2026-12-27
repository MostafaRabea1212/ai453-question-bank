/* ============================================================================
   Exam Schedule & Live Countdown Registry — MNU AI (January 2027)
   ============================================================================ */

(function () {
  'use strict';

  window.EXAM_SCHEDULE = {
    titleAr: 'جدول الامتحانات النهائية',
    subtitleAr: 'الفصل الدراسي الأول · من السبت 2 يناير حتى الإثنين 18 يناير 2027',
    metaPills: [
      'إجمالي المواد: 5 مواد + مشروع التخرج',
      'ميعاد النظري الثابت: 12:30 – 02:30 ظهراً',
      'مشروع التخرج: 17 و 18 يناير (09:00 ص – 02:00 ظ)'
    ],
    imagePath: 'assets/exam_schedule_2027.jpg',
    imageDownloadName: 'MNU_AI_Exam_Schedule_Jan2027.jpg',
    noteAr:
      'جميع الامتحانات النظرية الخمسة في نفس الميعاد الثابت من 12:30 حتى 02:30 ظهراً — ما عدا مناقشة مشروع التخرج يومي الأحد 17 و الإثنين 18 / 1 / 2027 تبدأ بدري من 09:00 صباحاً حتى 02:00 ظهراً.',
    items: [
      {
        order: 1,
        subjectId: 'pattern',
        codeEn: 'PR · ML',
        titleEn: 'Pattern Recognition',
        titleAr: 'التعرف على الأنماط',
        dayDateAr: 'السبت 2 / 1 / 2027',
        shortDateAr: 'السبت 2 يناير',
        timeRangeAr: '12:30 – 02:30 ظهراً',
        gapAr: 'بداية الامتحانات ✦',
        startIso: '2027-01-02T12:30:00+02:00',
        endIso: '2027-01-02T14:30:00+02:00',
        isProject: false
      },
      {
        order: 2,
        subjectId: 'ailab',
        codeEn: 'AI Lab · SC',
        titleEn: 'AI Lab (Soft Computing)',
        titleAr: 'معمل الذكاء الاصطناعي',
        dayDateAr: 'الإثنين 4 / 1 / 2027',
        shortDateAr: 'الإثنين 4 يناير',
        timeRangeAr: '12:30 – 02:30 ظهراً',
        gapAr: 'فاصل يوم واحد',
        startIso: '2027-01-04T12:30:00+02:00',
        endIso: '2027-01-04T14:30:00+02:00',
        isProject: false
      },
      {
        order: 3,
        subjectId: 'cp',
        codeEn: 'AI453 · CP',
        titleEn: 'Computational Perception',
        titleAr: 'الإدراك الحاسوبي',
        dayDateAr: 'السبت 9 / 1 / 2027',
        shortDateAr: 'السبت 9 يناير',
        timeRangeAr: '12:30 – 02:30 ظهراً',
        gapAr: 'فاصل 4 أيام للمذاكرة',
        startIso: '2027-01-09T12:30:00+02:00',
        endIso: '2027-01-09T14:30:00+02:00',
        isProject: false
      },
      {
        order: 4,
        subjectId: 'dl',
        codeEn: 'DL · ANN',
        titleEn: 'Deep Learning',
        titleAr: 'التعلم العميق',
        dayDateAr: 'الإثنين 11 / 1 / 2027',
        shortDateAr: 'الإثنين 11 يناير',
        timeRangeAr: '12:30 – 02:30 ظهراً',
        gapAr: 'فاصل يوم واحد',
        startIso: '2027-01-11T12:30:00+02:00',
        endIso: '2027-01-11T14:30:00+02:00',
        isProject: false
      },
      {
        order: 5,
        subjectId: 'embedded',
        codeEn: 'ES · MCU',
        titleEn: 'Selected Topics AI (1) · Embedded Systems',
        titleAr: 'الأنظمة المدمجة',
        dayDateAr: 'الأربعاء 13 / 1 / 2027',
        shortDateAr: 'الأربعاء 13 يناير',
        timeRangeAr: '12:30 – 02:30 ظهراً',
        gapAr: 'فاصل يوم واحد',
        startIso: '2027-01-13T12:30:00+02:00',
        endIso: '2027-01-13T14:30:00+02:00',
        isProject: false
      },
      {
        order: 6,
        subjectId: null,
        codeEn: 'Graduation Project',
        titleEn: 'Graduation Project Defense',
        titleAr: 'مناقشة مشروع التخرج · ختام الامتحانات',
        dayDateAr: 'الأحد 17 و الإثنين 18 / 1 / 2027',
        shortDateAr: '17 و 18 يناير',
        timeRangeAr: '09:00 ص – 02:00 ظهراً',
        gapAr: 'فاصل 3 أيام للتحضير',
        alertAr: 'انتبه: المناقشة يومين (17 و 18 يناير) وتبدأ 9:00 صباحاً!',
        startIso: '2027-01-17T09:00:00+02:00',
        endIso: '2027-01-18T14:00:00+02:00',
        isProject: true
      }
    ]
  };
})();
