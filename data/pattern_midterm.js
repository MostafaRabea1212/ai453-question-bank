/* ============================================================================
   Pattern Recognition (BIT482) — Official Midterm Examination (2026/2027)
   Faculty of Computers & Artificial Intelligence — Minia National University
   Solved strictly from official Lecture PDFs (pattern_lec1.pdf – pattern_lec5.pdf)
   ============================================================================ */

window.registerMidterm('pattern', {
  subjectId: 'pattern',
  id: 'pattern-midterm-2026',
  badgeEn: 'Midterm · BIT482',
  academicYear: '2026/2027',
  semesterEn: '1st Term',
  courseEn: 'Pattern Recognition',
  courseCode: 'BIT482',
  levelEn: '4th Year Students',
  examDate: '31/10/2026',
  durationEn: '1 Hour',
  durationAr: 'ساعة واحدة',
  totalMarks: 10,
  mcqMarks: 5,
  problemMarks: 5,
  noteEn: 'Calculator is allowed',
  noteAr: 'مسموح باستخدام الآلة الحاسبة',
  kickerAr: 'Pattern Recognition · BIT482 · امتحان الميدتيرم الرسمي 2026/2027',
  titleEn: 'Midterm Examination — Pattern Recognition (BIT482)',
  titleAr: 'امتحان الميدتيرم الرسمي محلول بالكامل من ملفات المحاضرات (10 درجات)',
  subtitleAr: 'السؤال الأول: 10 أسئلة اختيار من متعدد (5 درجات) بتلميح وشرح بعد الإجابة · السؤال الثاني: مسألة حجم العينة بالكشكول (5 درجات)',
  q1HeaderEn: 'Question (1): Choose the best answer (5 Points)',
  q1HeaderAr: 'السؤال الأول: اختر الإجابة الصحيحة — 10 أسئلة (5 درجات · نصف درجة لكل سؤال)',
  q2HeaderEn: 'Question (2): Answer the following (5 Points)',
  q2HeaderAr: 'السؤال الثاني: المسألة الحسابية بنمط الكشكول (5 درجات)',
  mcqs: [
    {
      num: 1,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 01 · Slide 10',
      questionEn: 'In a general classification system, which stage partitions preprocessed data into meaningful regions or objects?',
      options: {
        A: 'Data Acquisition',
        B: 'Segmentation',
        C: 'Post-processing',
        D: 'Decision'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يسأل عن المرحلة المحددة داخل نظام التصنيف العام `General Classification System` (`Lecture 01 · Slide 10`) المسؤولة عن تقسيم البيانات التي تمت معالجتها مسبقاً `preprocessed data` إلى مناطق أو كائنات ذات معنى `meaningful regions or objects`.',
        conceptClue: 'رتّب مراحل النظام التسع في ذهنك: بعد جمع البيانات `Data Acquisition` وتنظيفها في `Pre-processing` تأتي مباشرة المرحلة الرابعة التي تفصل الكائنات المستهدفة عن الخلفية (مثل فصل كل حرف أو رقم بمفرده قبل استخراج الخصائص).',
        watchOut: 'لا تخلط بين جمع البيانات الخام `Data Acquisition` في البداية وبين فصل الكائنات عن الخلفية بعد التنظيف، ولا بينها وبين مراحل ما بعد التصنيف مثل `Post-processing` أو `Decision`.'
      },
      whyEn: 'Lecture 01 · Slide 10 (General Classification System, Stage 4 — Segmentation): "Partitioning the pre-processed data into meaningful components or regions of interest by separating target objects from the background or adjacent entities."',
      explanationAr: {
        questionExplain: 'السؤال يختبر وظيفة المرحلة الرابعة في مخطط نظام التصنيف العام `General Classification System` كما وردت نصاً في المحاضرة الأولى (`Lecture 01 · Slide 10`).',
        summary: 'الإجابة الصحيحة هي `(B) Segmentation` (التجزئة)، لأنها المرحلة التي تأتي مباشرة بعد `Pre-processing` وتقوم بتقسيم البيانات المعالَجة إلى مكونات أو مناطق اهتمام ذات معنى وفصل الكائنات المستهدفة عن الخلفية.',
        details: [
          'في `Lecture 01 · Slide 10` جاء التعريف الحرفي للمرحلة الرابعة: `4. Segmentation — Partitioning the pre-processed data into meaningful components or regions of interest by separating target objects from the background or adjacent entities`.',
          'مثال من السلايد: عزل الحروف الفردية في مستند أو فصل الكائن المستهدف عن الخلفية قبل تمريره لمرحلة استخراج الخصائص `Feature Extraction`.'
        ],
        whyOthersWrong: '• الاختيار (A) `Data Acquisition`: خاطئ لأنها المرحلة الثانية المسؤولة عن تحويل الإشارة الفيزيائية إلى بيانات رقمية عبر المستشعرات (`Sensors`) قبل المعالجة المسبقة.\n• الاختيار (C) `Post-processing`: خاطئ لأنها المرحلة الثامنة التي تأتي بعد التصنيف لتنقيح وتحسين الناتج (مثل التدقيق الإملائي السياقي).\n• الاختيار (D) `Decision`: خاطئ لأنها المرحلة التاسعة والأخيرة المسؤولة عن اتخاذ القرار أو الفعل النهائي بناءً على التصنيف وتكلفة الخطأ.'
      }
    },
    {
      num: 2,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 03 · Slides 11–12',
      questionEn: 'P(Disease | Fever) = 30/50. This is an example of ________ probability',
      options: {
        A: 'Joint',
        B: 'Marginal',
        C: 'Conditional',
        D: 'Independent'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يعرض نفس المثال المحلول في المحاضرة الثالثة: `P(Disease | Fever) = 30/50` ويطلب تحديد نوع هذا الاحتمال.',
        conceptClue: 'انظر إلى العلامة الرأسية `|` بين الحدثين `Disease` و `Fever`؛ هذه العلامة تُقرأ «بشرط حدوث» `given that` — أي احتمال وجود المرض بشرط معرفتنا مسبقاً أن المريض يعاني من الحمّى.',
        watchOut: 'فرّق بين `P(A ∩ B)` (تقاطع حدثين معاً)، و `P(A)` (احتمال متغير واحد منفرد)، و `P(A | B)` (احتمال حدث بشرط وقوع حدث آخر).'
      },
      whyEn: 'Lecture 03 · Slides 11–12 (Conditional Probability — Solved Problem 3): P(A | B) = P(Disease | Fever) = 30/50 = 0.6 measures the probability of event A given that event B has already occurred.',
      explanationAr: {
        questionExplain: 'السؤال مأخوذ مباشرة من المثال المحلول الثالث في المحاضرة الثالثة (`Lecture 03 · Slides 11–12`) للتفريق بين أنواع الاحتمالات الأساسية.',
        summary: 'الإجابة الصحيحة هي `(C) Conditional` (الاحتمال الشرطي)، لأن الصيغة `P(Disease | Fever) = 30/50` تعبّر عن احتمال حدوث المرض **بشرط** تحقق الحمّى (`given that the patient has fever`).',
        details: [
          'في `Lecture 03 · Slide 11`: يُكتب الاحتمال الشرطي بصيغة `P(A | B) = P(A ∩ B) / P(B)` ويجيب عن سؤال: ما احتمال وقوع `A` علماً بأن `B` قد وقع؟',
          'في `Lecture 03 · Slide 12` (`Solved Problem 3`): من جدول الـ `100` مريض كان هناك `50` مريضاً لديهم حمّى (`Fever`)، ومن بينهم `30` مريضاً لديهم المرض (`Disease`)، لذلك `P(Disease | Fever) = 30/50 = 0.6`.'
        ],
        whyOthersWrong: '• الاختيار (A) `Joint`: خاطئ لأن الاحتمال المشترك يُكتب `P(A ∩ B)` ويقيس وقوع الحدثين معاً من إجمالي المجتمع (`30/100 = 0.3` في `Slide 13`).\n• الاختيار (B) `Marginal`: خاطئ لأن الاحتمال الهامشي هو احتمال حدث واحد فقط دون شرط، مثل `P(Disease) = 40/100` أو `P(Fever) = 50/100` (`Slide 14`).\n• الاختيار (D) `Independent`: خاطئ لأن الاستقلال علاقة بين حدثين يتحقق فيها `P(A | B) = P(A)`، بينما صيغة `P(A | B)` نفسها تُسمى احتمالاً شرطياً.'
      }
    },
    {
      num: 3,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 04 · Slides 14 & 22–23',
      questionEn: 'For a categorical feature with K possible values, the Laplace-corrected denominator for class C is:',
      options: {
        A: 'Count(c)',
        B: 'Count(c)+1',
        C: 'K',
        D: 'Count(c)+K'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يسأل عن **المقام** `denominator` في قانون تصحيح لابلاس `Laplace correction` عند حساب احتمال خاصية فئوية `categorical feature` لها `K` قيمة ممكنة داخل الفئة `C`.',
        conceptClue: 'تذكّر قاعدة لابلاس في `Lecture 04 · Slides 14 & 23`: نضيف `1` لكل قيمة ممكنة في البسط، وبما أن هناك `K` قيمة ممكنة لهذه الخاصية، فكم نضيف إلى `Count(C)` في المقام حتى يظل مجموع الاحتمالات يساوي `1`؟',
        watchOut: 'انتبه جيداً: السؤال يطلب **المقام** `denominator` وليس البسط `numerator`! في البسط نضيف `+1` فتصبح `Count(x, C) + 1`، أما في المقام فنضيف عدد القيم الممكنة `K`.'
      },
      whyEn: 'Lecture 04 · Slides 14 & 22–23: With Laplace smoothing for a categorical feature having K possible values, P(x | C) = (Count(x, C) + 1) / (Count(C) + K). For Outlook (K = 3 values: Sunny, Overcast, Rainy), denominators are 6 + 3 = 9 and 4 + 3 = 7.',
      explanationAr: {
        questionExplain: 'السؤال يختبر الصيغة الرياضية الدقيقة لمقام قانون `Laplace Correction` في خوارزمية `Naive Bayes` للخصائص الفئوية (`Lecture 04 · Slides 14 & 22–23`).',
        summary: 'الإجابة الصحيحة هي `(D) Count(c)+K`؛ لأننا نضيف `1` إلى عدّاد كل قيمة من القيم الـ `K` الممكنة للخاصية في البسط، فيزداد المجموع الكلي في المقام بمقدار `K` ليصبح `Count(C) + K` وتبقى الاحتمالات موزونة ومجموعها يساوي `1`.',
        details: [
          'قانون لابلاس الكامل: `P(x | C) = (Count(x, C) + 1) / (Count(C) + K)` حيث `Count(C)` عدد عينات الفئة `C` و `K` عدد القيم الفريدة الممكنة للخاصية.',
          'مثال المحاضرة الحرفي (`Lecture 04 · Slides 22–23`): خاصية `Outlook` لها `K = 3` قيم (`Sunny, Overcast, Rainy`)، فكان `P(Overcast | Yes) = (3 + 1) / (6 + 3) = 4/9` و `P(Overcast | No) = (0 + 1) / (4 + 3) = 1/7`.'
        ],
        whyOthersWrong: '• الاختيار (A) `Count(c)`: خاطئ لأنه المقام الأصلي قبل تطبيق تصحيح لابلاس؛ لو أضفنا `+1` في البسط وتركنا المقام `Count(c)` لزاد مجموع الاحتمالات عن `1`.\n• الاختيار (B) `Count(c)+1`: خاطئ لأن إضافة `+1` في البسط تُطبَّق على كل قيمة من القيم الـ `K` (وليس قيمة واحدة)، وبالتالي المقام يزيد بـ `K` لا بـ `1`.\n• الاختيار (C) `K`: خاطئ لأنه يتجاهل تماماً عدد عينات الفئة `Count(c)`.'
      }
    },
    {
      num: 4,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 04 · Slides 14 & 22',
      questionEn: 'Laplace correction is used in Naive Bayes to',
      options: {
        A: 'avoid zero probabilities',
        B: 'normalize features',
        C: 'increase probability',
        D: 'compute ED'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يسأل عن الغرض الأساسي من استخدام تصحيح لابلاس `Laplace correction` في مصنِّف `Naive Bayes` (`Lecture 04 · Slide 14`).',
        conceptClue: 'تذكّر ما حدث في مثال `Play Tennis` عندما كان `P(Overcast | No) = 0`: لأن `Naive Bayes` يضرب احتمالات كل الخصائص في بعضها، ماذا يحدث لحاصل الضرب بالكامل إذا كان أحد الاحتمالات يساوي صفراً؟',
        watchOut: 'لا تخلط بين تصحيح لابلاس في `Naive Bayes` وبين تطبيع الخصائص `Feature Scaling` أو حساب المسافة الإقليدية `ED` الخاصة بـ `KNN`.'
      },
      whyEn: 'Lecture 04 · Slide 14 (Laplace Correction): When a feature value never occurs with a class (e.g., P(Overcast | No) = 0), multiplying probabilities makes the entire posterior score zero. Laplace correction adds 1 to counts to avoid zero probabilities.',
      explanationAr: {
        questionExplain: 'السؤال يختبر الفكرة الجوهرية لـ `Laplace Correction` (مشكلة التكرار الصفري `Zero-Frequency Problem`) المشروحة في `Lecture 04 · Slides 14 & 22`.',
        summary: 'الإجابة الصحيحة هي `(A) avoid zero probabilities` (تجنّب الاحتمالات الصفرية)، لأن ظهور خاصية واحدة بتكرار `0` داخل فئة ما في `Naive Bayes` يضرب المعادلة كلها في صفر ويلغي أثر باقي الخصائص تماماً.',
        details: [
          'في `Lecture 04 · Slide 14`: كان `P(Overcast | No) = 0/4 = 0`، وعند ضربه في باقي احتمالات الخصائص يصبح الاحتمال الكلي للفئة `No` صفراً بغض النظر عن قوة باقي الأدلة.',
          'بإضافة `1` للبسط و `K` للمقام نضمن أن كل احتمال يكون موجباً أكبر من الصفر (`> 0`) فنحافظ على عمل المصنف بسلاسة مع الحالات غير المرئية في بيانات التدريب.'
        ],
        whyOthersWrong: '• الاختيار (B) `normalize features`: خاطئ لأن تطبيع الخصائص (`Standardization / Normalization`) يُستخدم لتوحيد مقاييس الخصائص الرقمية في خوارزميات المسافات مثل `KNN` (`Lecture 05 · Slide 20`).\n• الاختيار (C) `increase probability`: خاطئ لأن لابلاس يعيد توزيع الكتلة الاحتمالية (فيقلّل الاحتمالات الكبيرة قليلاً ويرفع الاحتمالات الصفرية) وليس هدفه زيادة الاحتمالات عموماً.\n• الاختيار (D) `compute ED`: خاطئ لأن حساب المسافة الإقليدية `Euclidean Distance` يخص خوارزميات المسافة مثل `KNN` ولا علاقة له بـ `Naive Bayes`.'
      }
    },
    {
      num: 5,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 05 · Slide 22',
      questionEn: 'In classification evaluation, precision is defined as:',
      options: {
        A: 'TP / (TP + FN)',
        B: 'TP / (TP + FP)',
        C: '2 × (Precision × Recall) / (Precision + Recall)',
        D: '(TP + TN) / Total'
      },
      optionsLatex: {
        A: '\\dfrac{TP}{TP + FN}',
        B: '\\dfrac{TP}{TP + FP}',
        C: '2\\,\\dfrac{\\text{Precision} \\times \\text{Recall}}{\\text{Precision} + \\text{Recall}}',
        D: '\\dfrac{TP + TN}{\\text{Total}}'
      },
      answer: 'B',
      hintAr: {
        questionExplain: 'السؤال يسأل عن القانون الرياضي لمقياس الدقة `Precision` ضمن مقاييس تقييم نماذج التصنيف في `Lecture 05 · Slide 22`.',
        conceptClue: 'اربط كلمة `Precision` بحرف `P` في المقام `FP`: مقياس `Precision` يجيب عن سؤال: «من بين كل الحالات التي **تنبّأ** بها النموذج على أنها إيجابية `TP + FP`، كم منها كان صحيحاً فعلاً `TP`؟».',
        watchOut: 'أشهر فخ في مقاييس التقييم هو الخلط بين `Precision` (المقام `TP + FP`) وبين `Recall` (المقام `TP + FN`)!'
      },
      whyEn: 'Lecture 05 · Slide 22 (Evaluating a Classification Model): Precision = TP / (TP + FP), whereas Recall = TP / (TP + FN), F1-score = 2(Precision × Recall)/(Precision + Recall), and Accuracy = (TP + TN) / Total.',
      explanationAr: {
        questionExplain: 'السؤال يختبر التمييز بين القوانين الأربعة لتقييم نماذج التصنيف الموجودة في `Lecture 05 · Slide 22`.',
        summary: 'الإجابة الصحيحة هي `(B) TP / (TP + FP)`؛ لأن `Precision` يقيس نسبة التوقعات الإيجابية الصحيحة `TP` من إجمالي كل ما صنّفه النموذج على أنه إيجابي (`TP + FP`).',
        details: [
          'في `Lecture 05 · Slide 22` وردت المقاييس الأربعة الأساسية تحت تقييم نموذج التصنيف:',
          '1) `Precision = TP / (TP + FP)`: دقة التوقعات الإيجابية (كم من الإيجابيات المتوقعة صحيح فعلاً).',
          '2) `Recall = TP / (TP + FN)`: الاستدعاء/الحساسية (كم من الإيجابيات الحقيقية تمكن النموذج من اكتشافه).',
          '3) `F1-score = 2 × (Precision × Recall) / (Precision + Recall)`: المتوسط التوافقي بين `Precision` و `Recall`.',
          '4) `Accuracy = (TP + TN) / Total`: نسبة التوقعات الصحيحة الكلية من إجمالي التوقعات.'
        ],
        whyOthersWrong: '• الاختيار (A) `TP / (TP + FN)`: خاطئ لأن هذا هو قانون `Recall` (الاستدعاء) وليس `Precision`.\n• الاختيار (C) `2 × (Precision × Recall) / (Precision + Recall)`: خاطئ لأن هذا هو قانون `F1-score`.\n• الاختيار (D) `(TP + TN) / Total`: خاطئ لأن هذا هو قانون `Accuracy` (الدقة الكلية).'
      }
    },
    {
      num: 6,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 05 · Slide 10',
      questionEn: 'In KNN, a small k is more likely to',
      options: {
        A: 'Underfit the data',
        B: 'improve accuracy',
        C: 'overfit pattern',
        D: 'ignore noise'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يسأل عن التأثير المتوقع لاستخدام قيمة صغيرة لعدد الجيران `k` في خوارزمية `KNN` (`Lecture 05 · Slide 10`).',
        conceptClue: 'تخيّل أنك تصنّف نقطة جديدة بالاعتماد على أقرب جار واحد أو عدد قليل جداً من الجيران: لو كان بجانبها نقطة شاذة أو ضوضاء `noise`، فستتأثر بها فوراً وتصبح حدود القرار متعرجة جداً وتحفظ بيانات التدريب!',
        watchOut: 'عكس بعض تماماً: `small k` يميل إلى `overfitting` (حساسية عالية للضوضاء وتباين عالٍ)، بينما `large k` الزائد عن الحد يميل إلى `underfitting` (حدود ناعمة أكثر من اللازم).'
      },
      whyEn: 'Lecture 05 · Slide 10 (The Role of Parameter k): A very small k creates highly local, jagged decision boundaries that memorize noise in training data (overfitting), whereas an excessively large k over-smooths boundaries (underfitting).',
      explanationAr: {
        questionExplain: 'السؤال يختبر فهم دور المعامل `k` في خوارزمية `KNN` وتأثير تصغيره أو تكبيره على التعميم (`Lecture 05 · Slide 10`).',
        summary: 'الإجابة الصحيحة هي `(C) overfit pattern`؛ لأن القيمة الصغيرة لـ `k` تجعل القرار يعتمد على عدد ضئيل جداً من النقاط المجاورة، فيتأثر بشدة بالضوضاء `noise` والقيم الشاذة ويرسم حدوداً معقدة تحفظ أنماط التدريب وتضعف على البيانات الجديدة.',
        details: [
          'في `Lecture 05 · Slide 10`: توضح المحاضرة أن صِغر قيمة `k` لا يعني أداءً أفضل تلقائياً، بل يزيد الحساسية للضوضاء ويؤدي إلى `Overfitting`، ولذلك يجب اختيار `k` باستخدام التحقق المناسب `validation`.',
          'في المقابل، القيمة الكبيرة جداً لـ `k` تشمل جيراناً بعيدين من فئات أخرى فتطمس التفاصيل المحلية وتسبب `Underfitting`.'
        ],
        whyOthersWrong: '• الاختيار (A) `Underfit the data`: خاطئ لأن `Underfitting` يحدث عندما تكون قيمة `k` كبيرة جداً وليس صغيرة.\n• الاختيار (B) `improve accuracy`: خاطئ لأن `Slide 10` ينص صراحةً على أن `A small k is not automatically better` وأن صغره قد يخفض الدقة على بيانات الاختبار.\n• الاختيار (D) `ignore noise`: خاطئ لأن `small k` يكون شديد الحساسية للضوضاء لا متجاهلاً لها.'
      }
    },
    {
      num: 7,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 05 · Slide 8',
      questionEn: '________ distance measure is the sum of absolute differences across features?',
      options: {
        A: 'Euclidean',
        B: 'Chebyshev',
        C: 'Cosine',
        D: 'Manhattan'
      },
      answer: 'D',
      hintAr: {
        questionExplain: 'السؤال يطلب اسم مقياس المسافة الذي يُحسب بـ «مجموع القيم المطلقة للفروق عبر الخصائص» `sum of absolute differences across features` (`Lecture 05 · Slide 8`).',
        conceptClue: 'تذكّر الصيغة الرياضية `d₁(P, Q) = Σ |pⱼ − qⱼ|` (مسافة L1 أو مسافة الشبكة/شوارع المدينة) — أي مقياس من الأربعة يُعرَّف بمجموع `|pⱼ − qⱼ|` بدون تربيع أو جذر؟',
        watchOut: 'فرّق بين الأربعة في `Slide 8`: مجموع مربعات الفروق تحت الجذر (`Euclidean`)، مجموع القيم المطلقة للفروق (`Manhattan`)، أكبر فرق مطلق (`Chebyshev`)، والزاوية بين المتجهين (`Cosine`).'
      },
      whyEn: 'Lecture 05 · Slide 8 (Other Distance Measures): "1. Manhattan distance: sums the absolute differences across features: d₁(P, Q) = Σ |pⱼ − qⱼ|."',
      explanationAr: {
        questionExplain: 'السؤال مأخوذ نصاً من تعريف مقاييس المسافة البديلة في المحاضرة الخامسة (`Lecture 05 · Slide 8`).',
        summary: 'الإجابة الصحيحة هي `(D) Manhattan`؛ لأن مسافة مانهاتن (`L₁ distance`) تُعرَّف حرفياً بأنها مجموع القيم المطلقة للفروق بين إحداثيات النقطتين عبر كل الخصائص: `d₁(P, Q) = Σ |pⱼ − qⱼ|`.',
        details: [
          'في `Lecture 05 · Slide 8`: `Manhattan distance: sums the absolute differences across features` بالصيغة `d₁(P, Q) = Σ_{j=1}^{n} |pⱼ − qⱼ|`.',
          'وتُعد حالة خاصة من مسافة مينكوفسكي `Minkowski distance` عندما يكون الأس `p = 1`.'
        ],
        whyOthersWrong: '• الاختيار (A) `Euclidean`: خاطئ لأن المسافة الإقليدية (`Slide 7`) هي الجذر التربيعي لمجموع **مربعات** الفروق `√(Σ (pⱼ − qⱼ)²)` (`p = 2`).\n• الاختيار (B) `Chebyshev`: خاطئ لأن مسافة تشيبيشيف تأخذ **أكبر** فرق مطلق فقط `max_j |pⱼ − qⱼ|` (`p → ∞`) وليس المجموع.\n• الاختيار (C) `Cosine`: خاطئ لأن مقياس جيب التمام يقيس التشابه الاتجاهي (الزاوية) بين المتجهين عبر الضرب القياسي `P·Q / (||P|| ||Q||)`.'
      }
    },
    {
      num: 8,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 04 · Slides 16–17',
      questionEn: 'Gaussian Naive Bayes uses the Gaussian probability density function mainly for',
      options: {
        A: 'Categorical features',
        B: 'Class labels',
        C: 'Numerical features',
        D: 'Distance measures'
      },
      answer: 'C',
      hintAr: {
        questionExplain: 'السؤال يسأل عن نوع البيانات/الخصائص الذي يُستخدم معه مصنّف `Gaussian Naive Bayes` ودالة كثافة الاحتمال الغاوسية `Gaussian PDF` (`Lecture 04 · Slides 16–17`).',
        conceptClue: 'تذكّر تقسيم الخصائص في `Lecture 04 · Slides 15–17`: للخصائص الفئوية (مثل `Sunny / Rainy`) نستخدم جداول التكرار والعدّ، فمتى نحسب المتوسط `Mean (μ)` والانحراف المعياري `Std (σ)` ونعوّض في منحنى الجرس الغاوسي؟',
        watchOut: 'لا تخلط بين `Categorical features` (التي تُحسب بالتكرار وجداول العدّ وتصحيح لابلاس) وبين الخصائص المستمرة/الرقمية مثل درجة الحرارة والرطوبة والطول!'
      },
      whyEn: 'Lecture 04 · Slides 16–17 (Probability density function: Gaussian): "Handling Numerical Features: When input features are numerical, we assume they follow a Gaussian (normal) distribution" and compute mean (μ), std (σ), and the Gaussian PDF.',
      explanationAr: {
        questionExplain: 'السؤال يختبر متى نستخدم دالة كثافة الاحتمال الغاوسية `Gaussian PDF` داخل خوارزمية `Naive Bayes` كما ورد في `Lecture 04 · Slides 16–17`.',
        summary: 'الإجابة الصحيحة هي `(C) Numerical features` (الخصائص الرقمية)، لأنه عندما تكون الخصائص المدخلة رقمية/متصلة (مثل درجة الحرارة `66` أو الرطوبة `90` أو الطول `180 cm`) نفترض أنها تتبع التوزيع الطبيعي الغاوسي ونحسب لها المتوسط `μ` والانحراف المعياري `σ` لتقييم دالة الكثافة `f(x | C)`.',
        details: [
          'في `Lecture 04 · Slide 16–17`: `Handling Numerical Features: When input features are numerical, we assume they follow a Gaussian (normal) distribution`.',
          'وطبّقت المحاضرة ذلك عملياً في `Slide 19` (على `Temp = 66` و `Humidity = 90`) وفي `Slides 25–27` (تصنيف الطول `x = 180 cm` بين الفئتين `Class A` و `Class B`).'
        ],
        whyOthersWrong: '• الاختيار (A) `Categorical features`: خاطئ لأن الخصائص الفئوية (مثل `Outlook = Sunny/Overcast/Rainy`) تُحسب احتمالاتها بالعدّ المباشر وتصحيح لابلاس لا بالتوزيع الغاوسي.\n• الاختيار (B) `Class labels`: خاطئ لأن احتمالات الفئات المسبقة `P(C)` تُحسب كنسبة عدد عينات كل فئة إلى إجمالي العينات.\n• الاختيار (D) `Distance measures`: خاطئ لأن `Naive Bayes` مصنف احتمالي ولا يعتمد على مقاييس المسافة.'
      }
    },
    {
      num: 9,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 05 · Slides 10–11 & 14',
      questionEn: 'In KNN, which K values gives Zero training error but high overfitting risk',
      options: {
        A: 'K=1',
        B: 'K=Count(C)',
        C: 'K=Odd value>Count(C)',
        D: 'K=5'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يسأل عن قيمة `K` في خوارزمية `KNN` التي تجعل خطأ التدريب `training error` يساوي **صفراً** (`0%`) لكنها تعاني من أعلى خطر لفرط التخصيص `high overfitting risk`.',
        conceptClue: 'جرّب أن تختبر أي نقطة من مجموعة التدريب نفسها داخل `KNN`: ما هي أقرب نقطة إليها على الإطلاق؟ النقطة نفسها بمسافة تساوي `0`! إذن عند أي قيمة لـ `K` سيعتمد القرار على هذه النقطة وحدها دون مشاركة أي جار آخر؟',
        watchOut: 'خطأ التدريب الصفري `Zero training error` ليس ميزة هنا بل علامة تحذير! لأنه يعني أن النموذج يحفظ كل نقطة تدريب حرفياً (حتى الضوضاء) فيفشل في التعميم.'
      },
      whyEn: 'Lecture 05 · Slides 10–11: Because KNN stores all training examples (memory-based learning), with K = 1 every training point is its own nearest neighbor at distance 0, producing 0% training error while memorizing noise (maximum overfitting risk).',
      explanationAr: {
        questionExplain: 'السؤال يربط بين طبيعة `KNN` كخوارزمية قائمة على الذاكرة (`Instance/Memory-based learning` في `Lecture 05 · Slide 11`) وبين سلوك القيمة الحدية `K = 1` (`Slide 10`).',
        summary: 'الإجابة الصحيحة هي `(A) K=1`؛ لأن `KNN` يحتفظ بكل نقاط التدريب، فعند تقييم أي نقطة تدريب مع `K = 1` تكون أقرب نقطة لها هي **نفسها** بمسافة `0` فيتطابق التوقع مع التسمية الحقيقية دائماً (`0% training error`)، لكنه يحفظ الضوضاء ويعاني من أعلى خطر للـ `Overfitting`.',
        details: [
          'عند `K = 1`: لكل نقطة تدريب `xᵢ`، المسافة `d(xᵢ, xᵢ) = 0`، وبالتالي أقرب جار واحد هو `xᵢ` نفسها فيتوقع المصنف فئتها الصحيحة دائماً (بافتراض عدم وجود نقطتين متطابقتين بفئتين مختلفتين) ويكون خطأ التدريب صفراً.',
          'لكن على بيانات الاختبار الجديدة، أي نقطة شاذة `outlier` أو ضوضاء `noise` في التدريب تنشئ جزيرة قرار خاطئة حولها مما يسبب أعلى مستوى من `Overfitting`.'
        ],
        whyOthersWrong: '• الاختيار (B) `K=Count(C)`: خاطئ لأن زيادة `K` لعدد عينات الفئة يُدخل جيراناً كثيرين في التصويت فيصبح خطأ التدريب أكبر من الصفر ويميل النموذج للـ `Underfitting`.\n• الاختيار (C) `K=Odd value>Count(C)`: خاطئ لأنه أكبر من حجم الفئة الواحدة فيتجه بقوة نحو التنبؤ بالفئة الأكبر عدداً (`Underfitting`) لا `Zero training error`.\n• الاختيار (D) `K=5`: خاطئ لأن التصويت بين `5` جيران قد يغلب فيه صوت `3` أو `4` جيران من فئة مجاورة مختلفة عن نقطة التدريب، فلا يضمن `Zero training error` ويقلل الـ `Overfitting` مقارنة بـ `K = 1`.'
      }
    },
    {
      num: 10,
      type: 'mcq',
      marks: 0.5,
      sourceRef: 'Lecture 01 · Slide 20',
      questionEn: 'In k-fold cross-validation with k = 4, each data point is used in the test set:',
      options: {
        A: 'Exactly once',
        B: 'k - 1 times',
        C: '4 times',
        D: 'Never'
      },
      answer: 'A',
      hintAr: {
        questionExplain: 'السؤال يسأل في طريقة التحقق المتقاطع `k-fold cross-validation` مع `k = 4` (`Lecture 01 · Slide 20`): كم مرة تدخل **كل نقطة بيانات** ضمن مجموعة الاختبار `test set`؟',
        conceptClue: 'تذكّر رسم التجارب الأربع في `Lecture 01 · Slide 20`: البيانات مقسمة إلى `4` أجزاء (`Folds`)؛ في كل تجربة نختار جزءاً واحداً مختلفاً ليكون هو `TEST` والـ `3` الباقين `Train`. إذن كم مرة يأخذ كل جزء دور الـ `TEST`؟',
        watchOut: 'انتبه من عكس السؤال! كل نقطة بيانات تدخل مجموعة **التدريب** `k − 1` مرة (`3` مرات)، وتدخل مجموعة **الاختبار** مرة واحدة بالضبط!'
      },
      whyEn: 'Lecture 01 · Slide 20 (K-fold cross-validation): The dataset is divided into k subsets and repeated k times; each subset takes a turn as the test set once, so every data point is in the test set exactly once and in the training set k − 1 times.',
      explanationAr: {
        questionExplain: 'السؤال يختبر القاعدة الأساسية لطريقة `K-fold Cross-Validation` الموضحة بالرسم والنص في `Lecture 01 · Slide 20`.',
        summary: 'الإجابة الصحيحة هي `(A) Exactly once` (مرة واحدة بالضبط)؛ لأن البيانات تُقسَّم إلى `k = 4` أجزاء متكافئة وتُكرر التجربة `4` مرات بحيث يكون كل جزء هو مجموعة الاختبار `test set` في تجربة واحدة فقط، ومجموعة التدريب في الـ `k − 1 = 3` تجارب الأخرى.',
        details: [
          'في `Lecture 01 · Slide 20`: تُقسَّم البيانات إلى `4` أجزاء (`Fold 1..4`): في التجربة `1` يكون `Fold 1` للاختبار، وفي التجربة `2` يكون `Fold 2` للاختبار، وفي التجربة `3` يكون `Fold 3` للاختبار، وفي التجربة `4` يكون `Fold 4` للاختبار.',
          'بالتالي: كل نقطة بيانات تُختبر **مرة واحدة بالضبط** (`Exactly once`) وتُستخدم في التدريب `k − 1 = 3` مرات.'
        ],
        whyOthersWrong: '• الاختيار (B) `k - 1 times`: خاطئ لأن `k − 1` (أي `3` مرات) هو عدد مرات استخدام كل نقطة في مجموعة **التدريب** `training set` وليس الاختبار.\n• الاختيار (C) `4 times`: خاطئ لأن `4` هو إجمالي عدد التجارب/النماذج المدرَّبة، أما في كل تجربة فجزء واحد فقط يكون للاختبار.\n• الاختيار (D) `Never`: خاطئ لأن من أهم مزايا `k-fold CV` أن جميع نقاط البيانات (`100%`) تُستخدم في الاختبار.'
      }
    }
  ],
  problems: [
    {
      id: 'Q2',
      kind: 'notebook',
      slideRef: 'Midterm Question (2) · 5 Points · Lecture 01 Slides 16–18',
      shortLabelAr: 'مسألة حجم العينة (5 درجات)',
      titleEn: 'Question (2): Finite-Population-Adjusted Sample Size Calculation (5 Points)',
      titleAr: 'السؤال الثاني (5 درجات): حساب حجم العينة المعدَّل لمجتمع محدود (N = 1200)',
      givenEn: 'A university wants to estimate the proportion of students satisfied with its online learning system. The population size is N = 1200. The researcher uses a 95% confidence level, so Z = 1.96, an expected proportion of p = 0.5, and a margin of error of e = 0.05.',
      requiredEn: 'Using n = (N × n₀) / (N + n₀ − 1), calculate the finite-population-adjusted sample size. [Show your calculations]',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Parameter', 'Symbol', 'Given Value', 'Meaning'],
          rows: [
            ['Population Size', 'N', '1200', 'Total number of students in the university'],
            ['Confidence Level', 'C', '95% (0.95)', 'Gives critical Z-score = 1.96'],
            ['Critical Z-Value', 'Z', '1.96', 'InvNorm((1 + 0.95)/2, 0, 1) = InvNorm(0.975, 0, 1)'],
            ['Expected Proportion', 'p', '0.5 (50%)', 'Conservative estimate maximizing p(1 − p) = 0.25'],
            ['Margin of Error', 'e', '0.05 (5%)', 'Maximum acceptable sampling error (±5%)']
          ]
        }
      ],
      formulas: [
        {
          labelEn: 'Step 1 — Initial Sample Size (Cochran’s Formula — Lecture 01, Slide 16)',
          math: 'n₀ = [Z² × p(1 − p)] / e²',
          latex: 'n_0 = \\frac{Z^2 \\cdot p(1 - p)}{e^2}',
          noteAr: 'نحسب أولاً حجم العينة المبدئي `n₀` بافتراض مجتمع كبير غير محدود باستخدام قيم `Z = 1.96` و `p = 0.5` و `e = 0.05`.'
        },
        {
          labelEn: 'Step 2 — Finite Population Adjustment Formula (Given in Exam & Lecture 01, Slide 18)',
          math: 'n = (N × n₀) / (N + n₀ − 1)',
          latex: 'n = \\frac{N n_0}{N + n_0 - 1}',
          noteAr: 'المعادلة المعطاة في ورقة الامتحان لتعديل `n₀` بما يتناسب مع حجم المجتمع المحدود `N = 1200` طالب.'
        }
      ],
      examSteps: [
        {
          titleEn: 'Step 1: List the Given Parameters',
          textEn: 'Extract every given parameter clearly before substitution:',
          math: 'N = 1200,   C = 95% ⇒ Z = 1.96,   p = 0.5,   (1 − p) = 0.5,   e = 0.05',
          latex: 'N = 1200, \\quad Z = 1.96, \\quad p = 0.5, \\quad 1 - p = 0.5, \\quad e = 0.05',
          table: null
        },
        {
          titleEn: 'Step 2: Calculate the Initial Sample Size n₀ (Lecture 01 · Slide 16)',
          textEn: 'Substitute Z = 1.96, p = 0.5, and e = 0.05 into Cochran’s formula:',
          math: 'n₀ = (1.96² × 0.5 × (1 − 0.5)) / 0.05² = (3.8416 × 0.25) / 0.0025 = 0.9604 / 0.0025 = 384.16',
          latex: 'n_0 = \\frac{Z^2 \\cdot p(1 - p)}{e^2} = \\frac{(1.96)^2 \\times 0.5(1 - 0.5)}{(0.05)^2} = \\frac{3.8416 \\times 0.25}{0.0025} = \\frac{0.9604}{0.0025} = 384.16',
          table: null
        },
        {
          titleEn: 'Step 3: Apply the Finite Population Adjustment Formula (Lecture 01 · Slide 18)',
          textEn: 'Substitute N = 1200 and n₀ = 384.16 into the given formula n = (N · n₀) / (N + n₀ − 1):',
          math: 'n = (1200 × 384.16) / (1200 + 384.16 − 1) = 460,992 / 1583.16 ≈ 291.1847',
          latex: 'n = \\frac{N n_0}{N + n_0 - 1} = \\frac{1200 \\times 384.16}{1200 + 384.16 - 1} = \\frac{460{,}992}{1583.16} \\approx 291.1847',
          table: null
        },
        {
          titleEn: 'Step 4: Round Up to a Whole Number of Students',
          textEn: 'Because sample size represents whole students and we must guarantee a margin of error ≤ 5% (matching Lecture 01 · Slide 18 rounding convention), round up 291.1847 to the next integer:',
          math: 'n = ⌈291.1847⌉ = 292 students',
          latex: 'n = \\lceil 291.1847 \\rceil = 292 \\text{ students}',
          table: null
        }
      ],
      finalAnswerEn: 'n₀ = 384.16,  and  n = 291.1847 ≈ 292 students (finite-population-adjusted sample size for N = 1200).',
      finalAnswerLatex: 'n_0 = 384.16, \\qquad n = 291.1847 \\approx 292\\text{ students}',
      finalAnswerAr: 'حجم العينة المبدئي `n₀ = 384.16`، وبعد التعديل للمجتمع المحدود (`N = 1200` طالب) يصبح حجم العينة المطلوب `n = 291.1847` وبالتقريب للأعلى لضمان هامش خطأ لا يتعدى `5%` يكون الناتج النهائي `292` طالباً.',
      explanationAr: {
        overview: 'المسألة دي هي تطبيق مباشر ومطابق تماماً لمثال المحاضرة الأولى (`Lecture 01 · Slides 16–18`) مع تغيير واحد فقط هو حجم المجتمع من `N = 1000` في المحاضرة إلى `N = 1200` في امتحان الميدتيرم! وخلي بالك إن ورقة الامتحان ادّتك معادلة التعديل `n` مباشرة، بس لازم الأول تحسب `n₀` من قانون المحاضرة الأولى (`Slide 16`).',
        steps: [
          'الخطوة 1 — تفريغ المعطيات: نكتب القيم المعطاة بوضوح في ورقة الإجابة: `N = 1200`، `Z = 1.96` (لمستوى ثقة `95%`)، `p = 0.5` (أكثر قيمة متحفّظة لأنها تجعل `p(1 − p) = 0.25` أكبر ما يمكن)، وهامش الخطأ `e = 0.05`.',
          'الخطوة 2 — حساب `n₀` (حجم العينة المبدئي): نعوّض في قانون كوكران `n₀ = (Z² × p(1 − p)) / e²`. نحسب البسط: `1.96² = 3.8416` ثم نضربه في `0.5 × 0.5 = 0.25` فينتج `0.9604`. ونحسب المقام: `0.05² = 0.0025`. بالقسمة `0.9604 / 0.0025 = 384.16`. (تأكد بالاختصار السريع: عند `p = 0.5` و `e = 0.05` دائماً `n₀ = 100 × Z² = 384.16`).',
          'الخطوة 3 — التعديل للمجتمع المحدود (`N = 1200`): نعوّض في المعادلة المعطاة `n = (N × n₀) / (N + n₀ − 1)`. البسط `1200 × 384.16 = 460,992`، والمقام `1200 + 384.16 − 1 = 1583.16`. بالقسمة `460,992 / 1583.16 = 291.1847`.',
          'الخطوة 4 — التقريب النهائي: بما أن عدد الطلاب لا يمكن أن يكون كسراً، ونريد ضمان ألا يتجاوز هامش الخطأ `5%`، نقرّب للأعلى `ceil(291.1847) = 292` طالباً (بنفس أسلوب المحاضرة في `Slide 18` حيث قُرِّب الناتج للأعلى إلى `278`؛ مع كتابة الرقم العشري `291.18` بوضوح قبله لضمان الدرجة الكاملة حتى لو قارنه المصحح بالتقريب العادي `291`).'
        ],
        examTip: 'نصيحة ذهبية لضمان الـ `5` درجات كاملة في الامتحان: اكتب دائماً الرقم العشري الدقيق `n₀ = 384.16` (لا تقرّبه إلى `385` قبل التعويض في معادلة `n` حتى لا يتغير الناتج النهائي — لو عوضت بـ `385` هيطلع `291.67 → 292` وهو قريب، لكن الأصح كما في `Slide 18` استخدام `384.16` كما هو)، واكتب الناتج العشري `291.18` ثم التقريب للأعلى `292 students`!'
      }
    }
  ]
});
