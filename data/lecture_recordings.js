/* ============================================================================
   Semester Audio Lecture Recordings Registry — Same-Origin Streaming & Download
   Optimized speech-grade 32 kbps MP3 (~10x smaller for instant mobile playback)
   Supports HTML5 Background Playback + MediaSession Lock-Screen Controls
   + Simultaneous PDF Reading & Question Solving
   ============================================================================ */

(function () {
  'use strict';

  function localRec(id, subjectId, lectureNum, pdfId, badgeEn, labelAr, titleAr, sizeMb, slug, driveFileId, downloadName) {
    const fileUrl = `audio/${slug}.mp3`;
    return {
      id,
      subjectId,
      lectureNum,
      pdfId: pdfId || null,
      badgeEn,
      labelAr,
      titleAr,
      sizeMb,
      streamUrl: fileUrl,
      downloadUrl: fileUrl,
      driveViewUrl: driveFileId ? `https://drive.google.com/file/d/${driveFileId}/view?usp=drivesdk` : null,
      downloadName
    };
  }

  window.LECTURE_RECORDINGS = {
    pattern: [
      localRec('pr-rec-1', 'pattern', 1, 'pattern-lec-1', 'Lec 01 · Audio', 'ريكورد المحاضرة الأولى', 'مقدمة في التعرف على الأنماط — د. مينا يونان', '16.8 MB', 'pr_lec01', '1BeJdbx5fjnl9AjJK2bxxa9R9Jw7WSvhv', 'Pattern_Lec01.mp3'),
      localRec('pr-rec-2', 'pattern', 2, 'pattern-lec-2', 'Lec 02 · Audio', 'ريكورد المحاضرة الثانية', 'استكمال المقدمة وتقسيم البيانات وإعداد المشروع — د. مينا يونان', '11.5 MB', 'pr_lec02', '1W0sZUuppsxvBl9T4foocWZUR1IDcIQfQ', 'Pattern_Lec02.mp3'),
      localRec('pr-rec-3', 'pattern', 3, 'pattern-lec-3', 'Lec 03 · Audio', 'ريكورد المحاضرة الثالثة', 'مراجعة الاحتمالات ومصنّف بايز — د. مينا يونان', '9.8 MB', 'pr_lec03', '1QgbzMnsQSApexB0MNGkfM7gX1_wHXmr-', 'Pattern_Lec03.mp3'),
      localRec('pr-rec-4', 'pattern', 4, 'pattern-lec-4', 'Lec 04 · Audio', 'ريكورد المحاضرة الرابعة', 'مصنّف بايز الساذج (Naive Bayes) — د. مينا يونان', '5.8 MB', 'pr_lec04', '1SfZTY7bEs8FdYRzjbFfw8uL2ML_z-vfn', 'Pattern_Lec04.mp3'),
      localRec('pr-rec-5', 'pattern', 5, 'pattern-lec-5', 'Lec 05 · Audio', 'ريكورد المحاضرة الخامسة', 'التصنيف القائم على المسافة و KNN — د. مينا يونان', '8.0 MB', 'pr_lec05', null, 'Pattern_Lec05.mp3'),
      localRec('pr-rec-7', 'pattern', 7, 'pattern-lec-6-7', 'Lec 06–07 · Audio', 'ريكورد المحاضرة السابعة (شامل ملخص السادسة SVM)', 'الدوال المميّزة والبيرسبترون وآلة متجهات الدعم (SVM) — د. مينا يونان', '5.2 MB', 'pr_lec07', null, 'Pattern_Lec07_SVM.mp3'),
      localRec('pr-rec-8', 'pattern', 8, 'pattern-lec-8-9', 'Lec 08 · Audio', 'ريكورد المحاضرة الثامنة', 'مشروع التعرف على الوجوه (الجزء الأول) — د. مينا يونان', '11.1 MB', 'pr_lec08', '1j2ffUHp0e2cfhPidrRck1OxgchFwDixk', 'Pattern_Lec08.mp3'),
      localRec('pr-rec-9', 'pattern', 9, 'pattern-lec-8-9', 'Lec 09 · Audio', 'ريكورد المحاضرة التاسعة', 'آخر محاضرة في المنهج — د. مينا يونان', '11.9 MB', 'pr_lec09', '10XJGdVuQy4aoR9guLjgUKVOk3vTJdsp0', 'Pattern_Lec09.mp3')
    ],
    ailab: [
      localRec('ailab-rec-1', 'ailab', 1, 'ailab-lec-1', 'Lec 01 · Audio', 'ريكورد المحاضرة الأولى', 'مقدمة الحوسبة المرنة (Soft Computing)', '9.9 MB', 'ailab_lec01', '1ZeapCAvbMod_0o24r8SAa040i44I-ysO', 'AI_Lab_Lec01.mp3'),
      localRec('ailab-rec-2', 'ailab', 2, 'ailab-lec-2', 'Lec 02 · Audio', 'ريكورد المحاضرة الثانية', 'مقدمة الخوارزميات الجينية (Genetic Algorithms)', '12.9 MB', 'ailab_lec02', '15m5OFVu3k0DJpr1PYcQpcGBXAyVs3a3K', 'AI_Lab_Lec02.mp3'),
      localRec('ailab-rec-3', 'ailab', 3, 'ailab-lec-3', 'Lec 03 · Audio', 'ريكورد المحاضرة الثالثة', 'حل المسألة التطبيقية وكود البايثون', '11.8 MB', 'ailab_lec03', '1XHCTEIXD2vFk8TjZ_8vWoPsEkEe4wTm_', 'AI_Lab_Lec03.mp3'),
      localRec('ailab-rec-4', 'ailab', 4, 'ailab-lec-4', 'Lec 04 · Audio', 'ريكورد المحاضرة الرابعة', 'طرق التشفير (Encoding Schemes)', '12.2 MB', 'ailab_lec04', '1NO5KUA3IsOGUKE9kblF9MYQczfH9xJrW', 'AI_Lab_Lec04.mp3'),
      localRec('ailab-rec-5', 'ailab', 5, 'ailab-lec-5', 'Lec 05 · Audio', 'ريكورد المحاضرة الخامسة', 'تقييم دالة الصلاحية وآليات الاختيار (Fitness & Selection)', '7.0 MB', 'ailab_lec05', null, 'AI_Lab_Lec05.mp3')
    ],
    cp: [
      localRec('cp-rec-1', 'cp', 1, 'cp-lec-1', 'Lec 01 · Audio', 'ريكورد المحاضرة الأولى', 'مقدمة الإدراك الحاسوبي وسلسلة الأخطاء', '11.9 MB', 'cp_lec01', '1MBYRwyimx1R4EQO2X9IgkX9aHJAidwXL', 'CP_Lec01.mp3'),
      localRec('cp-rec-2', 'cp', 2, 'cp-lec-2', 'Lec 02 · Audio', 'ريكورد المحاضرة الثانية', 'الإشارات والخصائص وأول مصنّف (Foundations II)', '13.7 MB', 'cp_lec02', '1dtwmdNQnZ7vNaSo1nIGeWrjQFfIxq-Xe', 'CP_Lec02.mp3'),
      localRec('cp-rec-3', 'cp', 3, 'cp-lec-3', 'Lec 03 · Audio', 'ريكورد المحاضرة الثالثة', 'رؤية الأشخاص والخصائص البصرية (Seeing People I)', '13.8 MB', 'cp_lec03', '12YD9f2RFIlTWNxobtcBxOa_M2wGq6ZJs', 'CP_Lec03.mp3'),
      localRec('cp-rec-5', 'cp', 5, 'cp-lec-5', 'Lec 05 · Audio', 'ريكورد المحاضرة الخامسة', 'اتجاه النظرة والحركة والتتبع (Gaze & Motion)', '10.4 MB', 'cp_lec05', null, 'CP_Lec05.mp3'),
      localRec('cp-rec-6', 'cp', 6, 'cp-lec-6', 'Lec 06 · Audio', 'ريكورد المحاضرة السادسة', 'النشاط والنماذج الزمنية (Activity & Temporal Models)', '11.5 MB', 'cp_lec06', '1S5WNEFYsZtP4PhJa2ByQGc7SyJmwSSZb', 'CP_Lec06.mp3'),
      localRec('cp-rec-7', 'cp', 7, 'cp-lec-7', 'Lec 07 · Audio', 'ريكورد المحاضرة السابعة', 'سماع البشر — الصوت والكلام (Hearing People)', '11.6 MB', 'cp_lec07', null, 'CP_Lec07.mp3')
    ],
    dl: [
      localRec('dl-rec-1', 'dl', 1, 'dl-lec-1', 'Week 01 · Audio', 'ريكورد المحاضرة الأولى', 'مقدمة التعلم العميق — د. بلال حامد', '6.8 MB', 'dl_lec01', '1mB2qB073w41-dd0JZsVL3R88MTcBjpp3', 'DeepLearning_Lec01.mp3'),
      localRec('dl-rec-2', 'dl', 2, 'dl-lec-2', 'Week 02 · Audio', 'ريكورد المحاضرة الثانية', 'أساسيات التعلم العميق — د. بلال حامد', '8.8 MB', 'dl_lec02', '15oidHUlpQCcLiRrbMYfzSBZUH-HWXaBc', 'DeepLearning_Lec02.mp3'),
      localRec('dl-rec-3', 'dl', 3, 'dl-lec-3', 'Week 03 · Audio', 'ريكورد المحاضرة الثالثة', 'الرياضيات وبداية الشبكات العصبية — د. بلال حامد', '9.2 MB', 'dl_lec03', null, 'DeepLearning_Lec03.mp3'),
      localRec('dl-rec-4', 'dl', 4, 'dl-lec-4', 'Week 04 · Audio', 'ريكورد المحاضرة الرابعة', 'الشبكات العصبية (الجزء الأول) — د. بلال حامد', '4.8 MB', 'dl_lec04', '1fFsocgplrUleu1AWdMX_Z1tE_-Xwqwaz', 'DeepLearning_Lec04.mp3'),
      localRec('dl-rec-5', 'dl', 5, 'dl-lec-5', 'Week 05 · Audio', 'ريكورد المحاضرة الخامسة', 'الشبكات العصبية الاصطناعية (Week 5 Part 2) — د. بلال حامد', '7.0 MB', 'dl_lec05', null, 'DeepLearning_Lec05.mp3'),
      localRec('dl-rec-6', 'dl', 6, 'dl-lec-6-1', 'Week 06 · Audio', 'ريكورد المحاضرة السادسة', 'الشبكات متعددة الطبقات والانتشار الخلفي — د. بلال حامد', '11.8 MB', 'dl_lec06', '1W7HS_pGsZ12ZTbLMIFeiBW7gCxlxITxo', 'DeepLearning_Lec06.mp3'),
      localRec('dl-rec-7', 'dl', 7, 'dl-lec-6-2', 'Lec 07 · Audio', 'ريكورد المحاضرة السابعة (9 ديسمبر)', 'استكمال التدريب والتحسين والتنظيم — د. بلال حامد', '6.7 MB', 'dl_lec07', null, 'DeepLearning_Lec07.mp3'),
      localRec('dl-rec-8', 'dl', 8, 'dl-lec-6-2', 'Lec 08 · Audio', 'ريكورد المحاضرة الثامنة والأخيرة (16 ديسمبر)', 'آخر محاضرة في المنهج — د. بلال حامد', '5.9 MB', 'dl_lec08', null, 'DeepLearning_Lec08.mp3')
    ],
    embedded: [
      localRec('es-rec-1', 'embedded', 1, 'embedded-lec-1', 'Lec 01 · Audio', 'ريكورد المحاضرة الأولى', 'مقدمة الأنظمة المدمجة والتحسين — د. إيناس الجلداوي', '11.8 MB', 'es_lec01', '112sNF4j1Xvavh2oOEGE86oIPV-cplaQp', 'Embedded_Lec01.mp3'),
      localRec('es-rec-2', 'embedded', 2, 'embedded-lec-2', 'Lec 02 · Audio', 'ريكورد المحاضرة الثانية', 'خوارزميات البحث والـ Hill Climbing — د. إيناس الجلداوي', '12.2 MB', 'es_lec02', '1oam_BPpguk6PgauAflfHP3LX4QGUv6ew', 'Embedded_Lec02.mp3'),
      localRec('es-rec-3', 'embedded', 3, 'embedded-lec-3', 'Lec 03 · Audio', 'ريكورد المحاضرة الثالثة', 'من الـ Breadboard إلى الـ PCB والإنتاج — د. إيناس الجلداوي', '8.8 MB', 'es_lec03', null, 'Embedded_Lec03.mp3'),
      localRec('es-rec-4', 'embedded', 4, 'embedded-lec-4', 'Lec 04 · Audio', 'ريكورد المحاضرة الرابعة', 'مشروع Hill Climbing وحساس الضوء LDR — د. إيناس الجلداوي', '6.7 MB', 'es_lec04', null, 'Embedded_Lec04.mp3'),
      localRec('es-rec-5', 'embedded', 5, 'embedded-lec-5', 'Lec 05 · Audio', 'ريكورد المحاضرة الخامسة', 'داخل الميكروكنترولر والـ Polling والمقاطعات — د. إيناس الجلداوي', '8.0 MB', 'es_lec05', null, 'Embedded_Lec05.mp3'),
      localRec('es-rec-6', 'embedded', 6, 'embedded-lec-6', 'Lec 06 · Audio', 'ريكورد المحاضرة السادسة', 'التواصل التسلسلي وبروتوكول UART (المحاضرة الأخيرة) — د. إيناس الجلداوي', '8.5 MB', 'es_lec06', null, 'Embedded_Lec06.mp3')
    ]
  };
})();
