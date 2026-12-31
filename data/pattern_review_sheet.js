/* ============================================================================
   Pattern Recognition (BIT482) — Review Sheet (Exam-Night Concise Edition)
   Solved strictly from official lectures & labs (Lec 01 – Lec 09, Lab 08–09)
   ============================================================================ */

window.registerSheet('pattern', {
  subjectId: 'pattern',
  id: 'pattern-review-sheet',
  pdfId: 'pattern-review-sheet',
  compactExamLayout: true,
  titleEn: 'Pattern Recognition — Review Sheet (19 Questions)',
  titleAr: 'شيت المراجعة المختصر للامتحان (19 سؤالاً — إجابات مركّزة وحل مباشر)',
  subtitleAr: 'Pattern Recognition · BIT482 · صيغة ليلة الامتحان (السؤال بوضوح + الإجابة المختصرة مباشرة)',
  parts: [
    { id: 'all', labelAr: 'الكل (19 سؤالاً)' },
    { id: 'part1', labelAr: 'الجزء الأول: نظري مختصر (1 – 7)' },
    { id: 'part2', labelAr: 'الجزء الثاني: مسائل مباشرة (8 – 17)' },
    { id: 'part3', labelAr: 'الجزء الثالث: كشف الوجوه (18 – 19)' }
  ],
  questions: [
    /* =======================================================================
       PART I: CONCEPTUAL QUESTIONS (Q1 – Q7) — Concise Exam-Night Answers
       ======================================================================= */
    {
      id: 'pr-sh-q1',
      num: 1,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'مراحل نظام التصنيف',
      titleEn: 'Briefly describe the main stages of a typical pattern recognition process, from data acquisition to the final decision.',
      titleAr: 'اشرح باختصار مراحل عملية التعرف على الأنماط من جمع البيانات حتى القرار النهائي',
      slideRef: 'Lec 01 · S9–13 & Lec 02 · S15',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            { leadEn: 'Data Acquisition (Sensing):', textEn: 'Captures raw physical signals and converts them into digital data using sensors.' },
            { leadEn: 'Pre-processing:', textEn: 'Cleans and normalizes raw data (noise removal, resizing, grayscale).' },
            { leadEn: 'Segmentation:', textEn: 'Separates target objects/regions of interest from the background.' },
            { leadEn: 'Feature Extraction:', textEn: 'Converts each object into a numerical feature vector (edges, texture, PCA).' },
            { leadEn: 'Feature Selection:', textEn: 'Keeps the most informative features and drops redundant ones.' },
            { leadEn: 'Training / Learning:', textEn: 'Learns class patterns and model parameters from training data.' },
            { leadEn: 'Classification:', textEn: 'Assigns a new feature vector to a known class (or reject class).' },
            { leadEn: 'Post-processing:', textEn: 'Refines classifier output using context or confidence/distance thresholds.' },
            { leadEn: 'Decision:', textEn: 'Outputs the final action or class label.' }
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال ده بيختبر فهمك لتسلسل خطوات بناء أي نظام تعرّف على الأنماط من أول ما الكاميرا أو الميكروفون يلتقط الإشارة لحد ما النظام ياخد قرار نهائي — وهو بيجمع بين التسع مراحل في المحاضرة الأولى (`Lec 01 · Slides 9–13`) والملخص التطبيقي في المحاضرة الثانية (`Lec 02 · Slide 15`).',
        points: [
          '1) `Data Acquisition / Sensing`: دي البوابة الأولى؛ بنستخدم مستشعرات (كاميرا، ميكروفون، ماسح ضوئي) لتحويل الإشارة الفيزيائية من العالم الحقيقي لبيانات رقمية خام.',
          '2) `Pre-processing`: البيانات الخام دايماً فيها ضوضاء أو اختلاف في الحجم والإضاءة، فبننظّفها ونعمل `Noise removal` و `Resizing` وتحويل لتدرج رمادي `Grayscale` و `Normalization`.',
          '3) `Segmentation`: بنفصل الكائن المهم اللي عايزين نصنّفه عن الخلفية (مثلاً قص الوجه من صورة الفصل، أو فصل كل رقم مكتوب باليد لوحده).',
          '4) `Feature Extraction`: الكمبيوتر مش بيفهم «شكل» بل أرقام؛ هنا بنحوّل الكائن لمتجه أرقام معبّر `Feature Vector` (زي الحواف والنسيج أو مكونات `PCA`).',
          '5) `Feature Selection`: بنشيل الخصائص المكررة أو غير المفيدة ونسيب الأقوى فقط عشان نسرّع الحساب ونقلل الـ `Overfitting`.',
          '6) `Training / Learning`: بنغذي النموذج (زي `Bayes, KNN, SVM`) ببيانات التدريب عشان يتعلم الأنماط ويحسب معاملاته (`Weights, Bias, Probabilities`).',
          '7) `Classification`: بنمرر متجه خصائص العينة الجديدة للنموذج المدرب عشان يحدد فئتها أو يرفضها كـ `Reject / Unknown` لو غامضة.',
          '8) `Post-processing` ثم 9) `Decision`: بننقّح النتيجة باستخدام السياق أو عتبة مسافة/ثقة (زي فحص عتبة رفض الوجه المجهول)، وأخيراً بننفذ القرار النهائي (مثل تسجيل حضور الطالب أو رفض منتج معيب).'
        ],
        examTip: 'احفظ التسلسل كقصتين مترابطتين: أول 5 خطوات «تجهيز البيانات» (`Acquisition → Pre-processing → Segmentation → Extraction → Selection`) وآخر 4 خطوات «الذكاء والقرار» (`Training → Classification → Post-processing → Decision`).'
      }
    },
    {
      id: 'pr-sh-q2',
      num: 2,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'المقارنات الخمسة',
      titleEn: 'Differentiate between: (1) Feature selection & feature extraction, (2) Supervised & unsupervised learning, (3) Bayes’ theorem & Naive Bayes classifier, (4) KNN & K-means clustering, (5) Precision, recall, accuracy, & F1-score.',
      titleAr: 'فرّق باختصار بين الأزواج الخمسة المطلوبة',
      slideRef: 'Lec 01, 03, 04, 05, 08–09',
      blocks: [
        {
          type: 'table',
          titleEn: '1) Feature Selection vs. Feature Extraction',
          headers: ['Feature Selection', 'Feature Extraction'],
          rows: [
            ['Picks a subset of original features without changing their meaning.', 'Transforms original features into new combined features in a lower dimension.'],
            ['Methods: Filter, Wrapper, Embedded.', 'Methods: PCA, LDA.']
          ]
        },
        {
          type: 'table',
          titleEn: '2) Supervised vs. Unsupervised Learning',
          headers: ['Supervised Learning', 'Unsupervised Learning'],
          rows: [
            ['Uses labeled data (X, y) to predict classes or values.', 'Uses unlabeled data (X only) to discover hidden clusters.'],
            ['Examples: Naive Bayes, KNN, SVM.', 'Examples: K-Means, PCA.']
          ]
        },
        {
          type: 'table',
          titleEn: '3) Bayes’ Theorem vs. Naive Bayes Classifier',
          headers: ['Bayes’ Theorem', 'Naive Bayes Classifier'],
          rows: [
            ['Exact probability law: P(C|X) = P(X|C)P(C) / P(X).', 'Supervised classifier built on Bayes’ theorem.'],
            ['Makes no independence assumption.', 'Assumes features are conditionally independent given the class: P(X|C) = ∏ P(xⱼ|C).']
          ]
        },
        {
          type: 'table',
          titleEn: '4) KNN vs. K-Means Clustering',
          headers: ['KNN', 'K-Means'],
          rows: [
            ['Supervised classification (needs labels).', 'Unsupervised clustering (no labels).'],
            ['K = nearest labeled neighbors for voting (lazy).', 'K = number of clusters/centroids (iterative).']
          ]
        },
        {
          type: 'table',
          titleEn: '5) Precision, Recall, Accuracy, and F1-Score',
          headers: ['Metric', 'Formula', 'Meaning'],
          rows: [
            ['Accuracy', '(TP + TN) / Total', 'Percentage of all predictions that are correct.'],
            ['Precision', 'TP / (TP + FP)', 'Correctness of positive predictions.'],
            ['Recall', 'TP / (TP + FN)', 'Coverage of actual positives detected.'],
            ['F1-Score', '2(P × R) / (P + R)', 'Harmonic mean balancing Precision and Recall.']
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الثاني بيقيس قدرتك على التفريق الدقيق بين خمسة أزواج محورية في المنهج كله؛ خلّي بالك من الفارق الجوهري في كل زوج عشان متلخبطش بينهم في أي سؤال مقالي أو اختياري.',
        points: [
          '1) `Feature Selection` مقابل `Feature Extraction` (`Lec 01 · S26` و `Lec 08–09 · S35`): الأول «بينتقي» جزءاً من الخصائص الأصلية زي ما هي بدون ما يغيّر معناها (`Filter, Wrapper, Embedded`)، أما الثاني فـ «بيخلق» خصائص جديدة مركّبة في بُعد أقل عبر تحويلات رياضية (`PCA` و `LDA`).',
          '2) `Supervised` مقابل `Unsupervised Learning` (`Lec 01 · S30–33`): التعلم الموجّه معاه إجابات صحيحة (`Labels`) وتغذية خطأ من معلم للتصنيف أو التنبؤ (`SVM, KNN, Naive Bayes`)، أما غير الموجّه فبياناته بدون تسميات ومهمته اكتشاف مجموعات متشابهة تلقائياً (`K-Means, PCA`).',
          '3) `Bayes’ Theorem` مقابل `Naive Bayes` (`Lec 03–04`): نظرية بايز قانون رياضي عام ودقيق تماماً لا يفترض أي شيء عن العلاقة بين الخصائص، بينما مصنف `Naive Bayes` خوارزمية مبنية عليه لكنها تفترض تبسيطاً «ساذجاً» أن كل الخصائص مستقلة شرطياً عند معرفة الفئة (`P(X|C) = ∏ P(xⱼ|C)`).',
          '4) `KNN` مقابل `K-Means` (`Lec 05 · S11–12` و `Lec 08–09 · S7`): رغم إن الاتنين فيهم حرف `K`، الأول تعلم **موجّه** وكسول (`Lazy`) والحرف `K` هو عدد الجيران الأقرب للتصويت؛ أما الثاني فتعلم **غير موجّه** وتكراري والحرف `K` هو عدد المجموعات/المراكز (`Clusters`).',
          '5) مقاييس التقييم الأربعة (`Lec 05 · S22`): `Accuracy` نسبة الصح من الإجمالي كله (تخدع لو البيانات غير متوازنة)، `Precision` من اللي قلت عليهم إيجابي كام واحد صح فعلاً (`TP/(TP+FP)`)، `Recall` من الإيجابيات الحقيقية كام واحد لحقت تكتشفه (`TP/(TP+FN)`)، و `F1-Score` المتوسط التوافقي اللي بيوازن بينهم ولا يرتفع إلا لو الاتنين عاليين.'
        ],
        examTip: 'أكتر لخبطتين في الامتحان: (1) الخلط بين `K` في `KNN` (عدد الجيران) و `K` في `K-Means` (عدد المجموعات)، و(2) عكس مقامي `Precision` (`TP + FP` بحرف `P`) و `Recall` (`TP + FN`).'
      }
    },
    {
      id: 'pr-sh-q3',
      num: 3,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'ξᵢ و C و GridSearchCV',
      titleEn: 'In Support Vector Machines (SVM), explain the roles of (a) slack variables (ξᵢ), (b) the regularization parameter C, and (c) GridSearchCV.',
      titleAr: 'اشرح دور متغيرات التراخي ξᵢ ومعامل التنظيم C و GridSearchCV في SVM',
      slideRef: 'Lec 06–07 · S38–39 & S54–56',
      blocks: [
        {
          type: 'list',
          items: [
            {
              leadEn: '(a) Slack variables (ξᵢ ≥ 0):',
              textEn: 'Allow Soft-Margin SVM to handle noise/overlap via yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ. (ξᵢ = 0: outside margin; 0 < ξᵢ < 1: inside margin, correct; ξᵢ ≥ 1: misclassified).'
            },
            {
              leadEn: '(b) Regularization parameter C:',
              textEn: 'Balances wide margin vs. training errors in Min ½||w||² + C Σξᵢ. Large C = high error penalty, narrow margin (overfitting risk); Small C = wider margin, better generalization.'
            },
            {
              leadEn: '(c) GridSearchCV:',
              textEn: 'Tests all hyperparameter combinations (C, gamma, kernel) using k-fold cross-validation, picks the best average score, and refits on the full training set.'
            }
          ]
        },
        {
          type: 'formula',
          formula: 'Min (1/2)||w||² + C Σ ξᵢ   s.t.   yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ,  ξᵢ ≥ 0',
          latex: '\\min\\; \\frac{1}{2}\\|w\\|^2 + C\\sum_{i=1}^{n} \\xi_i \\quad \\text{s.t.} \\quad y_i(w^T x_i + b) \\ge 1 - \\xi_i,\\;\\; \\xi_i \\ge 0'
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الثالث بيشرح إزاي خوارزمية `SVM` بتتعامل مع البيانات الحقيقية اللي فيها ضوضاء وتداخل (`Soft-Margin SVM`) وإزاي بنضبط معاملاتها عملياً (`Lec 06–07 · Slides 37–39 & 54–56`).',
        points: [
          '(a) متغيرات التراخي `Slack Variables (ξᵢ ≥ 0)`: في `Hard-Margin SVM` لازم ولا نقطة تدخل جوه الهامش، فلو فيه نقطة شاذة واحدة المسألة بتفشل! لذلك بنضيف متغير تراخي `ξᵢ` لكل نقطة تدريب ونخفف الشرط ليصبح `yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ`. تفسير قيم `ξᵢ` مهم جداً: لو `ξᵢ = 0` فالنقطة صحيحة وبرا الهامش، لو `0 < ξᵢ < 1` فالنقطة دخلت جوه الهامش لكنها لسه على الجانب الصحيح من حد القرار، ولو `ξᵢ ≥ 1` فالنقطة عبرت حد القرار وصُنّفت غلط.',
          '(b) معامل التنظيم `C`: معامل بيختاره المبرمج (مش بيتعلمه النموذج) داخل دالة الهدف `Min ½||w||² + C Σξᵢ` ليوازن بين هدفين متعارضين: توسيع الهامش (`½||w||²`) وتقليل أخطاء التدريب (`C Σξᵢ`). لو `C` كبير جداً: عقوبة الخطأ ضخمة ← النموذج يضيّق الهامش ويجبر نفسه يصحح حتى القيم الشاذة ← خطر `Overfitting`. لو `C` صغير: عقوبة الخطأ خفيفة ← يسمح ببعض الأخطاء مقابل هامش واسع وناعم ← تعميم أفضل ومقاومة للضوضاء.',
          '(c) أداة `GridSearchCV`: بدل التجربة العشوائية، بنعرّف شبكة قيم (`param_grid`) لـ `C` و `gamma` و `kernel`، فتجرّب الأداة كل التوليفات الممكنة وتقيّم كل توليفة باستخدام `K-Fold Cross-Validation` على بيانات التدريب، ثم تختار التوليفة صاحبة أعلى متوسط دقة وتعيد تدريب أفضل نموذج على بيانات التدريب الكاملة (`refit=True`).'
        ],
        examTip: 'تذكّر تشبيه الدكتور في `Slide 39`: `Large C` مدرّس صارم بيعاقب على كل غلطة (هامش ضيق + `Overfitting`)، و `Small C` مدرّس مرن بيركز على الفهم العام (هامش واسع + تعميم أفضل).'
      }
    },
    {
      id: 'pr-sh-q4',
      num: 4,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'دوال النواة Kernels',
      titleEn: 'Compare the main kernel functions used in SVM. Briefly describe the characteristics and typical use of the linear, polynomial, radial basis function (RBF), and sigmoid kernels.',
      titleAr: 'قارن بين دوال النواة الأربعة في SVM وخصائص واستخدام كل منها',
      slideRef: 'Lec 06–07 · S46–47',
      blocks: [
        {
          type: 'table',
          headers: ['Kernel', 'Formula', 'Characteristics & Typical Use'],
          rows: [
            ['Linear', 'xᵢᵀxⱼ', 'Straight hyperplane; fast. Used for linearly separable & high-dimensional data.'],
            ['Polynomial', '(xᵢᵀxⱼ + c)ᵈ', 'Curved boundaries of degree d. Used in image processing & polynomial patterns.'],
            ['RBF (Gaussian)', 'exp(−γ ||xᵢ − xⱼ||²)', 'Local similarity controlled by γ; default choice for complex non-linear data.'],
            ['Sigmoid', 'tanh(α xᵢᵀxⱼ + c)', 'Behaves like a two-layer neural network.']
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الرابع بيختبر فهمك لحيلة النواة `Kernel Trick` والفرق بين الدوال الأربعة في `Lecture 06–07 · Slides 44–47`. الفكرة الأساسية: لما البيانات متتفصلش بخط مستقيم، بنرفعها لبُعد أعلى، ودالة النواة `K(xᵢ, xⱼ) = φ(xᵢ)ᵀφ(xⱼ)` بتحسب الضرب القياسي في البُعد الأعلى مباشرة بدون حساب التحويل المكلف `φ(x)`.',
        points: [
          '1) `Linear Kernel` (`xᵢᵀxⱼ`): يرسم خطاً أو مستوى مستقيماً في الفضاء الأصلي بدون معاملات إضافية؛ سريع جداً وممتاز لما البيانات تكون قابلة للفصل خطياً أو عالية الأبعاد زي النصوص.',
          '2) `Polynomial Kernel` (`(xᵢᵀxⱼ + c)ᵈ`): يلتقط العلاقات التفاعلية بين الخصائص حتى الدرجة `d` فيرسم حدوداً منحنية، وشائع في معالجة الصور والمشاكل ذات العلاقات متعددة الحدود.',
          '3) `RBF / Gaussian Kernel` (`exp(−γ ||xᵢ − xⱼ||²)`): الأكثر شهرة والخيار الافتراضي؛ يقيس التشابه المحلي بين النقطتين (قريبين ← يقترب من `1`، بعاد ← يقترب من `0`). يتحكم فيه `γ`: قيمة `γ` الكبيرة تعني نطاق تأثير ضيق وحدود معقدة عرضة للـ `Overfitting`، وقيمة `γ` الصغيرة تعني نطاق تأثير واسع وحدود ناعمة قد تسبب `Underfitting`.',
          '4) `Sigmoid Kernel` (`tanh(α xᵢᵀxⱼ + c)`): يستخدم دالة الظل الزائدي فيشبه سلوك شبكة عصبية من طبقتين، وهو أقل استخداماً من `RBF` عملياً.'
        ],
        examTip: 'احفظ القوانين الأربعة بوضوح واذكر دايماً إن `RBF` هو الافتراضي الأشهر للبيانات غير الخطية المعقدة (مثل التعرف على الوجوه) لأنه يقرّب أي دالة متصلة بدون معرفة مسبقة بتوزيع البيانات.'
      }
    },
    {
      id: 'pr-sh-q5',
      num: 5,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'مميزات وعيوب SVM',
      titleEn: 'List four strengths and four limitations of SVM.',
      titleAr: 'اذكر 4 مميزات و 4 قيود لخوارزمية SVM',
      slideRef: 'Lec 06–07 · S50',
      blocks: [
        {
          type: 'table',
          headers: ['#', 'Strengths (4)', 'Limitations (4)'],
          rows: [
            ['1', 'Effective in high-dimensional spaces (e.g., images).', 'Memory-intensive (stores support vectors).'],
            ['2', 'Robust to overfitting (with proper C).', 'Sensitive to kernel & hyperparameter choices (C, γ).'],
            ['3', 'Versatile via different kernels.', 'Slow to train on very large datasets.'],
            ['4', 'Works well when features > samples (d > N).', 'No direct probability output (needs Platt scaling).']
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الخامس مأخوذ نصاً من جدول `SVM Strengths and Weaknesses` في `Lecture 06–07 · Slide 50`، وفهم سبب كل نقطة بيخليك تحفظهم بسهولة في ثوانٍ بدون ما تنساهم.',
        points: [
          'ليه قوي في الأبعاد العالية وعندما `d > N`؟ لأن `SVM` بيعتمد على تعظيم الهامش والمتجهات الداعمة فقط، فحتى مع `10,304` بكسل في صور الوجوه و `400` صورة فقط بيدي دقة ممتازة.',
          'ليه مقاوم للـ `Overfitting` ومرن؟ لأنه بيختار أوسع هامش ممكن (مع ضبط `C`) وبيدعم عدة دوال نواة `Kernels` تناسب البيانات الخطية وغير الخطية.',
          'ليه يستهلك ذاكرة وبطيء على البيانات الضخمة؟ لأنه بيحتاج يحفظ المتجهات الداعمة `Support Vectors` في الذاكرة وحساب مصفوفة النواة يتضخم تربيعياً مع عدد العينات الكبير جداً.',
          'ليه حساس للمعاملات ولا يخرج احتمالات مباشرة؟ لأن تغيير `kernel` أو `C` أو `γ` يغيّر شكل الحد بقوة، كما أن مخرجه الأساسي هو المسافة من الحد لا احتمال جاهز فيحتاج معايرة إضافية مثل `Platt scaling`.'
        ],
        examTip: 'تذكّر قاعدة `Slide 50`: نستخدم `SVM` عندما تكون البيانات صغيرة إلى متوسطة الحجم وعالية الأبعاد (مثل صور الوجوه) ونحتاج مصنفاً قوياً بهامش واضح.'
      }
    },
    {
      id: 'pr-sh-q6',
      num: 6,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'تقليص الخصائص',
      titleEn: 'List the main feature-reduction techniques and briefly explain the purpose of feature reduction.',
      titleAr: 'اذكر تقنيات تقليص الخصائص الرئيسية واشرح الغرض منها باختصار',
      slideRef: 'Lec 01 · S23–27',
      blocks: [
        {
          type: 'list',
          titleEn: 'Main Techniques:',
          items: [
            { leadEn: 'Feature Selection:', textEn: 'Filter, Wrapper, and Embedded methods (selects a subset of original features).' },
            { leadEn: 'Feature Extraction:', textEn: 'PCA (unsupervised, maximizes variance) and LDA (supervised, maximizes class separation).' }
          ]
        },
        {
          type: 'list',
          titleEn: 'Purpose of Feature Reduction:',
          items: [
            'Avoid the Curse of Dimensionality and remove redundant/irrelevant features.',
            'Speed up training/testing and reduce memory cost.',
            'Reduce overfitting and improve generalization.'
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال السادس بيربط بين طرق تقليص الأبعاد (`Lec 01 · Slides 23–27`) وبين السبب العلمي والعملي وراء تقليص الخصائص قبل التدريب.',
        points: [
          '1) عائلة اختيار الخصائص `Feature Selection`: بنختار مجموعة فرعية من الخصائص الأصلية كما هي عبر ثلاث طرق: `Filter` (ترتيب إحصائي مستقل عن المصنف)، `Wrapper` (تجربة مجموعات خصائص باستخدام المصنف نفسه)، و `Embedded` (الاختيار مدمج داخل عملية تدريب النموذج).',
          '2) عائلة استخراج الخصائص `Feature Extraction`: بنسقط البيانات على فضاء فرعي جديد بأبعاد أقل، وأشهر تقنيتين هما `PCA` (غير موجّهة تحفظ أكبر تباين ومعلومات وممتازة للتقليص والتصور البصري) و `LDA` (موجّهة تستخدم التسميات لتعظيم الفصل بين الفئات وتقليل التشتت داخل الفئة الواحدة).',
          '3) ليه بنعمل تقليص خصائص أصلاً؟ لأن زيادة الأبعاد بتسبب «لعنة الأبعاد» `Curse of Dimensionality` حيث يتضخم الفضاء أسياً وتصبح البيانات متناثرة، فتقليصها يزيل المكرر والضوضاء، ويسرّع التدريب ويقلل الذاكرة (مثل تقليص صور الوجوه من `10,304` بكسل إلى `100` مكون `PCA`)، ويقلل الـ `Overfitting` ويحسّن التعميم.'
        ],
        examTip: 'تذكّر دايماً الفارق بين `PCA` (غير موجّهة — هدفها حفظ أكبر `Variance`) و `LDA` (موجّهة — هدفها تعظيم الفصل `Between-class` وتقليل التشتت `Within-class`).'
      }
    },
    {
      id: 'pr-sh-q7',
      num: 7,
      part: 'part1',
      partLabelAr: 'الجزء الأول · نظري',
      shortLabelAr: 'مصفوفة الالتباس',
      titleEn: 'What is a confusion matrix? Explain how it is used to evaluate a classification model.',
      titleAr: 'ما هي مصفوفة الالتباس وكيف تُستخدم لتقييم نموذج التصنيف؟',
      slideRef: 'Lec 08–09 · S86–87',
      blocks: [
        {
          type: 'definition',
          titleEn: 'Definition:',
          textEn: 'A table comparing actual class labels (rows) against predicted class labels (columns) to summarize classification performance.'
        },
        {
          type: 'list',
          titleEn: 'How It Evaluates a Model:',
          items: [
            'Diagonal values count correct predictions (TP, TN); off-diagonal values show misclassifications (FP, FN) and which classes are confused.',
            'Directly yields Accuracy, Precision, Recall, and F1-Score.',
            'Reveals per-class weaknesses hidden by overall accuracy.'
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال السابع بيشرح مصفوفة الالتباس `Confusion Matrix` من `Lecture 08–09 · Slides 86–87` وسبب تفوقها على الاكتفاء برقم الدقة الكلية `Accuracy` وحده.',
        points: [
          'بنية المصفوفة: الصفوف تمثل الفئات الحقيقية `Actual Classes` والأعمدة تمثل الفئات المتوقعة `Predicted Classes`. في التصنيف الثنائي تحتوي على 4 خانات: `TP` (إيجابي حقيقي متوقع صح)، `TN` (سلبي حقيقي متوقع صح)، `FP` (إنذار كاذب — سلبي اتصنف غلط كإيجابي)، و `FN` (إيجابي حقيقي فاته النموذج).',
          'كيف نقرأها في التقييم؟ القيم الواقعة على القطر الرئيسي `Main Diagonal` هي التوقعات الصحيحة — وكلما كانت كبيرة كان النموذج أدق. أما القيم خارج القطر `Off-diagonal` فتكشف بدقة أين يخطئ النموذج وأي فئتين تحديداً يخلط بينهما (مثلاً في مشروع الوجوه: هل يخلط بين الطالب A والطالب B).',
          'القيمة المضافة: منها نحسب مباشرة `Accuracy`, `Precision`, `Recall`, `F1-Score`، وتكشف لو النموذج حقق `95%` دقة عامة لكنه فاشل تماماً على فئة أو طالب معين!'
        ],
        examTip: 'لو جالك جدول مصفوفة التباس في الامتحان: اجمع القطر الرئيسي واقسمه على مجموع كل الخانات تطلع الـ `Accuracy`، وبص على أكبر رقم بره القطر عشان تعرف أكتر فئتين النموذج بيلخبط بينهم.'
      }
    },

    /* =======================================================================
       PART II: NUMERICAL PROBLEMS (Q8 – Q17) — Direct Math, Zero Fluff!
       ======================================================================= */
    {
      id: 'Q8',
      num: 8,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 01 · S16–18',
      shortLabelAr: 'حجم العينة N=1000',
      questionEn: 'A university has a population of 1,000 students. A researcher wants to select a representative sample to measure students’ satisfaction with an online learning system. Given N = 1,000, margin of error e = 5%, confidence level = 95% (z = 1.96), and expected proportion p = 0.50 (q = 0.50), calculate the required sample size using the finite-population correction.',
      titleAr: 'حساب حجم العينة الممثِّلة لمجتمع محدود (N = 1,000)',
      formulas: [
        {
          math: 'n₀ = (z² · p · q) / e²,    n = (N · n₀) / (N + n₀ − 1)',
          latex: 'n_0 = \\frac{z^2 \\cdot p \\cdot q}{e^2}, \\qquad n = \\frac{N \\cdot n_0}{N + n_0 - 1}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Initial sample size n₀:',
          math: 'n₀ = (1.96² × 0.50 × 0.50) / 0.05² = (3.8416 × 0.25) / 0.0025 = 384.16',
          latex: 'n_0 = \\frac{(1.96)^2 \\times 0.50 \\times 0.50}{(0.05)^2} = \\frac{0.9604}{0.0025} = 384.16'
        },
        {
          titleEn: '2) Finite-population correction (N = 1,000):',
          math: 'n = (1000 × 384.16) / (1000 + 384.16 − 1) = 384,160 / 1383.16 = 277.74 → 278',
          latex: 'n = \\frac{1000 \\times 384.16}{1000 + 384.16 - 1} = \\frac{384{,}160}{1383.16} \\approx 277.74 \\implies \\mathbf{278\\;students}'
        }
      ],
      finalAnswerLatex: 'n_0 = 384.16, \\qquad n \\approx 278\\text{ students}',
      explanationAr: {
        overview: 'المسألة دي هي التطبيق الأساسي من المحاضرة الأولى (`Lec 01 · Slides 16–18`): عايزين نعرف أقل عدد طلاب نسألهم من مجتمع معلوم حجمه `N = 1,000` طالب عشان نضمن نسبة ثقة `95%` وهامش خطأ لا يزيد عن `±5%` بدون ما نستطلع الألف طالب كلهم.',
        steps: [
          'الخطوة 1 — تجهيز المعطيات كأرقام عشرية: نحول `e = 5%` إلى `0.05`، ومعطى `z = 1.96` (ناتجة من `InvNorm((1+0.95)/2, 0, 1) = InvNorm(0.975, 0, 1)`)، والنسبة المتوقعة `p = 0.50` و `q = 1 − p = 0.50` (أكثر قيمة متحفظة لأن `0.5 × 0.5 = 0.25` تعطي أكبر حجم عينة ممكن).',
          'الخطوة 2 — حساب حجم العينة المبدئي `n₀` (قانون كوكران): نفترض أولاً أن المجتمع كبير جداً، فنعوض في `n₀ = (z² · p · q) / e²`. نحسب `1.96² = 3.8416` ثم نضربها في `0.25` فينتج البسط `0.9604`، ونربع المقام `0.05² = 0.0025`. بالقسمة `0.9604 / 0.0025 = 384.16`. (اختصار ذهني للمراجعة: عند `p = 0.5` و `e = 0.05` دائماً `n₀ = 100 × z² = 384.16`).',
          'الخطوة 3 — التعديل للمجتمع المحدود (`N = 1,000`): لأن عدد طلاب الجامعة معروف ومحدود، نستخدم معادلة التصحيح `n = (N · n₀) / (N + n₀ − 1)`. البسط `1000 × 384.16 = 384,160` والمقام `1000 + 384.16 − 1 = 1383.16`. بالقسمة ينتج `277.7408`.',
          'الخطوة 4 — التقريب للأعلى: لأن عدد الطلاب لازم يكون عدداً صحيحاً، ولضمان ألا يتعدى هامش الخطأ `5%`، نقرّب `277.74` للأعلى فتصبح `278` طالباً.'
        ],
        examTip: 'أوعى تقرّب `n₀ = 384.16` قبل الخطوة الثانية، وأوعى تنسى تطرح `− 1` في المقام (`N + n₀ − 1`)، وفي النهاية قرّب الناتج للأعلى (`ceil`) دائماً.'
      }
    },
    {
      id: 'Q9',
      num: 9,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 03 · S17',
      shortLabelAr: 'بايز Cat vs Dog',
      questionEn: 'An image is to be classified into one of two classes: C₁ = Cat and C₂ = Dog. The observed feature is X = “pointed ears”. Given P(Cat) = 0.4, P(Dog) = 0.6, P(Pointed Ears | Cat) = 0.8, and P(Pointed Ears | Dog) = 0.3, use Bayes’ theorem to calculate P(Cat | Pointed Ears).',
      titleAr: 'حساب P(Cat | Pointed Ears) بنظرية بايز',
      formulas: [
        {
          math: 'P(Cat | X) = [P(X | Cat)·P(Cat)] / P(X),    P(X) = P(X|Cat)P(Cat) + P(X|Dog)P(Dog)',
          latex: 'P(\\text{Cat} \\mid X) = \\frac{P(X \\mid \\text{Cat})\\,P(\\text{Cat})}{P(X)}, \\qquad P(X) = P(X\\mid\\text{Cat})P(\\text{Cat}) + P(X\\mid\\text{Dog})P(\\text{Dog})'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Total probability P(Pointed Ears):',
          math: 'P(X) = (0.8)(0.4) + (0.3)(0.6) = 0.32 + 0.18 = 0.50',
          latex: 'P(X) = (0.8)(0.4) + (0.3)(0.6) = 0.32 + 0.18 = 0.50'
        },
        {
          titleEn: '2) Posterior P(Cat | Pointed Ears):',
          math: 'P(Cat | X) = 0.32 / 0.50 = 0.64   (and P(Dog | X) = 0.18 / 0.50 = 0.36)',
          latex: 'P(\\text{Cat} \\mid X) = \\frac{0.32}{0.50} = \\mathbf{0.64} \\qquad \\bigl(P(\\text{Dog} \\mid X) = 0.36\\bigr)'
        }
      ],
      finalAnswerLatex: 'P(\\text{Cat} \\mid \\text{Pointed Ears}) = 0.64 \\implies \\text{Predict } \\mathbf{Cat}',
      explanationAr: {
        overview: 'المسألة دي بتطبق نظرية بايز خطوة بخطوة (نفس مثال المحاضرة الثالثة `Lec 03 · Slide 17`): قبل ما نشوف الصورة كان احتمال الكلب (`0.6`) أكبر من القطة (`0.4`)، لكن بعد ما شفنا خاصية «أذنان مدببتان» عايزين نحدّث قناعتنا ونحسب الاحتمال البعدي `P(Cat | Pointed Ears)`.',
        steps: [
          'الخطوة 1 — تحديد مكونات قانون بايز: عندنا `Prior` (احتمال مسبق): `P(Cat) = 0.4` و `P(Dog) = 0.6`؛ وعندنا `Likelihood` (احتمال ظهور الخاصية داخل كل فئة): `P(X | Cat) = 0.8` و `P(X | Dog) = 0.3`.',
          'الخطوة 2 — حساب المقام `P(Pointed Ears)` بقاعدة الاحتمال الكلي: الخاصية ممكن تظهر في قطة أو في كلب، فنجمع الحالتين: `P(X) = P(X|Cat)·P(Cat) + P(X|Dog)·P(Dog) = (0.8 × 0.4) + (0.3 × 0.6) = 0.32 + 0.18 = 0.50`.',
          'الخطوة 3 — حساب الاحتمال البعدي `Posterior`: نقسم بسط القطة (`0.32`) على المقام الكلي (`0.50`) فينتج `P(Cat | Pointed Ears) = 0.32 / 0.50 = 0.64` أي `64%`.',
          'الخطوة 4 — التحقق واتخاذ القرار: نحسب بالمثل `P(Dog | Pointed Ears) = 0.18 / 0.50 = 0.36` (`36%`). لاحظ أن المجموع `0.64 + 0.36 = 1.0` بالظبط! وبما أن `0.64 > 0.36` إذن المصنّف يختار الفئة `Cat`.'
        ],
        examTip: 'تحقق دائماً من صحة حساباتك في أي مسألة بايز بأن مجموع الاحتمالات البعدية لكل الفئات يساوي `1.0` تماماً.'
      }
    },
    {
      id: 'Q10',
      num: 10,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 04 · S14 & S22–24',
      shortLabelAr: 'Naive Bayes + لابلاس',
      questionEn: 'Use the following frequency table to classify a test instance with Outlook = Rainy using the Naive Bayes approach. Calculate the relevant class probabilities and state the predicted value of Play. Assume the table contains all the available training observations.',
      titleAr: 'تصنيف Outlook = Rainy بطريقة Naive Bayes (بدون ومع لابلاس)',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Outlook', 'Play = Yes', 'Play = No'],
          rows: [
            ['Sunny', '2', '3'],
            ['Overcast', '3', '1'],
            ['Rainy', '4', '0'],
            ['Total (N = 13)', '9', '4']
          ]
        }
      ],
      formulas: [
        {
          math: 'P_Laplace(x | C) = [Count(x, C) + 1] / [Count(C) + K]   (K = 3)',
          latex: 'P(C) = \\frac{\\text{Count}(C)}{N}, \\qquad P_{\\text{Laplace}}(x \\mid C) = \\frac{\\text{Count}(x, C) + 1}{\\text{Count}(C) + K} \\quad (K = 3)'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Class Priors (N = 13):',
          math: 'P(Yes) = 9/13 ≈ 0.6923,   P(No) = 4/13 ≈ 0.3077',
          latex: 'P(\\text{Yes}) = \\frac{9}{13} \\approx 0.6923, \\qquad P(\\text{No}) = \\frac{4}{13} \\approx 0.3077'
        },
        {
          titleEn: '2) Without Laplace (zero-frequency on No):',
          math: 'Score(Yes) = (9/13)(4/9) = 4/13 ≈ 0.3077  |  Score(No) = (4/13)(0/4) = 0  ⇒  Play = Yes',
          latex: '\\text{Score}(\\text{Yes}) = \\frac{9}{13}\\times\\frac{4}{9} = 0.3077, \\qquad \\text{Score}(\\text{No}) = \\frac{4}{13}\\times\\frac{0}{4} = 0'
        },
        {
          titleEn: '3) With Laplace Smoothing (K = 3):',
          math: 'P(Rainy|Yes) = (4+1)/(9+3) = 5/12 ≈ 0.4167;  P(Rainy|No) = (0+1)/(4+3) = 1/7 ≈ 0.1429',
          latex: '\\begin{aligned} P_{\\text{Lap}}(\\text{Rainy}\\mid\\text{Yes}) &= \\frac{4+1}{9+3} = \\frac{5}{12} \\approx 0.4167 \\implies \\text{Score}(\\text{Yes}) = \\frac{9}{13}\\times\\frac{5}{12} = 0.2885 \\\\ P_{\\text{Lap}}(\\text{Rainy}\\mid\\text{No}) &= \\frac{0+1}{4+3} = \\frac{1}{7} \\approx 0.1429 \\implies \\text{Score}(\\text{No}) = \\frac{4}{13}\\times\\frac{1}{7} = 0.0440 \\\\ P(\\text{Yes}\\mid\\text{Rainy}) &= \\frac{0.2885}{0.2885+0.0440} \\approx \\mathbf{0.8678}, \\quad P(\\text{No}\\mid\\text{Rainy}) \\approx \\mathbf{0.1322} \\end{aligned}'
        }
      ],
      finalAnswerLatex: '\\text{Predicted: } \\mathbf{Play = Yes} \\quad \\bigl(\\text{Laplace: } P(\\text{Yes}\\mid\\text{Rainy})=0.8678,\\; P(\\text{No}\\mid\\text{Rainy})=0.1322\\bigr)',
      explanationAr: {
        overview: 'المسألة دي فيها فخ مهم جداً من المحاضرة الرابعة (`Lec 04 · Slides 14 & 22–24`): لو بصّيت في الجدول تحت `Outlook = Rainy` و `Play = No` هتلاقي التكرار بـ `0`! ده اسمه مشكلة التكرار الصفري (`Zero-Frequency Problem`)، فبنحلّها بالطريقتين (العادية ثم بتصحيح لابلاس) عشان نضمن الدرجة كاملة.',
        steps: [
          'الخطوة 1 — جمع الأعمدة وحساب الاحتمالات المسبقة `Priors`: نجمع عمود `Play = Yes` (`2 + 3 + 4 = 9`)، ونجمع عمود `Play = No` (`3 + 1 + 0 = 4`)، فيكون إجمالي المشاهدات `N = 9 + 4 = 13`. إذن `P(Yes) = 9/13 ≈ 0.6923` و `P(No) = 4/13 ≈ 0.3077`.',
          'الخطوة 2 — الحل المباشر (بدون لابلاس): نحسب `P(Rainy | Yes) = 4/9` فيكون `Score(Yes) = (9/13) × (4/9) = 4/13 ≈ 0.3077`. أما لـ `No` فـ `P(Rainy | No) = 0/4 = 0` فيصبح `Score(No) = 0`، وبالتالي التوقع `Play = Yes`.',
          'الخطوة 3 — تطبيق تصحيح لابلاس (`Laplace Smoothing`): عشان نعالج الصفر، نضيف `+1` لكل بسط و `+K` لكل مقام حيث `K = 3` هو عدد القيم الممكنة لخاصية `Outlook` (`Sunny, Overcast, Rainy`). فتصبح: `P(Rainy | Yes) = (4 + 1) / (9 + 3) = 5/12 ≈ 0.4167`، و `P(Rainy | No) = (0 + 1) / (4 + 3) = 1/7 ≈ 0.1429`.',
          'الخطوة 4 — حساب الدرجات والتطبيع `Normalization`: نضرب في الـ `Prior`: `Score(Yes) = (9/13)(5/12) = 15/52 ≈ 0.2885` و `Score(No) = (4/13)(1/7) = 4/91 ≈ 0.0440`. مجموعهم `0.3324`، فنقسم كل درجة على المجموع لنحصل على الاحتمال البعدي المطبّع: `P(Yes | Rainy) ≈ 86.78%` مقابل `13.22%` لـ `No` ← القرار النهائي `Play = Yes`.'
        ],
        examTip: 'أوعى تنسى تجمع الأعمدة بنفسك (`9` و `4` = `13`)، وفي تصحيح لابلاس المقام بيزيد بـ `K = 3` (عدد قيم الخاصية `Outlook`) مش بـ `1` ولا بـ `2`!'
      }
    },
    {
      id: 'Q11',
      num: 11,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 05 · S16–19',
      shortLabelAr: 'مسألة KNN (k=3)',
      questionEn: 'Consider the six labeled training samples below. Each sample has two numerical features, X and Y. For the new sample Q = (3, 2.5) and k = 3, calculate the Euclidean distance from Q to each training sample. Then use the three nearest neighbors and majority voting to predict the class of Q.',
      titleAr: 'تصنيف Q = (3, 2.5) بـ KNN (k = 3)',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Sample', 'X', 'Y', 'Class'],
          rows: [
            ['A', '1', '1', 'Red'],
            ['B', '2', '2', 'Red'],
            ['C', '4', '4', 'Red'],
            ['D', '3', '1', 'Blue'],
            ['E', '4', '2', 'Blue'],
            ['F', '5', '3', 'Blue']
          ]
        }
      ],
      formulas: [
        {
          math: 'd(Q, P) = √[(3 − X)² + (2.5 − Y)²]',
          latex: 'd(Q, P) = \\sqrt{(3 - X)^2 + (2.5 - Y)^2}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Euclidean distances from Q = (3, 2.5):',
          math: 'A: 2.500 | B: 1.118 | C: 1.803 | D: 1.500 | E: 1.118 | F: 2.062',
          latex: '\\begin{aligned} d(Q,A) &= \\sqrt{(3-1)^2+(2.5-1)^2} = \\sqrt{6.25} = 2.500 \\\\ d(Q,B) &= \\sqrt{(3-2)^2+(2.5-2)^2} = \\sqrt{1.25} \\approx \\mathbf{1.118}\\;(\\text{Red}) \\\\ d(Q,C) &= \\sqrt{(3-4)^2+(2.5-4)^2} = \\sqrt{3.25} \\approx 1.803 \\\\ d(Q,D) &= \\sqrt{(3-3)^2+(2.5-1)^2} = \\sqrt{2.25} = \\mathbf{1.500}\\;(\\text{Blue}) \\\\ d(Q,E) &= \\sqrt{(3-4)^2+(2.5-2)^2} = \\sqrt{1.25} \\approx \\mathbf{1.118}\\;(\\text{Blue}) \\\\ d(Q,F) &= \\sqrt{(3-5)^2+(2.5-3)^2} = \\sqrt{4.25} \\approx 2.062 \\end{aligned}'
        },
        {
          titleEn: '2) Top k = 3 nearest neighbors & majority vote:',
          math: 'B (1.118, Red), E (1.118, Blue), D (1.500, Blue)  ⇒  Blue: 2 votes, Red: 1 vote',
          latex: 'N_3(Q) = \\{B\\;(\\text{Red}),\\; E\\;(\\text{Blue}),\\; D\\;(\\text{Blue})\\} \\implies \\text{Blue} = 2,\\; \\text{Red} = 1'
        }
      ],
      finalAnswerLatex: '\\text{Predicted Class of } Q = \\mathbf{Blue}',
      explanationAr: {
        overview: 'دي المسألة التطبيقية الكاملة على خوارزمية `KNN` من المحاضرة الخامسة (`Lec 05 · Slides 16–19`): فكرتها إننا نقيس البُعد بين النقطة الجديدة `Q = (3, 2.5)` وكل نقطة تدريب معروفة، ثم نسأل أقرب `k = 3` جيران عن فئتهم ونأخذ رأي الأغلبية.',
        steps: [
          'الخطوة 1 — حساب المسافة الإقليدية لكل نقطة: نطبّق `d(Q, P) = √[(3 − X)² + (2.5 − Y)²]` على النقاط الستة واحدة واحدة: `A(1,1) → √(4+2.25) = 2.500`، `B(2,2) → √(1+0.25) = 1.118`، `C(4,4) → √(1+2.25) = 1.803`، `D(3,1) → √(0+2.25) = 1.500`، `E(4,2) → √(1+0.25) = 1.118`، `F(5,3) → √(4+0.25) = 2.062`.',
          'الخطوة 2 — ترتيب المسافات من الأصغر للأكبر واختيار أقرب `k = 3`: أصغر مسافة هي `1.118` (متعادل فيها `B` من فئة `Red` و `E` من فئة `Blue`)، وثالث أقرب نقطة هي `D` بمسافة `1.500` (من فئة `Blue`). إذن الجيران الثلاثة هم `{B, E, D}`.',
          'الخطوة 3 — التصويت بالأغلبية `Majority Voting`: نعد الأصوات داخل الجيران الثلاثة: فئة `Blue` حصلت على صوتين (`E` و `D`) وفئة `Red` حصلت على صوت واحد (`B`). بما أن `2 > 1` إذن النقطة `Q` تُصنَّف ضمن فئة `Blue`.'
        ],
        examTip: 'استخدام قيمة فردية لـ `k` (مثل `k = 3`) في التصنيف الثنائي بيمنع التعادل في الأصوات، ولازم ترتّب المسافات الستة كويس عشان متغلطش في اختيار أصغر `3`.'
      }
    },
    {
      id: 'Q12',
      num: 12,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S12',
      shortLabelAr: 'الدالة التمييزية g(x)',
      questionEn: 'A linear classifier uses the discriminant function g(x) = 2x₁ + x₂ − 5. For the point x = (3, 2), calculate the discriminant score and determine the predicted class using the rule g(x) > 0 for the positive class and g(x) < 0 for the negative class.',
      titleAr: 'حساب قيمة g(x) وتصنيف النقطة x = (3, 2)',
      formulas: [
        {
          math: 'g(x) = 2x₁ + x₂ − 5',
          latex: 'g(x) = 2x_1 + x_2 - 5'
        }
      ],
      examSteps: [
        {
          titleEn: 'Direct substitution at x = (3, 2):',
          math: 'g(3, 2) = 2(3) + 2 − 5 = 6 + 2 − 5 = +3 > 0',
          latex: 'g(3, 2) = 2(3) + 2 - 5 = +3 > 0'
        }
      ],
      finalAnswerLatex: 'g(3, 2) = +3 > 0 \\implies \\mathbf{Positive\\;Class\\;(+1)}',
      explanationAr: {
        overview: 'أبسط مسألة في المحاضرة 6–7 (`Solved Problem 6 · Slide 12`): المصنّف الخطي يحسب «درجة تمييزية» `g(x) = w₁x₁ + w₂x₂ + b`، وإشارة هذه الدرجة هي التي تحدد على أي جانب من الخط الفاصل تقع النقطة.',
        steps: [
          'الخطوة 1 — التعويض المباشر: عندنا المعادلة `g(x) = 2x₁ + x₂ − 5` والنقطة `x = (3, 2)` أي `x₁ = 3` و `x₂ = 2`. نعوض: `g(3, 2) = 2(3) + 2 − 5 = 6 + 2 − 5 = +3`.',
          'الخطوة 2 — تطبيق قاعدة القرار: القاعدة تقول لو `g(x) > 0` تكون الفئة الموجبة (`+1`) ولو `g(x) < 0` تكون السالبة (`−1`). وبما أن `+3 > 0` إذن النقطة تقع في المنطقة الموجبة (فوق ويمين خط القرار `2x₁ + x₂ = 5`) وتُصنَّف كفئة موجبة `+1`.'
        ],
        examTip: 'انتبه للإشارة في `b = −5`؛ ولو طلع ناتج `g(x) = 0` بالظبط فالنقطة تقع على حد القرار نفسه `on the decision boundary`.'
      }
    },
    {
      id: 'Q13',
      num: 13,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S18–19',
      shortLabelAr: 'تحديث البيرسبترون',
      questionEn: 'Write the main steps of the Perceptron Learning Algorithm. Then perform one update for the following training example: x = (2, 1), y = +1, initial weights w = (0, 0), initial bias b = −1, and learning rate η = 1. Use the update rule when the example is misclassified.',
      titleAr: 'خطوات البيرسبترون + تحديث واحد للأوزان والانحياز',
      formulas: [
        {
          math: 'g(x) = wᵀx + b,   w_new = w_old + η·y·x,   b_new = b_old + η·y',
          latex: 'g(x) = w^T x + b, \\qquad w_{\\text{new}} = w_{\\text{old}} + \\eta y x, \\qquad b_{\\text{new}} = b_{\\text{old}} + \\eta y'
        }
      ],
      examSteps: [
        {
          titleEn: 'Algorithm Steps:',
          textEn: '1) Initialize w, b. 2) Compute g(x) = wᵀx + b and predict ŷ = +1 if g(x) ≥ 0 else −1. 3) If ŷ ≠ y, update w_new = w_old + ηyx and b_new = b_old + ηy. 4) Repeat over epochs until convergence.'
        },
        {
          titleEn: '1) Initial score & prediction:',
          math: 'g(x) = (0)(2) + (0)(1) − 1 = −1 < 0  ⇒  ŷ = −1 ≠ y (+1)  [Misclassified]',
          latex: 'g(x) = (0)(2) + (0)(1) - 1 = -1 < 0 \\implies \\hat{y} = -1 \\neq +1 \\;(\\text{Misclassified})'
        },
        {
          titleEn: '2) Parameter update (η = 1, y = +1):',
          math: 'w_new = (0, 0) + (1)(+1)(2, 1) = (2, 1),    b_new = −1 + (1)(+1) = 0',
          latex: 'w_{\\text{new}} = (0, 0) + (1)(+1)(2, 1) = (2, 1), \\qquad b_{\\text{new}} = -1 + (1)(+1) = 0'
        },
        {
          titleEn: '3) Verify:',
          math: 'g_new(x) = 2(2) + 1(1) + 0 = 5 ≥ 0  ⇒  ŷ_new = +1 ✓',
          latex: 'g_{\\text{new}}(x) = 2(2) + 1(1) + 0 = 5 \\ge 0 \\implies \\hat{y}_{\\text{new}} = +1\\;\\checkmark'
        }
      ],
      finalAnswerLatex: 'w_{\\text{new}} = (2, 1), \\qquad b_{\\text{new}} = 0',
      explanationAr: {
        overview: 'المسألة دي هي `Solved Problem 9` من المحاضرة 6–7 (`Slides 18–19`): خوارزمية البيرسبترون بتبدأ بأوزان ابتدائية، وتشوف هل صنّفت المثال صح أم غلط — لو غلط بس، بتحرك الأوزان والانحياز في اتجاه يصحّح الغلطة.',
        steps: [
          'الخطوة 1 — حساب الناتج الابتدائي قبل التحديث: نعوّض `w = (0, 0)` و `b = −1` مع النقطة `x = (2, 1)` في `g(x) = wᵀx + b = (0)(2) + (0)(1) − 1 = −1`.',
          'الخطوة 2 — فحص التوقع مقابل الحقيقة: لأن `g(x) = −1 < 0` إذن توقع النموذج هو `ŷ = −1`، لكن التسمية الحقيقية `y = +1` ← إذن المثال **مصنّف خطأ** (`Misclassified`) ولازم نعمل تحديث!',
          'الخطوة 3 — تطبيق قانونَي التحديث (`η = 1, y = +1`): للأوزان `w_new = w_old + η·y·x = (0, 0) + (1)(+1)(2, 1) = (2, 1)` (بنجمع كل إحداثي مع المقابل له). وللانحياز `b_new = b_old + η·y = −1 + (1)(+1) = 0`.',
          'الخطوة 4 — التحقق بعد التحديث (`Verify` في `Slide 19`): نعوّض بالأوزان الجديدة في نفس النقطة: `g_new(2, 1) = 2(2) + 1(1) + 0 = 5 ≥ 0` ← إذن `ŷ_new = +1` وهو مطابق للحقيقة (التحديث نجح في تصحيح الخطأ).'
        ],
        examTip: 'قاعدة مهمة للامتحان: لو كان المثال مصنّفاً صح من البداية (`ŷ = y`) لا نحدّث الأوزان ولا الانحياز إطلاقاً! التحديث يحدث فقط عند الخطأ (`ŷ ≠ y`).'
      }
    },
    {
      id: 'Q14',
      num: 14,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S33',
      shortLabelAr: 'هامش SVM لـ (3,4)',
      questionEn: 'A linear SVM has weight vector w = (3, 4) and bias b = −5. Calculate the geometric margin width between the two supporting hyperplanes.',
      titleAr: 'حساب عرض الهامش الهندسي لـ w = (3, 4)',
      formulas: [
        {
          math: 'M = 2 / ||w||',
          latex: 'M = \\frac{2}{\\|w\\|}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Compute ||w|| and M:',
          math: '||w|| = √(3² + 4²) = √25 = 5  ⇒  M = 2 / 5 = 0.4',
          latex: '\\|w\\| = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5 \\implies M = \\frac{2}{5} = \\mathbf{0.4}'
        }
      ],
      finalAnswerLatex: 'M = 0.4',
      explanationAr: {
        overview: 'دي `Solved Problem 1` في المحاضرة 6–7 (`Slide 33`): في `Linear SVM` يوجد مستويان داعمان (`wᵀx + b = +1` و `wᵀx + b = −1`)، والمسافة الهندسية الكلية بينهما هي عرض الهامش `M = 2 / ||w||`.',
        steps: [
          'الخطوة 1 — حساب طول (معيار) متجه الأوزان `||w||`: عندنا `w = (3, 4)`، إذن `||w|| = √(w₁² + w₂²) = √(3² + 4²) = √(9 + 16) = √25 = 5`.',
          'الخطوة 2 — التعويض في قانون عرض الهامش: `M = 2 / ||w|| = 2 / 5 = 0.4`.',
          'ملاحظة هندسية: الانحياز `b = −5` لا يؤثر إطلاقاً على عرض الهامش `M`، لأنه فقط يزيح المستقيمات الثلاثة معاً بنفس المسافة دون تغيير البُعد بينها.'
        ],
        examTip: 'أوعى تغلط وتحط `1 / ||w||` بدل `2 / ||w||`! المسافة من حد القرار لأحد الحدين هي `1 / ||w||`، أما **عرض الهامش الكلي بين الحدين الداعمين** فهو دائماً `2 / ||w||`.'
      }
    },
    {
      id: 'Q15',
      num: 15,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S31 & S36',
      shortLabelAr: 'مقارنة نموذجي SVM',
      questionEn: 'Two linear SVM models are trained on the same dataset: Model 1: w = (1, 2), b = −6; Model 2: w = (4, 5), b = −9. Calculate the margin width of each model using M = 2/||w||. Which model has the larger margin? Based on margin width alone, which model would you prefer?',
      titleAr: 'مقارنة عرض الهامش بين Model 1 و Model 2',
      formulas: [
        {
          math: 'M = 2 / ||w||',
          latex: 'M = \\frac{2}{\\|w\\|}'
        }
      ],
      examSteps: [
        {
          titleEn: '1) Model 1 — w₁ = (1, 2):',
          math: '||w₁|| = √(1² + 2²) = √5 ≈ 2.2361  ⇒  M₁ = 2 / √5 ≈ 0.8944',
          latex: '\\|w_1\\| = \\sqrt{1^2 + 2^2} = \\sqrt{5} \\approx 2.2361 \\implies M_1 = \\frac{2}{\\sqrt{5}} \\approx \\mathbf{0.8944}'
        },
        {
          titleEn: '2) Model 2 — w₂ = (4, 5):',
          math: '||w₂|| = √(4² + 5²) = √41 ≈ 6.4031  ⇒  M₂ = 2 / √41 ≈ 0.3123',
          latex: '\\|w_2\\| = \\sqrt{4^2 + 5^2} = \\sqrt{41} \\approx 6.4031 \\implies M_2 = \\frac{2}{\\sqrt{41}} \\approx \\mathbf{0.3123}'
        },
        {
          titleEn: '3) Decision:',
          math: 'M₁ (0.8944) > M₂ (0.3123)  ⇒  Prefer Model 1 (wider margin = better generalization).',
          latex: 'M_1 > M_2 \\implies \\mathbf{Model\\;1} \\text{ has the larger margin and is preferred.}'
        }
      ],
      finalAnswerLatex: 'M_1 \\approx 0.8944,\\quad M_2 \\approx 0.3123 \\implies \\mathbf{Prefer\\;Model\\;1}',
      explanationAr: {
        overview: 'المسألة دي شبيهة بـ `Solved Problem 4` في المحاضرة 6–7 (`Slide 36`): بتختبر القاعدة الجوهرية في `SVM` وهي أن النموذج صاحب `||w||` الأصغر يعطي هامشاً `M = 2/||w||` أوسع، وبالتالي يكون أفضل في التعميم.',
        steps: [
          'الخطوة 1 — حساب هامش النموذج الأول (`w₁ = (1, 2)`): نحسب المعيار `||w₁|| = √(1² + 2²) = √(1 + 4) = √5 ≈ 2.2361`، ثم نقسم `2` عليه فينتج `M₁ = 2 / 2.2361 ≈ 0.8944`.',
          'الخطوة 2 — حساب هامش النموذج الثاني (`w₂ = (4, 5)`): نحسب المعيار `||w₂|| = √(4² + 5²) = √(16 + 25) = √41 ≈ 6.4031`، ثم نقسم `2` عليه فينتج `M₂ = 2 / 6.4031 ≈ 0.3123`.',
          'الخطوة 3 — المقارنة والقرار: بمقارنة الرقمين نجد أن `M₁ ≈ 0.8944` أكبر بنحو `2.86` ضعف من `M₂ ≈ 0.3123`. وبناءً على عرض الهامش وحده نفضّل `Model 1` لأن الهامش الأوسع يمنح النموذج مقاومة أعلى للضوضاء وفرصة أقل للـ `Overfitting`.'
        ],
        examTip: 'قيمة `b` (`−6` و `−9`) لا تدخل في حساب `M`؛ احسب `||w||` لكل نموذج، واللي طوله أصغر هو اللي هامشه أكبر وهو الأفضل.'
      }
    },
    {
      id: 'Q16',
      num: 16,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S57–61',
      shortLabelAr: 'تفسير GridSearchCV',
      questionEn: 'The following results are obtained after tuning an SVM model with GridSearchCV: Best parameters: C = 10, gamma = 0.01, kernel = "rbf"; Best cross-validation score = 0.95; test accuracy = 0.93. Answer: (a) What does C = 10 indicate? (b) What is the role of gamma = 0.01 in the RBF kernel? (c) Give possible reasons why the test accuracy is lower than the cross-validation score. (d) Do these results alone provide sufficient evidence of overfitting or underfitting? Explain.',
      titleAr: 'تفسير نتائج GridSearchCV (إجابات قصيرة ومباشرة)',
      examSteps: [
        {
          titleEn: '(a) C = 10:',
          textEn: 'Moderately high misclassification penalty — prioritizes fitting training points with a narrower margin.'
        },
        {
          titleEn: '(b) gamma = 0.01 (RBF):',
          textEn: 'Low gamma gives each point a wide influence radius, producing a smoother, less complex decision boundary.'
        },
        {
          titleEn: '(c) Why Test (0.93) < CV (0.95):',
          textEn: 'Normal small drop (0.02): parameters were tuned on CV folds, while the test set is completely unseen independent data.'
        },
        {
          titleEn: '(d) Overfitting or Underfitting?:',
          textEn: 'No — both scores are high (no underfitting) and the 0.02 gap is tiny (no clear overfitting). Indicates a good fit with strong generalization.'
        }
      ],
      finalAnswerLatex: '\\text{Good Fit \\& Strong Generalization}\\;(\\text{CV}=0.95,\\;\\text{Test}=0.93,\\;\\Delta=0.02)',
      explanationAr: {
        overview: 'المسألة دي هي `Solved Problem 8` حرفياً من المحاضرة 6–7 (`Slides 57–61`) وبتختبر فهمك العملي لقراءة مخرجات `GridSearchCV` وتشخيص حالة النموذج (هل فيه `Overfitting` أم `Underfitting` أم `Good Fit`).',
        steps: [
          'الجزئية `(a)` — معنى `C = 10`: معامل التنظيم `C` يحدد شدة العقوبة على أخطاء التدريب. القيمة `10` تعتبر متوسطة إلى عالية (مقارنة بـ `0.01` أو `0.1`)، وده معناه إن النموذج بيهتم بتصنيف نقاط التدريب بشكل صحيح مع هامش أضيق نسبياً وتسامح أقل مع الأخطاء.',
          'الجزئية `(b)` — دور `gamma = 0.01` في نواة `RBF`: معامل `γ` يتحكم في مدى تأثير كل نقطة تدريب على المساحة حولها. لأن `0.01` قيمة منخفضة، فكل نقطة لها مدى تأثير واسع مما يجعل حد القرار ناعماً وبسيطاً وأقل تعقيداً.',
          'الجزئية `(c)` — ليه دقة الاختبار (`0.93`) أقل شوية من درجة التحقق المتقاطع (`0.95`)؟ فرق `0.02` (`2%`) طبيعي ومتوقع جداً لسببين: (1) المعاملات اتختارت أصلاً لتعظيم درجة الـ `CV` على بيانات التدريب، و(2) مجموعة الاختبار بيانات جديدة تماماً لم يرها النموذج من قبل فتُمثّل تقييماً مستقلاً حقيقياً.',
          'الجزئية `(d)` — هل ده دليل على `Overfitting` أو `Underfitting`؟ لا! لو كان `Underfitting` كانت الدرجتان هتبقوا منخفضتين، ولو كان `Overfitting` شديد كانت الفجوة بين الـ `CV` والـ `Test` هتبقى كبيرة جداً. هنا الدرجتان عاليتان (`95%` و `93%`) والفجوة ضئيلة جداً (`2%`) ← إذن النموذج متوازن (`Good Fit`) ويعمّم بكفاءة.'
        ],
        examTip: 'قاعدة ذهبية لتشخيص أي سؤال نتائج في الامتحان: درجتان منخفضتان = `Underfitting`؛ درجة تدريب/تحقق عالية مع سقوط كبير في الاختبار = `Overfitting`؛ درجتان عاليتان وفجوة صغيرة (`~0.02`) = `Good Fit`.'
      }
    },
    {
      id: 'Q17',
      num: 17,
      part: 'part2',
      kind: 'notebook',
      partLabelAr: 'الجزء الثاني · مسائل',
      slideRef: 'Lec 06–07 · S62',
      shortLabelAr: 'فحص المتجهات الداعمة',
      questionEn: 'Consider a linear SVM with w = (2, 3) and b = −6. (a) Calculate the margin width M = 2/||w||. (b) For each point below, calculate yᵢ(wᵀxᵢ + b). Under the canonical-margin condition, identify any point satisfying yᵢ(wᵀxᵢ + b) = 1.',
      titleAr: 'حساب الهامش وفحص شرط المتجهات الداعمة yᵢ(wᵀxᵢ + b) = 1',
      dataBlocks: [
        {
          type: 'table',
          headers: ['Point', 'Coordinates & Label'],
          rows: [
            ['A', 'x = (1, 2), y = +1'],
            ['B', 'x = (3, 0), y = +1'],
            ['C', 'x = (0, 0), y = −1'],
            ['D', 'x = (1, 1), y = −1']
          ]
        }
      ],
      formulas: [
        {
          math: 'M = 2 / ||w||,    Condition: yᵢ(2x₁ + 3x₂ − 6) = 1',
          latex: 'M = \\frac{2}{\\|w\\|}, \\qquad y_i(2x_1 + 3x_2 - 6) = 1'
        }
      ],
      examSteps: [
        {
          titleEn: '(a) Margin width M:',
          math: '||w|| = √(2² + 3²) = √13 ≈ 3.6056  ⇒  M = 2 / √13 ≈ 0.5547',
          latex: '\\|w\\| = \\sqrt{2^2 + 3^2} = \\sqrt{13} \\approx 3.6056 \\implies M = \\frac{2}{\\sqrt{13}} \\approx \\mathbf{0.5547}'
        },
        {
          titleEn: '(b) Evaluate yᵢ(wᵀxᵢ + b) for each point:',
          math: 'A: (+1)(2) = 2 | B: (+1)(0) = 0 | C: (−1)(−6) = 6 | D: (−1)(−1) = 1 ✓',
          latex: '\\begin{aligned} A\\;(1,2),\\;y=+1: &\\quad (+1)\\bigl[2(1)+3(2)-6\\bigr] = (+1)(2) = 2 \\\\ B\\;(3,0),\\;y=+1: &\\quad (+1)\\bigl[2(3)+3(0)-6\\bigr] = (+1)(0) = 0 \\\\ C\\;(0,0),\\;y=-1: &\\quad (-1)\\bigl[2(0)+3(0)-6\\bigr] = (-1)(-6) = 6 \\\\ D\\;(1,1),\\;y=-1: &\\quad (-1)\\bigl[2(1)+3(1)-6\\bigr] = (-1)(-1) = \\mathbf{1}\\;\\checkmark \\end{aligned}'
        }
      ],
      finalAnswerLatex: '(a)\\; M = \\frac{2}{\\sqrt{13}} \\approx 0.5547, \\qquad (b)\\; \\text{Only } \\mathbf{D = (1, 1)}\\text{ satisfies } y_i(w^T x_i + b) = 1',
      explanationAr: {
        overview: 'المسألة دي هي `Exercise 1` في المحاضرة 6–7 (`Slide 62`)، وبتجمع بين مهارتي حساب عرض الهامش وفحص أي النقاط تُعد «متجهات داعمة قانونية» (`Canonical Support Vectors`) تقع تماماً على حدي الهامش `±1`.',
        steps: [
          'الجزئية `(a)` — حساب عرض الهامش `M`: عندنا `w = (2, 3)`، فنحسب المعيار `||w|| = √(2² + 3²) = √(4 + 9) = √13 ≈ 3.6056`، ثم نعوّض في `M = 2 / ||w|| = 2 / √13 ≈ 0.5547`.',
          'الجزئية `(b)` — فحص شرط الهامش القانوني `yᵢ(wᵀxᵢ + b) = 1`: لكل نقطة بنحسب الأول قيمة الدالة `wᵀxᵢ + b = 2x₁ + 3x₂ − 6` ثم نضرب الناتج في إشارة الفئة `yᵢ` (`+1` أو `−1`).',
          'تطبيق على النقاط الأربعة: للنقطة `A(1, 2), y=+1`: `2(1)+3(2)−6 = +2` ← نضرب في `+1` يطلع `2` (أكبر من `1` = صحيحة وخارج الهامش). للنقطة `B(3, 0), y=+1`: `2(3)+3(0)−6 = 0` ← نضرب في `+1` يطلع `0` (تقع على حد القرار نفسه جوه الهامش). للنقطة `C(0, 0), y=−1`: `0+0−6 = −6` ← نضرب في `−1` يطلع `+6` (بعيدة خارج الهامش). للنقطة `D(1, 1), y=−1`: `2(1)+3(1)−6 = −1` ← نضرب في `−1` يطلع `+1` بالظبط!',
          'الاستنتاج النهائي: النقطة `D = (1, 1)` وحدها هي التي تحقق `yᵢ(wᵀxᵢ + b) = 1`، إذن هي المتجه الداعم الوحيد من بين النقاط الأربعة (تقع تماماً على حد الهامش `−1`).'
        ],
        examTip: 'أشهر غلطة هنا نسيان الضرب في إشارة `yᵢ = −1`! النقطة `D` بتعطي `wᵀx + b = −1` ولما تضربها في `y = −1` تصبح `+1`، وده بالظبط شرط المتجه الداعم لفئة `−1`.'
      }
    },

    /* =======================================================================
       PART III: FACE DETECTION AND RECOGNITION (Q18 – Q19)
       ======================================================================= */
    {
      id: 'Q18',
      num: 18,
      part: 'part3',
      kind: 'notebook',
      partLabelAr: 'الجزء الثالث · كشف الوجوه',
      slideRef: 'Lec 08–09 · S59 & S62',
      shortLabelAr: 'قص الوجه بـ Haar Cascade',
      questionEn: 'A Haar Cascade face detector returns the bounding-box coordinates x = 100, y = 50, width = 80, and height = 100. Describe the image region that should be extracted.',
      titleAr: 'تحديد وقص منطقة الوجه من إحداثيات Haar Cascade',
      formulas: [
        {
          math: 'face = gray[y : y + h,  x : x + w]   →   shape = (h, w)',
          latex: '\\text{face} = \\text{gray}[y : y+h,\\; x : x+w]'
        }
      ],
      examSteps: [
        {
          titleEn: 'Extracted Region & NumPy Slice:',
          math: 'Top-Left = (100, 50) → Bottom-Right = (180, 150)  |  Rows: 50..150 (h=100), Cols: 100..180 (w=80)',
          latex: '\\text{Top-Left} = (100, 50), \\quad \\text{Bottom-Right} = (180, 150), \\quad \\text{Shape} = (100, 80)',
          code: 'face = gray[50:150, 100:180]  # shape = (100, 80) = (height, width)'
        }
      ],
      finalAnswerLatex: '\\text{face} = \\text{gray}[50:150,\\; 100:180], \\qquad \\text{Region: } x\\in[100,180],\\; y\\in[50,150],\\; \\text{Shape}=(100,80)',
      explanationAr: {
        overview: 'المسألة دي هي `Solved Problem` الحرفي في المحاضرة 8–9 (`Slide 62`): لما كاشف الوجوه `Haar Cascade` يلاقي وجهاً في صورة، بيرجّع 4 أرقام `(x, y, w, h)`، وعايزين نعرف إزاي نترجمهم لمستطيل البكسلات اللي هنقصّه في `OpenCV / NumPy`.',
        steps: [
          'الخطوة 1 — فهم الإحداثيات الأربعة: `x = 100` هي بداية الوجه أفقياً (الأعمدة من اليسار)، و `y = 50` هي بداية الوجه رأسياً (الصفوف من الأعلى)، و `w = 80` هو العرض الأفقي، و `h = 100` هو الارتفاع الرأسي.',
          'الخطوة 2 — حساب نقطة النهاية (الركن السفلي الأيمن): نهاية الأعمدة هي `x + w = 100 + 80 = 180`، ونهاية الصفوف هي `y + h = 50 + 100 = 150`. إذن المستطيل يمتد من `(100, 50)` حتى `(180, 150)`.',
          'الخطوة 3 — القص في `NumPy / OpenCV`: قاعدة أساسية ومهمة جداً: مصفوفة الصورة في بايثون بتتفهرس `[صفوف، أعمدة]` أي `[y, x]` وليس `[x, y]`! لذلك نكتب الصفوف أولاً `50:150` ثم الأعمدة `100:180`: `face = gray[50:150, 100:180]`.',
          'الخطوة 4 — أبعاد المصفوفة الناتجة: بنفس قاعدة `[rows, cols] = [height, width]` تصبح أبعاد الصورة المقصوصة `(100, 80)` (100 صف ارتفاع × 80 عمود عرض)، وبعد القص يتم توحيد الحجم (مثل `92 × 112`) قبل إدخالها لـ `PCA` والمصنّف.'
        ],
        examTip: 'أكبر فخ في السؤال ده إنك تكتب `gray[100:180, 50:150]` أو `shape = (80, 100)`! افتكر دايماً: في `NumPy` الصفوف (`y` والارتفاع `h`) بتتكتب **قبل** الأعمدة (`x` والعرض `w`).'
      }
    },
    {
      id: 'pr-sh-q19',
      num: 19,
      part: 'part3',
      partLabelAr: 'الجزء الثالث · كشف الوجوه',
      shortLabelAr: 'كود SVM ورفض المجهولين',
      titleEn: 'An SVM classifier has been trained using face images from 40 registered students. A new face is captured, but the person may not be among those 40 students. Write Python code that implements an SVM-based face classification system using suitable feature vectors and labels. Explain how the classifier assigns a class to a new face, and discuss why a conventional SVM classifier may incorrectly assign an unknown person to one of the known classes. Suggest a suitable strategy for handling unknown or unregistered faces.',
      titleAr: 'كود بايثون مختصر لـ SVM للتعرف على الوجوه + شرح التصنيف وسبب خطأ المجهولين وطريقة رفضهم',
      slideRef: 'Lec 08–09 · S80–91 & Lab 09',
      blocks: [
        {
          type: 'code',
          titleEn: '1) Python Code (SVM + PCA + Unknown-Face Rejection):',
          content: `from sklearn.model_selection import train_test_split
from sklearn.decomposition import PCA
from sklearn.svm import SVC
from sklearn.neighbors import NearestNeighbors

# Split & normalize flattened face vectors X and student labels y (40 classes)
X_train, X_test, y_train, y_test = train_test_split(X / 255.0, y, test_size=0.2, stratify=y, random_state=42)

# PCA fitted on training set only (avoids data leakage)
pca = PCA(n_components=100)
X_train_pca = pca.fit_transform(X_train)
X_test_pca = pca.transform(X_test)

# Train RBF-SVM classifier
svm = SVC(kernel="rbf", C=10, gamma="scale")
svm.fit(X_train_pca, y_train)

# Distance-based unknown-face rejection
nn = NearestNeighbors(n_neighbors=1).fit(X_train_pca)

def recognize_face(new_face, threshold=15.0):
    vec = pca.transform((new_face / 255.0).reshape(1, -1))
    dist = nn.kneighbors(vec)[0][0][0]
    if dist > threshold:
        return "Unknown"
    return svm.predict(vec)[0]`
        },
        {
          type: 'list',
          titleEn: '2) Explanation & Rejection Strategy:',
          items: [
            {
              leadEn: 'How SVM assigns a class:',
              textEn: 'The new face is preprocessed, projected via pca.transform(), scored by the 40-class SVM hyperplanes, and assigned the class with the highest score (ŷ = arg max gₖ(x)).'
            },
            {
              leadEn: 'Why conventional SVM misclassifies unknown faces:',
              textEn: 'SVM assumes a closed set—it partitions the entire feature space among the 40 known classes, forcing any unregistered face into the closest known student.'
            },
            {
              leadEn: 'Strategy to handle unknown faces:',
              textEn: 'Compute the minimum Euclidean distance d_min to training faces in PCA space (or use SVM confidence probabilities); if d_min > threshold T (calibrated on validation data), reject as "Unknown".'
            }
          ]
        }
      ],
      detailExplainAr: {
        summary: 'السؤال الأخير (19) بيجمع مشروع نظام الحضور الذكي كله (`Lec 08–09 · Slides 80–91` و `Lab 09 Summary`) في أربع نقاط واضحة: كود التدريب، آلية التصنيف، مشكلة الشخص الغريب غير المسجّل، وطريقة رفضه.',
        points: [
          '1) شرح خطوات الكود سطراً بسطر: أولاً بنقسّم البيانات مع التطبيع (`X / 255.0`) لتصبح البكسلات بين `0` و `1` مع `stratify=y` للحفاظ على توزيع الطلاب. ثانياً بنعمل `pca.fit_transform(X_train)` على التدريب فقط و `pca.transform(X_test)` على الاختبار — مهم جداً عشان نمنع تسريب البيانات (`Data Leakage`). ثالثاً بندرّب `SVC(kernel="rbf", C=10, gamma="scale")` لأن علاقة ملامح الوجوه غير خطية.',
          '2) إزاي المصنّف بيحدد هوية وجه جديد؟ الوجه الجديد بيتقصّ ويتحول رمادي ويتوحد حجمه ويتطبّع، ثم يُسقَط في فضاء `PCA` باستخدام `pca.transform()`، وبعدها يحسب `SVM` درجات القرار لكل طالب من الـ 40 (بطريقة `One-vs-Rest` أو `One-vs-One`) ويختار الطالب صاحب أعلى درجة (`argmax gₖ(x)`).',
          '3) ليه الـ `SVM` التقليدي بيغلط مع الشخص غير المسجّل؟ لأنه يشتغل بافتراض «المجموعة المغلقة» (`Closed-set`): حدود القرار بتقسّم فضاء الخصائص بالكامل على الـ 40 طالباً فقط ومفيش فئة اسمها «مجهول»، فإجبارياً أي شخص غريب هيقع في منطقة أقرب طالب من الـ 40 ويُسجَّل حضوره بالغلط!',
          '4) استراتيجية رفض الوجوه المجهولة (`Slide 88` و `Lab 9`): بندرّب `NearestNeighbors(n_neighbors=1)` على `X_train_pca`، وعند دخول وجه جديد بنحسب أقل مسافة إقليدية `d_min` بينه وبين أقرب صورة مسجّلة؛ لو `d_min > threshold` (بشرط معايرة العتبة `threshold` على بيانات تحقق `Validation`) بنرفضه فوراً ونرجّع `"Unknown"`، ويمكن كمان دعمها بفحص عتبة الثقة على `predict_proba`.'
        ],
        examTip: 'ثلاث حاجات بتخلي إجابتك تاخد الدرجة النهائية فوراً: (1) تعمل `PCA` بـ `fit_transform` على التدريب فقط، (2) تذكر مصطلح `Closed-set` عند شرح سبب خطأ الـ `SVM` مع الغرباء، و(3) تكتب شرط الرفض `if dist > threshold: return "Unknown"` مع الإشارة لمعايرة العتبة على بيانات `Validation`.'
      }
    }
  ]
});
