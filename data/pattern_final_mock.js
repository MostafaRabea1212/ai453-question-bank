/* ============================================================================
   Pattern Recognition (BIT482) — Comprehensive Timed Final Mock Exam (60 Marks)
   90 Minutes (1.5 Hours) · Strict Exam Mode · Zero Mid-Exam Hints/Explanations
   Section 1: 40 MCQs (20 Marks · 0.5 each · Midterm-Style Short Balanced Choices)
   Section 2: 12 Curriculum Math Problems (20 Marks · Final-Answer Input Box)
   Section 3: 20 Code Fill-in-the-Blank Items (20 Marks · Lec 08,09 Face Recognition)
   ============================================================================ */

window.registerFinalExam('pattern', {
  subjectId: 'pattern',
  id: 'pattern-final-mock-2027',
  badgeEn: 'Final Mock · 60 Marks',
  courseEn: 'Pattern Recognition (BIT482)',
  courseAr: 'التعرف على الأنماط · د. مينا س. يونان',
  titleEn: 'Comprehensive Final Mock Exam — Pattern Recognition',
  titleAr: 'الامتحان الشامل التجريبي (60 درجة · ساعة ونصف)',
  subtitleAr: '40 سؤال اختيار من متعدد بنمط الميدتيرم (20 درجة) + جميع مسائل المنهج الـ 20 بإدخال الناتج النهائي مع رقم المحاضرة والسلايد (20 درجة) + كود المحاضرة الأخيرة أكمل بالاختيار (20 درجة)',
  durationMinutes: 90,
  durationSeconds: 5400,
  totalMarks: 60,
  mcqMarks: 20,
  problemsMarks: 20,
  codeMarks: 20,
  rulesAr: [
    'مدة الامتحان ساعة ونصف كاملة (90 دقيقة) تبدأ فور الضغط على «ابدأ الامتحان الآن».',
    'توزيع الدرجات (60 درجة): 40 سؤال اختر بنمط الميدتيرم (20 درجة) + 20 مسألة تغطي كل مسائل المنهج بالكامل (20 درجة · درجة لكل مسألة) + 20 فقرة أكمل على كود المحاضرة الأخيرة بالكامل (20 درجة).',
    'في قسم المسائل: يظهر رقم المحاضرة والسلايد أعلى كل مسألة، احسب الحل في كشكولك واكتب النتيجة النهائية فقط في الخانة المخصصة (يقبل الكسور أو الأرقام العشرية أو النسبة المئوية).',
    'في قسم الكود: اضغط على الاختيار الصحيح لوضعه مباشرة داخل الفراغ في الكود.',
    'النسخ والتحديد ولقطات الشاشة معطّلة طوال مدة الامتحان، ولا يظهر التصحيح أو الشرح التفصيلي إلا بعد الضغط على «إنهاء وتسليم الامتحان» أو انتهاء الوقت تلقائياً.'
  ],

  /* ==========================================================================
     SECTION 1: 40 MCQs (20 Marks · 0.5 Mark Each · Balanced Midterm Style)
     ========================================================================== */
  mcqs: [
    {
      num: 1,
      marks: 0.5,
      sourceRef: 'Lec 01 · Slide 10',
      questionEn: 'In a general classification system, which stage cleans raw data by removing noise and resizing images?',
      options: {
        A: 'Data Acquisition',
        B: 'Pre-processing',
        C: 'Segmentation',
        D: 'Post-processing'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن المرحلة المسؤولة عن تنظيف البيانات الخام وإزالة الضوضاء وتغيير أبعاد الصور في نظام التصنيف العام.',
        summary: 'الإجابة الصحيحة هي `(B) Pre-processing`؛ لأنها المرحلة الثالثة التي تنظّف البيانات الخام قبل فصل الكائنات واستخراج الخصائص.',
        whyOthersWrong: '• `Data Acquisition`: لالتقاط الإشارة الخام وتحويلها لبيانات رقمية.\n• `Segmentation`: لفصل الكائنات عن الخلفية.\n• `Post-processing`: لتنقيح النتيجة بعد التصنيف.'
      }
    },
    {
      num: 2,
      marks: 0.5,
      sourceRef: 'Lec 01 · Slide 26',
      questionEn: '________ selects a subset of original features without transforming their values.',
      options: {
        A: 'Feature extraction',
        B: 'Feature flattening',
        C: 'Feature scaling',
        D: 'Feature selection'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يفرّق بين انتقاء جزء من الخصائص الأصلية كما هي وبين تحويلها لخصائص جديدة.',
        summary: 'الإجابة الصحيحة هي `(D) Feature selection`؛ لأنها تختار مجموعة فرعية من الخصائص الأصلية دون تغيير قيمها أو معناها.',
        whyOthersWrong: '• `Feature extraction`: ينشئ خصائص جديدة مركّبة مثل `PCA` و `LDA`.\n• `Feature scaling`: يوحّد مقياس الأرقام فقط.\n• `Feature flattening`: يحول مصفوفة ثنائية لمتجه أحادي.'
      }
    },
    {
      num: 3,
      marks: 0.5,
      sourceRef: 'Lec 01 · Slide 21',
      questionEn: 'Leave-One-Out (LOO) cross-validation is a special case of k-fold CV where:',
      options: {
        A: 'k = N',
        B: 'k = 2',
        C: 'k = 1',
        D: 'k = N / 2'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن قيمة `k` التي تحول التحقق المتقاطع `k-fold CV` إلى طريقة `Leave-One-Out`.',
        summary: 'الإجابة الصحيحة هي `(A) k = N`؛ حيث يتساوى عدد الأجزاء مع عدد العينات `N` فتُستخدم عينة واحدة للاختبار و `N − 1` للتدريب في كل دورة.',
        whyOthersWrong: '• `k = 1`: لا يمكن تقسيم البيانات لجزء واحد للاختبار والتدريب.\n• `k = 2` و `k = N / 2`: حالات أخرى من `k-fold` لا تترك عينة واحدة فقط للاختبار.'
      }
    },
    {
      num: 4,
      marks: 0.5,
      sourceRef: 'Lec 01 · Slide 16',
      questionEn: 'In Cochran’s sample size formula, which value of p gives the most conservative (largest) sample size?',
      options: {
        A: 'p = 0.05',
        B: 'p = 0.25',
        C: 'p = 0.50',
        D: 'p = 0.95'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن قيمة النسبة المتوقعة `p` التي تُعظّم حاصل الضرب `p(1 − p)` فتعطي أكبر حجم عينة متحفّظ.',
        summary: 'الإجابة الصحيحة هي `(C) p = 0.50`؛ لأنها تجعل `p(1 − p) = 0.25` وهي القيمة العظمى الممكنة عند عدم معرفة النسبة الحقيقية مسبقاً.',
        whyOthersWrong: '• `p = 0.05` و `p = 0.95` يعطيان `p(1 − p) = 0.0475` فقط.\n• `p = 0.25` يعطي `0.1875` وهو أقل من `0.25`.'
      }
    },
    {
      num: 5,
      marks: 0.5,
      sourceRef: 'Lec 01 · Slide 22',
      questionEn: 'Which validation technique builds training sets by sampling N observations with replacement?',
      options: {
        A: 'Hold-out',
        B: 'Bootstrap',
        C: 'K-fold CV',
        D: 'Resubstitution'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يحدد اسم طريقة التقييم التي تسحب `N` عينة مع الإرجاع `with replacement` لتكوين مجموعة التدريب.',
        summary: 'الإجابة الصحيحة هي `(B) Bootstrap`؛ لأنها تعتمد على السحب العشوائي مع الإرجاع فتظهر بعض العينات أكثر من مرة وتبقى عينات خارج السحب للاختبار.',
        whyOthersWrong: '• `Hold-out`: تقسيم واحد ثابت بدون إرجاع.\n• `K-fold CV`: تقسيم لـ `k` أجزاء منفصلة بدون إرجاع.\n• `Resubstitution`: تدريب واختبار على نفس البيانات بالكامل.'
      }
    },
    {
      num: 6,
      marks: 0.5,
      sourceRef: 'Lec 01 · Slide 27',
      questionEn: 'Unlike PCA, Linear Discriminant Analysis (LDA) is a ________ dimensionality reduction method.',
      options: {
        A: 'unsupervised',
        B: 'clustering',
        C: 'probabilistic',
        D: 'supervised'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يقارن بين `PCA` و `LDA` من حيث استخدام تسميات الفئات `class labels`.',
        summary: 'الإجابة الصحيحة هي `(D) supervised`؛ لأن `LDA` يستخدم تسميات الفئات لتعظيم الفصل بين الفئات، بينما `PCA` غير موجّه ويركز على تعظيم التباين فقط.',
        whyOthersWrong: '• `unsupervised`: ينطبق على `PCA` وليس `LDA`.\n• `probabilistic` و `clustering`: لا يصفان الفرق المنهجي بين `PCA` و `LDA`.'
      }
    },
    {
      num: 7,
      marks: 0.5,
      sourceRef: 'Lec 02 · Slide 6',
      questionEn: 'In hierarchical clustering, the bottom-up approach that merges individual points is called:',
      options: {
        A: 'Agglomerative',
        B: 'Partitional',
        C: 'Divisive',
        D: 'Centroids'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يطلب اسم التجميع الهرمي الذي يبدأ من أسفل لأعلى بدمج النقاط الفردية تدريجياً.',
        summary: 'الإجابة الصحيحة هي `(A) Agglomerative`؛ لأنه يبدأ بكل نقطة كمجموعة مستقلة ثم يدمج أقرب مجموعتين خطوة بخطوة حتى مجموعة واحدة.',
        whyOthersWrong: '• `Divisive`: يبدأ من أعلى لأسفل بتقسيم المجموعة الكلية.\n• `Partitional`: تجميع تقسيمي غير هرمي مثل `K-Means`.\n• `Centroids`: مراكز المجموعات لا نوع الخوارزمية.'
      }
    },
    {
      num: 8,
      marks: 0.5,
      sourceRef: 'Lec 03 · Slide 13',
      questionEn: 'P(Disease ∩ Fever) = 30/100 is an example of ________ probability.',
      options: {
        A: 'Marginal',
        B: 'Conditional',
        C: 'Joint',
        D: 'Posterior'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن نوع الاحتمال الذي يقيس وقوع حدثين معاً `Disease ∩ Fever` من إجمالي المجتمع.',
        summary: 'الإجابة الصحيحة هي `(C) Joint` (الاحتمال المشترك)؛ لأنه يحسب تقاطع حدثين في وقت واحد `P(A ∩ B)`.',
        whyOthersWrong: '• `Marginal`: احتمال حدث واحد فقط مثل `P(Disease)`.\n• `Conditional`: احتمال مشروط بصيغة `P(A | B)`.\n• `Posterior`: الاحتمال البعدي للفئة بعد ملاحظة الدليل `P(C | X)`.'
      }
    },
    {
      num: 9,
      marks: 0.5,
      sourceRef: 'Lec 03 · Slide 10',
      questionEn: 'Two events A and B are statistically independent if and only if:',
      options: {
        A: 'P(A ∩ B) = P(A)P(B)',
        B: 'P(A ∩ B) = 0',
        C: 'P(A ∪ B) = P(A) + P(B)',
        D: 'P(A | B) = P(B | A)'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يختبر الشرط الرياضي لاستقلال حدثين إحصائياً `Independent Events`.',
        summary: 'الإجابة الصحيحة هي `(A) P(A ∩ B) = P(A)P(B)`؛ لأن وقوع أحد الحدثين لا يؤثر على احتمال الآخر، أي `P(A | B) = P(A)`.',
        whyOthersWrong: '• `P(A ∩ B) = 0` و `P(A ∪ B) = P(A) + P(B)`: يصفان الأحداث المتنافية `Mutually Exclusive` لا المستقلة.\n• `P(A | B) = P(B | A)`: لا يتحقق عموماً إلا لو تساوى `P(A)` و `P(B)`.'
      }
    },
    {
      num: 10,
      marks: 0.5,
      sourceRef: 'Lec 03 · Slide 9',
      questionEn: 'For two overlapping events A and B, the Addition Rule states that P(A ∪ B) equals:',
      options: {
        A: 'P(A) + P(B)',
        B: 'P(A) + P(B) − P(A ∩ B)',
        C: 'P(A) × P(B)',
        D: 'P(A) + P(B) + P(A ∩ B)'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يطلب قانون قاعدة الجمع لحدثين متداخلين `Overlapping Events`.',
        summary: 'الإجابة الصحيحة هي `(B) P(A) + P(B) − P(A ∩ B)`؛ لأننا نطرح التقاطع مرة واحدة لمنع احتسابه مرتين.',
        whyOthersWrong: '• `P(A) + P(B)`: صحيح فقط إذا كان الحدثان متنافيين.\n• `P(A) × P(B)`: يخص التقاطع للأحداث المستقلة.\n• جمع التقاطع يكرره ثلاث مرات.'
      }
    },
    {
      num: 11,
      marks: 0.5,
      sourceRef: 'Lec 03 · Slide 18',
      questionEn: 'In Bayes’ theorem P(C | X) = P(X | C)P(C) / P(X), the term P(X | C) is called the:',
      options: {
        A: 'Prior',
        B: 'Posterior',
        C: 'Evidence',
        D: 'Likelihood'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يطلب اسم الحد `P(X | C)` داخل صيغة نظرية بايز.',
        summary: 'الإجابة الصحيحة هي `(D) Likelihood` (الأرجحية)؛ لأنه يقيس احتمال ظهور الخصائص `X` بافتراض أن العينة تنتمي للفئة `C`.',
        whyOthersWrong: '• `Prior`: هو `P(C)`.\n• `Posterior`: هو `P(C | X)`.\n• `Evidence`: هو المقام `P(X)`.'
      }
    },
    {
      num: 12,
      marks: 0.5,
      sourceRef: 'Lec 03 · Slide 22',
      questionEn: 'In the Bayes Decision Rule, why can P(X) be omitted when comparing classes?',
      options: {
        A: 'Always equal to zero (0)',
        B: 'Always equal to unity (1)',
        C: 'Constant for all classes',
        D: 'Depends only on class priors'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن سبب إمكانية تجاهل المقام `P(X)` عند مقارنة الفئات لاتخاذ قرار التصنيف في قاعدة بايز.',
        summary: 'الإجابة الصحيحة هي `(C) It is constant across classes`؛ لأن `P(X)` قيمة موجبة متطابقة لجميع الفئات ولا تغيّر الفئة صاحبة أعلى احتمال بعدي.',
        whyOthersWrong: '• `P(X)` ليس بالضرورة `1` ولا `0`، ولا يعتمد على `P(C)` وحدها بل على `∑ P(X|Cᵢ)P(Cᵢ)`.'
      }
    },
    {
      num: 13,
      marks: 0.5,
      sourceRef: 'Lec 03 · Slide 14',
      questionEn: 'P(Disease) = 40/100 computed by summing a row or column in a joint table is a ________ probability.',
      options: {
        A: 'Marginal',
        B: 'Conditional',
        C: 'Joint',
        D: 'Likelihood'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يطلب اسم الاحتمال الناتج عن جمع صف أو عمود في جدول الاحتمال المشترك للحصول على احتمال حدث منفرد.',
        summary: 'الإجابة الصحيحة هي `(A) Marginal` (الاحتمال الهامشي)؛ لأنه يُكتب في هوامش الجدول بجمع الاحتمالات المشتركة.',
        whyOthersWrong: '• `Joint`: خلية داخلية تمثل تقاطع حدثين.\n• `Conditional`: قسمة خلية مشتركة على هامش.\n• `Likelihood`: احتمال الخاصية بشرط الفئة.'
      }
    },
    {
      num: 14,
      marks: 0.5,
      sourceRef: 'Lec 04 · Slide 4',
      questionEn: 'Why is the Naive Bayes classifier called "naive"?',
      options: {
        A: 'Assumes equal class priors',
        B: 'Ignores all training labels',
        C: 'Assumes independent features',
        D: 'Uses only linear boundaries'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن الافتراض التبسيطي الذي جعل المصنّف يُسمى بايز «الساذج» `Naive`.',
        summary: 'الإجابة الصحيحة هي `(C) It assumes independent features`؛ لأنه يفترض أن الخصائص مستقلة شرطياً عند معرفة الفئة: `P(X|C) = ∏ P(xⱼ|C)`.',
        whyOthersWrong: '• المصنّف لا يفترض تساوي `priors`، وهو تعلم موجّه يعتمد على `class labels`.'
      }
    },
    {
      num: 15,
      marks: 0.5,
      sourceRef: 'Lec 04 · Slide 14',
      questionEn: 'In Naive Bayes, the numerator of a Laplace-corrected categorical probability is:',
      options: {
        A: 'Count(x, c) + K',
        B: 'Count(c) + K',
        C: 'Count(c) + 1',
        D: 'Count(x, c) + 1'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن **البسط** `numerator` في قانون تصحيح لابلاس `Laplace Correction` للخصائص الفئوية.',
        summary: 'الإجابة الصحيحة هي `(D) Count(x, c) + 1`؛ لأننا نضيف `1` إلى تكرار القيمة داخل الفئة في البسط، ونضيف `K` في المقام `Count(c) + K`.',
        whyOthersWrong: '• `Count(c) + K`: هو المقام وليس البسط.\n• `Count(x, c) + K` و `Count(c) + 1`: صيغ خاطئة تخلط بين البسط والمقام.'
      }
    },
    {
      num: 16,
      marks: 0.5,
      sourceRef: 'Lec 04 · Slide 14',
      questionEn: 'What happens in standard Naive Bayes if one feature value has Count(x, c) = 0?',
      options: {
        A: 'That feature is ignored',
        B: 'Class score becomes zero',
        C: 'Class prior becomes unity',
        D: 'The denominator is doubled'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يختبر تأثير مشكلة التكرار الصفري `Zero-Frequency Problem` في مصنّف `Naive Bayes` قبل تطبيق لابلاس.',
        summary: 'الإجابة الصحيحة هي `(B) The class score becomes zero`؛ لأن احتمالات الخصائص تُضرب في بعضها فوجود صفر واحد يصفّر نتيجة الفئة بالكامل.',
        whyOthersWrong: '• النموذج لا يحذف الخاصية تلقائياً ولا يغيّر `prior` أو يضاعف المقام.'
      }
    },
    {
      num: 17,
      marks: 0.5,
      sourceRef: 'Lec 04 · Slide 17',
      questionEn: 'Which two parameters are estimated per class for each numerical feature in Gaussian Naive Bayes?',
      options: {
        A: 'Min and max',
        B: 'Median and mode',
        C: 'Mean and std',
        D: 'Weight and bias'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يطلب المعاملين الإحصائيين المحسوبين لكل خاصية رقمية داخل كل فئة في `Gaussian Naive Bayes`.',
        summary: 'الإجابة الصحيحة هي `(C) Mean and std`؛ أي المتوسط `μ` والانحراف المعياري `σ` (أو التباين `σ²`) للتعويض في دالة الكثافة الغاوسية.',
        whyOthersWrong: '• `Min and max`: تخص تطبيع `Min-Max`.\n• `Weight and bias`: تخص المصنفات الخطية مثل `Perceptron` و `SVM`.'
      }
    },
    {
      num: 18,
      marks: 0.5,
      sourceRef: 'Lec 04 · Slide 19',
      questionEn: 'In a mixed-feature Naive Bayes model, categorical and numerical likelihoods are combined by:',
      options: {
        A: 'Multiplying all terms',
        B: 'Summing every likelihood',
        C: 'Taking the largest value',
        D: 'Averaging every feature'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن طريقة دمج احتمالات الخصائص الفئوية مع قيم الكثافة الغاوسية للخصائص الرقمية في `Naive Bayes`.',
        summary: 'الإجابة الصحيحة هي `(A) Multiplying all terms`؛ لأن افتراض الاستقلال الشرطي يضرب كل الاحتمالات الفئوية وكثافات الخصائص العددية مع `P(C)`.',
        whyOthersWrong: '• الجمع أو المتوسط أو أخذ الأكبر يخالف قاعدة الضرب في `Naive Bayes`.'
      }
    },
    {
      num: 19,
      marks: 0.5,
      sourceRef: 'Lec 04 · Slide 27',
      questionEn: 'When all classes have equal prior probabilities, Gaussian Naive Bayes predicts the class with the:',
      options: {
        A: 'Smallest class variance',
        B: 'Lowest Euclidean sum',
        C: 'Largest feature mean',
        D: 'Highest PDF value'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يختبر قاعدة القرار في `Gaussian Naive Bayes` عندما تكون الاحتمالات القبلية `P(C)` متساوية بين الفئات.',
        summary: 'الإجابة الصحيحة هي `(D) Highest Gaussian density`؛ لأنه بتساوي `P(C)` يتحدد الفائز مباشرة بأعلى قيمة لدالة الكثافة `f(x | C)`.',
        whyOthersWrong: '• التباين الأصغر أو المتوسط الأكبر وحدهما لا يحددان الفائز دون موضع النقطة `x` في دالة الكثافة.'
      }
    },
    {
      num: 20,
      marks: 0.5,
      sourceRef: 'Lec 05 · Slide 11',
      questionEn: 'KNN is called a "lazy learner" because it:',
      options: {
        A: 'Discards noisy training points',
        B: 'Computes at test time',
        C: 'Learns linear weights quickly',
        D: 'Uses a single distance feature'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن سبب تسمية خوارزمية `KNN` بالتعلّم الكسول `Lazy Learner`.',
        summary: 'الإجابة الصحيحة هي `(B) Defers computation to testing`؛ لأنها لا تبني نموذجاً رياضياً أثناء التدريب بل تخزن البيانات وتؤجل حساب المسافات لوقت الاختبار.',
        whyOthersWrong: '• `KNN` لا تحذف العينات ولا تتعلم أوزاناً خطية ولا تقتصر على خاصية واحدة.'
      }
    },
    {
      num: 21,
      marks: 0.5,
      sourceRef: 'Lec 05 · Slide 8',
      questionEn: 'Which distance measure equals the maximum absolute difference across all features?',
      options: {
        A: 'Euclidean',
        B: 'Chebyshev',
        C: 'Manhattan',
        D: 'Hamming'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يطلب اسم مقياس المسافة المُعرّف بأكبر فرق مطلق عبر الخصائص `max |pⱼ − qⱼ|`.',
        summary: 'الإجابة الصحيحة هي `(B) Chebyshev`؛ وهي حالة `Minkowski` عندما `p → ∞` وتأخذ أكبر فرق مطلق فقط.',
        whyOthersWrong: '• `Euclidean`: جذر مجموع مربعات الفروق.\n• `Manhattan`: مجموع القيم المطلقة للفروق.\n• `Hamming`: عدد الخانات المختلفة في المتجهات الثنائية أو الفئوية.'
      }
    },
    {
      num: 22,
      marks: 0.5,
      sourceRef: 'Lec 05 · Slide 8',
      questionEn: 'Which distance measure is most suitable for comparing binary or categorical vectors by mismatched positions?',
      options: {
        A: 'Hamming',
        B: 'Chebyshev',
        C: 'Cosine',
        D: 'Euclidean'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن مقياس المسافة الأنسب للمتجهات الثنائية أو الفئوية بعدّ المواضع غير المتطابقة.',
        summary: 'الإجابة الصحيحة هي `(A) Hamming`؛ لأنها تحسب عدد المواضع التي تختلف فيها القيم بين متجهين متساويي الطول.',
        whyOthersWrong: '• `Cosine`: يقيس الزاوية بين متجهين رقميين.\n• `Euclidean` و `Chebyshev`: للخصائص العددية المستمرة.'
      }
    },
    {
      num: 23,
      marks: 0.5,
      sourceRef: 'Lec 05 · Slide 10',
      questionEn: 'In KNN, choosing an excessively large k is most likely to cause:',
      options: {
        A: 'Overfitting',
        B: 'Zero training error',
        C: 'Underfitting',
        D: 'Data leakage'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن تأثير اختيار قيمة كبيرة جداً لعدد الجيران `k` في خوارزمية `KNN`.',
        summary: 'الإجابة الصحيحة هي `(C) Underfitting`؛ لأن القيمة الكبيرة جداً تُدخل جيراناً بعيدين وتطمس التفاصيل المحلية وتنعّم حدود القرار زيادة عن اللزوم.',
        whyOthersWrong: '• `Overfitting` و `Zero training error` يحدثان عند `k` صغير جداً (مثل `k = 1`).\n• `Data leakage` يحدث عند استخدام بيانات الاختبار أثناء التدريب أو الـ `fit`.'
      }
    },
    {
      num: 24,
      marks: 0.5,
      sourceRef: 'Lec 05 · Slide 20',
      questionEn: 'Why is feature scaling critical before applying KNN?',
      options: {
        A: 'To avoid zero frequencies',
        B: 'To eliminate class labels',
        C: 'To reduce training samples',
        D: 'To balance feature scales'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن أهمية توحيد مقياس الخصائص `Feature Scaling` قبل استخدام `KNN`.',
        summary: 'الإجابة الصحيحة هي `(D) To prevent scale domination`؛ لأن الخاصية ذات الأرقام الضخمة (مثل الدخل السنوي) تهيمن على المسافة الإقليدية مقارنة بخاصية صغيرة (مثل العمر).',
        whyOthersWrong: '• تجنّب الأصفار يخص `Laplace Correction` في `Naive Bayes`، وتوحيد المقياس لا يغيّر عدد العينات ولا يحذف التسميات.'
      }
    },
    {
      num: 25,
      marks: 0.5,
      sourceRef: 'Lec 05 · Slide 22',
      questionEn: 'In classification evaluation, Recall is defined as:',
      options: {
        A: 'TP / (TP + FN)',
        B: 'TP / (TP + FP)',
        C: 'TN / (TN + FP)',
        D: '(TP + TN) / Total'
      },
      optionsLatex: {
        A: '\\dfrac{TP}{TP + FN}',
        B: '\\dfrac{TP}{TP + FP}',
        C: '\\dfrac{TN}{TN + FP}',
        D: '\\dfrac{TP + TN}{\\text{Total}}'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يطلب القانون الرياضي لمقياس الاستدعاء `Recall`.',
        summary: 'الإجابة الصحيحة هي `(A) TP / (TP + FN)`؛ لأنه يقيس نسبة الحالات الإيجابية الحقيقية التي نجح المصنف في اكتشافها.',
        whyOthersWrong: '• `TP / (TP + FP)`: قانون `Precision`.\n• `TN / (TN + FP)`: قانون `Specificity`.\n• `(TP + TN) / Total`: قانون `Accuracy`.'
      }
    },
    {
      num: 26,
      marks: 0.5,
      sourceRef: 'Lec 05 · Slide 14',
      questionEn: 'In binary classification with KNN, why is an odd value of k usually preferred?',
      options: {
        A: 'To speed up training',
        B: 'To normalize distances',
        C: 'To avoid vote ties',
        D: 'To guarantee zero error'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن سبب تفضيل قيمة فردية لـ `k` (مثل `3, 5, 7`) في التصنيف الثنائي بـ `KNN`.',
        summary: 'الإجابة الصحيحة هي `(C) To avoid vote ties`؛ لأن القيمة الفردية تمنع تساوي عدد الأصوات بين الفئتين عند التصويت بالأغلبية.',
        whyOthersWrong: '• القيمة الفردية لا تسرّع التدريب ولا تطبّع المسافات ولا تضمن خطأً صفرياً.'
      }
    },
    {
      num: 27,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 11',
      questionEn: 'For a binary linear discriminant g(x) = wᵀx + b, a point x lies on the decision boundary when:',
      options: {
        A: 'g(x) > 0',
        B: 'g(x) = 0',
        C: 'g(x) < 0',
        D: 'g(x) = 1'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن قيمة الدالة التمييزية `g(x)` لنقطة تقع مباشرة على حد القرار `Decision Boundary`.',
        summary: 'الإجابة الصحيحة هي `(B) g(x) = 0`؛ حيث يفصل المستوى `wᵀx + b = 0` بين منطقة الفئة الموجبة `g(x) > 0` والسالبة `g(x) < 0`.',
        whyOthersWrong: '• `g(x) > 0`: الفئة الموجبة.\n• `g(x) < 0`: الفئة السالبة.\n• `g(x) = 1`: حدود الهامش الموجب في `SVM`.'
      }
    },
    {
      num: 28,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 22',
      questionEn: 'In the Perceptron algorithm, weights w and bias b are updated only when a sample is:',
      options: {
        A: 'Correctly classified',
        B: 'A support vector',
        C: 'Closest to origin',
        D: 'Misclassified'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يختبر شرط تحديث الأوزان والانحياز في خوارزمية `Perceptron`.',
        summary: 'الإجابة الصحيحة هي `(D) Misclassified`؛ فإذا تحقق `y · g(x) ≤ 0` نحدّث `w ← w + ηyx` و `b ← b + ηy`، أما إذا صُنّفت العينة صح فلا يحدث أي تعديل.',
        whyOthersWrong: '• العينة المصنّفة صح لا تغيّر الأوزان.\n• `Support vector` مصطلح خاص بـ `SVM`.'
      }
    },
    {
      num: 29,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 31',
      questionEn: 'In a canonical linear SVM, the geometric margin width M between the two support hyperplanes is:',
      options: {
        A: '1 / ||w||',
        B: '||w|| / 2',
        C: '2 / ||w||',
        D: '2 × ||w||'
      },
      optionsLatex: {
        A: '\\dfrac{1}{\\|w\\|}',
        B: '\\dfrac{\\|w\\|}{2}',
        C: '\\dfrac{2}{\\|w\\|}',
        D: '2\\,\\|w\\|'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يطلب قانون عرض الهامش `Margin Width` في خوارزمية `SVM` القياسية.',
        summary: 'الإجابة الصحيحة هي `(C) 2 / ||w||`؛ لذلك فإن تعظيم الهامش يكافئ تصغير `½||w||²`.',
        whyOthersWrong: '• `1 / ||w||` هي نصف عرض الهامش فقط (المسافة من حد القرار لأحد المستويين).\n• `||w|| / 2` و `2||w||` يتناسبان طردياً مع `||w||` عكس المطلوب.'
      }
    },
    {
      num: 30,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 30',
      questionEn: 'In Hard-Margin SVM, which training points directly determine the position of the optimal hyperplane?',
      options: {
        A: 'All training points',
        B: 'Outlier points',
        C: 'Class centroids',
        D: 'Support vectors'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن النقاط التي تحدد موضع المستوى الفاصل الأمثل في `SVM`.',
        summary: 'الإجابة الصحيحة هي `(D) Support vectors`؛ وهي النقاط الأقرب للحد وتقع على مستويي الهامش `yᵢ(wᵀxᵢ + b) = 1`، بينما إزالة أي نقطة غيرها لا تغيّر الحد.',
        whyOthersWrong: '• لا تعتمد `SVM` على جميع نقاط التدريب ولا على متوسطات الفئات (`centroids`).'
      }
    },
    {
      num: 31,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 38',
      questionEn: 'In Soft-Margin SVM, a training point with slack variable 0 < ξᵢ < 1 is:',
      options: {
        A: 'Inside margin, correct',
        B: 'Exactly on the boundary',
        C: 'Outside margin, correct',
        D: 'Misclassified sample'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يختبر تفسير قيم متغير التراخي `ξᵢ` في `Soft-Margin SVM`.',
        summary: 'الإجابة الصحيحة هي `(A) Inside margin, correct`؛ لأن النقطة خالفت الهامش لكنها ما زالت على الجانب الصحيح من حد القرار.',
        whyOthersWrong: '• `ξᵢ = 0`: خارج الهامش وصحيحة.\n• `ξᵢ = 1`: على حد القرار بالضبط.\n• `ξᵢ > 1` (أو `≥ 1`): مصنّفة خطأ.'
      }
    },
    {
      num: 32,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 39',
      questionEn: 'In Soft-Margin SVM, setting a very large regularization parameter C leads to:',
      options: {
        A: 'Wider margin, underfit',
        B: 'Narrow margin, overfit',
        C: 'Zero support vectors',
        D: 'Linear kernel only'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن تأثير زيادة معامل التنظيم `C` بشكل كبير جداً في `Soft-Margin SVM`.',
        summary: 'الإجابة الصحيحة هي `(B) Narrow margin, overfit`؛ لأن العقوبة العالية على الأخطاء تجبر النموذج على تضييق الهامش لعدم إخطاء أي نقطة حتى الشاذة.',
        whyOthersWrong: '• الهامش الواسع يحدث عند `C` صغير، ولا يلغي `C` متجهات الدعم ولا يقيّد نوع النواة.'
      }
    },
    {
      num: 33,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 46',
      questionEn: 'Which SVM kernel computes local similarity using exp(−γ ||xᵢ − xⱼ||²)?',
      options: {
        A: 'RBF',
        B: 'Polynomial',
        C: 'Linear',
        D: 'Sigmoid'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يطلب اسم دالة النواة `Kernel` التي صيغتها `exp(−γ ||xᵢ − xⱼ||²)`.',
        summary: 'الإجابة الصحيحة هي `(A) RBF` (دالة الأساس الشعاعي الغاوسية `Radial Basis Function`)؛ وهي الخيار الافتراضي للبيانات غير الخطية.',
        whyOthersWrong: '• `Linear`: `xᵢᵀxⱼ`.\n• `Polynomial`: `(xᵢᵀxⱼ + c)ᵈ`.\n• `Sigmoid`: `tanh(αxᵢᵀxⱼ + c)`.'
      }
    },
    {
      num: 34,
      marks: 0.5,
      sourceRef: 'Lec 06–07 · Slide 49',
      questionEn: 'Using the One-vs-Rest (OvR) strategy for K classes, how many binary SVM classifiers are trained?',
      options: {
        A: 'K − 1',
        B: 'K',
        C: 'K(K − 1) / 2',
        D: '2K'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن عدد مصنّفات `SVM` الثنائية اللازمة لتصنيف `K` فئة بطريقة `One-vs-Rest`.',
        summary: 'الإجابة الصحيحة هي `(B) K`؛ لأننا ندرّب مصنفاً ثنائياً واحداً لكل فئة مقابل باقي الفئات مجتمعة.',
        whyOthersWrong: '• `K(K − 1) / 2` هو عدد المصنفات في استراتيجية `One-vs-One (OvO)` وليس `OvR`.'
      }
    },
    {
      num: 35,
      marks: 0.5,
      sourceRef: 'Lec 08–09 · Slide 14',
      questionEn: 'In the ORL (AT&T) face dataset (40 people × 10 images), an 80/20 split yields how many test images?',
      options: {
        A: '40',
        B: '320',
        C: '100',
        D: '80'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يحسب عدد صور الاختبار في مجموعة `ORL` المكونة من `400` صورة عند التقسيم `80% / 20%`.',
        summary: 'الإجابة الصحيحة هي `(D) 80`؛ لأن `40 × 10 = 400` صورة، ونسبة `20%` منها تساوي `0.20 × 400 = 80` صورة اختبار (صورتان لكل طالب).',
        whyOthersWrong: '• `320`: عدد صور التدريب (`80%`).\n• `40`: عدد الأشخاص.\n• `100`: عدد مكونات `PCA` المختارة في المشروع.'
      }
    },
    {
      num: 36,
      marks: 0.5,
      sourceRef: 'Lec 08–09 · Slide 31',
      questionEn: 'Flattening an ORL grayscale image of size (112 × 92) produces a feature vector of length:',
      options: {
        A: '204',
        B: '400',
        C: '10304',
        D: '4096'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يطلب طول متجه الخصائص الناتج عن تسطيح صورة `ORL` رمادية أبعادها `112 × 92`.',
        summary: 'الإجابة الصحيحة هي `(C) 10304`؛ لأن عدد البكسلات الكلي يساوي `112 × 92 = 10,304` قيمة.',
        whyOthersWrong: '• `204` هو المجموع `112 + 92`.\n• `4096` يخص صورة `64 × 64`.\n• `400` هو عدد الصور الكلي في المجموعة.'
      }
    },
    {
      num: 37,
      marks: 0.5,
      sourceRef: 'Lec 08–09 · Slide 46',
      questionEn: 'To avoid data leakage when applying PCA, pca.fit_transform() must be called only on:',
      options: {
        A: 'The full dataset',
        B: 'The training set',
        C: 'The testing set',
        D: 'The class labels'
      },
      answer: 'B',
      explanationAr: {
        questionExplain: 'السؤال يختبر قاعدة منع تسريب البيانات `Data Leakage` عند استخدام `PCA` مع تقسيم التدريب والاختبار.',
        summary: 'الإجابة الصحيحة هي `(B) The training set`؛ ثم نطبّق `pca.transform(X_test)` فقط دون إعادة تدريب `PCA` على بيانات الاختبار.',
        whyOthersWrong: '• استدعاء `fit_transform` على كل البيانات أو على الاختبار يسرّب معلومات الاختبار إلى النموذج.'
      }
    },
    {
      num: 38,
      marks: 0.5,
      sourceRef: 'Lec 08–09 · Slide 56',
      questionEn: 'In OpenCV Haar Cascade, detectMultiScale() returns each detected face as:',
      options: {
        A: '(x1, y1, x2, y2)',
        B: '(row, col, depth)',
        C: '(x, y, w, h)',
        D: '(label, score)'
      },
      answer: 'C',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن صيغة الإحداثيات التي تُرجعها دالة `detectMultiScale` لكل وجه مكتشف.',
        summary: 'الإجابة الصحيحة هي `(C) (x, y, w, h)`؛ حيث `(x, y)` الزاوية العلوية اليسرى، و `w` العرض، و `h` الارتفاع.',
        whyOthersWrong: '• النقطة السفلية اليمنى تُحسب بـ `(x + w, y + h)` عند الرسم بـ `cv2.rectangle` وليست المخرج المباشر للدالة.'
      }
    },
    {
      num: 39,
      marks: 0.5,
      sourceRef: 'Lec 08–09 · Slide 57',
      questionEn: 'Haar Cascade detects 4 faces out of 5 students in a classroom photo. This means:',
      options: {
        A: '4 faces were located',
        B: '4 students were identified',
        C: '4 attendance logs were saved',
        D: '1 student is unregistered'
      },
      answer: 'A',
      explanationAr: {
        questionExplain: 'السؤال يفرّق بين مرحلة كشف الوجه `Face Detection` ومرحلة التعرف على الهوية `Face Recognition`.',
        summary: 'الإجابة الصحيحة هي `(A) 4 face regions were located`؛ لأن `Haar Cascade` يحدد مواقع الوجوه فقط ولا يتعرف على هوية أصحابها.',
        whyOthersWrong: '• التعرف على الهوية وتسجيل الحضور يأتيان لاحقاً في مرحلة التصنيف بعد القص و `PCA`.'
      }
    },
    {
      num: 40,
      marks: 0.5,
      sourceRef: 'Lec 08–09 · Slide 88',
      questionEn: 'How should an attendance SVM system handle an unregistered person who is not among the 40 students?',
      options: {
        A: 'Increase regularization C',
        B: 'Switch classifier to K = 1',
        C: 'Reduce PCA components to 10',
        D: 'Use a reject threshold'
      },
      answer: 'D',
      explanationAr: {
        questionExplain: 'السؤال يسأل عن الحل العملي لمشكلة أن `SVM` التقليدي يُجبر على إسناد أي وجه غريب لأحد الطلاب الـ `40` المسجلين.',
        summary: 'الإجابة الصحيحة هي `(D) Use a reject threshold`؛ عبر فحص عتبة الثقة أو المسافة فإذا كانت أقل من العتبة يُصنّف الوجه كـ `Unknown / Reject`.',
        whyOthersWrong: '• تغيير `C` أو `PCA` أو `K = 1` لا يمنع المصنّف المغلق من إرجاع أحد أسماء الطلاب المسجلين.'
      }
    }
  ],

  /* ==========================================================================
     SECTION 2: ALL 20 CURRICULUM MATH PROBLEMS (20 Marks · 1 Mark Each)
     Covers 100% of every mathematical problem type across Lectures 1–9 + Sheet
     Each problem displays its exact Lecture & Slide number in Section 2 ONLY
     ========================================================================== */
  problems: [
    {
      id: 'P1',
      num: 1,
      marks: 1,
      sourceRef: 'Lec 01 · Slides 16–18',
      sourceRefAr: 'المحاضرة 1 · سلايد 16–18',
      shortLabelAr: 'حجم العينة (مجتمع محدود)',
      titleEn: 'Problem 1: Finite-Population-Adjusted Sample Size',
      titleAr: 'المسألة 1: حساب حجم العينة المعدَّل لمجتمع محدود',
      promptEn: 'A university has a population of N = 1,000 students. Estimate the required sample size at a 95% confidence level (Z = 1.96), expected proportion p = 0.5, and margin of error e = 0.05 using Cochran’s formula and finite-population adjustment. Round UP to a whole number of students.',
      formulaHintLatex: 'n_0 = \\frac{Z^2 p(1-p)}{e^2}, \\qquad n = \\frac{N n_0}{N + n_0 - 1}',
      inputLabelAr: 'اكتب حجم العينة النهائي (عدد صحيح بعد التقريب للأعلى):',
      placeholderEn: 'e.g. 278',
      unitHintAr: 'طالب',
      grader: {
        type: 'number',
        exact: 278,
        tolerance: 0.6,
        acceptedTexts: ['278', '277.74', '277.7', '277.66', '278 students']
      },
      correctDisplayEn: '278 students (n₀ = 384.16, n = 277.74 → 278)',
      notebookSolution: {
        formulaLatex: 'n_0 = \\frac{(1.96)^2 \\times 0.5(0.5)}{(0.05)^2} = 384.16, \\quad n = \\frac{1000 \\times 384.16}{1000 + 384.16 - 1} = \\frac{384160}{1383.16} \\approx 277.74 \\Rightarrow 278',
        stepsEn: [
          '1) Given: N = 1000, Z = 1.96, p = 0.5, 1 − p = 0.5, e = 0.05.',
          '2) Initial sample size: n₀ = (1.96² × 0.5 × 0.5) / 0.05² = 0.9604 / 0.0025 = 384.16.',
          '3) Finite population adjustment: n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384,160 / 1383.16 ≈ 277.74.',
          '4) Round UP to whole students: n = ⌈277.74⌉ = 278 students.'
        ],
        explainAr: 'نحسب أولاً حجم العينة المبدئي `n₀ = 384.16` من قانون كوكران، ثم نعوّض مباشرة بقيمته العشرية الدقيقة في معادلة المجتمع المحدود `N = 1000` فينتج `277.74` ونقرّبه للأعلى ليصبح `278` طالباً لضمان ألا يتجاوز هامش الخطأ `5%`.'
      }
    },
    {
      id: 'P2',
      num: 2,
      marks: 1,
      sourceRef: 'Lec 02 · Slides 4–5',
      sourceRefAr: 'المحاضرة 2 · سلايد 4–5',
      shortLabelAr: 'التجميع التقسيمي WCSS',
      titleEn: 'Problem 2: Partitional Clustering Centroid & WCSS',
      titleAr: 'المسألة 2: حساب مركز المجموعة ومجموع المربعات الداخلي WCSS',
      promptEn: 'A cluster contains three 2D points: A = (1, 2), B = (3, 2), and C = (2, 5). Compute the cluster centroid μ and calculate the Within-Cluster Sum of Squares (WCSS = Σ ||xᵢ − μ||²).',
      formulaHintLatex: '\\mu = \\frac{1}{m}\\sum_{i=1}^{m} x_i, \\qquad \\text{WCSS} = \\sum_{i=1}^{m} \\|x_i - \\mu\\|^2',
      inputLabelAr: 'اكتب قيمة WCSS النهائية:',
      placeholderEn: 'e.g. 8',
      grader: {
        type: 'number',
        exact: 8,
        tolerance: 0.01,
        acceptedTexts: ['8', '8.0']
      },
      correctDisplayEn: '8  (centroid μ = (2, 3), WCSS = 2 + 2 + 4 = 8)',
      notebookSolution: {
        formulaLatex: '\\mu = \\left(\\frac{1+3+2}{3}, \\frac{2+2+5}{3}\\right) = (2, 3), \\quad \\text{WCSS} = 2 + 2 + 4 = 8',
        stepsEn: [
          '1) Centroid μ = ((1 + 3 + 2)/3, (2 + 2 + 5)/3) = (2, 3).',
          '2) ||A − μ||² = (1 − 2)² + (2 − 3)² = 1 + 1 = 2.',
          '3) ||B − μ||² = (3 − 2)² + (2 − 3)² = 1 + 1 = 2.',
          '4) ||C − μ||² = (2 − 2)² + (5 − 3)² = 0 + 4 = 4.',
          '5) WCSS = 2 + 2 + 4 = 8.'
        ],
        explainAr: 'في التجميع التقسيمي نحسب أولاً مركز المجموعة `μ = (2, 3)` بمتوسط الإحداثيات، ثم نجمع مربعات المسافات الإقليدية من كل نقطة إلى المركز: `2 + 2 + 4 = 8`.'
      }
    },
    {
      id: 'P3',
      num: 3,
      marks: 1,
      sourceRef: 'Lec 03 · Slide 9',
      sourceRefAr: 'المحاضرة 3 · سلايد 9',
      shortLabelAr: 'قاعدة الجمع للاحتمالات',
      titleEn: 'Problem 3: Addition Rule for Overlapping Events',
      titleAr: 'المسألة 3: قاعدة الجمع للأحداث المتداخلة (AI و IoT)',
      promptEn: 'In a class of 100 students, 60 study AI, 50 study IoT, and 20 study both AI and IoT. Using the Addition Rule, calculate the probability P(AI ∪ IoT) that a randomly selected student studies AI or IoT.',
      inputLabelAr: 'اكتب قيمة P(AI ∪ IoT) (رقم عشري أو كسر أو نسبة مئوية):',
      placeholderEn: 'e.g. 0.9 or 90%',
      grader: {
        type: 'number',
        exact: 0.9,
        tolerance: 0.01,
        acceptPercent: true,
        acceptedTexts: ['0.9', '0.90', '9/10', '90/100', '90%']
      },
      correctDisplayEn: '0.90  (90/100 = 90%)',
      notebookSolution: {
        formulaLatex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.60 + 0.50 - 0.20 = 0.90',
        stepsEn: [
          '1) P(AI) = 60/100 = 0.60,  P(IoT) = 50/100 = 0.50,  P(AI ∩ IoT) = 20/100 = 0.20.',
          '2) P(AI ∪ IoT) = 0.60 + 0.50 − 0.20 = 0.90 (90%).'
        ],
        explainAr: 'لأن الحدثين متداخلان نطبق قاعدة الجمع ونطرح التقاطع مرة واحدة لمنع التكرار: `0.60 + 0.50 − 0.20 = 0.90`.'
      }
    },
    {
      id: 'P4',
      num: 4,
      marks: 1,
      sourceRef: 'Lec 03 · Slides 12–15',
      sourceRefAr: 'المحاضرة 3 · سلايد 12–15',
      shortLabelAr: 'الاحتمال الشرطي من الجدول',
      titleEn: 'Problem 4: Conditional Probability from a 100-Patient Table',
      titleAr: 'المسألة 4: الاحتمال الشرطي من جدول 100 مريض',
      promptEn: 'In a hospital study of 100 patients: 30 have both Disease and Fever, 10 have Disease without Fever, 20 have Fever without Disease, and 40 have neither. Calculate the conditional probability P(Fever | Disease).',
      table: {
        headers: ['', 'Fever', 'No Fever', 'Total'],
        rows: [
          ['Disease', '30', '10', '40'],
          ['No Disease', '20', '40', '60'],
          ['Total', '50', '50', '100']
        ]
      },
      inputLabelAr: 'اكتب قيمة P(Fever | Disease) (رقم عشري أو كسر أو نسبة مئوية):',
      placeholderEn: 'e.g. 0.75 or 3/4',
      grader: {
        type: 'number',
        exact: 0.75,
        tolerance: 0.01,
        acceptPercent: true,
        acceptedTexts: ['0.75', '3/4', '30/40', '75%']
      },
      correctDisplayEn: '0.75  (30/40 = 3/4 = 75%)',
      notebookSolution: {
        formulaLatex: 'P(\\text{Fever} \\mid \\text{Disease}) = \\frac{P(\\text{Disease} \\cap \\text{Fever})}{P(\\text{Disease})} = \\frac{30/100}{40/100} = \\frac{30}{40} = 0.75',
        stepsEn: [
          '1) Total patients with Disease = 30 + 10 = 40 → P(Disease) = 40/100 = 0.40.',
          '2) Patients with both Disease and Fever = 30 → P(Disease ∩ Fever) = 30/100 = 0.30.',
          '3) P(Fever | Disease) = 0.30 / 0.40 = 30 / 40 = 0.75 (75%).'
        ],
        explainAr: 'المطلوب هو احتمال وجود الحمّى **بشرط** وجود المرض، لذلك نقسم عدد المرضى الذين لديهم الاثنين معاً (`30`) على إجمالي صف المرضى (`40`) وليس عمود الحمّى (`50`) فينتج `30/40 = 0.75`.'
      }
    },
    {
      id: 'P5',
      num: 5,
      marks: 1,
      sourceRef: 'Lec 03 · Slides 17–18',
      sourceRefAr: 'المحاضرة 3 · سلايد 17–18',
      shortLabelAr: 'نظرية بايز والاحتمال الكلي',
      titleEn: 'Problem 5: Bayes’ Theorem & Total Probability (Cat vs. Dog)',
      titleAr: 'المسألة 5: نظرية بايز والاحتمال الكلي (تصنيف قط أم كلب)',
      promptEn: 'An image belongs to Cat (C₁) or Dog (C₂) with priors P(Cat) = 0.4 and P(Dog) = 0.6. For feature X = "pointed ears", the likelihoods are P(X | Cat) = 0.8 and P(X | Dog) = 0.3. Using Bayes’ theorem, calculate the posterior probability P(Cat | X).',
      inputLabelAr: 'اكتب قيمة الاحتمال البعدي P(Cat | X):',
      placeholderEn: 'e.g. 0.64',
      grader: {
        type: 'number',
        exact: 0.64,
        tolerance: 0.01,
        acceptPercent: true,
        acceptedTexts: ['0.64', '64%', '16/25', '32/50']
      },
      correctDisplayEn: '0.64  (64% → Classify as Cat)',
      notebookSolution: {
        formulaLatex: 'P(X) = 0.8(0.4) + 0.3(0.6) = 0.32 + 0.18 = 0.50, \\quad P(\\text{Cat} \\mid X) = \\frac{0.32}{0.50} = 0.64',
        stepsEn: [
          '1) Total Probability (Evidence): P(X) = P(X|Cat)P(Cat) + P(X|Dog)P(Dog) = (0.8)(0.4) + (0.3)(0.6) = 0.32 + 0.18 = 0.50.',
          '2) Posterior for Cat: P(Cat | X) = (0.8 × 0.4) / 0.50 = 0.32 / 0.50 = 0.64.',
          '3) Posterior for Dog: P(Dog | X) = 0.18 / 0.50 = 0.36 → Since 0.64 > 0.36, predicted class is Cat.'
        ],
        explainAr: 'أولاً نحسب الاحتمال الكلي `P(X)` بجمع بسطي الفئتين: `0.32 + 0.18 = 0.50`. ثم نقسم بسط فئة القط `0.32` على المقام الكلي `0.50` فيكون الناتج الدقيق `0.64` (أي `64%`).'
      }
    },
    {
      id: 'P6',
      num: 6,
      marks: 1,
      sourceRef: 'Lec 04 · Slides 8–13 & 20–21',
      sourceRefAr: 'المحاضرة 4 · سلايد 8–13 و 20–21',
      shortLabelAr: 'بايز الساذج متعدد الخصائص',
      titleEn: 'Problem 6: Naive Bayes Multi-Feature Class Score',
      titleAr: 'المسألة 6: حساب نتيجة تصنيف بايز الساذج لعينة متعددة الخصائص',
      promptEn: 'In a Play Tennis Naive Bayes model for class Play = Yes, the class prior is P(Yes) = 0.6, and the conditional likelihoods for query X = (Sunny, Cool) are P(Sunny | Yes) = 0.5 and P(Cool | Yes) = 0.4. Calculate the unnormalized Naive Bayes score P(Yes) × P(Sunny | Yes) × P(Cool | Yes).',
      inputLabelAr: 'اكتب النتيجة غير المطبَّعة Score(Yes):',
      placeholderEn: 'e.g. 0.12',
      grader: {
        type: 'number',
        exact: 0.12,
        tolerance: 0.005,
        acceptPercent: true,
        acceptedTexts: ['0.12', '12%', '3/25']
      },
      correctDisplayEn: '0.12  (0.6 × 0.5 × 0.4 = 0.12)',
      notebookSolution: {
        formulaLatex: '\\text{Score}(\\text{Yes}) = P(\\text{Yes}) \\cdot P(\\text{Sunny} \\mid \\text{Yes}) \\cdot P(\\text{Cool} \\mid \\text{Yes}) = 0.6 \\times 0.5 \\times 0.4 = 0.12',
        stepsEn: [
          '1) Under conditional independence: P(X | Yes) = P(Sunny | Yes) × P(Cool | Yes) = 0.5 × 0.4 = 0.20.',
          '2) Multiply by class prior: Score(Yes) = 0.6 × 0.20 = 0.12.'
        ],
        explainAr: 'في مصنّف `Naive Bayes` نفترض استقلال الخصائص شرطياً فنضرب الاحتمال القبلي في احتمالات جميع الخصائص مباشرة: `0.6 × 0.5 × 0.4 = 0.12`.'
      }
    },
    {
      id: 'P7',
      num: 7,
      marks: 1,
      sourceRef: 'Lec 04 · Slides 14 & 22–24',
      sourceRefAr: 'المحاضرة 4 · سلايد 14 و 22–24',
      shortLabelAr: 'تصحيح لابلاس في Naive Bayes',
      titleEn: 'Problem 7: Naive Bayes with Laplace Correction',
      titleAr: 'المسألة 7: مصنّف بايز الساذج مع تصحيح لابلاس',
      promptEn: 'In a 10-day dataset (6 Play = Yes, 4 Play = No), the categorical feature Outlook has K = 3 possible values (Sunny, Overcast, Rainy). In class Play = No, Outlook = Overcast occurs 0 times. Calculate the Laplace-corrected conditional probability P(Overcast | No).',
      inputLabelAr: 'اكتب قيمة P(Overcast | No) بعد تطبيق لابلاس (كسر أو عشري لـ 3 أرقام):',
      placeholderEn: 'e.g. 1/7 or 0.143',
      grader: {
        type: 'number',
        exact: 1 / 7,
        tolerance: 0.006,
        acceptPercent: true,
        acceptedTexts: ['1/7', '0.14', '0.143', '0.1429', '14.3%']
      },
      correctDisplayEn: '1/7 ≈ 0.143',
      notebookSolution: {
        formulaLatex: 'P(\\text{Overcast} \\mid \\text{No}) = \\frac{\\text{Count}(\\text{Overcast}, \\text{No}) + 1}{\\text{Count}(\\text{No}) + K} = \\frac{0 + 1}{4 + 3} = \\frac{1}{7} \\approx 0.1429',
        stepsEn: [
          '1) Given: Count(Overcast, No) = 0, Count(No) = 4, and K = 3 possible values for Outlook.',
          '2) Apply Laplace correction: (0 + 1) / (4 + 3) = 1 / 7 ≈ 0.1429 (≈ 0.143).'
        ],
        explainAr: 'قانون تصحيح لابلاس يضيف `+1` في البسط ويضيف `K` (عدد القيم الممكنة للخاصية وهو `3`) في المقام: `(0 + 1) / (4 + 3) = 1/7 ≈ 0.143` وبذلك نتفادى الاحتمال الصفري.'
      }
    },
    {
      id: 'P8',
      num: 8,
      marks: 1,
      sourceRef: 'Lec 04 · Slides 25–27',
      sourceRefAr: 'المحاضرة 4 · سلايد 25–27',
      shortLabelAr: 'كثافة التوزيع الغاوسي Gaussian PDF',
      titleEn: 'Problem 8: Gaussian Naive Bayes Probability Density',
      titleAr: 'المسألة 8: حساب دالة الكثافة الغاوسية لخاصية عددية',
      promptEn: 'In Gaussian Naive Bayes for height classification, Class A has mean μ = 175 cm and standard deviation σ = 5 cm. Calculate the Gaussian probability density f(x = 180 | Class A). (Note: √(2π) ≈ 2.5066 and e⁻⁰·⁵ ≈ 0.6065).',
      formulaHintLatex: 'f(x \\mid C) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\!\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)',
      inputLabelAr: 'اكتب قيمة f(180 | Class A) (مقربة لـ 3 أو 4 أرقام عشرية):',
      placeholderEn: 'e.g. 0.0484',
      grader: {
        type: 'number',
        exact: 0.048394,
        tolerance: 0.0025,
        acceptedTexts: ['0.048', '0.0484', '0.04839', '0.0483']
      },
      correctDisplayEn: '0.0484  (≈ 0.048)',
      notebookSolution: {
        formulaLatex: 'f(180 \\mid A) = \\frac{1}{5 \\times 2.5066} \\cdot e^{-\\frac{(180-175)^2}{2(5)^2}} = \\frac{1}{12.533} \\cdot e^{-0.5} = 0.07979 \\times 0.6065 \\approx 0.0484',
        stepsEn: [
          '1) Exponent: −(180 − 175)² / (2 × 5²) = −25 / 50 = −0.5 → e⁻⁰·⁵ ≈ 0.6065.',
          '2) Coefficient: 1 / (5 × 2.5066) = 1 / 12.533 ≈ 0.07979.',
          '3) Density: f(180 | Class A) = 0.07979 × 0.6065 ≈ 0.0484.'
        ],
        explainAr: 'نعوّض مباشرة في قانون الكثافة الغاوسية: أولاً الأس يساوي `−(5²)/(2×25) = −0.5`، ثم نضرب `e⁻⁰·⁵ = 0.6065` في `1 / (5 × 2.5066) = 0.07979` فينتج `0.0484`.'
      }
    },
    {
      id: 'P9',
      num: 9,
      marks: 1,
      sourceRef: 'Lec 05 · Slides 16–19',
      sourceRefAr: 'المحاضرة 5 · سلايد 16–19',
      shortLabelAr: 'تصنيف KNN بالمسافة الإقليدية',
      titleEn: 'Problem 9: KNN Classification Using Euclidean Distance (k = 3)',
      titleAr: 'المسألة 9: تصنيف نقطة جديدة بخوارزمية KNN عند k = 3',
      promptEn: 'Using Euclidean distance with k = 3 and majority voting, classify the query point Q = (2, 2) from the 5 labeled samples below. Write the predicted class label (Blue or Red).',
      table: {
        headers: ['Sample', 'X', 'Y', 'Class'],
        rows: [
          ['A', '5', '6', 'Red'],
          ['B', '2', '5', 'Blue'],
          ['C', '4', '2', 'Blue'],
          ['D', '1', '2', 'Red'],
          ['E', '6', '5', 'Red']
        ]
      },
      inputLabelAr: 'اكتب الفئة المتوقعة للنقطة Q (Blue أو Red):',
      placeholderEn: 'Blue or Red',
      grader: {
        type: 'text',
        acceptedTexts: ['blue', 'class blue', 'ازرق', 'أزرق']
      },
      correctDisplayEn: 'Blue  (Top 3 neighbors: D=1 Red, C=2 Blue, B=3 Blue → 2 Blue vs 1 Red)',
      notebookSolution: {
        formulaLatex: 'd(Q, P) = \\sqrt{(x - 2)^2 + (y - 2)^2}',
        stepsEn: [
          '1) d(Q, D) = √[(1−2)² + (2−2)²] = 1.0  (Red)',
          '2) d(Q, C) = √[(4−2)² + (2−2)²] = 2.0  (Blue)',
          '3) d(Q, B) = √[(2−2)² + (5−2)²] = 3.0  (Blue)',
          '4) d(Q, A) = √[(5−2)² + (6−2)²] = 5.0  (Red)',
          '5) d(Q, E) = √[(6−2)² + (5−2)²] = 5.0  (Red)',
          '6) Top k = 3 nearest neighbors: D (Red), C (Blue), B (Blue) → Majority vote: 2 Blue vs. 1 Red ⇒ Predicted class = Blue.'
        ],
        explainAr: 'بعد حساب المسافة الإقليدية لكل نقطة من `Q = (2, 2)` نرتّبها تصاعدياً: أقرب 3 نقاط هي `D = 1 (Red)` ثم `C = 2 (Blue)` ثم `B = 3 (Blue)`. بالتصويت بالأغلبية يفوز `Blue` بنتيجة `2` مقابل `1`.'
      }
    },
    {
      id: 'P10',
      num: 10,
      marks: 1,
      sourceRef: 'Lec 05 · Slide 8',
      sourceRefAr: 'المحاضرة 5 · سلايد 8',
      shortLabelAr: 'مسافة مانهاتن Manhattan L1',
      titleEn: 'Problem 10: Manhattan Distance Calculation',
      titleAr: 'المسألة 10: حساب مسافة مانهاتن بين متجهين',
      promptEn: 'Given two 3D feature vectors P = (2, 7, 1) and Q = (6, 4, 5), calculate the Manhattan distance d₁(P, Q).',
      inputLabelAr: 'اكتب قيمة مسافة مانهاتن d₁(P, Q):',
      placeholderEn: 'e.g. 11',
      grader: {
        type: 'number',
        exact: 11,
        tolerance: 0.01,
        acceptedTexts: ['11', '11.0']
      },
      correctDisplayEn: '11',
      notebookSolution: {
        formulaLatex: 'd_1(P, Q) = \\sum_{j=1}^{3} |p_j - q_j| = |2 - 6| + |7 - 4| + |1 - 5| = 4 + 3 + 4 = 11',
        stepsEn: [
          '1) |2 − 6| = 4',
          '2) |7 − 4| = 3',
          '3) |1 − 5| = 4',
          '4) d₁(P, Q) = 4 + 3 + 4 = 11.'
        ],
        explainAr: 'مسافة مانهاتن تجمع القيم المطلقة للفروق عبر كل الإحداثيات دون تربيع أو جذر: `|2−6| + |7−4| + |1−5| = 4 + 3 + 4 = 11`.'
      }
    },
    {
      id: 'P11',
      num: 11,
      marks: 1,
      sourceRef: 'Lec 05 · Slide 20',
      sourceRefAr: 'المحاضرة 5 · سلايد 20',
      shortLabelAr: 'توحيد المقياس Z-Score',
      titleEn: 'Problem 11: Feature Scaling (Z-Score Standardization)',
      titleAr: 'المسألة 11: توحيد مقياس الخصائص بطريقة Z-Score قبل KNN',
      promptEn: 'Before applying KNN, the Age feature has mean μ = 40 and standard deviation σ = 10. Calculate the Z-score standardized value z = (x − μ) / σ for a person with Age x = 55.',
      formulaHintLatex: 'z = \\frac{x - \\mu}{\\sigma}',
      inputLabelAr: 'اكتب قيمة Z-Score للخاصية:',
      placeholderEn: 'e.g. 1.5',
      grader: {
        type: 'number',
        exact: 1.5,
        tolerance: 0.01,
        acceptedTexts: ['1.5', '+1.5', '3/2']
      },
      correctDisplayEn: '1.5  ((55 − 40) / 10 = 1.5)',
      notebookSolution: {
        formulaLatex: 'z = \\frac{55 - 40}{10} = \\frac{15}{10} = 1.5',
        stepsEn: [
          '1) Subtract mean: x − μ = 55 − 40 = 15.',
          '2) Divide by standard deviation: z = 15 / 10 = 1.5.'
        ],
        explainAr: 'في تقييس `Z-Score` نطرح المتوسط ثم نقسم على الانحراف المعياري `(55 − 40) / 10 = 1.5` لمنع هيمنة الخصائص ذات القيم الكبيرة (مثل الدخل) على المسافات في `KNN`.'
      }
    },
    {
      id: 'P12',
      num: 12,
      marks: 1,
      sourceRef: 'Lec 05 · Slides 22–23',
      sourceRefAr: 'المحاضرة 5 · سلايد 22–23',
      shortLabelAr: 'مصفوفة الالتباس و F1-Score',
      titleEn: 'Problem 12: Confusion Matrix & F1-Score Evaluation',
      titleAr: 'المسألة 12: حساب مقياس F1-Score من مصفوفة الالتباس',
      promptEn: 'A binary classifier produces TP = 30, FP = 10, FN = 30, and TN = 30. Calculate Precision, Recall, and write the final F1-Score.',
      inputLabelAr: 'اكتب قيمة F1-Score النهائية:',
      placeholderEn: 'e.g. 0.6',
      grader: {
        type: 'number',
        exact: 0.6,
        tolerance: 0.01,
        acceptPercent: true,
        acceptedTexts: ['0.6', '0.60', '3/5', '60%']
      },
      correctDisplayEn: '0.60  (Precision = 0.75, Recall = 0.50 → F1 = 0.60)',
      notebookSolution: {
        formulaLatex: '\\text{Precision} = \\frac{30}{30+10} = 0.75, \\quad \\text{Recall} = \\frac{30}{30+30} = 0.50, \\quad F_1 = \\frac{2(0.75)(0.50)}{0.75 + 0.50} = \\frac{0.75}{1.25} = 0.60',
        stepsEn: [
          '1) Precision = TP / (TP + FP) = 30 / (30 + 10) = 30 / 40 = 0.75.',
          '2) Recall = TP / (TP + FN) = 30 / (30 + 30) = 30 / 60 = 0.50.',
          '3) F1-Score = 2 × (0.75 × 0.50) / (0.75 + 0.50) = 0.75 / 1.25 = 0.60.'
        ],
        explainAr: 'نحسب أولاً `Precision = 30/40 = 0.75` و `Recall = 30/60 = 0.50` ثم نعوّض في المتوسط التوافقي `F1 = 2(0.75×0.50)/(0.75+0.50) = 0.75/1.25 = 0.60`.'
      }
    },
    {
      id: 'P13',
      num: 13,
      marks: 1,
      sourceRef: 'Lec 06–07 · Slides 8–14',
      sourceRefAr: 'المحاضرة 6–7 · سلايد 8–14',
      shortLabelAr: 'الدالة التمييزية الخطية g(x)',
      titleEn: 'Problem 13: Linear Discriminant Function Evaluation',
      titleAr: 'المسألة 13: حساب قيمة الدالة التمييزية الخطية وتصنيف نقطة',
      promptEn: 'A binary linear classifier uses the discriminant function g(x) = 2x₁ + x₂ − 5. Calculate the discriminant score g(x) for the point x = (3, 2).',
      inputLabelAr: 'اكتب قيمة g(3, 2):',
      placeholderEn: 'e.g. 3',
      grader: {
        type: 'number',
        exact: 3,
        tolerance: 0.01,
        acceptedTexts: ['3', '+3', '3.0']
      },
      correctDisplayEn: '3  (g(3, 2) = 3 > 0 → Class +1)',
      notebookSolution: {
        formulaLatex: 'g(3, 2) = 2(3) + 2 - 5 = 6 + 2 - 5 = 3 > 0 \\implies \\text{Class } +1',
        stepsEn: [
          '1) Substitute x₁ = 3 and x₂ = 2 into g(x) = 2x₁ + x₂ − 5.',
          '2) g(3, 2) = 6 + 2 − 5 = 3.',
          '3) Since g(x) > 0, the point belongs to Class +1.'
        ],
        explainAr: 'نعوّض مباشرة بالإحداثيين `x₁ = 3` و `x₂ = 2` داخل `g(x) = 2x₁ + x₂ − 5` فيكون الناتج `3` (موجب ← تنتمي النقطة للفئة `+1`).'
      }
    },
    {
      id: 'P14',
      num: 14,
      marks: 1,
      sourceRef: 'Lec 06–07 · Slides 17–20',
      sourceRefAr: 'المحاضرة 6–7 · سلايد 17–20',
      shortLabelAr: 'تحديث أوزان Perceptron',
      titleEn: 'Problem 14: Perceptron Weight/Bias Update & Verification',
      titleAr: 'المسألة 14: تحديث أوزان وانحياز Perceptron والتحقق من النتيجة',
      promptEn: 'A Perceptron starts with w = [1, −1], b = 0, and learning rate η = 1. For a training sample x = (2, 3) with true label y = +1: evaluate g(x), perform one Perceptron update to find w_new and b_new, and calculate the updated discriminant score g_new(x).',
      inputLabelAr: 'اكتب قيمة النتيجة المحدَّثة g_new(x) بعد التحديث:',
      placeholderEn: 'e.g. 13',
      grader: {
        type: 'number',
        exact: 13,
        tolerance: 0.01,
        acceptedTexts: ['13', '+13', '13.0']
      },
      correctDisplayEn: '13  (w_new = [3, 2], b_new = 1 → g_new(2, 3) = 13 > 0)',
      notebookSolution: {
        formulaLatex: 'g(x) = 1(2) - 1(3) + 0 = -1 < 0 \\;(\\text{Error}) \\implies w_{\\text{new}} = [3, 2],\\; b_{\\text{new}} = 1 \\implies g_{\\text{new}}(x) = 3(2) + 2(3) + 1 = 13',
        stepsEn: [
          '1) Initial score: g(x) = 1(2) + (−1)(3) + 0 = −1 < 0 → predicted −1, true y = +1 (Misclassified!).',
          '2) Weight update: w_new = w + η·y·x = [1, −1] + 1(+1)[2, 3] = [3, 2].',
          '3) Bias update: b_new = b + η·y = 0 + 1(+1) = 1.',
          '4) Updated score: g_new(x) = 3(2) + 2(3) + 1 = 6 + 6 + 1 = 13 (> 0, now correctly classified as +1).'
        ],
        explainAr: 'بما أن النتيجة الأولى `g(x) = −1` مخالفة للإشارة الحقيقية `y = +1` نحدّث الأوزان `w_new = [3, 2]` والانحياز `b_new = 1`، وعند التعويض بالنقطة `(2, 3)` مرة أخرى تصبح النتيجة `3(2) + 2(3) + 1 = 13`.'
      }
    },
    {
      id: 'P15',
      num: 15,
      marks: 1,
      sourceRef: 'Lec 06–07 · Slides 31 & 33',
      sourceRefAr: 'المحاضرة 6–7 · سلايد 31 و 33',
      shortLabelAr: 'عرض هامش SVM',
      titleEn: 'Problem 15: Linear SVM Margin Width Calculation',
      titleAr: 'المسألة 15: حساب عرض الهامش M لمصنّف SVM خطي',
      promptEn: 'A canonical linear SVM has decision boundary 3x₁ + 4x₂ − 10 = 0 (so w = [3, 4]). Calculate the geometric margin width M = 2 / ||w||.',
      inputLabelAr: 'اكتب قيمة عرض الهامش M:',
      placeholderEn: 'e.g. 0.4 or 2/5',
      grader: {
        type: 'number',
        exact: 0.4,
        tolerance: 0.01,
        acceptedTexts: ['0.4', '0.40', '2/5']
      },
      correctDisplayEn: '0.4  (2/5)',
      notebookSolution: {
        formulaLatex: '\\|w\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5, \\qquad M = \\frac{2}{\\|w\\|} = \\frac{2}{5} = 0.4',
        stepsEn: [
          '1) Weight vector w = [3, 4].',
          '2) Euclidean norm: ||w|| = √(3² + 4²) = √(9 + 16) = √25 = 5.',
          '3) Margin width: M = 2 / ||w|| = 2 / 5 = 0.4.'
        ],
        explainAr: 'نستخرج متجه الأوزان `w = [3, 4]` من معاملات `x₁` و `x₂` ثم نحسب معياره `||w|| = √(9+16) = 5` وأخيراً نقسم `2 / 5 = 0.4`.'
      }
    },
    {
      id: 'P16',
      num: 16,
      marks: 1,
      sourceRef: 'Lec 06–07 · Slides 34–36 & 62',
      sourceRefAr: 'المحاضرة 6–7 · سلايد 34–36 و 62',
      shortLabelAr: 'تحديد متجهات الدعم Support Vectors',
      titleEn: 'Problem 16: Identifying SVM Support Vectors',
      titleAr: 'المسألة 16: تحديد عدد متجهات الدعم Support Vectors في SVM',
      promptEn: 'A canonical linear SVM has g(x) = x₁ + x₂ − 3. Given three positive training points (y = +1): P₁ = (2, 2), P₂ = (3, 1), and P₃ = (4, 3). Evaluate yᵢ(wᵀxᵢ + b) for each point and write HOW MANY of these 3 points are Support Vectors (satisfy yᵢ(wᵀxᵢ + b) = 1).',
      inputLabelAr: 'اكتب عدد متجهات الدعم من بين النقاط الثلاث:',
      placeholderEn: 'e.g. 2',
      unitHintAr: 'نقطة',
      grader: {
        type: 'number',
        exact: 2,
        tolerance: 0.01,
        acceptedTexts: ['2', '2 points', 'p1 and p2', 'p1, p2']
      },
      correctDisplayEn: '2  (P₁ = (2, 2) and P₂ = (3, 1) give 1; P₃ gives 4 > 1)',
      notebookSolution: {
        formulaLatex: 'P_1: (+1)(2+2-3)=1\\;(\\text{SV}), \\quad P_2: (+1)(3+1-3)=1\\;(\\text{SV}), \\quad P_3: (+1)(4+3-3)=4>1\\;(\\text{Not SV})',
        stepsEn: [
          '1) P₁ = (2, 2): y₁·g(P₁) = (+1)(2 + 2 − 3) = 1  → Support Vector.',
          '2) P₂ = (3, 1): y₂·g(P₂) = (+1)(3 + 1 − 3) = 1  → Support Vector.',
          '3) P₃ = (4, 3): y₃·g(P₃) = (+1)(4 + 3 − 3) = 4 > 1 → Not a Support Vector.',
          '4) Total Support Vectors = 2.'
        ],
        explainAr: 'متجهات الدعم في `SVM` هي النقاط التي تحقق المساواة `yᵢ(wᵀxᵢ + b) = 1` بالضبط. بتعويض النقاط الثلاث نجد أن `P₁` و `P₂` يعطيان `1` بينما `P₃` يعطي `4`، إذن العدد يساوي `2`.'
      }
    },
    {
      id: 'P17',
      num: 17,
      marks: 1,
      sourceRef: 'Lec 06–07 · Slides 48 & 63',
      sourceRefAr: 'المحاضرة 6–7 · سلايد 48 و 63',
      shortLabelAr: 'حساب قيمة نواة RBF',
      titleEn: 'Problem 17: Computing the SVM RBF (Gaussian) Kernel Value',
      titleAr: 'المسألة 17: حساب قيمة دالة النواة الغاوسية RBF',
      promptEn: 'Calculate the RBF kernel similarity K(x₁, x₂) = exp(−γ ||x₁ − x₂||²) for x₁ = (1, 2), x₂ = (3, 2), and γ = 0.5. (Note: e⁻² ≈ 0.1353).',
      inputLabelAr: 'اكتب قيمة النواة K(x₁, x₂) (مقربة لـ 3 أرقام عشرية):',
      placeholderEn: 'e.g. 0.135',
      grader: {
        type: 'number',
        exact: 0.1353,
        tolerance: 0.005,
        acceptedTexts: ['0.135', '0.1353', '0.14', 'e^-2']
      },
      correctDisplayEn: '0.1353  (e⁻² ≈ 0.135)',
      notebookSolution: {
        formulaLatex: '\\|x_1 - x_2\\|^2 = (1-3)^2 + (2-2)^2 = 4, \\qquad K(x_1, x_2) = e^{-0.5 \\times 4} = e^{-2} \\approx 0.1353',
        stepsEn: [
          '1) Squared Euclidean distance: ||x₁ − x₂||² = (1 − 3)² + (2 − 2)² = (−2)² + 0 = 4.',
          '2) Multiply by −γ: −0.5 × 4 = −2.',
          '3) Kernel value: K(x₁, x₂) = e⁻² ≈ 0.1353.'
        ],
        explainAr: 'نحسب أولاً مربع المسافة الإقليدية `||x₁ − x₂||² = (1−3)² + (2−2)² = 4` (انتبه بدون جذر!) ثم نضربه في `−γ = −0.5` فينتج `e⁻² ≈ 0.1353`.'
      }
    },
    {
      id: 'P18',
      num: 18,
      marks: 1,
      sourceRef: 'Lec 08–09 · Slides 23 & 31–32',
      sourceRefAr: 'المحاضرة 8–9 · سلايد 23 و 31–32',
      shortLabelAr: 'ذاكرة الصورة الرقمية KB',
      titleEn: 'Problem 18: Digital Image Raw Memory Calculation (ORL 112×92)',
      titleAr: 'المسألة 18: حساب حجم ذاكرة صورة وجه رمادية بالكيلوبايت',
      promptEn: 'One ORL grayscale face image has dimensions 112 × 92 pixels with 8 bits (1 byte) per pixel. Calculate the raw memory size of one image in Kilobytes (KB), where 1 KB = 1024 bytes (round to 2 decimal places).',
      inputLabelAr: 'اكتب حجم الصورة بالكيلوبايت (KB):',
      placeholderEn: 'e.g. 10.06',
      unitHintAr: 'KB',
      grader: {
        type: 'number',
        exact: 10.0625,
        tolerance: 0.05,
        acceptedTexts: ['10.06', '10.0625', '10.06 kb', '10.1']
      },
      correctDisplayEn: '10.06 KB  (112 × 92 = 10,304 bytes ÷ 1024 = 10.0625 KB)',
      notebookSolution: {
        formulaLatex: '\\text{Pixels} = 112 \\times 92 = 10{,}304 \\text{ bytes}, \\qquad \\text{Size} = \\frac{10{,}304}{1024} = 10.0625 \\approx 10.06\\text{ KB}',
        stepsEn: [
          '1) Total pixels = 112 × 92 = 10,304 pixels.',
          '2) Memory in bits = 10,304 × 8 = 82,432 bits → Memory in bytes = 10,304 bytes.',
          '3) Convert to KB: 10,304 / 1024 = 10.0625 KB ≈ 10.06 KB.'
        ],
        explainAr: 'عدد البكسلات هو `112 × 92 = 10,304` بكسل، وكل بكسل يشغل `8` بت أي `1` بايت، وبقسمة `10,304` بايت على `1024` نحصل على `10.06` كيلوبايت.'
      }
    },
    {
      id: 'P19',
      num: 19,
      marks: 1,
      sourceRef: 'Lec 08–09 · Slides 37 & 42',
      sourceRefAr: 'المحاضرة 8–9 · سلايد 37 و 42',
      shortLabelAr: 'التباين التراكمي للـ PCA',
      titleEn: 'Problem 19: PCA Cumulative Explained Variance Ratio',
      titleAr: 'المسألة 19: حساب التباين التراكمي المفسَّر في PCA',
      promptEn: 'A PCA model produces explained variance ratios [0.42, 0.28, 0.18, 0.08, 0.04] across its 5 components. Calculate the cumulative explained variance retained by the first k = 3 principal components (as a decimal or percentage).',
      inputLabelAr: 'اكتب قيمة التباين التراكمي لأول 3 مكوّنات:',
      placeholderEn: 'e.g. 0.88 or 88%',
      grader: {
        type: 'number',
        exact: 0.88,
        tolerance: 0.005,
        acceptPercent: true,
        acceptedTexts: ['0.88', '88%']
      },
      correctDisplayEn: '0.88  (88%)',
      notebookSolution: {
        formulaLatex: '\\text{Cumulative Variance}(k=3) = 0.42 + 0.28 + 0.18 = 0.88 \\;(88\\%)',
        stepsEn: [
          '1) Sum the first 3 ratios: 0.42 + 0.28 + 0.18 = 0.88.',
          '2) In percentage: 0.88 × 100% = 88% of total variance retained.'
        ],
        explainAr: 'التباين التراكمي لأول `k = 3` مكوّنات رئيسية هو مجموع أول `3` نسب تباين: `0.42 + 0.28 + 0.18 = 0.88` (أي `88%`) — وهو ما تحسبه `np.cumsum(pca.explained_variance_ratio_)`.'
      }
    },
    {
      id: 'P20',
      num: 20,
      marks: 1,
      sourceRef: 'Lec 08–09 · Slide 62',
      sourceRefAr: 'المحاضرة 8–9 · سلايد 62',
      shortLabelAr: 'قص الوجه وإحداثيات Haar ROI',
      titleEn: 'Problem 20: Haar Cascade Bounding Box & Cropped ROI Pixel Area',
      titleAr: 'المسألة 20: إحداثيات قص الوجه ومساحة منطقة الاهتمام Haar ROI',
      promptEn: 'Haar Cascade detects a student face with bounding box (x, y, w, h) = (100, 80, 120, 150). Using gray[y:y+h, x:x+w], calculate the total number of pixels (cropped ROI area = w × h) in the extracted face image.',
      inputLabelAr: 'اكتب إجمالي عدد البكسلات في الوجه المقصوص (w × h):',
      placeholderEn: 'e.g. 18000',
      unitHintAr: 'بكسل',
      grader: {
        type: 'number',
        exact: 18000,
        tolerance: 1,
        acceptedTexts: ['18000', '18,000', '18000 pixels']
      },
      correctDisplayEn: '18,000 pixels  (Slice: gray[80:230, 100:220], Bottom-Right: (220, 230))',
      notebookSolution: {
        formulaLatex: '\\text{Slice: } \\texttt{gray[80:230, 100:220]}, \\quad \\text{Bottom-Right} = (220, 230), \\quad \\text{Area} = 120 \\times 150 = 18{,}000\\text{ px}',
        stepsEn: [
          '1) Row range (vertical): y to y + h = 80 to 80 + 150 = 230 → 80:230.',
          '2) Column range (horizontal): x to x + w = 100 to 100 + 120 = 220 → 100:220.',
          '3) Bottom-right corner: (x + w, y + h) = (220, 230); NumPy slice: gray[80:230, 100:220].',
          '4) Extracted face shape = (150, 120) → Cropped ROI pixel area = 120 × 150 = 18,000 pixels.'
        ],
        explainAr: 'من الإحداثيات `(100, 80, 120, 150)` يكون تقطيع `NumPy` هو `gray[80:230, 100:220]` وأبعاد الصورة المقصوصة `(150 × 120)`، وبالتالي إجمالي عدد البكسلات هو `120 × 150 = 18,000` بكسل.'
      }
    }
  ],

  /* ==========================================================================
     SECTION 3: 20 CODE FILL-IN-THE-BLANK ITEMS (20 Marks · 1 Mark Each)
     Covers ALL 18 sections of Lecture 08,09 Python Face Recognition Project
     ========================================================================== */
  codeQuestions: [
    {
      num: 1,
      marks: 1,
      slideRef: 'Section 1 · Slides 18–19 (Load ORL Dataset)',
      promptAr: 'أكمل دالة تحويل صورة الوجه المفتوحة بـ PIL إلى تدرج رمادي (Grayscale):',
      codeBefore: 'for filename in sorted(os.listdir(person_path)):\n    if filename.endswith(".pgm"):\n        image_path = os.path.join(person_path, filename)\n        img = Image.open(image_path).convert(',
      codeAfter: ')\n        images.append(np.array(img))\n        labels.append(person)',
      options: {
        A: '"RGB"',
        B: '"L"',
        C: '"G"',
        D: '"GRAY"'
      },
      answer: 'B',
      explanationAr: 'في مكتبة `Pillow (PIL)` يُستخدم الوضع `"L"` (Luminance) لتحويل الصورة إلى تدرج رمادي أحادي القناة (`Grayscale`) قبل تحويلها لمصفوفة `NumPy`.'
    },
    {
      num: 2,
      marks: 1,
      slideRef: 'Section 1 · Slides 18–19 (Count Classes)',
      promptAr: 'أكمل السطر لحساب عدد الفئات (عدد الأشخاص الفريدين = 40) من مصفوفة التسميات y:',
      codeBefore: 'X = np.array(images)\ny = np.array(labels)\nprint("Images shape:", X.shape)        # (400, 112, 92)\nprint("Number of classes:", len(',
      codeAfter: '(y)))  # 40',
      options: {
        A: 'np.count',
        B: 'np.classes',
        C: 'np.unique',
        D: 'np.distinct'
      },
      answer: 'C',
      explanationAr: 'الدالة `np.unique(y)` تُرجع مصفوفة القيم الفريدة بدون تكرار داخل `y`، وباستخدام `len(np.unique(y))` نحصل على `40` شخصاً.'
    },
    {
      num: 3,
      marks: 1,
      slideRef: 'Sections 2–3 · Slides 20–23 (Display Images & Pixel Intensity)',
      promptAr: 'أكمل المعامل اللازم لعرض الصورة بتدرج رمادي صحيح داخل Matplotlib:',
      codeBefore: 'plt.figure(figsize=(12, 4))\nfor i in range(5):\n    plt.subplot(1, 5, i + 1)\n    plt.imshow(X[i], ',
      codeAfter: ')\n    plt.title(y[i])\n    plt.axis("off")',
      options: {
        A: 'cmap="gray"',
        B: 'mode="gray"',
        C: 'color="L"',
        D: 'scale="gray"'
      },
      answer: 'A',
      explanationAr: 'في `matplotlib.pyplot.imshow` نحدد خريطة الألوان بالمعامل `cmap="gray"` وإلا فستظهر الصورة بألوان افتراضية (`viridis`).'
    },
    {
      num: 4,
      marks: 1,
      slideRef: 'Section 4 · Slides 28–29 (Preprocessing & Normalization)',
      promptAr: 'أكمل سطر تطبيع قيم البكسل من النطاق [0, 255] إلى النطاق [0, 1]:',
      codeBefore: 'img = Image.open("att_faces/s1/1.pgm")\nimg = img.convert("L")\nimg = img.resize((92, 112))\nimg_array = np.array(img)\nimg_normalized = img_array / ',
      codeAfter: '',
      options: {
        A: '100.0',
        B: '128.0',
        C: '256.0',
        D: '255.0'
      },
      answer: 'D',
      explanationAr: 'أقصى قيمة لشدة البكسل في صور `8-bit` هي `255`، لذلك القسمة على `255.0` تحوّل جميع القيم بالضبط إلى النطاق `[0.0, 1.0]`.'
    },
    {
      num: 5,
      marks: 1,
      slideRef: 'Section 5 · Slide 31 (Flattening)',
      promptAr: 'أكمل معاملات reshape لتحويل مصفوفة الصور (400, 112, 92) إلى صف لكل صورة (400, 10304):',
      codeBefore: 'X_flat = X.reshape(',
      codeAfter: ')\nprint("Original shape:", X.shape)       # (400, 112, 92)\nprint("Flattened shape:", X_flat.shape) # (400, 10304)',
      options: {
        A: 'X.shape[0], -1',
        B: '-1, X.shape[0]',
        C: 'X.shape[1], -1',
        D: '400, 112'
      },
      answer: 'A',
      explanationAr: 'المعامل الأول `X.shape[0]` يُبقي عدد الصور (`400`) كعدد الصفوف، والقيمة `-1` تجعل `NumPy` يحسب تلقائياً `112 × 92 = 10304` عموداً.'
    },
    {
      num: 6,
      marks: 1,
      slideRef: 'Section 6 · Slide 41 (PCA Simple Example)',
      promptAr: 'أكمل الدالة التي تدرّب PCA وتقلّص أبعاد مصفوفة المثال X_example في خطوة واحدة:',
      codeBefore: 'X_example = np.array([[1, 2], [2, 4], [3, 6], [4, 8], [5, 10]])\npca = PCA(n_components=1)\nX_reduced = pca.',
      codeAfter: '(X_example)\nprint("Explained variance ratio:", pca.explained_variance_ratio_)',
      options: {
        A: 'fit_predict',
        B: 'reduce_fit',
        C: 'fit_transform',
        D: 'transform_fit'
      },
      answer: 'C',
      explanationAr: 'دالة `pca.fit_transform(X)` تتعلم الاتجاهات الرئيسية وتُسقط البيانات عليها في خطوة واحدة (وفي هذا المثال `Y = 2X` يحفظ المكوّن الأول `100%` من التباين `[1.]`).'
    },
    {
      num: 7,
      marks: 1,
      slideRef: 'Section 7 · Slide 46 (Stratified Train/Test Split)',
      promptAr: 'أكمل المعامل الذي يضمن توزيعاً متوازناً لصور كل طالب بين التدريب والاختبار:',
      codeBefore: 'X_train, X_test, y_train, y_test = train_test_split(\n    X_flat, y, test_size=0.20, random_state=42, ',
      codeAfter: ')',
      options: {
        A: 'balance=y',
        B: 'group_by=y',
        C: 'shuffle=y',
        D: 'stratify=y'
      },
      answer: 'D',
      explanationAr: 'المعامل `stratify=y` يضمن نفس نسبة التقسيم (`8` تدريب و `2` اختبار) لكل طالب من الـ `40` طالباً بدلاً من التقسيم العشوائي غير المتوازن.'
    },
    {
      num: 8,
      marks: 1,
      slideRef: 'Section 7 · Slide 46 (PCA Without Data Leakage)',
      promptAr: 'أكمل الدالة الصحيحة لتطبيق PCA على بيانات الاختبار X_test بدون تسريب بيانات (No Data Leakage):',
      codeBefore: 'pca = PCA(n_components=100)\nX_train_pca = pca.fit_transform(X_train)\nX_test_pca = pca.',
      codeAfter: '(X_test)',
      options: {
        A: 'fit_transform',
        B: 'transform',
        C: 'fit',
        D: 'predict'
      },
      answer: 'B',
      explanationAr: 'نستخدم `fit_transform` على `X_train` فقط ليتعلم `PCA` من التدريب وحده، ثم نستخدم `transform` فقط على `X_test` لمنع `Data Leakage`.'
    },
    {
      num: 9,
      marks: 1,
      slideRef: 'Section 8 · Slides 47–48 (Cumulative Explained Variance)',
      promptAr: 'أكمل الدالة لحساب التباين التراكمي عبر عدد المكوّنات لرسم منحنى PCA:',
      codeBefore: 'pca_all = PCA()\npca_all.fit(X_train)\ncumulative_variance = ',
      codeAfter: '(pca_all.explained_variance_ratio_)\nplt.plot(cumulative_variance)',
      options: {
        A: 'np.sum',
        B: 'np.cumsum',
        C: 'np.mean',
        D: 'np.cumprod'
      },
      answer: 'B',
      explanationAr: 'الدالة `np.cumsum` تحسب المجموع التراكمي التدريجي لكل عدد من المكوّنات (`1, 2, 3, ...`) لنرسم المنحنى ونختار عدد المكوّنات الذي يغطي مثلاً `90%` من التباين.'
    },
    {
      num: 10,
      marks: 1,
      slideRef: 'Section 9 · Slides 55–56 (OpenCV Grayscale Conversion)',
      promptAr: 'أكمل ثابت OpenCV لتحويل صورة الفصل المقروءة بـ cv2.imread إلى تدرج رمادي:',
      codeBefore: 'img = cv2.imread("classroom.jpg")\ngray = cv2.cvtColor(img, ',
      codeAfter: ')',
      options: {
        A: 'cv2.COLOR_RGB2GRAY',
        B: 'cv2.IMREAD_GRAY',
        C: 'cv2.COLOR_GRAY2BGR',
        D: 'cv2.COLOR_BGR2GRAY'
      },
      answer: 'D',
      explanationAr: 'مكتبة `OpenCV` تقرأ الصور بترتيب الألوان `BGR` وليس `RGB`، لذلك التحويل الصحيح للرمادي هو `cv2.COLOR_BGR2GRAY`.'
    },
    {
      num: 11,
      marks: 1,
      slideRef: 'Section 9 · Slides 55–56 (Haar Cascade Detection)',
      promptAr: 'أكمل اسم دالة كشف الوجوه متعددة المقاييس في مصنّف Haar Cascade:',
      codeBefore: 'faces = face_cascade.',
      codeAfter: '(\n    gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30))',
      options: {
        A: 'detectMultiScale',
        B: 'findMultiScaleFaces',
        C: 'detectFaceBoxes',
        D: 'scanMultiScaleROI'
      },
      answer: 'A',
      explanationAr: 'الدالة الرسمية في `cv2.CascadeClassifier` لاكتشاف الوجوه بأحجام مختلفة في الصورة هي `detectMultiScale`.'
    },
    {
      num: 12,
      marks: 1,
      slideRef: 'Section 9 · Slide 56 (Drawing Bounding Box)',
      promptAr: 'أكمل إحداثي الركن السفلي الأيمن لرسم مستطيل أخضر حول كل وجه مكتشف:',
      codeBefore: 'for (x, y_, w, h) in faces:\n    cv2.rectangle(img, (x, y_), (',
      codeAfter: '), (0, 255, 0), 2)',
      options: {
        A: 'w, h',
        B: 'x + h, y_ + w',
        C: 'x + w, y_ + h',
        D: 'y_ + h, x + w'
      },
      answer: 'C',
      explanationAr: 'في `cv2.rectangle` نمرّر نقطتين بصيغة `(x, y)`: الزاوية العلوية اليسرى `(x, y_)` ثم الزاوية السفلية اليمنى `(x + w, y_ + h)`.'
    },
    {
      num: 13,
      marks: 1,
      slideRef: 'Section 10 · Slides 60–61 (Crop Detected Faces)',
      promptAr: 'أكمل تقطيع مصفوفة NumPy لقص منطقة الوجه [rows, columns] من الصورة الرمادية gray:',
      codeBefore: 'for i, (x, y_, w, h) in enumerate(faces):\n    face = gray[',
      codeAfter: ']   # [rows, columns]',
      options: {
        A: 'x:x+w, y_:y_+h',
        B: 'y_:h, x:w',
        C: 'y_:y_+h, x:x+w',
        D: 'x:w, y_:h'
      },
      answer: 'C',
      explanationAr: 'فهرسة مصفوفات `NumPy` للصور تبدأ بالصفوف (المحور الرأسي `y_:y_+h`) ثم الأعمدة (المحور الأفقي `x:x+w`) — وهي من أشهر نقاط الامتحان!'
    },
    {
      num: 14,
      marks: 1,
      slideRef: 'Section 10 · Slide 61 (Save Cropped Faces)',
      promptAr: 'أكمل دالة OpenCV لحفظ كل وجه مقصوص كملف JPG داخل المجلد detected_faces:',
      codeBefore: 'output_folder = "detected_faces"\nos.makedirs(output_folder, exist_ok=True)\nfor i, (x, y_, w, h) in enumerate(faces):\n    face = gray[y_:y_+h, x:x+w]\n    cv2.',
      codeAfter: '(f"{output_folder}/face_{i+1}.jpg", face)',
      options: {
        A: 'imwrite',
        B: 'imsave',
        C: 'saveImg',
        D: 'writeImg'
      },
      answer: 'A',
      explanationAr: 'الدالة القياسية لحفظ الصور على القرص في `OpenCV` هي `cv2.imwrite(path, image)`.'
    },
    {
      num: 15,
      marks: 1,
      slideRef: 'Section 11 · Slide 65 (Prepare a Detected Face)',
      promptAr: 'أكمل آخر خطوة في دالة preprocess_face لتحويل الصورة المعالَجة إلى متجه خصائص أحادي (10304,):',
      codeBefore: 'def preprocess_face(face):\n    if len(face.shape) == 3:\n        face = cv2.cvtColor(face, cv2.COLOR_BGR2GRAY)\n    face = cv2.resize(face, (92, 112))\n    face = face.astype("float32") / 255.0\n    face_vector = face.',
      codeAfter: '()\n    return face_vector',
      options: {
        A: 'squeeze',
        B: 'flatten',
        C: 'to_list',
        D: 'vectorize'
      },
      answer: 'B',
      explanationAr: 'الدالة `face.flatten()` تحوّل المصفوفة الثنائية `(112, 92)` إلى متجه أحادي البُعد بطول `(10304,)` جاهز للتمرير إلى `pca.transform`.'
    },
    {
      num: 16,
      marks: 1,
      slideRef: 'Section 12 · Slides 70 & 82 (SVM Classifier)',
      promptAr: 'أكمل اسم فئة مصنّف Support Vector Machine للتصنيف في مكتبة scikit-learn:',
      codeBefore: 'svm = ',
      codeAfter: '(kernel="rbf", C=10, gamma="scale")\nsvm.fit(X_train_pca, y_train)\ny_pred_svm = svm.predict(X_test_pca)',
      options: {
        A: 'SVM',
        B: 'SVR',
        C: 'LinearSVM',
        D: 'SVC'
      },
      answer: 'D',
      explanationAr: 'في `sklearn.svm` يُستخدم `SVC` (`Support Vector Classification`) لمسائل التصنيف مع النوى غير الخطية مثل `kernel="rbf"`، بينما `SVR` للانحدار.'
    },
    {
      num: 17,
      marks: 1,
      slideRef: 'Section 13 · Slides 73–74 (K-NN Classifier)',
      promptAr: 'أكمل المعامل الذي يحدد استخدام المسافة الإقليدية في مصنّف KNeighborsClassifier:',
      codeBefore: 'knn = KNeighborsClassifier(n_neighbors=3, ',
      codeAfter: ')\nknn.fit(X_train_pca, y_train)\ny_pred_knn = knn.predict(X_test_pca)',
      options: {
        A: 'distance="euclidean"',
        B: 'norm="euclidean"',
        C: 'kernel="euclidean"',
        D: 'metric="euclidean"'
      },
      answer: 'D',
      explanationAr: 'معامل مقياس المسافة في `KNeighborsClassifier` هو `metric="euclidean"` (وتذكّر تنبيه المحاضرة: اختيار أفضل `K` يكون على `validation set` لا `test set`).'
    },
    {
      num: 18,
      marks: 1,
      slideRef: 'Section 14 · Slides 77–78 (Gaussian Naive Bayes)',
      promptAr: 'أكمل الدالة التي تُرجع احتمالات انتماء كل صورة اختبار إلى جميع الفئات الـ 40:',
      codeBefore: 'nb = GaussianNB()\nnb.fit(X_train_pca, y_train)\nprobabilities = nb.',
      codeAfter: '(X_test_pca)\nprint(probabilities[0])',
      options: {
        A: 'predict_proba',
        B: 'get_class_proba',
        C: 'predict_scores',
        D: 'compute_proba'
      },
      answer: 'A',
      explanationAr: 'دالة `nb.predict_proba(X_test_pca)` تُرجع مصفوفة الاحتمالات البعدية لكل فئة لكل عينة، بينما `predict` تُرجع الفئة الفائزة فقط.'
    },
    {
      num: 19,
      marks: 1,
      slideRef: 'Sections 15–16 · Slides 84 & 87 (Compare Models & Metrics)',
      promptAr: 'أكمل معامل حساب المتوسط الكلي (Macro) في precision_score لمقارنة الخوارزميات الثلاث على 40 فئة:',
      codeBefore: 'precision = precision_score(\n    y_test, y_pred, ',
      codeAfter: ', zero_division=0)\ncm = confusion_matrix(y_test, y_pred)\nsns.heatmap(cm, annot=True, fmt="d", cmap="Blues")',
      options: {
        A: 'scoring="macro"',
        B: 'weights="macro"',
        C: 'average="macro"',
        D: 'metrics="macro"'
      },
      answer: 'C',
      explanationAr: 'في التصنيف متعدد الفئات (`40` طالباً) نمرّر `average="macro"` لحساب متوسط `Precision / Recall / F1` بالتساوي بين كل الفئات، مع `zero_division=0` لمنع التحذير عند غياب توقع لفئة ما.'
    },
    {
      num: 20,
      marks: 1,
      slideRef: 'Sections 17–18 · Slides 89–91 (Complete Project & LFW Dataset)',
      promptAr: 'أكمل اسم دالة تحميل مجموعة بيانات الوجوه البديلة LFW من sklearn.datasets:',
      codeBefore: 'from sklearn.datasets import fetch_lfw_people\n\nlfw = ',
      codeAfter: '(min_faces_per_person=20, resize=0.4)\nX_lfw = lfw.data\ny_lfw = lfw.target',
      options: {
        A: 'load_lfw_dataset',
        B: 'fetch_lfw_people',
        C: 'fetch_lfw_images',
        D: 'load_orl_dataset'
      },
      answer: 'B',
      explanationAr: 'الدالة `fetch_lfw_people(min_faces_per_person=20, resize=0.4)` تحمّل مجموعة بيانات `Labeled Faces in the Wild (LFW)` للأشخاص ذوي `20` صورة على الأقل وتُصغّر الصور بنسبة `0.4`.'
    }
  ]
});
